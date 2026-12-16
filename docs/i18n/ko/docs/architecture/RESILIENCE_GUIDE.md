# Resilience Guide (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute 에는 서로 다르지만 관련된 세 가지 탄력성 메커니즘이 있습니다. 각각은 범위와 목적이 다릅니다. 라우팅 동작을 디버깅할 때 별도로 유지하십시오.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> 출처: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **복원력 토글에 대한 Env-vs-dashboard 우선 순위입니다.** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — 환경에서 시드된 옵트인 복원력 토글은 _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`)만 제공합니다. `resilienceSettings` 에 부울이 지속되었습니다(대시보드 →** 설정 → 탄력성** / `PATCH /api/resilience`, `key_value` 에 저장됨)은 env 값보다 우선합니다. 정규화(`toBoolean`, `src/lib/resilience/settings/normalize.ts`)는 저장된 부울이 존재할 때마다 이를 유지합니다. 대시보드가 이미 `false` 저장한 배포에서 이러한 환경 변수를 `true` 로 설정하면 아무것도 변경되지 않습니다. — 토글을 뒤집습니다.** 설정 → 탄력성** (또는 저장된 필드를 지우는 것) 대신.

## 1. 공급자 회로 차단기

**범위:** 전체 공급자(예: `glm`, `openai`, `anthropic`).

**목적:** upstream/service 수준에서 반복적으로 실패하는 공급자에게 트래픽 전송을 중지합니다.

**구현:**

- 핵심 클래스: `src/shared/utils/circuitBreaker.ts`
- 배선: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- 상태 API: `GET /api/monitoring/health`
- API 재설정 : `POST /api/resilience/reset`
- 래퍼: `open-sse/services/accountFallback.ts`
- DB 테이블: `domain_circuit_breakers`

**상태:**

- `CLOSED` — 일반 트래픽 허용됨
- `DEGRADED` — 트래픽은 여전히 허용되지만 증가된 공급자 오류가 추적되고 있습니다. 충분한 성공, 유효한 연결 테스트 또는 마지막 실패 종류(해당 `cooldownByKind` 값, 그렇지 않으면 `resetTimeout`, × `maxBackoffMultiplier`, 최소 하나의 쿨다운)에 대해 가장 긴 `OPEN` 보유 후 새로운 실패 없이 `CLOSED` 로 반환됩니다.
- `OPEN` — 공급자가 일시적으로 차단되었습니다. 콤보 라우팅은 건너뜁니다.
- `HALF_OPEN` — 재설정 시간 초과가 경과되었습니다. 프로브 요청이 허용됨

**구성 가능한 기본값(`open-sse/config/constants.ts`, 대시보드 → 설정 → 복원력에 표시됨):**

| 수업   | 성능 저하 시간 | 다음 시간에 열립니다. | 시간 초과 재설정 |
| ------ | -------------- | --------------------- | ---------------- |
| OAuth  | 5개의 실패     | 8개의 실패            | 60년대           |
| API 키 | 7개의 실패     | 12개의 실패           | 30대             |

`degradationThreshold` 공급자가 `DEGRADED` 에 들어갈 때를 제어합니다. `failureThreshold` 열릴 때와 건너뛸 때를 제어합니다. `PROVIDER_PROFILES.local` (2 실패/15초)는 `open-sse/config/constants.ts` 에 정의되어 있지만** 아직 연결되지 않았습니다** : `getProviderCategory()` `oauth` 또는 `apikey` 만 반환하므로 로컬 공급자는 OAuth 또는 API 키 프로필을 사용합니다.

**여행 코드:** 공급자 수준 상태만 `[408, 500, 502, 503, 504]`. 계정 수준 오류에 대해 NOT 트립을 수행합니다(대부분의 401/403/429 — 는 쿨다운 또는 잠금에 속함).

**게으른 회복:** `OPEN` 만료되면 `getStatus()`, `canExecute()`, `getRetryAfterMs()` 상태를 `HALF_OPEN` 로 새로 고칩니다. 동일한 읽기(및 다음 실패)는 오래된 `DEGRADED` 다시 `CLOSED` 로 분해합니다. 백그라운드 타이머가 필요하지 않습니다.

---

### 옵트인 글로벌 공급자 쿨다운(창문)

네번째,** 선택** 레이어(`PROVIDER_COOLDOWN_ENABLED`, 기본값** 끄다** )는 `open-sse/services/providerCooldownTracker.ts` 에서 실패한 공급자의 교차 요청 메모리를 유지하고 콤보 대상 확인을 통해 참조하여 연속적인 콤보 요청이 방금 실패한 공급자를 다시 탐색하는 것을 중지합니다. 공급자 수준 항목은 `PROVIDER_PROFILES` 창 게이트를 따릅니다.

| 윤곽   | 이후 여행(`providerFailureThreshold`) | 내부(`providerFailureWindowMs`) | (`providerCooldownMs`) 동안 냉각됨 |
| ------ | ------------------------------------: | ------------------------------: | ---------------------------------: |
| OAuth  |                                  `10` |                         `15min` |                             `5min` |
| API 키 |                                  `15` |                         `30min` |                            `10min` |

임계값 미만의 공급자는 다음과 같습니다.** ~ 아니다** 냉각으로 간주됨; 성공하면 창이 지워집니다. 대신 연결 수준 항목(`provider:connectionId`)은 지수 `minRetryCooldownMs → maxRetryCooldownMs` 백오프를 유지합니다. 재정의: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. 회귀 가드: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. 연결 쿨타임

**범위:** 단일 공급자 connection/account/key.

**목적:** 동일한 공급자에 대한 다른 연결이 계속 제공되는 동안 잘못된 키 하나를 건너뜁니다.

**구현:**

- 사용할 수 없는 것으로 표시: `src/sse/services/auth.ts::markAccountUnavailable()`
- 선택: 동일한 파일의 `getProviderCredentials*`
- 쿨다운 계산: `open-sse/services/accountFallback.ts::checkFallbackError()`
- 설정: `src/lib/resilience/settings.ts`

**연결당 필드:**

- 쿨다운이 만료될 때까지 `rateLimitedUntil` — 타임스탬프
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — 지수 백오프 카운터

**기본 쿨다운:**

- OAuth 베이스: 5초
- API 키 기반: 3초
- API 키 429: 업스트림 `Retry-After`/reset headers/parseable 재설정 텍스트를 선호합니다.
- 백오프: `baseCooldownMs * 2 ** failureIndex`

**공급자별 재시도 지연.** 공급자 세부정보 페이지에는** 재시도 지연** (자동, 15초~1시간)을 선택합니다. `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` 통해)를 저장합니다. 속도 제한 오류에 업스트림 재시도 힌트가 없으면 해당 값이 공급자에 대한 확장된 백오프를 대체하고 `backoffLevel` 0(`open-sse/services/rotationConfig.ts::overrideFor`)으로 재설정합니다. 속도 제한 오류에 대한 우선순위가 가장 높습니다. 업스트림 재시도 힌트, 연결별 `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, 공급자별 재시도 지연, env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, 확장된 백오프 순입니다. 자동으로 필드를 제거합니다. 속도 제한 이유에만 영향을 미치며 최종 상태에는 영향을 미치지 않습니다.

**공급자당 내부 `Retry-After` 한도.** 선택적 `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (정수, 1–2592000, `PATCH /api/resilience`, 기본적으로 비어 있음)는 업스트림 `Retry-After` 헤더에서 발생하는 NEW 내부 대기, 즉 `checkFallbackError()` 의 connection/model 쿨다운, 스트리밍 및 비스트리밍 오류 경로(`internalRetryAfterMs`)에서 읽은 내부 대기, 키 상태 일시 중지 및 Codex 회전 쿨다운을 제한합니다. `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`)로 유효한 프로필로 확인됩니다. 규칙:

- 설정이 저장된 후 생성된 대기만 제한됩니다. 이미 저장된 재사용 대기시간은 원래 시간에 만료됩니다.
- 최대값이 설정된 경우 `Retry-After` 양의 정수 초 또는 미래의 HTTP 날짜로 엄격하게 읽혀집니다. `60junk`, `-1`, `0`, `1.5` 및 만료 날짜는 삭제되고 유효한 `X-RateLimit-Reset` 원래 기간으로 계속 적용됩니다(제한되지 않음).
- 명시적 규칙 쿨다운, 일일(TPD), 주간 및 세션 할당량 경로, 본문/`RetryInfo` 힌트 및 합성 게이트웨이 수정은 자체 기한을 유지합니다.
- 클라이언트로 다시 전송된 `Retry-After` 는 스트리밍 오류와 비스트리밍 오류 모두에서 값이 있든 없든 이 설정으로 제한되지 않습니다. `CLIENT_RETRY_AFTER_MAX_SECONDS` 에만 영향을 받으며 업스트림으로 전송된 상태로 유지됩니다.
- 값이 없는 공급자는 이전 동작을 그대로 유지합니다. 기능 플래그가 없습니다.

**천둥 방지 무리 보호대:** 쿨타임을 과도하게 연장하거나 `backoffLevel` 두 배로 증가시키는 동시 오류를 방지합니다.

**동시성 제한 429는 백오프 사다리를 오르지 않습니다.** 본문에서 동시성 제한("동시 요청이 너무 많음", "동시성 제한", "병렬 요청 제한", GLM `并发数过高`)을 보고하는 `429` 는 계정이 정상이지만 사용 중임을 의미합니다. `checkFallbackError()` 이유 `concurrency_limited` 반환합니다. 지금 다음 연결로 장애 조치하고, 고정된 `CONCURRENCY_LIMIT_COOLDOWN_MS` (1초) 또는 업스트림 재시도 힌트에 대해 이 연결을 냉각하고, `backoffLevel` 변경하지 않고 유지하고, `skipProviderBreaker` 설정합니다. 명시적인 할당량 본문이 여전히 우선하므로 할당량 패턴과 일치하는 본문도 할당량 결과를 유지합니다. 감지: `looksLikeConcurrencyLimit()` 의 `src/shared/utils/classify429.ts`; 평결 : `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (차단기의 `FailureKind`)은 변경되지 않았으며 이러한 본문에 대해 여전히 `rate_limit` 읽습니다.

**스트림 콘텐츠 중단으로 인해 계정이 냉각되지는 않습니다.** 콘텐츠 지연 감시 장치(`open-sse/utils/streamHandler.ts`)가 시간 내에 모델 출력을 보내지 않은 스트림을 포기하면 `markAccountUnavailable()` 연결에 대한 오류를 기록하지만 쿨다운을 설정하지 않습니다. 지연은 해당 요청에 속하며 대부분 아직 출력이 없는 긴 추론 차례입니다. 운영자는 `resilienceSettings.streamStallCooldown.enabled` (기본값 `false`)를 사용하여 다시 선택할 수 있습니다.

**`p2c` 계정 선택을 위한 옵트인 대기 시간 신호입니다.** 각각의 발송된 시도는 메모리 내 롤링 윈도우에 연결당(및 연결 + 모델당) 첫 번째 바이트까지의 시간과 결과를 기록합니다. 즉, 15분 이내의 마지막 20개 샘플(`open-sse/services/connectionLatencyTracker.ts`, `src/sse/handlers/chatHelpers.ts` 의 `safeLogEvents()` 에서 기록됨)입니다. `resilienceSettings.p2cLatency.weight` `0` 보다 높으면(범위 0-20, 기본 `0` = 꺼짐), `src/sse/services/auth.ts` 의 `compareP2CConnections()` 쌍의 각 후보에 최대 `weight` 포인트를 추가합니다. 그 중 절반은 더 빠른 후보에 대한 비율로 대기 시간에서 발생하고(느린 속도의 2배가 전체 절반을 차지함) 나머지 절반은 롤링 오류율에서 발생합니다. 이 용어는 두 후보자 모두 최소 3개의 샘플을 가지고 있는 경우에만 적용되므로 새 계정에 불이익이 적용되지 않으며 상한선이 할당량 차단 및 할당량 소진 벌금 미만으로 유지됩니다. 자체 회로를 추가하지 않습니다. 실패한 계정은 여전히 휴지, 잠금 및 차단 계층에 의해 처리됩니다. `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` 으로 설정하세요.

**추론 프레임은 콘텐츠 중단 예산을 다시 시작합니다.** 추론 모델은 첫 번째 표시 토큰이 나타나기 몇 분 전에 생각할 수 있습니다. Claude 생각 텍스트가 비어 있을 수 있는 `thinking_delta` 프레임을 스트리밍하고 응답 API 는 추론 항목을 하나씩 스트리밍합니다. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`)는 이러한 프레임을 인식하고 감시자는 차례를 취소하는 대신 각 프레임에 대한 예산을 다시 시작합니다. 이는 여전히 모델 출력이 아니므로 추론만으로 끝나는 회전은 여전히 비어 있는 것으로 보고되며 추론을 중지하고 하트비트만 보내는 회전은 여전히 감시 장치를 작동시킵니다.

비어 있지 않은 서명이 있는 Kiro 의 바이너리 `reasoningContentEvent` 프레임은 실행기를 통해 이 추론 활동을 빈 `reasoning_content` 델타로 유지합니다. 서명은 전달되지 않습니다. 메타데이터, 불완전한 프레임 및 빈 서명은 콘텐츠 예산을 다시 시작하지 않습니다. 독립적인 활성 스트림 시간 초과 및 클라이언트 취소는 계속 적용됩니다(`open-sse/executors/kiro/reasoning.ts`).

**터미널 상태(NOT 쿨다운):**

- `banned` — banned-keyword / account-ban 감지에 의해 설정됩니다( [BAN_DETECTION](../security/BAN_DETECTION.md) 참조). 요청별 업스트림 거부(`request_rejected`, 예 Anthropic OAuth 403 "요청이 허용되지 않음")는 절대 설정하지 않습니다. 연결 및 모델별로 계산되며 `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1시간)로 증가하는 쿨다운으로 해당 모델을 회전에서 제외하거나 알려진 모델이 없을 때 연결을 냉각합니다. — `open-sse/services/requestRejectedStreak.ts`
- `expired` (제한된 재시도 후 터미널로 전환 — `EXPIRED_RETRY_MAX = 3` 지수 백오프 — 사용하여 계정이 영구적으로 비활성화되기 전에 일시적인 OAuth 오류가 자가 치유될 수 있음)
- `credits_exhausted`

이는 자격 증명이 변경되거나 운영자가 재설정할 때까지 지속됩니다. 일시적인 쿨다운 상태로 터미널 상태를 덮어쓰지 마십시오.

**게으른 회복:** `rateLimitedUntil` 지나면 연결이 다시 가능해집니다. 성공적으로 사용되면 `clearAccountError()` 모든 오류 필드를 지웁니다.

### Claude OAuth 사용 벽: 우선순위가 낮은 레인 + 세션 제한 재설정

**범위:** 하나의 Claude 구독(OAuth) 연결. 두 기능 모두** 연결당 옵트인** ( `providerSpecificData` 에서 연결 → Claude 섹션 → `lowPriorityMode` / `autoLimitReset` 편집, 둘 다 기본값은 꺼져 있음) 및 미러 Claude 코드의 `/low-priority` 및 `/limit-reset` 명령( Claude Code 2.1.263에서 캡처된 와이어 계약).

**구현:**

- 상태 머신 + 응답 분류: `open-sse/services/claudeLowPriority.ts`
- status/claim 클라이언트 재설정: `open-sse/services/claudeLimitReset.ts`
- 실행자 후크(헤더 주입 + 동일 계정 재시도): `open-sse/executors/base.ts::execute()`
- 옵트인 지속성: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**방아쇠:** 5시간 사용 벽 — a `429` 헤더에 `anthropic-ratelimit-unified-status: rejected` 가 있고 계정이 자격이 있는 경우 `anthropic-ratelimit-unified-slow-offer: treatment` 포함됩니다. 첫 번째 벽(429) 이전에는 아무것도 전송되지 않습니다. 통합 헤더가 없는 버스트 429는 일반 쿨다운 경로를 통과합니다.

**우선순위가 낮은 차선** (`lowPriorityMode`):

- 벽 429에서 집행자는 제안을 수락하고 즉시 재시도합니다.** 같은** `anthropic-usage-limit: slow` 로 계정을 만드세요; 레인은 `anthropic-ratelimit-unified-reset` (+ 60s Grace)가 발표될 때까지 활성 상태로 유지되며 해당 창의 모든 요청에는 헤더가 전달됩니다. 차단된 429는 결코 `handleChatCore` 에 도달하지 않으므로 연결은 다음과 같습니다.** ~ 아니다** 쿨타임이 적용되고 회전되지 않습니다.
- 이후 응답에 대한 `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` 차선을 유지합니다. `slot_busy` (429) 또는 `529` 서버의 `anthropic-ratelimit-unified-slow-retry-after` (기본값 20초, 클램프 5~600초, ± 30% 지터)를 기다린 후 레인이 끝나는 지점을 지나 `anthropic-ratelimit-unified-slow-max-wait` (기본값 20분, 클램프 1분~6시간) — 로 제한되어 재시도하고 10분 동안 냉각하면 재수락이 차단됩니다. 대기 시간은 요청 자체의 업스트림 시작 제한 시간(`resolveFetchStartTimeout`, 기본적으로 10분)에서 5초 여유를 뺀 남은 시간으로 추가로 제한됩니다. 해당 제한이 없으면 20분의 기본 max-wait는 요청보다 오래 지속되며 절전 모드는 대기 중에 중단되어 우아한 `max_wait` end + 냉각 대신 `TimeoutError` 나타납니다.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5시간 창 롤오버 또는 `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (지불된 초과분은 이제 벽을 덮기 때문에 모든 상태에서 `extra_usage` 로 끝남) 차선을 종료합니다. 그런 다음 응답은 일반 쿨다운 경로로 흐릅니다. `budget_exhausted` 는 발표된 예산 재설정(≤ 8일)까지 기억됩니다.
- 벽 검사는 실행기 자체의 400회 구동 내부 시도 재시도(컨텍스트 편집, thinking/effort 클램프, 매개변수 자동 학습) 후에 실행되므로 해당 재시도 중 하나만 표면에 있는 벽 429는 쿨다운 경로에 도달하는 대신 여전히 차단됩니다.
- 상태는 연결당 메모리 내입니다(다시 시작하려면 다시 승인하는 데 추가 벽 429가 필요합니다).

**세션 제한 재설정** (`autoLimitReset`, 둘 다 켜져 있을 때 차선 이전에 시도함):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` 블록; `arm: "reset"` 및 `available: true`, `{ "program": "juniper_tide" }` `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` `providerSpecificData.organizationUUID` 의 조직 UUID, 부트스트랩 폴백).
- `result: reset|not_limited` → 요청은 최고 속도(느린 헤더 없음)로 재시도됩니다. `already_used` / `not_offered` memoise `next_available_at` (기본 1주); 모든 실패는 15분 후에 취소됩니다. 재설정은 일주일에 한 번이며 여전히 주간 한도에 포함됩니다.

회귀 가드: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### 은행 재설정 자동 적용

**범위:** Codex 및 Claude 구독(OAuth) 연결.** 선택** : `bankedResetAutoApply` 설정은 꺼져 있고 기본적으로 `dry-run` 모드입니다(설정 → AI → 자동 적용 뱅킹 재설정).

**목적:** 운영자가 공급자 한도 페이지에서 "사용"을 누를 때까지 기다리지 않고 계정이 사용 한계에 도달할 때 자체적으로 은행 재설정을 소비합니다.

| 신용 유형(`creditTypes`) | 무엇이 구속되었는가                | 실행되는 곳                                |
| ------------------------ | ---------------------------------- | ------------------------------------------ |
| `codexCredits`           | Codex 크레딧 재설정                | 백그라운드 작업, 60초마다                  |
| `claudeCredits`          | Claude 은행 보조금(`GRANT` 크레딧) | 백그라운드 작업, 60초마다                  |
| `claudeSessionReset`     | Claude 주간 세션 제한 재설정(위)   | 계정별 토글과 동일한 정책을 통해 요청 경로 |

**구현:**

- 순수 결정(두 경로 모두에 대해 하나의 규칙 세트): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- 백그라운드 작업: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` 에서 시작됨)
- Claude 요청 경로 게이트: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` 에서 `setClaudeLimitResetPolicy()` 통해 등록됨
- 기록, 대문자 및 웹훅: `src/lib/usage/bankedResetAudit.ts`
- 기록 API: `GET /api/settings/banked-reset-auto/history?limit=50` (관리 인증)

**결정 순서** (첫 번째 실패한 규칙은 기록된 이유입니다):

1. 기능이 꺼지고, 크레딧 유형이 꺼지고, 계정이 범위를 벗어납니다(`accountScope` `all` / `selected` 및 계정별 `connections` 맵).
2. 선택적 UTC 일정 외부(`startHourUtc` > `endHourUtc` 자정을 넘음).
3. 지난 24시간 동안의 한도: 두 상환 사이의 `maxPerAccountPerDay` (1), `maxPerDay` (3) 및 `minSpacingMinutes` (30).
4. 트리거: 벽으로 둘러싸인 `session` 또는 `weekly` 창(모든 창을 사용한 계정만 보고하는 `isAccountQuotaExhausted()` 아닌 `getQuotaWindowStatus().reachedThreshold` 에서 읽음) 또는 최소 `expiringCreditMinUsedPercent` (50)를 사용한 계정에서 `expiringCreditHours` (24) 내에 만료되는 크레딧.
5. 자연 재설정 가드: 벽으로 둘러싸인 5시간 창이 `sessionResetGuardMinutes` (90) 내에서 재설정되거나 벽으로 둘러싸인 주간 창이 `weeklyResetGuardHours` (12) 내에서 재설정되면 건너뜁니다.
6. 주간 최저: 주간 남은 금액이 `weeklyFloorPercent` (10) 미만인 경우 5시간 재설정을 건너뜁니다.
7. `last-resort` 모드: 동일한 공급자의 다른 범위 내 계정에 두 창 모두에 최소 `poolHeadroomPercent` (10)가 남아 있는 동안 건너뜁니다. 만료되는 크레딧 트리거는 이를 우회합니다.
8. `dry-run` 행을 기록하고 아무것도 상환하지 않습니다. `last-resort` 및 `eager` 사용됩니다.

할당량 데이터가 누락되어도 상환이 잠금 해제되지 않습니다. 재설정 시간을 알 수 없거나 주간 사용량이 건너뛰기 때문입니다.

**Claude 세션 재설정:** 기능을 끄거나 `claudeSessionReset` 끄면 계정별 `autoLimitReset` 토글이 이전과 똑같이 결정됩니다. 두 가지 기능을 모두 활성화하면 이 기능은 계정별 토글을 대체합니다. 범위 내 계정은 정책에서 허용하는 경우에만 청구할 수 있으며 `dry-run` 모드에서는 청구가 이루어지지 않습니다.

**안전:** 작업은 틱당 최대 1개의 크레딧을 상환하고, 크레딧을 나열하기 전에 결정하고(건너뛴 계정은 나열되지 않음), 멱등성 키 `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` 사용하고, 나열 또는 상환 실패 후 1시간 동안 계정을 취소합니다. 모든 상환, 실패 및 시험 실행 결정은 `audit_log` (`action: "bankedReset.redeem"`, 토큰 또는 신용 ID 없음)에 기록됩니다. 한도는 해당 행에서 계산되므로 다시 시작해도 유지됩니다. 성공적인 상환은 `provider.reset_redeemed` 웹훅도 실행합니다.

회귀 가드: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### 세션 어피니티(#7274)

**범위:** 하나의 클라이언트 세션(`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` 헤더)이 하나의 연결에 고정되어 있습니다.** 어느** 공급자.

**목적:** 요청 전반에 걸쳐 동일한 계정에 다중 턴 에이전트(Claude Code, aider, 사용자 지정 에이전트)를 유지하여 계정별 세션 상태가 있는 공급자에서 계정 간 컨텍스트 손실과 반복적인 콜드 스타트 429를 줄입니다.

**구현:**

- TTL 해상도: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- 핀 selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- 새로운 핀: `fill-first`, `priority` 및 `cost-optimized` 우선 순위에 따라 첫 번째 적격 계정에 새 세션을 고정하므로(동시성 한도에서 계정 건너뛰기) 우선 순위가 낮은 경우 장애 조치만 유지됩니다. 다른 계정 전략은 이를 가장 최근에 사용된 계정(`startsNewSessionsOnLru()`)에 고정합니다.
- 헤더 추출(일반, 모든 공급자): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- 지속형 핀 테이블: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- 설정: `sessionAffinityTtlMs` (밀리초 단위의 전역 TTL, `0` 비활성화) — `src/lib/db/settings.ts`. 이전에 구성된 Codex TTL 새로운 기본값으로 전달하는 `124_generic_session_affinity_ttl.sql` 마이그레이션을 통해 Codex 전용 `codexSessionAffinityTtlMs` 에서 이름이 변경되었습니다.

#7274 이전에는 `resolveSessionAffinityTtlMs()` `codex` 제외한 모든 제공자에 대해 `0` 로 강제 종료되었으므로 고정 메커니즘과 헤더 추출이 이미 제공자에 구애받지 않았음에도 불구하고 TTL 설정(및 세션 헤더)은 다른 곳에서는 아무런 영향을 미치지 않았습니다. 수정으로 인해 조기 반환이 제거되었습니다. 이제 TTL `0` 위에 전역적으로 설정된 모든 공급자에 균일하게 적용됩니다.

3개의 세션 선호도 헤더는 절대 전달되지 않습니다. 업스트림 — 실행자는 클라이언트 헤더를 전달하는 대신 처음부터 자체 업스트림 헤더를 구축하므로 내부 상관 ID만 유지됩니다.

### 독점 관리 세션 연결 임대

**범위:** 하나의 활성 관리형 HTTP client/session 하나의 적격 OmniRoute 연결을 소유합니다.

**목적:** 요청 전반에 걸쳐 하드 라우팅 펜스가 필요한 클라이언트에게 지속 가능한 독점 연결 소유권을 제공합니다. 이는 소프트 연속성 기본 설정인 세션 선호도와 다릅니다. 배타적 임대는 SQLite 의 수명 주기 상태를 유지하고 전역 활성 소유자 및 활성 연결 고유성을 적용하며 공급자가 디스패치되기 전에 오래된 생성을 거부합니다.

이 기능은 API 키별로 옵트인됩니다. 관리되는 키에는 `lease:exclusive` 범위와 비어 있지 않은 명시적인 `allowedConnections` 목록이 있어야 합니다. 모든 HTTP 클라이언트는 라이프사이클 엔드포인트를 사용할 수 있습니다. 클라이언트 이름, 사용자 에이전트, 공급자, OAuth 방법 또는 모델이 필요하지 않습니다. 임대는 모델이 아닌 연결을 소유하므로 연결이 일반적으로 자격을 유지하는 동안 모델 변경은 바인딩을 유지합니다. 일반 모델, 할당량, 상태, 쿨다운 및 허용 목록 규칙은 여전히 유효하며 동일한 세대를 다른 무료 적격 연결로 전환할 수 있습니다.

수명주기는 JSON 작업 `acquire`, `renew` 및 `release` 포함된 `POST /api/v1/session-leases` 입니다. 관리형 추론 요청은 불투명한 `X-OmniRoute-Lease-Owner` 값과 정확한 `X-OmniRoute-Lease-Generation` 제공합니다. 소유자는 `vlo_` 뒤에 43개의 base64url 문자를 사용합니다. 해당 SHA-256 해시만 저장됩니다. 모든 최종 디스패치 펜스는 또한 인증된 API 키 ID 및 활성 연결 ID 바인딩합니다. 임대 제어 헤더는 로그, 보관된 요청 스냅샷 및 업스트림 실행기 헤더에서 제거됩니다.

일반 라우팅에 적합한 관리 후보가 있지만 모든 무료 후보가 외부 활성 임대에 의해 점유된 경우 OmniRoute HTTP `429`, 임대 용량 사용 불가능 코드, 용량 대기 상태 및 가장 빠른 관련 만료에서 파생된 제한된 `Retry-After` 반환합니다. 일반 빈 자격은 임대 경합이 아니며 기존 라우팅 오류 의미를 유지합니다.

관련 메커니즘은 별도로 유지됩니다.

- OAuth 세션 점유는 OAuth 계정에 대한 프로세스-로컬 소프트 배포입니다.
- 계정 세마포는 요청 동시성 허용을 부여하고 요청이 완료되면 종료됩니다.
- 독점적인 관리형 세션 임대는 세대 펜스를 사용한 내구성 있는 수명 주기 소유권입니다.

---

## 3. 모델 잠금

**범위:** provider + connection + model 트리플.

**상태별 주요 범위:** 실패한 상태에 따라 잠금이 기록되는 키가 결정됩니다
(`open-sse/services/accountFallback/exactModelLock.ts`의 `resolveLockoutScope()`):

- `429` / `403` / `402` — quota 또는 entitlement 신호 — **quota family**를 잠급니다.
  codex의 경우 전체 `codex` / `spark` 범위(해당 연결의 모든 `gpt-5*` 모델)를 잠그고,
  다른 provider의 경우 `getQuotaScopedModelForProvider()`를 사용합니다.
- `404`는 기본 model을 잠급니다(`getModelLockKey()`가 `not_found`를 좁힙니다).
- 그 외 모든 상태 — `5xx` 전송/서버 오류와 품질 검증에서 OmniRoute가 자체적으로
  생성한 `502` — 는 **정확한** provider/connection/model 튜플만 잠급니다.
  한 모델의 잘못된 스트림은 계정 quota에 대한 근거가 아닙니다. 이 규칙이 도입되기 전에는
  `codex/gpt-5.6-luna`에서 빈 응답 하나가 발생하면 quota에는 아무 영향이 없는데도
  해당 연결의 모든 `gpt-5*` 모델이 2–30분 동안(점진적으로 증가) 라우팅에서 제외되었습니다.
- 호출자가 명시한 `scope` 옵션은 항상 우선합니다(`"exact"`를 전달하는 Antigravity의 경우).

**목적:** 한 모델만 사용할 수 없거나 quota 제한을 받은 경우 전체 연결을 비활성화하지 않도록 합니다.

**예시:**

- 429를 반환하는 모델별 quota provider
- 누락된 특정 모델에 대해 404를 반환하는 로컬 provider
- provider별 모드/모델 권한 오류(예: Grok 모드)

**구현:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### 모델 쿨다운 대시보드 (v3.8.0)

UI: 설정 → 모델 쿨다운 (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

활성 잠금을 provider, connection, model, reason, expiresAt과 함께 나열합니다. 운영자는 카드에서 모델을 수동으로 다시 활성화할 수 있습니다.

**REST API:**

- `GET /api/resilience/model-cooldowns` — 활성 잠금 나열
- `DELETE /api/resilience/model-cooldowns` — 수동 재활성화. 본문: `{provider, connection, model}`. 인증: management.

### 쿨다운 관리자

UI: 모니터링 → 쿨다운 관리자 (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

일시적인 이유로 라우팅에서 제외된 모든 연결을 위한 단일 페이지입니다. 각 provider 페이지를
열 필요가 없습니다. 연결 쿨다운, 모델 잠금 및 terminal 상태를 나열하고, 연결별, 선택 항목별
또는 provider의 모든 연결에 대해 이를 해제하며, 가장 자주 조정되는 쿨다운 규칙인
`streamStallCooldown.enabled` 및 OAuth / API-key `connectionCooldown` 기본 쿨다운과
최대 backoff 단계 수를 편집합니다(`PATCH /api/resilience`를 통해 저장).
terminal 상태(`banned`, `expired`, `credits_exhausted`)는 나열되지만 여기서는 절대 해제되지 않습니다.

같은 페이지의 **오류 쿨다운 규칙** 카드는 `PATCH /api/settings`를 통해 운영자 오류 규칙
(`settings.providerErrorRules`)과 provider별 포괄 기본값
(`settings.providerErrorDefaults`)을 편집합니다 — 규칙이 어떻게 일치하는지는 §7의
"운영자 선언 규칙"을 참조하세요. 기간은 기본값(명시적 쿨다운 없음), 30분, 1시간,
5시간, 24시간 또는 1~43,200분(30일)의 사용자 지정 값 중에서 선택할 수 있습니다.

**REST API** (`src/lib/resilience/cooldownManager.ts`, 인증: management):

- `GET /api/resilience/cooldowns[?provider=]` — 상태, 남은 쿨다운, backoff 수준,
  마지막 오류 유형 및 모델 잠금이 포함된 연결(자격 증명 제외)
- `POST /api/resilience/cooldowns` — 본문 `{connectionIds: string[]}` 또는
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` 반환

### 잠금 설정 UI + 성공 감쇠 복구 (v3.8.23)

모델 잠금은 항상 활성화된 하드코딩 동작에서, 자체 설정 카드와 자가 복구 경로를 갖춘
완전히 구성 가능한 opt-in 기능으로 변경되었습니다.

**설정 카드:** 설정 → 모델 잠금
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
이는 위의 읽기 전용 `ModelCooldownsCard`와 **구별됩니다**(`ModelCooldownsCard`는 활성 잠금만
_나열_함) — 새 카드는 매개변수를 _구성_합니다. 기본값은
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`)에 있습니다.

| 설정                    | 기본값                           | 의미                                                     |
| ----------------------- | -------------------------------- | -------------------------------------------------------- |
| `enabled`               | `false`                          | 마스터 토글 — 모델 잠금은 기본적으로 **꺼져 있습니다**.  |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | 모델 범위 실패로 간주되는 upstream 상태입니다.           |
| `baseCooldownMs`        | `120_000` (120 s)                | 첫 번째 실패에 대한 초기 잠금 기간입니다.                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | 증가된 쿨다운의 상한입니다.                              |
| `maxBackoffSteps`       | `10`                             | 지수 backoff 증가의 최대 단계 수입니다.                  |
| `useExponentialBackoff` | `true`                           | 반복된 실패가 쿨다운을 지수적으로 증가시킬지 여부입니다. |

설정은 일반 설정 저장소를 통해 유지되며 resilience 설정 스키마를 통해 검증됩니다. 카드는
`baseCooldownMs`/`maxCooldownMs`(`maxCooldownMs ≥ baseCooldownMs` 조건)와
`maxBackoffSteps`를 제한합니다.

**성공 감쇠 복구:** 복구는 **단순한 타이머 만료만으로 이루어지지 않습니다**. 정상 응답은
모델의 실패 횟수를 감소시켜, 기간 중간에 복구된 모델이 계속 증가하지 않고 타이머가 만료되기
전에 잠금이 해제되도록 합니다. 정상적인 combo 대상에서 `open-sse/services/combo.ts`는
`decayModelFailureCount()`를 호출하고(`open-sse/services/accountFallback.ts`),
이 함수는 저장된 `failureCount`를 절반으로 줄입니다
(`Math.floor(failureCount / 2)`). 값이 `0`에 도달하면 잠금 항목이 완전히 삭제됩니다.
이에 대응하는 `recordModelLockoutFailure()`는 증가 기간 내 실패가 발생할 때 횟수를 증가시키고
쿨다운을 확장합니다. 이 성공 감쇠는 일반적인 타이머 만료에 추가로 적용되며 — 두 경로 중
어느 쪽으로든 모델을 다시 활성화할 수 있습니다.

**상태:** 잠금은 **메모리 내에서** 유지됩니다(`provider:connectionId:model`을 키로 사용하는 프로세스별 `Map`의
`ModelLockoutEntry` 및 `provider:connectionId:exact:model`을 키로 사용하는 정확한 범위 잠금). DB에는
저장되지 않으므로 재시작하면 사라집니다. _설정_은 저장되지만 활성 잠금 _상태_는 임시적입니다.

---

## 4. 할당량-공유 동시성 제어(v3.8.36)

구독 계정(GLM, MiniMax 등)은 종종 ~ 1~3개의 동시 요청만 허용합니다. 이를 초과하면 429초와 재사용 대기시간이 발생합니다. 이것은 아래에서 심각하다** 할당량 공유** (`qtSd/…`) 콤보. 여러 API 키가 하나의 업스트림 계정을 공유합니다. 세 가지 계층으로 공유 계정이 침수되는 것을 방지합니다.

### 연결당 동시성 한도(`max_concurrent`)

각 공급자 연결은 `max_concurrent` 한도(`provider_connections.max_concurrent`, 연결 모달 / API / DB 에 설정)를 선언할 수 있습니다. 제한 없이 비워 두세요. 이는 — 아래의 직렬화 레이어를 구동하여 계정의 실제 동시성(예: GLM ~ 1, MiniMax ~ 2)으로 설정하는 단일 손잡이입니다.

### 모델별 동시성 한도(`modelConcurrency`)

연결은 `rateLimitOverrides` 맵 내에서 정확한 모델별 동시성 한도를 추가로 선언할 수 있습니다.

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

연결 모달(** 속도 제한은 → 모델별 동시성 한도보다 우선 적용됩니다.** , 한 줄에 하나의 `model=cap` ) 또는 동일한 JSON 모양의 `PATCH /api/providers/[id]` 통해. 주요 의미:

- **연결 전체 및 모델별:** `maxConcurrent` 공유 연결 전체 한도를 유지합니다. 둘 다 적용하면 두 게이트 모두 동일한 복합 게이트(`global → provider → account → model`)에서 원자적으로 획득됩니다. 효과적인 동작은 적용 가능한 한도가 더 엄격하다는 것입니다.
- **정확한 모델 키 일치:** 키는 라우팅 확인 — 후 실행기에 전달된 모델 문자열입니다. 일반적으로 클라이언트 측 `provider/model` 별칭(`zai/glm-5` `glm-5` 일치하지 않음)이 아닌 순수 업스트림 모델 ID(`glm-5`)입니다. 값은 양의 정수 동시 요청 한도입니다.
- **로컬 대기열, 검색 없음:** 초과 요청은 기존 queue/timeout 의미 체계를 사용하여 로컬로 대기열에 추가됩니다( `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` 승인 오류 입력). OmniRoute 업스트림 정책 — 를 발견하거나 추론하지 않으며 운영자가 구성한 정확한 한도를 적용합니다. 포화된 모델 게이트는 공급자를 비활성화하지 않으며 영구적인 모델 잠금을 생성하지 않습니다. 업스트림 429/cooldown/fallback 동작은 오류 백스톱으로 남아 있습니다.
- **연결별, 프로세스별 범위:** 대문자는 데이터베이스 연결당이며 메모리에 보관되므로 동일한 업스트림 API 키를 재사용하는 두 연결은 서로 조정되지 않습니다.
- **구성되지 않음은 변경되지 않았음을 의미합니다.** 맵을 생략하거나 대시보드 필드를 비워두면 모델 게이트가 추가되지 않습니다. 범용 공급자 제한을 주장하지 않는 구성 예:

```text
glm-5=1
glm-4.7=3
```

### 할당량 공유 요청 직렬화

할당량 공유 디스패치가 양수 `max_concurrent` 선언하는 연결을 대상으로 하는 경우 해당 연결에 대한 동시 요청** 계정** 연결별 세마포어(키 `qsconn:<connectionId>`)를 통해 직렬화됩니다. 초과 요청** 대기열에서 기다리다** 계정이 넘쳐나는 대신. 그것은** 페일오픈** — 포화 대기열 또는 시간 초과는 디스패치 가능한 요청을 거부하는 대신 슬롯 없이 진행됩니다. 전환** 설정 → 복원력 → 할당량 공유 연결별 동시성** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, 기본값은 켜짐). `max_concurrent` 캡이 없으면 동작이 변경되지 않습니다.

> 할당량 공유 라우팅 게이트(`selectQuotaShareTarget`, DRR + P2C) 자체는 페일오픈이며 단일 연결 풀이 있는 최대 연결 — 만 _우선 순위 해제_하므로 하드 제한할 수 없으므로 이 세마포가 실제로 플러드를 포함합니다.

### 콤보 쿨다운 인식 재시도

모든 콤보 전략(활성화된 경우)에 대해 SHORT 일시적 쿨다운을 위해 429를 결정화하는 요청은 429 — 를 반환하는 대신 기다렸다가 다시 디스패치합니다. 이는 다중 모델 콤보의 Gemini급 TPM/RPM 창(~ 60s 재시도 후)을 포함합니다. 예를 들어 2모델 콤보의 두 대상 모두 모델별 속도 제한에 도달합니다. `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`)에 의해 제한됨** 설정 → 탄력성** . `quota_exhausted` (자정까지 잠김) 또는 auth/not-found 이유를 기다리지 않습니다. `comboTimeoutMs` 설정하면 해당 기한 전에 완료할 수 없는 대기가 시작되지 않습니다(#18998). 콤보는 `COMBO_TIMEOUT` 504 대신 터미널 응답으로 즉시 응답합니다.

콤보는 `config.comboCooldownWaitEnabled: false` 로 선택 해제할 수 있습니다. 리터럴 `false` 만이 이러한 공유 콤보 대기(디스패치 후 쿨다운 및 사전 디스패치 circuit-open/model-lock 대기)와 대기 예산 제한 시간 연장을 비활성화합니다. 누락 또는 `true` 전역 정책을 유지합니다. `true` 전역적으로 비활성화된 대기를 활성화할 수 없습니다. 명시적인 `targetTimeoutMs` 여전히 승리합니다. 이 옵트아웃은 별도의 기본 Codex 턴핀 사전 디스패치 대기를 변경하지 않습니다.

동일한 게이트가 디스패치 전 사례(#16319)를 다룹니다. 모델이 짧은 일시적 잠금 상태에 있기 때문에 시도가 이루어지기 전에 콤보의 모든 대상을 건너뛰는 경우 제로 시도 경로는 힌트가 없는 `503 ALL_TARGETS_SKIPPED` 에 응답하는 대신 동일한 한도 하에서 잠금을 기다렸다가 다시 디스패치합니다. 대기가 허용되지 않으면(한도, 시도 또는 예산이 소진되거나 기능이 꺼짐) 터미널 응답은 가장 빠른 임시 잠금 만료부터 `retry_after` / `reset_at` 를 전달하는 `429 rate_limit_error` 로 업그레이드됩니다. 할당량, 인증 및 찾을 수 없는 잠금은 힌트 없는 503을 유지합니다.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. 요청 큐 어드미션 제어 (v3.8.49 · issue #6593)

**범위**: 로컬 프로바이더+커넥션별 레이트 리밋 큐(`open-sse/services/rateLimitManager.ts`,
Bottleneck 기반)이며, 위의 세 가지 메커니즘보다 한 단계 아래 계층이다.

**`maxWaitMs`는 큐 대기 시간을 제한하고, `executionMaxWaitMs`는 실행 시간을 제한한다.**
이 둘은 의도적으로 분리되어 있으며, 서로에게 영향을 주지 않는다.

`resilienceSettings.requestQueue.maxWaitMs`는 **큐 대기 예산**이다. 이는
프로바이더 슬롯을 기다리는 시간과 그 후 QUEUED 상태로 대기하는 시간을 포함하며,
작업이 QUEUED 상태를 벗어나 실행을 시작하는 순간 타이머가 해제된다
(`rateLimitManager.ts`, `wrappedFn`). 이 시간을 초과한 요청은 업스트림에 도달하지
못한다. 기본값은 30000ms이며, `src/lib/resilience/settings.ts`의
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`에서 제공되고
`tests/unit/ratelimit-admission-control-6593.test.ts`에서 고정(pinned)되므로,
이 값을 변경하면 이 문단이 조용히 오래된 상태로 남는 대신 해당 테스트가 실패하게 된다.

`resilienceSettings.requestQueue.executionMaxWaitMs`는 Bottleneck이 작업
`expiration`으로 받는 값이며, 이 타이머는 디스패치 후에만 시작된다. 자체적인
업스트림 타임아웃이 없는 executor를 위한 안전장치(backstop)이며, executor 자체의
fetch 시작 타임아웃이 더 길면 그 값으로 올라가므로, 정상적으로 진행 중인 응답을
끊을 수 없다. 기본값은 600000ms(10분)이다.

큐 예산을 `expiration`에 넣는 것이 과거에 비증분(non-incremental) 게이트웨이를
전송 중간에 죽이던 원인이었다 — 이들은 첫 바이트가 오기 전에 몇 분씩 정상적으로
실행된다 — 그리고 이것이 expiration이 `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"`(HTTP 504)로 표면화되는 반면 큐 예산은
큐 타임아웃 코드를 갖는 이유이다. 둘 중 하나든 `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS`(환경 변수) 또는 대시보드
(**Settings → Resilience**)를 통해 재정의할 수 있다. 둘 다 정규화 시 1ms~24시간으로
클램프된다.

**둘 모두의 우선순위:** 환경 변수는 _기본값_만 제공한다.
`resilienceSettings.requestQueue`에 저장된 값(대시보드 / API patch로 설정,
`key_value`에 저장)이 그것보다 우선하고, 커넥션별
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs`가 그보다 더 우선한다.
따라서 이미 저장된 값이 있는 배포 환경에서 환경 변수를 설정해도 아무것도 바뀌지
않는다 — 대신 저장된 설정을 지우거나 업데이트해야 한다.

큐 체류 시간은 `maxWaitMs`로 제한되며, 아래의 `maxQueueDepth`는 동시에 큐에
들어갈 수 있는 호출자 수를 제한한다.

**본문에 명시된 재시도: 페이싱 vs 잠금.** 429 응답 본문은 자체적인 대기 시간을
지정할 수 있으며(Gemini `RetryInfo.retryDelay`, "retry after Ns" 텍스트),
`updateFromResponseBody`가 이를 읽는다. 커넥션의 `maxWaitMs` 안에 들어오는
대기 시간은 페이싱이다: 리미터가 그 시간 동안 리저버를 비우고, 다시 채워지면
큐에 있던 호출이 디스패치된다. `maxWaitMs`보다 긴 대기는 큐가 버텨낼 수 있는
것이 아니다 — Gemini는 소진된 일일 쿼터에 대해 `retryDelay: "86399s"`로
응답한다. 재구성된 429에 전달되는 `Retry-After`(#16528)가 이미 폴백 엔진으로
하여금 해당 기간 동안 모델을 잠그게 하지만, 리미터까지 그 기간 동안 일시정지하면
키에 일찍 도달하는 모든 호출(예: resilience 리셋 이후)이 `maxWaitMs` 전체 동안
멈추게 된다. 이러한 대기가 타입이 지정된 Google `RetryInfo`
detail(`google_rpc_retry_info` 출처)에서 오고 키의 리미터가 이미 모델 단위로
스코프되어 있는 경우(`getLimiterKey` 참조), 429는 대신 해당 커넥션에서의 모델
잠금이 되고(`open-sse/services/rateLimitManager/bodyRetryPause.ts`의
`lockModelForLongBodyRetry`, 최대 24시간), 리미터는 일시정지되지 않은 상태로
남는다. 계정 선택은 `isModelLocked()`를 통해 해당 잠금을 건너뛰며, 해당
커넥션에 고정된 타겟에 대한 콤보 사전 디스패치 게이트도 마찬가지이다. 쿼터
패밀리 단위 리미터를 사용하는 antigravity에서는 잠금이 정확한 모델 단위로
적용되며, 이는 다른 쿼터 잠금과 동일하다. 별칭(alias)이 해당 모델로 해석된
경우 클라이언트가 요청한 이름도 잠기는데, 이는 이러한 검사들이 요청된 이름을
사용하기 때문이다. 잠금은 정확히 일치하는 이름에만 적용되므로(`lockExactModel`),
antigravity 쿼터 패밀리나 codex 스코프를 넘나드는 별칭은 자기 자신의 이름을
잠그지 않는다. 산문 힌트, 타입이 없는 `retryDelay`, 또는 전체 커넥션이 공유하는
리미터의 경우에는 일시정지가 유지된다. 429 경로가 방금 재구성한 리미터가
일시정지되는 경우, 남은 큐 시간이 일시정지보다 먼저 끝나는 호출자는 그 시간을
기다리지 않고 즉시 큐 타임아웃 코드로 거부된다(`checkLimiterPause`). 기록된
종료 시각은 리미터가 빌드되기 전 — Bottleneck이 갱신 시계를 시작하는 지점 — 에
고정되며, 이후 리저버에 대한 변경은 이를 잊는다.
`tests/unit/rate-limit-long-body-retry-lockout.test.ts`와
`tests/unit/rate-limit-body-retry-pause.test.ts`에서 다룬다.

**`maxQueueDepth` — 옵트인 어드미션 상한 (신규).** `resilienceSettings.requestQueue.maxQueueDepth`는
하나의 프로바이더+커넥션에 대해 동시에 큐에 대기할 수 있는(아직 디스패치되지
않은) 요청 수를 제한한다. 큐에 이미 `maxQueueDepth`개의 요청이 있는 경우,
새 요청은 `limiter.schedule()`에 도달하기 **전에** 타입이 지정된
`code: "RATE_LIMIT_QUEUE_FULL"` 오류로 빠르게 거부된다 — 따라서 거부 비용이
저렴하며 해당 요청에 대한 다운스트림 프롬프트 압축 / 변환 작업이 일어나기
전에 발생한다. 기본값 `0` = 비활성화로, 기존의 무제한 큐 동작을 유지하며,
0–100000 범위로 제한된다. `RATE_LIMIT_MAX_QUEUE_DEPTH`(환경 변수) 또는
`resilienceSettings.requestQueue.maxQueueDepth`(대시보드/API patch)로
재정의할 수 있다.

어드미션 검사 자체는 순수 함수이다
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`).
따라서 실제 Bottleneck 리미터 없이도 단위 테스트가 가능하다.

> #6593을 연 RFC는 `bypassCompressionOnRateLimit` 플래그도 함께 제안했습니다.
> 이 저장소의 `open-sse/services/compression/` 파이프라인은 아웃바운드 LLM
> 요청(`chatCore.ts`의 `resolveCompressionSettings`/`selectCompressionStrategy`
> 블록 부근)에 대한 프롬프트/컨텍스트 압축이지, 합성된 429 본문에 대한 HTTP
> 응답 압축이 아닙니다. 따라서 문자 그대로의 바이패스 플래그에 대응하는 코드
> 경로는 존재하지 않습니다. 또한 이 프롬프트 압축 단계는 현재 요청 파이프라인에서
> `withRateLimit()` _보다 먼저_ 실행되므로, 큐가 가득 찬 상태의 거부 시 이를
> 건너뛰도록 순서를 변경하는 작업은 이 이슈의 범위를 넘어서는 별도의 더 큰
> 변경 사항입니다. 여기서는 의도적으로 구현하지 **않았으며**, CPU 절감 효과가
> 순서 변경에 따른 위험을 감수할 만큼 크다고 판단될 경우 후속 작업으로
> 남겨두었습니다.

### 레이트 리밋 자동 활성화 안전망 및 연결 보호 (`rateLimitProtection`)

**자동 활성화 안전망** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, 기본값 `true`):
기본적으로 OmniRoute는 모든 활성 API 키 프로바이더 연결(`getProviderCategory(provider) === "apikey"`)에 대해 레이트 리밋 큐 보호를 자동으로 활성화합니다. 이를 통해 레이트에 민감한 업스트림 API 키로 들어오는 요청이 업스트림 429 오류로 폭주하는 대신 Bottleneck을 통해 큐에 쌓이고 스로틀링되도록 보장합니다. 이 안전망은 `RATE_LIMIT_AUTO_ENABLE` 환경 변수로 재정의할 수 있으며(`false`/`0`/`off`는 비활성화, `true`/`1`/`on`은 강제 활성화), 환경 변수가 대시보드에 저장된 설정(**설정 → 복원력** / `PATCH /api/resilience`)보다 우선합니다.

**연결별 `rateLimitProtection`의 의미:**
연결별 레이트 리밋 보호는 프로바이더 연결의 `rateLimitProtection` 불리언 필드로 추적됩니다(SQLite에는 `rate_limit_protection`으로 저장됨):

- **명시적 켜짐 (`rateLimitProtection === true`)**: 프로바이더 카테고리나 자동 활성화 안전망의 켜짐 여부와 관계없이, 이 연결에 대해 레이트 리밋 보호가 명시적으로 활성화됩니다.
- **명시적 꺼짐 (`rateLimitProtection === false`)**: 명시적 보호를 비활성화하지만, 활성 API 키 연결을 전역 자동 활성화 안전망에서 제외하지는 **않습니다**. `reconcileEnabledConnections`(`open-sse/services/rateLimitManager.ts`)에서 `false`와 `undefined`는 동일하게 취급됩니다. 즉, `rateLimitProtection === true`만 명시적 재정의로 처리됩니다. `rateLimitProtection`이 `false`(또는 미설정)이면 활성 API 키 연결은 여전히 자동 활성화 조건에 해당하며 레이트 리밋 보호 상태가 유지됩니다.
- **연결별 옵트아웃 불가**: 운영자는 현재 다른 연결들에는 자동 활성화를 유지하면서 "이 특정 활성 API 키 연결 하나만은 레이트 리밋 큐 보호 없이 실행해야 한다"고 표현할 수 없습니다. API 키 연결을 레이트 리밋 큐 없이 완전히 실행하려면 안전망을 전역적으로 꺼야 합니다(`RATE_LIMIT_AUTO_ENABLE=false` 또는 `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**지원되는 쓰기 경로:**

- **`POST /api/rate-limits`**: 연결의 `rateLimitProtection`을 전환하기 위한 지원되는 관리용 쓰기 경로입니다(`{ connectionId: string, enabled: boolean }`). `enabled: true`로 호출하면 명시적 보호가 켜지고, `enabled: false`로 호출하면 명시적 보호가 해제됩니다(단, 자동 활성화가 켜져 있는 경우 활성 API 키 연결은 전역 안전망에 의해 계속 보호됩니다).
- **`PUT /api/providers/[id]`**: 의도적으로 `rateLimitProtection`을 받아들이거나 변경하지 **않습니다**(#11278). `PUT /api/providers/[id]`로 프로바이더 연결 메타데이터를 업데이트해도 저장된 레이트 리밋 보호 상태는 절대 변경되지 않습니다.

---

## 6. 느린 스트림 처리량 감시(#9709)

선택적 `resilienceSettings.streamRecovery.throughputWatchdog` 가드는 여전히 청크를 전송하지만 구성된 유용한 출력 속도보다 낮은 보조 출력을 생성하는 업스트림을 감지합니다. 유휴 시간 초과와는 의도적으로 다릅니다. 하트비트 및 메타데이터는 타이머를 재설정하지 않으며 진행률로 계산되지 않습니다. 또한 출력 품질에 관계없이 절대적인 안전 한도를 유지하는 하드 시도 기한(#9153)과도 다릅니다.

워치독은 워밍업 기간과 완전한 롤링 기간을 거쳐야 중단될 수 있습니다. 채팅 완료 및 응답 API 출력 이벤트(보수적인 UTF-8 바이트 프록시)에서 텍스트 델타를 계산하고, 사용 전용 및 빈 이벤트를 무시하고, 도구 호출 또는 추론 이벤트가 진행 중인 동안 판단을 일시 중지합니다. 이는 기본적으로 비활성화되어 있으며 `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` 로 활성화할 수 있습니다(env 값은 저장된 `resilienceSettings.streamRecovery.throughputWatchdog.enabled` 부울이 승리하는 기본 — 만 시드합니다. 이 가이드 상단의 env-vs-dashboard 우선 순위 참고 사항을 참조하세요). 창, 워밍업, 최소 속도 및 최소 측정 가능한 출력은 일반 복원력 설정 정규화 계층으로 제한됩니다.

활성화되면 감시 중단은 활성 업스트림 시도에만 적용됩니다. 클라이언트에 표시되는 바이트 전에 기존 동일한 계정의 조기 복구 경로가 시도를 다시 열 수 있습니다. 커밋 후에는 스트림이 맹목적으로 재생되지 않습니다. 기존의 안전한 미드스트림 연속 계약만이 접미사를 꿰맬 수 있습니다. 마무리는 단일 샷으로 유지되므로 사용량 계산 및 세마포어 릴리스가 중복되지 않습니다.

---

## 7. 업스트림 상태 재진술 (잘못 보고된 할당량 오류)

**범위:** 일시적인 할당량 소진을 잘못된 HTTP 상태로 보고하는 하나의 업스트림 게이트웨이.

**목적:** 분류 전에 오해를 유발하는 상태를 수정하여, 다운스트림 소비자(폴백 엔진, 콤보 집계, 클라이언트에 반환되는 응답)가 실패의 실제 재시도 가능 특성을 확인하도록 합니다.

일부 게이트웨이는 일시적인 할당량 소진을 재시도할 수 없는 HTTP
상태로 알립니다. `agentrouter.org`는 표준 `429` 대신 중국어 본문
(`用户额度不足` / `额度不足`)과 함께 `403`(때로는 `400`)을 반환합니다. Claude
Code와 같은 클라이언트는 `403`을 영구적인 오류로 처리하고 세션을 중단하며, 수정하지
않으면 폴백 엔진은 이를 할당량 이벤트가 아닌 `AUTH_ERROR`로 분류합니다.

**구현:**

- 레지스트리 + 매처: `open-sse/config/upstreamStatusRestatement.ts` — 제공자별 규칙
  목록(`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)이며,
  `applyStatusRestatement()`를 통해 매칭됩니다.
- 호출 지점: `open-sse/handlers/chatCore.ts`의 `providerFailure:` 블록
  (약 3654번째 줄)에서, `parseUpstreamError()`가 오류 HTTP 상태를 가진 업스트림
  응답(`!providerResponse.ok`)을 파싱한 직후이자 모든 분류가 실행되기 전에 호출됩니다.
  따라서 모든 다운스트림 소비자가 수정된 상태를 확인합니다. `200` SSE 스트림 내부에
  포함된 오류는 별도의 이후 스트림 파싱 경로를 따르므로 오늘날 이 훅의 적용 대상이
  아닙니다 — 이는 알려진 제한 사항이며, 현재는 오류 HTTP 상태로 나타나는
  agentrouter의 잘못된 상태에는 필요하지 않습니다.
- 재시도 가능 여부: `429`는
  `open-sse/services/combo/unavailableRetryGate.ts`의
  `RETRY_AFTER_ELIGIBLE_STATUSES`에 포함되어 있으므로, 상태가 재진술된 오류는
  무효한 `403`으로 노출되는 대신 실제 재시도 가능 시간을 전달합니다.
- 합성된 `60s` `defaultRetryAfterMs`(`upstreamStatusRestatement.ts`)는 재진술된
  응답이 **클라이언트**에 알려 주는 값일 뿐입니다. 이는 연결의 내부 쿨다운/차단
  기간 자체가 아닙니다 — 해당 기간은 재진술된 오류를 실제로 처리하는 메커니즘에
  따라 별도로 결정됩니다(연결 쿨다운의 점진적 백오프, §2, API 키 제공자의 기본
  `3s`; 또는 agentrouter와 같은 모델별 할당량 제공자의 모델 차단, §3). 라우터는
  클라이언트에 알린 60초 기간보다 더 빨리 내부적으로 재시도 가능한 상태가 될 수
  있습니다 — 이는 의도적인 여유이며 버그가 아닙니다.

영구적인 오류(agentrouter의 `无权访问模型` — 이 모델에 대한 액세스 권한 없음)는
절대로 재진술되지 않습니다. `excludeMarkers`가 `textMarkers`에 일치하더라도
규칙을 무효화하므로, 오류는 원래 상태를 유지하고 아무것도 영원히 재시도하지
않습니다. 일치하는 제공자 분류 규칙
(`open-sse/config/providerErrorRules.ts`의
`agentrouter-model-access-denied`:
`reason: "auth_error"`, `scope: "model"`, 선언된 기본 쿨다운 `6h`)은
`checkFallbackError`(`open-sse/services/accountFallback.ts`)가 일반적인
apikey 카테고리 `FORBIDDEN` 조기 반환보다 _먼저_ 참조합니다. 이는
`honorsRuleLockScope(provider)`에 의해 제한됩니다(`#10334` — 현재
`providerErrorRules.ts`의 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 허용 목록을 통해
agentrouter에만 적용됨). 규칙에 선언된 6시간 쿨다운은
`fallbackResult.baseCooldownMs`로 전달되지만, 기존의 모델별 할당량 차단 경로
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`)로 계속 전달됩니다(`#10334`로 변경된 것은
쿨다운의 출처뿐임). 이 값은 다른 모든 모델 차단과 마찬가지로 운영자의
`mlSettings.maxCooldownMs`(기본값 `1_800_000ms` / 30분)까지 낮춰집니다.
또한 _지속되는 차단 사유_는 규칙의 `"auth_error"`가 아니라 기존에 하드코딩된
`"forbidden"`으로 유지됩니다 — 전체 경로에서 적용되는 것은 쿨다운 기간뿐이며
사유 문자열은 적용되지 않습니다. 연결 자체는 활성 상태로 유지되며, 동일한 연결의
다른 모델에는 영향이 없습니다.

재진술된 할당량 오류(`额度不足`)는 프로덕션에서 제공자 규칙에 도달합니다
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, 자체적으로 선언된 쿨다운 없음 — 지속성 계층의 조정된 백오프
기본값이 적용됨). `#10334` 이후 `ProviderErrorRuleMatch`의 `scope`는
처음부터 끝까지 실제로 사용되지만, `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
허용 목록에 포함된 제공자에 대해서만 적용됩니다(`providerErrorRules.ts` —
현재는 `"agentrouter"`만 해당하며 `honorsRuleLockScope()`를 통해 제한됨).
다른 모든 제공자에서 `scope`는 `#10334` 이전과 정확히 마찬가지로 정보 제공용으로
남습니다. `checkFallbackError`는 일치한 규칙의 scope를
`fallbackResult.ruleScope`로 노출합니다. `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`)는 `ruleScope`가 연결 전체에 적용 가능하고
자동 복구되는 신호로서 실제로 안전한지 확인하는 공용 가드입니다
(scope가 `"connection"`이고, reason이 `quota_exhausted`이며, `permanent`가
아니고 `creditsExhausted`도 아님 — 향후 규칙에서 scope `"connection"`과
영구적인 계정 상태를 조합하는 것을 방지하기 위한 방어책). 이를 호출하는 소비자는
두 곳입니다:

- **영속성** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  passthrough-provider의 **모델별** 잠금 분기(agentrouter는 `passthroughModels: true`이므로 `hasPerModelQuota()`가 `true`를 반환)로 넘어가는 대신, **임시 연결 쿨다운**을 적용한다 —
  `testStatus: "unavailable"` + `rateLimitedUntil`을 설정하며, 최종 상태
  (`credits_exhausted`/`banned`/`expired`)로 설정하지 않는다 — 따라서 수동 자격 증명 재설정이
  필요하지 않고 쿨다운이 만료되면 연결이 자체적으로 복구된다.
  `disableCooling: true`인 연결에서는 건너뛴다 (#2997): 이 옵트아웃은 대신 모델별 잠금으로 넘어간다(문서화된 트레이드오프 — 분기 위의 코드 주석 참조).
- **동일 요청 콤보 라우팅** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): 동일한 가드가 연결을
  `${provider}:${connectionId}`를 키로 사용하는 메모리 내 `exhaustedConnections` 세트에 추가한다. 이는 남아 있는 동일 요청 대상 중 _자체 target 객체에 이미 정확히 해당 `connectionId`를 포함하는_ 대상만 건너뛴다
  (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `exhaustedConnections` 조회 전에 있는 `if (provider &&
connectionId)`) — 일반적인 모델 목록 콤보에서는 형제 대상에 자체적으로 고정된 `connectionId`가 없고, 각 대상은 디스패치마다 응답의 `X-OmniRoute-Selected-Connection-Id` 헤더를 통해서만 확인되므로 이 키 일치가 절대 발생하지 않는다. 이 일반적인 경우, 남아 있는 대상이 방금 소진된 계정을 재사용하지 못하도록 실제로 보호하는 것은 이 Set이 아니다 — 위의 영속성 계층(연결의 `rateLimitedUntil`이 현재 시점보다 미래로 설정됨)과, 이 동일한 가드가 해당 실패에 대한 `transientRateLimitedProviders`를 억제하는 동작의 결합이다(`targetExhaustion.ts`의 "Two-stage design" 및 `isAgentrouterConnectionQuotaScope` 분기의 코드 주석 참조): Set을 표시하지 않은 상태에서는 `combo.ts`의 `allowRateLimitedConnection` 강제 허용
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`)이 provider의 남은 대상에 대해 작동하지 않으므로, 자격 증명 선택의
  `rateLimitedUntil` 필터(`src/sse/services/auth.ts:1238`)가 정상적으로 적용된다. 따라서 남은 대상은 서로 다르고 여전히 사용 가능한 agentrouter 연결을 선택하거나 자격 증명을 사용할 수 없어 실패하며 — 이 분기가 방금 쿨다운한 연결로 강제로 되돌아가지 않는다.

### 2단계 설계: 상태 재진술 후 분류

상태 재진술(`upstreamStatusRestatement.ts`)과 provider
분류 규칙(`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`)은 모두 provider id와 텍스트 마커를 기준으로 하는 별도의 레지스트리이지만, 서로 다른 위치에서 실행되며 목적도 다르다. 재진술은 `chatCore.ts`에서 HTTP 상태를 일찍 다시 작성하고,
분류 규칙은 `checkFallbackError()` 내부에서 대체 `reason`과 잠금
`scope` (`model` / `provider` / `connection`)를 결정한다
(`open-sse/services/accountFallback.ts`).

분류 규칙은 `providerErrorRules.ts`의
`FULL_TEXT_RULE_PROVIDERS` 허용 목록에 포함된 provider에 대해서만 전체 오류 **텍스트**를 확인한다(본문 마커 `额度不足` 등을 일치시키는 데 필요함) — 현재는 `"agentrouter"`만 포함되어 있다. 그 외 모든 **기본 제공 카탈로그** provider에 대해 `checkFallbackError`는 `getProviderErrorRuleMatch`에 구조화된 오류(`{code, type}`)만 전달한다. 이는 헤더/상태/코드 기반 규칙에는 충분하지만 본문 텍스트 마커는 확인할 수 없다.
헬퍼 `resolveRuleMatchBody()`가 이 선택을 수행한다. 허용 목록에 있는 provider에는 전체 오류 텍스트를 사용하고, 그 외에는 구조화된 오류를 사용한다. **기본 제공** provider를 `FULL_TEXT_RULE_PROVIDERS`에 추가하는 것은 provider별 명시적 옵트인이다 — 이 목록에 없는 모든 provider의 기본 경로를 바이트 단위로 변경 없이 유지하기 위해 존재한다.

규칙의 `scope` (`model` / `provider` / `connection`)는
`FULL_TEXT_RULE_PROVIDERS`와 별개의 옵트인이다. `checkFallbackError`는 이를 `fallbackResult.ruleScope`로만 노출하며, 다운스트림 소비자는 동일 파일의
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` 허용 목록에 있는 provider에 대해서만 이를 정보성 레이블 이상의 의미로 적용한다(`honorsRuleLockScope()`를 통해 제한됨 — 현재는 `"agentrouter"`만 해당). provider가 해당 허용 목록에 포함된 후 `scope: "connection"` 일치가 실제로 수행하는 작업은 위의 "재진술된 할당량 오류"를 참조한다.

**#11104 — 운영자가 선언한 규칙은 두 허용 목록을 모두 우회한다.** 운영자는 이 파일을 수정하지 않고 런타임에 `settings.providerErrorRules`를 통해 provider별 규칙을 선언할 수 있다
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`).
운영자 규칙을 `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`로 제한하면 — 기본 제공 카탈로그 규칙의 **기본** 동작을 보호하기 위한 허용 목록이므로 — 규칙 선언 자체가 운영자의 명시적 옵트인임에도 이미 해당 목록에 있는 provider를 제외한 모든 provider에서 설정 메커니즘이 무효화된다. `resolveRuleMatchBody()`와 `honorsRuleLockScope()`는 모두 먼저 `hasOperatorRuleForProvider()`를 확인한다. 따라서 운영자 규칙이 있는 provider는 어느 허용 목록에 포함되어 있는지와 관계없이 원시 오류 텍스트를 사용하고 선언된 `scope`가 적용된다.

**운영자가 선언한 규칙** (`OperatorProviderErrorRule`): 각 규칙에는 선택적 `status`와 선택적 `match`(오류 텍스트에 대한 단순한 대소문자 구분 없는 부분 문자열이며, ReDoS를 유발할 수 없도록 RegExp가 아님)가 있으며, 둘 중 하나 이상을 반드시 설정해야 한다. 둘 다 설정하면 AND 조건으로 결합된다. 생략된 필드는 무엇이든 일치하므로 `{match: "insufficient_quota"}`는 해당 코드를 포함하는 모든 상태와 일치한다. 처음 일치하는 규칙이 적용된다. `cooldownMs`는 최대 30일까지 허용되며, 전체 규칙 수는 최대 50개이다.

**포괄 기본값** (`settings.providerErrorDefaults`, 옵트인, `setOperatorProviderErrorDefaults`를 통해 설정): `{[provider]: {cooldownMs, scope?, reason?}}`
`cooldownMs`는 1분에서 30일까지입니다. 기본값은 operator 규칙과 기본 제공 카탈로그 규칙이 모두 일치하지 않은 경우에만 적용되며, 402, 403, 408, 429 및 5xx 오류에만 적용됩니다. 요청 형태 오류(400, 404, 409, 413, 422)와 단독 401은 기존 처리를 유지합니다. 명시적인 `reason`이 없으면 `classifyError`와 동일한 방식으로 상태 코드에서 reason이 결정됩니다. 기본값을 선언하면 `hasOperatorRuleForProvider()`에서 operator 규칙으로 간주되므로 해당 `scope`(기본값 `"connection"`)가 적용됩니다. 기본값의 유효 cooldown은 `cooldownMs`와 provider 자체의 재시도 힌트(`Retry-After`, `x-ratelimit-reset` 또는 본문의 reset 힌트, connection-cooldown 설정에서 "use upstream retry hints"가 켜져 있을 때 엔진이 적용하는 것과 동일한 힌트) 중 더 긴 값입니다. 따라서 기본값은 짧은 upstream 힌트를 늘릴 수 있지만 실제 reset 시간을 절대로 단축하지는 않습니다. 명시적인 operator 규칙은 지정된 `cooldownMs`를 그대로 유지합니다. 규칙이나 기본값 어느 것도 `markAccountUnavailable`의 connection-cooldown 보호를 우회하지 않습니다. 즉, 활성 상태인 더 긴 cooldown은 절대로 단축되지 않으며 terminal status도 덮어쓰지 않습니다. `checkFallbackError`에서 더 먼저 실행되는 기본 제공 텍스트 감지기(credits exhausted, daily quota, account deactivated)는 해당 자체 문구에 대해 계속 우선 적용됩니다.

**알려진 공백 — `providerRuleRegistry`는 HTTP 400에 대해 조회되지 않습니다.**
`checkFallbackError`의 `BAD_REQUEST` 분기는 자체 패턴 배열(`accountFallback.ts`의 `MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` 등)을 통해 상태 400을 전적으로 분류하고, 그 위에 있는 `configuredRule`/`getProviderErrorRuleMatch` 분기에 도달하기 전에 반환합니다. `status: 400`인 기본 제공 카탈로그 규칙(또는 operator 규칙)은 문법상 유효하지만 절대로 실행되지 않습니다. 현재 400을 대상으로 하는 기존 규칙은 없으므로 프로덕션에는 영향이 없습니다. 하지만 향후 400 규칙을 추가하려면 먼저 이 분기를 수정해야 합니다. 이는 규칙을 추가하는 것보다 큰 변경이며, 이미 패턴 배열 동작에 의존하는 모든 provider에 대한 400 재분류가 발생하므로 단일 provider 규칙 추가의 범위를 벗어납니다.

### 새로운 quota-misstating gateway 추가

1. `statusRestatementRegistry`에 하나의 규칙 배열을 등록합니다
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers`는 provider별로 유지하고, `CREDITS_EXHAUSTED_SIGNALS`(`open-sse/services/accountFallback.ts`)와 충돌하는 일반적인 영어 문구는 재사용하지 않습니다.
2. 필요에 따라 `open-sse/config/providerErrorRules.ts`(`providerRuleRegistry`)에 분류 규칙을 등록하여 올바른 lock scope를 선택합니다(account 전체 quota에는 `connection`, 모델별 오류에는 `model`). 이 단계는 전체 오류 텍스트가 필요한 규칙(body markers)을 사용하는 provider에 대해서만 프로덕션에서 적용됩니다. 같은 파일의 `FULL_TEXT_RULE_PROVIDERS`에 provider id를 추가해야 합니다. 그렇지 않으면 `checkFallbackError`는 구조화된 `{code, type}` 오류만 규칙에 전달하며 body-text 규칙은 실제 트래픽에서 절대로 일치하지 않습니다. `status`/`headers`만으로 일치하는 규칙(Opencode 또는 Minimax의 규칙 등)에는 이 옵트인이 필요하지 않습니다. 이와 별도로 규칙이 `scope: "connection"`을 선언하고 실제 connection-wide cooldown과 동일 요청 combo skip을 적용하려는 경우(단순한 정보성 레이블이 아닌 경우) 같은 파일의 `HONORS_RULE_LOCK_SCOPE_PROVIDERS`에 provider id를 추가합니다. 이는 `markAccountUnavailable()`(`src/sse/services/auth.ts`)의 `isAgentrouterConnectionQuotaScope()` 방식 소비와 `applyComboTargetExhaustion()`(`open-sse/services/combo/targetExhaustion.ts`)을 활성화하는 게이트입니다. 이를 추가하지 않으면 `scope`는 여전히 `fallbackResult.ruleScope`를 통해 전달되지만 아무 동작도 일어나지 않습니다.
3. `tests/unit/upstream-status-restatement.test.ts` 및 `tests/unit/agentrouter-error-rules.test.ts`를 본뜬 단위 테스트를 추가합니다(`not-permanent` / `not-creditsExhausted` 보호 조건 포함). provider에 allowlist가 필요한 경우에는 `resolveRuleMatchBody()`가 해당 provider에 대해서만 전체 텍스트를 반환하는지 검증하는 테스트도 추가합니다.

`chatCore.ts`, `classifyError` 또는 combo는 변경할 필요가 없습니다.

#### Egress-bucketed lock (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS`에 포함된 provider(opencode 계열)는 IP-bucketed upstream으로 처리됩니다(opencode 무료 요금제는 account-bucketed가 아니라 IP-bucketed입니다 — #9611 참조). 상태 429가 `quota_exhausted` **또는** `rate_limit_exceeded`로 분류되면, rotation이 해당 연결을 시도하기 전에 실패한 연결의 마지막으로 확인된 egress IP와 일치하는 모든 allowlisted-family 연결을 cooldown합니다
— 이를 통해 N-1개의 실패가 보장된 upstream 호출을 방지합니다(#10460/#10525와 동일한 형태). `rate_limit_exceeded`가 의도적으로 포함된 이유는 다음과 같습니다. `markAccountUnavailable` 경로에서는 opencode별 규칙이 절대로 일치하지 않습니다(`checkFallbackError`에 headers/body가 전달되지 않고, opencode는 `FULL_TEXT_RULE_PROVIDERS`에 포함되지 않음). 따라서 subscription-quota 텍스트("monthly usage limit reached")를 포함한 429는 `status_429` 규칙에 도달하기 전에 quota-text fallback(`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1시간 cooldown)을 통해 `quota_exhausted`로 분류됩니다. 반면 quota-text가 없는 429(일반 rate limiting)는 `status_429` 규칙을 통해 `rate_limit_exceeded`로 분류되며 IP 계열 전체를 계속 cooldown합니다. allowlisted provider에서 IP-bucketed rate limit은 quota 소진과 동일한 신호입니다. 정직한 제한 사항은 다음과 같습니다.

- **최선의 노력**: 이 잠금은 `proxy_logs`에서 연결의 마지막으로 알려진 `egress_ip`를
  조회해 연결합니다(24시간 범위, 동기식, 캐시 없음). 콜드 캐시(egress
  IP가 한 번도 조회되지 않음) 또는 행이 없는 경우 → 실패한 연결은 여전히
  분기에 의해 쿨다운되지만(현재와 같이 기록됨), 형제 연결은 잠기지 않습니다.
- **절대 종료 상태가 아님**: 쿨다운은 갱신되는 할당량 창입니다
  (`testStatus: "unavailable"`). IP 수준 신호에서 영구 상태를 도출하지 않습니다.
  `disableCooling` 연결은 분기를 완전히 건너뜁니다.
- **허용 목록에 있는 제품군의 잠금 세분성이 변경됨**: 이는 단순한 형제 최적화가
  아니라 범위 변경입니다. opencode는 `passthroughModels` 제공자이므로 이 분기
  전에는 429가 모델별 잠금을 발생시켰지만, 이제는 형제 연결이 전혀 없는 단일
  연결만 운영하는 경우를 포함해 연결 쿨다운을 발생시킵니다. 이것이 opencode 규칙
  테이블(`scope: "connection"`, `providerErrorRules.ts`)에서 이미 올바르다고 선언한
  세분성이며, 지금까지는 opencode가
  `HONORS_RULE_LOCK_SCOPE_PROVIDERS`에 포함되지 않았기 때문에 적용되지 않았습니다.
  이 분기는 연결 범위의 agentrouter 분기를 그대로 본떠 실패한 연결의 쿨다운과
  `backoffLevel`을 직접 기록한 후 반환합니다 — 따라서 모델별 차단과 아래의 일반
  경로에는 절대 도달하지 않습니다.
- **콤보 포함**: agentrouter 분기와 마찬가지로, 이 범위는 콤보 호출자가 429에
  적용하는 `persistUnavailableState`/`isCombo` 다운그레이드를 의도적으로 무시합니다.
  모델별 잠금은 이 범위의 약한 형태가 아니라 잘못된 단위입니다. 소진된 IP에 대해
  아무것도 말해 주지 않으므로, 콤보 순환은 형제별로 실패가 보장된 호출을 하나씩
  계속 소모하게 됩니다.
- **형제 안전성**: 이미 종료 상태(banned/credits_exhausted)이거나 이미 더 긴
  쿨다운 상태인 형제 연결은 절대 덮어쓰지 않습니다.
- **배타적 허용 목록**: `EGRESS_BUCKETED_LOCK_PROVIDERS`를 확장하는 것은
  명시적인 소유자 결정입니다. 일반적인 연결은 없습니다(패턴 #10334/#10419).
  형제 조회는 동일한 허용 목록을 바인딩하므로 SQL 리터럴로 반복하지 않습니다.
  따라서 이를 확장하는 작업은 한 줄 변경으로 유지됩니다.
- **양방향 egress IP 순환**: 조회 범위(24시간)는 egress-IP 캐시 TTL(5분)보다
  훨씬 넓으므로 "마지막으로 알려진 IP"는 현재 상태가 아니라 이력입니다. 연결의
  프록시가 범위 내에서 순환된 경우 잠금이 실제로 공유된 IP를 **놓칠** 수 있습니다
  (기록된 IP는 새 IP이며 아직 소진되지 않음) — 반대로 소진된 IP에서 이미
  순환되어 벗어난 형제 연결을 **쿨다운**할 수도 있습니다. 두 번째 경우에는 해당
  형제 연결이 쿨다운 창 하나를 비용으로 부담합니다. 두 경우 모두 이력 기반
  조회에서 발생하는 최선의 노력 수준의 한계로 허용됩니다.
- **비용**: 429가 발생한 경우에만 `proxy_logs`를 두 번 제한적으로 스캔합니다
  (`idx_pl_timestamp`를 통해 범위 필터링). 새 인덱스는 없습니다(마이그레이션 134
  YAGNI). 중간 규모의 실제 트래픽 DB 복사본에서 측정했으며, 처리량이 높은
  인스턴스는 동일한 범위에 비례해 더 많은 행을 보유합니다.

## 기타 탄력성 기능

- **22가지 라우팅 전략** (우선순위, 가중치 적용, 라운드 로빈, 컨텍스트 릴레이, 채우기 우선, p2c, 무작위, 최소 사용, 비용 최적화, 재설정 인식, 재설정 기간, 만료 우선, 헤드룸, 할당량 가중치, 엄격한 무작위, 자동, lkgp, 컨텍스트 최적화, 캐시 최적화, 융합, 파이프라인, jev) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) 참조.
- **재설정 인식 라우팅** (v3.8.0) — 할당량 재설정 시간을 기준으로 연결의 우선순위를 지정합니다.
- **백그라운드 모드 성능 저하** — 응답 API `background: true` 경고와 함께 동기화되도록 성능이 저하되었습니다.
- **동적 공구 한계 감지** 도구 수 제한에 도달하면 — 제공자를 중단합니다.
- **긴급 폴백** — `OMNIROUTE_EMERGENCY_FALLBACK` 에 의해 제어됩니다. 운영자는 다시 시작하지 않고도 기능 플래그 페이지에서 이를 무시할 수 있습니다.

---

## OmniRoute 자체에 접근할 수 없는 경우

공급자 회로 차단기, 연결 휴지 기간 및 모델 잠금은 모두 게이트웨이 내부에서 실행됩니다. 클라이언트가 게이트웨이에 연결할 수 없으면 연결 오류가 발생합니다. OmniRoute 해당 실패를 가로챌 수 없습니다. 클라이언트는 재시도 여부와 표시할 메시지를 결정합니다.

OmniRoute 현재 클라이언트 측 대체 기능을 제공하지 않으며 이에 대한 정책을 정의하지 않습니다. 클라이언트 또는 게이트웨이 앞에 대체 경로를 구성합니다.

- `GET /api/health` 인증 없이 활성 상태를 확인합니다.
- `GET /api/health/ping` 데이터베이스 응답 여부를 포함하여 준비 상태를 확인합니다.
- `GET /api/monitoring/health` 인증된 발신자에게 더 깊은 건강 개요를 제공합니다.
- `omniroute launch <tool>` 클라이언트를 시작하기 전에 `/api/monitoring/health` 조사합니다. 로컬 게이트웨이를 자동으로 시작할 수 있습니다. `--no-start` 사용하면 연결할 수 없는 게이트웨이로 인해 `GatewayUnreachable` 및 종료 코드 `69` 가 발생합니다.

OmniRoute 에서 클라이언트의 연결을 끊으려면 [클라이언트 구성 되돌리기를](../guides/UNINSTALL.md#revert-client-configuration) 따르십시오.

---

## 디버깅

- Weighted 콤보가 `503 all_targets_cooling_down`을 반환하는 경우 (`Retry-After`가 설정되고, `diagnostics.excluded`에 모든 대상이 `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`로 나열됨) → 풀은 구성되고 연결되어 있으며, 모든 대상이 복원력 타이머에 의해 제외된 것뿐입니다. `[COMBO] Weighted selection: every target excluded before dispatch — …` 경고에 이유와 남은 초가 표시됩니다. 같은 콤보에서 `404 no_executable_targets`는 복원력 타이머가 관여하지 않았음을 의미합니다 (실행할 대상이 없거나 모든 계정이 가용성 프로브에 실패한 경우). `targetResolution.ts`에서 수집된 제외 항목을 바탕으로 `open-sse/services/combo/pinRecovery.ts`에 구축되었습니다.
- 프로바이더의 모든 키가 건너뛰어짐 → 서킷 브레이커 상태와 각 연결의 `rateLimitedUntil`/`testStatus`를 모두 확인하세요.
- 리셋 윈도우 이후 프로바이더가 영구적으로 제외됨 → `getStatus()`/`canExecute()` 대신 원시 `state`를 읽는 코드가 있는 경우입니다.
- 하나의 키가 실패하고 다른 키들은 작동해야 하는 경우 → 서킷 브레이커보다 연결 쿨다운을 우선적으로 확인하세요.
- 하나의 모델만 실패하는 경우 → 연결 쿨다운보다 모델 락아웃을 우선적으로 확인하세요.
- 상태가 자동으로 복구되어야 하는데 복구되지 않음 → 미래 타임스탬프와 만료된 상태를 갱신하는 읽기 경로를 확인하세요. 영구 상태는 수동 변경이 필요합니다.

---

## 확인된 모델 없음

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` 는 기본적으로 꺼져 있으며 다시 시작하지 않고도 활성화할 수 있습니다. 이는 지속적인 단일 키 OpenAI 연결 및 검증 가능한 업스트림 채팅 완료 또는 응답 엔드포인트와의 호환 가능한 연결에 적용됩니다. 명시적인 HTTP 404는 업스트림으로 전송된 정확한 모델을 식별해야 합니다. 24시간 이내에 두 번의 독립적인 요청을 통해 해당 연결, 개정, 엔드포인트 및 모델이 없음을 확인합니다. 확인은 두 번째 관찰 후 30일 후에 만료됩니다. 동일한 범위에 대해 성공적인 응답이 수락되면 해당 범위가 지워지고 자격 증명 또는 엔드포인트 변경 사항이 업데이트된 연결에 새로운 개정을 제공합니다. 프로브는 여전히 모델을 확인할 수 있으며, 프로브의 실패는 확인에 기여하지 않습니다.

라우팅은 확인된 대상을 건너뛰고 여전히 다른 연결이나 콤보 대상을 선택할 수 있습니다. 부재가 확인되어 자격을 갖춘 대상이 없으면 직접 채팅은 `404 model_not_found` 반환합니다. 만료는 클라이언트 측 `Retry-After` 제공하지 않습니다. 카탈로그 가시성과 일반 쿨다운은 별도로 관리됩니다.

## 런타임 상태 — 에이전트 빠른 참조

> 에이전트 가이드가 40,000 컨텍스트 예산 미만으로 유지되도록 `AGENTS.md` → "복원력 런타임 상태"(PR #12743)에서 그대로 이동했습니다. 위 섹션을 요약한 에이전트 방향 보기입니다. 번호가 매겨진 섹션은 전체 참조로 유지됩니다.

OmniRoute 에는 서로 관련되어 있지만 서로 다른 세 가지 임시 오류 메커니즘이 있습니다. 라우팅 동작을 디버깅할 때 범위를 별도로 유지하세요. 한눈에 볼 수 있는 맵은 [3계층 탄력성 다이어그램](../diagrams/exported/resilience-3layers.svg) (출처: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) )을 참조하세요.

### 공급자 회로 차단기

**범위** : 전체 공급자(예: `glm`, `openai`, `anthropic`)

**목적** : upstream/service 수준에서 반복적으로 실패하는 공급자에게 트래픽 전송을 중지합니다. 그러면 건강하지 않은 공급자가 모든 요청 속도를 늦추지 않습니다.

**구현** :

- 핵심 클래스: `src/shared/utils/circuitBreaker.ts`
- 채팅 gate/execution 배선: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- 런타임 상태 API: `src/app/api/monitoring/health/route.ts`
- 공유 래퍼: `open-sse/services/accountFallback.ts`
- 지속 상태 테이블: `domain_circuit_breakers`

**상태** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: 일반 트래픽이 허용됩니다.
- `DEGRADED`: 조기 경고 대역 — 실패가 저하 임계값을 초과했지만 아직 차단기 임계값을 초과하지 않았습니다. 트래픽이 계속 흐르면 대시보드에 경고가 표시됩니다. 유효한 연결 테스트 또는 새로운 실패가 없는 조용한 창은 이를 `CLOSED` 로 반환합니다(`docs/architecture/RESILIENCE_GUIDE.md` 에는 창이 있습니다).
- `OPEN`: 공급자가 일시적으로 차단되었습니다. 호출자는 공급자 회로 개방 응답을 받거나 콤보 라우팅을 다른 대상으로 건너뜁니다.
- `HALF_OPEN`: 재설정 시간 초과가 경과했습니다. 프로브 요청을 허용합니다. 성공하면 차단기가 닫히고 실패하면 다시 열립니다.

**기본값** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts` 에서 `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` 통해 소비됨) 전체 공급자 차단기는 `circuitBreakerThreshold` / `circuitBreakerReset` 에서 실행됩니다.

| 윤곽   | 에서 저하 | (`circuitBreakerThreshold`)에 열립니다 | 재설정(`circuitBreakerReset`) |
| ------ | --------: | -------------------------------------: | ----------------------------: |
| OAuth  |       `5` |                                    `8` |                         `60s` |
| API 키 |       `7` |                                   `12` |                         `30s` |

`local` 프로필(`2` failures / `15s`)도 `PROVIDER_PROFILES` 에 존재하지만 차단기에 연결되어 있지 않습니다. `buildProviderProfile()` (`open-sse/services/accountFallback.ts`)는 `oauth` 또는 `apikey` 만 허용하고 `getProviderCategory()` (`open-sse/config/providerRegistry.ts`)는 둘 중 하나를 반환합니다(등록되지 않은 공급자는 `apikey` 를 얻음).

`PROVIDER_PROFILES` 또한 `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) 및 `providerCooldownMs` (5/10/1 min) — OAuth/API key/local 정의합니다. 여기서 로컬 값은 위와 같은 이유로 비활성입니다.** 옵트인 글로벌 공급자 쿨다운의 창 게이트** (`PROVIDER_COOLDOWN_ENABLED`, 기본값은 꺼짐) — `open-sse/services/providerCooldownTracker.ts` 의 공급자 수준 항목은 `providerFailureWindowMs` 내부에서 `providerFailureThreshold` 발생한 후에만 냉각으로 계산되고 `providerCooldownMs` 에 대해서는 냉각됩니다. 그들은 NOT 입니다. 라이브 차단기의 임계값 — 차단기 동작을 예상하여 조정하지 않습니다. 모든 기본값은 `OMNIROUTE_PROVIDER_BREAKER_*` 및 `OMNIROUTE_CIRCUIT_BREAKER_*` env 변수를 통해 재정의 가능합니다. 런타임에 정확한 참조 테이블은 `docs/architecture/RESILIENCE_GUIDE.md` 에 있습니다.

공급자 수준 오류 상태만 공급자 차단기를 트립해야 합니다.

```ts
(408, 500, 502, 503, 504);
```

대부분의 `401`, `403` 또는 `429` 사례와 같은 일반적인 account/key/model 오류에 대해 전체 공급자 차단기를 트립하지 마십시오. 이는 일반적으로 연결 쿨다운 또는 모델 잠금에 속합니다. 일반 API 키 제공자 `403` 터미널 provider/account 오류로 분류되지 않는 한 복구 가능해야 합니다.

차단기는 백그라운드 타이머가 아닌 지연 복구를 사용합니다. `OPEN` 만료되면 `getStatus()`, `canExecute()` 및 `getRetryAfterMs()` 와 같은 읽기는 상태를 `HALF_OPEN` 로 새로 고치므로 대시보드 및 콤보 후보 빌더는 만료된 공급자를 영원히 제외하지 않습니다.

### 연결 쿨다운

**범위** : 하나의 공급자 connection/account/key.

**목적** : 동일한 공급자에 대한 다른 연결이 요청을 계속 처리하도록 허용하면서 잘못된 key/account 하나를 일시적으로 건너뜁니다.

**구현** :

- Write/update 경로: `src/sse/services/auth.ts::markAccountUnavailable()`
- 계정 selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- 쿨다운 계산: `open-sse/services/accountFallback.ts::checkFallbackError()`
- 설정: `src/lib/resilience/settings.ts`

공급자 연결에 대한 중요 필드:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

계정을 선택하는 동안 다음과 같은 경우 연결을 건너뜁니다.

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

쿨다운도 지연됩니다. `rateLimitedUntil` 과거가 되면 연결이 다시 가능해집니다. 성공적으로 사용되면 `clearAccountError()` `testStatus`, `rateLimitedUntil`, 오류 필드 및 `backoffLevel` 지웁니다.

기본 연결 휴지 동작:

- OAuth 기본 쿨다운: `5s`.
- API 키 기본 쿨다운: `3s`.
- API 키 `429` 사용 가능한 경우 업스트림 재시도 힌트(`Retry-After`, 헤더 재설정 또는 구문 분석 가능한 재설정 텍스트)를 선호해야 합니다.
- 반복되는 복구 가능한 오류는 지수 백오프를 사용합니다.

```ts
baseCooldownMs * 2 ** failureIndex;
```

천둥 방지 가드는 동일한 연결의 동시 실패로 인해 쿨타임이 반복적으로 연장되거나 `backoffLevel` 두 배로 증가하는 것을 방지합니다.

종료 상태는 쿨다운이 아닙니다. `banned`, `expired` ( `EXPIRED_RETRY_MAX` 통한 N 제한 재시도 후에만 터미널이 됨) 및 `credits_exhausted` credentials/settings 변경되거나 운영자가 재설정할 때까지 사용할 수 없는 상태로 유지됩니다. 일시적인 쿨다운 상태로 터미널 상태를 덮어쓰지 마십시오.

### 모델 잠금

**범위** : 공급자 + 연결 + 모델.

**목적** : 하나의 모델만 사용할 수 없거나 해당 연결에 대한 할당량이 제한되어 있는 경우 전체 연결을 비활성화하지 마십시오.

예:

- `429` 반환하는 모델별 할당량 공급자.
- 하나의 누락된 모델에 대해 `404` 반환하는 지역 공급자.
- 선택된 Grok 모드와 같은 공급자별 mode/model 권한 실패.

모델 잠금은 `open-sse/services/accountFallback.ts` 에 있으며 동일한 연결이 다른 모델에 계속 제공될 수 있도록 합니다.

### 디버깅 지침

- 공급자의 모든 키를 건너뛴 경우 공급자 차단기 상태와 각 연결의 `rateLimitedUntil`/`testStatus` 를 모두 검사하세요.
- 재설정 기간 이후 공급자가 영구적으로 제외된 것으로 나타나면 코드가 `getStatus()`/`canExecute()` 사용하는 대신 원시 `state` 읽고 있는지 확인하세요.
- 한 공급자 키가 실패했지만 다른 공급자 키는 작동해야 하는 경우 공급자 차단기보다 연결 휴지 기간을 선호하세요.
- 하나의 모델만 실패하는 경우 연결 휴지보다 모델 잠금을 선호합니다.
- 상태가 자체 복구되어야 하는 경우 향후 timestamp/reset 시간 초과 및 만료된 상태를 새로 고치는 읽기 경로가 있어야 합니다. 영구 상태에는 수동 자격 증명 또는 구성 변경이 필요합니다.

---

## TLS 지문 및 스텔스

프로바이더별 스텔스(JA3/JA4, CCH, 난독화)는 별도 문서로 제공됩니다 — `docs/security/STEALTH_GUIDE.md` 참조 (git에만 존재; `/docs`에 컴파일되지 않음).

---

## 복원력 테스트 (Phase 8 · Block C)

복원력 로직에 대한 단위 테스트 외에도, 세 가지 테스트가 실제 스트레스/장애 조건에서 런타임을 검증합니다 (모두 통합/나이틀리 테스트이며 PR을 차단하지 않음):

| 테스트      | 내용                                                                                                                                                        | 실행                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Chaos       | 가짜 업스트림 노드가 실제 지연/리셋/타임아웃/503을 주입; 서킷 브레이커가 열리고 복구되며 `checkFallbackError`가 503을 복구 가능한 폴백으로 분류하는지 검증. | `RUN_CHAOS_INT=1 npm run test:chaos`      |
| Heap-growth | `--expose-gc` 하에서 `createSSEStream`당 약 500개의 스트림; 힙이 상한을 초과해 증가하면 실패 (OOM 가드 #3069).                                              | `npm run test:heap`                       |
| k6 soak     | `/api/monitoring/health`에 대한 지속적 부하; p95/오류 임계값.                                                                                               | `k6 run tests/load/k6-soak.js` (나이틀리) |

`.github/workflows/nightly-resilience.yml`에서 오케스트레이션됨 (cron + dispatch). 기본 `test:integration`에서는 chaos와 heap 테스트가 (`RUN_CHAOS_INT`/`--expose-gc` 없이) 자동으로 스킵됩니다.

---

## 참고

- [아키텍처 가이드](./ARCHITECTURE.md) — 시스템 아키텍처 및 내부 구조
- [사용자 가이드](../guides/USER_GUIDE.md) — 프로바이더, 콤보, CLI 통합
- [Auto-Combo 엔진](../routing/AUTO-COMBO.md) — 16요소 스코어링, 모드 팩
