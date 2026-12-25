# Providers — Claude Web (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` 인증된 `claude.ai` 브라우저 세션을 통해 OpenAI 형식 채팅 요청을 보냅니다. 실행자는 제공된 쿠키를 정규화하고, 하나의 인증된 조직을 확인하고, 대화 상태를 준비하고, 직접 또는 브라우저 전송을 선택하고, 업스트림 SSE 응답을 엄격하게 변환합니다. 오케스트레이션은 `open-sse/executors/claude-web.ts:320` 에 있습니다.

> **웹 쿠키 제공업체를 처음 사용하시나요?**
>
> 읽다**`docs/getting-started/WEB-COOKIE-GUIDE.md`** 이 공급자별 가이드를 따르기 전에 일반 설정 프로세스, 인증 지침, 제한 사항 및 문제 해결에 대해 알아보세요.

### 모델 카탈로그

공급자 레지스트리는 정확히 다음 네 가지 정적 모델 IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`)를 노출합니다.

| 모델 ID                  | 표시 이름              |
| ------------------------ | ---------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (웹) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (웹)  |
| `claude-sonnet-5`        | Claude 소네트 5 (편물) |
| `claude-3-opus-20240229` | Claude Opus 3 (웹)     |

다른 모델 ID `claude.ai` 로 전송되기 전에 400으로 거부됩니다.

> **은퇴한 모델:** `claude-sonnet-4-6` 더 이상 무료 claude.ai 선택기에서 제공되지 않으므로(2026-12-07 캡처에서 폐기되는 것으로 나열되었으며 2026-12-15에 제거됨) 레지스트리에 없습니다. 이제 `cw/claude-sonnet-4-6` 에 고정된 요청은 400을 반환합니다. 대신 나열된 모델을 사용하십시오( 기본값은 `claude-haiku-5-5` 입니다).

이 공급자에 대해서는 동적 모델 검색이 구현되지 않습니다. 위 목록은 런타임 카탈로그입니다.

> [!WARNING]
> **Claude Web은 유료 사용자가 아닌 무료 claude.ai 사용자가 Claude 에 접근할 수 있는 방법입니다.** 이를 사용하는 유료 계정은 서비스 약관 위반으로 영구 정지될 가능성이 매우 높습니다. 이러한 이유로 이 공급자의 모델 목록에는 무료 계정이 사용할 수 있는 모델과 Claude Code가 제공하지 않는 Opus 3만 포함되어 있습니다.** 유료 사용자는 대신 Claude Code 또는 Anthropic API 사용하는 것이 좋습니다.** , Opus 3이 필요한 경우는 제외됩니다.

### 자격 증명 및 조직 확인

전체 `claude.ai` 쿠키 헤더 또는 기본 세션 값을 제공하십시오. 순수 값은 `sessionKey` 로 정규화됩니다. 다른 쿠키는 제공되는 경우 보존됩니다. 실행기는 `cookie` 또는 `apiKey` 통해 쿠키를 승인하고 연결 데이터(`open-sse/executors/claude-web.ts:72`)에서 선택적 `deviceId` 및 `orgId` 값을 읽습니다.

`orgId` 없으면 실행기는 `GET https://claude.ai/api/organizations` 호출하고 인증된 Claude 웹 세션(`open-sse/executors/claude-web.ts:141`)에서 반환된 첫 번째 조직을 사용합니다. 유효한 조직이 반환되지 않으면 실패 처리되고 거부된 세션 인증을 401로 보고하며 Cloudflare 챌린지를 인증 실패와 구별합니다.

### 대화 작업

선택적 최상위 `claude_web` 객체는 엄격합니다. 알 수 없는 필드는 거부됩니다. 허용되는 필드는 `open-sse/executors/claude-web/session.ts:50` 에 정의되어 있습니다.

| 필드                  | 의미                                                       |
| --------------------- | ---------------------------------------------------------- |
| `operation`           | 기본적으로 `completion` ; 재시도를 위해 `retry` 사용하세요 |
| `conversation_id`     | 기존 대화에 대한 명시적 UUID                               |
| `parent_message_uuid` | 부모 보조 메시지에 대한 명시적 UUID                        |
| `timezone`            | 유효한 IANA 시간대 이름                                    |
| `locale`              | 구조적으로 유효한 로케일                                   |
| `tool_states`         | 선택적 계정 도구 상태 배열(128개 항목으로 제한됨)          |

준비된 요청은 두 개의 업스트림 엔드포인트(`open-sse/executors/claude-web.ts:203`) 중 하나를 사용합니다.

- 새로운 턴이나 후속 턴이 `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion` 에 게시됩니다.
- 재시도는 `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion` 에 게시됩니다.

새로운 턴에는 `create_conversation_params` 포함됩니다. 캐시되거나 명시적으로 링크된 후속 조치에는 `parent_message_uuid` 포함되고 `create_conversation_params` 생략됩니다. 재시도에는 대화와 상위 메시지 상태가 모두 필요하며 프롬프트(`open-sse/executors/claude-web/session.ts:254`)를 보내지 않습니다. 새로운 대화는 `/new` 에서 인증된 UI 엽니다. 캐시되었거나 명시적으로 링크된 후속 조치는 정확한 대화 페이지(`open-sse/executors/claude-web/session.ts:324`)를 엽니다.

대화 상태는 SHA-256 계정 범위와 정식 호출자 기록으로 입력되는 메모리 내 캐시입니다. 항목은 30분 후에 만료되고 캐시는 5,000개 항목(`open-sse/executors/claude-web/session.ts:12`)으로 제한됩니다. 상태는 엄격한 스트림 파서가 `message_stop` 관찰한 후에만 커밋됩니다. 프로세스가 다시 시작되면 삭제됩니다. 캐시 누락 시 이전 메시지를 자동으로 삭제하는 대신 다중 메시지 요청이 하나의 복구 프롬프트로 직렬화됩니다.

로케일 및 시간대는 이 우선순위를 사용합니다. 즉 `claude_web` 값, 연결 값, 런타임 값을 요청한 다음 로케일의 경우 `en-US`, 시간대의 경우 `UTC` (`open-sse/executors/claude-web/session.ts:218`)를 요청합니다.

### 도구 및 요청 페이로드

직접 요청은 호출자가 제공한 구조적으로 유효한 OpenAI 기능 도구만 변환합니다. 조작된 정적 기본 도구 목록(`open-sse/executors/claude-web/payload.ts:102`)이 없습니다.

대신 브라우저 요청은 인증된 UI 요청을 캡처하고 해당 계정 도구, 도구 상태 및 개인화된 스타일을 유지합니다. 준비된 대화, 모델, 추론, 프롬프트 및 메시지 UUID 필드는 여전히 캡처된 요청(`open-sse/executors/claude-web/browserTransport.ts:175`)을 재정의합니다. 브라우저 템플릿은 계정, 조직, 쿠키, 로케일 및 시간대 해시로 범위가 지정되며 30분(`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`) 후에 만료됩니다. 직접 요청에 호출자 도구가 없으면 범위가 지정된 템플릿을 재사용할 수 있습니다. 명시적인 호출자 도구가 우선 적용됩니다(`open-sse/executors/claude-web/browserTransport.ts:214`).

### 운송 선택

기본 경로는 `sendClaudeWebDirect()` 이며, 구성된 Chrome 146 프로필과 제공된 쿠키(`open-sse/services/claudeTlsClient.ts:23`)를 사용하여 `tlsFetchClaude()` 호출합니다. 솔버를 실행하거나 대체 쿠키를 제조하지 않습니다.

계정 범위 브라우저 어댑터를 기본 전송으로 만들려면 `WEB_COOKIE_USE_BROWSER` `1`, `true` 또는 `on` 로 설정합니다. 인식된 Cloudflare 403 챌린지가 직접 전송에서 브라우저 어댑터(`open-sse/executors/claude-web.ts:195`)로 대체되도록 하려면 `OMNIROUTE_BROWSER_POOL` 동일한 값 중 하나로 설정하십시오. 다른 HTTP 실패는 해당 대체를 트리거하지 않습니다.

브라우저 어댑터는 동일한 풀링된 Playwright 컨텍스트 내에 쿠키를 유지하고 위에 설명된 범위가 지정된 해시 키를 사용하며 해당 컨텍스트(`open-sse/executors/claude-web/browserTransport.ts:444`)에서 완성을 보냅니다. 브라우저에서 해결된 쿠키를 직접 TLS 클라이언트로 내보내지 않습니다. 브라우저 재시도에는 동일한 실제 Playwright 컨텍스트(`open-sse/executors/claude-web/browserTransport.ts:467`)에 바인딩된 만료되지 않은 UI 템플릿이 필요합니다. 브라우저 응답 읽기는 인증된 페이지에서 증분적으로 실행되고 요청 취소를 수용하며 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`)를 초과하는 즉시 업스트림 본문을 취소합니다.

실행기는 수정된 감사 예측을 공유 요청 로거에 반환합니다. 조직, 대화 및 메시지 UUIDs, 프롬프트 텍스트, 도구 정의, 쿠키 및 장치 식별자는 제외됩니다(`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). 전송 예외는 또한 발생한 메시지가 아닌 일반 연결 오류를 반환합니다.

### SSE 동작

`createClaudeWebResponse()` LF 또는 CRLF 프레이밍과 여러 줄의 `data:` 필드를 처리합니다. 텍스트 델타를 `content` 에 매핑하고, 델타를 `reasoning_content` 에 매핑하고, 알려진 메타데이터 이벤트를 `claude_web` 응답 확장에 매핑합니다. 각 메타데이터 이벤트는 자체 필드 허용 목록(`open-sse/executors/claude-web/stream.ts:37`)을 통해 예상됩니다. 대화, 상위 메시지, 보조 메시지 및 작업 메타데이터도 `X-OmniRoute-Claude-Web-*` 헤더(`open-sse/executors/claude-web/stream.ts:364`)로 반환됩니다.

잘못된 형식의 JSON, 업스트림 `error` 이벤트, 알 수 없는 이벤트 유형, 잘못된 순서, 콘텐츠 블록 불일치 또는 `message_stop` 이전의 EOF 에서 파서가 닫히지 않습니다. 스트리밍 출력은 하나의 마무리 청크와 하나의 `[DONE]` 방출합니다. 버퍼링된 출력은 동일한 파서를 사용합니다. 파서는 `message_stop` 즉시 터미널로 처리하고 후행 업스트림 데이터를 취소하고 다운스트림 취소를 업스트림 판독기(`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`)에 전파합니다. 종료되지 않은 SSE 라인과 누적된 이벤트는 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`)로 제한됩니다.

### 파일

| 파일                                                     | 목적                        |
| -------------------------------------------------------- | --------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | 정적 공급자 모델 레지스트리 |
| `open-sse/executors/claude-web.ts`                       | 실행자 오케스트레이션       |
| `open-sse/executors/claude-web/payload.ts`               | 페이로드 및 도구 변환       |
| `open-sse/executors/claude-web/session.ts`               | 상태 및 성적표 캐시 전환    |
| `open-sse/executors/claude-web/transport.ts`             | 직접 운송 어댑터            |
| `open-sse/executors/claude-web/browserTransport.ts`      | 계정 범위 브라우저 어댑터   |
| `open-sse/executors/claude-web/stream.ts`                | 엄격한 SSE 번역             |
| `open-sse/services/claudeTlsClient.ts`                   | 네이티브 TLS 전송           |
| `open-sse/services/browserPool.ts`                       | 풀링된 Playwright 컨텍스트  |

### 테스트

실제 자격 증명 없이 결정적 Claude 웹 제품군을 실행합니다.

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

`tests/unit/claude-web-auto-refresh.test.ts` 의 극작가 종속 사례는 명시적으로 건너뜁니다. 이 저장소는 현재 인증된 Claude 웹 라이브 테스트 스크립트를 정의하지 않으므로 건너뛴 사례는 런타임 증명이 아닙니다.

### 설정

1. `npm run dev` 또는 빌드된 설치로 OmniRoute 시작합니다.
2. 대시보드 → 공급자 → 공급자 추가를 엽니다.
3. 웹 쿠키 카테고리와 Claude Web을 선택하세요.
4. 인증된 `claude.ai` 요청에서 복사한 전체 쿠키 헤더를 붙여넣습니다.
