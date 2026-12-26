# REASONING_REPLAY (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **진실의 출처:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute 사고 모드 모델에서 생성된 보조 `reasoning_content` 캡처하고 업스트림 공급자가 요구할 때 다중 턴 요청에서 이를 투명하게 재생합니다. 이는 클라이언트의 대화 기록에 이전 차례의 추론이 누락된 경우 엄격한 공급자가 발생시키는 HTTP 400 오류를 제거합니다.

## 이것이 존재하는 이유

몇몇 사고 모드 제공자는 다음과 같은 경우가 아니면 후속 조치를 거부합니다.** 이전 보조 메시지에는 원본 `reasoning_content` 포함되어 있습니다.** . 업스트림은 다음과 같은 메시지와 함께 400을 반환합니다.

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

그러나 일반적인 클라이언트(Cursor, Cline, Roo Code, OpenAI SDK)는 재생 기록에서 `reasoning_content` 제거합니다. OmniRoute 서버 측 캐시에서 이를 복원하므로 업스트림에서 보는 요청은 일관됩니다. 문제 #1628에서는 캐시가 프로세스를 다시 시작해도 유지되도록 하이브리드 memory/SQLite 지속성을 도입했습니다.

## 건축학

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

캡처는 `open-sse/handlers/chatCore.ts` (두 개의 사이트, 두 개의 `cacheReasoningFromAssistantMessage` 호출 사이트)에서 발생합니다. 재생은 스키마 강제 변환 후 디스패치 전에 `open-sse/translator/index.ts` 에서 발생합니다.

도구 호출 항목은 요청 범위, 공급자 및 모델, 도구 호출 ID의 다이제스트인 `buildToolCallCacheKey()` 아래에 저장되므로 다른 API 키, 세션 또는 대상에서 사용하는 동일한 ID가 항목을 선택하거나 덮어쓰지 않습니다. 범위는 `buildReasoningCacheScope()` 에서 나옵니다: API 키 ID와 요청에 세션 키가 있는 경우 세션 키입니다. 따라서 `tool_call_id` 열과 대시보드에는 해당 항목에 대한 이 다이제스트가 표시됩니다. 캡처 및 재생 모두 요청된 provider/model ID를 사용하며, 수명 주기 별칭 또는 노력 변형 정규화가 업스트림 모델을 변경하기 전에 양쪽 모두 동일한 항목을 입력하고 검증합니다.

일반(도구 호출이 아닌) 보조자 차례는 다르게 입력됩니다. `buildAssistantMessageCacheKey()` 세션 범위, 제공자 및 모델과 해당 차례까지의 정규화된 OpenAI 형식 기록을 소화합니다. 왜냐하면 DeepSeek 가 존재하면 `tools` 는 _모든_ 이전 차례의 추론을 요구하기 때문입니다. Responses-API 대상(예: `/responses` 로 라우팅된 `opencode-go/deepseek-v4-flash`)의 경우 업스트림 본문은 `messages` 아닌 `input` 전달하므로 `translateRequest()` (`open-sse/translator/index.ts`)는 콜백 옵션을 통해 소화한 피벗 기록을 보고하고 캡처 사이트는 동일한 기록을 소화합니다. 응답 재생 패스는 모든 소스 형식에 대해 OpenAI 피벗에서 실행되므로 Anthropic 메시지 클라이언트(Claude → OpenAI → 응답)도 재생됩니다.

## 스토리지 — 하이브리드 메모리 + SQLite

핫 경로는 충돌 복구 및 대시보드 가시성을 위해 SQLite 테이블이 지원하는 메모리 내 `Map` (LRU-by-creation)를 사용합니다.

| 층     | 구현                                           | 목적                                      |
| ------ | ---------------------------------------------- | ----------------------------------------- |
| 메모리 | `open-sse/services/reasoningCache.ts` 의 `Map` | 빠른 조회, 200세의 가장 오래된 항목 제거  |
| DB     | `reasoning_cache` 테이블(`src/lib/db/`)        | 다시 시작해도 지속되고 통계를 구동합니다. |

쓰기는 둘 다에 전달됩니다. 먼저 메모리를 참조한 다음 DB 로 폴백합니다(DB 적중은 다시 메모리로 승격됩니다). DB 실패는 치명적이지 않습니다. — 메모리 내 캐시는 계속해서 핫 경로를 제공합니다.

**기본값:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- 최대 메모리 항목: `200` (`MAX_MEMORY_ENTRIES`)
- 퇴거: 가장 오래된 `createdAt` 부터

## 데이터베이스 스키마

마이그레이션: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

인덱스: `expires_at`, `provider`, `model`, `created_at`. `expires_at` 는 Unix epoch 초로 저장됩니다. SELECT 레이어는 `EXPIRES_AT_EPOCH_SQL` 통해 레거시 텍스트 값을 정규화합니다.

## 제공자/모델 감지

`requiresReasoningReplay(provider, model)` `true` 반환하면 재생이 활성화됩니다. 이 함수는 `open-sse/services/reasoningCache.ts` 의 두 목록을 확인합니다.

**공급자 IDs (정확히 일치, 대소문자 구분 없음):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**모델 정규식 패턴(대소문자 구분):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` 및 `/deepseek[-/]?v4[-.]pro/i` (V4 Flash/Pro, 선택적 `-free` 접미사)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen.*think/i`
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

새로운 엄격한 provider/model 추가한다는 것은 이러한 목록 중 하나에 추가하고 재생 주입을 주장하는 단위 테스트를 작성하는 것을 의미합니다. PR 설명에는 변경 동기를 부여한 정확한 업스트림 400 문자열을 인용해야 합니다.

## REST API

캐시는 `src/app/api/cache/reasoning/route.ts` 아래에 두 개의 엔드포인트를 노출합니다. 둘 다 관리 인증( `@/shared/utils/apiAuth` 의 `isAuthenticated` )이 필요합니다.

| 방법   | 엔드포인트                                                | 설명                                                          |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | 통계 + 페이지가 매겨진 항목                                   |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | 필터링된 목록(`limit` 가 `[1, 200]` 로 고정됨)                |
| DELETE | `/api/cache/reasoning`                                    | 모든 것을 지우고(메모리 + DB) hit/miss 카운트를 재설정합니다. |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | 한 제공업체에 대한 항목만 지우기                              |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | 단일 항목 삭제                                                |

**GET 응답 형태:**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## 운영 참고 사항

- **대청소:** `cleanupReasoningCache()` 만료된 메모리 항목을 제거하고 `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')` 실행합니다. 상태 확인 담당자가 정기적으로 전화합니다.
- **충돌 복구:** 다시 시작한 후 메모리는 비어 있지만 DB 여전히 만료되지 않은 항목을 보유하고 있습니다. 특정 `tool_call_id` 에 대한 첫 번째 조회는 DB 히트입니다. 후속 조회는 메모리 적중입니다.
- **업그레이드 참고사항:** provider/model 네임스페이스 변경 전에 유지된 항목은 이전 다이제스트를 사용하며 더 이상 일치하지 않습니다. 2시간 동안 TTL 만료될 때까지 SQLite 에 남아 있다가 정리됩니다.
- **추론도 없고 캐시도 없습니다.** 보조 메시지에 `reasoning_content` / `reasoning` 필드가 없으면 `cacheReasoningFromAssistantMessage` `0` 반환하므로 생각하지 않는 응답에는 비용이 들지 않습니다.
- **쓰기도 제한됩니다.** `chatCore.ts` 의 두 호출 사이트(비스트리밍 및 스트리밍)는 `requiresReasoningReplay(provider, model)` 가 `true` — 인 경우에만 `cacheReasoningFromAssistantMessage()` 호출합니다. 이는 읽기 측 검사와 동일한 조건자입니다. 재생 공급자를 건드리지 않는 설치는 모든 추론 기반 응답에 대한 쓰기, 인덱스 업데이트 및 try/catch 비용 지불을 중단합니다.
- **엄격하지 않은 공급자:** `requiresReasoningReplay` 가 `false` 이고 대상 형식이 OpenAI 인 경우 변환기는** 스트립** 나가는 메시지 — OpenAI Chat Completions의 모든 `reasoning_content` 필드는 이를 허용하지 않습니다.

## Muse 불투명 추론 소유권

Muse(`muse-code`)는 호출자 경계 불투명 추론(`encrypted_content`)을 반환합니다. 다른 계정 또는 재민 자격 증명으로 재생하면 업스트림이 실패하므로 기본 OAuth 요청은 요청별 회전(`src/sse/services/museSessionOwnership.ts`, `src/sse/handlers/chat.ts` 에서 시행) 대신 세션 수준 소유권을 사용합니다. 명시적으로 선택된 API 키 연결 및 API 키 전용 구성은 이 소유권 모드 없이 기존 라우팅을 유지합니다.

- 매 턴마다 안정적인 세션 ID 제공: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` 또는 `x-codex-session-id`; 또는 본문에 `prompt_cache_key`, `session_id`, `conversation_id` 또는 `metadata.session_id` (우선순위로) 사용하세요. 두 개 이상의 기본 OAuth 계정이 활성화된 경우 누락되거나 비어 있는 IDs 400을 반환합니다. 단일 OAuth 계정에는 회전할 항목이 없으므로 이러한 요청은 고정되지 않은 라우팅을 유지합니다. 범위에는 호출자의 OmniRoute API 키 ID 포함됩니다.
- 연결 ID 에 따라 정렬된 API 키 연결 정책에 의해 허용되는 활성 기본 OAuth 계정 전체에서 새로운 독립 세션 라운드 로빈이 수행됩니다. 라운드 로빈은 요청된 모델에 대해 터미널 상태(`banned`, `expired`, `credits_exhausted`) 또는 모델 잠금 상태인 연결 휴지 상태에서 계정을 건너뜁니다. Muse 업스트림 오류는 다른 공급자와 마찬가지로 휴지 및 차단기 상태를 기록합니다. 명시적으로 강제 연결은 새 세션에 대한 라운드 로빈을 우회하지만 기존 소유자를 재정의할 수는 없습니다.
- 소유자가 성공적인 응답을 제공할 때까지 소유자를 사용할 수 없게 된 세션은 정상 계정에서 다시 요청됩니다. 첫 번째 성공적인 응답 후 세션은 30일(`MUSE_SESSION_IDLE_TTL_MS`) 동안 유휴 상태가 될 때까지 해당 소유자에게 고정된 상태로 유지됩니다.
- 모든 연속 및 도구 결과 회전은 세션 소유자에게 고정된 상태로 유지됩니다. 연결, 계정 ID 및 추론 자격 증명 생성은 자격 증명 새로 고침 재시도를 포함하여 업스트림 시도 전에 다시 확인됩니다. 응답 호출 IDs/item 참조 및 채팅 완료 도구 호출 IDs 해당 세션 및 생성에 대해 기록되어야 합니다.
- SQLite `muse_session_ownership` 네임스페이스(`src/lib/db/museSessionOwnership.ts`)의 `key_value` 레코드는 다시 시작해도 소유권과 회전 커서를 유지합니다. 각 클레임과 제공된 응답은 세션의 활동 스탬프를 새로 고칩니다. `MUSE_SESSION_IDLE_TTL_MS` 보다 오랫동안 유휴 상태인 세션은 최대 10분마다 한 번씩 제한된 배치로 정리되므로(소유자 핀, 제공된 플래그 및 기록된 opaque/reference 해시) 나중에 해당 기록 재생이 실패하고 알 수 없는 소유자로 닫힙니다. 기록에는 비밀이나 대화 기록이 아닌 연결 IDs 와 계정 ID의 해시, 자격 증명, 불투명 콘텐츠 및 연속 참조가 포함됩니다. 고객은 전체 기록과 불투명한 추론을 유지하고 보내야 합니다.
- 알 수 없거나 외부의 불투명한 추론, 누락된 소유자, 사용할 수 없는 소유자 계정 또는 기록된 기록이 있는 세대 변경은 명시적인 4xx/503 — 절대 자동 교차 계정 장애 조치 및 삭제되지 않는 추론으로 종료되지 않습니다.
- 리마인트된 동일 계정 키는 세션이 재생 가능한 기록을 기록하지 않은 경우에만 채택됩니다. 기록된 세션은 새로 시작될 때까지 계속 실패하여 닫힙니다.
- 빈 업스트림 응답(`upstream_empty_response` / `empty_response`, 호출자에게 아무 것도 내보내지 않음)은 동일한 소유자에 대해 최대 두 번(0.5초 후, 1.5초 후(`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`)) 재시도됩니다. 모든 시도가 비어 있으면 쿨다운이나 차단기 표시 없이 원래 502가 반환되므로 불안정한 응답으로 인해 소유자가 잠기지 않습니다.
- 모든 `muse-code` 요청은 스트리밍 쓰기를 포함하여 의미론적 캐시 읽기 및 쓰기를 우회하므로 캐시된 불투명 출력은 다른 세션 소유자를 얻을 수 없습니다.

회귀 가드: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` 및 `tests/unit/chatcore-semantic-cache.test.ts`.

## 다음 대상에서 컷 스트림 재개(선택)

콤보는 출력을 생성하자마자 스트리밍 대상을 커밋하므로 나중에 나오는 컷은 클라이언트에 실패로 도달하는 데 사용됩니다. 선택한 콤보의 경우 콤보 자체가 다음 대상에서 응답을 재개할 수 있습니다. 이는 위의 추론 캐시(쓰지 않음) 및 `open-sse/services/streamRecovery.ts` 의 동일한 대상 복구와는 별개입니다.

- **할 수 있게 하다:** 기능 플래그 `COMBO_STREAM_CHECKPOINT_ENABLED` (기본값** 끄다** ) 그리고 콤보에서는** 소유하다** config, `resumeStreamFromCheckpoint: true` 및 비어 있지 않은 `reasoningCheckpointProviders`. 설정 → Combo 기본값은 둘 중 하나를 부여하지 않습니다.
- **범위:** 일반 텍스트 기록(도구, 도구 결과 또는 미디어 없음), 바인딩된 세션 또는 고정 모델 없음, 순차 디스패치(헤징 없음, 보호된 우선 순위 대상 없음) 및 공급자가 나열된 이후 대상이 포함된 스트리밍, 단일 선택 채팅 완료 요청입니다. 다른 어떤 것도 오늘의 행동을 유지합니다. 응답, 메시지 및 Gemini 기본 스트림은 재개되지 않습니다.
- **검문소:** 스트림이 흐르는 동안 모든 완전한 이벤트는 변경되지 않고 전달되고 해당 텍스트와 일반 추론은 메모리에 유지됩니다(최대한)** 64 KiB** , 기록되지 않음). 서명, 암호화 또는 숨겨진 추론은 체크포인트를 불완전하게 표시하며 불완전한 체크포인트는 전달되지 않습니다.
- **컷:** 게이트웨이의 `stream_error` 프레임, 전송 오류 또는 터미널 없이 끝나는 본문입니다. 해당 실패는 콤보가 재개가 작동했는지 여부를 알 때까지 보류됩니다. 도구 호출, 거부, 여러 선택, 합법적인 터미널, 클라이언트 연결 끊김 또는 콤보가 인식하지 못하는 프레임으로 인해 클레임이 종료됩니다. 스트림은 그대로 유지됩니다.
- **교체:** 공유 시도 예산의 한 슬롯을 사용하고 콤보, 패밀리 또는 전송 재시도를 사용하지 않고 콤보의 일반 게이트가 허용하는 다음 나열된 대상으로 한 번의 파견입니다. 전달된 텍스트와 추론을 주요 시스템 메시지(자격 증명 모양의 문자열이 수정됨)에 인용된 신뢰할 수 없는 데이터로 수신하고 정확한** 닻** : 전달된 텍스트의 마지막 64개 코드 포인트입니다. 텍스트가 전달되지 않은 경우 교체자는 단순히 추론에 따라 답변합니다.
- **솔기:** 전체 교체 내용을 먼저 읽습니다(최대한** 64 KiB** 그리고** 30초** 컷에서) 알려진 터미널(`stop` 또는 `length`)이 있어야 하며 도구 호출이 없고 단일 선택이 있어야 합니다. 텍스트가 전달되면 첫 번째 문자는 앵커와 정확히 같아야 합니다(유니코드 또는 공백 정규화 없음). 에코는 한 번 제거됩니다. 그런 다음 클라이언트는 이미 읽고 있던 스트림의 ID(`id`, `model`, `created`)에서 앵커 뒤의 단어, 하나의 터미널 청크, 대체 사용 트레일러(보낸 경우) 및 단일 `[DONE]` 받습니다. 교체자 자신의 추론은 전달되지 않습니다.
- **작동하지 않을 때:** 나열된 대상이 없거나 앵커가 누락되었거나 교체가 실패했거나 크기가 너무 크거나 체크포인트가 불완전합니다. 클라이언트는 이미 가지고 있는 접두사를 유지하고 이미 삭제된 원본 오류를 수신합니다.
- **상위:** 동일한 대상 복구로 이미 컷이 해결된 경우 콤보는 컷을 확인하지 않고 아무 작업도 수행하지 않습니다. 컷의 경우 콤보가 재개될 수 있으며 콤보의 재개는 동일한 대상 미드스트림 연속(`STREAM_RECOVERY_MIDSTREAM_ENABLED`)보다 우선합니다. 콤보는 업스트림 요청 전에 제거되는 내부 본문 필드로 디스패치를 표시하고 업스트림 핸들러는 해당 연속을 건너뜁니다(출력이 영향을 받지 않기 전의 재시도).
- **회계:** 클라이언트에게 아무것도 제공하지 않는 교체를 포함하여 각 실제 시도는 일반 단일 모델 경로를 통해 전달되고 콤보 요청으로 기록됩니다.

회귀 가드: `tests/unit/combo-stream-checkpoint.test.ts`.

## 참조

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — 회로 차단기, 쿨다운, 모델 잠금
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — 업스트림 400을 진단하는 중
- 소스: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- 마이그레이션: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API 경로: `src/app/api/cache/reasoning/route.ts`
- 원본: #1628
