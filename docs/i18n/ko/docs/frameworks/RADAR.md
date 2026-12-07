# Radar Free-Model Catalog (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **진실의 원천:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **호스팅 서비스 증거 범위:** 여기에 설명된 서버 측 규칙은
> 2026-09-01에 정확한 리비전
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`의 의도적으로 비공개된 Radar 서버를 대상으로 검증되었습니다. 해당 구현은
> 이 OSS 저장소에 배포되지 않으며, 호스팅 제공 여부는 별도의 운영 상태로 유지됩니다.

Radar는 릴리스 기준선(
`open-sse/config/freeModelCatalog.data.ts`의 `FREE_MODEL_BUDGETS`) 위에 서명되고 최신 상태로 선별된 무료 모델
카탈로그를 덧씌우는 **선택적 애드온**입니다. 무료 티어 환경은 릴리스 주기보다 빠르게 변화하기 때문에
존재합니다 — 제공업체는 릴리스와 릴리스 사이에 무료 할당량을 추가하거나 축소하거나 중단하며, 기준선 카탈로그는 새 버전이 출시될 때만
새로 고칠 수 있습니다.

릴리스 카탈로그는 GitHub 스타 없이도 사용할 수 있습니다. Radar는 읽기 시점에 제한과
상태를 새로 고치며, 릴리스 사이에 새로 발견된 모델을 추가할 수 있습니다. 운영자는 모델을 로컬에서 숨기거나
복원할 수 있습니다. [읽기 시점 오버레이 병합 규칙](#read-time-overlay-merge-rules)을 참조하세요.

---

## 배송 상태

| 영역            | 클라이언트 동작                                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 서명된 카탈로그 | `RADAR_ENABLED`가 Radar를 노출합니다. 옵트인하면 Ed25519 검증, 로컬 캐싱 및 읽기 시 모델 재정의를 사용하여 서버 측 다운로드를 시작합니다. |
| 추천 링크       | 별도로 서명된 피드가 자체 새로 고침 일정에 따라 고정 링크와 캠페인을 제공합니다.                                                          |
| 프로모션        | 서명된 피드가 프로모션 페이지를 제공합니다. 카드에는 금액, 조건, 날짜 및 검증 상태가 표시됩니다.                                          |
| 인텔            | 별도의 서명된 피드가 순위, 카탈로그 최신 상태 및 카탈로그 변동을 제공합니다. 캐시를 사용할 수 있으면 Radar 페이지에서 Intel로 연결됩니다. |
| CLI             | `omniroute radar status` 및 `omniroute radar sync` 명령은 로컬 API를 사용합니다.                                                          |

---

## 공개 공지 리더

일반 공지 리더는 Radar 기능 플래그와 별개입니다. 대시보드 홈과 변경 로그 뷰어는
`src/shared/utils/releaseNotes.ts`의 `NEWS_JSON_URL`을 통해 저장소의 공개 `news.json`을 일반
`GET` 요청으로 가져옵니다. Radar 설정, 프롬프트, 공급자 구성, 사용량 기록 또는 로컬 해제 상태는
전송하지 않습니다.

`news.json`은 `parseNewsPayload()`로 구현된 폐쇄형 v2 스키마를 사용합니다.

- `schemaVersion: 2` 및 제한된 `items[]` 컬렉션
- 안정적이고 고유한 공지 `id` 값
- 명시적인 `active` 및 ISO `publishedAt` 필드
- 필수 영어 문구와 선택적 지역화 문구
- 선택적 무자격 증명 HTTPS 링크 및 허용 목록에 포함된 아이콘
- 최신 활성 항목 우선 선택, 영어로의 로캘 대체, ID별 로컬 해제

파서는 이전의 단일 `{ active, title, message, ... }` 형식을 일시적으로 허용하므로, 이전 포크도
변경 로그 뷰가 깨지지 않은 상태로 마이그레이션할 수 있습니다. 유효하지 않은 피드는 동작하지
않습니다. Radar 출시 항목은 `active: false`로 제공되며, 이를 `true`로 변경하는 작업은 병합 및
배포 후 별도로 수행하는 릴리스 작업입니다. 이 작업은 `RADAR_ENABLED` 또는 독립적인 피드 동기화
옵트인 설정을 변경하지 않습니다.

### 심각도 및 만료(v3, 옵트인)

`ANNOUNCEMENT_SEVERITY_ENABLED` 기능 플래그가 켜져 있을 때(기본값은 꺼짐), 리더는
`src/shared/utils/releaseNotes.ts`의 `NEWS_V3_JSON_URL`에 해당하는
`public/announcements/v3.json`에 게시된 동일 채널의 v3 표현도 이해합니다. 플래그가 꺼져 있으면
대시보드는 위와 정확히 동일하게 `news.json`만 읽으며 v3 파일을 요청하지 않습니다.

`parseSeverityNewsPayload()`는 폐쇄형 v3 스키마를 검증합니다.

- `schemaVersion: 3`, v2와 동일한 항목 필드에 더해 `info`, `warning` 또는 `critical` 중 하나인 필수
  `severity`와 선택적 `expiresAt`(ISO 날짜-시간이며 `publishedAt` 이후)
- `critical` 항목에는 `expiresAt`이 반드시 있어야 합니다. 차단 모달은 없으며, critical 항목은
  강조 표시되고 해제할 수 있는 배너입니다.
- v2와 동일한 제한: 고유한 id, 무자격 증명 HTTPS 링크, 허용 목록에 포함된 아이콘, 필수 영어 문구

읽기 규칙(`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3 요청은 바이트 제한(64 KiB)과 시간 제한(5 s)이 적용된 무자격 증명 `GET` 요청입니다.
- 유효한 v3 피드는 비어 있더라도 권위 있는 피드로 간주되므로, v3에 게시된 철회로 인해 v2 항목이
  다시 표시되지는 않습니다. v3 파일을 사용할 수 없거나, 크기가 초과되었거나, 유효하지 않으면
  `news.json`으로 대체됩니다.
- v2와 이전의 단일 형식은 기존 동작을 유지하며 `info`로 읽힙니다.
- 항목은 `publishedAt <= now < expiresAt`인 동안 표시됩니다. 대시보드는 다음 게시 또는 만료 시점
  (`nextNewsTransitionMs()`)에 다시 평가하므로, 시간 제한이 있는 공지는 새로 고침이나 새 요청 없이도
  열린 페이지에서 사라집니다.
- 홈에는 해제된 id를 건너뛰고 심각도, 그다음 날짜순으로 정렬한 공지 하나가 표시됩니다(해제 상태는
  id별로 유지됨). 변경 로그 뉴스 탭은 시간순을 유지하며 각 항목의 심각도를 표시합니다.

v3 파일은 `news.json`과 동일한 id 및 활성화 상태를 유지해야 합니다(Radar 항목은 계속
`active: false`임). `tests/unit/news-feed-contract.test.ts`에서 이를 고정해 검증합니다.

---

<a id="flag-radar_enabled-default-off"></a>

## 플래그: `RADAR_ENABLED` (화면은 기본적으로 활성화되고 동기화는 선택 사항)

`RADAR_ENABLED` 기능 플래그는 기본적으로 Radar 화면을 표시합니다
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, category `policies`,
`defaultValue: "true"`). 피드 다운로드에는 별도의 동의가 필요합니다.

**플래그가 명시적으로 꺼진 경우:**

- Radar API 읽기 및 쓰기는 인증 전에 `404`를 반환하며, 로컬 모델 상태 엔드포인트도 포함됩니다.
- Radar 카탈로그, 콤보, 오퍼 및 Intel 페이지는 `notFound()`를 렌더링합니다.
  Guided setup은 공급자를 로드하려고 할 때 플래그가 비활성화되었다는 메시지를 표시합니다.
- `getRadarCatalog()` (`src/lib/radar/index.ts`)는 변경되지 않은 기준 데이터를 반환합니다 —
  항목 수와 각 값이 동일하고, 모든 항목에 `origin: "baseline"`이 태그되며, 피드 캐시는 절대 읽지 않습니다.
- 각 동기화 모듈은 피드 서비스에 연결하기 전에 `{ status: "disabled" }`를 반환합니다.

---

## 데이터 동기화는 별도의 옵트인입니다 — 개인정보 보호 약속

동기화 옵트인은 `radar_settings.opt_in` (`src/lib/db/radar.ts`,
마이그레이션 `136_radar_cache_settings.sql`)에 저장됩니다. `syncRadar()`는 피드 서비스에 연결하기 전에 플래그와 동의를 확인합니다.

```
플래그 꺼짐      → { status: "disabled" }   — 네트워크 호출 없음
옵트인 false     → { status: "opt_out" }    — 네트워크 호출 없음
```

옵트인하기 전에는 스케줄러가 유휴 상태로 유지되고, 카탈로그는 릴리스 기준선을 제공하며, 피드 리더는 캐시된 데이터와 메타데이터를 제공하지 않습니다.

플래그와 옵트인이 모두 켜져 있으면 서버 측 동기화가 HTTPS를 통해 게시된 Radar 피드를 다운로드합니다. 카탈로그 요청에는 `x-omniroute-radar-schema: 2`를 사용합니다. 셀프 호스트 운영자는 스키마 헤더를 생략하는 클라이언트를 위해 별도로 서명된 v1 아티팩트를 게시할 수 있습니다.

피드 서비스에는 소스 IP가 표시됩니다. [Star unlock](#star-unlock)을 승인하면 OmniRoute는 별표 표시 여부를 확인하기 위한 목적으로만 GitHub 토큰을 Radar에 보냅니다. 각 카탈로그, 프로모션, 오퍼 또는 Intel 동기화 때 GitHub 사용자 ID와 로그인 정보가 포함된 저장된 패스를 전송합니다. 상태 확인 및 추천 요청에는 패스가 포함되지 않습니다.

Radar 동기화는 프롬프트, 응답, 대화, 제공자 자격 증명, 모델 트래픽, 가동 시간, 지연 시간 또는 로컬 제공자 구성을 절대 전송하지 않습니다. OmniRoute는 각 피드 응답을 캐시하기 전에 페이로드를 확인합니다. [보안 모델](#security-model)을 참조하세요.

스케줄러는 대략 하루에 한 번 카탈로그, 레거시 오퍼 및 Intel을 확인합니다. 이러한 피드에서는 버전이 일치할 경우 캐시된 페이로드를 교체하지 않고 `fetchedAt`을 갱신할 수 있습니다. 추천 및 프로모션의 최신성 유효 기간은 6시간입니다. 추천은 읽을 때 새로 고칠 수도 있습니다. 동기화를 끄면 서명된 피드 캐시, 별표 패스 및 GitHub 토큰이 삭제됩니다. 로컬 모델 재정의는 유지됩니다.

---

## 옵트인 전에 표시되는 액세스 및 안전 규칙

비활성 대시보드에는 옵트인
버튼을 누르기 전에 동기화 액세스 및 개인정보 보호 규칙이 표시됩니다. 피드 서버의 액세스 규칙은 [별표 잠금 해제](#star-unlock)를 참조하세요.
종료 날짜가 있는 프로모션은 피드에 포함된 시간에 만료됩니다.

---

## 엔드투엔드 활성화 및 안내 설정

1. `/dashboard/radar`를 열고 **카탈로그를 최신 상태로 유지**를 선택하거나, `/dashboard/free-tiers`에서 실시간 업데이트를 수락합니다. 두 작업 모두 `POST /api/radar/settings` 및 `{ optIn: true }`를 사용하여 동의를 저장합니다.
2. 페이지에서 카탈로그를 동기화하도록 두거나 **지금 동기화**를 선택한 다음, 표시된 버전과 가져온 시간을 확인합니다. 인증된 `GET /api/radar/status`는 각 피드의 옵트인 상태와 캐시 상태를 표시합니다. `POST /api/radar/sync-all`을 사용하면 모든 피드를 새로 고칠 수 있습니다.
3. `/dashboard/radar/setup?provider=<provider>`를 열고 제공업체의 설정 가이드를 따릅니다. Providers 대시보드를 통해 연결을 저장하고 Radar로 돌아온 다음 **연결 테스트**를 선택합니다.
4. 호환 가능한 제공업체 연결이 활성화되면 `/dashboard/radar/combos`를 엽니다. 제안된 제품군을 검토하고 콤보를 생성합니다.
5. Radar와 설정 페이지를 다시 로드하여 옵트인, 캐시된 카탈로그, 제공업체 연결이 유지되는지 확인합니다.

## 비공개 관리자 패널 링크

`RADAR_ADMIN_URL`은 선택적으로 비용 사이드바 섹션의 사용자에게 표시되는 Radar 항목 바로 뒤에 **Radar Admin ↗**을 추가합니다. 기본값은 의도적으로 설정되어 있지 않습니다. 변수가 설정되지 않았거나 유효하지 않으면 정적 사이드바, 명령 팔레트, 사이드바 사용자 지정 화면에 관리자 항목과 비공개 URL이 표시되지 않습니다.

값은 서버 측에서 확인되며, 관리 인증이 적용된 `GET /api/settings` 응답을 통해 인증된 대시보드 세션에만 전달됩니다. 또는 로컬 로그인 없는 부트스트랩 중 신뢰할 수 있는 루프백 소유자에게만 전달됩니다. CLI, 내부 서비스 및 manage 범위 API 키 인증에는 이 값이 제공되지 않습니다. 브라우저는 외부 링크를 생성하기 전에 응답을 다시 검증하며, 해당 링크는 `noopener noreferrer`를 사용해 엽니다.

자격 증명이 포함되지 않은 HTTPS 터널 또는 tailnet URL을 사용하세요. 일반 HTTP는 `http://127.0.0.1:9351`과 같은 루프백 SSH 포워드에만 허용됩니다. 그 외 스킴, 포함된 자격 증명, 잘못된 URL 및 원격 HTTP 대상은 모두 안전하게 차단되며 탐색 기능은 비활성 상태로 유지됩니다.

---

## 보안 모델

### 정확한 바이트에 대한 Ed25519 서명

피드 페이로드는 Ed25519로 서명됩니다. `verifyFeedBytes()` (`src/lib/radar/verify.ts`)는** 정확한 응답 바이트** 유선 — 통해 수신된 페이로드는 확인 전에 결코 다시 직렬화되지 않으므로 바이트 단위로 다시 인코딩하면 서명 확인을 자동으로 무효화하거나 우회할 수 없습니다. 확인 실패(`invalid_signature`)는 페이로드가 구문 분석되거나 캐시되기 전에 동기화를 중단합니다.

### 고정된 공개 키 + 순환

확인 공개 키는 `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`)에 고정되어 있습니다. 오늘 서명하는 키가 먼저 오고 오프라인 예약 키가 그 뒤에 이미 고정되어 있으므로 순환은 클라이언트 릴리스를 기다리지 않습니다. 피드는 고정된 키가 서명을 수락하는지 확인합니다. 순환 시 새 서명 키는 앞으로 이동하고 캐시된 모든 피드가 다시 서명될 때까지 이전 서명 키는 그대로 유지됩니다. `RADAR_FEED_PUBKEY` 전체 배열을 대체하므로 포크는 예약 키를 상속하지 않습니다.

### 포크 친화적 환경 재정의

두 개의 env var를 사용하면 포크와 셀프 호스팅 업체가 기본 OmniRoute 서비스 — 대신 자체 피드에서 클라이언트를 가리킬 수 있습니다. 아래 [피드를 셀프 호스팅하는 방법을](#how-to-self-host-a-feed) 참조하세요.

| 바르                | 목적                                                                                     |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | 피드 베이스 URL (기본값 `https://radar.omniroute.online`)를 재정의합니다.                |
| `RADAR_FEED_PUBKEY` | 고정된 공개 키(base64-DER SPKI 또는 PEM)를 재정의하여 내장 배열을 이 단일 키로 바꿉니다. |

### 버전 층

`syncRadar()` 다운로드한 카탈로그의 서명된 `version` 캐시된 버전과 비교합니다. `compareVersions()` `YYYY.MM.DD.n` 한 번에 하나의 숫자 구성 요소로 읽습니다. 더 높은 버전이 캐시를 대체합니다. 이전 버전이나 동등한 버전은 `{ status: "stale" }` 반환하고 캐시된 페이로드는 그대로 유지됩니다. 이는 손상되거나 잘못 구성된 피드 엔드포인트가 클라이언트를 이전 페이로드로 롤백하는 것을 방지합니다. 동일한 계층으로 제공되는 동일한 버전은 여전히 `fetchedAt` 갱신합니다.

두 가지 호환 사례가 바닥이나 그 아래에 있는 캐시를 교체합니다.

- `community` 로 제공되는 카탈로그는 버전이 이전인 경우에도 캐시된 `live` 카탈로그를 대체합니다.
- 스키마 v2 카탈로그는 캐시된 스키마 v1 카탈로그를 동일한 버전 및 제공 계층으로 대체합니다.

### 두 개의 날짜와 둘 다 유지되는 이유

캐시된 피드는 두 개의 서로 다른 날짜를 전달하며 이를 혼동하는 것은 두 가지를 모두 유지하는 요점입니다.

| 필드          | 에서 온다        | 답변                                  |
| ------------- | ---------------- | ------------------------------------- |
| `generatedAt` | 서명된 피드 본문 | 몇 살이야?** 데이터** ~이다           |
| `fetchedAt`   | 이 설치의 시계   | 이 설치가 마지막으로 캐시를 확인한 때 |

몇 분 전에 가져온 피드에는 몇 주가 지난 수치가 포함될 수 있으므로 `fetchedAt` 만으로는 오버레이가 현재 위치의 기준선보다 최신인지 여부를 운영자에게 알릴 수 없습니다. 둘 다 `radar_feed_cache` 에 유지되고, `getRadarCatalog().meta` 에 의해 반환되며, `GET /api/radar/status` 에 의해 별도로 보고됩니다. `generated_at` 열이 존재하기 전에 캐시된 행(마이그레이션 163)은 가져오기 시간을 빌리는 대신 `null` — 알 수 없음이 알 수 없는 상태로 유지되므로 다시 읽습니다. `radar_referrals_cache` 마이그레이션 142 이후 자체 `generated_at` 유지했습니다.

위 버전은 날짜가 아닌 `version` 비교합니다.

대시보드에 `Last fetched` 표시됩니다. 제안 및 인텔 캐시는 `fetchedAt` 만 저장하므로 `GET /api/radar/status` 의 항목은 `generatedAt` 생략합니다.

### 스키마 검증

다운로드된 바이트는 `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, Zod 스키마)에 대해 구문 분석되고 검증됩니다.** ~ 후에** 서명 확인. 스키마 불일치로 인해 `{ status: "invalid_schema" }` 반환되고 캐시는 그대로 유지됩니다. 캐시된 페이로드는 읽기(`getRadarCatalog()`)마다 다시 방어적으로 재검증됩니다. — 손상되거나 직접 편집된 캐시 행은 제공되지 않고 기준선으로 돌아갑니다.

### 응답 크기 한도(10 MB)

`syncRadar()`** 10 MB 하드캡** 피드 응답 본문 — 에서 서명된 피드는 KB 규모의 JSON 문서이므로 이 문서를 지나면 합법적인 카탈로그가 아닌 잘못 구성되거나 적대적인 `RADAR_FEED_URL` (또는 업스트림 제공 쓰레기)를 가리킵니다. 집행은 두 가지 계층으로 구성됩니다.

1. 헤더가 이미 한도를 초과하는 값을 선언하면 `Content-Length` 실행 전 검사는 본문 읽기를 완전히 건너뜁니다.
2. 본문을 읽는 동안 누계 검사를 수행하면 `Content-Length` 없거나 헤더 자체로는 절대 신뢰할 수 없는 실제 크기 — 과소평가하는 경우에도 캡이 적용됩니다. 누적된 청크를 연결하면 이후 Ed25519 서명 확인에 필요한 정확한 바이트가 보존됩니다.

한도를 초과하면 다른 모든 동기화 실패(`invalid_signature`, `invalid_schema`, `stale`)와 동일한 비파괴 패턴에 따라 `{ status: "too_large" }` 반환되고 캐시는 그대로 유지됩니다.

---

## 호스팅 및 피드 계약

공식 Radar 호스트는 정적 사이트입니다. 서명된 JSON 파일을 게시하고 해당 콘텐츠에 대해 요청별로 결정을 내리지 않습니다. OmniRoute 피드를 구문 분석하거나 캐시하기 전에 정확한 응답 바이트에 대해 Ed25519 서명을 확인합니다. [보안 모델을](#security-model) 참조하세요.

피드 호스트는 이러한 요청에 응답합니다. 카탈로그만 필요합니다.

| 요구                        | OmniRoute 읽는 내용                                            |
| --------------------------- | -------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | 서명된 자유 모델 카탈로그입니다.                               |
| `GET /v1/referrals/latest`  | 서명된 추천 링크 피드.                                         |
| `GET /v1/promotions/latest` | 서명된 프로모션 피드입니다.                                    |
| `GET /v1/offers/latest`     | 서명된 레거시는 피드를 제공합니다.                             |
| `GET /v1/intel/latest`      | 서명된 인텔 피드.                                              |
| `GET /health`               | `starGate` 의 스타 게이트 상태. 이 응답은 서명되지 않았습니다. |

계약은 세 개의 헤더를 사용합니다.

| 헤더                         | 방향          | 계약                                                                                       |
| ---------------------------- | ------------- | ------------------------------------------------------------------------------------------ |
| `x-omniroute-feed-signature` | 응답          | 서명된 모든 피드에 있는 정확한 본문 바이트의 Base64 Ed25519 서명입니다.                    |
| `x-omniroute-feed-tier`      | 응답          | 호환성 레이블. [계층을](#tiers-community-and-live) 참조하세요.                             |
| `x-omniroute-radar-schema`   | 카탈로그 요청 | OmniRoute `2` 보냅니다. 공식 호스트는 파일이 있든 없든 동일한 스키마 v2 파일을 제공합니다. |

### 버전 및 출판 주기

공식 출판사는 UTC 출판 분으로부터 `version` 카탈로그를 파생시킵니다. 형식은 `YYYY.MM.DD.n` 입니다. 여기서 `n` 는 100에 UTC 자정 이후 경과된 분을 더한 값입니다. 나중에는 더 높은 버전이 제공되므로 카탈로그 데이터가 변경되지 않은 경우에도 각 출판물이 [버전 층을](#version-floor) 전달합니다. 공식 호스트는 하루에 한 번 이상 게시합니다.

옵트인 후 OmniRoute 매시간 캐시의 수명을 확인합니다. 24시간 후에 카탈로그, 기존 제품 및 Intel을 다시 다운로드합니다. 추천 및 프로모션의 유효 기간은 6시간입니다.

### 추가 카탈로그 필드

`totals.rowSum`, `totals.socialGatedTokensPerMonth` 및 `priceReference` 카탈로그에 선택적으로 추가됩니다. 그 중 하나가 유효성 검사에 실패하면 클라이언트는 이를 없는 것으로 간주하고 여전히 피드를 수락합니다. `priceReference` 는 두 개의 양수 `yearlyUsd` 및 `lifetimeUsd` 와 `YYYY-MM-DD` 형식의 `checkedAt` 날짜를 포함하는 객체입니다.

### 게이트가 있는 행

공식 게시자는 월별 할당이 없는 `gates` a `budget.kind` of `rate_only` 를 나열하는 카탈로그 행을 제공합니다. 제한 할당량을 알고 있는 경우 행은 이를 `gatedTokensPerMonth` 에 별도로 전달하며 선택 사항인 `gatedPoolId` 포함합니다. OmniRoute 행에 `new-accounts-only` 이외의 게이트가 있는 경우에만 해당 양을 사용합니다.

---

## 계층: `community` 및 `live`

정적 호스트는 피드당 하나의 서명된 파일을 게시합니다. 피드를 가져올 수 있는 모든 클라이언트는 동일한 콘텐츠를 받습니다. 계층은 호환성 레이블입니다. 호스트는 카탈로그 및 추천과 함께 `community` 보내고 프로모션, 레거시 제안 및 Intel과 함께 `live` 보냅니다. 카탈로그 스키마는 여전히 두 값을 모두 허용합니다.

별표 시행이 활성화된 경우 스타 게이트 피드에 대한 요청에는 유효한 패스가 필요합니다. 서비스가 유효한 패스가 부족하여 요청을 거부하는 경우 sync는 `star_required` 반환하고 기존 캐시를 유지할 수 있습니다.

### OmniRoute 서비스 계층을 읽는 방법

제공되는 계층은 `x-omniroute-feed-tier` 응답 헤더에서 나옵니다. 공식 호스트에서 서명된 카탈로그 본문은 `live` 이고 헤더는 `community` 입니다. OmniRoute 헤더를 신뢰합니다.

카탈로그 및 추천의 경우 `parseServedTierHeader()` `community` 또는 `live` 허용합니다. 헤더가 없거나 유효하지 않은 경우 카탈로그 리더는 서명된 본문의 `tier` 필드를 사용하고 참조 리더는 `community` 사용합니다. OmniRoute 확인된 값을 캐시하고 대시보드에 표시합니다.

프로모션에는 헤더에 `live` 필요하며 다른 값에 대해서는 `wrong_tier` 반환합니다. 레거시 제품과 인텔은 헤더를 읽지 않습니다. 서명된 피드를 수락하면 `live` 저장합니다.

---

## 별 잠금 해제

피드의 `GET /health`는 `mode`(`off` 또는 `enforce`)와 `enforceAfter`(타임스탬프 또는
`null`)를 포함한 `starGate`를 보고합니다. 현재 게이트는 `off` 상태입니다. 피드 서버가
`mode`를 `enforce`로 설정하고 `enforceAfter` 타임스탬프에 도달한 경우에만 액세스가
변경됩니다. `enforceAfter`를 `null`로 설정하면 즉시 적용이 시작됩니다.

적용이 시작되면 실시간 카탈로그 업데이트, 프로모션, 오퍼 및 Intel을 이용하려면
[OmniRoute GitHub 저장소](https://github.com/cheaper-inference/OmniRoute)에 별을
눌러야 합니다. 공개 페이지, 카탈로그 총계 및 방법론, 추천, 피드 상태는 별을 누르지
않아도 이용할 수 있습니다. 출시 카탈로그도 계속 이용할 수 있습니다. 라우팅,
`/v1/models` 및 `auto`는 출시 카탈로그를 사용합니다.

### 승인 및 확인

1. 잠금 해제 카드가 나타나면 Radar 또는 Free Tiers 대시보드에서 **GitHub로 잠금
   해제**를 선택합니다. 터미널에서 `omniroute radar star`를 실행합니다.
2. 표시된 코드를 [github.com/login/device](https://github.com/login/device)에 입력하고
   디바이스를 승인합니다. GitHub 디바이스 플로우는 OAuth 스코프를 요청하지 않습니다.
3. OmniRoute가 토큰을 Radar 피드 서버로 보냅니다. Radar가 별을 확인하고 서명된 패스를
   반환합니다. 확인에 성공하고 동기화가 활성화되어 있으면 대시보드가 동기화를 다시
   시도합니다. Radar가 별을 찾지 못하면 저장소에 별을 누른 다음 **다시 확인**을
   선택하거나 `--recheck`를 사용하여 저장된 토큰을 재사용합니다.

OmniRoute는 코드를 요청하기 위해 `POST https://github.com/login/device/code`를 호출하고,
토큰을 폴링하기 위해 `POST https://github.com/login/oauth/access_token`을 호출합니다.
Radar는 피드 서버에서 저장소 별 확인을 처리합니다. 동기화 중에 OmniRoute는 패스가
만료될 때가 가까워졌거나 피드에서 만료되었다고 보고한 후 패스를 갱신하려고 합니다.

### 저장 및 제거

OmniRoute는 로컬 SQLite `radar_settings` 테이블에 패스, GitHub 토큰, 로그인 정보 및
패스 만료 시간을 저장합니다. `STORAGE_ENCRYPTION_KEY`가 구성되어 있으면 저장된
상태에서 패스와 토큰을 암호화합니다. 해당 키가 없으면 이를 평문으로 저장합니다.
피드 서버는 토큰이나 패스를 영구 저장하지 않습니다.

승인을 제거하려면 `omniroute radar star --forget`을 실행하거나 인증된
`DELETE /api/radar/star`를 대시보드로 보냅니다. 두 방법 모두 저장된 패스와 토큰뿐
아니라 로그인 정보와 패스 만료 시간을 삭제합니다. Radar 동기화를 끄면 이 정보도
삭제됩니다.

### CLI 옵션

| 옵션        | 동작                                                               |
| ----------- | ------------------------------------------------------------------ |
| `--status`  | 현재 잠금 해제 상태를 표시합니다.                                  |
| `--forget`  | 로컬 승인을 삭제합니다.                                            |
| `--recheck` | 저장된 토큰으로 별을 다시 확인합니다.                              |
| `--json`    | 결과를 JSON으로 기록합니다. 디바이스 프롬프트는 stderr로 보냅니다. |

호출할 때마다 `--status`, `--forget` 또는 `--recheck` 중 하나를 사용합니다.
`--json`은 이 옵션 중 어느 것이든 함께 사용할 수 있습니다.

### 로컬 대시보드 라우트

이 라우트는 인증과 활성화된 `RADAR_ENABLED` 플래그가 필요합니다.

| 메서드   | 라우트                    | 동작                                               |
| -------- | ------------------------- | -------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | 디바이스 승인을 시작하고 사용자 코드를 반환합니다. |
| `POST`   | `/api/radar/star/poll`    | 승인을 폴링하고 별을 확인합니다.                   |
| `POST`   | `/api/radar/star/recheck` | 저장된 토큰을 사용하여 별을 확인합니다.            |
| `DELETE` | `/api/radar/star`         | 저장된 승인을 삭제합니다.                          |

## 읽기 시점 오버레이 병합 규칙

`applyFeed()` (`src/lib/radar/applyFeed.ts`)는 `getRadarCatalog()` 내부의 **읽기 시점**에 캐시된 피드를 정적 기준선 **위에** 병합합니다. 기준선 배열(`FREE_MODEL_BUDGETS`)은 절대 변경되지 않으며, 호출할 때마다 새로운 `MergedEntry[]`가 계산됩니다.

우선순위 순서에 따른 네 가지 규칙은 다음과 같습니다.

1. **피드는 로컬 재정의를 절대 덮어쓰지 않습니다.** 필드별로, 운영자가 항목의 필드를 사용자 지정한 경우(`localOverrides` 맵, `provider:modelId`를 키로 사용), 해당 특정 필드에 대한 피드의 값은 건너뜁니다. 운영자의 값이 우선합니다.
2. **`enabled: false`는 출처 정보와 함께 항목을 비활성화합니다.** 항목을 끄는 피드 항목은 병합 결과에 `enabled: false`와 `disabledBy: "radar"`를 설정하므로, UI에서 항목이 사용 가능 상태에서 비활성화 상태로 변경된 이유를 설명할 수 있습니다.
3. **피드에 없는 사용자가 추가한 항목은 유지됩니다.** 기준선에만 존재하거나 로컬에서 추가되었고 대응하는 피드 항목이 없는 항목은 변경 없이 그대로 전달됩니다.
4. **삭제 표시된 항목은 절대 다시 생성되지 않습니다.** 운영자가 항목을 명시적으로 삭제한 경우(`tombstones` 집합), 이후 버전에서 피드가 해당 `provider:modelId`를 다시 추가하더라도 항목이 복원되지 않습니다.

편집 가능한 필드와 삭제 표시는
`radar_local_model_state`(마이그레이션 `153_radar_local_model_state.sql`)에 저장됩니다. 공개 DB 어댑터(`src/lib/db/radar.ts`)는 해당 행을 `applyFeed()`에서 사용하는 `localOverrides` 맵과 `tombstones` 집합으로 변환합니다. 프로덕션의 `getRadarCatalog()`는 플래그, 캐시 및 스키마 게이트를 통과한 후 이 상태를 로드합니다. 운영자가 편집할 수 있는 항목은 `displayName`과 `enabled`뿐입니다. 제공자/모델 식별자, 피드 출처 정보, 할당량, 기능, 서비스 약관(ToS), 설정 데이터는 이 인터페이스를 통해 기록할 수 없습니다.

대시보드는 네 가지 로컬 작업을 제공합니다.

- **편집**은 로컬 표시 이름과 활성화 상태를 변경합니다.
- **로컬 변경 사항 재설정**은 삭제 표시를 변경하지 않고 두 편집 가능 필드를 모두 지웁니다.
- **숨기기**는 삭제 표시를 생성하므로 이후 피드 업데이트에서 행을 다시 만들 수 없습니다.
- **복원**은 삭제 표시를 제거하며, 별도로 저장된 재정의가 있으면 계속 적용됩니다.

피드의 `enabled: false`는 안전을 위한 예외로 유지됩니다. 오래된 로컬 `enabled: true`보다 우선하고, 병합된 항목을 비활성화된 상태로 유지하며, `disabledBy: "radar"`를 기록합니다.

카탈로그 발행에서는 `schemaVersion: 2`를 사용합니다. `contextWindow`와 `tools`, `vision`, `thinking` 각각은 독립적으로 `number | null` / `boolean | null`이며, `null`은 알 수 없음을 의미하고 `false`는 D16에서 확인된 공식 제공자 소스가 해당 기능이 없다고 명시적으로 말하는 경우를 의미합니다. 내부 OmniRoute 레지스트리/모델 사양 플래그는 피드 사실로 직접 승격되지 않습니다. 클라이언트는 여전히 v1 스냅샷을 허용합니다. 이전 빌더는 부재를 나타내는 자리 표시자로 `false`를 사용했으므로 v1의 `false`는 알 수 없음으로 정규화되고, v1의 `true`는 사실로 유지됩니다. 알 수 없는 스키마 버전은 안전하게 거부되며 마지막으로 유효한 캐시는 계속 사용할 수 있습니다. null이 아닌 컨텍스트/기능을 가진 모든 v2 모델은 자격 증명이 필요 없는 HTTPS `metadataEvidenceUrls[]`를 포함해야 합니다. 그렇지 않으면 스키마 검증이 실패하고 캐시가 교체되지 않습니다. 카탈로그 테이블은 세 상태를 각각 `✓`, `✕`, `?`로 표시합니다.

### 안내형 조합 및 MCP 액세스

확인된 `familyId` 값은 읽기 시점 오버레이 이후에도 유지되며 순수
`buildRadarComboSuggestions()` 모듈(`src/lib/radar/comboSuggestions.ts`)을 구동합니다. 하나의 패밀리는 서로 다른 제공자가 두 곳 이상 활성 연결을 보유하고 정확히 선별된 모델 ID를 제공하는 경우에만 추천됩니다. 비활성화된 모델, 비활성 제공자, 누락된 모델 ID, 단일 항목 패밀리, 모호한 별칭/접두사 일치는 안전하게 거부됩니다. 추천에는 기존 `priority` 전략이 사용되며, 반복되는 월간 할당량이 가장 큰 항목부터 정렬됩니다. UI는 `POST /api/combos`를 통해서만 이를 생성합니다.

안내형 UI는 `/dashboard/radar/combos`에 있습니다. 이 UI는 로컬
`GET /api/radar/catalog` 및 `GET /api/combos/builder/options` 엔드포인트만 읽습니다. Radar 동기화를 실행하거나, 제공자 자격 증명을 읽거나, 조합 데이터베이스에 직접 기록하지 않습니다.

MCP 클라이언트는 `omniroute_radar_catalog`(`read:radar`)를 사용하여 동일한 로컬 프로젝션을 읽을 수 있습니다. 선택적 `provider`, `familyId`, `enabledOnly` 필터는 로컬 `GET /api/radar/catalog`를 한 번 읽은 후 평가됩니다. 폐쇄형 출력에는 카탈로그 메타데이터와 제공자/모델, 표시 이름, `familyId`, 할당량, 기능, 활성화 상태, 출처 및 `disabledBy`가 포함됩니다. 설정 URL, 단계, 연결, 이메일 주소, 키 및 추천인 데이터는 반환되지 않습니다. 이 도구는 읽기 전용이며 `/api/radar/sync`를 호출하지 않습니다.
캐시된 피드가 설치된 카탈로그보다 오래된 경우 `meta.olderThanRelease`는 `true`가 되며, 이 도구는 로컬 재정의와 삭제 표시를 적용한 설치된 카탈로그의 모델을 반환합니다.

### 출처 표시

병합된 모든 항목에는 UI가 배지로 표시하는 `origin` 필드가 포함됩니다.

- `"baseline"` — 정적 릴리스 카탈로그에서 변경되지 않은 항목입니다.
- `"radar"` — 하나 이상의 필드가 피드에 의해 새로 고쳐진 항목입니다.
- `"local"` — 운영자가 이 항목에 하나 이상의 로컬 재정의를 적용한 경우입니다(규칙 1에 따라 피드의 내용과 관계없이 로컬 재정의가 항상 피드보다 우선합니다).

---

## 로컬 표면 — 피드 프록시가 아님

아래의 로컬 Radar 라우트 패밀리는 `src/app/api/radar/` 아래의 UI를 지원합니다:

| Route                                 | Method | Purpose                                                                                                              |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | 로컬 캐시의 병합된 카탈로그(`getRadarCatalog()`)를 반환합니다.                                                       |
| `/api/radar/sync`                     | POST   | 서버 측에서 `syncRadar()`를 트리거하고 결과 상태를 반환합니다.                                                       |
| `/api/radar/settings`                 | GET    | `{ optIn }`을 반환합니다.                                                                                            |
| `/api/radar/settings`                 | POST   | `{ optIn: boolean }`에서 옵트인 설정을 지정합니다.                                                                   |
| `/api/radar/referrals`                | GET    | 로컬 캐시의 `{ fixed, campaigns, tier }`를 반환합니다 — 아래 [추천 링크](#referral-links-free-credits)를 참조하세요. |
| `/api/radar/promotions`               | GET    | 로컬 프로모션 캐시의 `{ promotions, meta }`를 반환합니다.                                                            |
| `/api/radar/promotions/sync`          | POST   | 옵트인된 경우 서버 측에서 `syncRadarPromotions()`를 실행합니다.                                                      |
| `/api/radar/promotions/{id}/feedback` | POST   | Radar 동기화에 옵트인된 경우 익명의 `works` 또는 `ended` 투표를 제출합니다.                                          |
| `/api/radar/offers`                   | GET    | 레거시 오퍼 캐시의 활성 항목을 반환합니다.                                                                           |
| `/api/radar/offers/sync`              | POST   | 옵트인된 경우 서버 측에서 `syncRadarOffers()`를 실행합니다.                                                          |
| `/api/radar/intel`                    | GET    | 검증된 로컬 Intel과 해당 캐시 메타데이터를 반환합니다.                                                               |
| `/api/radar/intel/sync`               | POST   | 옵트인된 경우 서버 측에서 `syncRadarIntel()`을 트리거합니다.                                                         |
| `/api/radar/status`                   | GET    | 시크릿 없이 카탈로그, 추천, 오퍼 및 Intel의 읽기 전용 로컬 설정/캐시 상태를 반환합니다.                              |
| `/api/radar/sync-all`                 | POST   | 카탈로그, 추천, 레거시 오퍼, 프로모션 및 Intel의 서버 측 동기화를 실행합니다. 각 피드의 상태를 반환합니다.           |
| `/api/radar/local-model-state`        | GET    | 편집/복원 컨트롤을 위한 영구 오버라이드와 삭제 표시를 나열합니다.                                                    |
| `/api/radar/local-model-state`        | PATCH  | 검증된 `displayName`/`enabled` 오버라이드 필드를 설정하거나 삭제합니다.                                              |
| `/api/radar/local-model-state`        | PUT    | `{ provider, modelId, tombstoned }`로 삭제 표시를 생성하거나 제거합니다.                                             |
| `/api/radar/local-model-state`        | DELETE | 삭제 표시가 있는 경우 이를 유지하면서 편집 가능한 오버라이드 필드를 삭제합니다.                                      |

브라우저는 로컬 OmniRoute 서버와 통신합니다. 피드 다운로드는
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` 및
`intelSync.ts`에서 서버 측으로 실행됩니다.

모든 Radar 엔드포인트는 `RADAR_ENABLED`가 꺼져 있으면 `404`를 반환합니다(위의
[플래그](#flag-radar_enabled-default-off) 참조). 또한 리포지토리 전체의 오류 삭제 규칙
(`docs/security/ERROR_SANITIZATION.md`)에 따라 오류 응답을
`buildErrorBody()`/`sanitizeErrorMessage()`를 통해 라우팅합니다.

### 인증

모든 Radar 엔드포인트는 `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`)를 통한 인증이 필요합니다 — 대시보드 세션 쿠키 또는 관리 범위의
API 키이며, `/api/settings/*`의 나머지 부분을 보호하는 것과 동일한 게이트입니다. 플래그가 꺼진
`404` 확인은 항상 인증 확인 **전에** 실행되므로, `RADAR_ENABLED`가 꺼진 설치 환경은
표면이 존재하지 않는다는 사실을 확인하기 위해 인증을 요구하지 않고 바이트 단위로 동일하게
유지됩니다. 플래그가 켜지면 인증되지 않은 요청은 DB를 읽거나 쓰기 전에 `401`을 받습니다.

`GET /api/free-tier/summary`는 대시보드에서 사용하는 무료 티어 카탈로그를 제공합니다.
현재 Radar 오버레이는 모든 호출자가 사용할 수 있습니다. 현재 오버레이를 사용할 수 없는 경우에는
릴리스 카탈로그가 대체 항목으로 제공됩니다.
기존의 총계와 `perModel`은 `?excludeTosAvoid=1`을 반영합니다. 인스턴스의 사용량과
남은 토큰은 인증된 경우에만 사용할 수 있습니다.

- `source`는 카탈로그의 `kind`(`release` 또는 `radar`), `version`,
  UTC 기준 `generatedAt` 및 `servedAt`을 제공합니다. 릴리스의 경우 `version`은 `null`이며
  `generatedAt`은 릴리스 카탈로그의 큐레이션 날짜입니다.
- `realTokens`는 적격 반복 토큰을 계산하며, 공유 할당량은 한 번만 계산하고 ToS-`avoid` 항목은
  제외합니다. `socialGatedTokens`는 소셜 게이트 뒤에 있는 별도의 총합을 보고합니다. 두 값 모두
  제공된 카탈로그를 사용하며 쿼리 필터와 관계없이 공개 헤드라인 규칙을 적용합니다.
- `rowSum`에는 `row-sum-v1` 메서드, `liveTokens`, `retiredTokens`,
  `totalTokens` 및 `retiredShare`가 포함됩니다. 적격 종료 오퍼를 포함하여 반복 할당량을
  행별로 합산합니다. `rowSumSource`는 피드 또는 릴리스 계산을 식별합니다.
  피드 메서드가 없거나 지원되지 않는 경우 릴리스 계산을 사용합니다. 클라이언트는
  `rowSumSource`가 `source.kind`와 일치할 때만 `realTokens`와 함께 행 합계를 표시해야 합니다.
- 제공된 Radar 피드에 유효한 참조가 포함된 경우 `priceReference`는 `{ yearlyUsd, lifetimeUsd, checkedAt }`입니다.
  그 외에는 `null`입니다. `checkedAt`은 `YYYY-MM-DD` 형식을 사용합니다.
- 각 `perModel` 행에는 제공된 무료 모델 카탈로그에 포함되는지를 나타내는 `inRelease`와
  로컬 레지스트리에서의 제공자 포함 여부를 나타내는 `routable`이 포함됩니다.
- `activePromotions`는 로컬 프로모션 캐시에서 `{ tokens, count, nextExpiry, asOf }`를 보고합니다.
  Radar가 비활성화되어 있거나 캐시를 사용할 수 없으면 `null`입니다.
  자격 규칙은 [프로모션](#promotions)에 나와 있습니다.

### 프로모션 제보를 보내는 방법

[GitHub의 Radar 프로모션 제보 양식](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)을
사용하여 제공업체의 오퍼를 알려 주세요. 제공업체 이름, 해당 업체 사이트의 오퍼 링크,
오퍼에 포함된 내용을 입력하세요. 제공업체에 오퍼 페이지가 없다면 홈페이지 링크를 입력하고
세부 정보에 해당 오퍼를 어디에서 보았는지 설명하세요.

알고 있다면 종료 날짜와 오퍼를 어디에서 보았는지 추가하고, 별도의 출처 링크가 있다면 함께
추가하세요. 두 확인 항목을 모두 완료하세요. 보상 확인란은 선택 사항입니다.
추천 링크 및 추천 프로그램 약관 필드는 모두 선택 사항이며 공개됩니다.

오퍼가 게시되기 전에 담당자가 각 제보를 확인합니다.

### 오퍼 클럽 정책

1. 게시물은 제보일 뿐 증거가 아닙니다. 목록에 올리기 전에 모든 오퍼를 확인합니다. 제공업체 자체 사이트에서 오퍼를 찾으면 "Verified" 배지와 확인 날짜를 표시합니다. 해당 사이트에서 찾지 못하더라도 검증되지 않은 것으로 표시하여 목록에 올릴 수 있습니다.
2. 포함되는 항목: 가입 크레딧, 반복 크레딧, 기간 한정 프로모션, 제한된 기간 동안 무료인 모델, 제공업체의 공식 추천 프로그램에서 제공하는 보너스, 그리고 직접 협상한 거래.
3. 절대 포함되지 않는 항목: 제3자 코드, 공유 키, 단축 링크, 제공업체 도메인 외부의 링크, 다중 계정 편법, 결제 허점, "connect your wallet" 오퍼, 제3자 소프트웨어가 필요한 모든 항목. 실제 오퍼만 취급합니다. 편법은 허용하지 않습니다.
4. 일부 링크는 추천 링크입니다. 대부분은 저희 링크입니다. 여러분이 제안한 오퍼를 승인하고 여러분의 추천 링크를 함께 보내면, 해당 프로그램의 약관이 공개 게시를 허용하는 한 7일 동안 해당 오퍼에 여러분의 링크를 표시합니다. 그 후에는 오퍼가 저희 링크 또는 공식 페이지로 돌아갑니다. 모든 추천 링크는 버튼 옆에 "Referral link"라고 표시하며, 그 옆에 공식 링크도 함께 표시합니다. 약관이 공개 게시를 허용하는 추천 프로그램만 목록에 올립니다.
5. 프로모션은 무료 토큰 수를 변경하지 않습니다. 프로모션이 활성화된 동안에는 공식 수치 위에 라벨이 붙은 추가 항목으로 표시되며, 프로모션이 종료되면 사라집니다. 제공업체가 토큰 단위로 명시한 프로모션만 해당 추가 항목에 포함됩니다. 달러 크레딧은 달러 단위로 유지됩니다.
6. 봇은 오퍼를 찾기만 합니다. 각 오퍼는 담당자가 하나씩 승인합니다. 봇은 오퍼가 만료되었거나 확인한 페이지가 연속 두 번 다운된 경우에만 오퍼를 내립니다.
7. 기본적으로 제보를 보낸 사람의 이름, 핸들 또는 텍스트를 보관하지 않습니다. 보상을 원한다면 제보 양식에서 확인란을 선택하거나, 추천 링크를 추가하거나, 둘 다 하세요. 유효한 것으로 판명된 오퍼를 가장 먼저 보낸 사람에게는 오퍼가 게시된 후 보상이 지급됩니다. 여러분이 보낸 추천 링크는 7일 동안 오퍼에 유지되며(4번 참조), 해당 링크를 통한 가입에 대해 프로그램이 지급하는 금액은 여러분에게 돌아갑니다. 다른 이슈 내용과 마찬가지로 두 추천 필드는 모두 공개됩니다.
8. 누구나 오퍼를 "Works" 또는 "Ended"로 표시할 수 있습니다. 집계 수치는 카드에 표시되며, 오퍼를 다시 확인할 때마다 초기화됩니다. "Ended" 투표가 3개 이상이고 "Works" 투표보다 많으면 오퍼가 확인 목록의 앞으로 이동하고 "We're checking" 메모가 추가됩니다. 투표로 인해 오퍼가 내려가는 일은 없습니다. 누가 투표했는지는 저장하지 않습니다. 투표에는 뒤섞인 ID만 남으며, 악용 방지 제한은 10분 동안 IP 주소의 뒤섞인 형태를 보관합니다.

## 프로모션

Radar에서 **프로모션**을 열어 서명된 `GET /v1/promotions/latest`
피드의 혜택을 확인할 수 있습니다. 대시보드 페이지는 `/dashboard/radar/offers`입니다.
종료 시간에 도달한 항목은 숨기며, 피드에서 시작일과 종료일을 제공하는 경우 이를 표시합니다.

각 카드에는 필수 카드 또는 전화번호와 같은 조건 및 게이트가 나열됩니다.
제공업체의 도구 안에서만 이용할 수 있는 혜택에는 **도구 안에서만 사용 가능** 배지가 표시됩니다.
카드는 `verified` 값에 따라 **제공업체 페이지에서 확인됨** 또는 **확인되지 않음**을 표시합니다.
확인 날짜는 확인 방법에 따라 **제공업체 페이지에서 확인한 날짜** 또는
**수동으로 확인한 날짜** 뒤에 별도로 표시됩니다.
달러로 명시된 크레딧은 달러로 표시됩니다.
카드에 추천 링크가 있으면 **가입** 옆에 **추천 링크**가 표시됩니다.
**공식 페이지(추천 링크 없음)** 링크는 그 옆에 표시됩니다.

브라우저는 로컬 캐시를 로드하기 위해 `GET /api/radar/promotions`를 읽습니다. 새로 고침은
`POST /api/radar/promotions/sync`를 통해 요청할 수 있습니다. `syncRadarPromotions()`는
사용자가 선택한 후 피드를 다운로드하고, 페이로드를 구문 분석하고 캐시하기 전에 서명을 확인합니다.
시간별 스케줄러는 프로모션 캐시가 생성된 지 6시간 이상 지났을 때 한 번 새로 고칩니다.
동일한 피드 버전은 가져온 시간을 업데이트합니다. 새로 고침에 실패해도 캐시는 계속 사용할 수 있습니다.

`GET /api/free-tier/summary`는 활성 프로모션 수를 `activePromotions`에서 별도로 계산합니다.
혜택이 시작되었고, 종료일이 미래이며, API 토큰을 제공하고, 게이트가 없으면 해당 혜택이 적합한 것으로
간주됩니다. 합계에는 일일, 월간 및 일회성 토큰 수량이 포함됩니다. 일일 수량에는 30일을 적용합니다.
각 제공업체에 대해 합계는 적합한 수량 중 가장 큰 값을 사용합니다. 두 확인 상태 모두 적합할 수 있습니다.
반복 수치인 `rowSum`과 `socialGatedTokens`는 프리 티어 카탈로그에서 계산됩니다.

## Radar 인텔, 서포터 배지 및 CLI

인텔은 `GET /v1/intel/latest`의 서명된 아티팩트입니다. 폐쇄형 `RadarIntelFeedSchema`는 확인된 비교에서 비공개 큐레이터가 산출한 Radar 소유 ELO 순위와, 서명된 카탈로그 스냅샷에서 도출된 사실 기반 카탈로그 기간/개수 델타만 허용합니다. 방법론은 초기 레이팅 1000 및 K=32로 고정됩니다. 확인된 비교가 없을 때는 빈 순위도 유효하며, 클라이언트는 순위를 합성하지 않습니다.

`syncRadarIntel()`은 옵트인 후 공개 피드를 다운로드하고, 스키마 검증 전에 Ed25519를 사용해 정확한 응답 바이트를 검증합니다. 더 최신 버전은 로컬 스냅샷을 대체하고, 동일한 버전은 가져온 시간만 업데이트합니다. 업스트림 `404`는 `{ status: "unpublished" }`를 반환하고 인텔 캐시를 삭제합니다. 그 밖의 HTTP 오류가 발생하면 캐시를 유지합니다. 기본 Radar 페이지는 로컬 상태에서 사용 가능한 캐시를 보고할 때 인텔 링크를 표시합니다. `/dashboard/radar/intel`을 직접 열면 사용 가능한 스냅샷이 없을 때 빈 상태를 표시합니다.

`radar-supporter` 배지는 초기 Radar 서포터를 식별합니다. 기존 수여 기록은 계속 보존됩니다. Radar 동기화에서는 더 이상 이 배지를 발급하지 않습니다.

CLI는 `omniroute radar status` 및 `omniroute radar sync`를 제공합니다. 두 명령 모두 로컬 OmniRoute API와 통신합니다. `status`는 `GET /api/radar/status`를 읽습니다. `sync`는 하나의 `POST /api/radar/sync-all`을 전송하고 각 피드의 결과를 출력합니다.

---

## 추천 링크(무료 크레딧)

Radar는 독립적인 `GET /v1/referrals/latest` 피드에서 추천 링크를 자체 일정에 따라 동기화합니다. 이 피드는 GitHub 스타 없이도 열려 있습니다.

```ts
// GET /v1/referrals/latest 응답 본문(Ed25519 서명, 카탈로그 피드와 동일한 고정 키):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — 결정적 값: 추천 링크 전체의
                                  // max(updatedAt)이므로 동일한 두 요청은 정확히
                                  // 동일한 서명 바이트/서명을 생성합니다.
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure는 선택적 공개 필드가 추가된 RadarReferral입니다.
```

본문에는 `tier` 필드가 없습니다. `x-omniroute-feed-tier` 응답 헤더가 제공되는 등급의 출처입니다
(`referralsSync.ts::syncRadarReferrals`). 헤더가 없거나 인식되지 않으면 최소 권한 가정인
`"community"`로 강등됩니다. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`)는 전체 본문의 유효성을 검사합니다. 두 목록 모두
`RadarReferralSchema`를 확장한 `RadarReferralWithDisclosureSchema`를 사용하며, 선택적
`officialUrl`, `userBenefit`, `projectBenefit`, `termsUrl` 필드를 포함합니다. 파서는
잘못된 선택적 필드를 무시하고 항목의 나머지 부분을 유지합니다. 각 추천 URL은 HTTPS를
사용해야 합니다.

`RadarFeedSchema`의 기존 카탈로그 내장 `referrals` 필드
(`feedSchema.ts`)는 이미 캐시된 카탈로그 피드와의 하위 호환성을 위해 유지되지만,
`getRadarReferrals()`는 더 이상 이를 읽지 않습니다. 아래의
[Accessor](#accessor)를 참조하세요.

### 동기화

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`)는 추천을 위해 네트워크에 접근하는
유일한 모듈이며, `syncRadar()`의 계약을 정확히 따릅니다. 플래그가 꺼져 있으면
→ `disabled`; 옵트인이 false이면 → `opt_out`; `${RADAR_FEED_URL}/v1/referrals/latest`를
다운로드하고(카탈로그와 동일한 `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` 포크 재정의),
정확한 응답 바이트에 대한 Ed25519 서명을 검증하며(`verifyFeedBytes`),
`RadarReferralsFeedSchema`에 대해 유효성을 검사하고, `radar_referrals_cache` 테이블
(`142_radar_referrals_cache.sql` 마이그레이션)에 캐시합니다. 이 테이블은 카탈로그의
`radar_feed_cache`와 완전히 별개입니다. 10MB 응답 제한과 `generatedAt` 하한은 캐시된
피드보다 오래된 수신 피드를 거부하여, 이전에 서명된 아티팩트의 재생을 방지합니다.
동일한 타임스탬프는 허용됩니다. 서버가 커뮤니티 추천 변형과 실시간 추천 변형에
의도적으로 동일한 결정적 `generatedAt`을 제공하므로, 기본 링크 집합이 변경되지 않아도
서명된 페이로드와 제공 등급이 변경될 수 있기 때문입니다. 절대 예외를 발생시키지 않으며
항상 상태 객체를 반환합니다. 오류의 `reason`에는 스택 트레이스가 포함되지 않습니다.

추천 캐시를 최신 상태로 유지하는 트리거는 두 가지이며, 카탈로그 자체의 24시간 주기와는
독립적입니다.

- **읽기 시 동기화** — 옵트인 후 `GET /api/radar/referrals`는 응답을 제공하기 전에 캐시가
  없거나 `REFERRALS_STALE_MS`(6시간,
  `shouldSyncReferralsOnRead()`) 이상 오래된 경우 인라인으로 `syncRadarReferrals()`를
  호출합니다. 따라서 백그라운드 타이머를 기다리지 않고 바로 다음 대시보드 로드에서
  고정 링크가 "항상 최신 상태"가 됩니다.
- **스케줄러 측 동기화** — `radarSchedulerTick()` (`scheduler.ts`)은 카탈로그에 사용하는
  것과 동일한 시간별 틱에서 추천의 오래됨을 독립적으로 평가하고, 기한이 되면
  `syncRadarReferrals()`를 호출합니다. 이 작업은 해당 틱에 카탈로그 자체의 기한이
  도래했는지와 관계없이 실행되며, `RadarTickResult`의 형태에는 절대 영향을 주지 않습니다
  (최선 노력의 부수 효과일 뿐이며 오류 발생 시 무시됨).

### 접근자

`src/lib/radar/index.ts`는 읽기 전용 접근자 두 개를 내보냅니다. 플래그가 꺼져 있거나,
동기화에 동의하지 않았거나, 캐시가 없거나 유효하지 않으면 빈 결과를 반환합니다.

- `getRadarReferrals()`는 `radar_referrals_cache`에서 고정 링크와 캠페인을 읽고
  `RadarReferralsFeedSchema`로 유효성을 검사합니다. `filterLiveCampaigns()`는 종료 날짜가
  없는 캠페인과 `validUntil`이 미래인 캠페인을 유지합니다. 캠페인은 종료 시각에 응답에서
  제외됩니다.
- `getDefaultReferralFor(provider)` → 해당 제공자에 대해 `isDefault: true`인 `fixed`
  추천 또는 `null`을 반환합니다. `fixed`만 확인하므로 캠페인은 제공자의 "기본" 링크로
  사용되지 않습니다.

"제공자의 기본 추천이 무엇인지"에 대한 실제 규칙은 `findDefaultReferral()`
(`src/lib/radar/referrals.ts`)에 있으며, DB를 가져오지 않는 작은 순수 함수입니다.
따라서 `"use client"` 컴포넌트로 안전하게 가져올 수 있습니다.
`getRadarReferrals`/`getDefaultReferralFor` (in `index.ts`)는 `@/lib/db/radar`를
가져오므로 서버 전용으로 유지됩니다. 제공자 대시보드는 브라우저 번들에
`better-sqlite3`가 포함되는 것을 방지하기 위해 `index.ts` 대신 `referrals.ts`를 직접
가져옵니다(아래 참조).

### `GET /api/radar/referrals`

다른 모든 Radar 라우트와 정확히 동일한 게이트 순서를 따릅니다.
`RADAR_ENABLED`가 꺼져 있으면 → `404`(먼저 확인되며 바이트 단위로 동일한 관성 유지);
인증되지 않았으면 → `401`; 그 외에는 오래된 경우 위에서 설명한 읽기 시 동기화를 실행한
다음 `{ fixed, campaigns, tier }`와 함께 `200`을 반환합니다. `tier`는 (방금 새로
고쳐졌을 수도 있는) 캐시 행에서 직접 가져오며 순전히 정보 제공용입니다. 피드 서버를
직접 프록시하지 않습니다. 라우트 자체의 소스에는 `fetch(` 호출이 없으며, 네트워크 작업은
`syncRadarReferrals()` 내부에서만 발생합니다. 이는 `/api/radar/catalog`과 동일한
로컬 캐시 전용 원칙입니다.

### `/dashboard/radar` 대시보드 UI — "무료 크레딧" 탭

새 라우트 대신 기존 Radar 페이지
(`src/app/(dashboard)/dashboard/radar/page.tsx`)를 두 번째 탭으로 재사용합니다. 페이지가
이미 가져오는 데이터의 변형인 기능에 대해 라우팅/i18n 범위를 줄일 수 있기 때문입니다.
옵트인하면 탭 바에 기존 표인 **카탈로그**와 **무료 크레딧**이 표시됩니다:

- `requiredAction`이 `Referral link · Prefer no referral?`로 시작하는 카드는
  **추천 링크**를 **가입** 옆에 표시하고, 그 옆에 **공식 페이지(추천 없음)**를 표시합니다.
  `userBenefit`이 없거나 `null`이면 공식 링크가 기본 링크입니다. 프로그램 약관은
  제공되는 경우 별도의 링크를 가집니다.
- 작업이 `No referral ·`로 시작하는 카드는 공식 링크만 표시합니다. 레거시
  카드는 기존 안내와 **크레딧 받기** 링크를 표시합니다.
- 캠페인에는 종료일이 있는 경우 종료일을 표시합니다. 링크는
  `noopener noreferrer`와 함께 새 탭에서 열립니다.

### 제공자 헤더

제공자 이름은 공식 웹사이트로 연결됩니다. 추천 링크를 사용할 수 있는 경우
`ReferralDisclosure`는 **가입** 옆에 **추천 링크**를 표시합니다. 공식 페이지가
기본 작업입니다. 프로그램 약관은 제공되는 경우 별도의 링크를 가집니다.

`ProviderDetailPageClient`는 `GET /api/radar/referrals`에서 고정 목록을 읽습니다.
Radar 항목의 kind가 `fixo`이고, `isDefault`가 true이며,
`referralDisclosureOf(requiredAction)`가 `"referral"`을 반환하고,
`officialUrl`이 있으면 해당 항목이 헤더 링크를 제공합니다. 해당 항목의 공식 URL과
추천 링크가 카탈로그 링크보다 우선합니다.

적합한 Radar 항목이 없으면 `resolveProviderHeaderLinks()`는 카탈로그의
`website`와 선택적 `referral`을 사용합니다. 이는 Radar가 비활성화된 경우,
동의 없이 동기화된 경우, 캐시가 비어 있는 경우, 기본 추천 링크가 없는 제공자를
포괄합니다. 레거시 스폰서 링크는 카탈로그 URL을 사용합니다.

`ProviderSchema`는 제공자 상수의 선택적 `referral` 필드를 검증합니다.

- `url`은 HTTPS 추천 URL입니다.
- `userBenefitKey`는 영어 UI 메시지의 키이거나 `null`입니다.
- `termsUrl`은 프로그램 약관에 대한 필수 HTTPS URL입니다.

---

## 피드를 자체 호스팅하는 방법

카탈로그를 완전히 제어하려는 포크 또는 자체 호스팅 업체는 클라이언트 코드를 건드리지 않고도 자체 피드를 게시할 수 있습니다. 경로당 응답 헤더를 설정하는 모든 정적 호스트가 이를 제공할 수 있습니다.

1. `schemaVersion: 2` 사용하여 `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`)를 만족하는 JSON 카탈로그를 구축합니다. 각각의 새로운 스냅샷에 이전 스냅샷보다 더 높은 `version` 부여하세요. [버전 바닥 을](#version-floor) 참조하십시오.
2. Ed25519 키 쌍을 사용하여 정확한 파일 바이트에 서명합니다. `x-omniroute-feed-signature` 응답 헤더에 base64 서명을 사용하여 `GET /v1/catalog/latest` 에 파일을 제공합니다. OmniRoute 서명과 일치하지 않는 본문을 거부하므로 파일과 서명을 함께 게시합니다. `x-omniroute-feed-tier` 도 `community` 로 설정합니다. 해당 헤더가 없으면 OmniRoute 서명된 본문의 `tier` 필드를 사용합니다. OmniRoute 카탈로그 요청과 함께 `x-omniroute-radar-schema: 2` 보내고 정적 호스트는 이를 무시할 수 있습니다.
3. `RADAR_FEED_URL` 새로운 기본 URL 로 설정하고 `RADAR_FEED_PUBKEY` 일치하는 공개 키(base64-DER SPKI 또는 PEM)로 설정합니다. — [env var 참조를](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) 참조하세요.
4. 레이더 화면이 활성화된 상태에서 `POST /api/radar/settings` (`{ optIn: true }`)를 통해 선택하세요.

다른 코드 변경은 필요하지 않습니다. — `verifyFeedBytes()` 자동으로 재정의를 선택하고( `src/lib/radar/pinnedKeys.ts` 의 `getFeedPublicKeys()` ) 버전 비교, 스키마 유효성 검사 및 병합 규칙은 자체 호스팅 피드에 동일하게 적용됩니다.

추천 링크(위의 [추천 링크(무료 크레딧)](#referral-links-free-credits) 참조)는 별도의 선택적 아티팩트입니다. `/v1/catalog/latest` 만 제공하는 포크는 여전히 완벽하게 작동합니다 — `syncRadarReferrals()` `/v1/referrals/latest` 의 `404` 에서 `{ status: "error" }` 로 저하되고 캐시는 단순히 비어 있으므로 `GET /api/radar/referrals` 페이지의 나머지 부분을 실패시키는 대신 계속 `{ fixed: [], campaigns: [], tier: null }` 반환합니다. 추천 링크도 제공하려면 `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`)를 충족하는 `GET /v1/referrals/latest` 제공하고 카탈로그 피드와 동일한 Ed25519 키 쌍으로 서명하세요.

프로모션에서는 선택적 `GET /v1/promotions/latest` 아티팩트를 사용합니다. `src/lib/radar/promotionsSchema.ts` 에서 `parseRadarPromotionsFeed()` 허용하는 모양을 제공합니다. `x-omniroute-feed-tier` 응답 헤더를 `live` 로 설정하고 동일한 키로 정확한 바이트에 서명합니다.

인텔도 같은 방식으로 선택 사항입니다. 자체 호스팅 업체는 `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`)를 사용하여 `GET /v1/intel/latest` 제공하고 공유 Ed25519 키로 정확한 바이트에 서명할 수 있습니다. 이 끝점의 `404` 로컬 Intel 캐시를 지웁니다.

---

## 관련 문서

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — `/api/radar/*` 라우트가 따르는 오류 응답 패턴입니다.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` 참조입니다.
