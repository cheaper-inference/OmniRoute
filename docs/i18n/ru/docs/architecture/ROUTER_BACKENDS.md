# Router Backends & Embedded Services — architecture contract (ADR) (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Статус:** Принял ·** Контекст:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Договор:** `domain/routing/routerBackends.ts` (введенный код — реестра попадает в [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Этот ADR определяет, как движки, совместимые с `ts` (native), `bifrost`, `cliproxy`, `9router` и VibeProxy, связаны друг с другом, поэтому участники перестают путать две вещи, которые архитектурно различны. В нем документируется типизированный реестр, созданный в ходе работы с реестром маршрутизатора, как единственный источник достоверных данных для этой модели.

## Ключевое различие — две ортогональные оси

Роль движка описывается **двумя независимыми осями**, совместно закодированными в
`RouterBackendDefinition` реестра:

1. **Жизненный цикл** (`RouterBackendLifecycle`) — _как запускается движок_:
   - `in-process` — работает внутри Node-процесса OmniRoute (нативный TS-конвейер).
   - `supervised` — локальный дочерний процесс, который OmniRoute устанавливает, запускает, останавливает и проверяет на работоспособность
     через `ServiceSupervisor`, а затем использует как подключение к провайдеру.
   - `external` — HTTP-эндпоинт, которому OmniRoute передаёт запросы, но которым **не** управляет
     (настраивается с помощью базового URL из переменной окружения).
   - `disabled` — зарегистрирован, но недоступен для выбора.
2. **Ось выбора** (бэкенд маршрутизации ретранслятора) — _перенаправляет ли ретранслятор ему запросы_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` в
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Ошибка, которой следует избегать: рассматривать «встроенный сервис» и «бэкенд маршрутизации» как один
список. Это не так. Движок с жизненным циклом `supervised` (9router/cliproxy) — это **подключение
к провайдеру, используемое нативным конвейером**, а не альтернативный бэкенд для перенаправления
запросов ретранслятором. `bifrost` представляет собой обратный случай — бэкенд для перенаправления запросов ретранслятором, который (исторически)
работал только как `external`.

## Реестр — единственный источник достоверной информации

Контракт `domain/routing/routerBackends.ts` (код находится в [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) один раз объявляет каждый механизм с его жизненным циклом, возможностями, идентификатором службы, портом по умолчанию, конфигурацией работоспособности и поддержкой телеметрии. Потребители ищут двигатели через `getRouterBackend(id)`, `listRouterBackends()` и `listRouterBackendsByCapability(cap)` вместо того, чтобы создавать для каждой коляски специальный корпус.

| Бэкэнд      | Жизненный цикл | Сервис (ось А) | Серверная часть реле (ось B) | Здоровье      | Порт по умолчанию |
| ----------- | -------------- | -------------- | ---------------------------- | ------------- | ----------------- |
| `ts`        | `in-process`   | —              | `ts` (родной)                | —             | —                 |
| `bifrost`   | `external`¹    | —¹             | `bifrost` / `auto`           | `/health`     | —                 |
| `cliproxy`  | `supervised`   | `cliproxy`     | — (провайдер)                | `/v1/models`  | 8317              |
| `9router`   | `supervised`   | `9router`      | — (провайдер)                | `/api/health` | 20130             |
| `vibeproxy` | `external`     | —              | — (адаптер провайдера)       | `/v1/models`  | —                 |

¹ Продвижение Bifrost на встроенную службу `supervised` (installable/startable из `/api/services/bifrost/`) отслеживается в [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; до тех пор, пока он не объединится, Bifrost будет `external` -only (доступен только через `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) позволяет вызывающим объектам фильтровать по тому, что на самом деле может делать движок, вместо жесткого кодирования ветвей для каждого идентификатора.

## Встроенные сервисы Axis A — (контролируемая сторона процесса)

- **Реестр контролируемых процессов:** `src/lib/services/bootstrap.ts` `SERVICES[]` (сегодня: `9router`, `cliproxy`).
- **Владелец жизненного цикла:** `src/lib/services/ServiceSupervisor.ts` — `start()` порождает дочерний элемент, шлюзует `waitForHealthy()` и вводит stdout/stderr в кольцевой буфер; `stop()` SIGTERM→SIGKILL; все сериализовано под замком.
- **Государственный союз** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` плюс ортогональный `HealthState = healthy | unhealthy | unknown`.
- **Почему отдельный процесс (а не внутрипроцессный SDK)?** Изоляция процессов — это то, что делает install/start/stop/health/logs независимо управляемым для каждой боковой машины и позволяет применять защиту от возникновения шлейфа. Моделирование внутрипроцессного адаптера — это будущая работа. — Флаг возможности `native-hot-path` — это место, где это будет выражено.

### Контракт маршрута жизненного цикла (`/api/services/<tool>/…`)

Коды состояния**state/verb/path-specific по дизайну** — это договор, а не противоречие:

| Вызов                        | Состояние                           | Статус                               |
| ---------------------------- | ----------------------------------- | ------------------------------------ |
| `POST .../start`             | сервис `not_installed`              | **409** (предварительное условие)    |
| `POST .../stop`              | уже остановился                     | **200** (идемпотентный режим работы) |
| `GET .../status`             | OK                                  | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | провал появления                    | **503** (переходной)                 |
| `GET .../status`, `.../stop` | неперехваченная ошибка              | **500**                              |
| `GET /api/services/<x>/logs` | неизвестный инструмент `<x>`        | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | отсутствует `X-Reveal-Confirm: yes` | **403** (только 9маршрутизатор)      |
| **любой** `/api/services/*`  | абонент не loopback/private-LAN     | **403 LOCAL_ONLY**                   |

Все тела ошибок формируются с помощью `createErrorResponse()` → `{ error: { message, type }, requestId }`, где `type` выводится из статуса (`500→server_error`, `404→not_found`, `409→conflict`, иначе `invalid_request`) и является машинным дискриминатором. Сообщения предварительно очищаются (`sanitizeErrorMessage()`, Hard Rule #12).

**Защитная петля** является наиболее распространенным источником `403`: `/api/services/` находится в `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`), и `src/server/authz/policies/management.ts` отклоняет любой вызывающий абонент без обратной связи или нечастной локальной сети.** перед аутентификацией** , поскольку эти маршруты порождают дочерние процессы (жесткие правила 15 и 17). Добраться до них через общественный туннель — это задумано `403`.

## Серверная часть маршрутизации реле оси B — (отправочная сторона)

Путь прокси-сервера ретрансляции `/api/v1/relay/chat/completions` выбирает серверную часть отправки. `/v1/chat/completions` и `/v1/messages` считывают одни и те же настройки через `src/shared/services/bifrost/bifrostRouting.ts` и сохраняют некоторые запросы в собственном конвейере: см. [Конечные точки Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Выбор** (`resolveRelayRoutingBackend`): один глобальный переключатель env — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Если не установлено, `auto` когда Bifrost настроен + включен, иначе `ts`.
- **Поведение:**
  - `bifrost` (принудительно): сбой Bifrost → hard `502`, без резервного варианта. Запрос, который остается собственным (переключатель редактирования включен, иначе защита агента откажет клиенту), обслуживается собственным конвейером.
  - `auto`: попробуй Bifrost, на failure/cooldown молча провалится на родной.
  - `ts` /post-fallback: собственный конвейер `open-sse` translator/executor.
- **Остывать:** Время восстановления отказа per-`baseUrl` в `bifrostCooldown.ts`.

Выбор** сегодня «все или ничего» на эстафетном уровне** — на `release/v3.8.43` нет замены механизма для каждого поставщика или для каждого запроса. Шлюз для каждого запроса добавляется в рамках работы с дополнительным манифестом ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) манифест + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), который позволяет `auto` маршрутизировать через Bifrost только поставщиков, отвечающих критериям манифеста.

## Интеграция с панелью управления

Панель управления сервисами каждые 5 секунд опрашивает `GET /api/services/<tool>/status` через
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
получая `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Общего провайдера контекста доступности нет —
каждый компонент вызывает хук отдельно для каждого инструмента. При `!res.ok` хук сейчас отображает
только `HTTP <status>`; сопоставление поля `error.type` с понятным пользователю объяснением —
это запланированное улучшение UX, а не изменение контракта.

## Последствия

- Новые движки однократно регистрируются в `ROUTER_BACKENDS`; потребители получают их через запросы
  возможностей без добавления новых ветвей для каждого идентификатора.
- Ответ на вопрос «Это сервис или бэкенд маршрутизации?» определяется полем `lifecycle`, а не
  тем, в каком списке оказался идентификатор.
- Супервизия Bifrost (#5817) и перенос критического пути на нативную реализацию (#5670) основаны на этом
  общем контракте, а не на специальной обработке каждого сайдкара.
