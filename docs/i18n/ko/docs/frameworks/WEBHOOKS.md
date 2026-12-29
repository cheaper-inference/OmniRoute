# Webhooks (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **진실의 출처:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute 플랫폼 이벤트에서 HTTP webhooks를 실행할 수 있습니다. 이를 사용하여 Slack, PagerDuty, Datadog, 내부 경고 서비스 또는 모든 HTTP 수신기와 통합하세요.

디스패처는 HMAC-SHA256 사용하여 각 전달에 서명하고, 일시적인 실패에 대해 재시도하고, 웹훅당 전달 상태를 추적하고, 계속 실패하는 엔드포인트를 자동으로 비활성화합니다.

## 지원되는 이벤트

`WebhookEvent` 유형(`src/lib/webhooks/eventDescriptions.ts`)은 지원되는 이벤트를 정의합니다.

| 이벤트                    | 다음과 같은 경우에 발생합니다.                                                     |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `request.completed`       | 프록시 요청이 성공적으로 완료되었습니다.                                           |
| `request.failed`          | 모든 retries/fallback 이후 프록시 요청이 실패합니다.                               |
| `quota.exceeded`          | API 키가 budget/quota 임계값을 초과합니다.                                         |
| `proxy.set_aside`         | 반복된 거부 후 프록시 풀 구성원이 따로 설정됩니다(전환만 해당).                    |
| `proxy.pool.exhausted`    | 프록시 풀 범위의 모든 구성원은 별도로 설정됩니다.                                  |
| `provider.reset_redeemed` | 자동 적용 은행 재설정은 재설정 크레딧 또는 Claude 주간 세션 재설정을 사용했습니다. |
| `provider.exhausted`      | 공급자의 모든 계정이 냉각 중입니다(공급자당 최대 10분마다 한 번).                  |
| `connection.auth_failed`  | 한 계정이 인증에 실패했거나 재인증이 필요함(명시적 가입 필요)                      |
| `token.refresh_failed`    | 공급자 연결에 대한 OAuth 토큰 새로 고침이 실패합니다(명시적 구독 필요).            |
| `test.ping`               | 테스트 엔드포인트에서 사용되는 합성 이벤트                                         |

구독은 표준 이벤트에 대해 `"*"` 허용합니다. `"*"` 로 구독할 때를 포함하여 OAuth 새로 고침 알림을 받으려면 `"token.refresh_failed"` 명시적으로 추가하세요. 새로 고침 경고에는 공급자, 연결 ID 및 고정 `refresh_failed` 분류가 포함됩니다. 자격 증명 및 업스트림 오류 세부 정보는 제외됩니다.

> 참고: 디스패처 API 연결되어 있지만 `test.ping` 아닌 일부 이벤트에 대한 프로덕션 호출 사이트는 여전히 시작 중입니다. 현재 릴리스에서 디스패처를 호출하는 경로를 확인하려면 `grep dispatchEvent` 확인하세요.

### `connection.auth_failed`

인증에 실패한 공급자 풀의 한 계정(연결)의 이름을 지정하므로 운영자는 취소된 로그인에 대해 알게 되고 라우터는 다른 계정의 클라이언트에 계속 서비스를 제공합니다. 두 소스에서 보냅니다.

- `stage: "request"`: 실시간 요청에서 이 계정에 대한 401/403 인증 결과가 나왔고 라우터가 이동했습니다. 계정당 최대 10분마다 한 번만 허용됩니다. 토큰이 제때에 새로 고쳐지고 재시도에 성공한 요청은 아무것도 보내지 않습니다.
- `needsReauth: true`: 계정 상태가 `expired` 로 이동했습니다(거부된 새로 고침 토큰, 누락된 새로 고침 토큰, 취소된 로그인). 에피소드당 한 번 전송되며 중복이 제거되지 않습니다. `stage` 라이브 요청이 계정을 파킹할 때 `"request"` 이고 백그라운드 새로 고침 및 상태 확인을 위해 `"refresh"` 입니다. 은퇴한 공급자는 보고되지 않습니다.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` 는 연결의 표시 이름 또는 마스킹된 이메일입니다. `code` 는 짧은 기계 코드입니다(업스트림 오류 코드 또는 OmniRoute 의 오류 클래스). 자유 텍스트가 삭제됩니다. 페이로드는 토큰, 새로 고침 토큰 또는 업스트림 응답 본문을 전달하지 않습니다.

`token.refresh_failed` 와 마찬가지로 이 이벤트는 `*` 구독에 포함되지 않습니다. 웹후크는 이벤트 목록 이름이 `connection.auth_failed` 인 경우에만 이를 수신합니다.

## 건축학

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

작업자는 Node.js 서버로 시작하고 다시 시작한 후 보류 중인 배달을 재개합니다. 대기 중인 각 전달은 모든 시도에서 동일한 `X-Webhook-Id` 전달합니다. 수신자가 요청을 수락한 후 SQLite 기록하기 전에 다시 시작하면 결과가 중복될 수 있습니다. 수신기는 ID 사용하여 중복을 제거할 수 있습니다.

## HMAC 서명

웹훅에 `secret`이 있으면 OmniRoute는 JSON 본문에 서명하고 다음 헤더를 전송합니다.

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> 헤더 이름은 `X-OmniRoute-*`가 아닌 `X-Webhook-*` 접두사를 사용합니다. 서명
> 값은 `sha256=<hex>` 형식이므로 전체 접두사를 포함하여 검증하세요.

`secret` 없이 `createWebhook`을 호출하면 DB 모듈이 시크릿
(`whsec_<48 hex>`)을 생성하므로, 기본적으로 모든 웹훅이 서명됩니다.

### 수신기에서 검증하기

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

항상 JSON을 파싱하기 전에 **원시** 요청 본문을 기준으로 검증하세요.

## 재시도 및 실패 정책

대기 중인 배달에는 다음 정책이 사용됩니다.

- 시도당 10초의 시간 초과(`AbortController`).
- HTTP 2xx는 성공으로 간주됩니다.
- HTTP 4xx 및 차단된 대상은 재시도 없이 실패합니다. 리디렉션은 각 홉에서 아웃바운드 URL 가드에 의해 확인됩니다.
- HTTP 5xx 및 네트워크 오류는 지수 백오프: `2^attempt * 1000 ms` (1s, 2s, 4s)로 재시도됩니다.
- 4번의 시도 후에는 배달 실패로 기록됩니다.
- 각 전달은 `last_triggered_at`, `last_status` 업데이트하고 `failure_count` 재설정하거나 증가시킵니다.
- `failure_count >= 10` 포함된 웹훅은 자동으로 비활성화됩니다.

## 데이터 베이스

테이블 `webhooks` (마이그레이션 `011_webhooks.sql`):

| 열                  | 유형    | 메모                                                    |
| ------------------- | ------- | ------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                    |
| `url`               | TEXT    | 목적지 URL                                              |
| `events`            | TEXT    | JSON 배열; 기본 `["*"]`                                 |
| `secret`            | TEXT    | HMAC 비밀(제공되지 않으면 자동 생성됨)                  |
| `enabled`           | INT     | 0/1; 기본값은 1입니다.                                  |
| `description`       | TEXT    | 선택적 인간 라벨                                        |
| `created_at`        | TEXT    | `datetime('now')`                                       |
| `last_triggered_at` | TEXT    | 배송을 시도할 때마다 업데이트됨                         |
| `last_status`       | INT     | 마지막 시도의 HTTP 상태(0 = 네트워크)                   |
| `failure_count`     | INT     | 성공하면 0으로 재설정되고, 실패하면 + 1로 재설정됩니다. |

배달 내역은 `webhooks` 행의 집계 카운터 외에도 배달이 최종 결과에 도달할 때 전용 `webhook_deliveries` 테이블(migration `069_webhook_deliveries.sql`)에 유지됩니다. `webhook_delivery_queue` 테이블은 완료될 때까지 보류 중인 페이로드, 시도 횟수 및 재시도 일정을 저장합니다. 종류 메타데이터(Slack / Discord / Telegram / 사용자 정의 페이로드 변환기)가 `070_webhooks_kind_metadata.sql` 에 의해 추가되었습니다.

## REST API

모든 엔드포인트에는 관리 인증(`requireManagementAuth`)이 필요합니다.

| 엔드포인트                      | 메서드 | 설명                             |
| ------------------------------- | ------ | -------------------------------- |
| `/api/webhooks`                 | GET    | 웹훅 목록 조회(시크릿 마스킹)    |
| `/api/webhooks`                 | POST   | 웹훅 생성                        |
| `/api/webhooks/[id]`            | GET    | 웹훅 상세 정보 조회(전체 시크릿) |
| `/api/webhooks/[id]`            | PUT    | 필드 업데이트                    |
| `/api/webhooks/[id]`            | DELETE | 삭제                             |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` 전송(재시도 없음)    |
| `/api/webhooks/[id]/deliveries` | GET    | 특정 웹훅의 최근 전송 시도 조회  |
| `/api/webhooks/validate-url`    | POST   | 사전 URL 검증(SSRF 방어)         |

`GET /api/webhooks`는 목록 페이지에서의 유출을 방지하기 위해 시크릿을
`<first 10 chars>...` 형식으로 마스킹합니다. 실제 시크릿이 필요한 경우 `[id]` GET을 사용하세요.

### 웹훅 생성

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

`secret`을 생략하면 서버가 `whsec_<hex>` 시크릿을 생성하여 응답에
포함합니다.

### 웹훅 테스트

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }`를 반환합니다. 재시도는 수행되지 않으므로 수신기가
페이로드와 서명을 수락하는지 빠르게 검증하는 데 유용합니다.

## 대시보드

`/dashboard/webhooks`의 대시보드 페이지(`src/app/(dashboard)/dashboard/webhooks/page.tsx` 참조)는 다음 기능을 제공합니다.

- 이벤트 선택기를 사용한 웹훅 생성/편집
- `enabled`, `failure_count`, `last_status`를 기반으로 한 상태 표시기(활성 / 비활성 / 오류)
- 원클릭 테스트 전송
- 수동 활성화/비활성화 토글

## 페이로드 예시

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "OmniRoute의 테스트 웹훅 전송",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` 이외 이벤트의 필드 구조는 해당 이벤트를 발생시키는 호출 지점에서 정의됩니다. `data` 객체는 향후 호환성을 유지하는 것으로 간주하세요(필드가 추가될 수 있으며, 필드가 없다는 사실에 의존하지 마세요).

## 모범 사례

- **모든 전송에서 원시 본문을 기준으로 서명을 검증하세요** — 웹훅 URL을 추측한 사람이 위조 POST를 보내는 것을 방지합니다.
- **약 5초 이내에 2xx로 응답하세요** — 디스패처는 10초 후 시간 초과됩니다. 수신기가 느리면 재시도 횟수가 소진되고 `failure_count`가 증가합니다.
- **핸들러를 멱등성 있게 만드세요** — 재시도 및 최소 한 번 전송 의미 체계로 인해 중복이 발생할 수 있습니다.
- **필요한 이벤트만 구독하세요** — 실제로 사용하는 이벤트만 나열하세요. `"*"`를 사용하면 제어하지 않는 수신기의 비용이 증가합니다.
- **`failure_count`를 모니터링하세요** — 엔드포인트는 10회 연속 실패하면 자동으로 비활성화됩니다. 수신기를 수정한 후 `enabled: true`와 함께 `PUT /api/webhooks/[id]`를 호출하여 재설정하세요.
- **비밀 값을 주기적으로 교체하세요** — 새 `secret`을 `PUT`하고, 새 값을 수신기에 배포한 다음 테스트 엔드포인트를 통해 확인하세요.

## 함께 보기

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 전체 관리 API 범위
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed`를 통해 노출되는 공급자 장애의 서킷 브레이커 / 쿨다운 의미 체계
- 소스: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
