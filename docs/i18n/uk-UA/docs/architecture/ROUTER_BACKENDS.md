# Router Backends & Embedded Services — architecture contract (ADR) (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Статус:** прийнято ·** контекст:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Договір:** `domain/routing/routerBackends.ts` (введений код — реєстру містить [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Цей ADR визначає, як `ts` (нативний), `bifrost`, `cliproxy`, `9router` та VibeProxy-сумісні двигуни пов’язані один з одним, тому учасники перестають плутати дві речі, які є архітектурно різними. Він документує типізований реєстр, введений роботою реєстру маршрутизатора-сервера, як єдине джерело істини для цієї моделі.

## Ключова відмінність — дві ортогональні осі

Роль рушія описується **двома незалежними осями**, які разом закодовано в
`RouterBackendDefinition` реєстру:

1. **Життєвий цикл** (`RouterBackendLifecycle`) — _як працює рушій_:
   - `in-process` — працює всередині процесу Node OmniRoute (нативний конвеєр TS).
   - `supervised` — локальний дочірній процес, який OmniRoute встановлює/запускає/зупиняє/перевіряє
     через `ServiceSupervisor`, а потім використовує як підключення до провайдера.
   - `external` — кінцева точка HTTP, до якої OmniRoute спрямовує запити, але якою **не** керує
     (налаштовується базовою URL-адресою через змінну середовища).
   - `disabled` — зареєстрований, але недоступний для вибору.
2. **Вісь вибору** (бекенд маршрутизації ретранслятора) — _чи спрямовує ретранслятор запити до нього_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` у
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Помилка, якої слід уникати: розглядати «вбудований сервіс» і «бекенд маршрутизації» як один
список. Це не так. Рушій `supervised` (9router/cliproxy) — це **підключення до
провайдера, яке використовує нативний конвеєр**, а не альтернативний бекенд диспетчеризації
ретранслятора. `bifrost` — навпаки: це бекенд диспетчеризації ретранслятора, який (історично)
був лише `external`.

## Єдине джерело правди в реєстрі —

Контракт `domain/routing/routerBackends.ts` (код містить [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) один раз оголошує кожен механізм із його життєвим циклом, можливостями, ідентифікатором служби, портом за замовчуванням, конфігурацією працездатності та підтримкою телеметрії. Споживачі шукають двигуни за допомогою `getRouterBackend(id)`, `listRouterBackends()` і `listRouterBackendsByCapability(cap)` замість спеціального кожуха кожної коляски.

| Backend     | Життєвий цикл | Сервіс (вісь A) | Сервер реле (вісь B)   | Здоров'я      | Порт за замовчуванням |
| ----------- | ------------- | --------------- | ---------------------- | ------------- | --------------------- |
| `ts`        | `in-process`  | —               | `ts` (рідний)          | —             | —                     |
| `bifrost`   | `external`¹   | —¹              | `bifrost` / `auto`     | `/health`     | —                     |
| `cliproxy`  | `supervised`  | `cliproxy`      | — (постачальник)       | `/v1/models`  | 8317                  |
| `9router`   | `supervised`  | `9router`       | — (постачальник)       | `/api/health` | 20130                 |
| `vibeproxy` | `external`    | —               | — (адаптер провайдера) | `/v1/models`  | —                     |

¹ Перехід Bifrost до вбудованої служби `supervised` (installable/startable від `/api/services/bifrost/`) відстежується в [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; поки він не об’єднається, Bifrost є `external` -only (доступний лише через `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) дозволяє користувачам фільтрувати за тим, що насправді може зробити механізм, а не жорстко кодувати гілки за ідентифікаторами.

## Вбудовані служби Axis A — (контрольована сторона процесу)

- **Реєстр контрольованих процесів:** `src/lib/services/bootstrap.ts` `SERVICES[]` (сьогодні: `9router`, `cliproxy`).
- **Власник життєвого циклу:** `src/lib/services/ServiceSupervisor.ts` — `start()` породжує дочірній елемент, відкриває `waitForHealthy()`, вставляє stdout/stderr в кільцевий буфер; `stop()` SIGTERM→SIGKILL; все серіалізовано під замком.
- **державний союз** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` плюс ортогональний `HealthState = healthy | unhealthy | unknown`.
- **Чому окремий процес (а не внутрішній процес SDK)?** Ізоляція процесу — це те, що робить install/start/stop/health/logs незалежно керованим для кожної коляски та дозволяє застосувати loopback spawn-guard. Моделювання `native-hot-path` адаптера — — майбутня робота.

### Договір маршруту життєвого циклу (`/api/services/<tool>/…`)

Коди стану є**state/verb/path-specific за дизайном** — це контракт, а не невідповідність:

| Телефонуйте                     | Хвороба                           | Статус                               |
| ------------------------------- | --------------------------------- | ------------------------------------ |
| `POST .../start`                | служба `not_installed`            | **409** (передумова)                 |
| `POST .../stop`                 | вже зупинено                      | **200** (ідемпотент без операції)    |
| `GET .../status`                | OK                                | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                | збій ікри                         | **503** (перехідний)                 |
| `GET .../status`, `.../stop`    | неперехоплена помилка             | **500**                              |
| `GET /api/services/<x>/logs`    | невідомий інструмент `<x>`        | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`     | відсутній `X-Reveal-Confirm: yes` | **403** (лише маршрутизатор 9)       |
| **будь-який** `/api/services/*` | абонент не loopback/private-LAN   | **403 LOCAL_ONLY**                   |

Усі тіла помилок формуються за допомогою `createErrorResponse()` → `{ error: { message, type }, requestId }`, де `type` походить від статусу (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) і є дискримінатором, який виконує машина. Повідомлення попередньо очищаються (`sanitizeErrorMessage()`, Hard Rule #12).

**Петлевий охоронець** є найпоширенішим джерелом `403`: `/api/services/` міститься в `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`), а `src/server/authz/policies/management.ts` відхиляє будь-який абонент, що не виконує петлю/не приватну локальну мережу** перед авт** , оскільки ці маршрути породжують дочірні процеси (жорсткі правила 15 і 17). Дістатися до них через громадський тунель за задумом `403`.

## Сервер маршрутизації ретрансляції Axis B — (сторона відправлення)

Проксі-шлях ретрансляції `/api/v1/relay/chat/completions` вибирає серверну частину відправлення. `/v1/chat/completions` і `/v1/messages` зчитують однакові параметри через `src/shared/services/bifrost/bifrostRouting.ts` і зберігають деякі запити на рідному конвеєрі: див. [Кінцеві точки Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Вибір** (`resolveRelayRoutingBackend`): один глобальний перемикач env — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Якщо не встановлено, `auto` коли Bifrost налаштовано,+ увімкнено, інакше `ts`.
- **Поведінка:**
  - `bifrost` (примусово): збій Bifrost → жорсткий `502`, без резервного варіанту. Запит, який залишається рідним (увімкнено перемикач редагування, або агент-охоронець відмовив би клієнту), обслуговується рідним конвеєром.
  - `auto`: спробуй Біфрост, на failure/cooldown тихо провалиться на рідну.
  - `ts` / post-fallback: власний конвеєр `open-sse` translator/executor.
- **Зарядка:** per-`baseUrl` відмова відновлення в `bifrostCooldown.ts`.

Відбір є** сьогодні на рівні естафети все або нічого** — немає заміни двигуна для кожного постачальника чи запиту на `release/v3.8.43`. Шлюз для кожного запиту додається роботою маніфесту побічної коляски ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), яка дозволяє `auto` направляти через Bifrost лише постачальників, які відповідають вимогам маніфесту.

## Інтеграція з панеллю керування

Панель керування сервісами опитує `GET /api/services/<tool>/status` кожні 5 с через
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
отримуючи `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Спільного контекстного провайдера доступності немає —
кожен компонент викликає хук окремо для кожного інструмента. За умови `!res.ok` хук наразі повертає
лише `HTTP <status>`; зіставлення поля `error.type` зі зрозумілим для користувача поясненням є
запланованим покращенням UX, а не зміною контракту.

## Наслідки

- Нові рушії реєструються один раз у `ROUTER_BACKENDS`; споживачі отримують до них доступ через запити
  можливостей без нових умовних гілок для кожного ідентифікатора.
- Відповідь на запитання «Це сервіс чи бекенд маршрутизації?» визначається полем `lifecycle`, а не
  тим, у якому списку випадково з’явився ідентифікатор.
- Нагляд за Bifrost (#5817) і перенесення критичного шляху на нативну реалізацію (#5670) спираються на цей
  спільний контракт замість спеціальної обробки кожного допоміжного процесу.
