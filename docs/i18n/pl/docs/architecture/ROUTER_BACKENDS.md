# Router Backends & Embedded Services — architecture contract (ADR) (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Status:** Zaakceptowano ·** Kontekst:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Umowa:** `domain/routing/routerBackends.ts` (wpisany kod rejestru — ląduje na [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

To ADR określa, w jaki sposób silniki `ts` (natywne), `bifrost`, `cliproxy`, `9router` i silniki kompatybilne z VibeProxy odnoszą się do siebie nawzajem, więc współautorzy przestają łączyć dwie rzeczy, które są architektonicznie odrębne. Dokumentuje rejestr maszynowy wprowadzony przez rejestr zaplecza routera jako jedyne źródło prawdy dla tego modelu.

## Kluczowe rozróżnienie — dwie ortogonalne osie

Rola silnika jest opisana przez **dwie niezależne osie**, zakodowane łącznie w
`RouterBackendDefinition` rejestru:

1. **Lifecycle** (`RouterBackendLifecycle`) — _jak silnik działa_:
   - `in-process` — działa wewnątrz procesu Node OmniRoute (natywny pipeline TS).
   - `supervised` — lokalny proces potomny, który OmniRoute instaluje/uruchamia/zatrzymuje/sprawdza
     health przez `ServiceSupervisor`, a następnie konsumuje jako połączenie providera.
   - `external` — endpoint HTTP, do którego OmniRoute dysponuje żądania, ale którego **nie**
     zarządza (konfigurowany przez bazowy URL ze zmiennej środowiskowej).
   - `disabled` — zarejestrowany, ale nie do wyboru.
2. **Selection axis** (backend routingu relay) — _czy relay do niego dysponuje_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` w
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Błąd, którego należy unikać: traktowanie „embedded service” i „routing backend” jako jednej
listy. Nie są nimi. Silnik `supervised` (9router/cliproxy) to **połączenie
providera konsumowane przez natywny pipeline**, a nie alternatywny backend dyspozycji
relay. `bifrost` to odwrotność — backend dyspozycji relay, który (historycznie)
był wyłącznie `external`.

## Rejestr — jedynym źródłem prawdy

Umowa `domain/routing/routerBackends.ts` (kod ląduje z [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) deklaruje każdy silnik raz, wraz z jego cyklem życia, możliwościami, tożsamością usługi, domyślnym portem, konfiguracją kondycji i obsługą telemetrii. Konsumenci szukają silników za pomocą `getRouterBackend(id)`, `listRouterBackends()` i `listRouterBackendsByCapability(cap)` zamiast umieszczać specjalną obudowę każdego wózka bocznego.

| Zaplecze    | Cykl życia   | Serwis (oś A) | Zaplecze przekaźnikowe (oś B) | Zdrowie       | Domyślny port |
| ----------- | ------------ | ------------- | ----------------------------- | ------------- | ------------- |
| `ts`        | `in-process` | —             | `ts` (rodzimy)                | —             | —             |
| `bifrost`   | `external`¹  | —¹            | `bifrost` / `auto`            | `/health`     | —             |
| `cliproxy`  | `supervised` | `cliproxy`    | — (dostawca)                  | `/v1/models`  | 8317          |
| `9router`   | `supervised` | `9router`     | — (dostawca)                  | `/api/health` | 20130         |
| `vibeproxy` | `external`   | —             | — (adapter dostawcy)          | `/v1/models`  | —             |

¹ Awans Bifrost do usługi wbudowanej `supervised` (installable/startable z `/api/services/bifrost/`) jest śledzony w [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; dopóki się nie połączy, Bifrost to `external` -only (dostępny wyłącznie poprzez `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) pozwalają dzwoniącym filtrować według tego, co silnik faktycznie może zrobić, zamiast kodować na stałe gałęzie według identyfikatorów.

## Oś A — usługi osadzone (strona procesu supervised)

- **Rejestr procesów supervised:** `src/lib/services/bootstrap.ts` `SERVICES[]`
  (obecnie: `9router`, `cliproxy`).
- **Właściciel lifecycle:** `src/lib/services/ServiceSupervisor.ts` — `start()` spawn’uje
  potomka, czeka na `waitForHealthy()`, przekierowuje stdout/stderr do ring buffer;
  `stop()` SIGTERM→SIGKILL; wszystko serializowane pod lockiem.
- **Unia stanów** (`src/lib/services/types.ts`):
  `not_installed | stopped | starting | running | stopping | error`, plus
  ortogonalny `HealthState = healthy | unhealthy | unknown`.
- **Dlaczego osobny proces (a nie SDK in-proc)?** Izolacja procesów sprawia, że
  install/start/stop/health/logs są niezależnie sterowalne per sidecar i pozwala
  zastosować loopback spawn-guard. Modelowanie adaptera in-proc to praca przyszła — flaga
  capability `native-hot-path` to miejsce, w którym zostałoby to wyrażone.

### Kontrakt tras lifecycle (`/api/services/<tool>/…`)

Kody statusu są **z założenia zależne od stanu/czasownika/ścieżki** — to jest kontrakt, a nie
niespójność:

| Call                         | Condition                       | Status                               |
| ---------------------------- | ------------------------------- | ------------------------------------ |
| `POST .../start`             | service `not_installed`         | **409** (precondition)               |
| `POST .../stop`              | already stopped                 | **200** (idempotent no-op)           |
| `GET .../status`             | OK                              | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | spawn failure                   | **503** (transient)                  |
| `GET .../status`, `.../stop` | uncaught error                  | **500**                              |
| `GET /api/services/<x>/logs` | unknown tool `<x>`              | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | missing `X-Reveal-Confirm: yes` | **403** (9router only)               |
| **any** `/api/services/*`    | caller not loopback/private-LAN | **403 LOCAL_ONLY**                   |

Wszystkie ciała błędów są kształtowane przez `createErrorResponse()` →
`{ error: { message, type }, requestId }`, gdzie `type` jest wyprowadzany ze statusu
(`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) i jest
maszynowo użytecznym dyskryminatorem. Komunikaty są wstępnie sanityzowane
(`sanitizeErrorMessage()`, Hard Rule #12).

**Loopback guard** to najczęstsze źródło `403`: `/api/services/` jest w
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`), a
`src/server/authz/policies/management.ts` odrzuca każdego wywołującego spoza loopback / private-LAN
**przed auth**, ponieważ te trasy spawn’ują procesy potomne (Hard Rules 15
i 17). Dostęp przez publiczny tunnel to `403` z założenia.

## Zaplecze routingu przekaźników Osi B — (strona wysyłkowa)

Ścieżka proxy przekaźnika `/api/v1/relay/chat/completions` wybiera backend wysyłki. `/v1/chat/completions` i `/v1/messages` odczytują te same ustawienia przez `src/shared/services/bifrost/bifrostRouting.ts` i przechowują niektóre żądania w natywnym potoku: zobacz [Punkty końcowe Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Wybór** (`resolveRelayRoutingBackend`): pojedynczy globalny przełącznik środowiska — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Jeśli nieustawione, `auto` gdy Bifrost jest skonfigurowany + włączone, w przeciwnym razie `ts`.
- **Zachowanie:**
  - `bifrost` (wymuszone): Awaria Bifrost → hard `502`, brak powrotu. Żądanie, które pozostaje natywne (przełącznik redakcji jest włączony lub agent strażnik odrzuciłby klienta) jest obsługiwane przez natywny potok.
  - `auto`: wypróbuj Bifrost, na failure/cooldown po cichu przejdź do natywnego.
  - `ts` / post-fallback: natywny potok `open-sse` translator/executor.
- **Czas odnowienia:** per-`baseUrl` czas odnowienia awarii w `bifrostCooldown.ts`.

Wybór jest** Dziś na poziomie sztafety wszystko albo nic** — na `release/v3.8.43` nie ma możliwości zamiany silnika na dostawcę ani na żądanie. Bramka na żądanie jest dodawana przez pracę manifestu bocznego ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), która pozwala `auto` kierować przez Bifrost tylko dostawców kwalifikujących się do manifestu.

## Integracja z dashboardem

Dashboard usług odpytuje `GET /api/services/<tool>/status` co 5s przez
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
zwracając `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Nie ma wspólnego providera kontekstu dostępności —
każdy komponent wywołuje hook per tool. Przy `!res.ok` hook obecnie pokazuje
gołe `HTTP <status>`; mapowanie pola `error.type` na ludzkie wyjaśnienie to
śledzona poprawa UX, a nie zmiana kontraktu.

## Konsekwencje

- Nowe silniki rejestrują się raz w `ROUTER_BACKENDS`; konsumenci uzyskują je przez zapytania
  capability bez nowych gałęzi per-id.
- Na pytanie „czy to service, czy routing backend?” odpowiada pole `lifecycle`, a nie
  to, na której liście akurat pojawia się id.
- Supervisja Bifrost (#5817) i migracja native hot-path (#5670) budują na tym
  wspólnym kontrakcie zamiast specjalnie obsługiwać każdy sidecar.
