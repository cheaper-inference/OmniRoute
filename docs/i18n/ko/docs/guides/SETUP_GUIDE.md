# 📖 Setup Guide — OmniRoute (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> OmniRoute의 전체 설정 참고 자료입니다. 빠른 버전은 [README의 빠른 시작](../README.md#-quick-start)을 참조하세요.

## 목차

- [설치 방법](#install-methods)
- [CLI 도구 구성](#cli-tool-configuration)
- [프로토콜 설정 (MCP + A2A)](#protocol-setup-mcp--a2a)
- [시간 초과 구성](#timeout-configuration)
- [분할 포트 모드](#split-port-mode)
- [Void Linux (xbps-src)](#void-linux-xbps-src-template)
- [제거](#uninstalling)

---

<a id="install-methods"></a>

## 설치 방법

### npm(권장)

```bash
npm install -g omniroute
omniroute
```

대시보드는 `http://localhost:20128` 및 API 기본 URL 에서 열립니다. `http://localhost:20128/v1`.

> **npm 사용자:** npm이 설치 스크립트가 차단되었음을 경고하는 경우(예: `omniroute`, `better-sqlite3`) [— npm install-scripts 차단 문제 해결을](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) 참조하세요.

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm 사용자:** `better-sqlite3` 및 `@swc/core` 에 대한 기본 빌드 스크립트를 활성화하려면 `--allow-build` 플래그가 필요합니다. pnpm v11의 전역 설치에는 `pnpm approve-builds -g` 명령이 지원되지 않습니다.

### 아치 Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR 패키지는](https://aur.archlinux.org/packages/omniroute-bin) OmniRoute 설치하고 시스템 사용자 서비스를 제공합니다.

### 소스에서

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows 참고:** 기본적으로 OmniRoute 레거시 `%USERPROFILE%\.omniroute` 디렉토리가 없을 때 `%APPDATA%\omniroute` 사용합니다. 다른 데이터 디렉토리 위치를 선택하려면 `DATA_DIR` 설정하십시오.

> **메모:** `npm install` 처음 실행 시 `.env.example` 에서 `.env` 자동 생성합니다. 후속 설치에서는 기존 `.env` 덮어쓰지 않으므로 사용자 정의가 유지됩니다. 다시 시드하려면 다시 실행하기 전에 `.env` 삭제하세요.

### Docker

Compose 프로필 및 Caddy HTTPS 포함한 전체 Docker 설정에 대해서는 [Docker 가이드를](./DOCKER_GUIDE.md) 참조하세요.

### 데스크톱 앱(Electron)

OmniRoute Electron 41 + electronic-builder 26.10을 기반으로 구축된 데스크탑 래퍼를 제공합니다. 사용 가능한 스크립트(작업공간 루트):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

데스크탑 설치 프로그램의 릴리스는 GitHub 릴리스에 첨부되어 있습니다. 전체 Electron 심층 분석(서명, IPC 브리지, 배포판)은 [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase Posterior)_를 참조하세요.

### 헤드리스 서버(CI/automation)

무인 설정(Docker, Kubernetes, CI)의 경우 다음을 사용합니다.

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

env vars(`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` 등)와 결합하면 OmniRoute 인스턴스를 완전히 스크립트 가능하게 만들 수 있습니다.

### CLI 옵션

| 명령                    | 설명                                                   |
| ----------------------- | ------------------------------------------------------ |
| `omniroute`             | 서버 시작(동일 포트의 `PORT=20128`, API 및 대시보드)   |
| `omniroute setup`       | 비밀번호 및 첫 번째 공급자에 대한 CLI 온보딩 안내      |
| `omniroute doctor`      | 서버를 시작하지 않고 로컬 상태 확인 실행               |
| `omniroute providers`   | CLI 에서 공급자 검색, 나열, 검증 및 테스트             |
| `omniroute config`      | CLI 도구 구성 — 목록, 구성 가져오기, 설정, 유효성 검사 |
| `omniroute status`      | 오프라인 상태 대시보드 — 버전, DB, 도구, 구성          |
| `omniroute logs`        | API 의 스트림 사용 로그( `--follow` 지원)              |
| `omniroute update`      | OmniRoute 업데이트 확인 또는 적용                      |
| `omniroute provider`    | 공급자 연결 관리 — 추가, 나열, 제거, 테스트, 기본값    |
| `omniroute --port 3000` | canonical/API 포트를 3000으로 설정                     |
| `omniroute --mcp`       | MCP 서버 시작(stdio 전송)                              |
| `omniroute --no-open`   | 브라우저를 자동으로 열지 않음                          |
| `omniroute --help`      | 도움말 표시                                            |

헤드리스 설정은 플래그 또는 환경 변수를 사용하여 스크립팅할 수 있습니다.

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

대시보드를 열지 않고 로컬 진단을 실행합니다.

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

대시보드를 열지 않고도 SSH 또는 스크립트에서 공급자를 관리합니다.

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## CLI 도구 구성

### 1) 공급자 연결 및 API 키 생성

1. 대시보드 → `Providers` 열고 하나 이상의 공급자(OAuth 또는 API 키)를 연결하세요.
2. 대시보드 → `Endpoints` 를 열고 API 키를 생성합니다.
3. (선택 사항) 대시보드 → `Combos` 를 열고 폴백 체인을 설정합니다.

### 2) 코딩 도구를 지정하십시오

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

편집자가 `Authorization: Bearer ...` 보낼 수 없는 경우 대신 토큰화된 호환성 기반을 사용하세요.

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

요청 로그와 사용 기록은 키 대신 `[redacted]` 사용하여 이러한 경로를 저장합니다. OmniRoute 앞의 역방향 프록시 또는 액세스 로그에는 여전히 전체 URL 표시되므로 편집자가 보낼 수 있을 때마다 `Authorization` 헤더를 선호합니다.

Claude 코드, Codex CLI, Cursor, Cline, OpenClaw, OpenCode 및 OpenAI 호환 SDKs 와 함께 작동합니다.

#### `setup-*` 로 자동 구성

기본 URL 와 키를 직접 붙여넣는 대신 OmniRoute 라이브 모델 카탈로그에서 각 도구의 자체 구성을 작성하도록 합니다. 도구당 하나의 명령:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

각각은 `--remote <url> --api-key <key>` 허용하여 로컬 도구를 구성합니다.** 원격** OmniRoute, `--dry-run` 추가하여 미리 봅니다. 올바른 환경이 주입되고 구성이 전혀 작성되지 않은 상태에서 CLI 실행하려면 일반 실행기 `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini)를 사용하십시오. 레거시 도구별 실행 프로그램 `omniroute launch` (Claude Code) 및 `omniroute launch-codex` (Codex)는 계속 사용할 수 있습니다.

전체 표(각 명령이 작성하는 내용, 모든 플래그, 로컬 대 원격, 기본 URL `/v1` 규칙)를 보려면 다음을 참조하세요.** [CLI 통합](./CLI-INTEGRATIONS.md)** .

도구별 구성에 대한 자세한 내용(Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot 등)은 전용 문서를 참조하세요.** [CLI 도구 가이드](../reference/CLI-TOOLS.md)** .

---

## 프로토콜 설정(MCP + A2A)

### MCP 설정(모델 컨텍스트 프로토콜)

stdio 모드에서 MCP 전송을 시작합니다:

```bash
omniroute --mcp
```

권장되는 검증 흐름:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP 클라이언트 구성

**Claude 코드:**

Claude 코드는 `omniroute --mcp` (stdio)가 시작되지 않는 HTTP 통해 연결됩니다. HTTP 전송은 기본적으로 꺼져 있습니다. 먼저 실행 중인 서버에서 활성화하세요. 대시보드 로그인이 활성화되면 자격 증명이 없는 요청은 `401` 가져오므로 `mcp:connect` (또는 `manage`)를 보유하는 API 키를 전달하세요. `manage`/`admin` 없는 키에도 각 도구의 범위가 필요합니다( [MCP 서버 → MCP 도구 범위](../frameworks/MCP-SERVER.md#mcp-tool-scopes) 참조).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

MCP 설정에 추가합니다(발신자가 주체를 갖도록 키를 사용하여 stdio).

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

또는 `mcpTransport` `streamable-http` 인 경우( `/dashboard/mcp` 또는 `omniroute mcp enable --transport streamable-http` 사용하여 설정) 클라이언트의 원격 MCP 서버 항목을 `http://localhost:20128/api/mcp/stream` 로 지정합니다.

키는 `Authorization: Bearer <api-key>` 로 이동합니다(원격 호스트에 대한 [MCP 서버 → 원격 액세스](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) 참조, 원격 키에는 `mcp:connect` 와 해당 read/write 범위가 필요함).

**전체 MCP 문서:** [MCP 서버 README](../../open-sse/mcp-server/README.md) — 110 도구, IDE 구성, Python/TS/Go 클라이언트. 압축 CCR/dedup 도구에 대한 운영자 참조(마커, 전제 조건, 도구별 범위, 검색 페이지 매김, 진단): [압축 엔진 → 전제 조건 / 운영자 가이드](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A 설정(에이전트 간 프로토콜)

에이전트 카드를 확인합니다.

```bash
curl http://localhost:20128/.well-known/agent.json
```

작업 보내기:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**전체 A2A 문서:** [A2A 서버 README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, 기술, 스트리밍, 작업 수명주기.

---

## 타임아웃 구성

### 기본 타임아웃

대부분의 배포에서는 다음 두 변수만 필요합니다.

| 변수                     | 기본값                        | 용도                                                                                                                         |
| ------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                      | 업스트림 응답 시작 타임아웃, 숨겨진 Undici 타임아웃, TLS 지문 요청 및 API 브리지 요청/프록시 타임아웃에 사용되는 공통 기준값 |
| `STREAM_IDLE_TIMEOUT_MS` | `REQUEST_TIMEOUT_MS`에서 상속 | OmniRoute가 SSE 스트림을 중단하기 전까지 허용되는 스트리밍 청크 간 최대 시간 간격                                            |

이전 버전과의 호환성은 유지됩니다. 기존 `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` 및 기타 계층별 타임아웃 변수는 계속 작동하며 공통 기준값보다 우선 적용됩니다.

### 제공자별 참고 사항

Claude Code 호환 업스트림(`anthropic-compatible-cc-*`)의 경우, OmniRoute는 확인된 가져오기 타임아웃에서 아웃바운드 `X-Stainless-Timeout` 헤더를 도출하여 제공자 측 읽기 타임아웃이 환경 구성과 일치하도록 유지합니다.

서드 파티 Claude Code 호환 리버스 프록시의 경우, OmniRoute는 기본 `anthropic-beta` 집합을 보수적으로 유지하며, `Client Cache Control`이 `Auto`로 설정되어 있으면 클라이언트가 제공한 `cache_control` 마커만 전달합니다. 업스트림에서 편집된 Claude 사고 스트림을 명시적으로 요구하는 경우에만 연결별 "Enable redact-thinking beta" 토글을 활성화하세요.

### 고급 타임아웃 재정의

| 변수                                     | 기본값                                      | 용도                                                           |
| ---------------------------------------- | ------------------------------------------- | -------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | `REQUEST_TIMEOUT_MS`에서 상속               | 응답 헤더가 도착할 때까지 사용되는 업스트림 응답 시작 타임아웃 |
| `FETCH_HEADERS_TIMEOUT_MS`               | `FETCH_TIMEOUT_MS`에서 상속                 | 업스트림 응답 헤더 수신에 대한 Undici 제한 시간                |
| `FETCH_BODY_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS`에서 상속                 | 업스트림 본문 청크 사이의 Undici 제한 시간(`0`은 비활성화)     |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Undici TCP 연결 타임아웃                                       |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Undici 유휴 keep-alive 소켓 타임아웃                           |
| `TLS_CLIENT_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS`에서 상속                 | `wreq-js`를 통해 이루어지는 TLS 지문 요청의 타임아웃           |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | `REQUEST_TIMEOUT_MS`에서 상속 또는 `600000` | API 포트에서 대시보드 포트로 전달되는 `/v1` 프록시의 타임아웃  |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | API 브리지 서버의 수신 요청 타임아웃                           |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | API 브리지 서버의 수신 헤더 타임아웃                           |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | API 브리지 서버의 keep-alive 타임아웃                          |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | API 브리지 서버의 소켓 비활성 타임아웃(`0`은 비활성화)         |

> **참고:** 스트리밍 요청에서 `FETCH_TIMEOUT_MS`는 연결 설정 및 첫 번째 업스트림 응답 대기 시간에만 적용됩니다. 스트림이 활성화된 이후 OmniRoute는 실제 중단(`STREAM_IDLE_TIMEOUT_MS`) 또는 Undici 본문 비활성(`FETCH_BODY_TIMEOUT_MS`)이 발생한 경우에만 스트림을 중단합니다.

### 리버스 프록시 호환성

Nginx, Caddy, Cloudflare 또는 다른 리버스 프록시 뒤에서 OmniRoute를 실행하는 경우 프록시 타임아웃도 OmniRoute의 스트림/가져오기 타임아웃보다 길게 설정해야 합니다.

---

## 포트 분리 모드

고급 시나리오(리버스 프록시, 컨테이너 네트워킹)를 위해 API와 Dashboard를 별도의 포트에서 실행합니다.

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# Dashboard: http://localhost:20129
```

---

## 무효 Linux (xbps-src) 템플릿

Void Linux 사용자의 경우 `xbps-src` 사용하여 기본 패키지를 빌드할 수 있습니다. 이 블록을 `srcpkgs/omniroute/template` 로 저장하십시오.

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
	local _gyp_arch
	case "$XBPS_TARGET_MACHINE" in
		aarch64*) _gyp_arch=arm64 ;;
		armv7*|armv6*) _gyp_arch=arm ;;
		i686*) _gyp_arch=ia32 ;;
		*) _gyp_arch=x64 ;;
	esac

	NODE_ENV=development npm ci --ignore-scripts
	npm run build
	cp -r .next/static .next/standalone/.next/static
	[ -d public ] && cp -r public .next/standalone/public || true

	local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
	(cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

	local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
	mkdir -p "$_bs3_release"
	cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

	rm -rf .next/standalone/node_modules/@img

	for _mod in pino-abstract-transport split2 process-warning; do
		cp -r "node_modules/$_mod" .next/standalone/node_modules/
	done
}

do_check() {
	npm run test:unit
}

do_install() {
	vmkdir usr/lib/omniroute/.next
	vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

	for _d in \
		.next/standalone/.next/server/app/dashboard \
		.next/standalone/.next/server/app/dashboard/settings \
		.next/standalone/.next/server/app/dashboard/providers; do
		touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
	done

	cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
	vbin "${WRKDIR}/omniroute"
}

post_install() {
	vlicense LICENSE
}
```

---

## 제거

| 명령                     | 동작                                                                     |
| ------------------------ | ------------------------------------------------------------------------ |
| `npm run uninstall`      | 시스템 앱을 제거하지만 `~/.omniroute`의 **DB와 구성은 유지합니다**.      |
| `npm run uninstall:full` | 앱을 제거하고 **모든 구성, 키 및 데이터베이스를 영구적으로 삭제합니다**. |

> 모든 설치 방식에 대한 자세한 제거 지침은 [UNINSTALL.md](./UNINSTALL.md)를 참조하세요.
