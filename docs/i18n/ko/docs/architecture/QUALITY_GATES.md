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

### 후보자 입학

CI 및 Quality Gates 워크플로는 각각 안정적인 결과인 `Gate / CI` 및 `Gate / Quality` 내보냅니다. 버전이 지정된 승인 정책은 필요 또는 권고에 따라 모든 업스트림 작업을 열거합니다. 적용 가능한 필수 작업은 성공해야 합니다. 누락, 취소, 건너뛰기, 보류 중 및 알 수 없는 결과는 PASS 설정할 수 없습니다. 유효한 문서 전용 또는 카탈로그 전용 분류로 인해 코드 레인이 적용되지 않을 수 있습니다. 코드가 없는 PR 대신 `test-doc-pinned` 작업(조건 `pr-without-code`)을 수행해야 합니다. PR 초안은 승인된 후보가 아닙니다. `hotfix` 라벨은 증거를 포기하지 않습니다.

두 워크플로 모두 PRs main/release 분기로 처리하고, `main` 로 푸시하고, 수동 디스패치 및 병합 그룹 이벤트를 처리합니다. 푸시, 디스패치 및 병합 그룹은 전체 선택을 실행합니다. `release/**` 로 푸시하면 시작되지 않습니다(2026-10-18). 각 변경 사항은 이미 해당 PR 에서 매트릭스를 실행했으며 병합된 조합은 Release-Green의 작업(`docs/ops/RUNNER_BOX.md` → 호스팅 레인)입니다. 포크 및 병합 그룹은 자체 호스팅 실행기를 선택하는 작업에 대해 호스팅 실행기를 사용합니다. 출시하기 전에 호스팅 용량이 충분한지 확인해야 합니다.

일반 PR 빠른 선택을 실행합니다. 승인 정책의 `full-code` 레인(패키지 아티팩트, Electron smoke, Bun SQLite, 생태계 및 프로토콜 클라이언트)은 Mergify 큐 드래프트 또는 전체 실행( `gh workflow run ci.yml --ref <branch>` 에서만 실행됩니다. 통합 제품군(`test-integration`, 샤드 2개)은 2026년 11월 28일에 해당 레인을 떠나 모든 준비된 코드 PR 에서 실행됩니다. 옴니 큐 배치에서만 실행되었지만 통합 테스트를 깨뜨린 PR 그 자체로는 녹색이었고 배치에서는 빨간색이었습니다.

브라우저 E2E (`test-e2e`, 9개의 샤드, 조건 `e2e-surface`)는 같은 이유로 2026-11-29에 이를 남겨 두었습니다. #21442 대시보드 모달을 변경하고 자체 CI 에서 E2E 건너뛰었으며 옴니 큐 배치에서 사양에 실패했습니다. 전체 실행은 테스트 전용이 아닌 코드가 있는 모든 diff에 대해 계속 실행됩니다. diff가 E2E 표면에 닿을 때 준비된 PR 이를 실행하고 `Gate / CI` 이를 요구합니다. 다른 PRs 건너뜁니다. 표면은 작업의 `if` 과 허용 조건 모두에서 읽혀지는 하나의 분류기 출력인 `e2eSurface` ( `scripts/quality/classify-pr-changes.mjs` 의 `touchesE2eSurface()` )입니다. 기본 팁 위에서 PR 변경한 내용을 읽습니다. 즉, 첫 번째 상위 항목(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` 와 함께 전달됨)에 대해 실행에서 확인하는 병합 커밋 파일을 읽습니다. 다른 플래그는 `base.sha..head.sha` 읽고 diff가 있는 베이스 뒤의 PR 에는 분기점 이후 베이스가 변경된 내용도 나열됩니다(#21344, 103 커밋: 8에 대해 333개 파일). 병합 커밋 목록을 읽을 수 없으면 `e2eSurface` 는 `true` 입니다. 표면:

- 인터페이스: `ui` 변경 도메인(`src/app/(dashboard)/**` 및 `src/shared/components/**`), `src/app/api/**` 및 경로 핸들러가 없는 나머지 `src/app/**` (대시보드 외부 페이지, 레이아웃, `globals.css`, 오류 페이지) 및 공급업체 키트 `packages/ui-kit/**`, 각 경우 테스트 및 문서가 없습니다.
- 모든 페이지가 통과하는 항목: `src/proxy.ts` 및 `src/server/authz/**` (authhz 파이프라인은 모든 페이지에 대한 액세스를 결정하며 `/login` 에 대한 경로 포함), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` 또는 `@playwright/test` 의 범프는 앱 또는 제품군의 자체 러너를 변경함), `src/i18n/request.ts` 및 `src/i18n/routeNamespaces.generated.json`, 테스트 및 문서 없음
- 제품군의 자체 파일: `*.test.*` 파일이 없는 `tests/e2e/**` (`ecosystem`, `protocol-clients` 및 `system-failover` 다른 작업에 속합니다. Playwright 의 `testMatch` 는 `**/*.spec.ts` 이므로 중요한 것은 사양과 그 옆에 가져오는 모듈입니다.), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` 및 `scripts/dev/run-next-playwright.mjs` (서버 Playwright 시작).

의도적으로 생략되었으므로 이러한 PR 여전히 옴니 큐 배치에서 먼저 E2E 사양을 충족합니다.

- `package.json` 단독: 스크립트가 자주 변경되고 앱은 변경되지 않습니다(종속성 범프도 `package-lock.json` 변경하므로 중요함).
- `public/**`: 서버가 있는 그대로 제공하는 정적 파일입니다.
- `src/i18n/messages/**`: 카탈로그 전용 diff는 코드가 아니므로 E2E 작업에 필요한 빌드가 실행되지 않으며 번역 웨이브는 릴리스에 속합니다.
- 해당 경로 외부의 공유 후크 및 저장소: 가져오기 그래프 없이는 경로 접두어가 경로를 구분하지 않습니다.
- 백엔드 코드: `src/app/api/**` 및 `src/app/a2a/route.ts` 및 `src/app/healthz/route.ts` 와 같은 `src/app/**` 아래의 모든 Next 경로 핸들러(`route.ts`, `.tsx`, `.js`, `.mjs`). `src/app/(dashboard)/**` 아래의 핸들러는 `ui` 도메인에 유지됩니다.

이 조건 이후 `Gate / CI` 이전에 9개의 샤드가 생성된 PRs 는 표면에 PRs 기능이 추가되었습니다.

- 초안을 벗어나면 PR 에서 `main` 로의 릴리스: 병합 커밋이 전체 주기를 전달합니다.
- 병합을 통해 인터페이스 파일이나 위 항목 중 하나를 가져오는 동기화 백 PRs ( 다음 `release/vX.Y.Z` 로 `main` )
- `config/quality/e2e-timings.json` 변경할 때 `chore/derived-refresh` 의 로봇 PR.

각 JSON 영수증은 체크아웃된 SHA, 워크플로 실행 및 시도를 식별합니다. CLI checkout/event SHA 불일치를 거부합니다. 워크플로 테스트는 정책 멤버십을 판정 작업의 `needs` 목록에 바인딩하므로 새 레인이나 제거된 레인이 자동으로 사라지는 일이 없습니다. 영수증에는 게시, 배포 또는 기존 자문 스캐너의 내부가 아닌 자체 작업 흐름이 포함됩니다. 분기 규칙에서 두 검사 이름을 모두 활성화하는 것은 별도의 관리 변경입니다. 이러한 작업을 추가한다고 해서 그 자체로 지점이 보호되는 것은 아닙니다.

### 병합 대기열

> **2026년 11월 19일: Mergify 병합 대기열이 만료됩니다.** (주인의 결정). `.mergify.yml` 더 이상 대기열을 정의하지 않으며 풀 요청을 병합하거나 다시 작성하는 Mergify 명령을 거부합니다. 릴리스 PRs omni-queue가 라이브 모드에서 실행될 때까지 "활성 릴리스에 녹색 게이트 필요" 저장소 규칙 세트(`Gate / CI` + `Gate / Quality`) 하에 수동으로 병합되고 그 이후에는 omni-queue를 통해( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) 병합됩니다. 아래에 설명된 Mergify 초안의 작업 흐름 처리는 여전히 `ci.yml` 및 `quality.yml` 에 있지만 더 이상 Mergify 초안이 열리지 않습니다.

`queue` 레이블은 PR Mergify 대기열(`.mergify.yml`)로 보냅니다. Mergify는 `mergify/merge-queue/` 분기에서 PR 초안을 열고, CI 그곳에서 전체 선택을 실행하며, `Gate / CI`, `Gate / Quality` 및 `Merge integrity (changelog + generated skills)` 통과하면 원본 PR 병합됩니다.

대기열에서 제거한 후 푸시가 항상 PR 다시 대기열에 추가하는 것은 아닙니다. 그것에 대해 `@mergifyio queue` 언급하십시오.

### PR title/body 편집 및 대상 변경

`ci.yml`, `quality.yml` 및 `api-route-typecheck.yml` `pull_request` `edited` 이벤트를 수신합니다. GitHub 두 가지 다른 작업을 위해 보냅니다.

- **기본 변경** (모든 릴리스 동결 시와 마찬가지로 대상 변경) 이벤트에는 `changes.base` 포함됩니다. 실행은 공유 동시성 그룹을 사용하므로 이전 기반에서 오래된 실행을 취소합니다. `synchronize` 와 마찬가지로 PR 의 GitHub 테스트 병합을 테스트하지만 대상 변경이 항상 해당 병합을 다시 빌드하지는 않습니다. 릴리스 정지 시 GitHub 12시간보다 어린 시간을 유지하고 실행에서는 이전 기반을 다시 테스트합니다. `scripts/release/rehome-open-prs.mjs` 12시간을 기다리고, `--recheck` 는 CI 가 이전 베이스에서 마지막으로 실행된 PRs 나열합니다. 규칙은 `scripts/release/lib/test-merge.mjs` 에 있습니다.
- **제목 또는 본문 편집** (`changes.title` 또는 `changes.body`, `changes.base` 없음 ). 봇은 풀 요청당 여러 개를 만듭니다. Mergify는 대기열 요약을 초안에 기록하고, 요약을 CodeRabbit, Blacksmith 앱의 바닥글을 작성합니다. 이러한 실행은 자체 동시성 그룹(`-metadata-edit-<run_id>`)을 사용하므로 동일한 헤드에서 실제 실행을 취소할 수 없으며 `Merge integrity` 포함한 모든 작업을 건너뜁니다. 실행은 `skipped` 종료합니다.

변경 사항을 지정하지 않는 `edited` 이벤트는 모든 것을 실행합니다.

건너뛴 작업은 평가되지 않은 `name:` 표현식으로 이름이 지정되므로 소비자가 이름(`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`)으로 검사를 읽는 각 작업에는 표현식 이름이 있습니다. 그러면 편집 실행 중 건너뛴 작업은 필수 이름을 사용하지 않으며 실제 실행 확인은 분기 규칙, Mergify 및 omni-queue에 대해 해당 이름의 최신 이름을 유지합니다. 필수 이름이 있는 건너뛴 검사는 분기 규칙에 전달된 것으로 읽히고 Mergify에 실패한 것으로 읽혀서 #18961 하나(2026-11-04)에서 대기열에서 제거했습니다. omni-queue는 `skipped` 로 결론이 난 실행이 해당 헤드( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) )의 실제 실행을 대체하도록 허용하지 않습니다. 계약은 `tests/unit/ci-mergify-candidate.test.mjs` 및 `tests/unit/merge-queue/workflows.test.mjs` 에 의해 고정됩니다.

### 수용 감소기에 보관된 증거

`scripts/quality/validate-release-acceptance.mjs` 제공된 계획과 그 매니페스트를 줄입니다. 계획이 전체 릴리스 파이프라인을 포괄한다는 사실은 확립되지 않았습니다. 해당 계획이 `VERIFIED` 인 경우에도 해당 보고서는 명시적으로 `releaseAcceptance: false` 설정합니다. `release-acceptance.yml` 워크플로우는 실제 빌드, 패키지, 부팅 또는 프로모션 영수증이 아닌 섀도우 픽스처를 여전히 사용합니다.

CLI 보유된 증거를 확인하기 위해 `--evidence-root` 요구합니다. 파일은 `<evidence-root>/<artifact_id>/<member>` 로 확인되고 SHA-256 로 해시됩니다. 증거가 없는 PASS 레코드, 누락되거나 변경된 파일, 안전하지 않은 경로 또는 심볼릭 링크로 인해 확인이 불가능합니다. 누락된 파일은 빈 성공 로그와 동일하지 않습니다. 기존 SHA/run/attempt 검사는 독립적으로 유지됩니다. 일치하는 바이트는 오래된 영수증을 복구할 수 없습니다. 파일 무결성은 실행 신뢰성이나 아티팩트 승격을 증명하지 않습니다.

### 정적 스캔 인벤토리

버전이 지정된 npm-alias 인벤토리 및 정적 스캔 멤버십은 `config/quality/gate-manifest.json` 에 있습니다. `npm run check:gate-manifest` 실행하여 `package.json` 에 대한 스크립트 이름과 정확한 명령을 확인합니다. 추가, 제거 및 명령 드리프트는 로컬 후크와 CI 의 분류 변경 작업 모두에 실패합니다. 별칭은 워크플로 작업, 매트릭스 인스턴스 또는 테스트 사례가 아닙니다. 이러한 개수는 상호 교환 가능한 것으로 표시되어서는 안 됩니다.

선택한 별칭을 실행하지 않고 검사하려면 `npm run quality:scan -- --list` 또는 `npm run quality:scan:fast -- --list` 사용하세요. 실행기는 npm 진입점을 호출하므로 해당 런타임(구성된 경우 Bun 포함)이 보존됩니다. 매니페스트는 별도로 호출될 때 해당 프로필 외부의 별칭을 기록하며 읽기 전용 스캔 프로필에서는 유지 관리 명령이 금지됩니다.

이러한 프로필은 정적 스캔에만 적용됩니다. 제품 테스트, 적용 범위, 포장, 외부 점검 또는 후보자의 전체 릴리스 승인을 인증하지 않습니다. 워크플로 승인은 연결된 `config/quality/admission-policy.json` 및 `scripts/quality/admission-verdict.mjs` 사용합니다. 릴리스 관찰자 프로필은 별도로 유지됩니다. 해당 수표와 영수증을 독립적으로 검사합니다. 전체 관찰자의 정적 명령은 `audit:deps`, 돌연변이 테스트 선택 및 번역 확인을 포함하여 `config/quality/release-green-static-profile.json` 에서 선언됩니다. 로더는 package.json 및 모델링된 CI/Quality 선언에 대해 npm 명령의 유효성을 검사합니다. 쉘 토큰을 인수로 실행하는 대신 드리프트를 거부합니다. 필수 스캐너 SKIP/INCOMPLETE 출력은 PASS 설정할 수 없습니다. 프로필은 외부 제외 사항을 기록하며 호스팅된 적용 범위, 테스트 매트릭스, 패키지 또는 배포 증거를 대체하지 않습니다. 아래의 산문 목록은 참고용일 뿐 게이트가 실제로 실행되었다는 증거는 아닙니다.

스크립트는 `scripts/check/` (정책 게이트) 및 `scripts/quality/` (래칫 엔진) 아래에 있습니다. CI 정보 소스는 `.github/workflows/ci.yml` 입니다.

### PR 빠른 경로 출시(`quality.yml`)

`.github/workflows/quality.yml` main/release PRs 의 CI 보완하고, `main` 로 푸시하고, 그룹을 디스패치하고 병합합니다. PRs 경로 필터링된 빠른 검사를 사용합니다. 영구적으로 비활성화된 중복 빌드가 제거되었습니다. 실제 build/package/boot 검사는 CI 에 남아 있습니다. 유닛 스위트와 vitest는 CI (`Unit Tests (N/16)` 및 `Vitest`)에서만 실행됩니다.

| 직업                                             | 범위                                                                                            | 블로킹        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API 문서 참조 및 문서 전체                                                       | 예            |
| `Fast Quality Gates`                             | 코드 PRs; 정적 검사는 ci.yml 작업 실행 없음, 새 코드 래칫, TS7 래칫, 잊어버린 형제 테스트(권고) | 예            |
| `Impacted unit tests (TIA shadow)`               | 코드 PRs; 단위는 #8084 에 대한 증거로 변경 영향을 테스트합니다( `Gate / Quality` 외부).         | 아니요        |
| `Merge integrity (changelog + generated skills)` | 비초안 PRs; 변경 로그 및 생성된 스킬 동기화                                                     | 예, 포크 포함 |

#### 잊혀진 형제자매 테스트 보고서

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` 의 자문 단계로 실행되며 테스트-영향 맵 뒤에 가져오기 확인자를 재사용합니다. 변경된 모든 생산 모듈에 대해 풀 요청 차이에 후보 테스트가 없을 때 결정적 `changed module/symbol -> static consumer -> candidate sibling test` 체인을 보고합니다. Markdown 요약 및 JSON 결과는 차단 롤아웃 전에 보정을 위한 `forgotten-sibling-tests` 워크플로 아티팩트로 유지됩니다.

배럴 재내보내기 및 동적 수입은 해상도 진단일 뿐입니다. 차단 결과를 생성하지 않습니다. 검토된 예외는 `config/quality/forgotten-sibling-allowlist.json` 에 있습니다. 각 항목은 소비자 및 후보 테스트의 이름을 지정하고, 구체적인 근거를 제시하고, GitHub 문제 또는 끌어오기 요청을 연결해야 합니다. 잘못된 항목이 실패하면 닫힙니다. 예외는 삭제된 후보 테스트나 `.skip`/`.todo` 추가하는 diff를 억제할 수 없습니다. 어설션 약화 및 기타 마스킹은 독립적으로 차단하는 `check:test-masking` 게이트의 소유로 유지됩니다.

### 직업 : `lint`

승인된 PRs 에서 `main` 또는 `release/**` 로의 코드 변경을 위해 실행됩니다. 실패 시 블록이 병합됩니다.

| 스크립트(`npm run ...`)           | 검증                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 블로킹                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| `check:node-runtime`              | Node.js 버전이 지원되는 범위 내에 있습니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:cycles`                    | 모든 `src/` + `open-sse/` 에서 순환 가져오기(AST 기반, tsconfig `paths` 확인). Bare는 사이클이 존재할 때마다 1로 종료하고( #15281 이후 실패 종료됨) SCCs 를 나열합니다. `check:cycles:ratchet` ( CI 실행하는 것)는 개수가 `quality-baseline.json` — 현재 14, `direction: down` 의 `metrics.cycles` 한도를 초과할 때 차단되므로 떨어질 수만 있습니다(#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 예(래칫)                             |
| `check:boundary`                  | `open-sse → src` 결합: 엔진에서 앱으로 고유한 파일 간 가져오기(`scripts/quality/measure-boundary.mjs`; 에지 목록은 v4 core/module-split 수정 백로그입니다). 베어 = 자문 보고서( `quality:boundary` 와 동일) `check:boundary:ratchet` ( CI 실행하는 것, `quality.yml` 고속 게이트 래칫 루프에서도 실행됨) — 측정된 771에 시드된 `quality-baseline.json` 의 `metrics.boundaryOpenSseToSrc` 천장을 카운트가 초과할 때 차단됩니다. `direction: down`; `--update` 이를 낮추기만 합니다. PRs 의 기준 상대(`--base-ref`, 아래 참조)                                                                                                                                                                                                                                                                                                                                                               | 예(래칫)                             |
| `check:route-validation:t06`      | 모든 경로에 존재하는 Zod 스키마(Tier 6 정책)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 예                                   |
| `check:any-budget:t11`            | `@ts-expect-error // any` 수가 예산을 초과하지 않습니다(Tier 11 catraca).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 예                                   |
| `check:provider-consistency`      | `providers.ts` 의 모든 공급자는 `providerRegistry.ts` 에 일치하는 항목을 가지고 있습니다(그 반대의 경우도 허용 목록 내에서).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 예                                   |
| `check:model-lifecycle`           | 직접 관리하는 세 개의 라우팅 테이블은 체크인된 수명 주기 스냅샷(#11503)과 일관성을 유지합니다. `FITNESS_TABLE` (`taskFitness.ts`)는 `REGISTRY` 라우팅할 수 있는 만료된 ID를 점수로 얻지 않습니다. 모든 `BUILT_IN_ALIASES` 대상은 `REGISTRY` 에 존재하며 은퇴 ID 스냅샷에는 없습니다. 아직 `REGISTRY` 에 있는 모든 폐기된 ID는 `allowedRetiredInCatalog` 에 전달되거나 나열됩니다. 해당 스냅샷에는 `DEFAULT_DEGRADATION_MAP` 소스나 대상이 폐기된 것으로 나타나지 않습니다. 이는 모델이 현재 라이브 업스트림에서 제공되고 있음을 증명하지 않습니다. 오프라인 — `config/quality/model-lifecycle.json` 와 비교되며 `npm run quality:refresh-model-lifecycle` 사용하여 직접 새로 고칩니다(네트워크, CI 에 연결되지 않음). `allowedRetiredInCatalog` 은 번다운 래칫입니다. 추적 문제가 있는 경우에만 항목을 추가하세요.                                                                         | 예                                   |
| `check:fetch-targets`             | 클라이언트 측 `src/` 의 모든 `fetch("/api/...")` 실제 `route.ts` 로 확인됩니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 예                                   |
| `check:deps`                      | 저장소의 모든 `package.json` 에 대한 모든 `npm install` -able deps는 `dependency-allowlist.json` 에 있습니다. 고정되지 않았거나 부주의한 새 패키지에 플래그가 지정됨                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 예                                   |
| `audit:deps`                      | 다섯 개의 독립적인 잠금 파일(루트, Electron, OpenCode 플러그인 v1/v2 및 공급자) 모두에 대한 npm 감사입니다. 높고 중요한 권고는 해당 루트의 `package.json` 또는 `package-lock.json` 변경하는 풀 요청과 모든 비 PR 실행(야간 Release-Green이 기본 빨간색을 엽니다)을 차단합니다. 다른 풀 요청에는 경고가 표시됩니다. 검토된 `config/quality/dependency-audit-exceptions.json` ( `check:vuln-ratchet` 와 공유)의 만료 예외는 개발자 전용 패키지의 나열된 중요하지 않은 권고 사항을 다룰 수 있습니다. 아래의 "종속성 권고 예외"를 참조하세요. 누락되거나 실패한 감사는 INCOMPLETE 및 block입니다. 범위별 잠금 해시 및 보고서가 유지됩니다.                                                                                                                                                                                                                                                     | 예                                   |
| `check:lockfile`                  | 추적된 모든 `package-lock.json` (루트, Electron 및 OpenCode 패키지)의 무결성 — https 레지스트리, 무결성 해시, 패키지 이름과 일치하는 주소, 호스트 재정의 없음                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 예                                   |
| `check:licenses`                  | 프로덕션 종속성에 대한 SPDX 라이센스 허용 목록                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 예                                   |
| `check:tracked-artifacts`         | 빌드 아티팩트 없음/커밋된 `node_modules` 심볼릭 링크(허스키 사전 커밋에서도 실행됨, 사전 푸시는 의도적으로 가벼운 — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 예                                   |
| `check:ai-attribution`            | PR 커밋, 제목 또는 본문에 AI/bot `Co-Authored-By` 예고편이나 AI 생성 바닥글이 없습니다. — 하드 규칙 #16 ( PR 에 대한 `quality.yml` fast-gates 루프에서 → `release/**` — 이벤트 페이로드를 읽습니다. PRs — 에서 작동하지 않고 PR→ `main` 에 대한 `ci.yml` lint의 PR 전용 단계도 있습니다. 허스키 `commit-msg` 후크도 있습니다. 인간 공동 작성자가 허용됩니다. #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | 모든 Vitest 제외는 추적 문제의 이름을 지정하고 `config/quality/vitest-exclusions.json` (#13204)에 나타납니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 예                                   |
| `check:file-size`                 | 소스 파일( `src/`, `open-sse/`, `electron/`, `bin/` 의 `.ts`/`.tsx` )은 `cap` 내에 있고 테스트 파일(`*.test.ts(x)`)은 `testCap` 내에 있습니다. `file-size-baseline.json` (`frozen` / `testFrozen`)에 고정된 파일은 기록된 크기를 초과해서는 안 됩니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 예                                   |
| `check:error-helper`              | executors/handlers 의 오류 응답은 `buildErrorBody()` / `sanitizeErrorMessage()` 사용합니다(엄격한 규칙 #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 예                                   |
| `check:migration-numbering`       | 마이그레이션 파일 이름: 이전 `001`–`241` 시리즈는 동결되고 새 파일은 `YYYYMMDDHHMMSS_<description>.sql` 입니다. PR 기반에 대해 제거된 마이그레이션, 호환성 항목 없이 이름이 변경된 마이그레이션, 최종 스키마가 이동하지 않는 순서가 잘못되었거나 편집된 마이그레이션을 거부합니다. 또한 커밋이 `src/lib/db/migrations/` 아래에 파일을 준비할 때 허스키 사전 커밋 후크에서 실행됩니다(이름, 중복 및 고정된 시리즈만 해당, 기본과의 비교는 CI — #20578 에 유지됨).                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:public-creds`              | `publicCreds.ts` 외부에는 리터럴 OAuth `client_id`/`client_secret` 또는 Firebase 웹 키가 없습니다(엄격한 규칙 #11).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 예                                   |
| `check:db-rules`                  | `src/lib/db/` 모듈 외부에는 원시 SQL 없습니다. `localDb.ts` 에서 배럴 가져오기 없음(엄격한 규칙 #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 예                                   |
| `check:known-symbols`             | 디스패치 테이블에 등록된 공급자 실행자, 라우팅 전략 및 변환기는 디스크 — 의 파일과 일치합니다. 분리되거나 선언되지 않은 기호는 없습니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 예                                   |
| `check:route-guard-membership`    | 하위 프로세스를 생성하는 모든 경로는 `isLocalOnlyPath()` 로 분류됩니다(엄격한 규칙 #15/#17).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 예                                   |
| `check:test-discovery`            | 저장소의 모든 `*.test.ts` / `*.spec.ts` 파일은 적어도 하나의 테스트 실행기에 의해 수집됩니다(래칫: `test-discovery-baseline.json` 의 고아 목록은 축소만 가능함)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 예                                   |
| `check:test-tla-order`            | `tests/unit` 아래의 `node:test` 파일은 테스트를 등록하고 최상위 `await` 에 도달한 다음 더 많은 것을 등록합니다(#18045; 래칫: `test-tla-order-allowlist.json` 축소만 가능)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 예                                   |
| `check:agent-skills-sync`         | 생성된 상담원 기술 아티팩트는 소스 카탈로그와 일치합니다(드리프트 없음). 릴리스 모드는 모든 기술을 확인합니다. 기능 PR (`pr` 모드)는 생성된 텍스트가 편집되는 기술만 확인합니다. — [생성된 파일 및 파생 기준선](#generated-files-and-derived-baselines-written-at-release) 참조                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:provider-asset-provenance` | 공급자 logos/assets 기록된 출처 항목을 가지고 있습니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | JSON 구성 파일은 repo lint 규칙을 구문 분석하고 충족합니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `typecheck:core`                  | 오류 없는 TypeScript 컴파일(권고 경고만)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 예                                   |
| `typecheck:noimplicit:core`       | 엄격한 `noImplicitAny` — 미래지향적; 기존의 많은 호출 사이트에는 여전히 주석이 필요합니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **자문** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` 범위가 `src/app/(dashboard)/**` (#7033)로 지정됨 — `typecheck:core` 의 큐레이트된 27개 파일 허용 목록에는 대시보드 TSX 포함되어 있지 않으며 `next build` 대시보드도 유형 확인하지 않으므로(`next.config.mjs` `ignoreBuildErrors: true` 설정함) 거기에서 고아 식별자 회귀(#6625/#6909)는 CI 에 표시되지 않았습니다. 고정된 per-file/per-TS-code 수 기준(`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` 와 동일한 오래된 적용 패턴)과 비교합니다. NEW — 만 게이트에 실패합니다. 기존 오류가 수정되면 `--update` 사용하여 래칫을 조정하세요.                                                                                                                                                                                                                                                                                                                 | 예                                   |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)에 대한 전체 앱 제작 유형 확인, 표면 `typecheck:core` 의 27개 파일 허용 목록 및 대시보드 게이트는 다루지 않습니다. `config/quality/build-typecheck-baseline.json` 와 차이점이 있습니다. 새로운 또는 증가된 (파일, 코드)별 개수가 실패하면 더 낮은 개수로 래칫을 요청합니다. `--update` `--force-regressions` 전달되지 않는 한 실행에 새 쌍이나 제기된 쌍이 포함되어 있는 동안 거부하고, `--force-nocheck` 전달되지 않는 한 새로 침묵된 파일을 거부하므로 녹색이 되도록 기준선을 확대하는 것과 영구적인 침묵을 부여하는 것은 두 가지 별도의 고의적 행위입니다. 베어 `--force` 거부됩니다. 또한 `config/quality/ts-nocheck-baseline.json` 에 대해 `@ts-nocheck` 의 빌드 범위를 스캔합니다. 이를 사용하는 파일은 진단을 전혀 보고하지 않고 그렇지 않으면 모든 게이트에 표시되지 않기 때문입니다. | 예                                   |

#### 두 가지 유형 검사 프로그램이 다르게 대답합니다.

`typecheck:core` 와 `check:build-typecheck` 서로 다른 옵션으로 서로 다른 프로그램을 컴파일하며 동일한 파일이 하나에서는 깨끗하고 다른 하나에서는 오류로 가득 차 있을 수 있습니다.

`tsconfig.build.json` `"strict": false` 설정하므로 `noImplicitAny` 는 꺼집니다. 핵심 구성은 더 엄격한 옵션을 사용하여 선별된 27개 파일 허용 목록을 컴파일하고 각 항목의 가져오기 그래프를 따르므로 빌드 프로그램에 표시되지 않는 파일은 계속 확인됩니다.

파일이 입력되었는지 여부를 판단할 때 결과가 중요합니다.** `check:build-typecheck` 에서 제로 진단은 0을 의미하지 않습니다.** . 26개 파일에서 `@ts-nocheck` 제거하면 빌드 프로그램에서 그 중 23개가 깨끗해졌습니다. 그 중 16개는 약 120개의 암묵적인 오류(엄격한 오류)를 드러냈습니다. 파일 정리를 호출하기 전에 두 가지를 모두 확인하십시오.

### 직업 : `quality-gate`

`lint` 이후에(lint 작업의 ESLint 보고서 읽기) 유닛 샤드 및 `test-coverage` 와 병렬로 실행됩니다. 적용 범위를 기다리지 않습니다. 실패 시 블록이 병합됩니다.

| 스크립트                     | 검증                                                                                                                                                            | 블로킹        |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `quality:collect`            | `quality-metrics.json` 방출합니다(ESLint warning/error lint 작업 보고서, OpenAPI 및 i18n UI 적용 범위에서 계산됩니다. 이 작업에는 적용 범위 보고서가 없습니다). | 예(래칫 상류) |
| `quality:ratchet`            | `coverage.*` 제외한 `quality-baseline.json` 의 각 측정항목은 회귀되지 않았습니다(`--allow-missing --except coverage.`; ESLint 경고 ≤ 기준선).                   | 예            |
| `check:duplication`          | 코드 중복(jscpd@4)은 `quality-baseline.json` 의 기준선을 초과하지 않습니다.                                                                                     | 예            |
| `check:complexity`           | 파일 수준 순환 복잡도는 한도를 초과하지 않습니다(core ESLint `complexity` + `max-lines-per-function`).                                                          | 예            |
| `check:cognitive-complexity` | 인지 복잡도 래칫(`eslint-plugin-sonarjs`) — 별도의 ESLint 패스; CI 둘 다 단일 `check:complexity-ratchets` 단계로 병합되어 실행됩니다.                           | 예            |
| `check:dead-code`            | 사용되지 않은 내보내기/파일 래칫(knip)이 기준선에 비해 회귀하지 않습니다.                                                                                       | 예            |
| `check:compression-budget`   | 압축 벤치마크 예산 — 엔진당 토큰 절감 하한선은 회귀해서는 안 됩니다.                                                                                            | 예            |
| `check:type-coverage`        | 백분율 유형의 래칫(`type-coverage`)은 회귀하지 않습니다. 주로 `typecheck:noimplicit:core` 포함합니다.                                                           | 예            |
| `check:codeql-ratchet`       | 개방형 CodeQL 경고 횟수가 회귀되지 않습니다( `gh api` 통해 읽음, 토큰 없이 우아한 건너뛰기). — 새로 고침 주기 및 수동 트리거: 아래 "CodeQL 래칫" 참조           | 예            |
| `check:type-scale-ratchet`   | 키트 유형 스케일: 12px 미만의 크기와 `src/` 의 `font-bold` 만 감소합니다(`typeScaleSubFloorSizes`, `typeScaleFontBold`). 또한 사전 커밋 후크에서도              | 예            |

#### 커버리지 래칫은 `test-coverage` 에서 작동합니다.

`quality-baseline.json` 의 `coverage.*` 측정항목은 `quality-gate` 에서 판단되지 않습니다. `test-coverage` 작업("범위")은 병합된 보고서(`coverage/coverage-summary.json`)를 작성하는 단계 직후에 이를 자체적으로 판단합니다.

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` 이름이 접두사로 시작하는 측정항목을 유지하고, `--except <prefix>` 다른 모든 측정항목(`scripts/quality/lib/metric-filter.mjs`)을 유지합니다. `--only coverage.` 사용하면 수집기는 적용 범위 요약만 읽고 다른 것은 읽지 않습니다. ESLint walk나 Lint 아티팩트가 없으므로 `test-coverage` `lint` 에 의존하지 않습니다.
- `test-coverage` 의 실행은 엄격합니다. `--allow-missing` 없으므로 보고서에 포함되지 않은 기준선의 `coverage.*` 측정 항목은 작업에 실패합니다. 기준 지표를 선택하지 않는 필터(접두사의 오타)는 지표를 0으로 전달하는 대신 2를 종료합니다.
- 기준의 모든 측정항목은 정확히 두 가지 작업 중 하나로 판단됩니다. `tests/unit/build/quality-ratchet-coverage-split.test.mjs` 기준선과 `ci.yml` 읽고 두 조각이 겹치거나 측정항목을 제외하면 실패합니다.

분할 이유: `quality-gate` `test-coverage` 적용 범위 요약만 읽을 때까지 기다렸는데, 이로 인해 전체 작업이 CI 중요 경로 끝에 놓이게 되었고, `--allow-missing` 는 부재 적용 범위 보고서를 건너뛴 적용 범위 래칫으로 전환했습니다. 이제 결정론적 래칫은 유닛 샤드나 적용 범위 작업에 발생하는 모든 작업을 실행합니다. 적용 범위 회귀는 더 이상 "Quality Ratchet"이 아닌 `test-coverage` 작업("Coverage" 확인)에 실패합니다.

#### 단위 적용 범위: 샤드당 병합

각 `test-unit` 샤드는 자체 원시 V8 적용 범위를 접고, `test-coverage` 16개 결과를 결정하는 보고서에 접습니다. 모든 이벤트(풀 요청, 푸시, 옴니 큐 후보, `merge_group`, 디스패치)에서 다음을 수행합니다.

- 각 샤드는 원시 V8 적용 범위로 제품군을 실행하고 이를 봉인하고(`prepare-v8-coverage.mjs pack`) 봉인된 아티팩트를 하나의 부분 집계(`prepare-v8-coverage.mjs merge-shard`, 허용, 검증 및 `prepare` 사용하는 접기 포함)로 접어서 `coverage-partial-<attempt>-<shard>` 로 업로드합니다. 부분은 접혀진 봉인된 원시 매니페스트(`pack-manifest.json`, 바이트당 바이트)를 전달합니다. 녹색 샤드는 다른 어떤 것도 업로드하지 않습니다. 빨간색 샤드는 여전히 원시 파일을 `failed-unit-coverage-<attempt>-<shard>` 로 업로드합니다.
- `test-coverage` `select-v8-coverage.mjs <receipt> 16 partial` 사용하여 각 샤드의 생산자를 선택합니다(패키징, 병합 및 업로드 단계가 완료된 샤드의 최근 시도 성공: 자체 수신 정책 `v8-shard-partial-provenance-v1` 에 따라 원시 아티팩트가 따르는 규칙). 아티팩트 ID별로 16개의 부분을 다운로드하고 접은 다음(`prepare-v8-coverage.mjs combine`) 위의 임계값과 적용 범위 래칫을 사용하여 c8 보고서를 렌더링합니다.

닫히지 못했습니다. 부분이 누락된 경우, 다른 시도, 실행 또는 후보인 경우, 변경된(패킹된 또는 원시 해시) 경우, 부분 이름 아래의 원시 아티팩트인 경우, 영수증이 선택한 것이 아닌 경우, 다른 체크아웃 루트에 병합된 `combine`, 또는 전달하는 봉인된 매니페스트가 아닌 원시 입력, 바이트 또는 후보 소스를 명시한 경우 zqa는 c8이 실행되기 전에 작업을 중지합니다. `prepare` 및 `merge-shard` 원시 아티팩트 이름 아래의 부분을 거부하며 예상되는 모든 샤드는 계측된 적용 범위를 가져와야 합니다. 봉인된 매니페스트에 대한 확인은 선언적입니다. 이는 부분이 해당 원시 파일에서 접혀졌기 때문에 부분이 위조되고 이전에 전달된 위조된 원시 아티팩트와 마찬가지로 일치하는 매니페스트를 사용하여 다시 봉인된 것이 아니라 부분과 전달되는 매니페스트가 일치함을 증명합니다. `tests/unit/build/v8-shard-partials.test.mjs` 와 `tests/unit/build/v8-partial-selection.test.mjs` 거부를 고정합니다. `tests/unit/build/ci-coverage-per-shard.test.mjs` 워크플로를 고정하고 해당 단계를 처음부터 끝까지 실행합니다.

실제 실행에서 측정됨(46251359087 및 46277472990): 부분 무게는 25–29 MB 이고 샤드의 원시 아티팩트 무게는 2.6–2.8 GB 입니다. 샤드는 40~70초 더 오래 실행됩니다. `merge-shard` 55~90초가 걸리고 대체하는 원시 업로드는 15~26초가 걸립니다. 내부 병합으로 측정된 가장 느린 샤드는 27.8분이 걸렸으며, 이는 `test-unit` 제한인 35(모든 이벤트에서)보다 약 7분이 걸렸습니다. 병합 단계에는 두 개의 상한이 있으므로 중단된 병합은 단계에서 실패하고 샤드는 여전히 원시 파일을 유지합니다. 명령은 작업 셸 내부의 `timeout --kill-after=30s 300` 에서 실행되고 단계의 6분 `timeout-minutes` 실행기 에이전트의 백스톱으로 유지됩니다. 후보 b156의 샤드 3이 중단되었을 때(작업 142010779551, 30분 후 작업 제한으로 취소됨) 에이전트의 한도만으로는 실행되지 않았습니다. 해당 힙은 V8 격리당 2048 MB 입니다. 메인 스레드와 최대 4개의 확인 스레드는 러너의 16 GB 내부에 유지되며, 여기서 8192 MB 각각 40 GB 허용합니다. 시간은 `test-coverage` 로 돌아옵니다. 더 이상 원시 아티팩트(126–259초, 21.8 GB 대신 211 MB 의 부분 부분)를 다운로드하지 않고, 더 이상 러너 디스크를 먼저 해제하지 않으며(52–147초, 호스트된 러너는 해당 단계가 실행되기 전에 87 GB 여유 공간이 있었습니다), 더 이상 원시 접기를 실행하지 않으므로 Merge + 보고 + 게이트가 711–764를 차지합니다. s; `combine` 26~29초가 걸렸습니다.

**숫자에 하나의 변화가 있습니다.** 샤드별 접기는 모든 함수(해당 실행에서 비교된 87,079개의 함수, 다른 개수의 함수는 없음)의 모든 오프셋에서 실행 횟수에 대한 모든 원시 입력의 전체 접기와 동일하며 동일한 명령문, 행 및 함수에 대해 일치합니다. 인접한 범위가 중첩되는 방식에 동의하지 않습니다. 병합 라이브러리는 모든 단계에서 동일한 개수의 인접한 범위를 결합하므로 중첩은 샘플이 만나는 순서에 따라 달라지며 c8은 범위당 하나의 분기를 계산합니다. 이 실행에서 샤드당 폴드는 1,360개의 추가 분기와 총 1,359개의 추가 분기를 계산했습니다. 84.86%는 84.93%(+ 0.07포인트)가 되었습니다. 이는 노이즈가 아닌 방법의 일회성 이동입니다. 전체 접기의 동일한 입력을 재정렬하면 159개의 원시 파일 샘플에서 분기 수가 최대 10,838개 중 5개만큼 이동했습니다. 이로 인해 커버리지 래칫이 움직이지 않습니다. `coverage.branches` (기준선 65.08, 위쪽 방향)는 낙하 시에만 실패하고 `--require-tighten` 는 권고이고 `_policy.requireTighten` 는 `false` (속도 단계)입니다. 기준선은 이번 변경이 아닌 릴리스에 의해 다시 측정됩니다.

**스위치가 어떻게 결정되었는지.** 스위치가 전환될 때까지 샤드별 병합은 풀 요청 시 전체 접기 옆에 섀도우로 실행되었으며 `scripts/ci/compare-v8-coverage-shadow.mjs` 두 가지를 비교했습니다(아티팩트 `coverage-shadow-compare`, 14일 유지). `acceptable` 는 또한 분기 총계가 측정된 차수 노이즈(참조의 0.05%) 내에 유지되도록 요구했습니다. 이는 위의 중첩 차이가 구성을 초과하므로 스위치의 기준은 `equivalent` 입니다. 즉, 동일한 입력, 스크립트, 함수 및 소스 맵, 모든 오프셋에서 동일한 개수, 동일한 명령문, 행 및 함수입니다. 전체 접기(`prepare`, 종류 이름이 지정되지 않은 경우에도 `select-v8-coverage.mjs` 계속 제공됨) 및 로컬 사용을 위한 비교 유지: 동일한 봉인된 원시 아티팩트를 양방향으로 접어서 비교합니다.

**알려진 한계.** 부분에는 변환 증거가 없으므로 `combine` 한 샤드의 소스 레이아웃을 다른 샤드의 레이아웃에 투영할 수 없습니다. 즉, 다른 체크아웃 루트(`partial-checkout-roots-differ`) 아래에 병합된 부분을 거부합니다. 호스팅된 러너는 하나의 경로에서 체크아웃하므로 샤드가 다르지 않습니다. 풀 요청의 테스트 샤드를 자체 호스팅 슬롯(2026-10-28 이후 꺼짐)으로 보내는 저장소 변수는 이를 다른 경로에서 실행합니다. 켜져 있으면 부분이 해당 증거(`docs/ops/RUNNER_BOX.md`)를 전달할 때까지 모든 풀 요청의 적용 범위 작업이 거부되어 실패합니다.

실행 횟수를 변경하는 한 가지 사례가 알려져 있습니다. 즉, 횟수를 전달하는 함수 수준 샘플(블록 세부 정보 없음)입니다. V8은 실행되지 않은 경우에만 블록 세부 정보 없이 함수를 보고하며, 171,000개의 실제 함수 샘플에는 개수가 포함된 함수가 나타나지 않습니다. 증분 병합은 처음 두 샘플의 개수를 유지하므로 결과는 어떤 샘플이 먼저 만나는지에 따라 달라집니다.

### 직업 : `quality-extended`

작업 수준 `continue-on-error` 없는 혼합 작업: `--ratchet` 통과하는 단계는 `quality-baseline.json` 에 비해 측정된 회귀에서 작업에 실패합니다. `check:circular-deps` 및 스캐너 설치 단계만 권고 사항입니다(단계 수준 `continue-on-error: true`). 외부 스캐너는 `gh release download` 통해 설치됩니다. gitleaks가 없으면 `check:secrets` 자체 건너뛰고(종료 0), `check:vuln-ratchet`, `check:workflows` 및 `check:openapi-breaking` 는 측정이 누락되면 실패하여 닫힙니다.

| 스크립트                 | 검증                                                                                                                                                                                         | 블로킹                                        |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:circular-deps`    | 순환 종속성 없음(dpdm)                                                                                                                                                                       | **자문**                                      |
| `check:bundle-size`      | 번들 크기는 한도를 초과하지 않습니다. 측정할 수 없는 크기도 실패                                                                                                                             | **--ratchet 로 차단**                         |
| `check:secrets`          | 바이너리가 없으면 비밀 스캐닝(gitleaks) — 건너뜁니다.                                                                                                                                        | **--ratchet 로 차단**                         |
| `check:vuln-ratchet`     | 종속성 취약성(osv-scanner)은 — 회귀하지 않습니다. 측정되지 않은 경우 `--ratchet` INCOMPLETE (종료 2)로 실패합니다.                                                                           | **--ratchet 로 차단**                         |
| `check:workflows`        | 워크플로 린트(actionlint + zizmor) missing/broken 스캐너, 유효하지 않은 보고서 또는 래칫 기준 누락이 INCOMPLETE 로 실패합니다. 유효한 결과는 선택한 strict/advisory/ratchet 정책을 따릅니다. | 실행이 필요합니다. CI 의 지즈모어 래칫 블로킹 |
| `check:openapi-breaking` | 고정된 이벤트 커밋에 대한 공개 API 계약(PR merge-base, push before, merge-group base; scheduled/manual checkout 첫 번째 상위) 필요한 측정이 실패하여 닫혔습니다.                             | **--ratchet 로 차단**                         |

### 직업 : `docs-sync-strict`

승인된 PRs 에서 `main` 또는 `release/**` 의 문서 또는 코드 변경 사항에 대해 실행됩니다. 실패 시 블록이 병합됩니다. `quality.yml` 의 `docs-gates` 작업은 이러한 변경 사항에 대해 `check:docs-all` 도 실행합니다.

| 스크립트                       | 검증                                                                                                                                               | 블로킹                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | 아래 6개의 서브게이트를 순차적으로 실행하는 메타게이트                                                                                             | 예                         |
| ↳ `check:docs-sync`            | CHANGELOG 및 OpenAPI 버전 일관성, PR 루트를 편집할 때 엄격한 `llm.txt` 미러링, 릴리스 모드에서 전체 미러 확인                                      | 예                         |
| ↳ `check:docs-counts`          | 산문으로 계산됩니다(공급자 수, 마이그레이션 수 등). 두 가지 모드: PRs 기능의 `pr`, 다른 곳의 `release` — 아래 "파생 값" 참조                       | 예                         |
| ↳ `check:env-doc-sync`         | `.env.example` 의 모든 환경 변수는 문서 테이블에 문서화되어 있으며 그 반대도 마찬가지입니다.                                                       | 예                         |
| ↳ `check:deprecated-versions`  | OmniRoute (3.6.x 및 이전)에 명시적으로 귀속된 버전을 플래그합니다. 날짜를 무시합니다.                                                              | `--strict` 로만 가능       |
| ↳ `check:doc-links`            | 문서의 내부 마크다운 링크는 실제 파일(`[text]`/`(path)` 형식)로 해석됩니다.                                                                        | 예                         |
| ↳ `check:fabricated-docs`      | 문서에 인용된 경로, 환경 변수, CLI 명령, 후크 이름 및 파일 경로가 코드베이스에 존재합니다. `--strict` 통한 하드 게이트; 플래그가 없는 소프트 페일. | 예( CI 의 `--strict` 통해) |
| `check:cli-i18n`               | CLI `t()` 키는 `bin/cli/locales/en.json` 에 존재합니다(두 모드 모두). 릴리스 모드에서만 `en.json` 사용한 pt-BR / zh-CN / zh-TW 패리티              | 예                         |
| `check:openapi-coverage`       | OpenAPI 사양은 적어도 실제 경로의 래칫 바닥을 다룹니다.                                                                                            | 예                         |
| `check:openapi-security-tiers` | `openapi.yaml` 의 보안 계층 주석은 `routeGuard.ts` 분류와 일치합니다.                                                                              | **차단(한 방향)**          |
| `check:openapi-routes`         | `openapi.yaml` 의 모든 경로는 실제 `route.ts` (환각 방지)로 확인됩니다.                                                                            | 예                         |
| `check:docs-symbols`           | `docs/**/*.md` 의 모든 `/api/...` 참조는 실제 `route.ts` (환각 방지)로 확인됩니다.                                                                 | 예                         |
| `i18n translation drift`       | `docs/i18n/**` 미러 대 `.i18n-state.json` PRs 에 대한 — 권고(미러는 변환 웨이브에 의해 새로 고쳐짐), push 및 nightly에 엄격함                      | **자문** PRs 에서          |

#### 번역 미러는 파생된 파일입니다(PR 모드 대 릴리스 모드).

번역 웨이브(`docs/i18n-*` / `chore/i18n-*`, 예정된 `i18n-mirror-refresh.yml` 포함) 및 릴리스 새로 고침은 번역된 미러 및 `.i18n-state.json` 다시 작성합니다. 루트 `llm.txt` 변경하는 기능 PRs 도 기계적 복사본을 커밋합니다. 미러 게이트는 `scripts/check/lib/gateMode.mjs`, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, Actions 이벤트 순서로 해당 모드를 해결합니다. 로컬 실행의 기본값은 `release` 입니다.

- `check:docs-sync` 릴리스 모드에서 모든 검사를 실행합니다. PR 모드는 package.json/OpenAPI 버전, 루트 CHANGELOG 제목 및 대체된 문서를 확인합니다. `config/quality/derived-paths/*.json` 에서 번역 작성자로 선언된 헤드 브랜치는 두 가지 미러 검사를 엄격하게 실행합니다. `llm.txt` 또는 그 복사본을 편집하는 PR 는 엄격한 `llm.txt` 검사를 실행하고, 번역된 CHANGELOG 미러를 편집하는 PR 엄격한 CHANGELOG 검사를 실행합니다. 두 문서 작업 모두 Actions PR merge 커밋의 첫 번째 상위 항목을 diff 기반으로 사용합니다. PR 이 루트 `llm.txt` 변경하면 `node scripts/i18n/sync-llm-mirrors.mjs` 실행하고 루트 변경 사항으로 출력을 커밋합니다. 다른 PRs 의 경우 일관성 검사는 모든 미러가 존재할 때 상속된 `llm.txt` 드리프트를 허용하고 `---` 구분 기호를 유지하며 루트 본문 또는 대부분의 미러가 공유하는 본문을 전달합니다.
- `check:pr-derived-paths` 커밋된 복사본이 로캘 헤더를 포함하여 기본 버전의 복사기 출력과 일치할 때 루트 `llm.txt` 변경과 함께 이러한 기계적 복사본을 허용합니다. 다른 번역은 기존 파생 패밀리 규칙을 따릅니다.
- 일반 로컬 실행은 기본적으로 릴리스 모드로 설정되기 때문에 사전 커밋 후크는 `check-docs-sync.mjs --mode=pr` 실행합니다. 릴리스 모드에서는 기본에서 상속된 오래된 미러가 변환 웨이브가 실행될 때까지 모든 후속 커밋을 차단합니다. 동일한 규칙이 Husky 후크에 의해 실행되는 모든 모드 인식 게이트에 적용되며, 후크는 `--mode=pr` 통과하고 릴리스 모드 실행은 엄격한 판정을 제공합니다.
- 미러 콘텐츠 단위 테스트(`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — 릴리스 모드는 모든 로케일을 확인합니다. PR 모드는 `.i18n-state.json` (전체 파일 해시 또는 테스트 핀 섹션의 기록된 섹션 해시)에 따라 영어 소스에 현재 있는 미러만 어설션하고 이유가 있는 오래된 미러를 건너뜁니다. `target_hash` 출처 확인은 두 모드 모두에서 모든 로케일에 대해 실행됩니다. 신선도는 `## ` 섹션당, `run-translation.mjs` 해시 단위입니다. 긴 섹션(이 파일의 게이트 인벤토리는 절반 정도임)은 편집 내용이 미러를 오래 유지하고 PR 모드 어설션이 다음 웨이브까지 건너뛴다는 것을 의미합니다. 영어 소스에 더 이상 포함되지 않는 앵커는 전체 파일 비교로 대체됩니다.
- `i18n translation drift` PRs 에 대한 — 권고, 푸시, 야간 및 릴리스 컷이 엄격하므로 오래된 미러는 릴리스로 제공될 수 없습니다.

`scripts/i18n/sync-llm-mirrors.mjs` ( `syncLlmMirrors()` 사용하여 `--dry-run` 로도 내보냄)는 소스를 변경하는 PR 의 `llm.txt` 미러를 다시 작성합니다. 릴리스 새로 고침, 번역 웨이브 및 예약된 `i18n-mirror-refresh.yml` 도 이를 실행합니다. 예약된 새로 고침은 연습 실행을 통해 상속된 드리프트를 감지하고 `check:docs-all` 이전의 복사본을 동기화합니다.

`docs/diagrams/` 아래에 12개의 README SVGs 생성됩니다(`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` 모두 재생성합니다). 각각에는 커밋된 파일이 릴리스 모드에서 오래되면 실패하는 바이트 비교 단위 테스트(`tests/unit/docs/readme-*-svg.test.ts`, 작업 `test-unit`)가 있습니다. PR 에서 `check:generated-artifacts` PR 편집을 SVG 판단하고 베이스의 드리프트는 릴리스 새로 고침에 남습니다( [생성된 파일 및 파생 기준선](#generated-files-and-derived-baselines-written-at-release) 참조) — 및 `check:docs-counts` `<text>` 노드 — 에서 표준 번호를 읽습니다. 이는 개요 단계에서 파일의 모든 윤곽선 문자열을 보이지 않는 `<text>` 로 유지하는 이유입니다. SVG 표준 번호 검사는 `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`)에 나열된 파일을 읽습니다: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, `public/images/tier-flow-dark.svg` 및 `tier-flow-light.svg`; 영원히 무료, 카탈로그 항목, 반복 풀 및 득점 요인 주장도 `promise-pillars.svg`, `free-tier-budget.svg` 및 `strategies-grid.svg` 로 읽습니다. 이러한 생성기가 그리는 수(공급자 총계, MCP 도구, 라우팅 전략, 영구 무료 공급자 등)는 리터럴이 아닌 `docs/reference/derived-facts.json` 부터 `scripts/docs/readmeFacts.mjs` 까지의 사실 스냅샷에서 나오므로 모든 분기에서 다이어그램을 재생성하면 커밋된 파일이 재생산됩니다. `free-tier-budget.svg` 동일한 스냅샷(`code.freeTierBudget`, 사실 프로브 기록의 카탈로그 요약)에서 행을 가져오므로 `FREE_MODEL_BUDGETS` 에 대한 변경 사항은 CI 빨간색으로 바꾸는 대신 다음 새로 고침 시 카드에 도달합니다.

### 파생된 값: `pr` 및 `release` 게이트 모드

PR 기능은 공급자, 마이그레이션, MCP 도구 및 전략 수, README SVG 번호, 사실 스냅샷 등 기본 상태에 따라 달라지는 값을 절대 쓰지 않습니다. 한 단계는 릴리스와 야간 파생 새로 고침 PR 에 의해 실행되는 모든 `npm run release:refresh-derived` 를 다시 계산합니다. 그래서** 릴리스 사이에 기본은 설계상 라이브 코드 뒤에 있습니다.** , 트리를 라이브 코드와 비교하는 게이트 또는 테스트는 형제가 공급자를 추가한 후 모든 PR 에서 빨간색으로 표시됩니다. 따라서 파생된 값을 판단하는 게이트는 `scripts/check/lib/gateMode.mjs` 에 의해 해결되는 두 가지 모드 중 하나로 실행됩니다(첫 번째 일치 항목이 승리함).

1. 명령줄에서 `--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` 환경 변수(`pr` 또는 `release`)
3. automatic, from the GitHub Actions event: a `pull_request` whose head is not `release/v*`, a `merge_group`, or a push to `omni-queue/**` → `pr`; everything else (push, schedule, dispatch, the release PR `release/v* → main`, any local run) → `release`.

각 모드에서 `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`)가 실패하는 것은 무엇입니까?

| 방법      | 실패                                                                                                                                                                                                                                                                                                                                                               | 생생한 사실이 필요합니다 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `release` | 모든 확인, 트리에서 수집된 사실에 대한 엄격한 동일성(게이트가 항상 가졌던 동작): 오래된 개수, 버전, 적용 범위 또는 SVG 번호는 STRICT 드리프트입니다.                                                                                                                                                                                                               | 예                       |
| `pr`      | 변경 사항만 동일한 클레임 추출기를 사용하여 PR 베이스와 다릅니다. (1) 해당 수표 및 파일에 대한 베이스에 존재하지 않는 관리 값("PR 관리되는 번호를 편집하고 — 해당 행을 베이스 텍스트로 복원합니다"); (2) 기본이 수행되고 머리가 손실된 필수 청구입니다. 사실이 필요하지 않은 내용 불변성은 릴리스 모드에서처럼 실행됩니다. 릴리스 전용 검사가 나열되고 건너뜁니다. | 아니요                   |

에이전트 지침 파일은** 아니요** 파생된 개수: `AGENTS.md`, `llm.txt` (및 해당 `docs/i18n/*/llm.txt` 복사본), bs `AGENTS.md` 분기, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` 및 모든 `skills/*/SKILL.md` 는 소스(예: `src/shared/constants/routingStrategies.ts` 의 `ROUTING_STRATEGY_VALUES` ) 및 대신 `npm run facts` 가리킵니다. 불변 "파생 개수 없음(에이전트 지침 파일 …)"은 두 모드 모두에서 개수(공급자, 마이그레이션, MCP 도구 및 범위, 라우팅 전략, 채점 요소, 모드 팩)에 실패하므로 릴리스 새로 고침 시 지침 파일을 다시 작성할 필요가 없습니다.

`pr` 모드에서 작성자 분기는 관리되는 값인 `chore/derived-*` (야간 새로 고침 PR), `release/v*` 및 변환 웨이브 `docs/i18n-*` 및 `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)를 편집할 수 있습니다. 대기열 배치(`merge_group`, Mergifydrafts, `omni-queue/**`)는 다시 평가되지 않습니다. 이미 평가된 게이트의 PRs 하나씩 합산합니다.

종료 코드: `0` clean · `1` STRICT 드리프트(또는 `--strict` 사용한 소프트 드리프트) 또는 관리 값 위반 · `2` 인프라 — 코드 사실을 수집할 수 없습니다(tsx 프로브가 실패하거나 시간 초과되었습니다. 시간 초과는 `OMNIROUTE_FACTS_TIMEOUT_MS`, 기본값은 600000ms입니다). 또는 CI 에서 PR diff 기반을 확인할 수 없습니다. 종료 2는 문서의 차이가 아닙니다. 작업을 다시 실행하거나 환경을 수정합니다.

각 모드가 실행되는 위치:

| 어디                                                                                 | 방법                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 기능 PR — `ci.yml` 작업 `docs-sync-strict`, `quality.yml` 단계 "문서 정확도"         | `pr` (자동); 작업은 기본을 `BASE_SHA` 로 전달하고 `fetch-depth: 2` 로 체크아웃합니다.                                                                                                                         |
| `merge_group`, `omni-queue/**` 후보, 병합 열차의 전체 게이트 목록                    | `pr`                                                                                                                                                                                                          |
| PR (`release/v* → main`), 푸시, 예약 및 수동 실행 해제                               | `release`                                                                                                                                                                                                     |
| 릴리스-그린(`scripts/quality/validate-release-green.mjs`)                            | HARD 항목은 `OMNIROUTE_GATE_MODE=pr` 와 함께 실행됩니다("기본이 중단되었습니까?"). DRIFT 항목 `derived-refresh` `npm run release:refresh-derived -- --check` 실행합니다(엄격한 보기, 기본 빨간색을 열지 않음) |
| 릴리스(`/generate-release` 단계 0a 및 1, 기술 배선은 별도의 소유자 승인 변경입니다.) | `npm run release:refresh-derived` 파생된 파일을 작성합니다. 릴리스 PR 의 자체 검사는 `release` 모드에서 실행됩니다.                                                                                           |
| `nightly-derived-refresh.yml` (일일, 최고 `release/vX.Y.Z`, 릴리스 동결 시 건너뛰기) | `npm run release:refresh-derived -- --profile=nightly`; diff에서는 ONE PR `chore/derived-refresh` 에서 열린 상태로 유지됩니다. 절대 병합하지 않음                                                             |

그 뒤에 있는 명령은 다음과 같습니다.

- `npm run facts` 파생된 모든 숫자를 JSON (`scripts/release/facts.mjs`)로 인쇄합니다. `--key=code.mcpTools` 하나의 값을 인쇄하고, `--snapshot` 라이브 트리 대신 커밋된 스냅샷을 읽습니다. 사실을 수집할 수 없는 경우 2번 출구로 나갑니다.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`)는 한 패스에서 파생된 파일을 다음 순서로 다시 계산합니다( `--only=` 의 단계 ID): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (스냅샷), `docker-pulls`, `numbers` (카운트 게이트의 재작성 계획이 문서에 적용된 후 해당 `docs/i18n/` 미러로 전달됨), `readme-diagrams`, `skills` (생성된 `SKILL.md`), `e2e-timings` (트리가 제공될 때까지 건너뛰기) `syncE2eTimings`), `ui-keys` ( `en.json` 가 삭제한 키를 정리하고 `--rewritten-since=<ref>` — 기본값을 사용하여 `origin/main` — 는 마지막 릴리스 이후 다시 작성된 영어 값을 다시 대기열에 넣습니다. 값은 환경이나 `.env` (`OMNIROUTE_TRANSLATION_*`, 해당 키만 읽음) 또는 Google 엔진에 구성된 백엔드에 의해 동일한 실행으로 변환됩니다. 백엔드가 없으면 `__MISSING__` 마커를 쓰지 않습니다. 릴리스 프로필이 실패하고 야간에 키를 건너뛰고 `--allow-untranslated` 의도적으로 이를 작성합니다.), `llm-mirrors` 및 `verify-generated` (쓰기 후 릴리스 모드의 `check:generated-artifacts` 및 `check:agent-skills-sync` 통과해야 합니다. `--check` 에서는 건너뛰고 `--only` 이를 생략하면 실패는 종료 2입니다). `changelog` 단계는 선택 사항입니다(`--with-changelog`, 릴리스 프로필에만 해당). `--profile=nightly` 버전 청구를 건드리지 않습니다. `-- --check` 사용하면 파일이 변경되거나 관리되는 값을 수동으로 편집해야 할 때(둘 다 나열) 아무것도 쓰지 않고 1로 종료됩니다. 인프라 장애 시 2번 출구로 나가세요. `--json` 결과를 JSON 로 인쇄합니다. `docker-pulls` 단계는 Docker Hub에서 `diegosouzapw/omniroute` 및 `cheaperinference/omniroute` 의 풀 카운트를 합산하고 형식화된 배지를 `docs/badges/docker-pulls.json` 에 씁니다. `--check` 에서는 단계를 건너뛰고 Docker Hub 요청이 실패할 경우 기존 배지 파일을 그대로 유지하면서 새로 고침이 계속됩니다.
- `docs/reference/derived-facts.json` 는 마지막 새로 고침에 사용된 사실의 스냅샷입니다. 새로고침만 씁니다. README SVG 생성기는 이를 읽고 PR 시간 단위 테스트는 커밋된 문서와 생성된 파일을 — 와 절대 라이브 코드와 비교합니다. 제품군의 단일 라이브 비교는 `tests/unit/check-docs-counts-sync.test.ts` 의 "릴리스 새로 고침이 주기를 닫습니다"입니다. 라이브 사실을 통해 메모리에 적용된 새로 고침의 재작성 계획은 보고하지 않는 STRICT 드리프트를 남기지 않으며 재계획은 아무것도 변경하지 않습니다.

로컬로 재현하려면(로컬 실행의 기본값은 `release` 입니다):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

해결 가능한 기반이 없으면( `BASE_SHA`/`BASE_REF` 없음, 로컬 `origin/release/v<version>` 없음) 로컬 `pr` 실행은 경고를 인쇄하고 실패하는 대신 diff를 건너뜁니다.

### 직업 : `i18n-ui-coverage`

| 스크립트                          | 검증                                                                                                                                                                                    | 블로킹                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (인라인) | UI i18n 키 적용 범위는 ≥ 65%입니다.                                                                                                                                                     | 예(두 모드 모두)         |
| `check:ui-icu`                    | 모든 UI 카탈로그의 모든 메시지는 `IntlMessageFormat` 로 컴파일됩니다.                                                                                                                   | 예(두 모드 모두)         |
| `check-ui-value-drift` (인라인)   | 다시 쓴 영어** 값** 오래된 번역을 남기지 않습니다                                                                                                                                       | 예(릴리스 모드에만 해당) |
| `check-new-key-coverage` (인라인) | 에이** 새로운** 영어 키는 모든 로케일 — 에서 번역되며 `__MISSING__:` 마커는 거부됩니다.                                                                                                 | 예(릴리스 모드에만 해당) |
| `check-key-completeness` (인라인) | 모든 UI 카탈로그(및 `--catalog=cli` 사용하는 모든 CLI 카탈로그)는 `en.json` 의 키 세트를 정확하게 전달합니다. `pr` 모드에서 각 카탈로그는 PR 병합 베이스에서 자체적으로 변경되었습니다. | 예(두 모드 모두)         |
| `check-translation-ratio`         | 로캘별 실제 번역 비율(영어와 동일/자리 표시자/허용 목록 외부 누락된 잎) `config/quality/i18n-translation-baseline.json` + slack을 초과해서는 안 됩니다.                                 | 예(릴리스 모드에만 해당) |

`fetch-depth: 0` — 필요합니다. 가치 드리프트 게이트는 `en.json` 병합 기반과 비교합니다.

**두 가지 모드(2026-11-13 이후).** PR 기능은 `en.json` (및 `bin/cli/locales/en.json`)의 키를 추가하거나 다시 작성하며 다른 로케일에는 영향을 주지 않습니다. `check:pr-derived-paths` (작업 `pr-test-policy`, 제품군 `config/quality/derived-paths/translation.json`)는 PR 기능이 실패합니다. 다른 로케일은 `scripts/i18n/sync-ui-keys.mjs` 에서 `syncUiKeys()` 호출하는 `release:refresh-derived`(누락된 키 추가, 삭제된 키 제거, `rewrittenSinceRef` 로 다시 작성된 영어 번역 표시, 번역) 또는 번역 웨이브에 의해 릴리스당 한 번씩 완료됩니다. 게이트는 `scripts/check/lib/gateMode.mjs` 에서 모드를 읽습니다. `pr` 모드( PRs, `merge_group`, `omni-queue/**` 기능)에서 릴리스 모드 게이트는 print `SKIP reason=pr-mode` 및 0을 종료합니다. `release` 모드(릴리스 PR, `main`, `workflow_dispatch`, 로컬 실행으로 푸시)에서는 이전처럼 엄격하며, PR 릴리스에서는 diff 인식 모드에서 `BASE_REF=origin/main` 얻으므로 사이클이 추가되거나 다시 작성된 모든 키를 판단합니다. `--mode=pr` 사용하여 로컬에서 기능 PR 결과를 미리 봅니다.

`pr` 모드(번역 웨이브, 릴리스 새로 고침, 번역 전용 수정)에서 여전히 로케일 카탈로그를 변경하는 PR 건너뛰지 않습니다. `check-key-completeness` 병합 기반(`scripts/i18n/lib/touched-catalogs.mjs`)의 동일한 카탈로그에 대해 변경된 각 카탈로그를 판단하고 카탈로그에서 손실된 키, `en.json` 에 부족한 키, 실제 번역이 `__MISSING__:` 마커 또는 영어 텍스트로 바뀌거나 PR 건드리지 않은 영어 문자열의 placeholders/tags 더 이상 보간하지 않는 값에 대해 실패합니다. PR 의 새로운 카탈로그는 전체 `en.json` 키 세트를 전달해야 합니다. 이는 PR 가 다루는 카탈로그의 경우 비율 및 CLI 패리티 게이트가 볼 수 있는 내용을 다룹니다.

로케일 패리티 단위 테스트(`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`)는 `tests/_helpers/localeParityMode.ts` 통해 동일한 모드를 따릅니다. `pr` 모드에서는 키 패리티 어설션을 건너뛰고 릴리스에서 병합 기반 이후 영어가 변경된 키의 자리 표시자 패리티를 새로 고칩니다(단위 테스트 작업의 얕은 체크아웃에서 읽을 수 없는 모든 키). 그 도우미는 바로** 오직** 승인된 모드 조건 건너뛰기: `check:test-masking` `.skip(` 및 `{ skip: true }` 계산하지만 반환되는 계산된 `{ skip: "<reason>" }` 는 계산하지 않으므로 `tests/unit/locale-parity-mode.test.ts` 이를 사용하도록 허용된 테스트 목록을 고정합니다. — 추가는 해당 목록에 대한 검토된 편집입니다.

#### `check-ui-value-drift` — 오래된 번역 게이트

다른 게이트가 구조적으로 볼 수 없는 하나의 i18n 회귀를 포착합니다. 즉, 영어 값이 다시 작성되고 _이전_ 영어에서 파생된 번역이 그대로 유지되므로 영어가 아닌 사용자는 자신 있게 표현된 현재 잘못된 사본을 계속 읽습니다.

이건 진짜로 배송됐어요. Antigravity 로그인 도우미가 도착했을 때 `oauthModal.googleOAuthWarning` 다시 작성되었습니다(#5203).** 43개 로케일 중 39개** 운영자에게 해당 공급자에 대해 완료할 수 없는 흐름 — "전체 URL 복사하여 아래에 붙여넣으십시오"라고 지시하는 텍스트를 유지했습니다. 다음과 같은 이유로 #8463 까지는 눈에 띄지 않았습니다.

- `sync-ui-keys` 다음과 같은 키만 백필합니다.** 결석한** , 절대 그렇지 않습니다** 탁한** ;
- `check-ui-keys-coverage` _presence_ 키를 계산하므로 오래된 번역은 포함된 것으로 점수를 매깁니다.
- `check-translation-drift` `docs/i18n/<locale>/**.md` 문서 미러 zqc를 추적하며 — `src/i18n/messages/*.json` 읽지 않습니다. 작업 `docs-sync-strict` 에서 실행됩니다. PRs 에 대한 권고, 푸시 및 야간에 엄격합니다. 변환 웨이브는 PR 기능이 아닌 미러를 새로 고칩니다.

**기준선 지원이 아닌 차이점을 인식합니다.** 병합 베이스의 `en.json` 작업 트리와 비교합니다. 영어 값이 변경된 모든 키에 대해 아직 손대지 않은 번역이 남아 있는 로케일은 오래되었습니다. 이건 고의로** 기존 부채를 동결합니다** — a diff는 오랜 번역이 어떤 고대 영어에서 왔는지 밝힐 수 없으므로 게이트는 현재 변경 사항이 무엇에 영향을 미치는지 판단합니다. 대안(키별 해시 기준)은 ~ 600 KB 생성 파일의 비용이 들며, 기존 기준 중 가장 큰 것인 3 × i18n PR 마다 휘젓습니다.

그것을 만족시키는 두 가지 방법:

1. 영향을 받은 번역을 업데이트하거나
2. 이를 `__MISSING__:<new english>` — 로 설정하면 런타임이 수정된 영어(`src/i18n/request.ts::deepMergeFallback`, #7258)와 번역을 위한 주요 대기열을 제공합니다.

문자열의 경우** 의미** 바뀌었다, 선호하다** 키 이름 바꾸기** : 새 키는 오래된 번역을 상속받을 수 없습니다. 이것이 #8463 사용하는 패턴입니다.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

기본 카탈로그를 읽을 수 없으면(기본 참조가 없는 얕은 복제) `check-openapi-breaking` 미러링하여 `SKIP reason=base-unresolved` 로 0을 종료합니다. 릴리스 모드 전용: PR 기능은 영어를 다시 작성하고 거기서 중지합니다. 릴리스 새로 고침은 뒤에 남겨진 번역을 표시합니다(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, 동일한 `findStaleTranslations`).

### 직업 : `i18n`

전체 i18n 검증 매트릭스(로케일당 하나의 작업) 직업 전체가 자문입니다.

| 스크립트                        | 검증                 | 블로킹                                            |
| ------------------------------- | -------------------- | ------------------------------------------------- |
| `validate_translation.py quick` | 로케일별 번역 완성도 | **자문** (전체 작업의 `continue-on-error: true` ) |

### 직업 : `pr-test-policy`

풀 요청에서만 실행됩니다.

| 스크립트               | 검증                                                                                                                                      | 블로킹 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` 또는 `bin/` 에서 프로덕션 코드를 변경하는 PRs 는 테스트를 포함하거나 업데이트해야 합니다(엄격한 규칙 #8) | 예     |
| `check:test-masking`   | 변경된 테스트 파일은 순 어설션 수를 줄이거나 `assert.ok(true)` 동어반복을 추가하지 않습니다.                                              | 예     |
| `check:pr-evidence`    | PR 본문은 변경에 대한 test/VPS 증거를 인용합니다( PR 산문 — 취약성을 파악하여 엄격한 규칙 #18 기계화합니다. 백로그 참조).                 | 예     |

### 직업 : `test-vitest`

`build` 이후에 실행됩니다. 실패 시 블록이 병합됩니다.

| 모음곡           | 검증                                                  | 블로킹                                                                                                   |
| ---------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP 서버(110개 도구), autoCombo, 캐시 — vitest 실행자 | 예                                                                                                       |
| `test:vitest:ui` | UI 구성요소 테스트 — vitest runer                     | **블로킹** — 기존 오류는 `vitest.config.ts` 에서 명시적으로 제외됩니다. 새로운 실패로 인해 작업이 실패함 |

### 직업 : `test-doc-pinned`

문서나 메시지 카탈로그(`code != 'true'` 및 `docs == 'true'` 또는 `i18n == 'true'`)를 변경하는 코드 없이 풀 요청에 대해 실행됩니다. 실패 시 병합을 차단합니다(작업의 `if` 미러링하는 승인 조건 `pr-without-code`).

이러한 PR 단위, Vitest 및 통합 작업을 건너뛰지만 일부 테스트에서는 문서 또는 카탈로그를 파일(`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`)로 읽습니다. 2026년 11월 28일까지는 옴니 큐 배치에서만 실행되었으며, 하나를 깨뜨린 문서 PR 전체 배치를 빨간색으로 바꿨습니다.

| 스크립트                                      | 하다                                                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | 변경된 문서나 카탈로그의 이름을 지정하는 추적된 테스트 파일 또는 이를 포함하는 디렉터리를 나열합니다.                                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` 및 `test:vitest:ui` 명령을 사용하여 해당 목록을 실행하고 `package.json` 에서 읽습니다. |

변경된 파일은 풀 요청의 병합 커밋에서 읽혀지며 병합(`git diff --name-only --no-renames HEAD^1 HEAD`)에 대한 첫 번째 상위 항목입니다. PR 가 기본 팁 위에서 변경하는 내용과 이름 바꾸기의 두 경로가 모두 포함됩니다. 작업은 이벤트 이름을 SHA 로 지정하지 않고 아무것도 가져오지 않으며 체크아웃이 두 상위 병합이 아닌 경우 실패합니다.

테스트에서는 경로 리터럴, 가져오기(상대 또는 `@/` 및 `@omniroute/open-sse/` 별칭을 통해) 또는 정적 디렉터리가 계산되는 보간법이 포함된 템플릿(`docs/i18n/${locale}/...` 이름 `docs/i18n`)을 통해 파일 이름을 지정합니다. 한 수준의 도우미가 따릅니다. 즉, 변경된 파일의 이름을 지정하는 `tests/` 또는 `scripts/` 아래의 비테스트 모듈은 파일을 가져오거나 경로 이름을 지정하는 모든 테스트를 고정합니다. 테스트 실행 측면에서 선택 오류가 발생했습니다. 이 작업의 어떤 제품군도 수집하지 않는 파일(e2e 사양, 하위 패키지 테스트)은 작업 요약에 나열되지만 실행되지 않습니다.

빈 선택은 설치 전에 작업을 종료합니다. diff의 코드를 사용하면 작업이 건너뜁니다. 단위, Vitest 및 통합 작업은 모든 테스트를 실행합니다.

선택 항목에서 여전히 볼 수 없으므로 여전히 배치에서만 실행됩니다.

- 두 개 이상의 도우미 모듈(도우미의 도우미)을 통해 도달한 문서
- 스크립트 경로를 리터럴로 명명하지 않고 테스트가 생성하는 스크립트나 테스트가 가져오는 `src/` 또는 `open-sse/` 아래의 모듈이 읽은 문서입니다.

### 야간 워크플로(예약, 자문)

이는 cron 일정(및 `workflow_dispatch`)에 따라 실행되며 PRs 에서는 실행되지 않습니다. 모두 자문입니다.

| 작업 흐름              | 검증                                                                                                                            | 블로킹   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `nightly-property`     | 무작위 시드 + 높은 실행 횟수를 사용한 빠른 확인 속성 테스트                                                                     | **자문** |
| `nightly-resilience`   | 힙 성장 게이트, 카오스 결함 주입, k6 load/soak                                                                                  | **자문** |
| `nightly-llm-security` | Promptfoo 주입 가드(블록 모드) + garak 프로브(공급자 비밀 없이 건너뛰기)                                                        | **자문** |
| `nightly-schemathesis` | `docs/openapi.yaml` — 표면 사양 위반/처리되지 않은 500s(Fase 8 B.4)를 사용하여 라이브 OmniRoute 에 대한 OpenAPI 계약 퍼징(도식) | **자문** |
| `nightly-mutation`     | 빠른 단위 차선 — 생존 돌연변이 표면에 대한 Stryker 돌연변이 테스트 점수 약한 주장                                               | **자문** |
| `nightly-compat`       | 지원되는 `engines.node` 범위 전체의 노드 엔진 호환성 매트릭스                                                                   | **자문** |

성능 기준(힙, TTFB, 빌드 시간)은 제한되지 않고 기록됩니다. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)를 참조하세요.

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
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — 는 CI 와 같은 방식으로 모든 숫자 게이트를 측정하고 게이트당 남은 헤드룸(`scripts/quality/baseline-headroom.mjs`)을 인쇄합니다. 야간 `baseline-headroom` 작업은 워크플로 실행 요약에 테이블을 게시하고 해당 JSON/Markdown 보고서를 `baseline-headroom-<run_id>` 로 업로드하여 90일 동안 유지됩니다. 경고 및 위험 행은 한도의 10% 이내이거나 이미 초과한 게이트를 식별합니다. 예산 소모에 대한 조기 경고로 이 보고서를 검토하세요. 문제가 있는 게이트의 `_rebaseline_*` 노트를 검사합니다. 해당 작업은 더 이상 영구적인 문제를 생성하거나 업데이트하지 않습니다. #12149 이전 보고서 기록을 보존합니다.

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
