# Skills Framework (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **진실의 출처:** `src/lib/skills/` 와 `src/app/api/skills/`

OmniRoute 언어 모델(및 운영자)이 파일 시스템 읽기 및 HTTP 요청에서 샌드박스 코드 실행 및 엄선된 마켓플레이스 기술에 이르기까지 재사용 가능한 기능 — 구성할 수 있도록 하는 확장 가능한 기술 프레임워크를 제공합니다.

스킬은 버전이 지정된 스키마 정의 작업 단위입니다. OmniRoute 기술을 아웃바운드 요청에 도구 정의로 주입하고, 모델에서 돌아오는 도구 호출을 가로채고, 일치하는 핸들러를 실행하고, 서버 소유 도구 루프가 켜진 비스트리밍 요청의 경우 대화가 계속될 수 있도록 결과를 모델에 다시 공급할 수 있습니다( [스트리밍 및 서버 소유 도구 루프](#streaming-and-the-server-owned-tool-loop) 참조). 모델은 도구 인터페이스에서만 구현 — 볼 수 없습니다.

---

## 에이전트 스킬과 옴니 스킬 비교

OmniRoute 에는 서로 다르지만 상호보완적인 두 가지 스킬 시스템이 있습니다.

| 차원                    | **옴니 스킬** (이 문서)                                     | **에이전트 기술**                                                                     |
| :---------------------- | :---------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| 목적                    | LLM 도구 주입 + 샌드박스 실행                               | 외부 에이전트가 검색하고 사용할 수 있는 SKILL.md 카탈로그                             |
| 진실의 근원             | `src/lib/skills/` + 마켓플레이스                            | `src/lib/agentSkills/` + `skills/` 디렉토리                                           |
| 런타임 모드             | 아웃바운드 요청에 삽입되고 도구 호출 이벤트에서 실행됩니다. | 정적 마크다운 카탈로그 + REST/MCP/A2A 검색 엔드포인트                                 |
| 누가 그것을 사용합니까? | OmniRoute 자체(콤보 라우팅, 인바운드 LLM 호출)              | 외부 에이전트, MCP 클라이언트, A2A 오케스트레이터                                     |
| 세다                    | 변수(시장 중심)                                             | 45개의 카탈로그 항목(23 API + 21 CLI + 1 config)                                      |
| 체재                    | 도구 스키마 + 핸들러가 있는 `SkillDefinition`               | `SKILL.md` 머리말 + 마크다운 본문                                                     |
| 발견                    | `/api/skills/*` REST + `omniroute_skills_*` MCP             | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**옴니 스킬** 실행 엔진 — 는 LLM 도구를 호출할 때 OmniRoute 가 _할 수 있는_ 작업을 정의합니다.

**에이전트 기술** 에이전트 프롬프트에 직접 제공할 수 있는 구조화된 SKILL.md 파일과 함께 외부 에이전트에게 OmniRoute 의 REST API 및 CLI 사용 방법을 설명하는 문서 카탈로그 — 입니다.

에이전트 기술 카탈로그, 생성기, MCP 도구 및 A2A 기술에 대해서는 [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) 참조하십시오.

---

## 개념

### 스킬 소스

동일한 레지스트리에는 세 가지 기술 소스가 공존합니다.

1. **내장된 스킬** (`src/lib/skills/builtins.ts`) — OmniRoute 와 함께 제공됩니다. 일반적인 사례를 다룹니다.
   - `file_read`, `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/` 아래의 API 키별 샌드박스 작업 공간
   - `http_request` — `guard: "public-only"` 사용하여 `safeOutboundFetch` 통한 아웃바운드 HTTP
   - `web_search` — 캐싱 기능이 있는 플러그형 검색 공급자(`executeWebSearch`)
   - `eval_code` — Docker 샌드박스로 처리된 `node` 또는 `python` 실행
   - `execute_command` — Docker 샌드박스 쉘 명령
2. **SkillsMP** ( OmniRoute 마켓플레이스) `https://skillsmp.com/api/v1/skills/search` 에서 — 가져왔습니다. 설정에 `skillsmpApiKey` 필요합니다.
3. **SkillsSH** (`skills.sh` 커뮤니티 카탈로그) `https://skills.sh/api/search` 에서 — 가져왔습니다. 인증이 필요하지 않습니다. GitHub raw에서 가져온 SKILL.md 콘텐츠.

단일 "활성 공급자"는 대시보드 설치 카탈로그를 제어합니다(`src/lib/skills/providerSettings.ts`). 아래로 전환하세요** 설정 → 메모리 및 기술** . 기본값: `skillsmp`.

### 스킬 정체성

기술은 인메모리 레지스트리(`src/lib/skills/registry.ts`)에서 `name@version` 로 입력됩니다. 버전은 semver(`^\d+\.\d+\.\d+$`)여야 합니다. `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==` 및 완전 일치 제약 조건을 이해합니다.

### 스킬 모드

각 스킬에는 삽입 시기를 제어하는 런타임 모드가 있습니다.

| 방법   | 행동                                                                                                |
| ------ | --------------------------------------------------------------------------------------------------- |
| `on`   | 항상 도구 정의로 주입됩니다.                                                                        |
| `off`  | 주입되지도, 실행되지도 않음                                                                         |
| `auto` | 들어오는 요청에 대해 점수를 매겼습니다. 점수가 ≥ `AUTO_MIN_SCORE` 인 경우에만 주입됩니다(기본값 3). |

`auto` 는 마켓플레이스에 설치된 기술의 기본값입니다. `enabled=true` 와 `mode="off"` 함께 "등록되었지만 비활성"임을 의미합니다. — 레거시 열을 통해 `enabled` 전환하면 `mode` 도 충돌하므로 이전 코드 경로가 일관성을 유지합니다(`src/app/api/skills/[id]/route.ts`).

기술은 OmniRoute 비스트리밍으로 실행되는 요청에만 주입되므로 `"stream": true` 를 사용한 요청은 일반적으로 모드에 관계없이 아무것도 얻지 못합니다. [스트리밍 및 서버 소유 도구 루프를](#streaming-and-the-server-owned-tool-loop) 참조하세요.

### 상태(실행)

기술 실행은 다음 상태(`src/lib/skills/types.ts`)로 `skill_executions` 테이블에서 추적됩니다.

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### 레지스트리 캐시

`SkillRegistry` 60초 TTL 캐시(`registry.ts:14`)가 있는 싱글톤입니다. `loadFromDatabase()` 는 멱등성이 있으며 `pendingLoad` 통해 동시 호출을 중복 제거합니다. 모든 쓰기(`register`/`unregister`/`unregisterById`)는 캐시를 무효화합니다. `getSkillVersions(name)` 및 `resolveVersion(name, constraint)` 통해 버전을 찾아보세요.

### 공급자 인식 주입

`src/lib/skills/injection.ts` 의 `injectSkills()` 는 등록된 기술을 공급자별 도구 정의로 바꾸는 진입점입니다.

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

도구 이름은 `name@version` 로 인코딩되므로 모델이 다시 호출할 때 핸들러가 올바른 버전을 선택할 수 있습니다.

### AUTO 득점

`mode="auto"` 인 경우 각 후보 기술은 요청 컨텍스트( `injection.ts` 의 `scoreAutoSkill()` )에 대해 점수가 매겨집니다.

| 신호                                           | 전철기     |
| ---------------------------------------------- | ---------- |
| 스킬 이름은 상황에 따라 그대로 표시됩니다.     | +6         |
| 각 이름 토큰은 컨텍스트 토큰과 일치합니다.     | +2         |
| 각 태그 하위 문자열은 컨텍스트와 일치합니다.   | +3         |
| 각 설명 토큰은 컨텍스트와 일치합니다.          | +1         |
| 배경 이유가 이름 토큰과 일치합니다.            | 토큰당 + 2 |
| 배경 이유가 태그와 일치합니다.                 | 토큰당 + 2 |
| 태그의 제공자 힌트가 요청 제공자와 일치합니다. | +2 / −2    |

`score >= AUTO_MIN_SCORE = 3` 와 함께 최고의 `AUTO_MAX_SKILLS = 5` 기술이 주입됩니다. 동점은 `installCount` (desc)에 이어 알파벳 이름(`injection.ts:225-235`)으로 구분됩니다.

### 도구 통화 차단

`src/lib/skills/interception.ts` 의 `handleToolCallExecution()` 업스트림이 도구 호출 응답을 반환한 후 채팅 핸들러에 의해 호출됩니다.

1. `extractToolCalls()` 공급자별 모양(OpenAI `tool_calls` / 응답 `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)을 읽습니다.
2. 내장 도구 별칭(예: `omniroute_web_search` → `web_search`)이 먼저 확인됩니다. 내장 핸들러는 인라인으로 실행됩니다.
3. 다른 모든 것은 `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` 통해 라우팅됩니다.
4. 결과는 응답에 다시 연결됩니다. 채팅 완료의 `tool_results` 배열, 응답 API 의 `function_call_output` 항목 및 Anthropic 메시지의 일반 보조 텍스트 블록. Anthropic 사용자 메시지에서만 `tool_result` 블록을 허용하기 때문입니다. 예외는 `omniroute_web_search` 이며 이는 `server_tool_use` + `web_search_tool_result` 쌍이 됩니다.

실행 컨텍스트의 `customSkillExecutionEnabled` `false` 로 설정하면 내장된 차단(사용자 정의 핸들러를 명시적으로 비활성화하는 요청 경로에서 사용됨)만 허용할 수 있습니다.

### 스트리밍 및 서버 소유 도구 루프

기술과 내장 메모리 도구는 OmniRoute 비스트리밍으로 실행하는 요청(`open-sse/handlers/chatCore/memorySkillsInjection.ts`)에만 주입됩니다. OmniRoute 비스트리밍 경로에서만 도구 호출을 가로채고 스트리밍 클라이언트는 도구 자체를 실행하므로 `"stream": true` 사용한 요청은 삽입된 도구를 가져오지 않으며 선언하지 않은 도구는 절대 전달되지 않습니다. 예외는 스트리밍 응답 API 클라이언트 또는 Cursor 로 라우팅된 Claude 클라이언트로, 이는 `web_search` 도구 OmniRoute 자체 폴백으로 대체됩니다. OmniRoute 비스트리밍 요청을 실행하고 최종 응답을 SSE (`open-sse/handlers/chatCore.ts`)로 재생하므로 아래의 비스트리밍 규칙을 따릅니다. 기술이나 메모리가 필요한 스트리밍 에이전트는 대신 `omniroute_skills_*` 도구( [MCP 도구](#mcp-tools) 참조) 및 `omniroute_memory_*` 도구를 사용하여 MCP 통해 이를 호출할 수 있습니다.

비스트리밍 요청에서 모델이 주입된 기술을 호출한 후 발생하는 일은 기본적으로 꺼져 있는 `SERVER_OWNED_TOOL_LOOP_ENABLED` 기능 플래그( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) )에 따라 다릅니다.

- **플래그 꺼짐(기본값)** OmniRoute [도구 호출 차단](#tool-call-interception) 에 설명된 대로 스킬을 실행하고 응답에 결과를 추가하지만 모델을 다시 호출하지 않으므로 모델은 결과를 볼 수 없습니다. 채팅 완료 시 응답은 여전히 모델의 도구 호출(`finish_reason: "tool_calls"`)로 끝나고 출력은 `tool_results` 로 전달됩니다. 계속하려면 클라이언트가 결과를 다시 보내야 합니다.
- **플래그를 설정하세요.** 채팅 완료(`/v1/chat/completions`) 및 Anthropic 메시지(`/v1/messages`)의 경우 OmniRoute 기술 결과를 모델로 다시 보내고 모델의 다음 답변(`src/lib/skills/serverOwnedToolLoop.ts`)을 반환합니다. 120초 예산(`LOOP_BUDGET_MS`) 내에서 최대 3개의 후속 호출(`MAX_FOLLOW_UPS`)을 수행합니다. 모델이 클라이언트가 선언한 도구를 호출할 때, 도구 출력이 크기 제한에 도달할 때 또는 후속 조치 횟수나 시간 예산이 소진될 때 루프가 일찍 중지되고 응답은 지금까지 수집된 기술 결과를 전달합니다.

루프는 두 개의 APIs 에 대해서만 실행됩니다. 플래그에 표시된 내용(`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)에 관계없이 스트리밍 요청이나 응답 API (`/v1/responses`)에 대해서는 실행되지 않습니다. 스트리밍 요청에 대해 실행하는 것은 [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) 에서 추적됩니다.

---

## Docker 샌드박스

내장 기능이 아닌 코드 경로(`eval_code`, `execute_command`)는 `SandboxRunner`(`src/lib/skills/sandbox.ts`)를 통해 Docker 내부에서 실행됩니다. 모든 컨테이너는 다음 옵션으로 시작됩니다.

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true인 경우)
```

기본값(`SandboxRunner.DEFAULT_CONFIG`):

| 필드             | 기본값          | 참고                                                   |
| ---------------- | --------------- | ------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus`에 전달하기 전에 1000으로 나눔                 |
| `memoryLimit`    | 256 MB          | 하드 제한                                              |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill`을 통한 소프트 종료           |
| `networkEnabled` | `false`         | `--network none`이 됨                                  |
| `readOnly`       | `true`          | 루트 FS는 읽기 전용이며, `/tmp`와 `/workspace`는 tmpfs |

종료를 위해 `SandboxRunner.kill(id)`와 `killAll()`이 노출되며, 실행 중인 컨테이너는 `runningContainers: Map<string, ChildProcess>`에서 추적됩니다.

### 샌드박스 환경 변수

`src/lib/skills/builtins.ts`에서 `process.env`를 통해 구성됩니다.

| 환경 변수                         | 기본값           | 용도                                                                         |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` 및 `file_write`의 제한                                           |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` 응답 본문의 제한                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | 호출자에게 반환되는 stdout/stderr의 제한                                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | 샌드박스 명령의 기본 제한 시간이며 최대 60 s로 제한됨                        |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | 외부 통신의 마스터 게이트. 호출별 옵트인을 허용하려면 `1` 또는 `true`로 설정 |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (아래 참조)      | 쉼표로 구분된 Docker 이미지 허용 목록                                        |

기본 허용 이미지는 `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`입니다. `SKILLS_ALLOWED_SANDBOX_IMAGES`를 통해 추가된 이미지는 기본값과 병합되며, 알 수 없는 이미지는 `normalizeImage()`에서 거부됩니다.

> 참고: 별도의 `SKILLS_EXECUTION_TIMEOUT_MS` 환경 변수는 없습니다. 비샌드박스 핸들러 제한 시간은 `SkillExecutor`(`executor.ts:13`)에 30 s로 하드 코딩되어 있지만, 런타임에 `skillExecutor.setTimeout(ms)`를 통해 재정의할 수 있습니다.

### 작업 공간 격리

`file_read`와 `file_write`는 모든 경로를 `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`에 있는 API 키별 작업 공간을 기준으로 해석합니다. 경로 순회(`..`)와 금지된 세그먼트(`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`)는 디스크 I/O가 수행되기 전에 거부됩니다.

### HTTP 보안 강화

`http_request`(`builtins.ts:257`):

- 메서드 허용 목록: `GET, HEAD, POST, PUT, PATCH, DELETE`
- 차단되는 아웃바운드 헤더: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- 리디렉션 비활성화(`allowRedirect: false`)
- `guard: "public-only"`가 적용된 `safeOutboundFetch`를 통해 라우팅됨(사설/루프백 범위 차단)
- 응답은 `SKILLS_MAX_HTTP_RESPONSE_BYTES`에서 잘리며, 클라이언트에는 `truncated: true`가 표시됨

---

## 스토리지

스키마는 다음 두 마이그레이션에 있습니다.

- `src/lib/db/migrations/016_create_skills.sql` — 기본 `skills` 및 `skill_executions` 테이블과 `(api_key_id, name)` 및 `(skill_id, status, created_at)` 인덱스.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills`에 `mode`, `source_provider`, `tags`(JSON), `install_count`를 추가합니다.

`skill_executions.status`에는 데이터베이스 수준의 제약 조건이 적용됩니다: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

모든 엔드포인트는 `src/app/api/skills/` 아래에 있습니다. 관리 엔드포인트(`/api/skills`, `/api/skills/[id]`, `/api/skills/install`)에는 다음이 필요합니다.** 관리 인증** `requireManagementAuth()` 통해. marketplace/install 흐름은 더 가벼운 `isAuthenticated()` (세션 또는 API 키)를 사용합니다.

| 엔드포인트 | 방법 | 목적 |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | 등록된 스킬을 나열합니다. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, 페이지 매김 지원 |
| `/api/skills/[id]` | PUT | `enabled` 또는 `mode` 업데이트 |
| `/api/skills/[id]` | DELETE | ID로 등록 취소 |
| `/api/skills/install` | POST | 사용자 정의 스킬 설치(핸들러 코드 + 스키마) |
| `/api/skills/marketplace` | GET | SkillsMP 카탈로그 검색( `q` 비어 있으면 널리 사용되는 기본값 반환) |
| `/api/skills/marketplace/install` | POST | SkillsMP 기술 설치(활성 공급자 = `skillsmp` 필요) |
| `/api/skills/skillssh` | GET | skills.sh 카탈로그 검색(`?q=&limit=`, 최대 100) |
| `/api/skills/skillssh/install` | POST | skills.sh 기술 설치(활성 공급자 = `skillssh` 필요) |
| `/api/skills/executions` | GET | 페이지를 매긴 실행 기록(`?apiKeyId=`) |
| `/api/skills/executions` | POST | 등록된 스킬 임시 실행 |

`POST /api/skills/executions` 엔드포인트는 `settings.skillsEnabled === false` (`executor.ts:42-45`) 일 때 `{ error: "Skills execution is disabled..." }` 와 함께 HTTP `503` 반환합니다. 운영자는 마스터 스위치를** 설정 → AI** .

### 예: 사용자 정의 스킬 설치

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode` 문자열은** 핸들러 이름 조회** — 실행 가능한 코드가 아닙니다. 실행자는 이를 `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`)를 통해 매핑합니다. Marketplace 설치는 대신 이 필드에 `SKILL.md` 텍스트를 저장합니다. 모델이 이러한 도구를 호출하면 OmniRoute 해당 텍스트를 도구 결과로 최대 32,000자까지 반환하고 잘렸을 때 알림을 표시합니다. 임의의 사용자 제공 소스는 평가되지 않으며 마켓플레이스의 코드는 실행되지 않습니다.

---

## MCP 도구

4개의 MCP 도구가 스킬 인터페이스(`open-sse/mcp-server/tools/skillTools.ts`)를 래핑합니다. MCP 서버가 부팅될 때 자동으로 등록됩니다.

| 도구                          | 설명                                                       |
| ----------------------------- | ---------------------------------------------------------- |
| `omniroute_skills_list`       | 스킬 목록 조회, 선택적 필터: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | `skillId`로 스킬 활성화/비활성화                           |
| `omniroute_skills_execute`    | 입력 페이로드로 스킬 실행                                  |
| `omniroute_skills_executions` | 최근 실행 기록(기본값 50, 최대 100)                        |

전송 설정 및 범위 할당에 대해서는 [MCP-SERVER.md](./MCP-SERVER.md)를 참조하세요.

---

## 새로운 내장 스킬 추가

1. **핸들러 정의** `src/lib/skills/builtins.ts` 에서 . 서명: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **샌드박스 코드 경로?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` 에 전화하세요. 허용 목록에 대해 `normalizeImage()` 사용하십시오.
3. **파일 시스템 경로?** 항상 디스크를 터치하기 전에 `resolveWorkspacePath(input, context)` 통과하십시오.
4. **네트워크 통화?** `guard: "public-only"` 와 함께 `safeOutboundFetch` 사용하십시오. `sanitizeHeaders()` 통해 헤더를 삭제합니다.
5. **등록하다** `builtinSkills` 에 항목을 추가합니다.
6. **와이어 내장 도구 앨리어스** (선택 사항) 업스트림 모델이 다른 이름을 내보내는 경우 `BUILTIN_TOOL_ALIASES` (`interception.ts:23`).
7. **테스트** `src/lib/skills/__tests__/` (Vitest)에서.

---

## 사용자 정의(기본 제공이 아닌) 스킬 추가

1. 프로세스 시작 시 핸들러를 등록합니다.
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install`을 통해 스킬을 삽입합니다(`handlerCode` 필드는 등록된 핸들러 이름과 일치해야 합니다).
3. `PUT /api/skills/[id]`를 통해 `mode`를 `on` 또는 `auto`로 전환합니다.

---

## 운영 팁

- **마스터 스위치:** `settings.skillsEnabled = false`는 모든 실행을 차단하고 `/api/skills/executions`에서 HTTP `503`을 반환합니다. 레지스트리는 계속 로드됩니다.
- **외부 통신 차단:** 완전히 에어갭된 샌드박싱을 위해 `SKILLS_SANDBOX_NETWORK_ENABLED`를 설정하지 않은 상태(기본값)로 유지하세요. 호출별 `networkEnabled: true`도 여전히 마스터 게이트의 허용이 필요합니다.
- **특정 이미지 허용:** 허용 목록을 확장하려면 `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`를 설정하세요.
- **실행 감사:** `/dashboard/skills/executions`와 `omniroute_skills_executions`는 모두 `skill_executions`를 쿼리합니다. 성공한 실행에는 `durationMs`가 포함되고, 실패한 실행에는 `errorMessage`가 포함됩니다.
- **캐시 무효화:** 수동으로 DB를 편집한 후 `skillRegistry.invalidateCache()`를 호출하세요. 그렇지 않으면 60초 동안 기다리세요.
- **익명 워크스페이스:** `apiKeyId`가 비어 있으면 모든 호출이 동일한 `"anonymous"` 워크스페이스로 해시됩니다. 공유를 고려하는 코드는 항상 실제 키를 전달해야 합니다.

---

## 실행 수명 주기(v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`)는** 하나씩 일어나는 것** 모든 스킬 호출을 관리합니다. 시간 초과, 재시도 및 실행 상태를 디버깅하려면 수명 주기를 이해하는 것이 중요합니다.

### 5단계 수명주기

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### 기본 구성

| 환경      | 기본           | 다음을 통해 구성 가능          |
| --------- | -------------- | ------------------------------ |
| `timeout` | `30000` (30대) | `skillExecutor.setTimeout(ms)` |

> **중요한** : 실행자는 `setTimeout()` 호출하는 싱글톤 — 입니다. 모든 후속 호출에 전역적으로 영향을 미칩니다. 스킬별 시간 초과는 현재 지원되지 않습니다. 스킬별로 다른 시간 제한이 필요한 경우 별도의 프로세스를 제출하거나 실행기를 포크하세요.

### 상태 값

`src/lib/skills/types.ts` 에서 :

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **메모** : `TIMEOUT` 상태는 열거형에 정의되어 있지만** 실제로 DB 에 기록되지 않았습니다.** 현재 실행기 구현에 따르면 — 시간 초과는 `"Skill execution timed out"` 메시지와 함께 `ERROR` 로 표시됩니다. 상태 열거형은 나중에 사용하기 위해 예약되어 있습니다.

### 실행 검사

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### 재시도 동작

실행자는 재시도하지 않습니다. `execute()` 방법은 한 번만 시도합니다. `maxRetries` 는 여전히 기술 구성의 필드( `src/lib/skills/schemas.ts` 의 `SkillConfigSchema`, 기본값 `3`)이지만 실행 프로그램은 이를 읽지 않습니다.

현재로서는 기술 처리기 자체 내에서 재시도를 구현해야 합니다. 내장 기술은 실행자(예: `registerBuiltinSkills(executor)`)에 대해 등록됩니다. 등록한 핸들러는 자체 재시도 루프를 래핑할 수 있습니다.

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode 상세 설명

`SkillMode` 열거형(`src/lib/skills/types.ts`)은 스킬이 **언제, 어떻게** 호출되는지를 제어합니다.

```ts
enum SkillMode {
  AUTO = "auto", // LLM이 스킬 호출 시점을 결정
  MANUAL = "manual", // 사용자의 명시적 요청이 있을 때만 호출
  HYBRID = "hybrid", // AUTO 점수 계산 + 수동 재정의
}
```

> **참고**: 코드베이스에는 `SkillMode`(AUTO/MANUAL/HYBRID)가 정의되어 있지만, `Skill.mode` 필드는 다른 형태(`"on" | "off" | "auto"`)를 사용합니다. 두 항목은 관련되어 있지만 동일하지는 않습니다. `SkillMode`는 실행기 정책에 사용되고, `Skill.mode`는 스킬별 활성화 여부를 지정하는 데 사용됩니다.

### 각 모드를 사용해야 하는 경우

| 모드     | LLM 동작                                                                      | 사용 사례                            |
| -------- | ----------------------------------------------------------------------------- | ------------------------------------ |
| `AUTO`   | LLM이 필요하다고 판단할 때 스킬을 호출할 수 있음                              | 범용 스킬(파일 읽기, HTTP 요청)      |
| `MANUAL` | LLM은 스킬을 호출할 수 없으며, 명시적인 `executeSkill` API 호출로만 실행 가능 | 민감한 작업(데이터베이스 쓰기, 결제) |
| `HYBRID` | LLM이 스킬을 제안할 수 있으며, 사용자가 확인해야 함                           | 부작용이 있지만 위험하지는 않은 스킬 |

### AUTO 점수 계산

`AUTO` 모드가 활성화되면 `src/lib/skills/injection.ts`의 `scoreAutoSkill()`이 각 후보 스킬을 요청 컨텍스트와 비교하여 점수를 계산합니다. 이는 가산식 정수 점수 체계로, 스킬 이름 일치, 이름/태그/설명 토큰 중복, 백그라운드 이유 힌트, 제공자 힌트 보너스/페널티를 기준으로 합니다. `score >= AUTO_MIN_SCORE = 3`인 스킬 중 점수가 가장 높은 최대 `AUTO_MAX_SKILLS = 5`개의 스킬이 호출 가능한 도구로 주입되며, 동점인 경우 `installCount`, 그다음 이름 순으로 결정됩니다. 전체 점수표는 이 문서 앞부분의 [**도구 스키마 생성 → AUTO 점수 계산**](#auto-scoring)을 참조하세요. 부동 소수점 `0.6` 형식의 임계값이나 `registry.ts` 점수 계산은 없습니다.

---

## 내장 기술 카탈로그

OmniRoute 에는 선별된 내장 기술 세트(`src/lib/skills/builtins.ts`)가 함께 제공됩니다. 가장 일반적인 것:

### 기타 내장 카테고리

| 범주      | 기술                                            | 방법   |
| --------- | ----------------------------------------------- | ------ |
| 파일 I/O  | `file_read`, `file_write`                       | AUTO   |
| HTTP      | `http_request`                                  | AUTO   |
| 찾다      | `web_search`                                    | AUTO   |
| 코드 실행 | `eval_code` (샌드박스 처리된 JavaScript/Python) | HYBRID |
| 체계      | `execute_command` (샌드박스된 CLI 실행)         | MANUAL |

### 사용자 정의 스킬 추가

플러그인 시스템을 통해 사용자 정의 기술을 추가하는 방법은 [플러그인 SDK 및 기술 통합을](./PLUGIN_SDK.md) 참조하세요.

---

## 참고 자료

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP 도구 등록 및 전송 방식
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A 작업 수명 주기 및 스킬 디스패치
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — 사용자용 소개
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — 요청 파이프라인 및 컴포넌트 맵
- 소스: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- 테스트: `src/lib/skills/__tests__/integration.test.ts`
