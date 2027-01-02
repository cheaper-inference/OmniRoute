# Router Backends & Embedded Services — architecture contract (ADR) (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Status:** Akseptert ·** Kontekst:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Kontrakt:** `domain/routing/routerBackends.ts` (skrivet register — -kode lander med [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Denne ADR viser hvordan `ts` (native), `bifrost`, `cliproxy`, `9router` og VibeProxy-kompatible motorer forholder seg til hverandre, så bidragsytere slutter å blande to ting som er arkitektonisk forskjellige. Den dokumenterer det maskinskrevne registret introdusert av ruter-backend-registerarbeidet som den eneste sannhetskilden for den modellen.

## Hovedforskjellen — to ortogonale akser

Rollen til en motor beskrives av **to uavhengige akser**, som sammen er kodet i
registerets `RouterBackendDefinition`:

1. **Livssyklus** (`RouterBackendLifecycle`) — _hvordan motoren kjører_:
   - `in-process` — kjører inne i OmniRoutes Node-prosess (den integrerte TS-datakjeden).
   - `supervised` — en lokal underprosess som OmniRoute installerer/starter/stopper/helsesjekker
     via `ServiceSupervisor`, og deretter bruker som en leverandørtilkobling.
   - `external` — et HTTP-endepunkt som OmniRoute videresender til, men **ikke** administrerer
     (konfigurert med en basis-URL fra en miljøvariabel).
   - `disabled` — registrert, men kan ikke velges.
2. **Valgakse** (rutingsmotor for videresending) — _om videresendingen sendes til den_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` i
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Feilen som må unngås: å behandle «innebygd tjeneste» og «rutingsmotor» som én
liste. Det er de ikke. En `supervised` motor (9router/cliproxy) er en **leverandørtilkobling
som brukes av den integrerte datakjeden**, ikke en alternativ rutingsmotor for videresending.
`bifrost` er det motsatte — en rutingsmotor for videresending som (historisk sett)
kun var `external`.

## Registeret — enkelt kilde til sannhet

`domain/routing/routerBackends.ts` kontrakten (koden lander med [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) erklærer hver motor én gang, med livssyklus, kapasiteter, tjenesteidentitet, standardport, helsekonfigurasjon og telemetristøtte. Forbrukere ser opp motorer via `getRouterBackend(id)`, `listRouterBackends()` og `listRouterBackendsByCapability(cap)` i stedet for å spesialhuse hver sidevogn.

| Backend     | Livssyklus   | Tjeneste (akse A) | Relé backend (akse B) | Helse         | Standard port |
| ----------- | ------------ | ----------------- | --------------------- | ------------- | ------------- |
| `ts`        | `in-process` | —                 | `ts` (innfødt)        | —             | —             |
| `bifrost`   | `external`¹  | —¹                | `bifrost` / `auto`    | `/health`     | —             |
| `cliproxy`  | `supervised` | `cliproxy`        | — (leverandør)        | `/v1/models`  | 8317          |
| `9router`   | `supervised` | `9router`         | — (leverandør)        | `/api/health` | 20130         |
| `vibeproxy` | `external`   | —                 | — (leverandøradapter) | `/v1/models`  | —             |

¹ Bifrosts forfremmelse til en `supervised` innebygd tjeneste (installable/startable fra `/api/services/bifrost/`) spores i [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; til den smelter sammen, er Bifrost `external` -only (kun tilgjengelig via `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) lar innringere filtrere etter hva en motor faktisk kan gjøre i stedet for å hardkode per-id-grener.

## Axis A — innebygde tjenester (overvåket prosessside)

- **Register over overvåkede prosesser:** `src/lib/services/bootstrap.ts` `SERVICES[]` (i dag: `9router`, `cliproxy`).
- **Livssykluseier:** `src/lib/services/ServiceSupervisor.ts` — `start()` skaper barnet, porter på `waitForHealthy()`, trykker stdout/stderr inn i en ringbuffer; `stop()` SIGTERM→SIGKILL; alt serialisert under en lås.
- **Statsforbund** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, pluss en ortogonal `HealthState = healthy | unhealthy | unknown`.
- **Hvorfor en egen prosess (ikke en in-proc SDK)?** Prosessisolering er det som gjør install/start/stop/health/logs uavhengig kontrollerbar per sidevogn og lar loopback spawn-guard gjelde. Å modellere en in-proc-adapter er fremtidig arbeid — `native-hot-path` -evneflagget er der det vil bli uttrykt.

### Livssyklusrutekontrakt (`/api/services/<tool>/…`)

Statuskoder er**state/verb/path-specific av design** — dette er kontrakten, ikke inkonsekvens:

| Ringe                        | Betingelse                          | Status                               |
| ---------------------------- | ----------------------------------- | ------------------------------------ |
| `POST .../start`             | tjeneste `not_installed`            | **409** (forutsetning)               |
| `POST .../stop`              | allerede stoppet                    | **200** (idempotent no-op)           |
| `GET .../status`             | OK                                  | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | gytefeil                            | **503** (forbigående)                |
| `GET .../status`, `.../stop` | uoppdaget feil                      | **500**                              |
| `GET /api/services/<x>/logs` | ukjent verktøy `<x>`                | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | mangler `X-Reveal-Confirm: yes`     | **403** (kun 9-ruter)                |
| **noen** `/api/services/*`   | innringer ikke loopback/private-LAN | **403 LOCAL_ONLY**                   |

Alle feillegemer er formet av `createErrorResponse()` → `{ error: { message, type }, requestId }`, der `type` er utledet fra statusen (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) og er den maskin-handlingsbare diskriminatoren. Meldinger er forhåndssanert (`sanitizeErrorMessage()`, Hard Rule #12).

**Loopback-beskyttelsen** er den vanligste kilden til en `403`: `/api/services/` er i `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) og `src/server/authz/policies/management.ts` avviser enhver ikke-loopback/ikke-privat LAN-anroper** før aut** , fordi disse rutene skaper underordnede prosesser (harde regler 15 og 17). Å nå dem gjennom en offentlig tunnel er `403` av design.

## Akse B — relé ruting backend (ekspedisjonsside)

Reléproxybanen `/api/v1/relay/chat/completions` velger en utsendelsesbackend. `/v1/chat/completions` og `/v1/messages` leser den samme innstillingen gjennom `src/shared/services/bifrost/bifrostRouting.ts` og beholder noen forespørsler på den opprinnelige pipelinen: se [Bifrost-endepunkter](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Utvalg** (`resolveRelayRoutingBackend`): en enkelt global env-veksle — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Hvis ikke, `auto` når Bifrost er konfigurert + aktivert, ellers `ts`.
- **Oppførsel:**
  - `bifrost` (tvungen): Bifrost-feil → hard `502`, ingen fallback. En forespørsel som forblir native (en redaksjonsbryter er på, eller agentvakten ville nekte klienten) betjenes av den native pipeline.
  - `auto`: prøv Bifrost, på failure/cooldown faller stille gjennom til native.
  - `ts` / post-fallback: den opprinnelige `open-sse` translator/executor rørledningen.
- **Nedkjøling:** per-`baseUrl` feil nedkjøling i `bifrostCooldown.ts`.

Utvalg er** alt-eller-ingenting på stafettnivå i dag** — det er ingen motorbytte per leverandør eller per forespørsel på `release/v3.8.43`. Per-forespørsel-porten blir lagt til av sidevognmanifest-arbeidet ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), som lar `auto` bare rute manifest-kvalifiserte leverandører gjennom Bifrost.

## Integrasjon med kontrollpanelet

Tjenesteoversikten spør `GET /api/services/<tool>/status` hvert 5. sekund via
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
og returnerer `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Det finnes ingen delt kontekstleverandør for tilgjengelighet —
hver komponent kaller hooken for hvert verktøy. Ved `!res.ok` viser hooken for øyeblikket
bare `HTTP <status>`; tilordning av feltet `error.type` til en forståelig forklaring er en
registrert UX-forbedring, ikke en kontraktsendring.

## Konsekvenser

- Nye motorer registreres én gang i `ROUTER_BACKENDS`; konsumenter får tilgang til dem via funksjonalitets-
  spørringer uten nye grener for hver ID.
- «Er dette en tjeneste eller en rutings-backend?» besvares av feltet `lifecycle`, ikke
  av hvilken liste en ID tilfeldigvis finnes i.
- Bifrost-overvåkingen (#5817) og den innebygde migreringen av den ytelseskritiske banen (#5670) bygger på denne
  delte kontrakten i stedet for å spesialbehandle hver sidevogn.
