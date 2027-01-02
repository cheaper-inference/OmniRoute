# 📖 Setup Guide — OmniRoute (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Полное справочное руководство по настройке OmniRoute. Краткую версию см. в разделе [Быстрый старт в README](../README.md#-quick-start).

## Оглавление

- [Методы установки](#install-methods)
- [Конфигурация инструмента CLI](#cli-tool-configuration)
- [Настройка протокола (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Конфигурация тайм-аута](#timeout-configuration)
- [Режим разделения портов](#split-port-mode)
- [Пустота Linux (xbps-src)](#void-linux-xbps-src-template)
- [Обновление](#updating)
- [Удаление](#uninstalling)

---

<a id="install-methods"></a>

## Методы установки

### НПМ (рекомендуется)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Панель мониторинга открывается по адресу `http://localhost:20128`, а база API URL — `http://localhost:20128/v1`.

> **Пользователи нпм:** Команда намеренно пропускает сценарии установки пакетов. Пакеты уже содержат готовые собственные файлы. О том, как их проверить, см. в [разделе npm install-scripts заблокированы](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### пнпм

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **Пользователи пнпм:** Флаг `--allow-build` необходим для включения собственных сценариев сборки для `better-sqlite3` и `@swc/core`. Команда `pnpm approve-builds -g` не поддерживается для глобальной установки в pnpm v11.

### Арка Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Пакет AUR](https://aur.archlinux.org/packages/omniroute-bin) устанавливает OmniRoute и предоставляет пользовательский сервис systemd.

### Из источника

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows Примечание:** По умолчанию OmniRoute использует `%APPDATA%\omniroute`, когда устаревший каталог `%USERPROFILE%\.omniroute` отсутствует. Установите `DATA_DIR`, чтобы выбрать другое расположение каталога данных.

<!-- -->

> **Примечание:** `npm install` автоматически генерирует `.env` из `.env.example` при первом запуске. Последующие установки не будут перезаписывать существующий `.env`, поэтому настройки сохраняются. Чтобы повторно заполнить, удалите `.env` перед повторным запуском.

### Docker

См. [руководство Docker](./DOCKER_GUIDE.md) для полной настройки Docker, включая профили Compose и Caddy HTTPS.

### Настольное приложение (Electron)

OmniRoute поставляет оболочку рабочего стола, созданную на базе Electron 41 + Electron-Builder 26.10. Доступные скрипты (корень рабочей области):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Релизы установщиков настольных компьютеров прикреплены к релизам GitHub. Полное описание Electron (подпись, мост IPC, дистрибутивы) см. [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Безголовый сервер (CI/automation)

Для автоматической настройки (Docker, Kubernetes, CI) используйте:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

В сочетании с переменными env (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` и т. д.) это позволяет вам создать экземпляр OmniRoute полностью допускающий сценарии.

### Параметры CLI

| Команда                 | Описание                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `omniroute`             | Запустить сервер (`PORT=20128`, API и панель мониторинга на одном порту)                                   |
| `omniroute setup`       | Управляемая регистрация CLI для пароля и первого поставщика                                                |
| `omniroute doctor`      | Запускайте локальные проверки работоспособности без запуска сервера                                        |
| `omniroute providers`   | Находите, составляйте список, проверяйте и тестируйте поставщиков от CLI                                   |
| `omniroute config`      | Конфигурация инструмента CLI Список —, получение, установка, проверка конфигураций                         |
| `omniroute status`      | Автономная панель статуса — версия, DB, инструменты, конфигурация                                          |
| `omniroute logs`        | Потоковая передача журналов использования из API (поддерживает `--follow`)                                 |
| `omniroute update`      | Проверьте наличие обновлений OmniRoute или примените их.                                                   |
| `omniroute provider`    | Управление подключениями к провайдерам — добавление, список, удаление, тестирование, значение по умолчанию |
| `omniroute --port 3000` | Установите порт canonical/API на 3000.                                                                     |
| `omniroute --mcp`       | Запустить сервер MCP (транспорт stdio)                                                                     |
| `omniroute --no-open`   | Не открывать браузер автоматически                                                                         |
| `omniroute --help`      | Показать справку                                                                                           |

Безголовую настройку можно записать с помощью флагов или переменных среды:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Запустите локальную диагностику, не открывая приборную панель:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Управляйте провайдерами из SSH или скриптов, не открывая панель управления:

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

## Конфигурация инструмента CLI

### 1) Подключите поставщиков и создайте ключ API

1. Откройте Dashboard → `Providers` и подключите хотя бы одного провайдера (ключ OAuth или API ).
2. Откройте Dashboard → `Endpoints` и создайте ключ API.
3. (Необязательно) Откройте Dashboard → `Combos` и настройте резервную цепочку.

### 2) Направьте свой инструмент кодирования

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Если ваш редактор не может отправить `Authorization: Bearer ...`, используйте вместо этого токенизированную базу совместимости:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

В журнале запросов и истории использования эти пути хранятся с использованием `[redacted]` вместо ключа. Обратный прокси-сервер или журнал доступа перед OmniRoute по-прежнему видят полный URL, поэтому предпочитайте заголовок `Authorization` всякий раз, когда редактор может его отправить.

Работает с Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode и OpenAI-совместимым SDKs.

#### Автоматическая настройка с помощью `setup-*`

Вместо того, чтобы вставлять базовый URL и ключ вручную, позвольте OmniRoute записать собственную конфигурацию каждого инструмента из каталога действующей модели. Одна команда для каждого инструмента:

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

Каждый принимает `--remote <url> --api-key <key>` для настройки локального инструмента против** удаленный** OmniRoute плюс `--dry-run` для предварительного просмотра. Чтобы запустить CLI с правильным введенным env и вообще без написания конфигурации, используйте универсальный лаунчер `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, Gemini); устаревшие средства запуска отдельных инструментов `omniroute launch` (Claude Code) и `omniroute launch-codex` (Codex) остаются доступными.

Полную таблицу (что записывает каждая команда, каждый флаг, локальные и удаленные соглашения `/v1` для базового URL) см.** [Интеграция CLI](./CLI-INTEGRATIONS.md)** .

Подробную настройку каждого инструмента (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot и т. д.) см. в специальном разделе** [Руководство по инструментам CLI](../reference/CLI-TOOLS.md)** .

---

## Настройка протокола (MCP + A2A)

### Настройка MCP (протокол контекста модели)

Запустите транспорт MCP в режиме stdio:

```bash
omniroute --mcp
```

Рекомендуемый порядок проверки:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Конфигурация клиента MCP

**Claude Code:**

Claude Code подключается через HTTP, который `omniroute --mcp` (stdio) не запускается. По умолчанию транспорт HTTP отключен: сначала включите его на работающем сервере. Когда вход в панель управления включен, запрос без учетных данных получает `401`, поэтому передайте ключ API, который содержит `mcp:connect` (или `manage`); для ключа без `manage`/`admin` также требуется область действия каждого инструмента (см. [области действия инструмента MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Добавьте в настройки MCP (stdio, с ключом, чтобы вызывающая сторона имела принципала):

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

Или, если `mcpTransport` это `streamable-http` (установите его на `/dashboard/mcp` или с помощью `omniroute mcp enable --transport streamable-http`), укажите запись удаленного сервера MCP клиента на `http://localhost:20128/api/mcp/stream`.

Ключ передается как `Authorization: Bearer <api-key>` (см. [MCP Server → Удаленный доступ](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) для удаленных хостов; для удаленного ключа требуется `mcp:connect` плюс его области действия read/write ).

**Полная документация MCP :** [Сервер MCP README](../../open-sse/mcp-server/README.md) инструменты —, конфигурации IDE, клиенты Python/TS/Go. Справочник оператора по инструментам сжатия CCR/dedup (маркеры, предварительные условия, области для каждого инструмента, разбиение на страницы, диагностика): [Предварительные условия для механизмов сжатия → /руководство оператора](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Настройка A2A (протокол между агентами)

Проверьте карту агента:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Отправить задачу:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Полная документация A2A :** [Сервер A2A README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, навыки, потоковая передача, жизненный цикл задач.

---

## Конфигурация тайм-аута

### Основные таймауты

Для большинства развертываний вам нужны только эти две переменные:

| Переменная               | По умолчанию                   | Цель                                                                                                                                                                |
| ------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                       | Общая базовая линия для тайм-аута начала ответа восходящего потока, скрытых тайм-аутов Undici, запросов отпечатков пальцев TLS и тайм-аутов request/proxy моста API |
| `STREAM_IDLE_TIMEOUT_MS` | наследует `REQUEST_TIMEOUT_MS` | Максимальный промежуток между фрагментами потоковой передачи до того, как OmniRoute прервет поток SSE                                                               |

Обратная совместимость сохраняется: существующие `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` и другие переменные времени ожидания для каждого уровня по-прежнему работают и переопределяют общую базовую линию.

### Примечания для конкретного поставщика

Для Claude Code-совместимых восходящих потоков (`anthropic-compatible-cc-*`) OmniRoute извлекает исходящий заголовок `X-Stainless-Timeout` из разрешенного тайм-аута выборки, поэтому тайм-ауты чтения на стороне поставщика остаются согласованными с вашей конфигурацией env.

Для сторонних Claude Code-совместимых обратных прокси-серверов OmniRoute сохраняет консервативный набор `anthropic-beta` по умолчанию и, когда `Client Cache Control` остается на `Auto`, пересылает только предоставленные клиентом маркеры `cache_control`. Включайте переключатель «Включить бета-версию редактирования» для каждого соединения только в том случае, если восходящий поток специально требует отредактированных потоков мышления Claude.

### Расширенные переопределения тайм-аута

| Переменная                               | По умолчанию                                | Цель                                                                                  |
| ---------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | наследует `REQUEST_TIMEOUT_MS`              | Таймаут начала ответа восходящего потока используется до прибытия заголовков ответа   |
| `FETCH_HEADERS_TIMEOUT_MS`               | наследует `FETCH_TIMEOUT_MS`                | Ограничение времени Undici для получения заголовков ответа восходящего потока         |
| `FETCH_BODY_TIMEOUT_MS`                  | наследует `FETCH_TIMEOUT_MS`                | Ограничение времени Undici между восходящими фрагментами тела (`0` отключает его)     |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Тайм-аут соединения Undici TCP                                                        |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Тайм-аут бездействующего сокета Undici                                                |
| `TLS_CLIENT_TIMEOUT_MS`                  | наследует `FETCH_TIMEOUT_MS`                | Тайм-аут запросов отпечатков пальцев TLS сделанных через `wreq-js`                    |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | наследует `REQUEST_TIMEOUT_MS` или `600000` | Тайм-аут переадресации прокси-сервера `/v1` с порта API на порт информационной панели |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Тайм-аут входящего запроса на сервере моста API                                       |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Тайм-аут входящего заголовка на сервере моста API                                     |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Тайм-аут поддержания активности на сервере моста API                                  |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Тайм-аут бездействия сокета на сервере моста API (`0` отключает его)                  |

> **Примечание:** Для запросов потоковой передачи `FETCH_TIMEOUT_MS` охватывает только установку соединения/ожидание первого ответа восходящего потока. Как только поток активен, OmniRoute прерывается только при фактическом останове (`STREAM_IDLE_TIMEOUT_MS`) или неактивности тела Undici (`FETCH_BODY_TIMEOUT_MS`).

### Совместимость обратного прокси

Если вы запускаете OmniRoute за Nginx, Caddy, Cloudflare или другим обратным прокси-сервером, убедитесь, что тайм-ауты прокси-сервера также превышают тайм-ауты OmniRoute stream/fetch.

Прокси-сервер также разрывает соединение, которое слишком долго молчит. Как долго ответ будет хранить молчание, зависит от его вида:

- А** транслировать** не молчит. OmniRoute отправляет контрольный сигнал каждые 15 с (`SSE_HEARTBEAT_INTERVAL_MS`, `0` отключает его). Это Anthropic `ping`, фрагмент OpenAI без выбора (пустой фрагмент на маршруте Gemini ) или событие Responses `response.in_progress`. Для других форматов потока контрольный сигнал представляет собой строку комментария `:` и отправляется только тогда, когда `OMNIROUTE_SSE_COMMENTS=on`.
- А** непотоковая передача** ответ молчит, пока не будет готов. OmniRoute в это время ничего не отправляет, если вы не установите `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Это относится к `/v1/messages`, `/v1/responses` и `/v1/chat/completions`.

Эти сигналы не добавляются, когда вспомогательный модуль Bifrost или поставщик, установленный в `OMNIROUTE_SELF_HOSTED_PROVIDERS`, отвечает `/v1/chat/completions` или когда Bifrost передает `/v1/messages`. Там установите лимит прокси выше самого длительного молчания восходящего потока.

| Лимит                                          | Что это режет                                            | Что делать                                                                                                                                                                                                                                                         |
| ---------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nginx `proxy_read_timeout` (по умолчанию 60 с) | Соединение без байта от OmniRoute так долго              | Потоки остаются открытыми из-за сердцебиения. Для ответов без потоковой передачи установите его выше самого медленного ответа или установите `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. В [руководстве по VM](../ops/VM_DEPLOYMENT_GUIDE.md) используется `600s`.         |
| Cloudflare (ошибка 524)                        | Соединение без байта от OmniRoute в течение 125 секунд.  | Установите `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. По истечении этого времени OmniRoute первым отправляет `200`. Затем поздняя ошибка поступает в виде тела ошибки JSON под этим `200`. Только корпоративные зоны могут увеличить лимит до 6000 секунд.          |
| `requestTimeout` главного сервера              | Запрос, который клиент не завершил отправку через 300 с. | Ничего. Это значение Node по умолчанию, и OmniRoute не устанавливает его на главном сервере. Он не обрезает завершенный запрос и не ждет медленного ответа. В режиме разделенного порта порт API использует `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (таблица выше). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` отключен по умолчанию. Полный текст см. в [ENVIRONMENT.md](../reference/ENVIRONMENT.md).

---

## Режим раздельных портов

Запускайте API и панель управления на отдельных портах для сложных сценариев (обратный прокси-сервер, контейнерные сети):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:              http://localhost:20128/v1
# Панель управления: http://localhost:20129
```

---

## Шаблон Void Linux (xbps-src)

Пользователи Void Linux могут создать собственный пакет с помощью `xbps-src`. Сохраните этот блок как `srcpkgs/omniroute/template`:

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

## Обновление

Эти шаги обновляют глобальный npm install (`npm install -g omniroute`). Команда `omniroute update` запускает `npm install -g`.

1. **Сделайте резервную копию ваших данных.** Обновление копирует только файлы программы CLI. Он не копирует вашу базу данных.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Проверьте наличие новой версии.**

   ```bash
   omniroute update --check
   ```

   Если вы в курсе, код выхода — `0`. Это `1`, когда существует более новая версия или когда последняя версия не может быть прочитана.

3. **Примените обновление.**

   ```bash
   omniroute update --apply
   ```

   `--apply` не запрашивает подтверждение. Вместо этого добавьте `--dry-run`, чтобы увидеть команду установки, не запуская ее. Чтобы выполнить обновление вручную, запустите ту же команду, что и программа обновления:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Перезагрузите сервер.** Работающий сервер сохраняет старую версию до перезагрузки.

   ```bash
   omniroute restart
   ```

   Если вы запустили сервер с `--port`, укажите здесь тот же `--port`. Если сервер запускает systemd или pm2, перезапустите его с помощью этого инструмента.

Чтобы получить автоматическое восстановление, добавьте в само обновление флаг: `omniroute update --apply --rollback-on-failure`. Если новая версия не запускается, программа обновления возвращает предыдущую версию и ее данные обратно. Флаг не восстанавливает обновление, которое без него уже не удалось. Он работает для глобального npm install на Linux со службой-демоном. См. раздел [Восстановление после неудачного обновления](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Чтобы восстановить резервную копию данных, сначала остановите сервер. `omniroute restore` отказывается запускаться, пока сервер включен.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Удаление

| Команда                  | Действие                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Удаляет системное приложение, но **сохраняет вашу БД и конфигурации** в `~/.omniroute`. |
| `npm run uninstall:full` | Удаляет приложение И навсегда **стирает все конфигурации, ключи и базы данных**.        |

> Подробные инструкции по удалению для всех способов установки см. в [UNINSTALL.md](./UNINSTALL.md).
