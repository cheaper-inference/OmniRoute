# OmniRoute Auto-Combo Engine (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **사용자용**: 빠르게 시작하고 싶으신가요? 간단한 설명과 예제는 [Auto-Combo 사용자 가이드](../getting-started/AUTO-COMBO-GUIDE.md)를 참조하세요.

> 적응형 점수 계산과 무설정 자동 라우팅을 사용하는 자체 관리형 모델 체인

## 제로 구성 자동 라우팅(`auto/` 접두사)

콤보 생성이 필요하지 않습니다. 클라이언트에서 직접 `auto` 또는 `auto/` 변형을 사용하세요.

### 빠른 예

| 모델 ID             | 행동                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 적격 공급자 모델, LKGP 전략 및 균형 잡힌 가중치                                                                                    |
| `auto/coding`       | 코딩 작업을 위한 품질 우선 가중치                                                                                                  |
| `auto/fast`         | 대기 시간이 짧고 건강한 공급자를 선호합니다.                                                                                       |
| `auto/cheap`        | 비용 절감 가중치: 더 낮은 카탈로그 가격을 선호합니다. 엄격한 최저가 우선 정렬이 아닌 LKGP 접착성을 유지합니다.                     |
| `auto/subscription` | 계획에 포함된 할당량만, 실시간으로 확인됩니다. 빈 풀은 HTTP 503을 반환하며 요금이 청구되지 않습니다.                               |
| `auto/thrifty`      | → 키리스 → 무료 → 저렴한 → 프리미엄, 한 번에 한 단계씩 구독; 청구할 수 있다                                                        |
| `auto/offline`      | 할당량 가용성 및 공급자 상태를 선호합니다(`offline-friendly` 팩). 오프라인 추론이 아님 — 요청은 여전히 원격 공급자에게 전달됩니다. |
| `auto/smart`        | 탐색률 10%의 품질 우선 가중치                                                                                                      |
| `auto/lkgp`         | 기본 LKGP 와 동일한 가중치를 갖는 명시적 `auto`                                                                                    |
| `auto/chaos`        | 공급자당 하나의 모델(기본적으로 최대 5개)이 포함된 병렬 패널, 하나의 답변 반환                                                     |

가중치 변형은 LKGP 고정성을 유지하므로 `fast` 및 `cheap` 모든 요청에 대해 최저 대기 시간이나 가격을 보장하기보다는 선호도를 표현합니다. `auto/chaos` 여러 업스트림 호출을 수행합니다. `auto/thrifty` 유료 용량을 사용할 수 있습니다. 계획 할당량으로 돌아가는 것은 재설정 시간뿐만 아니라 갱신된 자격 및 연결 휴지 시간에 따라 달라집니다. [구독 우선 라우팅을](./SUBSCRIPTION_LADDER.md) 참조하세요.

### 카테고리 × 계층 구성(`auto/<category>:<tier>`)

OpenRouter 스타일 접미사는 별도입니다.** 어떤 종류의 경로** (카테고리) 에서** 그것을 최적화하는 방법** (tier)이므로 자유롭게 구성할 수 있습니다(#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`).

- **카테고리** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` 비전 지원 모델을 유지합니다. `reasoning` reasoning/thinking 모델을 유지합니다. `coding` 및 `chat` 기능 필터를 추가하지 않습니다. 비채팅 카테고리는 등급을 재정의하기 전에 품질 우선 가중치를 선택합니다.
- **계층** (점수 가중치 선택/풀 필터): `fast` (빠른 배송) · `cheap` (별칭 `floor`, 비용 절감) · `reliable` (회로 차단기 상태 + 대기 시간 안정성) · `free` / `pro` ( `classifyTier` — 프리 티어 대 프리미엄을 통해 모델 티어별로 풀 필터링). `subscription` 및 `thrifty` 연결 기반 [구독 래더를](./SUBSCRIPTION_LADDER.md) 적용합니다.

| 예                     | 다음으로 해결됨                                     |
| ---------------------- | --------------------------------------------------- |
| `auto/coding:fast`     | 적격 풀, 지연 시간이 짧은 가중치                    |
| `auto/coding:cheap`    | 적격 풀, 비용 절감 가중치(별칭 `auto/coding:floor`) |
| `auto/reasoning:pro`   | reasoning/thinking 모델만 해당, 프리미엄 등급       |
| `auto/vision`          | 품질 우선 가중치를 갖춘 비전 지원 모델              |
| `auto/multimodal:free` | 다중 모드 지원 모델, 무료 등급만 해당               |

유효한 `auto/<category>[:<tier>]` 요청 시 해결됩니다. 선별된 하위 집합은 `/v1/models` 및 대시보드( `open-sse/services/autoCombo/builtinCatalog.ts` 의 `AUTO_SUFFIX_VARIANTS` )에 광고됩니다. Category/tier 필터링은** 기본적으로 페일클로즈됨** : 적합한 모델이 일치하지 않으면 [HTTP 503으로 경로가 거부](#when-an-auto-route-is-refused-http-503) 됩니다. 필터는 `open-sse/services/autoCombo/virtualFactory.ts` 의 `narrowPoolByCategoryTier` 입니다.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` 필터가 아무것도 일치하지 않을 때 레거시 category/tier 폴백을 전체 풀로 복원합니다. 이는 요청된 계층 또는 기능 제약 조건을 삭제할 수 있습니다. 모델 제품군 필터는 해당 폴백을 사용하지 않으며 구독 전용 라우팅에는 여전히 검증된 계획 포함 용량이 필요하며 운영자 설정 또는 API 키의 계정 제외에 의해 닫힌 경로는 닫힌 상태로 유지됩니다.

> **실시간 모델 인텔리전스:** 자동 라우팅 적합성은 실시간으로 알려줍니다.** 아레나 ELO** 순위 +** models.dev** `ARENA_ELO_SYNC_ENABLED` 플래그가 켜져 있으면 데이터 계층화(그렇지 않으면 정적 피트니스 맵으로 대체).

**사용 방법:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**무슨 일이 일어나는지:**

1. OmniRoute `src/sse/handlers/chat.ts` 에서 `auto/` 접두사를 감지합니다.
2. 모두 쿼리** 활성 공급자 연결** 데이터베이스에서
3. 자격 증명, 모델 가시성 및 자격 필터를 적용합니다.
4. 사용 가능한 모델에서 논리적 provider/model 후보를 구축하고 파견을 위한 적격 계정 허용 목록을 유지합니다.
5. 빌드** 가상 콤보** 메모리 내 ( DB 에 저장되지 않음)
6. 선택한 변형의 가중치 프로필 + LKGP 전략을 사용하여 경로

**주요 속성:**

- ✅** 상시 접속:** 토글 없음, 콤보 생성 없음, 구성 필요 없음
- ✅** 동적:** 현재 연결된 공급자를 자동으로 반영합니다.
- ✅** 세션 고정성:** LKGP 마지막으로 성공한 공급자가 우선순위를 갖도록 보장합니다.
- ✅** 다중 계정 인식:** 논리적인 provider/model 후보자는 적격 계정 허용 목록을 유지합니다.
- ✅** 저장된 콤보가 필요하지 않습니다.** 가상 구성은 메모리에 유지됩니다. 일반 라우팅 메트릭과 런타임 상태는 계속 유지될 수 있습니다.

### `auto` 경로가 거부된 경우(HTTP 503)

일부 `auto` 경로는 다음과 같습니다.** 닫은** : 아무도 서비스를 제공할 수 없으면 OmniRoute 활성 카탈로그의 나머지 부분에서 경로를 채우는 대신 HTTP 503으로 응답합니다. 요청이 공급자에게 전달되지 않으며 전역 대체 모델도 이에 대해 응답하지 않습니다. 다음과 같은 경우 빈 경로가 닫힙니다.

- 모델 계열(`auto/glm`), 기능(`auto/vision`) 또는 `free`/`pro` 계층(`auto/coding:free`)을 기준으로 필터링하거나 `auto/subscription` 입니다.
- 운영자 설정에 따라 서비스를 제공할 수 있는 사람이 결정됩니다. `freeAccessPolicy: "strict"` 항상 수행하고 모델 가시성 목록인 `hidePaidModels` 와 `excludeTosAvoid` 연결된 계정의 모델을 건너뛸 때 수행합니다. 일시 중지되었거나 `auto` 제외된 계정이라도 마찬가지입니다.
- API 키는 해당 채널의 계정을 제외합니다(다음 섹션 참조).

다른 빈 경로는 여전히 활성 연결로 확장됩니다.

할당량 읽기가 누락되어 닫힌 경로가 비어 있는 경우 요청은 먼저 할당량을 요청하고 필요한 경우 계정의 만료된 로그인을 갱신합니다. 최대 2.5초 동안 기다린 후 경로를 다시 확인한 후 거부합니다.

자체 필터 없이 설정이나 키에 의해서만 닫힌 경로는 잠긴 모델이 다시 돌아올 때까지 기다립니다(기본적으로 최대 90초). 그러나 [콤보가 기다리는 잠금 동안만 기다립니다](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). OmniRoute (예:OpenAI 또는 Mistral)에서 모델별 제한이 없는 공급자의 429가 남긴 잠금은 그중 하나가 아닙니다. 이러한 잠금 및 일시 중지된 계정의 경우 거부는 즉시 이루어지며 남은 시간이 그대로 유지됩니다.

메시지에는 계정 이름을 지정하지 않고 이유를 제공합니다. 그 이유는 키가 사용할 수 있는 계정에만 나타납니다.

| 이유                                                  | 무엇이 도움이 됩니까?                                                                         |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 남은 할당량은 아직 알 수 없습니다.                    | 잠시 후 다시 시도해 보세요. 계속되면 계정에 다시 로그인하세요.                                |
| 일치하는 계정이 일시중지되었습니다.                   | 일시중지가 끝나면 다시 시도하세요.                                                            |
| 일치하는 계정에 남은 할당량이 없습니다.               | 재설정 후 다시 시도해 보세요.                                                                 |
| 연결된 계정은 ToS "avoid"로 표시된 공급자에 속합니다. | 콤보 페이지에서 " ToS 로 표시된 공급자 포함: 자동 사용 방지"를 켜거나 모델을 직접 요청하세요. |
| 현재 라우팅 설정 또는 키는 아무도 남기지 않습니다.    | 변경하거나 다른 계정을 연결하세요                                                             |
| 연결된 제공업체가 일치하지 않습니다.                  | 하나를 연결하거나 다른 경로를 사용하세요                                                      |

대기가 알려지면 응답은 `Retry-After` 전달합니다. `x-should-retry: false` 대기 시간을 알 수 없거나 60초보다 길기 때문에 클라이언트에게 요청을 반복하지 말라고 지시합니다. 대기한 스트리밍 요청에는 이미 연결이 열려 있을 수 있습니다. 이러한 헤더 없이 오류 이벤트와 동일한 이유를 수신합니다.

`auto` 경로의 모델 별칭은 동일한 거부, 동일한 할당량 대기 및 동일한 제외 계정을 얻습니다. 경로 자체가 잠긴 모델을 기다리는 경우 즉시 거부될 수 있습니다.

저장된 콤보의 단계는 거부되지 않습니다. 해당 경로가 비어 있으면 다음 단계가 응답하고 단계가 없으면 전역 폴백 모델이 계속 응답할 수 있습니다. 일반 `auto` 단계는 먼저 할당량을 기다립니다. `auto/…` 단계는 그렇지 않습니다. 저장된 콤보 단계, `auto` 로 설정된 전역 폴백 모델 또는 자동 라우팅이 꺼진 동안 사용된 별칭에 대해서는 키의 제외된 계정을 읽을 수 없습니다.

### 키별 후보 제어(#7819, 레벨 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = `auto/` 뒤의 접미사 또는 기본 채널의 리터럴 `auto` )는** 읽기 전용** 기존 복원력 읽기를 재사용하여 실시간 연결 가능성으로 장식된 `auto/*` 채널의 현재 후보 풀을 나열하는 엔드포인트(원시 차단기 `state` 아님):

- 공급자 회로 차단기 — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- 해결된 `provider_connections` 행의 연결 쿨다운 — `rateLimitedUntil` / `testStatus` (경로가 이미 계정을 사용하는 동안 `unavailable` 상태는 일시 중지보다 약 1분 정도 지속될 수 있습니다)
- 모델 잠금 장치 — `isModelLocked(provider, connectionId, model)`

각 후보는 또한 이 API 키의 `excluded` 플래그를 전달합니다. 제외는 API 키별로 저장됩니다(`auto_candidate_overrides` 테이블, 마이그레이션 `128`) — OmniRoute 는 `users` 테이블이 없는 단일 테넌트이므로 `apiKeyId` 는 가장 가까운 실제 호출자별 ID — 이며 순수 단위 테스트를 거친 `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`)를 통해 `open-sse/services/autoCombo/virtualFactory.ts` 의 후보 풀 초크포인트에서 시행됩니다. 필터는** 페일오픈** : 설정되지 않은 apiKeyId/channel 또는 DB 조회 실패는 둘 다 풀을 필터링하지 않은 상태로 두므로 재정의가 구성되지 않은 운영자는 이 기능 이전과 동일한 라우팅 바이트를 봅니다. 키가 채널의 계정을 제외하면 빈 풀은 비어 있게 유지됩니다. 즉, 제외된 계정에 도달하는 대신 요청이 [거부](#when-an-auto-route-is-refused-http-503) 됩니다.

**후속 문제로 연기됨:** 후보별 가중치 + 명시적 순서 지정(레벨 3 — 기존 weighted/priority 전략 경로에 적용) 및 `auto/*` 채널당 특정 `combo.ts` 전략 고정(레벨 4). 재정의가 API 키별로 유지되어야 하는지 또는 단일 테넌트 모델을 고려하여 전역화되어야 하는지에 대한 공개 질문은 #7819 계획을 참조하세요.

**비하인드 스토리:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**구현 파일:**

| 파일                                                      | 목적                                          |
| --------------------------------------------------------- | --------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | 접두사 파서(`parseAutoPrefix`)                |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 가상 `AutoComboConfig` 객체를 생성합니다.     |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 공급자 레지스트리를 조롱하기 위한 테스트 후크 |
| `src/sse/handlers/chat.ts`                                | 통합: 자동 접두사 단락                        |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` 시스템 항목           |

## 저장된 자동 콤보에 대한 계정 환경설정

Intelligent Auto 편집기는 옵션을 제공합니다.** 계정 환경설정** 부분. 각 연결은 기본 설정, 일반(기본값), 예약 또는 제외됨일 수 있습니다. 여러 연결이 계층을 공유할 수 있습니다. 첫 번째 적격 계층 내에서 자동 선택하여 해당 계층에서 scoring/router 동작을 유지합니다. 실패한 시도는 나머지 구체적인 계정으로 전달되며, 예비보다 정상보다 선호됩니다. 제외된 연결은 이 콤보에서 사용되지 않습니다.

설정은 ID 연결로 입력된 `config.accountPreferences` 로 저장됩니다.

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

생략되거나 빈 지도는 기존 경로를 유지합니다. 기본 설정에서는 비활성화된 연결을 활성화하거나, API 키 액세스 권한을 부여하거나, 할당량이 차단된 후보를 복원하거나, 예산 확인을 우회하지 않습니다. 각 시도는 구체적인 연결로 제한되므로 계정 대체는 콤보 라우터 뒤의 계층으로 이동할 수 없습니다. 기존 세션 선호도는 적격 계정을 유지할 수 있습니다. 기본 턴에 바인딩된 계정을 제외하면 자동으로 계정을 변경하는 대신 해당 턴이 중지됩니다.

구성된 기본 설정은 계정 인식 자동 경로를 사용합니다. 바인딩되지 않은 컨텍스트 캐시, 스마트 파이프라인, 카오스 및 섀도우 바로가기는 전달되지 않습니다. 이러한 요청에 대해서는 투기적 헤징이 비활성화되어 있으므로 예비 계정은 우선 계정과 경쟁할 수 없습니다. 다른 콤보 전략은 이 설정을 해석하지 않습니다. 자동에서 콤보를 변경하면 나중에 다시 전환할 때 저장된 기본 설정이 유지됩니다.

## 실제 모델 ID와 일치하는 콤보 이름

`name` 가 기본 모델 ID와 동일한 콤보(예: `gpt-5.5` 라는 콤보)는** 의도적이며 지원되는 패턴** , 버그가 아닙니다. 이는 [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) 에 문서화된 모델 ID별 공급자 대체 메커니즘입니다. 베어 모델 ID 확인( `src/sse/services/model.ts` 의 `getComboForModel()` ) 전에 콤보 확인이 확인되기 때문에 베어 ID `gpt-5.5` 에 대한 요청은 단일 제공자 — 로 바로 전달되는 대신 콤보의 대상(예: `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`)을 통해 라우팅됩니다. 이는 [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) 용으로 구축된 재작성 전 콤보 우선 순위를 재사용하고 `tests/unit/responses-combo-resolution-3227.test.ts` 및 `tests/unit/combo-name-codex-responses-rewrite.test.ts` 에 의해 회귀 테스트됩니다.

실제 모델 ID를 숨기는 이름으로 콤보를 만들거나 이름을 바꾸는 것은** 결코 거절하지 않았다** — 그렇게 하면 문서화된 작업 흐름이 중단될 수 있습니다. 대신(#8530), `POST /api/combos` 및 `PUT /api/combos/[id]` (새) 이름이 실제 모델 ID와 충돌할 때 응답에 비차단 `warning` 필드를 첨부합니다.

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

부팅 시 `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`)는 모델 ID를 섀도잉하는 모든 기존 콤보를 나열하는 한 줄 `[STARTUP]` 경고도 기록하므로 (고의적으로 #6940 아닌) 우연히 이 경고를 누른 운영자는 신호를 받습니다. 탐지 도우미는 `src/lib/combos/modelNameCollision.ts` 에 있습니다.

## 클라이언트에서 사용자 정의 콤보 호출

지속형 콤보( → 콤보 설정)는 클라이언트가 콤보를 보낼 때만 사용됩니다.** 정확한 이름** `model` 필드 — 에는 콤보 이름의 퍼지 또는 부분 일치가 없으며 `auto/` 접두사가 포함되지 않습니다. 해결 순서(`getComboForModel()` in `src/sse/services/model.ts`):

1. 정확한 콤보 이름 일치(`model: "my-combo"`),
2. `combo/<name>` 접두사(`model: "combo/my-combo"`),
3. 모델 → 콤보 글로브 매핑(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

두 가지 일반적인 함정:

- **`auto` 콤보를 사용하지 않습니다.** `auto`/`auto/*` 자체적으로 구성이 없는 후보 풀을 구축하고 콤보 이름이 문자 그대로 `auto` 인 경우에만 지속형 콤보를 참조합니다(권장하지 않음). 콤보를 통해 라우팅하려면 `auto` 아닌 정확한 이름 — 보내십시오.
- **`openrouter/auto` 는 실제 유료 OpenRouter 제품입니다** ("Auto Best Available"), OmniRoute 별칭이 아닙니다. 이는 OpenRouter 레지스트리(`open-sse/config/providers/registry/openrouter/index.ts`)의 단일 정적 모델 항목이며 별도로 비용이 청구됩니다. 설정 → 라우팅 → 유료 모델 숨기기를 사용하여 `auto` 풀에서 제외하세요.

이 문서의 원래 혼동에 대해서는 [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) 및 [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) 참조하십시오.

<a id="how-it-works-persisted-auto-combos"></a>

## 작동 방식(지속적인 자동 콤보)

자동 콤보 엔진은 다음을 사용하여 provider/model 후보의 점수를 동적으로 매깁니다.** 16개의 선언된 요소** ( `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS` 에 정의됨) 기본 가중치 합계는 `1.0` 입니다. 사용자 정의 가중치는 `normalizeScoringWeights()` 에 의해 재정규화됩니다. 세 가지 요소 `cacheAffinity`, `resetWindowAffinity` 및 `reliability` 는 기본적으로 가중치가 0입니다. 모드 팩은 `reliability` `0.03` 의 가중치를 부여하거나 `reliability-first` 에 `0.04` 합니다. `quality` 기본적으로 `quality-first` 에서 `0.03` 운반하고 다른 팩에서는 `0.02` 운반합니다. `cacheAffinity` 또한 가중치 점수를 벗어나 프롬프트 캐시 중복 제거를 수행합니다.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> 소스: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) ( `npm run docs:render-diagrams` 통해 재생성). 파일 이름은 역사적입니다. 소스 및 렌더링된 다이어그램은 `DEFAULT_WEIGHTS` 에 선언된 16개 요소를 모두 보여줍니다.

| 요인                  | 기본 가중치 | 설명                                                                                                                                                                                        |
| :-------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429      | 남은 할당량/비율 제한 헤드룸 [0..1]                                                                                                                                                         |
| `health`              | 0.1605      | 회로 차단기의 상태 점수(CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                             |
| `costInv`             | 0.1429      | 역** 블렌딩 식** 비용 (60% 입력 + 40% 출력 토큰 가격, 정규화) — 더 저렴 = 더 높은 점수                                                                                                      |
| `latencyInv`          | 0.1143      | 풀 — 더 빠른 = 더 높은 점수로 정규화된 역 p95 대기 시간                                                                                                                                     |
| `taskFit`             | 0.0762      | 업무형 피트니스(코딩, 리뷰, 기획, 분석, 디버깅, 문서)                                                                                                                                       |
| `stability`           | 0.0476      | 대기 시간 표준 편차로부터의 분산 기반 안정성 — 응답 시간 변동이 심한 후보자의 점수가 더 낮습니다.                                                                                           |
| `tierPriority`        | 0.0476      | 계정 계층 우선순위 — Ultra = 1.0, Pro = 0.67, 표준 = 0.33, 무료 = 0.0                                                                                                                       |
| `tierAffinity`        | 0.0476      | 후보 계층과 매니페스트 권장 계층 간의 유사성                                                                                                                                                |
| `specificityMatch`    | 0.0476      | 요청 특이성(매니페스트 힌트)과 모델 계층 간의 일치                                                                                                                                          |
| `contextAffinity`     | 0.0476      | 요청의 컨텍스트 창 요구 사항과 모델의 컨텍스트 창 간의 유사성                                                                                                                               |
| `sessionAvailability` | 0.0476      | 이 세션에 대한 후보 연결의 OAuth 세션 가용성(`getOAuthSessionAvailability()`, 비 OAuth 연결 점수 1.0)                                                                                       |
| `connectionDensity`   | 0.0476      | 동일한 공급자의 연결 전체에 부하 분산(집중 방지)                                                                                                                                            |
| `cacheAffinity`       | 0.00        | 이 요청의 프롬프트 캐시 접두사(`open-sse/services/combo/promptCacheAffinity.ts`)를 이미 보유하고 있을 가능성이 가장 높은 연결에 대한 랑데부 해시 친화력입니다. 기본적으로 비활성화됨(#8008) |
| `resetWindowAffinity` | 0.00        | 할당량 재설정 창이 유리한 연결에 대한 편향(기본적으로 비활성화됨)                                                                                                                           |
| `quality`             | 0.03        | 라우팅 이벤트 품질 추적기의 피드백 기반 출력 품질 신호. 관찰이 없는 후보자는 중립 0.5를 받습니다.                                                                                           |
| `reliability`         | 0.00        | 10개 샘플 바닥 뒤의 24시간 사용 내역에서 관찰된 성공 점유율 `1 - failureRate`(그렇지 않은 경우 실시간 측정항목) 관측값이 없는 후보는 1.0으로 읽혀집니다. 기본적으로 비활성화됨              |

메모리 내 `quality` 추적기(`open-sse/services/routing/quality.ts`)는 콜드 재시작 후 비어 있으므로 첫 번째 관측값이 나올 때까지 모든 후보는 중립 `0.5` 점수를 얻습니다.

> **읽을 수 없는 할당량(#15347).** 공급자가 할당량 가져오기 프로그램을 가지고 있지만 읽을 수 있는 내용을 반환하지 않는 경우(가져오기 실패, 자격 증명 누락, 메시지 전용 사용 또는 구문 분석 가능한 `windows` 및 `percentUsed: null` 포함하여 유한한 `percentUsed` 가 없는 잘못된 형식의 스냅샷), 후보는 `quota` 축에서 `0` 점수를 매기고 최종 점수에 연결 상태 페널티와 동일한 소프트 페널티 패턴인 `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`)를 곱합니다. 실패한 사용량 읽기는 공급자가 아닌 원격 측정에 대한 증거이므로 확인된 100%-used 를 포함하여 실제 읽기보다 엄격하게 순위가 낮지만 하드 차단되거나 제거되지는 않습니다. 한도가 없는 제공자는 `unlimited: true` 보고하고 점수를 전체 할당량으로 보고합니다. 등록된 할당량 가져오기 프로그램이 없는 공급자는 원격 측정 소스가 전혀 없으며 기본값인 `100` 유지합니다.

**합집합:** `DEFAULT_WEIGHTS` 에 선언된 `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` ; 사용자가 구성한 가중치는 점수 매기기 전에 `normalizeScoringWeights()` 에 의해 분포로 다시 정규화됩니다.

## 모드 팩

`open-sse/services/autoCombo/modePacks.ts` 에 미리 정의된 6개의 가중치 프로필. 각 팩은 하나의 목표를 향해 선택을 편향하기 위해 기본 가중치를 완전히 대체합니다. 모든 팩은 이미 `1.0` (소수점 4자리로 인쇄된 `0.9999` )의 합계를 가지므로 `normalizeScoringWeights()` 팩이 활성화될 때 수정할 의미가 없습니다. — 아래 값은 반올림하여 득점자가 적용하는 값입니다.

| 요인                  | 배송이 빠른 | 비용 절감  | 품질 우선  | 오프라인 친화적 | 신뢰성 우선 | 카오스 모드 |
| :-------------------- | :---------- | :--------- | :--------- | :-------------- | :---------- | :---------- |
| `quota`               | 0.1133      | 0.1133     | 0.0752     | **0.3324**      | 0.1133      | 0.0376      |
| `health`              | 0.2667      | 0.1810     | 0.1714     | 0.2667          | **0.3524**  | **0.4000**  |
| `costInv`             | 0.0276      | **0.3324** | 0.0276     | 0.0752          | 0.0181      | 0.0140      |
| `latencyInv`          | **0.3048**  | 0.0476     | 0.0476     | 0.0476          | 0.0476      | 0.0186      |
| `taskFit`             | 0.0952      | 0.0952     | **0.3524** | 0.0000          | 0.0952      | 0.1905      |
| `stability`           | 0.0000      | 0.0476     | 0.1429     | 0.0952          | 0.1905      | 0.1714      |
| `tierPriority`        | 0.0376      | 0.0376     | 0.0276     | 0.0376          | 0.0276      | 0.0040      |
| `tierAffinity`        | 0.0000      | 0.0000     | 0.0000     | 0.0000          | 0.0000      | 0.0000      |
| `specificityMatch`    | 0.0000      | 0.0000     | 0.0000     | 0.0000          | 0.0000      | 0.0000      |
| `contextAffinity`     | 0.0095      | 0.0000     | 0.0000     | 0.0000          | 0.0000      | 0.0186      |
| `sessionAvailability` | 0.0476      | 0.0476     | 0.0476     | 0.0476          | 0.0476      | 0.0476      |
| `resetWindowAffinity` | 0.0000      | 0.0000     | 0.0000     | 0.0000          | 0.0000      | 0.0000      |
| `connectionDensity`   | 0.0476      | 0.0476     | 0.0476     | 0.0476          | 0.0476      | 0.0476      |
| `quality`             | 0.02        | 0.02       | **0.03**   | 0.02            | 0.02        | 0.02        |
| `reliability`         | 0.03        | 0.03       | 0.03       | 0.03            | **0.04**    | 0.03        |

참고:

- **팩에는 `quality` 및 `reliability` 포함됩니다.** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) 가중치 맵 전체를 대체합니다 ( 병합이 아닌 `weights = pack`). `DEFAULT_WEIGHTS` `quality 0.03 / reliability 0` 운반합니다. `balanced`/`default` 를 선택하면 해당 기본값이 유지되고, 팩을 선택하면 위의 팩 값이 사용됩니다. 콜드 풀(아직 관찰이 없으므로 `quality 0.5` 및 `reliability 1`)에서 이 두 요소는 일반 팩(`0.03 + 0.01`) 아래에 `+0.04` 추가하고, `quality-first` 아래에 `+0.045`, `reliability-first` 아래에 `+0.05` 추가합니다.
- `tierAffinity`, `specificityMatch` 및 `resetWindowAffinity` 모든 팩에서 명시적으로 `0` 입니다.
- 각 팩의 강조점을 한눈에 살펴보세요:
  - **배송이 빠른** → latencyInv 0.3048 + health 0.2667(낮은 대기 시간, 건강한 연결)
  - **비용 절감** → costInv 0.3324 (가장 저렴한 토큰이 승리)
  - **품질 우선** → taskFit 0.3524 + 안정성 0.1429 + 품질 0.03, 모든 팩 중 최고(작업에 가장 적합한 모델, 일관성)
  - **오프라인 친화적** → 할당량 0.3324 + 상태 0.2667 ( speed/cost 에 관계없이 최대 헤드룸)
  - **신뢰성 우선** → health 0.3524 + 안정성 0.1905 + 신뢰성 0.04, 모든 팩 중 가장 높음(놀라움이 가장 적음)
  - **카오스 모드** → health 0.4000 + taskFit 0.1905 ( `auto/chaos` 패널 멤버에 할당하는 가중치 팩. 병렬 팬아웃은 이러한 가중치를 읽지 않으며 이는 오류 주입 프로필이 아닙니다. [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) 참조)

### 요청별 제어(헤더) — #6023 / #6024 / #6025 / #3470

`auto` 콤보를 조종할 수 있습니다** 요청에 따라** 콤보의 저장된 구성을 변경하지 않고 세 개의 헤더를 통해. 이는 `auto` 전략과 해당 전략을 전달하는 요청에만 적용됩니다. 콤보에 저장된 `modePack`/`budgetCap`/`budgetFallback` 헤더가 없을 때 사용됩니다.

| 헤더                          | 수락                                                                                                                                                                                   | 효과                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | 미리 설정된 별칭(`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) 또는 원시 팩 이름(`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | 이 요청에 대한 점수 가중치를 재정의합니다. `balanced`/`default` 기본 가중치를 강제 적용합니다(팩 없음). 알 수 없는 값은 무시됩니다(구성 유지).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `X-OmniRoute-Budget`          | 양수(요청당 최대 USD )                                                                                                                                                                 | 하드 비용 상한선: 예상 비용이 이를 초과하는 후보자는 선택 전에 필터링됩니다. 언제 무슨 일이 일어나는가** 모든** 이를 초과하는 후보는 아래 `X-OmniRoute-Budget-Fallback` 에 의해 제어됩니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (기본값, 별칭: `cheapest-viable`, `soft`) 또는 `strict` (별칭: `block`, `hard`)                                                                                             | `cheapest`: 여전히 한도를 초과하더라도 전 세계적으로 가장 저렴한 후보로 대체됩니다(레거시 동작). `strict`: — 선택을 거부합니다. 요청은 자동으로 초과 지출하는 대신 `HTTP 402` 사용하여 빠르게 실패합니다. 알 수 없는 값은 무시됩니다.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `X-OmniRoute-Effort`          | `auto` (다른 값은 예약되어 있음)                                                                                                                                                       | OpenAI Chat Completions 대상에서 게이트웨이는 마지막 사용자 메시지, 컨텍스트 길이 및 현재 차례 이전의 도구 결과에서 `auto` 를 `low`, `medium` 또는 `high` 로 확인합니다. 도구 루프에서 노력을 안정적으로 유지하기 위해 마지막 사용자 메시지 이후의 이벤트를 무시합니다. 명시적 클라이언트 제어가 우선 적용됩니다. 부울 `exclude` 만 포함하는 `reasoning` 객체는 가시성을 제어하므로 각 콤보 대상은 여전히 노력을 적용할 수 있습니다. 게이트웨이는 `exclude` 유지하고 해당 객체를 허용하는 대상에 `reasoning.effort` 추가합니다. 헤더는 Claude 또는 Gemini 대상에 영향을 주지 않습니다( `open-sse/handlers/chatCore/adaptiveEffortWiring.ts` 참조). 예를 들어, `reasoning: {"exclude": true}` 의 경우 `-medium` 기본 및 `-xhigh` 폴백은 모두 숨겨진 추론을 요청하지만 서로 다른 노력 수준을 사용합니다. `reasoning: {"exclude": true, "effort": "low"}` 보내면 두 시도 모두에서 `low` 유지됩니다. 가시성 플래그만으로는 요청을 적응 노력으로 선택하지 않습니다. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

분해능은 순수 함수(`open-sse/services/autoCombo/requestControls.ts`)입니다. 확인된 값은 엔진의 기존 `config.modePack` / `config.budgetCap` / `config.budgetFallback` 입력을 제공합니다. 콤보의 저장된 `config.budgetFallback` ("엄격한" | "가장 저렴한")는 지속적인 정책을 설정합니다. 헤더는 단일 요청에 대해 이를 재정의합니다.

소프트 예산의 경우 라우터 전략에 관계없이 초기 선택 및 재시도에 동일한 적격 모델 세트가 사용됩니다. 하나 이상의 모델이 적합한 경우 예상 비용이 상한선을 초과하는 모델에는 실패한 시도가 적용되지 않습니다. 초기 후보 중 적합한 것이 없으면 초기 재시도 순서에 가장 낮은 추정 모델만 남습니다. 적격한 동일 계열 복구에서는 콤보에 나열되지 않은 형제를 계속 사용할 수 있지만 한도 내에서 알려진 추정치(또는 소프트 대체가 적용될 때 가장 낮은 추정치보다 높지 않음)만 사용할 수 있습니다. 예산이 엄격할 경우 복구에는 한도 내에서 알려진 추정치가 있어야 합니다.

## 모든 라우팅 전략

OmniRoute 의 콤보 엔진은 다음을 지원합니다.** 22가지 라우팅 전략** ( `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` 에 선언됨) Auto Combo 엔진 자체는 `auto` 전략에 노출됩니다. 나머지는 지속적인 콤보에 사용할 수 있습니다.

| 전략                | 설명                                                                                                                                                                                                                                                                                                                                             |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | 명시적인 우선순위가 있는 첫 번째 대상 순서 목록                                                                                                                                                                                                                                                                                                  |
| `weighted`          | 목표 가중치에 따라 요청당 비례 무작위 추첨; 다른 대상은 대체 대상이 됩니다(아래 참조).                                                                                                                                                                                                                                                           |
| `round-robin`       | 고정 배치로 순서대로 대상을 순환합니다(기본적으로 대상당 3개의 성공, 아래 참조).                                                                                                                                                                                                                                                                 |
| `context-relay`     | 대화가 다른 계정으로 이동할 때 우선순위 순서와 전달 요약                                                                                                                                                                                                                                                                                         |
| `fill-first`        | 다음 단계로 이동하기 전에 각 대상의 할당량을 채우세요.                                                                                                                                                                                                                                                                                           |
| `p2c`               | 두 개의 대상을 샘플링하고 더 건강하고 빠른 대상을 선호합니다.                                                                                                                                                                                                                                                                                    |
| `random`            | 요청에 따라 신선한 Fisher-Yates 셔플; 연속 요청은 동일한 대상에서 시작할 수 있습니다.                                                                                                                                                                                                                                                            |
| `least-used`        | 이 콤보에서 기록된 요청이 가장 적은 대상을 선택하세요(모델 + 계정당).                                                                                                                                                                                                                                                                            |
| `cost-optimized`    | 가장 낮은 카탈로그 입력 토큰 가격을 먼저 시도해 보십시오. 알 수 없는 가격은 마지막에 적용됩니다(최종 요청 비용 아님).                                                                                                                                                                                                                            |
| `reset-aware` ⭐    | 남은 세션 및 주간 할당량에 더해 긴급성 재설정 점수를 매깁니다. 가까운 동점 회전                                                                                                                                                                                                                                                                  |
| `reset-window`      | 할당량이 가장 빨리 재설정되는 대상을 선호합니다.                                                                                                                                                                                                                                                                                                 |
| `expiry-first`      | 그렇지 않으면 할당량이 만료될 계정을 사용하지 않고 먼저 사용합니다. — 재설정 기한이 가장 가까운 가장 높은 남은 금액이 먼저 사용됩니다.                                                                                                                                                                                                           |
| `headroom`          | 할당량 헤드룸이 가장 많이 남은 대상을 선택합니다.                                                                                                                                                                                                                                                                                                |
| `quota-weighted`    | 할당량 가용성 및 진행 중인 로드를 기준으로 요청을 분산합니다. 세션 선호도 유지                                                                                                                                                                                                                                                                   |
| `strict-random`     | 콤보당 셔플된 덱: 모든 대상은 재편성되기 전에 한 번 사용됩니다. 한 사이클의 마지막 사이클은 결코 다음 사이클을 시작하지 않습니다                                                                                                                                                                                                                 |
| `auto`              | 자동 콤보 점수(16요인) — 사용** 추천**                                                                                                                                                                                                                                                                                                           |
| `lkgp`              | 마지막으로 알려진 양호한 경로(마지막으로 성공한 공급자에 고정한 다음 규칙으로 대체)                                                                                                                                                                                                                                                              |
| `context-optimized` | 알려진 가장 큰 컨텍스트 창을 먼저 시도해 보세요(모델 기능 제한 해결).                                                                                                                                                                                                                                                                            |
| `cache-optimized`   | 캐시에 프롬프트 접두어를 보유할 가능성이 있는 적합한 연결을 선호합니다(`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                  |
| `fusion` 🧬         | 모델 패널을 병렬로 팬아웃한 다음 심사위원을 통해 하나의 답변을 종합합니다(아래 참조).                                                                                                                                                                                                                                                            |
| `pipeline`          | 대상을 순차적으로 실행하여 각 단계의 출력을 다음 단계의 입력으로 스레딩합니다. 최종 답변만 반환됩니다(#6396)                                                                                                                                                                                                                                     |
| `jev`               | 사용자 순위 선호도 목록; TypeSafe Jev는 이 요청에 대해 어떤 항목이 실행되는지 인정합니다. 승자가 먼저, 다른 승인된 대상이 순서를 유지합니다. 선택 및 유료: `COMBO_JEV_STRATEGY_ENABLED` 켜져 있을 때만 호출됩니다(기본값은 꺼져 있음). 각 호출은 api.typesafe.ai에 제한된 발췌 내용을 보냅니다. 사용할 수 없는 경우 주문으로 돌아갑니다(#15276). |

⭐ = v3.8.0의 새로운 기능 · 🧬 = v3.8.36의 새로운 기능

`jev` 전략은 `COMBO_JEV_STRATEGY_ENABLED` 활성화된 경우에만 유료 TypeSafe 호출을 수행합니다. 저장된 TypeSafe 키만으로는 활성화되지 않습니다. 플래그를 끄면 콤보는 해당 호출(`open-sse/services/combo/jevAsk.ts`)을 하지 않고도 운영자의 명령을 유지합니다. OmniRoute 보낼 사용자 텍스트를 찾지 못하면 콤보는 호출 없이도 해당 순서를 유지합니다. `messages`, `input` 및 `prompt` 만 읽으므로 여기에는 검색, 페이지 가져오기, 순위 재지정, `input` 가 목록인 임베딩 요청, 텍스트가 없는 대화의 이미지가 포함됩니다.

### 우선순위 주문 및 요청 호환성

`priority` 콤보에 저장된 순서로 시작됩니다. 이는 모든 요청에 대해 처음으로 구성된 대상이 시도된다는 약속이 아니라 기준입니다.

예를 들어, 짧은 요청은 저장된 순서를 유지할 수 있는 반면, 긴 요청은 낮은 순위의 모델을 먼저 시도할 수 있습니다. 요청이 대상의 알려진 컨텍스트 제한을 초과하는 것으로 추정되고 여러 후보가 남아 있는 경우 호환성 필터는 적합한 것으로 보이는 대상을 승격할 수 있습니다. 추정에는 입력 예산과 요청된 출력 예산이 모두 포함될 수 있습니다. 승격된 대상은 저장된 순서를 유지하고, 크기가 작거나 알 수 없는 컨텍스트 창이 있는 대상도 저장된 순서대로 따릅니다. 크기가 작거나 알 수 없는 컨텍스트 창 자체는 엄격한 제외가 아닙니다. 한 가지 사례에서는 여전히 피팅 대상을 재정렬합니다. 추정치가 수동 컨텍스트 재정의보다 높지만 5배 이하인 경우 저장된 재정의가 있는 피팅 대상이 먼저 이동한 다음 해당 수동 재정의 대상, 그 다음 제한이 카탈로그에서만 나오는 피팅 대상이 됩니다. 저장된 재정의는 자동 모델 검색 및 운영자 편집을 통해 이루어질 수 있습니다.

기본적으로 꺼져 있는 콤보 옵션 `demoteZeroOutputHeadroom` 사용하면 요청된 출력의 순서도 변경할 수 있습니다. 이 기능을 켜면 요청이 추론을 요청하고 추론 대상의 알려진 출력 한도가 `max_tokens` 와 같을 때 추론이 답변이 시작되기 전에 전체 예산을 사용할 수 있기 때문에 알려진 더 큰 한도를 가진 이후의 대상이 그보다 먼저 시도됩니다. 콤보의 고급 설정에서 이를 켜거나("먼저 출력 공간이 더 많은 모델을 사용해 보십시오") 콤보의 `config` 에서 설정하십시오. 전역 콤보가 기본값이고 공급자가 이를 거부합니다.

옵션은 순서만 변경합니다. 클라이언트의 `max_tokens` 올리지 않으므로 자체적으로 더 큰 상한선(`open-sse/services/reasoningTokenBuffer.ts`)을 가진 대상에 동일한 값을 보냅니다. 더 큰 천장은 두 가지 경우에 사용됩니다.

- OpenAI 형식 요청은 숫자적 사고 예산이 있는 Claude 형식 대상으로 이동합니다. 변환기는 해당 예산을 목표의 최대 한도(`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`)까지 `max_tokens` 에 추가합니다.
- `OMNIROUTE_REASONING_MIN_BUDGET` 요청된 값보다 높게 설정되었습니다. 그런 다음 OmniRoute `max_tokens` 해당 바닥, 대상의 천장까지 올립니다.

변화를 제한하는 다섯 가지 요소는 다음과 같습니다.

- 할당량 소진 시에만 진행되도록 설정된 목표는 그 자리를 유지하며 이후의 목표는 그 앞으로 이동하지 않습니다.
- `weighted` 콤보에서는 걸음에 무게가 `0` 인 대상은 결코 앞으로 움직이지 않습니다. 대체로 유지됩니다.
- 알 수 없는 컨텍스트 창이 있는 대상은 적합한 것으로 알려진 창을 절대 통과하지 않습니다.
- 한 컨텍스트 그룹에서 다른 컨텍스트 그룹으로 대상이 이동하지 않습니다. 요청이 대상의 알려진 컨텍스트 제한을 초과하는 것으로 추정되면 저장된 컨텍스트 재정의가 있는 피팅 대상은 출력 공간이 남아 있지 않은 경우에도 카탈로그 전용 대상보다 앞서 있는 그룹을 형성합니다. `priority` 및 `auto` 추정값이 수동 컨텍스트 재정의보다 높지만 5배를 넘지 않는 경우에만 그룹을 분할합니다(`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` 저장된 순서를 유지합니다.

이 옵션은 `round-robin`, `jev`, `fusion` 및 `pipeline` 콤보에는 효과가 없습니다. 또한 `nestedComboMode: "execute"` 와 함께 중첩된 콤보를 실행하는 콤보 항목의 순서를 바꾸지 않습니다. 중첩된 콤보는 자체 설정을 따릅니다. `cost-optimized`, `least-used` 및 `random` 와 같은 전략에서는 프롬프트 캐시 선호도가 나중에 실행되고 대상을 다시 재정렬할 수 있습니다. `context-relay` 에서는 클라이언트가 최상위 수준 또는 `metadata` (`open-sse/services/combo/targetResolution.ts`)에서 `prompt_cache_key` 보낼 때만 발생합니다.

별도로, `evalRouting` 활성화된 경우 적격한 최근 평가 결과는 호환성 필터가 실행되기 전에 대상을 재정렬할 수 있습니다.

순서대로 변경을 조사할 때 실제 요청에 대한 시도 대상과 저장된 목록을 비교합니다. 평가 기반 라우팅과 대상의 컨텍스트 창 및 재정의를 확인하세요. `Trying model N/M` 로그는 구성된 슬롯이 아닌 요청 시도 순서의 위치를 제공합니다. MCP 도구 `omniroute_simulate_route` 구성된 목록에서 대체 트리를 보고합니다. 비용 계산을 위해 요청 본문이 아닌 토큰 추정치를 허용하며 실시간 요청 호환성 필터를 실행하지 않습니다. 따라서 짧은 프로브 또는 시뮬레이션은 긴 요청과 다른 순서를 표시할 수 있습니다.

### `weighted` 의미론

`weighted` 는** 요청당 비례 무작위 추첨** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), 이퀄라이저가 아님:

- 각 요청이 그려집니다.** 하나** 확률이 `weight / totalWeight` 인 단계; 나머지 단계는 해당 요청에 대한 대체 체인으로 가중치를 내림차순으로 정렬됩니다.
- 가중치가 `0` (또는 누락)인 단계는 다음과 같습니다.** 한번도 그려본 적이 없는** 다른 단계의 가중치는 > 0 — 이지만 그려진 단계가 실패한 후에만 대체 역할을 할 수 있습니다. 오직 언제** 모두** 가중치가 0이면 선택이 균일해집니다.
- 대상이 모두 사용할 수 없는 단계 — 공급자 회로 차단기 `OPEN`, 연결 쿨다운, 모델 잠금 — 추첨이 발생하기 전에(`open-sse/services/combo/targetResolution.ts`) 추첨에서 제거되므로 단일 정상 단계가 일시적으로 모든 요청을 이길 수 있습니다.
- `stickyWeightedLimit` (콤보 구성, 기본값 `1` = off)는 다시 그리기 전에 연속된 성공 횟수에 대해 그려진 단계를 고정합니다.

엄격한 회전을 위해서는 `round-robin` 사용하세요; `weighted` 의 동일한 가중치는 엄격한 — 균형이 아닌 통계적 — 제공합니다.

### 에이전트 파이프라인 모드

두 개 이상의 모델이 포함된 `pipeline` 콤보는 `config.agenticOrchestration.enabled` 사용하여 planner/executor 라우팅을 선택할 수 있습니다. 첫 번째 대상은 계획과 최종 답변을 소유합니다. 두 번째 대상은 클라이언트 기본 도구 호출을 내보냅니다. OmniRoute 요청 프로토콜에서 도구 결과 연속을 감지하고 플래너에게 다른 도구 라운드가 필요한지 묻고 동적으로 실행자 또는 플래너를 클라이언트 측 최종 단계로 만듭니다.

선택적인 `config.agenticOrchestration.contextCompaction` 각 플래너 또는 실행기 파견 전에 별도의 페이로드 예산을 적용합니다. 명시적으로 활성화합니다.

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

이는 토큰 컨텍스트 창이나 보장된 업스트림 제한이 아닌 운영자가 선택한 직렬화된 JSON 문자 예산입니다. 정확한 모델 IDs 기본값을 재정의합니다. 임계값을 초과하면 압축은 동일한 도구 정의를 제거하고, 크기가 큰 도구 증거를 다이제스트로 다듬고, 오래된 전체 기록 그룹을 목표 비율로 제거합니다. 이는 system/developer 지침, 최신 사용자 요청, 병렬 calls/results 포함한 마지막 도구 라운드 및 Gemini 의 주요 라우팅 지침을 유지합니다. 최상위 지침 및 도구 설정이 유지됩니다. 누락 마커는 제거된 내역을 기록합니다. 이는 의미론적 요약이 아닌 결정론적 트리밍입니다. 고정된 컨텍스트가 여전히 예산을 초과하는 경우 요청은 모델에 연결하기 전에 413을 반환합니다. 압축이 비활성화되거나 임계값 미만이면 요청이 변경되지 않고 통과됩니다.

도구 결과 연속에서 OmniRoute 두 번의 연속 완료된 라운드가 변경되지 않은 결과로 동일한 도구 호출을 반복하거나 두 번의 연속 라운드에서 명시적으로 표시된 모든 결과가 실패한 경우에도 실행을 중지합니다. 변경된 결과에서는 반복 호출(예: 폴링)이 허용됩니다. 가드는 새로운 사용자 요청에 따라 재설정하고 병렬 호출을 하나의 라운드로 그룹화하며 Anthropic, 채팅 완료, 응답 및 Gemini 기록을 지원합니다. 기획자는 또 다른 툴 라운드를 요청하더라도 이유를 받고 최종 답변을 소유합니다.

두 번째 대상 이후의 추가 모델에는 실행기 백업이 주문됩니다. 실패한 HTTP 응답 또는 전송 예외는 다음 실행기로 진행되어 동일한 플래너 결정 및 기본 도구를 전달하지만 해당 실행기의 자체 단계 프롬프트 및 해결 연결을 전달합니다. 첫 번째 성공적인 응답은 SSE 스트리밍을 포함하여 변경 없이 반환됩니다. 성공적인 스트림 시작 후 실패는 여기에서 다시 시도할 수 없습니다. 모든 실행기가 실패하면 마지막 실패가 반환됩니다. 클라이언트가 중단되어 발송이 중지됩니다.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

실행기는 하나의 응답으로 여러 개의 독립적인 호출을 내보낼 수 있습니다. 종속 호출은 이후 클라이언트 도구 결과 차례에서 처리되며 플래너는 모든 결과를 검토합니다. `maxToolRounds` 의 기본값은 `8` 이며 `1`–`32` 를 허용합니다. 일단 도달하면 계획자는 가능한 최상의 최종 답변을 생성해야 합니다. 내부 계획자의 결정은 버퍼링되는 반면, 선택한 클라이언트 측 응답은 원래 스트리밍 기본 설정을 유지합니다.

### `round-robin` 고정 배치 및 계정 확장

라운드 로빈은 단계당 하나의 요청이 아닌 일괄 처리됩니다.

- `stickyRoundRobinLimit` (콤보 구성, `comboStickyRoundRobinLimit`, `settings.stickyRoundRobinLimit`, 기본값** 3** )는 회전하기 전에 많은 연속 성공에 대해 동일한 목표를 유지합니다. 단일 요청 회전의 경우 콤보 재정의를 `1` 로 설정합니다. 콤보 편집기에는 유효 값과 해당 값이 나온 레이어가 표시됩니다.
- `connectionAwareExpansion` (콤보 구성, 설정, 기본값** 거짓** ) 순환 전에 각 공급자 수준 단계를 계정별 대상으로 확장합니다. 그룹 B 전략(우선순위, 가중치 적용, 라운드 로빈, 무작위, p2c, 최소 사용, 비용 최적화, lkgp, 채우기 우선, 엄격한 무작위, 컨텍스트 최적화, 캐시 최적화, 컨텍스트 릴레이, 융합, 파이프라인, jev)은 이것이 활성화될 때까지 공급자 수준 보기를 유지합니다. 콤보 편집기는 상속/켜기/끄기를 표시합니다. 상속은 전역 기본값(off)을 사용합니다.
- 프롬프트 캐시 지역 라우팅(`promptCacheAffinityEnabled`, 기본값** 진실** ) 일치하는 캐시 키가 하나의 계정에 유지되도록 고정된 연결을 다시 정렬합니다. 이는 고정된 계정별 단계 전체에서 라운드 로빈 및 가중 순환보다 우선합니다. 엄격한 회전이 필요한 경우 설정 → 콤보 기본값에서 이를 끄십시오. 콤보별 재정의는 없습니다.

하나의 모델에 대한 다중 계정 순환의 경우 다음을 선호합니다.** 하나의 동적 계정 단계** (빈 `connectionId`, 전체 풀) 고정 제한 `1` 있고 3개의 고정된 `connectionId` 가 없습니다. RR 카운터가 진행되는 동안에도 고정된 단계와 선호도는 동일한 계정으로 축소됩니다.

### 추론 보류(선택)

기본적으로 콤보는 첫 번째 이벤트에 추론이 전달되는 순간 스트리밍 대상을 커밋합니다. 한동안 추론하다가 잘린 대상은 이미 스트림을 커밋했기 때문에 콤보가 깔끔하게 실패할 수 없습니다. 홀드백은 이를 요구하는 콤보의 격차를 줄여줍니다.

- 기능 플래그 `COMBO_REASONING_HOLDBACK_ENABLED` 필요합니다(기본값** 끄다** ) 및 콤보의 `retainReasoningBeforeAnswer: true`** 소유하다** 구성. 설정 → Combo 기본값은 이를 부여하지 않습니다.
- 범위: 일반 텍스트 기록(도구, 도구 결과 또는 미디어 없음), 바인딩된 세션 또는 고정 모델 없음, 순차 디스패치(헤징 없음, 보호된 우선순위 대상 없음)가 포함된 스트리밍, 단일 선택 채팅 완료 요청입니다. 다른 어떤 것도 오늘의 행동을 유지합니다. 이는 대상별 첫 번째 출력 게이트 내에서 실행되므로 `0` 이상의 대상별 시간 제한도 필요합니다. 시간 제한이 비활성화되면 홀드백이 적용되지 않고(추론은 평소와 같이 스트리밍됨) 실행기가 대상 이름을 지정하는 경고를 기록합니다.
- 대상이 추론, 역할 이벤트 또는 설명만 보내는 동안 스트림은 유지됩니다. 첫 번째 응답 토큰, 도구 호출, 거부, 완료 이유 또는 인식할 수 없는 프레임이 이를 커밋하고 모든 보유 바이트가 순서대로 한 번씩 클라이언트에 도달합니다. 기껏해야** 64 KiB** 유지되고 대상의 남은 첫 번째 출력 예산이 계속 적용됩니다.
- 추론 중 대상이 절단되거나 타임아웃되거나 상한선을 초과하는 경우 콤보는 다음 대상으로 이동합니다. 추론만 한 후에 출력 제한(`finish_reason` `length` 또는 원시 `max_tokens`)에서 차례가 닫히는 경우에도 동일한 일이 발생합니다. 해당 대상 중 어느 것도 클라이언트에 도달하지 않으며, 이후 대상이 응답하지 않으면 콤보는 집계된 `502` 오류를 반환합니다. 컷이나 타임아웃만 초안을 남깁니다. 오버플로 및 출력 제한은 절대로 하나를 전달하지 않습니다. 초안은 자격 증명 모양 문자열이 수정된 선행 시스템 메시지에서 신뢰할 수 없는 JSON 데이터로 인용된 콤보의 `reasoningCheckpointProviders` 에 공급자가 나열된 대상에만 전달됩니다. 나열되지 않은 대상이나 도구를 호출할 수 있는 요청은 원본 본문을 가져옵니다. 서명되거나 암호화되거나 숨겨진 추론은 결코 초안의 일부가 아닙니다.
- 초안은 요청에 대해서만 메모리에 저장됩니다. 이는 기록되지 않으며 이를 전달하는 디스패치는 로그 없는 요청처럼 처리됩니다. 호출 로그, 파이프라인 캡처 또는 유지된 요청 페이로드는 이를 전달하는 본문을 유지하지 않습니다(사용 카운터 및 결과는 계속 기록됩니다).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### 컷 스트림 재개(선택)

위의 홀드백은 추론 중에 컷을 처리합니다. 답변의 일부가 클라이언트에 도달한 후의 컷은 다른 경우입니다. 콤보는 다음 대상에서 재개할 수 있습니다.

- 기능 플래그 `COMBO_STREAM_CHECKPOINT_ENABLED` 필요합니다(기본값** 끄다** ), 콤보의 `resumeStreamFromCheckpoint: true`** 소유하다** config 및 비어 있지 않은 `reasoningCheckpointProviders`; 나열된 공급자의 이후 대상만 인수할 수 있습니다. `retainReasoningBeforeAnswer` 필요하지 않습니다.
- 범위는 보류(스트리밍, 단일 선택 채팅 완료, 일반 텍스트 기록, 바인딩된 세션 또는 고정 모델 없음, 순차 디스패치)와 동일합니다.
- `maxGlobalAttempts` 의 한 슬롯을 사용하여 일반 게이트에서 허용되는 컷당 하나의 교체입니다. 전달된 텍스트의 정확한 앵커를 에코해야 합니다. 그러면 클라이언트는 다음에 오는 내용만 받습니다. 일치하는 앵커가 없거나 오류가 발생한 경우 클라이언트는 접두사를 유지하고 원래 오류를 가져옵니다.

동일한 대상 연속에 대한 세부 정보, 제한 및 우선 순위: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusion 전략

`fusion`은 단일 대상을 선택하지 **않는** 유일한 전략입니다. 프롬프트를
**모든 패널 모델에 병렬로** 전달한 다음, 구성 가능한 **판정 모델**이 모든 패널 응답을
하나의 최종 답변으로 종합합니다. 업스트림 `decolua/9router`
(OpenRouter의 Fusion 설계)에서 포팅되었으며, 구현은 `open-sse/services/fusion.ts`에 있습니다.

작동 방식:

0. **도구 포함 요청 우회** — 비어 있지 않은 `tools` 배열을 포함하고
   `tool_choice`가 명시적으로 `"none"`이 아닌 요청은 패널을 완전히 건너뜁니다. 즉,
   단일 모델(구성된 판정 모델 또는 `panel[0]`)로 직접 라우팅되며 `tools`/`tool_choice`는
   변경 없이 전달됩니다. 패널 구성원은 도구에 접근할 수 없고 판정 모델의
   종합 지시문은 도구 호출 생성을 억제하므로, 에이전트형/도구 호출 클라이언트는
   종합된 산문 대신 실제 도구 호출 결정을 받게 됩니다(#6771).
1. **팬아웃**(도구를 포함하지 않은 요청만 해당) — 프롬프트를 모든 패널
   모델에 동시에 전송하며, 도구를 제거한 상태로 비스트리밍을 강제합니다(판정 모델이
   종합하려면 완전한 산문이 필요하기 때문입니다).
2. **쿼럼 유예 수집** — `minPanel`개의 답변이 도착하는 즉시 뒤처진 모델을 위한 짧은
   유예 타이머가 시작되며, 이후에는 그때까지 수집된 응답을 사용해 fusion을 진행합니다.
   이렇게 하면 가장 느린 모델로 인한 경과 시간 지연이 제한되며, 하드 타임아웃으로
   상한이 정해집니다.
3. **판정 모델 종합** — 패널 답변은 익명화(`Source 1`, `Source 2`, … — 판정 모델이
   모델 브랜드가 아닌 내용에 가중치를 두도록 함)되어 판정 모델에 전달됩니다. 판정 모델은
   합의 / 모순 / 부분적 범위 / 고유한 통찰 / 사각지대를 분석한 다음,
   권위 있는 답변 **하나**를 작성합니다. 판정 모델 호출은 클라이언트의 원래
   `stream` 플래그와 도구를 유지하므로 스트리밍과 다운스트림 도구 사용도 계속 작동합니다.
4. **점진적 성능 저하** — 패널 답변 0개 → `503`, 생존 응답이 정확히 1개 → 해당 답변을
   직접 반환(종합할 것이 없음), 단일 모델 패널 → 직접 응답합니다.

패널 구성원은 다른 콤보를 참조하는 `combo-ref` 단계(`{kind: "combo-ref", comboName: "..."}`)일 수도
있습니다. 이 단계는 **하나의 블랙박스 패널 의견**으로 해석됩니다(해당 콤보 자체의 대상들을 팬아웃하는
것이 아니라 참조된 콤보로 완전한 재귀 디스패치를 수행함). 이때 다른 모든 combo-ref 사용 전략에서
이미 사용하는 것과 동일한 깊이/순환 보호가 적용됩니다(#6764).

### 구성

콤보의 `config` 블롭에서 구성합니다(스키마 마이그레이션 없음 — 기존
`combos` 테이블을 재사용함).

| 필드                                     | 유형     | 기본값            | 목적                                                                              |
| :--------------------------------------- | :------- | :---------------- | :-------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | 첫 번째 패널 모델 | 최종 답변을 종합하는 모델                                                         |
| `config.fusionTuning.minPanel`           | `number` | `2`               | 유예 타이머가 시작되기 전에 필요한 성공한 답변 수(`[2, panelSize]` 범위로 제한됨) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`            | 쿼럼에 도달한 후 지연 중인 모델을 기다리는 시간                                   |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`           | 응답이 멈춘 모델 하나가 요청을 지연시키지 못하도록 하는 절대 상한                 |

기본값은 `FUSION_DEFAULTS`(`open-sse/services/fusion.ts`)에 있습니다.

### 예시

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

그런 다음 다른 콤보와 마찬가지로 `{"model":"fusion-panel","messages":[...]}` 형식으로 호출합니다.

## 가상 자동 콤보 공장

자동 콤보 엔진에는 미리 정의된 콤보가 필요하지 않습니다. 대신 `open-sse/services/autoCombo/virtualFactory.ts` 즉시 후보를 구축합니다.

1. `getProviderConnections({ isActive: true })` 가져오기(활성화된 모든 연결)
2. 유효한 자격 증명(API 키 또는 `hasUsableOAuthToken()` 통해 만료되지 않은 OAuth 토큰)을 가진 항목으로 필터링합니다.
3. 모델 가용성에 대한 `getProviderRegistry()` 와의 상호 참조 + 가격 책정
4. 각 튜플 `(provider, model, connection)` 에 대해 `VirtualAutoComboCandidate` 빌드합니다.
5. `connection.defaultModel` (또는 레지스트리의 첫 번째 모델)를 디스패치 대상으로 선택합니다.
6. 16-팩터 `scorePool()` 와 변형의 가중치 팩을 사용하여 각 후보의 점수를 매깁니다.
7. `handleComboChat()` — DB 에 지속되지 않은 결과 메모리 내 `AutoComboConfig` 반환합니다.

이는 다음을 의미합니다.** `auto/*` 활성화된 새 공급자를 추가하면 후보 풀이 자동으로 확장됩니다.** — 수동 콤보 편집이 필요하지 않습니다. 가상 콤보는 요청별로 재구축되므로 새로 추가되거나 새로 건강한 연결이 즉시 선택됩니다.

후보 빌더는 현재 SQLite 값이 변경되지 않은 경우에만 디코딩된 동기화 및 사용자 정의 카탈로그 행을 재사용합니다. 후보 풀을 캐시하지 않으므로 카탈로그 편집 및 제거가 다음 빌드에 반영됩니다.

## 자가 복구

- **일시적 제외**: 점수 < 0.2 → 5분 동안 제외(점진적 백오프, 최대 30분)
- **서킷 브레이커 인식**: OPEN → 자동 제외, HALF_OPEN → 프로브 요청
- **인시던트 모드**: OPEN 상태가 50% 초과 → 탐색을 비활성화하고 안정성을 극대화
- **쿨다운 복구**: 제외 기간이 끝난 후 첫 번째 요청은 타임아웃이 단축된 "프로브"로 처리

## 밴딧 탐색

요청의 5%(설정 가능)는 탐색을 위해 무작위 공급자로 라우팅됩니다. 인시던트 모드에서는 비활성화됩니다.

## API

있다** 전용 `POST /api/combos/auto` 엔드포인트 없음** — 자동 콤보는 두 가지 방법으로 소비됩니다:

1. **구성 없음(권장):** `model: "auto"` 또는 `model: "auto/<variant>"` 사용하여 채팅 완료 요청을 보냅니다. 가상 팩토리는 — 요청당 콤보를 구축하며 지속성도 없고 API 호출도 필요하지 않습니다.

2. **`strategy: "auto"` 와의 지속적인 콤보 :** `POST /api/combos` 통해 일반 콤보를 만들고 `strategy: "auto"` + `config.auto.weights` / `config.auto.candidatePool` 를 설정합니다. 동일한 채점 엔진이 사용됩니다. 콤보는 `combos` 에 저장되고 ID 에 의해 재사용 가능합니다.

검색을 위해 `GET /api/combos/auto` 해결된 후보 풀과 함께 모든 변종을 나열하고 후보 풀의 창에 걸쳐 `context_length` / `max_output_tokens` — MAX 나열합니다. 클라이언트(예: 오픈코드 플러그인)는 `0` 대신 이러한 값을 광고해야 합니다. 컨텍스트가 0이면 오픈코드의 자동 압축이 완전히 비활성화되어 게이트웨이의 기록 제거로 컨텍스트가 파괴될 때까지 세션이 증가할 수 있습니다. 자동 콤보 컨텍스트 사전 필터가 대형 요청을 대형 창 후보로 라우팅하기 때문에 MAX 광고하기에 안전합니다.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### 자동 라우터 전략

지속형 `strategy: "auto"` 콤보는 `config.routerStrategy` (또는 레거시 `config.auto.routerStrategy`)를 다음 중 하나로 설정할 수 있습니다.

- `rules` — 기본 가중 점수
- `score` — 구성된 가장 높은 가중치 점수를 선택합니다. 정확한 동점은 구성된 후보 순서를 유지합니다. 전체 순위 풀의 기존 `explorationRate` 샘플.
- `cost` / `eco` — 가장 저렴한 건강한 공급자
- `latency` / `fast` — 신뢰성 저하로 가장 낮은 p95 대기 시간
- `sla-aware` / `sla` — p95 대기 시간, 오류율 및 선택적 비용을 만족하는 후보를 선호합니다 SLOs
- `lkgp` — 마지막으로 알려진 양호한 공급자 먼저
- `nadir` — [Nadir](https://getnadir.com) 의 결정을 묻습니다 API 프롬프트에 필요한 풀의 모델은 무엇입니까? 옵트인, `rules` 에 대한 페일오픈
- `decision` — 구성된 결정자(TypeSafe System One, 자체 결정 URL 또는 콤보 자체 모델 중 하나)에게 풀의 어떤 모델이 요청에 맞는지 물어봅니다. 기본 꺼진 `COMBO_DECISION_ROUTER_ENABLED` 플래그 뒤에 `rules` 에 대한 페일오픈

### 라우터 전략 세부정보

자동 콤보 엔진은 7개의 플러그형을 노출합니다.**RouterStrategy** `config.routerStrategy` (또는 레거시 `config.auto.routerStrategy`)를 통해 교체할 수 있는 구현입니다. 각 전략은 `RoutingContext` (작업 유형, tool/vision 힌트, 토큰 추정, 선택적 SLA 정책, 선택적 마지막으로 알려진 양호한 공급자)를 고려하여 후보 풀에서 하나의 공급자를 선택합니다.

#### 1. `rules` (기본값) — 16요인 가중치 점수

기존 채점 엔진을 래핑합니다. `OPEN` 회로 차단기 후보를 필터링한 다음 현재 작업 유형 및 `getTaskFitness()` 로 `scorePool()` 실행하여 최고 점수 제공자를 선택합니다.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**언제 사용하나요?** : 기본. 모든 신호에 걸쳐 균형 잡힌 균형을 원할 때 사용합니다.

**별명** : `rules` (별칭 없음)

---

#### 2. `cost` / `eco` — 가장 저렴한 건강한 공급자

후보 풀을 `costPer1MTokens` (오름차순)로 정렬하고 가장 저렴한 것을 선택합니다. 먼저 `OPEN` 후보를 필터링합니다.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**언제 사용하나요?** : 비용에 민감한 워크로드, 일괄 처리 또는 백그라운드 작업.

**별칭** : `cost`, `eco`

---

#### 3. `latency` / `fast` — 최저 p95 대기 시간(신뢰성 저하)

`p95LatencyMs + (errorRate * 1000)` 로 정렬합니다. 오류율 페널티는 명목상 지연 시간이 낮더라도 신뢰할 수 없는 공급자의 순위를 낮추도록 보장합니다.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**언제 사용하나요?** : 실시간 채팅, 자동 완성 또는 대화형 코딩 도우미와 같이 지연 시간에 민감한 워크로드입니다.

**별칭** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO 준수

구성된 SLO 정책을 얼마나 잘 충족하는지에 따라 각 후보에 점수를 매깁니다.

| 요인           | 무게 | 공식                                              |
| -------------- | ---- | ------------------------------------------------- |
| 대기 시간 점수 | 35%  | `threshold / max(value, ε)`                       |
| 오류 점수      | 35%  | `threshold / max(value, ε)`                       |
| 건강 점수      | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| 비용 점수      | 10%  | `threshold / max(value, ε)` 또는 역 정규화        |
| 안정성 점수    | 5%   | 역정규화 대기시간 표준편차                        |

`hardConstraints: true` 인 경우 후보자는 주로 다음을 기준으로 정렬됩니다.** 위반 점수** (얼마나 SLO 초과하는지), 그런 다음 종합 점수로 계산됩니다. 그렇지 않으면 단지 종합 점수일 뿐입니다.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA 필드** (콤보 구성에서 설정):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**언제 사용하나요?** : 대기 시간, 오류율 또는 비용 예산이 엄격한 프로덕션 워크로드입니다.

**별칭** : `sla-aware`, `sla`

---

#### 5. `lkgp` — 마지막으로 알려진 양호한 공급자 먼저

시도** 마지막으로 알려진 양호한 공급자** (설정된 경우) 먼저 `rules` 전략으로 돌아갑니다. 세션 고정성에 유용합니다. — 동일한 공급자가 대화에서 후속 요청을 처리합니다.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**언제 사용하나요?** : 동일한 공급자가 후속 요청(예: 캐싱, 컨텍스트 연속성 또는 가격 일관성)을 처리하기를 원하는 다중 전환 대화입니다.

**별명** : `lkgp` (별칭 없음)

---

#### 6. Nadir을 통한 `nadir` — 프롬프트 인식 모델 선택

위의 모든 전략은 자체 원격 측정을 통해 후보자의 순위를 매깁니다. 그들 중 누구도 요청을 읽지 않습니다. `nadir` 마지막 사용자 차례와 풀의 모델 ID를 [Nadir](https://getnadir.com) 의 결정 API (`POST /v1/bucket`)에 보내고 Nadir이 해당 메뉴에서 선택한 모델(`simple` → 가장 저렴한 모델, `complex` → 프론티어 모델)로 라우팅합니다. 해당 모델을 제공하는 연결은 여전히 `rules` 에 의해 선택되므로 할당량, 상태 및 비용에 따라 어떤 계정이 계속 결정됩니다.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` 및 `OMNIROUTE_NADIR_BASE_URL` 는 두 문자열에 대한 환경 대체입니다. `baseUrl` 는 자체 호스팅 Nadir에만 필요합니다(후행 `/v1` 는 허용됩니다). 무키 호출은 IP 당 속도가 제한되는 Nadir의 익명 계층에 연결됩니다. 키( [하나 생성](https://app.getnadir.com/dashboard/api-keys) )를 사용하면 각 결정이 Nadir 대시보드에 기록되고 Nadir 요청으로 계산됩니다. 한 달에 처음 50개는 무료이며, 그 후 각 결정은 선불 잔액( [현재 가격](https://getnadir.com/pricing) )에서 요청당 수수료를 가져옵니다. 빈 잔고에서 Nadir은 HTTP 402로 응답하고, 로그 라인은 `balance_empty` 이유를 전달하며, 충전할 때까지 콤보 경로는 `rules` 입니다. 전체 설정 및 확인: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

상자에서 나오는 내용: 마지막 사용자 메시지의 텍스트(처음 16,000자), 후보 모델 ID 및 `source: "omniroute"` 채널 태그. 시스템 프롬프트, 기록, 도구 또는 헤더가 없습니다.

실패 동작은 페일오픈(fail-open)입니다. 시간 초과(기본값 2000ms), non-2xx, 연결할 수 없는 호스트, 잘못된 응답 또는 풀 외부 선택은 `rules` 결정으로 해결되며 그 이유는 접두사 `NadirStrategy: fallback (…)` 로 표시됩니다. 호출이 실패한 후 전략은 30초 동안 네트워크를 건너뛰므로 중단으로 인해 요청당 시간 초과가 아닌 30초당 시간 초과 비용이 발생합니다. 401, 402 또는 403(잘못된 키 또는 빈 잔고) 후에는 5분을 기다립니다. 라우팅 이벤트는 Nadir이 실제로 선택한 경우에만 `strategy: "nadir"` 보고합니다.

**언제 사용하나요?** : 모델 계층(소형, 중간 및 프론티어 모델)에 걸쳐 있는 풀의 혼합 난이도 트래픽. 여기서 항상 프론티어는 절감하려는 비용입니다.

**별명** : `nadir` (별칭 없음)

---

#### 7. `decision` — 플러그형 결정자가 모델을 선택합니다.

`decision` 묻는다** 결정자** 풀의 어떤 모델이 요청에 맞는지, 그 모델로 풀의 범위를 좁히고 `rules` 연결을 선택하도록 합니다(할당량, 상태 및 비용은 여전히 계정을 선택합니다). 결정자는 라우터 손잡이가 `config` (대시보드가 작성하는 것)의 상단에 있거나 `config.auto.routerStrategy` 옆에 `config.auto.decision` 있을 때 콤보의 결정 블록 — `config.decision` 에 설정됩니다.

| `decider`     | 누가 대답합니까?                                                                                                | 요구사항                                    |
| ------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `systemone`   | TypeSafe System One(`POST https://api.typesafe.ai/v1/systemone`), 기본 모델 `jev-latest`                        | `typesafe` 연결 또는 env 키                 |
| `http`        | `baseUrl` 에서 자신만의 결정자: `wire: "systemone"` (`{baseUrl}/v1/systemone`) 또는 `"openai-chat"` (채팅 완료) | `baseUrl` + `model`; 선택적인 키            |
| `combo-model` | 융합 판사와 같은 프로세스에서 호출되는 제공자 모델 중 하나                                                      | `model` `provider/model` 로 사용(콤보 없음) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

필드(저장 시 및 요청 시 다시 엄격한 스키마로 검증됨):

- `decider` — `systemone`, `http` 또는 `combo-model`.
- `model` — TypeSafe 모델, URL 의 결정 모델 또는 콤보 모델 호출의 `provider/model` (최대 200자).
- `baseUrl` — `http` 전용: 자격 증명, 쿼리 또는 조각 없이 `http(s)` URL 최대 500자입니다. 이 OmniRoute (루프백 + `PORT`)를 가리키는 URL 거부됩니다.
- `wire` — `http` 전용: `systemone` (기본값) 또는 `openai-chat`.
- `connectionId` — 키가 사용되는 저장된 연결입니다(호출 API 키의 허용된 연결 내에서만). 이것이 없으면 `systemone` `typesafe` 연결을 읽고 모든 네트워크 결정자는 `OMNIROUTE_DECISION_API_KEY` 로 대체됩니다. `apiKey` 필드가 없습니다. 키는 콤보에 저장되지 않습니다.
- `timeoutMs` — 정수, 100–5000, 기본값은 2000입니다.
- `minConfidence` — 0–1; 신뢰도가 낮은 답변은 `rules` 로 돌아갑니다(신뢰도가 없다고 보고하는 결정자는 0으로 계산됩니다).
- `descriptions` — 최대 50개 항목(키는 최대 300개, 텍스트는 최대 1000자), 모델 ID 또는 `provider/model` 로 키 지정; 설정되지 않은 항목은 생성된 비용 순위 설명을 얻습니다.

**깃발.** `COMBO_DECISION_ROUTER_ENABLED` (기본값 `false`)는 모든 결정자를 게이트합니다. 꺼져 있는 동안 `decision` 콤보는 자격 증명을 읽지 않고 호출도 하지 않으며 `rules` 로 라우팅합니다. 로그에 `fallback (disabled)` 라고 나와 있습니다. 저장된 키만으로는 절대로 켜지지 않습니다. 결정 블록이 없는 콤보는 전혀 영향을 받지 않습니다.

**상자를 떠나는 것.** 마지막 사용자 메시지의 텍스트(최대 8000자, chat/Claude `messages` 또는 응답 `input`)와 해당 설명이 포함된 모델 ID 메뉴만 있습니다. 시스템 프롬프트, 응답 `instructions`, 도구, 기록, 헤더 또는 계정 데이터를 사용하지 마십시오. 네트워크 통화는 재시도, 리디렉션 및 64 KB 응답 제한 없이 공급자 아웃바운드 가드를 통과합니다. `combo-model` 호출은 스트리밍이 아니며, 도구가 필요 없으며, `temperature: 0` 예산이 256개입니다. 결정 호출 내에서 시작된 결정은 거부됩니다.

**실패 행동** 페일오픈(fail-open): 모든 실패는 `rules` 결정으로 해결되고 이유는 `decision(<decider>): fallback (<reason>)` 로 읽혀지며, `<reason>` 는 `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` 또는 `no_user_text` 중 하나입니다. 시간 초과, HTTP 오류 또는 네트워크 오류가 발생하면 30초 동안 엔드포인트를 건너뜁니다. 성공적인 선택은 `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)` 읽습니다. URL, 키, 프롬프트 또는 업스트림 본문이 로그에 도달하지 않습니다.

콤보 빌더는 라우터 전략이 `decision` 일 때 생성된 설명을 자리 표시자로 표시하고** 테스트 결정** 저장되지 않은 설정(동일 플래그)으로 `POST /api/combos/decision-preview` 한 번 호출하는 버튼입니다.

**언제 사용하나요?** : 특별히 Nadir이 아닌 선택한 분류자가 요청별로 계층을 선택하려는 혼합 난이도 트래픽입니다.

**별명** : `decision` (별칭 없음)

---

### 맞춤형 라우터 전략

공개 API 통해 자신만의 `RouterStrategy` 구현을 등록할 수 있습니다.

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

그런 다음 사용하십시오.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### 라우터 전략 선택 가이드

| 사용 사례        | 전략        | 이유                                     |
| ---------------- | ----------- | ---------------------------------------- |
| 균형 잡힌 작업량 | `rules`     | 기본 — 모든 요소를 고려합니다.           |
| 비용 최소화      | `cost`      | 항상 최저가를 고른다                     |
| 대기 시간 최소화 | `latency`   | 가장 빠르고 신뢰할 수 있는 제공업체 선택 |
| 엄격한 SLOs      | `sla-aware` | p95/error/cost 임계값으로 필터링         |
| 다단계 채팅      | `lkgp`      | 세션 고정성                              |
| 혼합 난이도      | `nadir`     | 프롬프트별로 모델 계층을 선택합니다.     |
| 자체 분류기      | `decision`  | 결정자가 모델을 선택합니다.              |

SLA 인식 필드:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## 작업 적합도

6가지 작업 유형(`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`)에 걸쳐 30개 이상의 모델에 점수가 부여됩니다. 와일드카드 패턴도 지원합니다(예: `*-coder` → 높은 코딩 점수).

## 자동차 변형 요약

`autoPrefix.ts` 의 `AutoVariant` 선언합니다.** 7가지 가치** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). 베어 `auto` 가 있는 Together ( `parseAutoPrefix()` 에 의해 `variant: undefined` 으로 처리됨)와 두 개의 평면 계층 오버레이 `auto/subscription` 및 `auto/thrifty` ( `builtinCatalog.ts` 의 `FLAT_TIER_OVERLAY_IDS` )에는 다음이 있습니다.** 10 플랫 모델 IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

그 외에도 `auto/<category>[:<tier>]` 구성, 모델 계열 IDs (예: `auto/claude-opus`) 및 `builtinCatalog.ts` 의 `auto/best-*` / `auto/pro-*` 별칭도 해결됩니다.

## 티어가 Auto-Combo에 적용되는 방식

16개 요소로 구성된 점수 산정 함수(`open-sse/services/autoCombo/scoring.ts`)는 티어
소속 여부를 `tierPriority`(0.0476)와 `tierAffinity`(0.0476)라는 두 가지 신호로 취급합니다. 전체
`DEFAULT_WEIGHTS` 집합은 위의 표준 [점수 산정 요소 표](#how-it-works-persisted-auto-combos)를
참조하세요. 팩별 재정의(ship-fast/cost-saver/quality-first/
offline-friendly)는 "팩별 가중치 프로필" 표에 나와 있습니다.

티어만으로는 **Tier 1이 먼저 사용되도록 강제되지 않습니다**. Tier 1의 지연 시간이 길거나
비용 대비 품질이 최적이 아닌 경우 Tier 2가 선택됩니다. 티어 순서를 강제하려면 콤보
전략 `priority`를 사용하고 공급자를 티어별로 정렬하세요.

Tier 1(구독)을 강하게 선호하려면 `tierPriority` 가중치를 높이세요.

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

티어 정의와 공급자 분류는 [`docs/guides/TIERS.md`](../guides/TIERS.md)를 참조하세요.

## 테스트 및 적용 범위

### 결정적 라우팅 결정 행렬(`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` 라우팅을 증명합니다** 결정** 공개 전략 중 모의 업스트림을 사용하여 실제 콤보 파이프라인을 통해 엔드투엔드를 다루고 있습니다. 보장 내용은 다음과 같습니다:

- 22개의 공개 `ROUTING_STRATEGY_VALUES` 전략 중 18개(순서, 가중치, 비용, 컨텍스트, 융합 등) `quota-weighted`, `cache-optimized`, `pipeline` 및 `jev` 행렬에 의해 실행되지 않으며 자체 단위 테스트에 의존합니다.
- `quota-share` (내부) 종단 간: 실제 `selectQuotaShareTarget` 솔기(`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`)를 통한 DRR 공정성 + 포화 우선 순위 해제.
- 모든 대상 수에 대한 `context-relay` 범용 핸드오프 적용 범위.

이 제품군은 `--test-concurrency=1` 및 `--test-force-exit` 와 함께 CI (`test:integration` 작업)에서 실행되므로 결정적이며 라이브 자격 증명이 필요하지 않습니다.

### 게이트 라이브 연기( CI — 실제 공급자의 NOT )

| 명령                                   | 기능                                                                             |
| :------------------------------------- | :------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | `RUN_COMBO_LIVE=1` 사용한 프로세스 내 실제 라우팅; 라이브 OmniRoute DB 의 스냅샷 |
| `npm run test:combo:live:vps`          | 라이브 OmniRoute 서버에 대한 HTTP 호출( `COMBO_LIVE_BASE_URL` 설정)              |
| `npm run test:combo:live:vps:failover` | 의도적인 장애 조치 시나리오에서도 마찬가지입니다.                                |

이러한 스모크 테스트는 실제 와이어 경로(콤보 → 제공자 → 완료)를 실행합니다. 라이브 자격 증명과 VPS 액세스가 필요하기 때문에 의도적으로 CI 에서 제외됩니다.

---

## 파일

| 파일                                                      | 목적                                                                                          |
| :-------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16요인 채점 함수, `DEFAULT_WEIGHTS`, 풀 표준                                                  |
| `open-sse/services/autoCombo/taskFitness.ts`              | 모델 × 작업 피트니스 조회                                                                     |
| `open-sse/services/autoCombo/engine.ts`                   | 선택논리, 산적, 예산상한                                                                      |
| `open-sse/services/autoCombo/selfHealing.ts`              | 제외, 프로브, 인시던트 모드                                                                   |
| `open-sse/services/autoCombo/modePacks.ts`                | 6가지 중량 프로필(빠른 배송, 비용 절감, 품질 우선, 오프라인 친화적, 신뢰성 우선, 카오스 모드) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` 접두사 파서 + 6 변형                                                                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 라이브 연결을 통해 메모리 내 `AutoComboConfig` 구축                                           |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 공급자 레지스트리를 조롱하기 위한 테스트 후크                                                 |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22개 전략)                                                         |
| `src/sse/handlers/chat.ts`                                | 통합: 자동 접두사 단락                                                                        |
