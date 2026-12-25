# RTK Compression (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK 압축은 터미널 및 도구 출력을 위한 OmniRoute의 명령어 인식 압축 엔진입니다. 대부분의 컨텍스트 증가가 테스트 로그, 빌드 출력, 패키지 관리자 노이즈, 셸 기록, Docker 출력, git 출력 및 스택 트레이스에서 발생하는 코딩 에이전트 세션을 위해 설계되었습니다.

RTK는 `defaultMode: "rtk"`로 직접 실행하거나 스택형 파이프라인의 첫 번째 단계로 실행할 수 있으며, 일반적으로 다음과 같이 구성합니다.

```txt
rtk -> caveman
```

이 순서는 먼저 노이즈가 많은 머신 출력을 압축한 다음, Caveman이 나머지 산문을 요약하도록 합니다.

업스트림 RTK는 명령어 출력에서 `60-90%`의 절감률을 보고합니다. README의 샘플 세션에서는 표준 토큰이 `~118,000`개에서 RTK 토큰 `~23,900`개로 줄어들어 `79.7%`가 절감됩니다(`~80%`). OmniRoute는 Caveman 입력 압축과 결합한 스택형 절감률 계산에 이 업스트림 평균값을 사용합니다.

```txt
RTK 평균:       80% 절감
Caveman 입력:   46% 절감
스택형:         1 - (1 - 0.80) * (1 - 0.46) = 89.2% 절감
범위:           1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## 압축 대상

내장 카탈로그는 현재 다음 카테고리에 걸쳐 56개의 필터를 제공합니다:

| 카테고리  | 예시                                                          |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo 테스트   |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, 일반 셸 로그                            |
| `docker`  | `docker ps`, Docker 로그                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON 출력, 스택 트레이스, 일반 출력 폴백                      |

`open-sse/services/compression/engines/rtk/commandDetector.ts`의 감지기는 필터를 선택하기 전에
출력을 분류합니다. 명령어 클래스만으로는 충분하지 않은 경우, 필터가 명령어 패턴이나 출력 정규식으로도
매칭될 수 있습니다.

## 필터 해석

RTK는 다음 순서로 필터를 로드합니다.

1. 신뢰된 경우에만 `.rtk/filters.toml` 및 `.rtk/filters.json`의 프로젝트 필터.
2. `DATA_DIR/rtk/filters.toml` 및 `DATA_DIR/rtk/filters.json`의 전역 필터.
3. `open-sse/services/compression/engines/rtk/filters/`의 기본 제공 필터.

같은 범위 내에서는 RTK TOML 스키마 v1 필터가 OmniRoute JSON 필터보다 우선합니다. 가져온 명령어별 필터가 해당 범위의 더 광범위한 필터를 재정의할 수 있도록 TOML `match_command` 표현식은 명령어 유형 일치보다 먼저 확인됩니다. 파일 형식과 관계없이 프로젝트 범위가 여전히 전역 범위보다 우선합니다.

정규식 필터는 도구 출력이 에이전트에게 표시되는 방식을 변경할 수 있으므로 프로젝트 필터에는 의도적으로 신뢰 검증이 적용됩니다. 다음 중 하나가 참이면 프로젝트 필터 파일이 허용됩니다.

- `rtkConfig.trustProjectFilters`가 `true`입니다.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`이 설정되어 있습니다.
- `.rtk/trust.json`에 프로젝트 필터 파일과 일치하는 SHA-256 해시가 포함되어 있습니다.

신뢰 파일 예시:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

해시는 별개입니다. `filtersSha256`는 `.rtk/filters.json`을 신뢰하고, `filtersTomlSha256`는 `.rtk/filters.toml`을 신뢰합니다. 어느 한 파일을 편집하면 해당 파일의 신뢰 항목만 무효화됩니다. 전역 파일은 관리자가 설치하며 기존 전역 필터 신뢰 동작을 사용합니다.

사용자 정의 필터는 하나의 필터 객체이거나 필터 객체의 배열일 수 있습니다. 유효하지 않은 사용자 정의 필터는 건너뛰며 `/api/context/rtk/filters` 진단에서 보고됩니다. 유효하지 않은 기본 제공 필터는 즉시 실패합니다.

## RTK TOML 스키마 v1 호환성

OmniRoute는 RTK TOML 스키마 v1을 사용하는 선언적 필터 파일을 파싱하고, 검증하고, 테스트하고, 설치할 수 있습니다.
지원되는 필드는 `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, 그리고 `[[tests.<filter>]]` 인라인 테스트입니다.
알 수 없는 필드, 유효하지 않거나 안전하지 않은 정규식, 동시에 지정된 제거/유지 규칙, 1 MiB를 초과하는 파일,
그리고 알 수 없는 필터에 대한 참조는 거부됩니다. 인라인 테스트에 실패한 파일은 검토를 위해 검증할 수는 있지만
설치하거나 로드할 수는 없습니다. 사용자 지정 파일 로드 실패에는 계속해서 페일 오픈이 적용됩니다.
즉, 유효하지 않은 파일은 건너뛰며 나머지 필터는 계속 작동합니다.

OmniRoute는 클라이언트가 이미 캡처한 도구 출력을 수신하므로 `filter_stderr = true`는
프로세스 캡처를 변경할 수 없습니다. 이 필드는 아무 작업도 하지 않는 옵션으로 허용되며, 검증 시 경고가 반환됩니다.
이는 의도적으로 RTK 실행 파일, 셸 훅, Rust 명령 구현 또는 신뢰 저장소 레이아웃과의 완전한 호환성이 아니라
**RTK TOML 스키마 v1 호환성**으로 설명됩니다.

대시보드의 고급 RTK 보기는 붙여넣거나 업로드한 TOML을 허용합니다. 검증은 읽기 전용입니다.
설치 시 제한적인 권한으로 `DATA_DIR/rtk/filters.toml`을 원자적으로 작성하고, 재시작 없이
실시간 필터 카탈로그를 새로 고칩니다. 기존 파일을 교체하려면 명시적인 `overwrite`
확인이 필요하며, 먼저 `DATA_DIR/rtk/filters.toml.bak`을 생성합니다.

## 필터 DSL

필터는 [압축 규칙 형식](./COMPRESSION_RULES_FORMAT.md)에 설명된 JSON 스키마를 사용합니다.
런타임은 다음 단계를 순서대로 적용합니다.

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> 줄 삭제/포함
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

주요 필드:

| 필드                         | 목적                                                     |
| ---------------------------- | -------------------------------------------------------- |
| `rules.stripAnsi`            | 일치 여부를 확인하기 전에 터미널 색상/제어 시퀀스 제거   |
| `rules.filterStderr`         | 일치 여부 확인/필터링 전에 일반적인 stderr 접두사 정규화 |
| `rules.replace`              | 순서대로 정규식 치환 적용                                |
| `rules.matchOutput`          | 출력이 알려진 조건과 일치할 때 간결한 요약 반환          |
| `rules.matchOutput[].unless` | 오류/실패 패턴이 있을 때 단축 처리 건너뛰기              |
| `rules.dropPatterns`         | 불필요한 줄 제거                                         |
| `rules.includePatterns`      | 조치 가능한 줄 우선 유지                                 |
| `rules.collapsePatterns`     | 일치하는 반복 줄 축약                                    |
| `rules.deduplicate`          | 필터별 옵트인: 연속된 중복 줄 축약                       |
| `rules.truncateLineAt`       | 유니코드에 안전한 줄별 잘라내기                          |
| `rules.onEmpty`              | 모든 줄이 필터링된 경우 사용할 대체 메시지               |
| `tests[]`                    | 검증 게이트에서 사용하는 인라인 샘플                     |

기본 제공 필터에는 인라인 `tests[]` 샘플이 포함되어야 합니다. 사용자 지정 필터에도,
특히 여러 프로젝트에서 공유되는 경우 인라인 샘플을 포함하는 것이 좋습니다.

## 회선 중복 제거(2개 계층)

RTK 두 개의 독립 레이어에서 중복 라인을 축소합니다.

1. **필터별 `deduplicate` (선택, 기본값 `false`).** 필터는 잘리기 전에 해당 필터의 일치하는 출력 내에서 연속된 중복 행을 축소하도록 `rules.deduplicate: true` 설정할 수 있습니다. 이것은 `lineFilter.ts` 내부에서 실행됩니다. 레거시 필터의 경우 필터가 `collapsePatterns` 정의하면 자동으로 활성화됩니다. 스키마: `open-sse/services/compression/engines/rtk/filterSchema.ts` 의 `deduplicate: z.boolean().default(false)`.
2. **엔진 전체 `deduplicateThreshold` (기본값 `3`).** 모든 필터가 실행된 후 엔진은 전체 결과(`deduplicateRepeatedLines`, `engines/rtk/index.ts` 에 적용됨)에서 `>= deduplicateThreshold` 동일한 연속 라인의 실행을 축소합니다. 정규화 시 값은 2~100으로 제한됩니다.

필터별 패스가 먼저 실행되고(필터 내부에서) 엔진 전체 패스가 마지막으로(조인된 출력에서) 실행되므로 두 패스는 이중 계산 없이 구성됩니다.

## 라인 그룹화(`enableGrouping`)

`rtkConfig.enableGrouping`이 `true`이면(기본값 `false`) RTK는 중복 제거 후 결과에 추가로
`groupSimilarLines` 처리를 실행하여 바이트 단위로 동일하지는 않지만 _거의 동등한_ 연속 라인 구간을
축약합니다. `rtkConfig.groupingThreshold`(기본값 `3`)는 그룹화를 실행하는 최소 연속 길이입니다.
이는 `deduplicateThreshold`에 구조적으로 대응하는 기능입니다. 중복 제거는 정확히 같은 반복을
처리하고, 그룹화는 "작은 차이가 있지만 형태가 같은" 라인을 처리합니다. 두 플래그 모두
`key_value` 테이블에 저장되는 `rtkConfig` JSON의 일부이므로(위의 구성 참조) 재시작 후에도
설정이 유지됩니다.

## 구조적 렌더러(선택)

도구 결과를 필터로 잘라내는 대신 형식별로 요약할 수 있습니다. 이는 기본적으로 꺼져 있으며 기능 플래그 `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` ( [기능 플래그](../reference/FEATURE_FLAGS.md) 참조), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` 및 압축 정책이 RTK 허용하는 요청( `safe` 요청은 RTK 실행하지 않으므로 이 경로에 도달하지 않습니다)이 모두 필요합니다. 그 중 하나라도 꺼지면 출력은 레거시 파이프라인과 바이트 동일합니다. 플래그는 압축 진입점에서 요청당 한 번 읽혀지고 요청과 함께 메모 키 및 압축 작업자로 이동합니다. `stepConfig` 에서는 설정할 수 없습니다.

첫 번째 형식은 통합 `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`)입니다. 모든 파일 헤더, 중요한 메타데이터(생성, 삭제, 이름 변경, 복사 및 모드 변경 파일), 모든 덩어리 헤더 및 모든 변경된 줄을 유지하고 전체 입력에서 계산된 파일당 `# +N -M` 수를 추가하고 Blob ID 및 변경되지 않은 컨텍스트를 삭제합니다. 디스패치는 `engines/rtk/renderers/structural.ts` 에 있습니다.

- 필터, 중복 제거 또는 자르기 전에 원본 출력에서 실행됩니다. 허용되는 요약은 토큰 회계 및 원시 출력 보존에 바로 적용됩니다.
- 형식은 상관 쉘 명령(`git diff` / `git show`)이 있을 경우에서 나오고, 그렇지 않으면 첫 번째 줄의 diff 서명에서 나옵니다. 비쉘 도구, 보조 텍스트 및 코드 블록은 한 가지 예외를 제외하고 여기로 라우팅되지 않습니다. 도구 이름으로 선택된 기본 `Grep` 도구(아래 "검색 일치" 참조); 응답 본문에는 적합한 `local_shell_call_output` 만 있습니다. `is_error: true` 로 표시되거나 `cache_control` 운반하는 Anthropic `tool_result` 블록은 이전과 마찬가지로 그대로 반환됩니다.
- 충실하게 요약할 수 없는 인식된 차이점이 반환됩니다.** 변하지 않은** : 결합된(병합) diff, 충돌 마커, 바이너리 섹션(`Binary files … differ`, `GIT binary patch`), 선언된 줄 수가 일치하지 않는 덩어리, 단어 비교 출력(`--word-diff`, `--color-words` 또는 변경된 줄이 없는 덩어리), 잘린 섹션 또는 후행 텍스트. 요약이 `maxLinesPerResult` / `maxCharsPerResult` 초과하거나( `effectiveMaxLines` 의 강도 스케일링 이후, 한 줄 아래로 절대 내려가지 않으므로 `0` 의 `maxLinesPerResult` 는 레거시 경로에서와 마찬가지로 여기에서 정확히 한 줄 예산임) 토큰에서 더 작지 않은 경우에도 동일하게 적용됩니다.
- 분석 한도: 한 줄에 512 KiB, 8,192 줄 또는 16 KiB (UTF-8 바이트)를 초과하여 입력하면 구문 분석기를 건너뛰고 레거시 RTK 사용합니다. 발생률을 측정할 수 있도록 규칙 `rtk:structural:over-budget` 기록됩니다.
- 명령과 일치하는 프로젝트 또는 전역 필터, 명시적으로 활성화된 필터 또는 명시적으로 비활성화된 일치 필터는 레거시 경로를 유지합니다. `rtkConfig.renderers` 허용 목록은 형식 이름(`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, 테스트 출력용 실행기 이름 및 아래 목록 형식)과 일치합니다.

### 파일 목록

`engines/rtk/renderers/fileListing.ts` 디렉터리 및 파일 목록을 요약합니다. 모든 이름과 경로는 유지됩니다. 경로 정보가 없는 열만 삭제됩니다. 괄호 안에 허용 목록 이름이 있습니다.

| 소스(`rtkConfig.renderers` 이름)               | 다음 사람이 인정함                                                                                                                                              | 요약                                                                                                                                                                                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ls -l` (`shell-ls`)                           | `l` 포함하는 짧은 옵션 클러스터와 상관된 명령                                                                                                                   | `total` 라인, 항목당 `mode size name` (symlink는 `name -> target` 유지). 링크 수와 날짜가 삭제됩니다. 모든 라인의 동일한 owner/group 하나의 `owner:group` 라인이 되며, 그렇지 않으면 항목별로 유지됩니다.                                                    |
| `find` (`shell-find`)                          | 상관 명령                                                                                                                                                       | 처음 나타나는 순서대로 `dir/ (N)` 와 N 들여쓰기된 이름으로 디렉토리별로 그룹화된 경로입니다. 항목이 3개 미만인 디렉터리는 전체 경로를 유지합니다.                                                                                                            |
| `tree` (`shell-tree`)                          | 상관 명령 또는 (명령 없음) 루트 라인, 라인 2의 커넥터 및 개수가 일치하는 바닥글                                                                                 | 문자(유니코드, ASCII 및 줄바꿈 없는 레이아웃)를 그리는 대신 레벨당 두 개의 공백, 하위 항목이 있는 디렉토리 뒤에 `/`, 바닥글은 그대로 유지됩니다.                                                                                                             |
| 기본 `Glob` 및 디렉토리 목록(`native-listing`) | 도구 이름 `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` 또는 `dir` (모든 경우) | 한 줄에 하나의 경로(선택적으로 개수가 일치해야 하는 `Found N files` 헤더 뒤에 있음) `find` 와 같이 그룹화되지만 Glob 결과의 순서가 의미가 있기 때문에 디렉터리가 변경되면 경로 실행이 종료됩니다. `tool_result` / 도구 메시지 봉투는 절대 건드리지 않습니다. |

목록이 반환되었습니다.** 변하지 않은** 라인이 분류되지 않은 경우: 진단(`find: …: Permission denied`, `ls: cannot open …`), 잘림 메모, 검색 일치(`path:12:text`), 잘못된 `Found N` 또는 트리 바닥글 수, 혼합 CRLF/LF 끝(단독 CR 이름의 일부일 수 있음) 또는 레이아웃을 변경하는 옵션(`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF 목록은 LF 로 읽고 요약됩니다. `-l` 없는 `ls`, `head`/`tail`/`sort`/`uniq`/`cat` 이외의 항목으로의 파이프 및 상관된 명령이 없는 `find` 또는 `ls` 결과는 레거시 경로에 유지됩니다. 토큰을 저장하지 않거나 RTK 줄 및 문자 제한을 초과하지 않으면 원본도 유지됩니다.

### 검색 일치 항목(`rg`, `grep`, `ag`, 기본 `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, 형식 `shell-grep`)는 콘텐츠 모드 검색 출력을 요약합니다. 여기서 모든 줄은 `path:line:text` (`rg -n`, `grep -rn`)입니다. 파일별로 처음 표시된 순서대로 경로, 총 일치 항목 수, 처음 5개 일치 항목(줄 번호 포함) 및 `(+N omitted)` 개수를 유지합니다. 한 줄짜리 `N matches in M files` 헤더가 요약을 엽니다. 명령은 상관된 셸 호출(`rg`, `grep`, `ag`)에서 인식되며 출력도 일치 목록처럼 열려야 합니다. 그렇지 않으면 레거시 경로가 실행됩니다. `rg` 및 `grep` 의 경우 명령은 줄 번호도 요청해야 합니다(`-n`, `--line-number`, `--vimgrep`; `-n` / `-N` / `--no-line-number` 의 마지막이 승리함). 숫자 접두사가 없으면 숫자 접두사는 위치가 아니라 파일 내용이므로 출력은 변경되지 않은 상태로 돌아옵니다.

기본 `Grep` 도구는 `structural.ts` 의 `NATIVE_TOOL_ROUTES` 를 통해 도구 이름(대소문자 구분 안 함)으로 라우팅됩니다. RTK 비쉘 도구에서 쉘 필터를 실행하지 않기 때문입니다. 콘텐츠 모드 출력은 같은 방식으로 요약됩니다. 선택적인 `Found N matches` 헤더와 `[Showing results with pagination = …]` 바닥글은 그대로 유지되므로 봉투는 그대로 유지됩니다. `files_with_matches`, count 및 "일치 없음" 출력은 일치 목록처럼 열리지 않으며 레거시 경로에 유지됩니다.

렌더러는 전체 목록의 유효성을 검사하고 맞지 않는 첫 번째 줄, 즉 컨텍스트 줄(`path-12-text`) 또는 `--` 구분 기호, `Binary file … matches` 알림, `rg: … No such file or directory` 와 같은 I/O 오류, 빈 줄, 숫자가 아닌 줄 필드 또는 모호한 콜론이 있는 경로( Windows 드라이브 경로)를 거부합니다. 따라서 유효하게 시작하고 알 수 없는 행으로 끝나는 목록은 부분 계산이 아닌 전체가 반환됩니다.

### Git 상태(`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, 형식 `git-status`)는 텍스트 v1 모양(선택적 `## branch` 줄, 그 다음 `XY path` 항목)만 허용합니다. 이는 분기 라인을 그대로 유지하고 항목을 `staged`, `unstaged`, `unmerged`, `untracked` 및 `ignored` 로 분할하고 각각의 합계를 표시합니다. 두 축에서 변경된 파일(`MM`)은 각 축의 문자와 함께 두 축 모두 아래에 표시됩니다. 이름을 바꾸고 복사하면 양쪽(`R old.ts -> new.ts`)이 유지됩니다. Staged, Unstaged 및 Unmerged 항목이 전체 나열됩니다. 추적되지 않고 무시된 파일은 총계와 처음 세 개의 이름이 포함된 디렉터리별로 그룹화됩니다. 인용된 경로(공백 또는 특수 바이트가 있는 이름)는 작성된 대로 나열되며 다시 그룹화되지 않습니다.

명령은 이 형식(`--porcelain`, `--porcelain=v1`, `-s`, `--short`)을 요청해야 합니다. 사람이 읽을 수 있는 `git status` 레거시 경로에 유지됩니다. `-z` 출력(NUL 분리), 도자기 v2, 색상 코드, 알 수 없는 상태 문자, 양면 없는 이름 바꾸기, 첫 번째 줄 뒤의 `##` 줄 또는 길 잃은 줄이 전체로 반환됩니다. `-z` 및 v2는 명령만으로 인식되므로 잘림 필터에 도달하지 않습니다.

### 테스트 실행기 출력(Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`)는 통과한 것으로 입증된 테스트 실행을 요약합니다. 형식은 상관된 명령(`vitest`, `jest`, `pytest`, `npx`, `pnpm exec`, `yarn`, `python -m` 및 `uv run` 뒤에 있음)에 의해 이름이 지정됩니다. `npm test` 와 같은 패키지 스크립트는 출력 자체가 실행기를 식별하는 경우에만 라우팅합니다. 명령이 없으면 아무것도 추측할 수 없습니다. `rtkConfig.renderers` 허용 목록 이름은 `test-vitest`, `test-jest` 및 `test-pytest` 이며 허용되는 요약에는 `rtk-render:test-summary` 태그가 지정됩니다.

- **유지된:** 주자의 자신의 합계(Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` 및 마지막 `N passed, M skipped in Xs` 줄), 생략된 진행 줄의 수가 포함된 한 줄 메모 뒤에 있습니다. 파일별 전달, 테스트별 및 진행 도트 라인이 삭제됩니다.
- **분류가 엄격합니다.** 출력은 ANSI 코드가 제거된 상태로 읽혀지며(요약에는 아무 것도 포함되지 않음), 비어 있지 않은 모든 줄은 통과 실행을 위해 러너가 인쇄하는 줄이어야 합니다. 러너의 개수는 서로(선언된 총계가 결과와 동일함) 및 진행 라인(최종 개수에 대한 pytest 점 및 `PASSED` 라인, 파일 및 스위트 개수에 대한 Vitest 및 Jest 파일당 라인)과 일치해야 하며 최종 요약이 있어야 합니다. `failed: 0` / `0 failed` is accepted; 0보다 큰 실패 또는 오류 개수는 없습니다. `renderTestGreen` (`hasFailureSignal`)의 실패 가드는 유지되는 라인을 통해 실행됩니다.
- **다른 것들은 전부 반환됩니다.** , 레거시 필터에 전달되지 않음: 실패, 스냅샷 diff 또는 스택 추적, 콘솔 또는 `stdout |` 블록, pytest 경고, 적용 범위 테이블, 누락되거나 잘린 요약, 장황한 Jest 제목, xdist 또는 감시 모드 출력, 터미널 다시 그리기 코드(커서 이동, 줄 지우기), 혼합 실행기 형식 또는 합산되지 않는 개수.
- 위의 분석 한도에 대한 입력은 여전히 레거시 RTK (한도 기록에 대한 테스트 명령 `rtk:structural:over-budget`)를 사용합니다.

**반복되는 로그** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, 형식 이름 `docker-logs`). 형식은 상관 명령에서만 제공됩니다. 렌더러는 바이트 동일하고 연속적이며 일상적인(레벨 `TRACE`, `DEBUG`, `INFO`, `NOTICE`, 선택적 작성 접두사 및 타임스탬프 포함) `>= 3` 행 실행을 첫 번째 행과 `[N repetições omitidas]` 로 축소합니다. 여기서 `N` 삭제된 행 수입니다. 레거시 중복 제거기가 사용하는 것과 동일한 도우미(`identicalRunLength`)를 사용하여 실행 횟수를 계산합니다. 이 도우미의 출력은 변경되지 않습니다. 다른 모든 항목은 그대로 순서대로 복사됩니다. 반복되는 경우에도 진단 수준(`WARN`, `ERROR`, `FATAL`, ...), 공유 심각도 어휘에서 오류 단어를 언급하거나 결과(`started`, `finished`, `listening`, ...)를 전달하는 루틴 라인, 연속 라인(스택 프레임, 페이로드, 빈 라인) 및 연속 라인을 소유하는 루틴 레코드입니다. 다른 라인으로 구분된 두 개의 버스트는 별도로 계산됩니다. 생략 표시와 같은 모양의 선이 이미 포함된 입력은 모호하며 축소할 실행이 없는 모든 텍스트와 마찬가지로 변경되지 않고 반환됩니다.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`)는 들여쓰기된 하나의 JSON 문서를 압축합니다. `JSON.parse` 로 전체 텍스트의 유효성을 검사한 다음 선형 문자열 인식 스캔을 통해 토큰 사이의 공백(공백, 탭, CR, LF)만 제거하므로 출력은 재직렬화가 아닙니다. 키 순서, 중복 키, 숫자 어휘소(`9007199254740993`, `1.50`, `1E+400`) 및 문자열 이스케이프는 입력된 대로 바이트 단위로 나오고 문자열 내부 공백은 유지됩니다.

- 라우팅: 상관 명령은 `--output` 플래그나 `--output json` 없는 `jq`, `cat <file>.json` 또는 `aws` 여야 합니다(다른 모든 `--output` 레거시 경로에 유지됩니다). 텍스트는 `{` 또는 `[` 로 시작해야 합니다. 명령이 없는 통화는 JSON 로 라우팅되지 않습니다. `rtkConfig.renderers` 허용 목록은 `jq`/`cat` 의 경우 `json-output`, `aws` 의 경우 `aws` 과 일치하며 이는 기존 탐지기가 사용하는 것과 동일한 이름입니다.
- 이미 압축된 JSON 또는 제거할 공백이 없는 문서가 반환됩니다.** 변하지 않은** . 샘플링이나 생략 모드가 없습니다.
- 정확히 하나의 유효한 문서가 아닌 텍스트(잘림, 후행 쉼표, 연결된 여러 문서, 후행 단어)는 변경되지 않고 반환됩니다.
- `maxCharsPerResult` 에 맞지 않는 압축된 문서는 다른 형식과 마찬가지로 변경되지 않은 채 반환됩니다.
- 분석 한도(512 KiB, 8,192줄, 한 줄에 16 KiB )를 초과하는 입력은 파서 호출(`rtk:structural:over-budget`) 없이 레거시 RTK 로 이동합니다.
- 구조적 경로가 켜져 있으면 JSON 로 라우팅된 호출은 더 이상 레거시 `structured-table` 렌더러에 도달하지 않습니다. 객체의 JSON 배열은 테이블로 잘라내는 대신 모든 행과 열로 압축되거나 그대로 유지됩니다. 테이블 렌더러는 변경되지 않았으며 여전히 다른 모든 경우(플래그 꺼짐, 예산 초과 입력, 다른 명령)를 제공합니다.

## 코드 주석 제거(`stripCodeComments` / `preserveDocstrings`)

`rtkConfig.applyToCodeBlocks`가 활성화된 경우 RTK는 펜스 코드 블록에서 주석도 제거할 수 있습니다.

- `stripCodeComments`(기본값 `false`) — 옵트인 방식입니다. `true`이면 RTK는 JavaScript 및
  TypeScript 펜스 블록에서 주석을 제거합니다. 과거에는 이 플래그를 읽기만 하고 실제로 적용하지
  않았으므로, 운영 환경에서 예고 없이 동작이 변경되는 것을 방지하기 위해 기본값은 "보존"으로
  유지됩니다.
- `preserveDocstrings`(기본값 `true`) — 주석 제거 시 JSDoc/`/** … */` 블록 주석은
  유지됩니다(해당 주석은 차지하는 바이트보다 가치 있는 API 문서를 담고 있습니다). 이러한 주석도
  제거하려면 `false`로 설정하십시오.

주석 제거는 `open-sse/services/compression/engines/rtk/codeStripper.ts`에 구현되어 있습니다.
문자열, 템플릿 및 정규식 리터럴을 주석으로 잘못 인식하지 않도록 정규식이 아닌
**TypeScript 파서**를 사용하며, JSX가 감지되면 처리를 완전히 중단합니다(따라서 JSX 표현식
컨테이너의 주석이 손상되지 않습니다). 현재 주석 제거는 **JavaScript 및 TypeScript에만**
적용됩니다. 스트리퍼의 `CodeLanguage` 집합에 포함된 다른 언어(Python, Rust, Go, Ruby, Java)는
빈 라인 및 공백 축약만 수행하며 주석은 제거하지 않습니다. 주석이 제거된 블록 처리는
`rulesApplied`에서 `rtk:code-strip` 태그로 표시됩니다.

> **참고 — GCF/테이블 형식 인코딩은 별도의 엔진입니다.** RTK에는 "GCF"
> (Graph Compact Format) 테이블형/열 기반 JSON 인코더가 포함되어 있지 **않습니다**. 이전의
> `omni-tabular` 인코더를 대체한 이 인코더는 **headroom** 엔진에 있습니다
> (`open-sse/services/compression/engines/headroom/`, 벤더링된 코덱은
> `headroom/gcf/` 아래에 있음). 이는 여기에서 설명하는 RTK 필터 파이프라인과 관련이 없습니다.

## 구성

전역 설정은 `/api/settings/compression`을 통해 사용할 수 있습니다. RTK 전용 설정은
`/api/context/rtk/config`를 통해서도 사용할 수 있습니다.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters`와 `disabledFilters`에는 필터 ID를 사용합니다(예: `test-vitest` 또는 `git-diff`).

전체 `rtkConfig` 구조는 `open-sse/services/compression/types.ts`의 `RtkConfig` /
`DEFAULT_RTK_CONFIG`에 정의되어 있습니다. 전체 객체는 SQLite `key_value` 테이블에
`namespace = "compression"`, `key = "rtkConfig"`로 하나의 JSON 값으로 저장되며
(`src/lib/db/compression.ts`), 읽을 때 `normalizeRtkConfig`를 통해 정규화됩니다. 따라서
아래의 모든 필드(예: `enableGrouping`, `groupingThreshold`, `stripCodeComments`,
`preserveDocstrings`)는 동일한 저장소를 통해 왕복 처리되며 재시작 후에도 유지됩니다.

| 키                     | 기본값  | 용도                                                           |
| ---------------------- | ------- | -------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | 엔진 전체: 축약할 연속 동일 줄의 최소 개수(2~100 범위)         |
| `enableGrouping`       | `false` | 옵트인: 거의 동일한 연속 줄 묶음을 축약                        |
| `groupingThreshold`    | `3`     | 그룹화를 트리거하는 유사한 연속 줄 묶음의 최소 개수            |
| `stripCodeComments`    | `false` | 옵트인: 펜스 코드 블록에서 주석 제거(`applyToCodeBlocks` 필요) |
| `preserveDocstrings`   | `true`  | 주석을 제거할 때 JSDoc/`/** … */` 블록 유지                    |

## API

| 경로                               | 메서드 | 용도                                      |
| ---------------------------------- | ------ | ----------------------------------------- |
| `/api/context/rtk/config`          | GET    | RTK 구성 읽기                             |
| `/api/context/rtk/config`          | PUT    | RTK 구성 업데이트                         |
| `/api/context/rtk/filters`         | GET    | 필터 카탈로그 및 로드 진단 목록 조회      |
| `/api/context/rtk/import`          | POST   | RTK TOML 스키마 v1 파일 검증 또는 설치    |
| `/api/context/rtk/test`            | POST   | 단일 텍스트 페이로드의 RTK 압축 미리 보기 |
| `/api/context/rtk/raw-output/[id]` | GET    | 보존된 민감 정보 제거 원시 출력 읽기      |
| `/api/compression/preview`         | POST   | 모든 압축 모드 미리 보기                  |

RTK 테스트 페이로드:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

압축 미리 보기 페이로드:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

관리 경로를 사용하려면 대시보드 관리 인증 또는 일치하는 API 키 정책이 필요합니다.

RTK TOML 검증 페이로드:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

검증된 파일을 전역으로 설치하려면 `"action": "install"`을 사용하세요. 기존 전역 파일의
교체를 검토하고 확인한 후에만 `"overwrite": true`를 추가하세요.

## 원시 출력 복구

RTK는 일반적으로 압축된 텍스트만 반환합니다. 디버깅을 위해 `rawOutputRetention`을 사용하면 민감 정보가 삭제된 원시 출력을 보존할 수 있습니다.

| 값         | 동작                                               |
| ---------- | -------------------------------------------------- |
| `never`    | 원시 출력을 보존하지 않음                          |
| `failures` | 실패했을 가능성이 있는 출력만 보존                 |
| `always`   | 민감 정보 삭제 후 압축된 모든 RTK 원시 출력을 보존 |

보존된 파일은 다음 경로 아래에 기록됩니다.

```txt
DATA_DIR/rtk/raw-output/
```

영구 저장 전에 일반적인 bearer token, API key, Slack token, AWS access key 및 할당 형식의 `token=...`, `secret=...`, `password=...` 값을 포함한 비밀 정보가 삭제됩니다. 분석 데이터에는 포인터 ID, 크기 및 해시 메타데이터만 저장됩니다.

## 검증 게이트

집중 검증 게이트는 외부 명령을 셸로 실행하지 않고 기본 제공 인라인 필터 테스트를 실행합니다.

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

더 광범위한 RTK 게이트는 다음과 같습니다.

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

릴리스 전에 전체 압축 게이트를 실행하세요.

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK 확장

1. 필터 JSON 파일을 추가하거나 업데이트합니다.
2. 중요한 동작을 입증하는 `tests[]` 샘플을 하나 이상 포함합니다.
3. 새로운 명령 계열의 경우 `tests/unit/compression/fixtures/rtk/` 아래에 fixture를 추가합니다.
4. 새로운 출력 클래스를 도입할 때 명령 감지 커버리지를 추가합니다.
5. 검증 게이트와 광범위한 RTK 게이트를 실행합니다.
6. 필터가 프로젝트 로컬인 경우 검토 후에만 `.rtk/filters.json`을 커밋하고 `.rtk/trust.json`을 갱신합니다.

---

## 강도 수준(v3.8.16 +)

RTK 지원합니다** 3가지 강도 레벨** 그 사이의 거래** 압축 공격성** 그리고** 안전** . 레벨은 엔진 구성의 `config.intensity` 통해 설정됩니다.

### 3가지 레벨

| 수준                | 라인 예산(`maxLinesPerResult` x) | 머리/꼬리 유지 | 토큰 절약 | 위험      | 다음에 가장 적합        |
| ------------------- | -------------------------------- | -------------- | --------- | --------- | ----------------------- |
| `minimal`           | x1.5(기본 120에서 180줄)         | 24 / 24        | ~20-40%   | 매우 낮음 | 중요한 맥락을 갖춘 생산 |
| `standard` (기본값) | x1(120라인)                      | 24 / 24        | ~50-70%   | 낮은      | 일일 코딩 세션          |
| `aggressive`        | x0.5(60줄)                       | 16 / 16        | ~70-90%   | 중간      | 긴 세션, 최대 비용 절감 |

강도는 단지**line/char 예산** . 이는 안전 스위치가 아닙니다. 모든 필터 단계는 모든 레벨에서 실행되므로 `minimal` 여전히 필터의 `dropPatterns` 일치 행을 삭제하고 해당 `includePatterns` 계속 적용합니다.

### 잘림이 발생하는 위치

예산은 `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`)로 계산되고 호출 사이트(`index.ts:369-374`)에서 `maxLinesPerResult` / `maxCharsPerResult` 로 확장되며 `smartTruncate()` (`engines/rtk/smartTruncate.ts`)에 의해 시행됩니다.

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

둘 다** 머리** 그리고** 꼬리** 각 섹션은 보존됩니다. 잘림이 시작되면 중간 콘텐츠가 삭제됩니다. 심각도 줄과 필터의 `preserve.*Patterns` 와 일치하는 줄은 해당 슬라이스 외부에 유지되며 `[rtk:truncated N lines]` 마커는 문자 전달 후에 다시 계산되므로 텍스트의 숫자는 항상 누락된 내용과 일치합니다.

### 남는 것과 잘리는 것

| 콘텐츠                   | 최소한의    | 기준        | 공격적인    |
| ------------------------ | ----------- | ----------- | ----------- |
| 오류/스택 추적           | ✅ 보존됨   | ✅ 보존됨   | ✅ 보존됨   |
| 테스트 실패              | ✅ 보존됨   | ✅ 보존됨   | ✅ 보존됨   |
| 빌드 오류                | ✅ 보존됨   | ✅ 보존됨   | ✅ 보존됨   |
| 테스트 통과(상세)        | ✅ 보존됨   | 🟡 무너졌어 | 🟡 무너졌어 |
| 일상적인 출력(정보 로그) | 🟡 무너졌어 | 🟡 무너졌어 | ❌ 떨어졌어 |
| 진행률 표시줄            | 🟡 무너졌어 | ❌ 떨어졌어 | ❌ 떨어졌어 |
| 배너 / ASCII 아트        | 🟡 무너졌어 | ❌ 떨어졌어 | ❌ 떨어졌어 |

### 라인 단계 보장

- **결과 라인은 살아남습니다.** 종료 상태 줄(`exit code 0` / `exit code 1`), 스크립트가 통과한 검사에 인쇄하는 것과 같은 대문자 상태 토큰 및 파이프라인 자체 `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` 마커는 `dropPatterns` 에서 제외되고 항상 `includePatterns` 에 의해 유지되며 절대 축소되지 않습니다(`severityVocabulary.ts:isOutcomeLine`, `lineFilter.ts` 에서 호출됨). 자세한 테스트별 줄( `ok` 로 끝나는 테스트별 줄 또는 테스트 파일 이름을 지정하는 `PASS` 줄)은 여전히 삭제할 수 있습니다. 이것이 바로 jest/cargo 포함 목록의 용도입니다.
- **필터는 명령이 확인된 경우에만 줄을 삭제할 수 있습니다.** 필터 선택도 필터 자체의 `match.patterns` 로 대체되며, 하나의 콘텐츠 적중은 신뢰도 `0.25` 입니다. 따라서 줄 삭제 단계(`includePatterns` / `dropPatterns` / `collapsePatterns`)에는 감지기 신뢰도 `>= 0.5` 또는 감지된 명령(`index.ts:258`, `filterLoader.ts:filterMatchesCommand`)과 일치하는 필터 자체 `commands` 패턴이 필요합니다. 더 약한 증거에 따르면 필터는 여전히 preserve/priority 패턴에 기여하고 있으며 아무것도 삭제할 수 없습니다.
- **다중 파일 결과는 파일당 생략됩니다.** 여러 파일(`--- path ---`, `=== path ===`, `<file path=...>`)을 연결하는 도구 결과는 세그먼트로 분할되고 각 세그먼트는 자체 헤더와 자체 콘텐츠 조각을 유지하며 각각 자체 드롭 수(`smartTruncate.ts:splitFileSegments`)가 있습니다. 헤더가 2개 미만이면 분할되지 않음을 의미하므로 단일 파일 읽기는 결코 재구성되지 않습니다.
- **비쉘 읽기는 한 번의 콘텐츠 감지기 적중으로 제한되지 않습니다.** `read`/`glob`/`grep` 스타일 도구의 경우 분류에는 일반 line/char 한도(`index.ts:isDocumentLikeRead`)를 적용하기 전에 두 개의 정렬된 콘텐츠 패턴이 필요합니다.

### 올바른 강도 선택

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### 강도 구성

**콤보별** (콤보 구성에서):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**프로그래밍 방식으로** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) 는 `CompressionEngine` 이며 `updateConfig` 메서드가 없습니다. 대신 레지스트리 도우미를 통해 엔진 구성을 업데이트하세요.

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### 효과 확인

사용** 게이트 확인** (아래 참조) 필터가 선택한 강도에서 안전한지 확인하려면:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## 사용자 정의 필터 개발(v3.8.16 +)

`engines/rtk/filters/` 디렉토리에는 다음이 포함됩니다.** 49개의 + 내장 필터 JSON 파일** . 기본값에 포함되지 않는 사용자 정의 도구의 출력을 압축하기 위해 자신만의 것을 추가할 수 있습니다.

### 필터 스키마(Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### 예: Python 역추적 필터

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### 사용자 정의 필터 로드

인식된 위치에 파일을 배치합니다.

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

필터는 시작 시 `open-sse/services/compression/engines/rtk/filterLoader.ts` 의 `loadRtkFilters()` 통해 자동으로 로드됩니다. 로더는 다음에서 필터를 검색합니다.

- 내장 카탈로그: `open-sse/services/compression/engines/rtk/filters/`
- 사용자 디렉터리: `~/.omniroute/rtk/filters/`
- 프로젝트 디렉터리: `<project>/.rtk/filters/`

프로그래밍 방식으로 필터를 로드하려면 다음 안내를 따르세요.

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### 확인

필터는 로드 시 Zod 스키마에 대해 검증됩니다. 구조가 잘못된 필터는 로드에 실패하고 오류를 기록합니다.

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

설치된 모든 필터의 유효성을 검사하려면 `open-sse/services/compression/engines/rtk/verify.ts` 에서 내보낸 `runRtkFilterTests()` 호출하세요.

### 모범 사례

1. **항상 `tests[]` 포함하세요** — 그들은 필터가 작동하고 회귀를 방지한다는 것을 증명합니다.
2. **단락에 `matchOutput` 사용** — 한 줄이 내용을 말해준다면 전체 블록을 교체하세요
3. **`strip` 보다 `keep` 선호하세요** — 명시적인 "항상 보존" 규칙은 "항상 제거"보다 안전합니다.
4. **3가지 강도 수준 모두에서 테스트** — `minimal` 라인 예산만 확대하므로 너무 많이 삭제하는 필터도 거기에서 동일하게 표시됩니다. `aggressive` 여전히 오류를 보존해야 합니다
5. **`unless` 필드 사용** "X가 있으면 트리거하지 않음"으로 — 가드가 단락됩니다.

---

## 원시 출력 복구 및 검증 게이트

RTK 출력을 적극적으로 압축하면 다음을 수행할 수 있습니다.** 원본 텍스트를 복구하세요** 디버깅, 감사 또는 재생을 위해.

### 원시 출력 복구 작동 방식

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### 원시 출력 저장소 활성화

**요청별** (콤보 구성에서):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**기본** : `rawOutput.enabled: false` (저장 공간 절약).

### 저장 비용

| 요청별               | 1MB 한도     | 10MB 캡       |
| -------------------- | ------------ | ------------- |
| 평균 압축 출력       | ~ 5KB        | ~ 5KB         |
| 원시 출력이 저장됨   | ~ 50-500KB   | ~ 500KB-5MB   |
| 1000 requests/day 로 | 50-500MB/day | 500MB-5GB/day |

> **추천** : 다음에 대한 원시 출력만 활성화합니다.** 디버깅 세션** 또는** 샘플링된 감사** , 항상 켜져 있는 것은 아닙니다.

### 원본 복구

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` 는 압축 후 `CompressionStats.rtkRawOutputPointers[]` 로 반환됩니다. 함수 서명은 `open-sse/services/compression/engines/rtk/rawOutput.ts:102` 참조하세요.

### 검증 게이트

그만큼**RTK 필터 확인** (`open-sse/services/compression/engines/rtk/verify.ts`)는 `tests[]` 에 대해 모든 필터를 검증하고 3가지 강도 수준 모두에서 동작이 올바른지 확인합니다.

**`runRtkFilterTests()` 에 전화해** 확인을 실행하려면 다음 단계를 따르세요.

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**그것이 검증하는 것** :

1. 모든 필터는 스키마 유효성 검사를 로드하고 통과합니다.
2. 모든 `tests[]` 항목은 예상되는 출력을 생성합니다.
3. `minimal` 강도는 라인 예산(x1.5)을 넓히지만 여전히 모든 필터 단계에 적용됩니다.
4. `aggressive` 강도는 오류, 테스트 실패 및 스택 추적을 보존합니다.
5. 압축된 출력은 원래 입력보다 결코 크지 않습니다.

- 출처: `open-sse/services/compression/engines/rtk/` (엔진 모듈 + `filters/`)

- **필터 변경 사항을 병합하기 전** — 항상 테스트 통과를 보장합니다.
- **RTK 엔진 업그레이드 후** — 스키마가 변경되었을 수 있습니다.
- **주기적으로 모니터링 중** — 테스트 픽스처의 드리프트를 방지합니다.
- **새로운 tool/command 제품군을 추가하는 경우** — 새로운 필터가 작동함을 증명합니다

---

## 참조

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — 전체 압축 파이프라인 개요
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — 엔진 레지스트리 및 내장 엔진
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — 사용자 정의 엔진, 언어 팩, 스택 파이프라인
- 출처: `open-sse/services/compression/engines/rtk/` (엔진 모듈 + `filters/`)
