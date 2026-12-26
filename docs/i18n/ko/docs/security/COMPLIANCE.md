# Compliance & Audit (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **진실의 출처:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute 관리 작업, 인증 이벤트, 공급자 자격 증명 수명 주기 변경 및 SQLite 지원 감사 테이블에 대한 MCP 도구 호출을 기록합니다. 이 페이지에서는 기록되는 내용, 보관 위치, 보관 기간, API 키를 옵트아웃할 수 있는 방법 및 데이터 쿼리 방법을 다룹니다.

구현은 `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") 및 `src/lib/compliance/providerAudit.ts` 에 있습니다. 감사 쓰기는 발생하지 않습니다. 오류가 발생하면 호출이 자동으로 무시되므로 감사 로깅이 기본 요청 흐름을 중단할 수 없습니다.

## 기록되는 내용

### 관리 감사 이벤트(`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` 호출할 때마다 하나의 행이 생성됩니다. 작업 문자열은 `domain.verb` (또는 `domain.verb.outcome`) 패턴을 따릅니다. 확인된 트리 내 작업 유형은 다음과 같습니다.

| 행동                                 | 원천                                                                |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

각 항목은 `action`, `actor` (기본값은 `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` 및 `timestamp` 캡처합니다. 민감한 키(`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` 와 일치하는 모든 항목 등)는 행이 작성되기 전에 `"[redacted]"` 로 재귀적으로 수정됩니다.

`api_key.auth.touch` 행은 요청 로그에 도달하지 못한 성공적인 API 키 메타데이터 및 검색 읽기(GET/HEAD)를 기록합니다. 키, 시기, 정규화된 경로는 합쳐서 1,000개 행으로 제한됩니다. `noLog` 및 환경 키가 포함된 키는 건너뜁니다. 호출자의 IP 주소와 사용자 에이전트는 `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` 기능 플래그가 켜져 있을 때만(기본적으로 꺼져 있음) 추가됩니다.

### MCP 도구 호출(`mcp_tool_audit`)

모든 MCP 도구 호출은 `open-sse/mcp-server/audit.ts` 통해 행을 작성합니다. 스키마( `src/lib/db/migrations/002_mcp_a2a_tables.sql` 에서):

| 열               | 메모                                    |
| ---------------- | --------------------------------------- |
| `id`             | 자동 증가                               |
| `tool_name`      | MCP 도구 식별자                         |
| `input_hash`     | 입력의 sha256(페이로드가 저장되지 않음) |
| `output_summary` | 짧고 잘린 요약                          |
| `duration_ms`    | 벽 시간                                 |
| `api_key_id`     | 발신자(널 입력 가능)                    |
| `success`        | `1` / `0`                               |
| `error_code`     | 실패 시 터미널 오류 코드                |
| `created_at`     | ISO 타임스탬프                          |

### 요청/사용 로그

이는 운영 원격 측정(엄격히 관리자 감사가 아님)이지만 동일한 보존 파이프라인을 공유합니다.

- `usage_history` — 요청별 사용량 롤업
- `call_logs` — 요청별 전체 로그(행 한도에 따라 다름, 아래 참조)
- `proxy_logs` — 프록시 트래픽 로그(행 제한 적용)
- `request_detail_logs` — 레거시 상세 요청 로그(있는 경우 여전히 정리됨)

## 스토리지 스키마

`audit_log`는 처음 사용될 때 `ensureAuditLogSchema()`에 의해 지연 생성됩니다.

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

인덱스는 `timestamp`, `action`, `actor`, `resource_type`, `status`, `request_id`에 생성됩니다. 레거시 DB에서 누락된 열은 필요할 때 `ALTER TABLE`을 통해 추가됩니다.

## 보존 및 정리

두 가지 별도의 보존 기간이 적용됩니다.

| 환경변수                    | 기본     | 적용대상                                                          |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` 용 행 캡 트림                                         |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` 용 행 캡 트림                                        |

`cleanupExpiredLogs()` 보존 패스를 실행합니다. 이는 기다리지 않고 `src/instrumentation-node.ts` 에서 서버를 시작한 후 예약되므로 시작 시 만료된 대규모 `usage_history` 백로그가 롤업되고 삭제될 때까지 기다리지 않습니다. 패스는 문당 UTC 일 백그라운드에서 실행되고 날짜 사이에 생성되며(매일의 롤업 및 삭제는 여전히 SQLite 에서 동기적으로 실행됨) 예약된 보존 패스가 겹치는 대신 그 뒤에 직렬화됩니다. 각 실행은 테이블당 삭제 횟수와 함께 `compliance.cleanup` 감사 이벤트를 기록하고, 사용 기록 패스는 삭제된 날짜당 하나의 진행 라인을 기록합니다. 긴 쓰기 잠금을 방지하기 위해 프록시 로그 트리밍은 일괄 처리(`BATCH_SIZE = 5000`)됩니다. 만료된 `call_logs` 행과 `call_logs` 캡을 초과하는 행은 한 번에 500개씩 삭제됩니다. 패스는 각 일괄 처리 후에 이벤트 루프로 전달되므로 요청은 그 사이에 제공됩니다.

수동 요청 기록 정리는 보존과 별개입니다. 요청 로그 페이지는 `POST /api/settings/purge-request-history` 호출하여 `call_logs`, 레거시 `request_detail_logs` 및 `${DATA_DIR}/call_logs/` 아래의 로컬 요청 아티팩트를 삭제합니다.

기본값은 `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`)에 정의되어 있습니다.

## `noLog` 옵트아웃( API 키당)

다운스트림 통화 트래픽이 기록되지 않도록 API 키에 플래그를 지정할 수 있습니다. 플래그는 `api_keys` 테이블(`no_log INTEGER DEFAULT 0`)에 있으며 핫 경로 조회를 위해 메모리 내 세트에 미러링됩니다.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

도우미(`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — 메모리 내 항목을 토글합니다.
- 요청 경로에서 `isNoLog(apiKeyId)` — 확인되었습니다. `api_keys.no_log` 에서 30초 동안 캐시된 읽기로 대체됩니다.
- `NO_LOG_API_KEY_IDS` (env, 쉼표로 구분) — 부팅 시 인메모리 세트에 미리 로드됩니다. 열을 직접 전환할 수 없을 때 유용합니다.

관리 감사 이벤트(로그인, 공급자 변경, MCP 도구 호출 등)는** ~ 아니다** `noLog` 의 영향을 받습니다. — 요청별 트래픽 로깅만 옵트아웃됩니다.

### 요청별 옵트아웃(`x-omniroute-no-log`)

클라이언트는 전용 키를 생성하지 않고도 페이로드 지속성에서 단일 추론 요청을 선택할 수 있습니다. 요청 시 `x-omniroute-no-log: true` 보냅니다(`1` 및 `yes` 도 허용되며 대소문자를 구분하지 않음). 이는 채팅 처리기를 통해 실행되는 모든 채팅 제품군 경로(채팅 완료, 응답, 메시지, 완료 및 Gemini 호환 경로)에 적용됩니다. 콜 로그 행은 여전히 타임스탬프, 모델, 공급자, 상태, 기간 및 토큰 수와 함께 기록되지만 `request_body`, `response_body`, 요청 요약 및 파이프라인 아티팩트는 생략됩니다.

헤더는 키 플래그가 있는 ORed 입니다. 로그 없는 키는 헤더에 관계없이 로그 없는 상태를 유지하며 헤더는 로그 없는 키에 대한 로깅을 다시 활성화할 수 없습니다. 요청이 업스트림으로 전달되기 전에 헤더가 제거됩니다.

이 헤더는** ~ 아니다** 메모리 추출 또는 의미론적 캐시를 비활성화합니다. 요청이 해당 하위 시스템의 콘텐츠를 유지해서는 안 되는 경우 `x-omniroute-no-memory: true` 및 `x-omniroute-no-cache: true` 함께 보냅니다.

## REST API

| 엔드포인트                  | 메서드 | 설명                                            | 인증       |
| --------------------------- | ------ | ----------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | 필터를 지원하는 페이지네이션된 관리자 감사 항목 | management |
| `/api/mcp/audit`            | `GET`  | 페이지네이션된 MCP 도구 감사 항목               | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`  | 집계된 MCP 감사 통계                            | (open-sse) |

현재 CSV 내보내기 엔드포인트는 제공되지 않습니다. 대시보드에서 내보내거나
SQLite 데이터베이스를 직접 쿼리하세요.

### `/api/compliance/audit-log` 쿼리하기

지원되는 쿼리 매개변수(모두 선택 사항이며, 텍스트 필터에는 모두 `LIKE %value%`
일치 방식을 사용):

- `action`, `actor`, `target`, `resourceType`(또는 `resource_type`),
  `status`, `requestId`(또는 `request_id`)
- `from` / `since`, `to` / `until` — ISO 타임스탬프
- `limit`(기본값 `50`, 최솟값 `1`, 최댓값 `500`)
- `offset`(기본값 `0`, 최댓값 `10_000`)

응답은 JSON 배열입니다. 페이지네이션 메타데이터는 다음 헤더로 반환됩니다:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## 대시보드

대시보드의 **`/dashboard/audit`**에서 감사 데이터를 확인할 수 있습니다
(`src/app/(dashboard)/dashboard/audit/page.tsx`). 이 페이지에는 두 개의 탭이 있습니다:

- **컴플라이언스**(`ComplianceTab.tsx`) — `/api/compliance/audit-log`의
  관리자 감사 이벤트입니다. 이벤트 유형, 심각도(info / warning
  / critical, 작업 + 상태에서 파생), 날짜 범위로 필터링합니다. 심각도는
  작업/상태 문자열을 기반으로 클라이언트 측에서 계산됩니다.
- **MCP**(`McpAuditTab.tsx`) — `/api/mcp/audit`의 MCP 도구 감사이며,
  도구 이름과 성공/실패 여부로 필터링할 수 있습니다.

두 탭은 각각 `50`(컴플라이언스)과 `25`(MCP)의 페이지 크기로 페이지네이션됩니다.

## 제공자 자격 증명 헬퍼

`src/lib/compliance/providerAudit.ts`는 제공자 관리 라우트에서 자격 증명
이벤트를 생성할 때 사용하는 데이터 형식화 헬퍼를 제공합니다:

- `summarizeProviderConnectionForAudit(connection)` — 연결 스냅샷이
  `details`에 기록되기 전에 `apiKey`, `accessToken`, `refreshToken`,
  `idToken`, `providerSpecificData.consoleApiKey`를 제거합니다.
- `getProviderAuditTarget(connection)` — `target` 필드에 사용할 안정적인
  `"<provider>:<name|id>"` 문자열을 구성합니다.
- `extractProviderWarnings(...payloads)` — 제공자 응답에서 정책/안전 경고
  (`[sanitizer]`, `prompt injection detected`, `content has been filtered`,
  `safety filter`, `policy violation`)를 검색하고, 각각 400자로 잘린
  결과를 최대 5개까지 표시합니다.

## 모범 사례

- PII(법률, 의료 등)를 처리하는 API 키에는 `noLog: true`를 설정하세요.
- 보존 정책에 맞게 `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`를
  조정하세요. 기본값인 7일은 보수적으로 설정된 값입니다.
- 컴플라이언스 프로그램에서 요구하는 주기에 따라 감사 테이블을 플랫폼 외부로
  내보내세요(`sqlite3 dump`). 기본 제공되는 보관 기능은 없습니다.
- 무차별 대입 공격 탐지를 위해 `auth.login.failed`와 `auth.login.locked`
  횟수를 추적하세요.
- 새 관리자 엔드포인트를 추가할 때는 안정적인 `domain.verb.outcome` 작업
  문자열을 사용하여 `logAuditEvent({ ... })`를 호출하고,
  `getAuditRequestContext(request)`를 통해 요청 컨텍스트를 전달하여 IP와
  `requestId`가 자동으로 캡처되도록 하세요.

## 함께 보기

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII 마스킹, 프롬프트 인젝션
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP 도구 카탈로그 및 범위
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — 전체 환경 변수 참조
- 소스: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
