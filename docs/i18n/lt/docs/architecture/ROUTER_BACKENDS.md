# Router Backends & Embedded Services — architecture contract (ADR) (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Būsena:** Priimta ·** Kontekstas:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Sutartis:** `domain/routing/routerBackends.ts` (įvestas registro — kodas patenka į [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Šis ADR nustato, kaip `ts` (native), `bifrost`, `cliproxy`, `9router` ir su VibeProxy suderinami varikliai yra susiję vienas su kitu, todėl bendradarbiai nustoja maišyti du architektūriškai skirtingus dalykus. Jame dokumentuojamas įvestas registras, įvestas maršrutizatoriaus-backend-registry, kaip vienintelis to modelio tiesos šaltinis.

## Esminis skirtumas — dvi ortogonalios ašys

Variklio vaidmuo aprašomas pagal **dvi nepriklausomas ašis**, kurios registre
kartu užkoduotos kaip `RouterBackendDefinition`:

1. **Gyvavimo ciklas** (`RouterBackendLifecycle`) — _kaip variklis vykdomas_:
   - `in-process` — vykdomas OmniRoute Node proceso viduje (savasis TS konvejeris).
   - `supervised` — vietinis antrinis procesas, kurį OmniRoute įdiegia, paleidžia,
     sustabdo ir tikrina jo būklę per `ServiceSupervisor`, o tada naudoja kaip
     teikėjo ryšį.
   - `external` — HTTP galinis taškas, į kurį OmniRoute nukreipia užklausas, tačiau
     kurio **nevaldo** (konfigūruojamas naudojant aplinkos kintamajame nurodytą bazinį URL).
   - `disabled` — užregistruotas, bet jo negalima pasirinkti.
2. **Pasirinkimo ašis** (perdavimo maršruto parinkimo posistemė) — _ar perdavimo
   sluoksnis nukreipia užklausas į ją_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` faile
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Klaida, kurios reikia vengti: „įterptąją paslaugą“ ir „maršruto parinkimo posistemę“
laikyti vienu sąrašu. Tai nėra tas pats. `supervised` variklis (9router/cliproxy) yra
**teikėjo ryšys, kurį naudoja savasis konvejeris**, o ne alternatyvi perdavimo
užklausų nukreipimo posistemė. `bifrost` yra priešingas atvejis — perdavimo užklausų
nukreipimo posistemė, kuri (istoriškai) buvo tik `external`.

## Registras — vienintelis tiesos šaltinis

`domain/routing/routerBackends.ts` sutartyje (kodas patenka į [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) vieną kartą deklaruojamas kiekvienas variklis, nurodant jo gyvavimo ciklą, galimybes, paslaugos tapatybę, numatytąjį prievadą, sveikatos konfigūraciją ir telemetrijos palaikymą. Vartotojai variklius ieško naudodami `getRouterBackend(id)`, `listRouterBackends()` ir `listRouterBackendsByCapability(cap)`, o ne specialius kiekvienos šoninės priekabos korpusus.

| Backend     | Gyvenimo ciklas | Paslauga (A ašis) | Perdavimo užpakalinė dalis (B ašis) | Sveikata      | Numatytasis prievadas |
| ----------- | --------------- | ----------------- | ----------------------------------- | ------------- | --------------------- |
| `ts`        | `in-process`    | —                 | `ts` (gimtoji)                      | —             | —                     |
| `bifrost`   | `external`¹     | —¹                | `bifrost` / `auto`                  | `/health`     | —                     |
| `cliproxy`  | `supervised`    | `cliproxy`        | — (tiekėjas)                        | `/v1/models`  | 8317                  |
| `9router`   | `supervised`    | `9router`         | — (tiekėjas)                        | `/api/health` | 20130                 |
| `vibeproxy` | `external`      | —                 | — (tiekėjo adapteris)               | `/v1/models`  | —                     |

¹ Bifrost reklama į `supervised` įterptąją paslaugą (installable/startable iš `/api/services/bifrost/`) stebima [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; kol susilieja, Bifrost yra `external` -only (pasiekiamas tik per `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) leiskite skambintojams filtruoti pagal tai, ką iš tikrųjų gali atlikti variklis, o ne pagal kodavimą per ID šakas.

## Axis A — embedded services (supervised process side)

- **Prižiūrimų procesų registras:** `src/lib/services/bootstrap.ts` `SERVICES[]` (šiandien: `9router`, `cliproxy`).
- **Gyvenimo ciklo savininkas:** `src/lib/services/ServiceSupervisor.ts` — `start()` spawns the child, gates on `waitForHealthy()`, taps stdout/stderr into a ring buffer; `stop()` SIGTERM→SIGKILL; viskas serializuota po užraktu.
- **Valstybės sąjunga** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, plius stačiakampis `HealthState = healthy | unhealthy | unknown`.
- **Kodėl atskiras procesas (ne in-proc SDK)?** Process isolation is what makes install/start/stop/health/logs independently controllable per sidecar and lets the loopback spawn-guard apply. Modeling an in-proc adapter is future work — the `native-hot-path` capability flag is where that would be expressed.

### Gyvenimo ciklo maršruto sutartis (`/api/services/<tool>/…`)

Būsenos kodai yra**state/verb/path-specific pagal dizainą** — tai yra sutartis, o ne nenuoseklumas:

| Skambinti                      | Būklė                            | Būsena                               |
| ------------------------------ | -------------------------------- | ------------------------------------ |
| `POST .../start`               | servisas `not_installed`         | **409** (sąlyga)                     |
| `POST .../stop`                | jau sustojo                      | **200** (idempotentas ne-op)         |
| `GET .../status`               | OK                               | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`               | neršto gedimas                   | **503** (trumpalaikis)               |
| `GET .../status`, `.../stop`   | nepastebėta klaida               | **500**                              |
| `GET /api/services/<x>/logs`   | nežinomas įrankis `<x>`          | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`    | trūksta `X-Reveal-Confirm: yes`  | **403** (tik 9 maršrutizatorius)     |
| **bet koks** `/api/services/*` | skambina ne loopback/private-LAN | **403 LOCAL_ONLY**                   |

Visi klaidų elementai yra suformuoti pagal `createErrorResponse()` → `{ error: { message, type }, requestId }`, kur `type` gaunamas iš būsenos (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) ir yra mašininiu būdu veikiamas diskriminatorius. Messages are pre-sanitized (`sanitizeErrorMessage()`, Hard Rule #12).

**Atgalinė apsauga** is the most common source of a `403`: `/api/services/` is in `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) and `src/server/authz/policies/management.ts` rejects any non-loopback / non-private-LAN caller** prieš patvirtinimą** , because these routes spawn child processes (Hard Rules 15 and 17). Reaching them through a public tunnel is `403` by design.

## B ašies — relės nukreipimo užpakalinė dalis (siuntimo pusė)

Perdavimo tarpinio serverio kelias `/api/v1/relay/chat/completions` pasirenka siuntimo užpakalinę programą. `/v1/chat/completions` ir `/v1/messages` nuskaito tą patį nustatymą per `src/shared/services/bifrost/bifrostRouting.ts` ir išlaiko kai kurias užklausas vietiniame konvejeryje: žr. [Bifrost galutiniai taškai](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Atranka** (`resolveRelayRoutingBackend`): vienas visuotinis env perjungimas — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Jei nenustatyta, `auto` kai sukonfigūruotas Bifrost + įjungtas, kitu atveju `ts`.
- **Elgesys:**
  - `bifrost` (priverstinis): Dvišalio gedimas → sunkus `502`, nėra atsarginių dalių. Užklausa, kuri išlieka vietinė (įjungtas redagavimo jungiklis arba agento apsauga atsisakytų kliento), aptarnaujama vietiniu dujotiekiu.
  - `auto`: pabandykite Bifrost, ant failure/cooldown tyliai pereikite į gimtąją.
  - `ts` / post-fallback: vietinis `open-sse` translator/executor dujotiekis.
- **Atvėsinimas:** per-`baseUrl` gedimo vėsinimas `bifrostCooldown.ts`.

Pasirinkimas yra** „viskas arba nieko“ šiandien estafečių lygyje** — nėra `release/v3.8.43` variklio keitimo pagal tiekėją arba pagal užklausą. Užklausos vartus prideda priekabos manifesto darbas ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), kuris leidžia `auto` nukreipti tik manifestą atitinkančius teikėjus per Bifrost.

## Integravimas į valdymo skydelį

Paslaugų valdymo skydelis kas 5 sek. siunčia užklausą `GET /api/services/<tool>/status` per
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
kuri grąžina `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Bendro pasiekiamumo konteksto teikėjo nėra —
kiekvienas komponentas iškviečia kiekvienam įrankiui skirtą „hook“. Gavus `!res.ok`, „hook“
šiuo metu pateikia tik `HTTP <status>`; `error.type` lauko susiejimas su žmogui
suprantamu paaiškinimu yra numatytas UX patobulinimas, o ne sutarties pakeitimas.

## Pasekmės

- Nauji varikliai vieną kartą užregistruojami `ROUTER_BACKENDS`; naudotojai juos gauna
  per galimybių užklausas be naujų konkrečiam ID skirtų šakų.
- Į klausimą „Ar tai paslauga, ar maršruto parinkimo posistemė?“ atsakoma pagal
  `lifecycle` lauką, o ne pagal tai, kuriame sąraše pasitaiko ID.
- „Bifrost“ priežiūra (#5817) ir savosios sparčiosios vykdymo trajektorijos perkėlimas
  (#5670) grindžiami šia bendra sutartimi, užuot kiekvieną pagalbinį procesą apdorojus
  kaip specialų atvejį.
