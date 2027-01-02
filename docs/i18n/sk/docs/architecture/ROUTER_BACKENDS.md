# Router Backends & Embedded Services — architecture contract (ADR) (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Stav:** Prijaté ·** kontext:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** zmluva:** `domain/routing/routerBackends.ts` (zadaný — kód registra pristane s [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Tento ADR ukazuje, ako spolu motory kompatibilné so `ts` (natívne), `bifrost`, `cliproxy`, `9router` a VibeProxy súvisia, takže prispievatelia prestávajú spájať dve veci, ktoré sú architektonicky odlišné. Dokumentuje typizovaný register zavedený prácou smerovača a backendového registra ako jediný zdroj pravdy pre tento model.

## Základné rozlíšenie — dve ortogonálne osi

Úlohu enginu opisujú **dve nezávislé osi**, ktoré sú spoločne zakódované v položke `RouterBackendDefinition` registra:

1. **Životný cyklus** (`RouterBackendLifecycle`) — _ako engine beží_:
   - `in-process` — beží v rámci procesu Node aplikácie OmniRoute (natívne spracovanie v TS).
   - `supervised` — lokálny podradený proces, ktorý OmniRoute inštaluje, spúšťa, zastavuje a kontroluje jeho stav prostredníctvom `ServiceSupervisor`, a následne ho používa ako pripojenie k poskytovateľovi.
   - `external` — koncový bod HTTP, ktorému OmniRoute odovzdáva požiadavky, ale **nespravuje** ho (konfiguruje sa prostredníctvom základnej URL z premennej prostredia).
   - `disabled` — je zaregistrovaný, ale nemožno ho vybrať.
2. **Os výberu** (smerovací backend sprostredkovateľa) — _či mu sprostredkovateľ odovzdáva požiadavky_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` v súbore
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Chyba, ktorej sa treba vyhnúť: považovať „vloženú službu“ a „smerovací backend“ za jeden zoznam. Nie sú tým istým. Engine typu `supervised` (9router/cliproxy) je **pripojenie k poskytovateľovi používané natívnym spracovaním**, nie alternatívny backend na odovzdávanie požiadaviek sprostredkovateľom. `bifrost` je opačný prípad — ide o backend na odovzdávanie požiadaviek sprostredkovateľom, ktorý bol (historicky) dostupný iba ako `external`.

## Register — jediný zdroj pravdy

Zmluva `domain/routing/routerBackends.ts` (kód pristane so [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) deklaruje každý motor raz, s jeho životným cyklom, schopnosťami, identitou služby, predvoleným portom, konfiguráciou zdravia a podporou telemetrie. Spotrebitelia vyhľadávajú motory pomocou `getRouterBackend(id)`, `listRouterBackends()` a `listRouterBackendsByCapability(cap)` namiesto špeciálnych krytov každého postranného vozíka.

| Backend     | Životný cyklus | Služba (os A) | Backend relé (os B)       | Zdravie       | Predvolený port |
| ----------- | -------------- | ------------- | ------------------------- | ------------- | --------------- |
| `ts`        | `in-process`   | —             | `ts` (domorodec)          | —             | —               |
| `bifrost`   | `external`¹    | —¹            | `bifrost` / `auto`        | `/health`     | —               |
| `cliproxy`  | `supervised`   | `cliproxy`    | — (poskytovateľ)          | `/v1/models`  | 8317            |
| `9router`   | `supervised`   | `9router`     | — (poskytovateľ)          | `/api/health` | 20130           |
| `vibeproxy` | `external`     | —             | — (adaptér poskytovateľa) | `/v1/models`  | —               |

¹ Povýšenie Bifrost na vstavanú službu `supervised` (installable/startable od `/api/services/bifrost/`) sa sleduje v [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; kým sa nezlúči, Bifrost je `external` -only (dostupný iba cez `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) umožňujú volajúcim filtrovať podľa toho, čo motor skutočne dokáže, a nie napevno kódovať vetvy per-id.

## Vstavané služby Axis A — (strana procesu pod dohľadom)

- **Register kontrolovaných procesov:** `src/lib/services/bootstrap.ts` `SERVICES[]` (dnes: `9router`, `cliproxy`).
- **Vlastník životného cyklu:** `src/lib/services/ServiceSupervisor.ts` — `start()` splodí dieťa, brány na `waitForHealthy()`, ťukne stdout/stderr do vyrovnávacej pamäte kruhu; `stop()` SIGTERM→SIGKILL; všetko serializované pod zámkom.
- **Štátny zväzok** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` plus ortogonálne `HealthState = healthy | unhealthy | unknown`.
- **Prečo samostatný proces (nie in-proc SDK)?** Procesná izolácia je to, čo robí install/start/stop/health/logs nezávisle ovládateľným na sajdkáre a umožňuje použiť ochranu proti vzniku slučky. Modelovanie in-proc adaptéra je budúca práca — príznak schopnosti `native-hot-path` je tam, kde by to bolo vyjadrené.

### zmluva o trase životného cyklu (`/api/services/<tool>/…`)

Stavové kódy sú**state/verb/path-specific podľa dizajnu** — toto je zmluva, nie rozpor:

| Zavolajte                       | Podmienka                         | Stav                                 |
| ------------------------------- | --------------------------------- | ------------------------------------ |
| `POST .../start`                | služba `not_installed`            | **409** (predpoklad)                 |
| `POST .../stop`                 | už zastavené                      | **200** (idempotent no-op)           |
| `GET .../status`                | OK                                | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                | neúspech spawn                    | **503** (prechodné)                  |
| `GET .../status`, `.../stop`    | nezachytená chyba                 | **500**                              |
| `GET /api/services/<x>/logs`    | neznámy nástroj `<x>`             | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`     | chýba `X-Reveal-Confirm: yes`     | **403** (iba 9 smerovač)             |
| **akékoľvek** `/api/services/*` | volajúci nie loopback/private-LAN | **403 LOCAL_ONLY**                   |

Všetky telá chýb sú tvarované `createErrorResponse()` → `{ error: { message, type }, requestId }`, kde `type` je odvodené od stavu (`500→server_error`, `404→not_found`, `409→conflict`, inak `invalid_request`) a je to strojom ovládateľný diskriminátor. Správy sú vopred dezinfikované (`sanitizeErrorMessage()`, tvrdé pravidlo #12).

**Ochranná slučka** je najbežnejším zdrojom `403`: `/api/services/` je v `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) a `src/server/authz/policies/management.ts` odmieta akéhokoľvek volajúceho bez spätnej slučky/nie zo súkromnej siete LAN** pred autorizáciou** , pretože tieto cesty vytvárajú podriadené procesy (tvrdé pravidlá 15 a 17). Dostať sa k nim cez verejný tunel je podľa návrhu `403`.

## Backend smerovania relé — osi B (strana odoslania)

Cesta prenosového proxy `/api/v1/relay/chat/completions` vyberá koncový server odoslania. `/v1/chat/completions` a `/v1/messages` čítajú rovnaké nastavenie cez `src/shared/services/bifrost/bifrostRouting.ts` a uchovávajú niektoré požiadavky v natívnom kanáli: pozri [koncové body Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Výber** (`resolveRelayRoutingBackend`): jeden globálny prepínač env — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Ak nie je nastavené, `auto` keď je nakonfigurovaný Bifrost + povolené, inak `ts`.
- **Správanie:**
  - `bifrost` (vynútené): zlyhanie bifrostu → tvrdé `502`, bez núdzového návratu. Požiadavka, ktorá zostane natívna (prepínač redakcie je zapnutý, inak by strážca agenta odmietol klienta), je obsluhovaná natívnym kanálom.
  - `auto`: skúste Bifrost, na failure/cooldown ticho prepadnite do natívneho.
  - `ts` / post-fallback: natívny kanál `open-sse` translator/executor.
- **Cooldown:** cooldown pri poruche per-`baseUrl` v `bifrostCooldown.ts`.

Výber je** všetko alebo nič na štafetovej úrovni dnes** — na `release/v3.8.43` nie je žiadna výmena motora podľa poskytovateľa alebo požiadavky. Brána pre každú požiadavku sa pridáva pomocou práce na manifeste sidecar ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), ktorá umožňuje `auto` smerovať cez Bifrost iba poskytovateľov, ktorí majú nárok na manifest.

## Integrácia dashboardu

Dashboard služieb zisťuje stav pomocou `GET /api/services/<tool>/status` každých 5 sekúnd cez
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
pričom vracia `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Neexistuje žiadny zdieľaný poskytovateľ kontextu dostupnosti —
každý komponent volá hook pre každý nástroj samostatne. Pri `!res.ok` hook momentálne zobrazuje
iba `HTTP <status>`; mapovanie poľa `error.type` na zrozumiteľné vysvetlenie pre používateľa je
evidované ako zlepšenie UX, nie ako zmena kontraktu.

## Dôsledky

- Nové enginy sa zaregistrujú raz v `ROUTER_BACKENDS`; spotrebitelia ich získajú prostredníctvom
  dopytov na schopnosti bez nových vetiev špecifických pre jednotlivé id.
- Odpoveď na otázku „Je toto služba alebo smerovací backend?“ určuje pole `lifecycle`, nie
  zoznam, v ktorom sa dané id náhodou nachádza.
- Dohľad nad Bifrostom (#5817) a natívna migrácia kritickej cesty (#5670) využívajú tento
  zdieľaný kontrakt namiesto osobitného spracovania každého sidecaru.
