# Router Backends & Embedded Services — architecture contract (ADR) (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Status:** Akzeptiert ·** Kontext:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Vertrag:** `domain/routing/routerBackends.ts` (typisierter Registrierungs- — Code landet bei [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Dieser ADR legt fest, wie `ts` (nativ), `bifrost`, `cliproxy`, `9router` und VibeProxy-kompatible Engines miteinander in Beziehung stehen, sodass Mitwirkende nicht mehr zwei architektonisch unterschiedliche Dinge miteinander vermischen. Es dokumentiert die typisierte Registrierung, die von der Router-Backend-Registrierungsarbeit als einzige Quelle der Wahrheit für dieses Modell eingeführt wurde.

## Der zentrale Unterschied — zwei orthogonale Achsen

Die Rolle einer Engine wird durch **zwei unabhängige Achsen** beschrieben, die
gemeinsam im `RouterBackendDefinition` der Registry abgebildet sind:

1. **Lebenszyklus** (`RouterBackendLifecycle`) — _wie die Engine ausgeführt wird_:
   - `in-process` — wird innerhalb des OmniRoute-Node-Prozesses ausgeführt (die native TS-Pipeline).
   - `supervised` — ein lokaler Kindprozess, den OmniRoute über `ServiceSupervisor`
     installiert/startet/stoppt/auf Funktionsfähigkeit prüft und anschließend als Provider-Verbindung verwendet.
   - `external` — ein HTTP-Endpunkt, an den OmniRoute Anfragen weiterleitet, den es
     jedoch **nicht** verwaltet (konfiguriert über eine Basis-URL in einer Umgebungsvariable).
   - `disabled` — registriert, aber nicht auswählbar.
2. **Auswahlachse** (Relay-Routing-Backend) — _ob das Relay Anfragen dorthin weiterleitet_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` in
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Der zu vermeidende Fehler: „eingebetteten Dienst“ und „Routing-Backend“ als eine
gemeinsame Liste zu behandeln. Das sind sie nicht. Eine `supervised`-Engine
(9router/cliproxy) ist eine **von der nativen Pipeline verwendete
Provider-Verbindung** und kein alternatives Backend für die Relay-Weiterleitung.
Bei `bifrost` verhält es sich umgekehrt — es ist ein Backend für die
Relay-Weiterleitung, das (historisch) ausschließlich `external` war.

## Das Register — eine einzige Quelle der Wahrheit

Der `domain/routing/routerBackends.ts` Vertrag (Code landet bei [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) deklariert jede Engine einmal mit ihrem Lebenszyklus, ihren Funktionen, ihrer Dienstidentität, ihrem Standardport, ihrer Gesundheitskonfiguration und ihrer Telemetrieunterstützung. Verbraucher suchen über `getRouterBackend(id)`, `listRouterBackends()` und `listRouterBackendsByCapability(cap)` nach Motoren, anstatt jeden Beiwagen in ein spezielles Gehäuse zu verpacken.

| Backend     | Lebenszyklus | Service (Achse A) | Relais-Backend (Achse B) | Gesundheit    | Standardport |
| ----------- | ------------ | ----------------- | ------------------------ | ------------- | ------------ |
| `ts`        | `in-process` | —                 | `ts` (Muttersprache)     | —             | —            |
| `bifrost`   | `external`¹  | —¹                | `bifrost` / `auto`       | `/health`     | —            |
| `cliproxy`  | `supervised` | `cliproxy`        | — (Anbieter)             | `/v1/models`  | 8317         |
| `9router`   | `supervised` | `9router`         | — (Anbieter)             | `/api/health` | 20130        |
| `vibeproxy` | `external`   | —                 | — (Provider-Adapter)     | `/v1/models`  | —            |

¹ Die Beförderung von Bifrost zu einem eingebetteten `supervised` -Dienst (installable/startable von `/api/services/bifrost/`) wird in [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) verfolgt. Bis zur Fusion ist Bifrost `external` -only (nur über `BIFROST_BASE_URL` erreichbar).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) können Aufrufer danach filtern, was eine Engine tatsächlich tun kann, anstatt Zweige pro ID fest zu codieren.

## Achse A — eingebettete Dienste (überwachte Prozessseite)

- **Register überwachter Prozesse:** `src/lib/services/bootstrap.ts` `SERVICES[]` (heute: `9router`, `cliproxy`).
- **Lebenszyklusbesitzer:** `src/lib/services/ServiceSupervisor.ts` — `start()` erzeugt das untergeordnete Element, öffnet `waitForHealthy()` und tippt stdout/stderr in einen Ringpuffer; `stop()` SIGTERM→SIGKILL; alle unter einem Schloss serialisiert.
- **Staatsunion** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, plus ein orthogonales `HealthState = healthy | unhealthy | unknown`.
- **Warum ein separater Prozess (kein In-Proc- SDK)?** Durch die Prozessisolation ist install/start/stop/health/logs unabhängig pro Sidecar steuerbar und ermöglicht die Anwendung des Loopback-Spawn-Guards. Die Modellierung eines In-Proc-Adapters ist zukünftige Arbeit. — Das `native-hot-path` -Fähigkeitsflag ist der Ort, an dem dies ausgedrückt werden würde.

### Lebenszyklusroutenvertrag (`/api/services/<tool>/…`)

Statuscodes sind**state/verb/path-specific von Natur aus** — das ist der Vertrag, nicht die Inkonsistenz:

| Anruf                          | Zustand                            | Status                               |
| ------------------------------ | ---------------------------------- | ------------------------------------ |
| `POST .../start`               | Service `not_installed`            | **409** (Voraussetzung)              |
| `POST .../stop`                | schon gestoppt                     | **200** (idempotentes No-Op)         |
| `GET .../status`               | OK                                 | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`               | Spawn-Fehler                       | **503** (vorübergehend)              |
| `GET .../status`, `.../stop`   | nicht erfasster Fehler             | **500**                              |
| `GET /api/services/<x>/logs`   | unbekanntes Tool `<x>`             | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`    | fehlende `X-Reveal-Confirm: yes`   | **403** (nur 9router)                |
| **beliebig** `/api/services/*` | Anrufer nicht loopback/private-LAN | **403 LOCAL_ONLY**                   |

Alle Fehlerkörper werden durch `createErrorResponse()` → `{ error: { message, type }, requestId }` geformt, wobei `type` vom Status abgeleitet wird (`500→server_error`, `404→not_found`, `409→conflict`, sonst `invalid_request`) und der maschinenverwertbare Diskriminator ist. Nachrichten werden vorab bereinigt (`sanitizeErrorMessage()`, Hard Rule #12).

**Der Loopback-Wächter** ist die häufigste Quelle eines `403`: `/api/services/` befindet sich in `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) und `src/server/authz/policies/management.ts` lehnt jeden Nicht-Loopback-/Nicht-Privat-LAN-Anrufer ab** vor Auth** , da diese Routen untergeordnete Prozesse erzeugen (harte Regeln 15 und 17). Es ist `403` sie durch einen öffentlichen Tunnel zu erreichen.

## Achse B —-Relay-Routing-Backend (Versandseite)

Der Relay-Proxy-Pfad `/api/v1/relay/chat/completions` wählt ein Dispatch-Backend aus. `/v1/chat/completions` und `/v1/messages` lesen die gleiche Einstellung über `src/shared/services/bifrost/bifrostRouting.ts` und behalten einige Anfragen in der nativen Pipeline: siehe [Bifrost-Endpunkte](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Auswahl** (`resolveRelayRoutingBackend`): ein einzelner globaler Env-Toggle — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Wenn nicht festgelegt, `auto` wenn Bifrost konfiguriert ist + aktiviert, andernfalls `ts`.
- **Verhalten:**
  - `bifrost` (erzwungen): Bifrost-Fehler → hard `502`, kein Fallback. Eine Anfrage, die nativ bleibt (ein Schwärzungsschalter ist aktiviert, sonst würde der Agentenschutz den Client ablehnen), wird von der nativen Pipeline bedient.
  - `auto`: Versuchen Sie es mit Bifrost, auf failure/cooldown fallen Sie stillschweigend auf native um.
  - `ts` / Post-Fallback: die native `open-sse` translator/executor Pipeline.
- **Abklingzeit:** pro-`baseUrl`-Fehler-Abklingzeit in `bifrostCooldown.ts`.

Auswahl ist** Heute ging es auf Staffelebene um alles oder nichts** — Auf `release/v3.8.43` gibt es keinen Engine-Austausch pro Anbieter oder pro Anfrage. Das Pro-Anfrage-Gate wird durch die Sidecar-Manifest-Arbeit ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) hinzugefügt, die es `auto` ermöglicht, nur Manifest-berechtigte Anbieter über Bifrost weiterzuleiten.

## Dashboard-Integration

Das Dienste-Dashboard fragt alle 5 Sekunden `GET /api/services/<tool>/status` über
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` ab und
gibt `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }` zurück. Es gibt keinen gemeinsamen
Verfügbarkeitskontext-Provider – jede Komponente ruft den Hook für jedes Tool auf.
Bei `!res.ok` zeigt der Hook derzeit lediglich `HTTP <status>` an; die Zuordnung des
Feldes `error.type` zu einer verständlichen Erklärung ist eine erfasste
UX-Verbesserung und keine Vertragsänderung.

## Konsequenzen

- Neue Engines werden einmalig in `ROUTER_BACKENDS` registriert; Verbraucher erhalten
  sie über Funktionsabfragen, ohne neue ID-spezifische Verzweigungen.
- „Ist dies ein Dienst oder ein Routing-Backend?“ wird durch das Feld `lifecycle`
  beantwortet und nicht dadurch, in welcher Liste eine ID zufällig erscheint.
- Die Bifrost-Überwachung (#5817) und die native Hot-Path-Migration (#5670) bauen auf
  diesem gemeinsamen Vertrag auf, anstatt jeden Sidecar gesondert zu behandeln.
