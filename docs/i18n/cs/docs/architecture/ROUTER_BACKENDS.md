# Router Backends & Embedded Services — architecture contract (ADR) (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Postavení:** Přijato ·** Kontext:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Smlouva:** `domain/routing/routerBackends.ts` (zadaný registr — kód přistane s [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Toto ADR ukazuje, jak spolu motory kompatibilní se `ts` (nativní), `bifrost`, `cliproxy`, `9router` a VibeProxy souvisí, takže přispěvatelé přestávají spojovat dvě věci, které jsou architektonicky odlišné. Dokumentuje typizovaný registr zavedený prací router-backend-registry jako jediný zdroj pravdy pro tento model.

## Základní rozlišení — dvě ortogonální osy

Role enginu je popsána pomocí **dvou nezávislých os**, které jsou společně zakódovány v `RouterBackendDefinition` registru:

1. **Životní cyklus** (`RouterBackendLifecycle`) — _jak engine běží_:
   - `in-process` — běží uvnitř procesu Node aplikace OmniRoute (nativní pipeline v TS).
   - `supervised` — místní podřízený proces, který OmniRoute instaluje/spouští/zastavuje/kontroluje jeho stav prostřednictvím `ServiceSupervisor` a následně jej používá jako připojení k poskytovateli.
   - `external` — koncový bod HTTP, na který OmniRoute odesílá požadavky, ale **nespravuje** jej (konfiguruje se pomocí základní URL z proměnné prostředí).
   - `disabled` — je zaregistrován, ale nelze jej vybrat.
2. **Osa výběru** (backend směrování přenosu) — _zda na něj přenos odesílá požadavky_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` v
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Je třeba se vyvarovat chyby, kdy se „vestavěná služba“ a „backend směrování“ považují za jeden seznam. Není tomu tak. Engine typu `supervised` (9router/cliproxy) je **připojení k poskytovateli používané nativní pipeline**, nikoli alternativní backend pro odesílání požadavků přenosu. `bifrost` je opačný případ — jedná se o backend pro odesílání požadavků přenosu, který byl (historicky) pouze typu `external`.

## Registr — jediný zdroj pravdy

Kontrakt `domain/routing/routerBackends.ts` (kód přistane s [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) deklaruje každý engine jednou, s jeho životním cyklem, schopnostmi, identitou služby, výchozím portem, konfigurací zdraví a podporou telemetrie. Spotřebitelé vyhledávají motory pomocí `getRouterBackend(id)`, `listRouterBackends()` a `listRouterBackendsByCapability(cap)` namísto speciálních krytů každého postranního vozíku.

| Backend     | Životní cyklus | Služba (osa A) | Backend relé (osa B)      | Zdraví        | Výchozí port |
| ----------- | -------------- | -------------- | ------------------------- | ------------- | ------------ |
| `ts`        | `in-process`   | —              | `ts` (nativní)            | —             | —            |
| `bifrost`   | `external`¹    | —¹             | `bifrost` / `auto`        | `/health`     | —            |
| `cliproxy`  | `supervised`   | `cliproxy`     | — (poskytovatel)          | `/v1/models`  | 8317         |
| `9router`   | `supervised`   | `9router`      | — (poskytovatel)          | `/api/health` | 20130        |
| `vibeproxy` | `external`     | —              | — (adaptér poskytovatele) | `/v1/models`  | —            |

¹ Povýšení Bifrost na vestavěnou službu `supervised` (installable/startable od `/api/services/bifrost/`) je sledováno v [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; dokud se nesloučí, je Bifrost `external` -only (dosažitelný pouze přes `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) umožňují volajícím filtrovat podle toho, co engine skutečně umí, spíše než napevno kódovat větve per-id.

## Vestavěné služby Axis A — (strana procesu pod dohledem)

- **Registr kontrolovaných procesů:** `src/lib/services/bootstrap.ts` `SERVICES[]` (dnes: `9router`, `cliproxy`).
- **Majitel životního cyklu:** `src/lib/services/ServiceSupervisor.ts` — `start()` vytvoří dítě, brány na `waitForHealthy()`, klepne stdout/stderr do kruhové vyrovnávací paměti; `stop()` SIGTERM→SIGKILL; vše serializováno pod zámkem.
- **Státní svazek** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` plus ortogonální `HealthState = healthy | unhealthy | unknown`.
- **Proč samostatný proces (nikoli in-proc SDK)?** Procesní izolace je to, co dělá install/start/stop/health/logs nezávisle ovladatelný na sajdkáru a umožňuje použít ochranu proti zpětné smyčce. Modelování in-proc adaptéru je budoucí práce — tam, kde by to bylo vyjádřeno, je příznak schopnosti `native-hot-path`.

### Smlouva o trase životního cyklu (`/api/services/<tool>/…`)

Stavové kódy jsou**state/verb/path-specific podle návrhu** — toto je smlouva, ne nekonzistence:

| Volání                       | Stav                             | Postavení                            |
| ---------------------------- | -------------------------------- | ------------------------------------ |
| `POST .../start`             | služba `not_installed`           | **409** (předpoklad)                 |
| `POST .../stop`              | již zastaveno                    | **200** (idempotentní ne-op)         |
| `GET .../status`             | OK                               | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | neúspěch spawn                   | **503** (přechodné)                  |
| `GET .../status`, `.../stop` | nezachycená chyba                | **500**                              |
| `GET /api/services/<x>/logs` | neznámý nástroj `<x>`            | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | chybí `X-Reveal-Confirm: yes`    | **403** (pouze 9 router)             |
| **žádný** `/api/services/*`  | volající ne loopback/private-LAN | **403 LOCAL_ONLY**                   |

Všechna chybová těla jsou tvarována `createErrorResponse()` → `{ error: { message, type }, requestId }`, kde `type` je odvozeno od stavu (`500→server_error`, `404→not_found`, `409→conflict`, jinak `invalid_request`) a je strojově ovladatelným diskriminátorem. Zprávy jsou předem dezinfikovány (`sanitizeErrorMessage()`, Hard Rule #12).

**Hlídač zpětné smyčky** je nejběžnějším zdrojem `403`: `/api/services/` je v `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) a `src/server/authz/policies/management.ts` odmítá jakéhokoli volajícího bez zpětné smyčky / bez soukromé sítě LAN** před auth** , protože tyto cesty vytvářejí podřízené procesy (Tvrdá pravidla 15 a 17). Dostat se k nim veřejným tunelem je `403` záměrně.

## Zadní část směrování relé — osy B (strana odeslání)

Cesta předávaného proxy `/api/v1/relay/chat/completions` vybírá backend pro odeslání. `/v1/chat/completions` a `/v1/messages` čtou stejné nastavení prostřednictvím `src/shared/services/bifrost/bifrostRouting.ts` a uchovávají některé požadavky v nativním kanálu: viz [Koncové body Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Výběr** (`resolveRelayRoutingBackend`): jeden globální přepínač env — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Pokud není nastaveno, `auto` když je nakonfigurován Bifrost + povoleno, jinak `ts`.
- **Chování:**
  - `bifrost` (vynucené): Selhání bifrostu → tvrdé `502`, žádný nouzový režim. Požadavek, který zůstane nativní (přepínač redakce je zapnutý, nebo by strážný agent odmítl klienta), je obsluhován nativním kanálem.
  - `auto`: zkuste Bifrost, na failure/cooldown tiše propadněte do nativního.
  - `ts` / post-fallback: nativní kanál `open-sse` translator/executor.
- **Cooldown:** cooldown selhání per-`baseUrl` v `bifrostCooldown.ts`.

Výběr je** všechno nebo nic na úrovni štafet dnes** — na `release/v3.8.43` není žádná výměna motoru podle poskytovatele nebo požadavku. Brána na požadavek je přidána v práci sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), která umožňuje `auto` směrovat pouze poskytovatele způsobilé pro manifest přes Bifrost.

## Integrace dashboardu

Dashboard služeb každých 5 s dotazuje endpoint `GET /api/services/<tool>/status` prostřednictvím
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
který vrací `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Neexistuje žádný sdílený poskytovatel kontextu dostupnosti —
každá komponenta volá hook pro každý nástroj zvlášť. Při `!res.ok` hook aktuálně zobrazuje
pouze `HTTP <status>`; mapování pole `error.type` na srozumitelné vysvětlení pro uživatele je
evidovaným vylepšením UX, nikoli změnou kontraktu.

## Důsledky

- Nové enginy se jednou zaregistrují v `ROUTER_BACKENDS`; konzumenti je získají prostřednictvím
  dotazů na schopnosti bez nových větví pro jednotlivá ID.
- Na otázku „Je toto služba, nebo směrovací backend?“ odpovídá pole `lifecycle`, nikoli
  seznam, ve kterém se dané ID náhodou nachází.
- Dohled nad Bifrostem (#5817) a nativní migrace kritické cesty (#5670) stavějí na tomto
  sdíleném kontraktu namísto speciálního zpracování jednotlivých sidecarů.
