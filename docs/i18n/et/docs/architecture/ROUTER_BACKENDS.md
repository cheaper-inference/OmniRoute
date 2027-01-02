# Router Backends & Embedded Services — architecture contract (ADR) (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Olek:** Vastu võetud ·** Kontekst:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Leping:** `domain/routing/routerBackends.ts` (sisestatud registri — -kood maandub koos [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

See ADR määrab kindlaks, kuidas `ts` (native), `bifrost`, `cliproxy`, `9router` ja VibeProxy-ühilduvad mootorid on üksteisega seotud, nii et kaastöötajad ei sega enam kahte arhitektuuriliselt erinevat asja. See dokumenteerib ruuter-taustaprogrammi registri poolt kasutusele võetud trükitud registri selle mudeli ainsa tõeallikana.

## Põhierinevus — kaks ortogonaalset telge

Mootori rolli kirjeldavad **kaks sõltumatut telge**, mis on registri
`RouterBackendDefinition`-is koos kodeeritud:

1. **Elutsükkel** (`RouterBackendLifecycle`) — _kuidas mootor töötab_:
   - `in-process` — töötab OmniRoute'i Node'i protsessis (natiivne TS-i konveier).
   - `supervised` — kohalik alamprotsess, mille OmniRoute paigaldab/käivitab/peatab/mille tervist kontrollib
     `ServiceSupervisor`-i kaudu ning mida seejärel kasutatakse pakkuja ühendusena.
   - `external` — HTTP-lõpp-punkt, kuhu OmniRoute päringuid suunab, kuid mida ta **ei** halda
     (seadistatakse keskkonnamuutuja baas-URL-iga).
   - `disabled` — registreeritud, kuid pole valitav.
2. **Valikutelg** (relee marsruutimise taustaprogramm) — _kas relee suunab päringud sellele_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` failis
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Viga, mida tuleb vältida: „manustatud teenuse” ja „marsruutimise taustaprogrammi”
käsitlemine ühe loendina. Need ei ole sama asi. `supervised`-mootor
(9router/cliproxy) on **natiivse konveieri kasutatav pakkuja ühendus**, mitte
alternatiivne relee suunamise taustaprogramm. `bifrost` on vastupidine — relee
suunamise taustaprogramm, mis oli (ajalooliselt) ainult `external`.

## Register — ainus tõeallikas

`domain/routing/routerBackends.ts` leping (kood saabub [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) deklareerib iga mootori üks kord koos selle elutsükli, võimete, teenuse identiteedi, vaikepordi, tervisekonfiguratsiooni ja telemeetria toega. Tarbijad otsivad mootoreid `getRouterBackend(id)`, `listRouterBackends()` ja `listRouterBackendsByCapability(cap)` kaudu, mitte iga külgkorvi erikorpusega.

| Taustaprogramm | Elutsükkel   | Teenindus (A-telg) | Relee taustaprogramm (B-telg) | Tervis        | Vaikimisi port |
| -------------- | ------------ | ------------------ | ----------------------------- | ------------- | -------------- |
| `ts`           | `in-process` | —                  | `ts` (emakeel)                | —             | —              |
| `bifrost`      | `external`¹  | —¹                 | `bifrost` / `auto`            | `/health`     | —              |
| `cliproxy`     | `supervised` | `cliproxy`         | — (pakkuja)                   | `/v1/models`  | 8317           |
| `9router`      | `supervised` | `9router`          | — (pakkuja)                   | `/api/health` | 20130          |
| `vibeproxy`    | `external`   | —                  | — (pakkuja adapter)           | `/v1/models`  | —              |

¹ Bifrosti üleviimist `supervised` manustatud teenuseks (installable/startable alates `/api/services/bifrost/`) jälgitakse [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; kuni sulandumiseni on Bifrost `external` -only (juurdepääsetav ainult `BIFROST_BASE_URL` kaudu).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) laseb helistajatel filtreerida selle järgi, mida mootor tegelikult suudab, selle asemel, et ID-põhiseid harusid kodeerida.

## Axis A — manustatud teenused (järelevalvega protsessi pool)

- **Järelevalve all olevate protsesside register:** `src/lib/services/bootstrap.ts` `SERVICES[]` (täna: `9router`, `cliproxy`).
- **Elutsükli omanik:** `src/lib/services/ServiceSupervisor.ts` — `start()` sünnitab lapse, väravad `waitForHealthy()`, koputab stdout/stderr rõngaspuhvrisse; `stop()` SIGTERM→SIGKILL; kõik serialiseeritud luku all.
- **Riigiliit** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` pluss ortogonaalne `HealthState = healthy | unhealthy | unknown`.
- **Miks eraldi protsess (mitte in-proc SDK)?** Protsessi isoleerimine muudab install/start/stop/health/logs külgkorvi kohta iseseisvalt juhitavaks ja laseb rakenduda loopback kudemiskaitsel. In-proc adapteri modelleerimine on tulevane töö. — `native-hot-path` võimekuse lipp on koht, kus see väljendub.

### Elutsükli marsruudi leping (`/api/services/<tool>/…`)

Olekukoodid on**state/verb/path-specific disaini järgi** — see on leping, mitte vastuolu:

| Helista                               | Seisund                              | Olek                                 |
| ------------------------------------- | ------------------------------------ | ------------------------------------ |
| `POST .../start`                      | teenus `not_installed`               | **409** (eeltingimus)                |
| `POST .../stop`                       | juba peatunud                        | **200** (idempotent no-op)           |
| `GET .../status`                      | OK                                   | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                      | kudemise ebaõnnestumine              | **503** (mööduv)                     |
| `GET .../status`, `.../stop`          | tabamata viga                        | **500**                              |
| `GET /api/services/<x>/logs`          | tundmatu tööriist `<x>`              | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`           | `X-Reveal-Confirm: yes` puudu        | **403** (ainult 9 ruuter)            |
| **ükskõik milline** `/api/services/*` | helistaja mitte loopback/private-LAN | **403 LOCAL_ONLY**                   |

Kõik veakehad on kujundatud `createErrorResponse()` → `{ error: { message, type }, requestId }` järgi, kus `type` tuletatakse olekust (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) ja see on masintoimiv diskrimineerija. Sõnumid on eelnevalt desinfitseeritud (`sanitizeErrorMessage()`, Hard Rule #12).

**Tagasisilmuse kaitse** on kõige levinum `403` allikas: `/api/services/` on `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) ja `src/server/authz/policies/management.ts` lükkab tagasi kõik mitte-loop- / mitteprivaat-LAN-helistajad** enne autentimist** , sest need marsruudid tekitavad alamprotsesse (Kõvad reeglid 15 ja 17). Nendeni jõudmine läbi avaliku tunneli on disainilt `403`.

## Telje B — relee marsruutimise tagaprogramm (saatmispool)

Relee puhverserveri tee `/api/v1/relay/chat/completions` valib väljasaatmise taustaprogrammi. `/v1/chat/completions` ja `/v1/messages` loevad sama sätte `src/shared/services/bifrost/bifrostRouting.ts` kaudu ja säilitavad mõned päringud algsel konveieril: vt [Bifrosti lõpp-punktid](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Valik** (`resolveRelayRoutingBackend`): ühe globaalse env-i lüliti — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Kui see on määramata, siis `auto` kui Bifrost on konfigureeritud,+ on lubatud, muidu `ts`.
- **Käitumine:**
  - `bifrost` (sunnitud): Bifrost tõrge → hard `502`, varundus puudub. Päringut, mis jääb algseks (redaktsioonilüliti on sisse lülitatud või agendivalvur keeldub kliendist), teenindab natiivne konveier.
  - `auto`: proovige Bifrosti, failure/cooldown langeb vaikselt native-le.
  - `ts` / tagavarajärgne: algne `open-sse` translator/executor konveier.
- **Jahutus:** per-`baseUrl` rikke jahtumine `bifrostCooldown.ts`.

Valik on** kõik-või-mitte-midagi täna teatetasemel** — `release/v3.8.43` ei vahetata mootorit teenusepakkuja või taotluse alusel. Päringupõhise värava lisab külgkorvi manifesti töö ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), mis võimaldab `auto` suunata Bifrosti kaudu ainult manifesti nõuetele vastavaid pakkujaid.

## Töölaua integratsioon

Teenuste töölaud pollib iga 5 sekundi järel lõpp-punkti `GET /api/services/<tool>/status` faili
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` kaudu,
tagastades `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Ühist saadavuskonteksti pakkujat ei ole —
iga komponent kutsub konksu iga tööriista jaoks eraldi. Tingimuse `!res.ok` korral kuvab konks praegu
pelgalt `HTTP <status>`; välja `error.type` sidumine inimloetava selgitusega on
jälgitav kasutajakogemuse parendus, mitte lepingu muudatus.

## Tagajärjed

- Uued mootorid registreeritakse üks kord loendis `ROUTER_BACKENDS`; tarbijad saavad need kättesaadavaks võimekuste
  päringute kaudu, ilma uute identifikaatoripõhiste harudeta.
- Küsimusele „Kas see on teenus või marsruutimise taustsüsteem?” vastab väli `lifecycle`, mitte
  see, millises loendis identifikaator juhtumisi esineb.
- Bifrosti järelevalve (#5817) ja jõudluskriitilise tee migreerimine omakoodi lahendusele (#5670) tuginevad sellele
  ühisele lepingule, selle asemel et iga külgprotsessi eraldi käsitleda.
