# 📖 Setup Guide — OmniRoute (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Комплетна референца за подешавање OmniRoute-а. За брзу верзију погледајте [Брзи почетак у README-у](../README.md#-quick-start).

## Садржај

- [Методе инсталације](#install-methods)
- [Конфигурација алата CLI](#cli-tool-configuration)
- [Подешавање протокола (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Конфигурација временског ограничења](#timeout-configuration)
- [Сплит-Порт Моде](#split-port-mode)
- [Воид Linux (кбпс-срц)](#void-linux-xbps-src-template)
- [Ажурирање](#updating)
- [Деинсталирање](#uninstalling)

---

<a id="install-methods"></a>

## Методе инсталације

### нпм (препоручено)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Контролна табла се отвара на `http://localhost:20128` и API база URL је `http://localhost:20128/v1`.

> **нпм корисници:** Команда намерно прескаче скрипте за инсталацију пакета. Пакети већ садрже унапред изграђене изворне датотеке. Како да их проверите, погледајте [нпм инсталл-сцриптс блоцкед](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### пнпм

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **пнпм корисници:** `--allow-build` заставица је потребна да би се омогућиле изворне скрипте за прављење `better-sqlite3` и `@swc/core`. Команда `pnpm approve-builds -g` није подржана за глобалне инсталације на пнпм в11.

### Арцх Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[AUR пакет](https://aur.archlinux.org/packages/omniroute-bin) инсталира OmniRoute и пружа системски кориснички сервис.

### Фром Соурце

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows напомена:** Подразумевано, OmniRoute користи `%APPDATA%\omniroute` када стари `%USERPROFILE%\.omniroute` директоријум није присутан. Подесите `DATA_DIR` да изабере другу локацију директоријума података.

<!-- -->

> **Напомена:** `npm install` аутоматски генерише `.env` из `.env.example` при првом покретању. Наредне инсталације неће преписати постојећи `.env`, тако да су прилагођавања сачувана. Да бисте поново започели, избришите `.env` пре поновног покретања.

### Docker

Погледајте [водич Docker](./DOCKER_GUIDE.md) за комплетно подешавање Docker укључујући Цомпосе профиле и Цадди HTTPS.

### Апликација за рачунар (Electron)

OmniRoute испоручује десктоп омот направљен на Electron 41 + елецтрон-буилдер 26.10. Доступне скрипте (основни радни простор):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Издања десктоп инсталационих програма су приложена уз GitHub издања. За комплетан Electron дееп-диве (потписивање, IPC бридге, дистрос), погледајте [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(цриадо ем фасе постериор)_.

### Сервер без главе (CI/automation)

За подешавања без надзора (Docker, Кубернетес, CI), користите:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

У комбинацији са енв варс-има (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, итд.), ово вам омогућава да покренете OmniRoute инстанцу која је потпуно скриптована.

### CLI Опције

| Цомманд                 | Опис                                                                            |
| ----------------------- | ------------------------------------------------------------------------------- |
| `omniroute`             | Покрените сервер (`PORT=20128`, API и контролна табла на истом порту)           |
| `omniroute setup`       | Вођени CLI онбоардинг за лозинку и првог провајдера                             |
| `omniroute doctor`      | Покрените локалне провере здравља без покретања сервера                         |
| `omniroute providers`   | Откријте, наведите, потврдите и тестирајте добављаче из CLI                     |
| `omniroute config`      | конфигурација CLI алата — листа, добијање, подешавање, провера конфигурација    |
| `omniroute status`      | Контролна табла статуса ван мреже — верзија, DB, алати, конфигурација           |
| `omniroute logs`        | Стреам евиденције коришћења из API (подржава `--follow`)                        |
| `omniroute update`      | Проверите или примените OmniRoute ажурирања                                     |
| `omniroute provider`    | Управљајте везама провајдера — додај, излистај, уклони, тестирај, подразумевано |
| `omniroute --port 3000` | Поставите canonical/API порт на 3000                                            |
| `omniroute --mcp`       | Покрените MCP сервер (стдио транспорт)                                          |
| `omniroute --no-open`   | Немојте аутоматски отварати претраживач                                         |
| `omniroute --help`      | Покажи помоћ                                                                    |

Подешавање без главе може бити скриптовано са заставицама или променљивим окружења:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Покрените локалну дијагностику без отварања контролне табле:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Управљајте провајдерима из SSH или скрипти без отварања контролне табле:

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

## Конфигурација алата CLI

### 1) Повежите добављаче и креирајте API кључ

1. Отворите Дасхбоард → `Providers` и повежите најмање једног провајдера (OAuth или API кључ).
2. Отворите Дасхбоард → `Endpoints` и креирајте API кључ.
3. (Опционално) Отворите Дасхбоард → `Combos` и поставите резервни ланац.

### 2) Усмерите свој алат за кодирање

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Ако ваш уређивач не може да пошаље `Authorization: Bearer ...`, уместо тога користите токенизовану базу компатибилности:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Дневник захтева и историја коришћења чувају ове путање са `[redacted]` уместо кључа. Обрнути прокси или приступни дневник испред OmniRoute и даље види цео URL, па преферирајте `Authorization` заглавље кад год уређивач може да га пошаље.

Ради са Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode и SDKs компатибилним са ОпенАИ.

#### Аутоматско конфигурисање помоћу `setup-*`

Уместо да ручно лепите основни URL и кључ, нека OmniRoute напише сопствену конфигурацију сваког алата из каталога модела уживо. Једна команда по алату:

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

Сваки прихвата `--remote <url> --api-key <key>` да конфигурише локални алат против а** даљински** OmniRoute, плус `--dry-run` за преглед. Да бисте покренули CLI са убаченим правим енв-ом и без написане конфигурације, користите генерички покретач `omniroute run <target>` (цлауде, цодек, аидер, гоосе, опенцоде, квен, гемини); застарели покретачи по алату `omniroute launch` (Claude Code) и `omniroute launch-codex` (Codex) остају доступни.

За пуну табелу (шта свака команда пише, сваку заставицу, локалне против удаљене, `/v1` конвенције о основном УРЛ-у), погледајте** [CLI Интегратионс](./CLI-INTEGRATIONS.md)** .

За детаљну конфигурацију по алату (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Кило Цоде, Copilot, и више), погледајте** [CLI Водич за алате](../reference/CLI-TOOLS.md)** .

---

## Подешавање протокола (MCP + A2A)

### MCP подешавање (протокол контекста модела)

Покрените MCP транспорт у стдио режиму:

```bash
omniroute --mcp
```

Препоручени ток валидације:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Конфигурација MCP клијента

**Claude Code:**

Claude Code се повезује преко HTTP, који `omniroute --mcp` (стдио) не почиње. HTTP транспорт је подразумевано искључен: прво га омогућите на покренутом серверу. Када је пријава на контролну таблу омогућена, захтев без акредитива добија `401`, па проследите API кључ који држи `mcp:connect` (или `manage`); кључу без `manage`/`admin` такође је потребан опсег сваке алатке (погледајте [MCP Сервер → MCP опсег алата](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Додајте у своја MCP подешавања (стдио, са кључем тако да позивалац има принципала):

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

Или, када је `mcpTransport` `streamable-http` (подесите га на `/dashboard/mcp` или са `omniroute mcp enable --transport streamable-http`), усмерите клијентов даљински унос MCP сервера на `http://localhost:20128/api/mcp/stream`.

Кључ путује као `Authorization: Bearer <api-key>` (погледајте [MCP сервер → Даљински приступ](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) за удаљене хостове; удаљеном кључу је потребан `mcp:connect` плус његови read/write опсеги).

**Комплетна MCP документација:** [MCP сервер README](../../open-sse/mcp-server/README.md) — алати, IDE конфигурације, Python/TS/Go клијенти. Референца за оператера за алате за компресију CCR/dedup (маркери, предуслови, опсези по алату, пагинација за проналажење, дијагностика): [Мотори компресије → Предуслови / водич за оператера](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### A2A подешавање (протокол агент-то-агент)

Верификујте картицу агента:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Пошаљите задатак:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Комплетна A2A документација:** [A2A сервер README](../../src/lib/a2a/README.md) — ЈСОН-РПЦ 2.0, вештине, стримовање, животни циклус задатка.

---

## Конфигурација временског ограничења

### Басиц Тимеоутс

За већину имплементација потребне су вам само ове две варијабле:

| Променљива               | Подразумевано                | сврха                                                                                                                                                                                           |
| ------------------------ | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                     | Заједничка основна линија за временско ограничење упстреам одговор-почетак, скривена Ундици временска ограничења, TLS захтеве за отиске прстију и API бридге request/proxy временска ограничења |
| `STREAM_IDLE_TIMEOUT_MS` | наследи `REQUEST_TIMEOUT_MS` | Максимални размак између делова стримовања пре него OmniRoute прекине SSE ток                                                                                                                   |

Компатибилност унатраг је очувана: постојеће `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` и друге варијабле временског ограничења по слоју и даље раде и замењују заједничку основну линију.

### Напомене специфичне за провајдера

За Claude Code-компатибилне упстреамове (`anthropic-compatible-cc-*`), OmniRoute изводи излазно `X-Stainless-Timeout` заглавље из решеног временског ограничења преузимања тако да временска ограничења читања на страни добављача остају усклађена са вашом конфигурацијом окружења.

За реверзне проксије компатибилне Claude Code независних произвођача, OmniRoute држи подразумевани `anthropic-beta` сет конзервативним и, када је `Client Cache Control` остављен на `Auto`, прослеђује само `cache_control` маркере које обезбеђује клијент. Омогућите прекидач „Омогући бета-размишљање редиговања“ по вези само када узводни изричито захтева редиговане Claude токове размишљања.

### Адванцед Тимеоут Оверридес

| Променљива                               | Подразумевано                               | сврха                                                                                    |
| ---------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | наследи `REQUEST_TIMEOUT_MS`                | Временско ограничење за почетак одговора се користи док не стигну заглавља одговора      |
| `FETCH_HEADERS_TIMEOUT_MS`               | наследи `FETCH_TIMEOUT_MS`                  | Ундици временско ограничење за примање узводних заглавља одговора                        |
| `FETCH_BODY_TIMEOUT_MS`                  | наследи `FETCH_TIMEOUT_MS`                  | Ундици временско ограничење између горњих делова тела (`0` га онемогућава)               |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                     | Ундици TCP Цоннецт тимеоут                                                               |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                      | Временско ограничење утичнице у стању мировања у стању мировања                          |
| `TLS_CLIENT_TIMEOUT_MS`                  | наследи `FETCH_TIMEOUT_MS`                  | Временско ограничење за захтеве за TLS отиске прстију направљене преко `wreq-js`         |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | наслеђује `REQUEST_TIMEOUT_MS` или `600000` | Временско ограничење за прослеђивање `/v1` проксија са API порта на порт контролне табле |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`  | Временско ограничење долазног захтева на API бридге серверу                              |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                     | Временско ограничење долазног заглавља на API бридге серверу                             |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                      | Временско ограничење одржавања на API бридге серверу                                     |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                         | Временско ограничење неактивности утичнице на API бридге серверу (`0` га онемогућава)    |

> **Напомена:** За захтеве за стримовање, `FETCH_TIMEOUT_MS` покрива само подешавање везе / чекање на први одговор узводно. Једном када је ток активан, OmniRoute ће прекинути само при стварном застоју (`STREAM_IDLE_TIMEOUT_MS`) или неактивности тела Ундици (`FETCH_BODY_TIMEOUT_MS`).

### Компатибилност обрнутог проксија

Ако покрећете OmniRoute иза Нгинк-а, Цадди-ја, Cloudflare или другог обрнутог проксија, уверите се да су временска ограничења проксија такође већа од ваших OmniRoute stream/fetch временских ограничења.

Прокси такође прекида везу која је нечујна предуго. Колико дуго ће одговор бити тих зависи од његове врсте:

- А** поток** не ћути. OmniRoute шаље откуцај срца сваких 15 с (`SSE_HEARTBEAT_INTERVAL_MS`, `0` га искључује). То је Anthropic `ping`, OpenAI комад без избора (празан комад на Gemini рути) или `response.in_progress` догађај Респонсес. За друге формате стрима откуцај срца је `:` линија коментара и шаље се само када `OMNIROUTE_SSE_COMMENTS=on`.
- А** нон-стреаминг** одговор ћути док није спреман. OmniRoute не шаље ништа за то време осим ако не поставите `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Односи се на `/v1/messages`, `/v1/responses` и `/v1/chat/completions`.

Ови сигнали се не додају када Бифрост сидецар, или провајдер постављен у `OMNIROUTE_SELF_HOSTED_PROVIDERS`, одговори `/v1/chat/completions`, или када Бифрост емитује `/v1/messages`. Тамо подесите прокси ограничење изнад најдуже тишине узводног.

| Лимит                                           | Шта сече                                           | шта да се ради                                                                                                                                                                                                                             |
| ----------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Нгинк `proxy_read_timeout` (подразумевано 60 с) | Веза без бајта из OmniRoute толико дуго            | Потоци остају отворени због откуцаја срца. За одговоре који се не емитују, поставите га изнад најспоријег одговора или поставите `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. [Водич VM](../ops/VM_DEPLOYMENT_GUIDE.md) користи `600s`.             |
| Cloudflare (грешка 524)                         | Веза без бајта од OmniRoute 125 секунди            | Сет `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. После тог времена OmniRoute прво шаље `200`. Касна грешка тада долази као тело грешке JSON испод тог `200`. Само Ентерприсе зоне могу повећати ограничење, до 6.000 секунди.                 |
| `requestTimeout` главног сервера                | Захтев који клијент није завршио слање након 300 с | Ништа. То је подразумевана вредност чвора и OmniRoute га не поставља на главни сервер. Не сече захтев који је потпун и чека спор одговор. У режиму подељеног порта API порт користи `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (табела изнад). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` је подразумевано искључен. Погледајте [ENVIRONMENT.md](../reference/ENVIRONMENT.md) за цео текст.

---

## Режим одвојених портова

Покрените API и контролну таблу на одвојеним портовима за напредне сценарије (обрнути прокси, умрежавање контејнера):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:              http://localhost:20128/v1
# Контролна табла:  http://localhost:20129
```

---

## Воид Linux (кбпс-срц) шаблон

За кориснике Воид Linux, можете да направите изворни пакет користећи `xbps-src`. Сачувајте овај блок као `srcpkgs/omniroute/template`:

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

## Ажурирање

Ови кораци ажурирају глобални npm install (`npm install -g omniroute`). Команда `omniroute update` покреће `npm install -g`.

1. **Направите резервну копију података.** Ажурирање прави копију само програмских датотека CLI. Не копира вашу базу података.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Проверите да ли постоји нова верзија.**

   ```bash
   omniroute update --check
   ```

   Излазни код је `0` када сте у току. `1` је када постоји новија верзија или када се најновија верзија не може прочитати.

3. **Примените ажурирање.**

   ```bash
   omniroute update --apply
   ```

   `--apply` не тражи потврду. Уместо тога додајте `--dry-run` да бисте видели команду за инсталацију без њеног покретања. Да бисте ручно ажурирали, покрените исту команду коју покреће програм за ажурирање:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Поново покрените сервер.** Покренути сервер задржава стару верзију док се поново не покрене.

   ```bash
   omniroute restart
   ```

   Ако сте покренули сервер са `--port`, дајте исти `--port` овде. Ако системд или пм2 покреће сервер, поново га покрените помоћу тог алата.

Да бисте добили аутоматски опоравак, додајте ознаку самом ажурирању: `omniroute update --apply --rollback-on-failure`. Ако се нова верзија не покрене, програм за ажурирање враћа претходну верзију и њене податке. Ознака не поправља ажурирање које већ није успело без њега. Ради за глобални npm install на Linux са даемон сервисом. Погледајте [Опоравак од неуспелог ажурирања](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Да бисте вратили резервну копију података, прво зауставите сервер. `omniroute restore` одбија да се покрене док је сервер укључен.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Деинсталација

| Команда                  | Радња                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Уклања системску апликацију, али **задржава вашу базу података и конфигурације** у `~/.omniroute`. |
| `npm run uninstall:full` | Уклања апликацију И трајно **брише све конфигурације, кључеве и базе података**.                   |

> Детаљна упутства за деинсталацију за све методе потражите у [UNINSTALL.md](./UNINSTALL.md).
