# Router Backends & Embedded Services — architecture contract (ADR) (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Статус:** прието ·** Контекст:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Договор:** `domain/routing/routerBackends.ts` (въведения — код на регистъра се приземява с [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Тази ADR описва как `ts` (натив), `bifrost`, `cliproxy`, `9router` и VibeProxy-съвместими двигатели се свързват един с друг, така че участниците да спрат да смесват две неща, които са архитектурно различни. Той документира въведения регистър, въведен от работата на рутер-бекенд-регистър като единствен източник на истина за този модел.

## Основното разграничение — две ортогонални оси

Ролята на дадена машина се описва чрез **две независими оси**, кодирани заедно в
`RouterBackendDefinition` на регистъра:

1. **Жизнен цикъл** (`RouterBackendLifecycle`) — _как се изпълнява машината_:
   - `in-process` — изпълнява се в Node процеса на OmniRoute (вградения TS конвейер).
   - `supervised` — локален дъщерен процес, който OmniRoute инсталира/стартира/спира/проверява за изправност
     чрез `ServiceSupervisor`, след което го използва като връзка с доставчик.
   - `external` — HTTP крайна точка, към която OmniRoute насочва заявки, но **не** управлява
     (конфигурира се чрез базов URL адрес от променлива на средата).
   - `disabled` — регистрирана, но недостъпна за избор.
2. **Ос за избор** (система за маршрутизиране на препредаването) — _дали препредаващият слой насочва заявки към нея_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` в
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Грешката, която трябва да се избягва, е „вградена услуга“ и „система за маршрутизиране“ да се третират като един
списък. Те не са едно и също. Машина със статус `supervised` (9router/cliproxy) е **връзка с
доставчик, използвана от вградения конвейер**, а не алтернативна система за насочване на заявки от препредаващия слой.
При `bifrost` е обратното — това е система за насочване на заявки от препредаващия слой, която (исторически)
е била само `external`.

## Регистърът — единствен източник на истина

Договорът `domain/routing/routerBackends.ts` (кодът се приземява с [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) декларира всеки двигател веднъж, с неговия жизнен цикъл, възможности, идентичност на услугата, порт по подразбиране, конфигурация за изправност и поддръжка на телеметрия. Потребителите търсят двигатели чрез `getRouterBackend(id)`, `listRouterBackends()` и `listRouterBackendsByCapability(cap)` вместо да поставят в специален корпус всеки кош.

| Бекенд      | Жизнен цикъл | Обслужване (ос A) | Задна част на реле (ос B) | здраве        | Порт по подразбиране |
| ----------- | ------------ | ----------------- | ------------------------- | ------------- | -------------------- |
| `ts`        | `in-process` | —                 | `ts` (роден)              | —             | —                    |
| `bifrost`   | `external`¹  | —¹                | `bifrost` / `auto`        | `/health`     | —                    |
| `cliproxy`  | `supervised` | `cliproxy`        | — (доставчик)             | `/v1/models`  | 8317                 |
| `9router`   | `supervised` | `9router`         | — (доставчик)             | `/api/health` | 20130                |
| `vibeproxy` | `external`   | —                 | — (адаптер на доставчик)  | `/v1/models`  | —                    |

¹ Повишаването на Bifrost до вградена услуга на `supervised` (installable/startable от `/api/services/bifrost/`) се проследява в [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; докато не се слее, Bifrost е `external` -only (достъпен единствено чрез `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) позволяват на повикващите да филтрират по това, което машината действително може да направи, вместо да кодира твърдо разклонения за id.

## Ос A — вградени услуги (контролирана страна на процеса)

- **Регистър на контролираните процеси:** `src/lib/services/bootstrap.ts` `SERVICES[]` (днес: `9router`, `cliproxy`).
- **Собственик на жизнения цикъл:** `src/lib/services/ServiceSupervisor.ts` — `start()` ражда детето, отваря `waitForHealthy()`, докосва stdout/stderr в пръстен буфер; `stop()` SIGTERM→SIGKILL; всички сериализирани под ключалка.
- **Държавен съюз** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, плюс ортогонален `HealthState = healthy | unhealthy | unknown`.
- **Защо отделен процес (а не in-proc SDK)?** Изолацията на процеса е това, което прави install/start/stop/health/logs независимо контролиран за кош и позволява да се приложи loopback spawn-guard. Моделирането на in-proc адаптер е бъдеща работа. — `native-hot-path` флагът за възможност е мястото, където това ще бъде изразено.

### Договор за маршрут на жизнения цикъл (`/api/services/<tool>/…`)

Кодовете за състояние са**state/verb/path-specific по дизайн** — това е договорът, а не несъответствие:

| Обадете се                     | Състояние                             | Статус                               |
| ------------------------------ | ------------------------------------- | ------------------------------------ |
| `POST .../start`               | услуга `not_installed`                | **409** (предварително условие)      |
| `POST .../stop`                | вече е спряно                         | **200** (идемпотент без операция)    |
| `GET .../status`               | OK                                    | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`               | провал на хайвера                     | **503** (преходно)                   |
| `GET .../status`, `.../stop`   | неуловена грешка                      | **500**                              |
| `GET /api/services/<x>/logs`   | неизвестен инструмент `<x>`           | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`    | липсва `X-Reveal-Confirm: yes`        | **403** (само за 9 рутер)            |
| **всякакви** `/api/services/*` | обаждащият се не loopback/private-LAN | **403 LOCAL_ONLY**                   |

Всички тела на грешки са оформени от `createErrorResponse()` → `{ error: { message, type }, requestId }`, където `type` се извлича от състоянието (`500→server_error`, `404→not_found`, `409→conflict`, иначе `invalid_request`) и е машинно действащият дискриминатор. Съобщенията се дезинфекцират предварително (`sanitizeErrorMessage()`, Hard Rule #12).

**Обратният предпазител** е най-често срещаният източник на `403`: `/api/services/` е в `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) и `src/server/authz/policies/management.ts` отхвърля всеки не-loopback/не-private-LAN caller** преди авт** , тъй като тези маршрути създават дъщерни процеси (твърди правила 15 и 17). Достигането до тях през обществен тунел е `403` по проект.

## Бекенд за маршрутизиране на реле за ос B — (страна на изпращане)

Релейният прокси път `/api/v1/relay/chat/completions` избира бекенд за изпращане. `/v1/chat/completions` и `/v1/messages` четат една и съща настройка през `src/shared/services/bifrost/bifrostRouting.ts` и запазват някои заявки в родния конвейер: вижте [крайните точки на Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Избор** (`resolveRelayRoutingBackend`): едно глобално превключване на env — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Ако не е зададено, `auto` когато Bifrost е конфигуриран + активиран, в противен случай `ts`.
- **Поведение:**
  - `bifrost` (принудително): отказ на Bifrost → твърд `502`, без резервен вариант. Заявка, която остава нативна (превключвателят за редактиране е включен или охраната на агента би отказала клиента), се обслужва от нативния конвейер.
  - `auto`: опитайте Bifrost, на failure/cooldown безшумно преминава към родния.
  - `ts` / пост-резервно: естественият тръбопровод `open-sse` translator/executor.
- **Време за изчакване:** per-`baseUrl` неизправност охлаждане в `bifrostCooldown.ts`.

Изборът е** всичко или нищо на ниво щафета днес** — няма размяна на двигател на доставчик или на заявка на `release/v3.8.43`. Входът за заявка се добавя от работата на sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), което позволява `auto` да маршрутизира само доставчици, които отговарят на условията за манифест, през Bifrost.

## Интеграция с таблото

Таблото за услуги изпраща заявка към `GET /api/services/<tool>/status` на всеки 5 секунди чрез
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
като получава `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Няма споделен доставчик на контекст за наличност —
всеки компонент извиква hook-а за съответния инструмент. При `!res.ok` hook-ът в момента показва
само `HTTP <status>`; съпоставянето на полето `error.type` с разбираемо за потребителя обяснение е
планирано подобрение на потребителското изживяване, а не промяна в договора.

## Последствия

- Новите енджини се регистрират еднократно в `ROUTER_BACKENDS`; потребителите ги получават чрез заявки
  за възможности, без нови условни разклонения за всеки идентификатор.
- Отговорът на „Това услуга ли е, или маршрутизиращ бекенд?“ се определя от полето `lifecycle`, а не
  от това в кой списък се среща даден идентификатор.
- Надзорът на Bifrost (#5817) и миграцията на критичния път към нативна реализация (#5670) надграждат
  този споделен договор, вместо всеки sidecar да се обработва като специален случай.
