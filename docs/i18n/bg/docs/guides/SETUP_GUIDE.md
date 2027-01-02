# 📖 Setup Guide — OmniRoute (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Пълна справка за настройването на OmniRoute. За кратката версия вижте [Бърз старт в README](../README.md#-quick-start).

## Съдържание

- [Методи за инсталиране](#install-methods)
- [Конфигурация на инструмента CLI](#cli-tool-configuration)
- [Настройка на протокол (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Конфигурация за изчакване](#timeout-configuration)
- [Режим на разделен порт](#split-port-mode)
- [Невалиден Linux (xbps-src)](#void-linux-xbps-src-template)
- [Актуализиране](#updating)
- [Деинсталиране](#uninstalling)

---

<a id="install-methods"></a>

## Методи за инсталиране

### npm (препоръчително)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Таблото се отваря при `http://localhost:20128` и API base URL е `http://localhost:20128/v1`.

> **потребители на npm:** Командата нарочно пропуска скриптове за инсталиране на пакети. Пакетите вече носят предварително компилираните собствени файлове. За това как да ги проверите, вижте [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **pnpm потребители:** флагът `--allow-build` е необходим, за да се активират собствени скриптове за компилация за `better-sqlite3` и `@swc/core`. Командата `pnpm approve-builds -g` не се поддържа за глобални инсталации на pnpm v11.

### Арка Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[Пакетът AUR](https://aur.archlinux.org/packages/omniroute-bin) инсталира OmniRoute и предоставя потребителска услуга systemd.

### От източника

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows бележка:** По подразбиране OmniRoute използва `%APPDATA%\omniroute`, когато наследената `%USERPROFILE%\.omniroute` директория не присъства. Задайте `DATA_DIR` да избере различно местоположение на директория с данни.

<!-- -->

> **Забележка:** `npm install` автоматично генерира `.env` от `.env.example` при първо изпълнение. Последващите инсталации няма да презапишат съществуващ `.env`, така че персонализациите се запазват. За повторно зареждане, изтрийте `.env` преди повторно изпълнение.

### Docker

Вижте [ръководството Docker](./DOCKER_GUIDE.md) за пълна настройка Docker, включително Compose profiles и Caddy HTTPS.

### Настолно приложение (Electron)

OmniRoute доставя десктоп обвивка, изградена на Electron 41 + electron-builder 26.10. Налични скриптове (корен на работното пространство):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Изданията на настолните инсталатори са прикачени към изданията GitHub. За пълното гмуркане в Electron (подписване, IPC мост, дистрибуции), вижте [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_.

### Сървър без глава (CI/automation)

За необслужвани настройки (Docker, Kubernetes, CI), използвайте:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

В комбинация с env vars (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET` и т.н.), това ви позволява да завъртите OmniRoute екземпляр, който е напълно скриптов.

### Опции CLI

| командване              | Описание                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `omniroute`             | Стартиране на сървър (`PORT=20128`, API и таблото за управление на един и същи порт)           |
| `omniroute setup`       | Насочвано включване в CLI за парола и първи доставчик                                          |
| `omniroute doctor`      | Изпълнете локални проверки на здравето, без да стартирате сървъра                              |
| `omniroute providers`   | Открийте, избройте, валидирайте и тествайте доставчици от CLI                                  |
| `omniroute config`      | конфигурация на инструмента CLI — списък, получаване, настройка, валидиране на конфигурации    |
| `omniroute status`      | Табло за управление на състоянието офлайн — версия, DB, инструменти, конфиг                    |
| `omniroute logs`        | Поточно предаване на регистрационни файлове за използване от API (поддържа `--follow`)         |
| `omniroute update`      | Проверете за или приложете OmniRoute актуализации                                              |
| `omniroute provider`    | Управление на връзките на доставчика — добавяне, списък, премахване, тестване, по подразбиране |
| `omniroute --port 3000` | Задайте canonical/API порт на 3000                                                             |
| `omniroute --mcp`       | Стартирайте MCP сървър (stdio транспорт)                                                       |
| `omniroute --no-open`   | Не отваряйте автоматично браузъра                                                              |
| `omniroute --help`      | Покажете помощ                                                                                 |

Настройката без глава може да бъде скриптирана с флагове или променливи на средата:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Изпълнете локална диагностика, без да отваряте таблото за управление:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Управлявайте доставчици от SSH или скриптове, без да отваряте таблото за управление:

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

## Конфигурация на инструмента CLI

### 1) Свържете доставчици и създайте API ключ

1. Отворете таблото за управление → `Providers` и свържете поне един доставчик ( ключ OAuth или API ).
2. Отворете таблото за управление → `Endpoints` и създайте API ключ.
3. (По избор) Отворете таблото за управление → `Combos` и задайте вашата резервна верига.

### 2) Насочете своя инструмент за кодиране

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Ако вашият редактор не може да изпрати `Authorization: Bearer ...`, използвайте вместо това токенизираната база за съвместимост:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Регистърът на заявките и историята на използването съхраняват тези пътища със `[redacted]` вместо ключа. Обратно прокси или регистрационен файл за достъп пред OmniRoute все още вижда пълния URL, така че предпочитайте заглавката `Authorization` винаги, когато редакторът може да го изпрати.

Работи с Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode и OpenAI-съвместим SDKs.

#### Автоматично конфигуриране с `setup-*`

Вместо да поставяте основния URL и ключа на ръка, оставете OmniRoute да напише собствената конфигурация на всеки инструмент от каталога на моделите на живо. Една команда за инструмент:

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

Всеки приема `--remote <url> --api-key <key>` за конфигуриране на локален инструмент срещу a** дистанционно** OmniRoute, плюс `--dry-run` за преглед. За да стартирате CLI с инжектиран правилен env и изобщо без написана конфигурация, използвайте общия стартер `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); наследените стартери за всеки инструмент `omniroute launch` (Claude Code) и `omniroute launch-codex` (Codex) остават налични.

За пълната таблица (какво пише всяка команда, всеки флаг, локално срещу отдалечено, основни URL `/v1` конвенции), вижте** [CLI интеграции](./CLI-INTEGRATIONS.md)** .

За подробна конфигурация на инструмент (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot и други), вижте специалния** [CLI Ръководство за инструменти](../reference/CLI-TOOLS.md)** .

---

## Настройка на протокол (MCP + A2A)

### Настройка MCP (моделен контекстен протокол)

Стартирайте MCP транспорт в режим stdio:

```bash
omniroute --mcp
```

Препоръчителен поток за валидиране:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### MCP клиентска конфигурация

**Claude Code:**

Claude Code се свързва през HTTP, който `omniroute --mcp` (stdio) не стартира. HTTP транспортът е изключен по подразбиране: първо го активирайте на работещия сървър. Когато влизането в таблото за управление е активирано, заявка без идентификационни данни получава `401`, така че подайте API ключ, който съдържа `mcp:connect` (или `manage`); ключ без `manage`/`admin` също се нуждае от обхват на всеки инструмент (вижте [MCP сървър → MCP обхват на инструмента](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Добавете към вашите MCP настройки (stdio, с ключа, така че повикващият да има принципал):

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

Или, когато `mcpTransport` е `streamable-http` (задайте го на `/dashboard/mcp` или с `omniroute mcp enable --transport streamable-http`), насочете записа на отдалечения MCP сървър на клиента към `http://localhost:20128/api/mcp/stream`.

Ключът пътува като `Authorization: Bearer <api-key>` (вижте [MCP сървър → отдалечен достъп](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) за отдалечени хостове; отдалеченият ключ се нуждае от `mcp:connect` плюс неговите read/write обхвати).

**Пълна MCP документация:** [MCP сървър README](../../open-sse/mcp-server/README.md) — инструменти, IDE конфигурации, Python/TS/Go клиенти. Справка на оператора за CCR/dedup инструментите за компресиране (маркери, предпоставки, обхвати за всеки инструмент, пагинация за извличане, диагностика): [Компресиращи машини → Предпоставки / ръководство за оператора](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Настройка A2A (протокол от агент към агент)

Потвърдете картата на агента:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Изпратете задача:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Пълна A2A документация:** [A2A сървър README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, умения, стрийминг, жизнен цикъл на задачата.

---

## Конфигурация за изчакване

### Основни изчаквания

За повечето внедрявания са ви необходими само тези две променливи:

| Променлива               | По подразбиране                | Цел                                                                                                                                                                  |
| ------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                       | Споделена базова линия за таймаут за стартиране на отговор нагоре, скрити таймаути на Undici, заявки за пръстови отпечатъци TLS и таймаути на API мост request/proxy |
| `STREAM_IDLE_TIMEOUT_MS` | наследява `REQUEST_TIMEOUT_MS` | Максимална празнина между поточно предаване, преди OmniRoute да прекрати SSE потока                                                                                  |

Обратната съвместимост се запазва: съществуващите `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` и други променливи за изчакване на слой все още работят и заместват споделената базова линия.

### Бележки, специфични за доставчика

За Claude Code-съвместими възходящи потоци (`anthropic-compatible-cc-*`), OmniRoute извлича изходящата `X-Stainless-Timeout` заглавка от разрешеното изчакване за извличане, така че изчакванията за четене от страна на доставчика остават в съответствие с вашата env конфигурация.

За Claude Code-съвместими обратни прокси сървъри на трети страни, OmniRoute запазва `anthropic-beta` зададения по подразбиране консервативен и, когато `Client Cache Control` е оставен на `Auto`, препраща само предоставени от клиента `cache_control` маркери. Активирайте превключвателя за всяка връзка „Разрешаване на редактиране на мислене бета“ само когато възходящият поток специално изисква редактирани Claude мислещи потоци.

### Разширени отмени на изчакване

| Променлива                               | По подразбиране                             | Цел                                                                                                       |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | наследява `REQUEST_TIMEOUT_MS`              | Времето за изчакване на отговора нагоре по веригата се използва, докато заглавките на отговора пристигнат |
| `FETCH_HEADERS_TIMEOUT_MS`               | наследява `FETCH_TIMEOUT_MS`                | Времево ограничение на Undici за получаване на заглавки на отговор нагоре по веригата                     |
| `FETCH_BODY_TIMEOUT_MS`                  | наследява `FETCH_TIMEOUT_MS`                | Времево ограничение на Undici между части от тялото нагоре (`0` го деактивира)                            |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Изчакване на Undici TCP свързване                                                                         |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Време за изчакване на сокет за поддържане на активност на Undici                                          |
| `TLS_CLIENT_TIMEOUT_MS`                  | наследява `FETCH_TIMEOUT_MS`                | Изчакване за TLS заявки за пръстови отпечатъци, направени чрез `wreq-js`                                  |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | наследява `REQUEST_TIMEOUT_MS` или `600000` | Време за изчакване за пренасочване на `/v1` прокси от API порт към порт на таблото за управление          |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Време за изчакване на входящата заявка на мостовия сървър API                                             |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Времето за изчакване на входящата заглавка на API мостовия сървър                                         |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Изчакване за поддържане на активност на мостовия сървър API                                               |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Времето за изчакване на неактивност на сокета на API мостовия сървър (`0` го деактивира)                  |

> **Забележка:** За заявки за поточно предаване `FETCH_TIMEOUT_MS` покрива само настройка на връзката / изчакване на първия отговор нагоре по веригата. След като потокът е активен, OmniRoute ще прекъсне само при действително спиране (`STREAM_IDLE_TIMEOUT_MS`) или неактивност на тялото на Undici (`FETCH_BODY_TIMEOUT_MS`).

### Съвместимост с обратен прокси

Ако стартирате OmniRoute зад Nginx, Caddy, Cloudflare или друг обратен прокси, уверете се, че времето за изчакване на прокси също е по-високо от времето за изчакване OmniRoute stream/fetch.

Прокси също прекъсва връзка, която остава безшумна твърде дълго. Колко дълго мълчи даден отговор зависи от вида му:

- А** поток** не мълчи. OmniRoute изпраща сърдечен ритъм на всеки 15 секунди (`SSE_HEARTBEAT_INTERVAL_MS`, `0` го изключва). Това е Anthropic `ping`, OpenAI парче без избор (празно парче по маршрута Gemini ) или `response.in_progress` събитие Responses. За други формати на поток сърдечният ритъм е `:` коментарен ред и се изпраща само когато `OMNIROUTE_SSE_COMMENTS=on`.
- А** без стрийминг** отговорът мълчи, докато не е готов. OmniRoute не изпраща нищо през това време, освен ако не зададете `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Прилага се за `/v1/messages`, `/v1/responses` и `/v1/chat/completions`.

Тези сигнали не се добавят, когато Bifrost sidecar или доставчик, зададен в `OMNIROUTE_SELF_HOSTED_PROVIDERS`, отговаря на `/v1/chat/completions`, или когато Bifrost предава `/v1/messages`. Там задайте ограничението на прокси сървъра над най-дългото мълчание на възходящия поток.

| Лимит                                             | Какво реже                                          | Какво да правя                                                                                                                                                                                                                               |
| ------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (по подразбиране 60 s) | Връзка без байт от OmniRoute за толкова дълго време | Потоците остават отворени поради сърдечния ритъм. За отговори без поточно предаване, задайте го над най-бавния си отговор или задайте `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Ръководството VM](../ops/VM_DEPLOYMENT_GUIDE.md) използва `600s`. |
| Cloudflare (грешка 524)                           | Връзка без байт от OmniRoute за 125 секунди         | Задайте `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. След това OmniRoute първо изпраща `200`. Късна грешка след това пристига като JSON тяло на грешка под този `200`. Само корпоративни зони могат да увеличат ограничението до 6000 секунди.  |
| `requestTimeout` на главния сървър                | Заявка, която клиентът не е изпратил след 300 s     | нищо Това е Node по подразбиране и OmniRoute не го задава на главния сървър. Не отрязва заявка, която е пълна и чака бавен отговор. В режим на разделен порт API портът използва `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (таблицата по-горе). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` е изключен по подразбиране. Вижте [ENVIRONMENT.md](../reference/ENVIRONMENT.md) за пълния текст.

---

## Режим с разделени портове

Стартирайте API и таблото за управление на отделни портове за разширени сценарии (обратно прокси, мрежова свързаност на контейнери):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:              http://localhost:20128/v1
# Табло за управление: http://localhost:20129
```

---

## Шаблон Void Linux (xbps-src).

За потребителите на Void Linux можете да създадете собствен пакет с помощта `xbps-src`. Запазете този блок като `srcpkgs/omniroute/template`:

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

## Актуализиране

Тези стъпки актуализират глобална npm install (`npm install -g omniroute`). Командата `omniroute update` изпълнява `npm install -g`.

1. **Архивирайте вашите данни.** Актуализацията прави копие само на програмните файлове CLI. Не копира вашата база данни.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Проверете за нова версия.**

   ```bash
   omniroute update --check
   ```

   Изходният код е `0`, когато сте актуални. `1` е, когато съществува по-нова версия или когато последната версия не може да бъде прочетена.

3. **Приложете актуализацията.**

   ```bash
   omniroute update --apply
   ```

   `--apply` не иска потвърждение. Добавете `--dry-run` вместо това, за да видите командата за инсталиране, без да я изпълнявате. За да актуализирате на ръка, изпълнете същата команда, която изпълнява програмата за актуализиране:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Рестартирайте сървъра.** Работещ сървър запазва старата версия, докато не се рестартира.

   ```bash
   omniroute restart
   ```

   Ако сте стартирали сървъра с `--port`, дайте същия `--port` тук. Ако systemd или pm2 стартира сървъра, рестартирайте го с този инструмент.

За да получите автоматично възстановяване, добавете флага към самата актуализация: `omniroute update --apply --rollback-on-failure`. Ако новата версия не стартира, програмата за актуализиране връща предишната версия и нейните данни обратно. Флагът не поправя актуализация, която вече е неуспешна без него. Работи за глобален npm install на Linux с демон услуга. Вижте [Възстановяване от неуспешна актуализация](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

За да възстановите резервно копие на данни, първо спрете сървъра. `omniroute restore` отказва да работи, докато сървърът работи.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Деинсталиране

| Команда                  | Действие                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Премахва системното приложение, но **запазва базата ви от данни и конфигурациите** в `~/.omniroute`. |
| `npm run uninstall:full` | Премахва приложението И окончателно **изтрива всички конфигурации, ключове и бази от данни**.        |

> За подробни инструкции за деинсталиране при всички методи вижте [UNINSTALL.md](./UNINSTALL.md).
