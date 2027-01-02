# Router Backends & Embedded Services — architecture contract (ADR) (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Status:** Hyväksytty ·** Konteksti:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Sopimus:** `domain/routing/routerBackends.ts` (kirjoitettu rekisterin — -koodi laskeutuu [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Tämä ADR osoittaa, miten `ts` (natiivi), `bifrost`, `cliproxy`, `9router` ja VibeProxy-yhteensopivat moottorit liittyvät toisiinsa, joten kirjoittajat lakkaavat sekoittamasta kahta arkkitehtonisesti erilaista asiaa. Se dokumentoi reititin-backend-rekisterin tuoman kirjoitetun rekisterin yhtenä totuuden lähteenä kyseiselle mallille.

## Keskeinen ero — kaksi toisistaan riippumatonta akselia

Moottorin roolia kuvataan **kahdella itsenäisellä akselilla**, jotka on koodattu yhdessä
rekisterin `RouterBackendDefinition`-määritykseen:

1. **Elinkaari** (`RouterBackendLifecycle`) — _miten moottori suoritetaan_:
   - `in-process` — suoritetaan OmniRouten Node-prosessissa (natiivi TS-putki).
   - `supervised` — paikallinen aliprosessi, jonka OmniRoute asentaa, käynnistää, pysäyttää ja jonka kunnon se tarkistaa
     `ServiceSupervisor`-komponentin kautta ja jota se käyttää tämän jälkeen palveluntarjoajayhteytenä.
   - `external` — HTTP-päätepiste, johon OmniRoute välittää pyynnöt mutta jota se **ei** hallinnoi
     (määritetään ympäristömuuttujan perus-URL-osoitteella).
   - `disabled` — rekisteröity, mutta ei valittavissa.
2. **Valinta-akseli** (välityksen reititystaustajärjestelmä) — _välittääkö välityspalvelu pyynnöt sille_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` tiedostossa
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Vältettävä virhe: ”upotetun palvelun” ja ”reititystaustajärjestelmän” käsitteleminen yhtenä
luettelona. Ne eivät ole sama asia. `supervised`-moottori (9router/cliproxy) on **natiivin
putken käyttämä palveluntarjoajayhteys**, ei vaihtoehtoinen välityksen reititystaustajärjestelmä.
`bifrost` on päinvastainen tapaus — välityksen reititystaustajärjestelmä, joka oli (historiallisesti)
vain `external`.

## Rekisteri — yksi totuuden lähde

`domain/routing/routerBackends.ts` -sopimus (koodi laskeutuu [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) ilmoittaa jokaisen moottorin kerran ja sen elinkaaren, ominaisuudet, palveluiden identiteetin, oletusportin, kuntokonfiguraation ja telemetrian tuen. Kuluttajat etsivät moottoreita `getRouterBackend(id)`, `listRouterBackends()` ja `listRouterBackendsByCapability(cap)` kautta kunkin sivuvaunun erikoiskotelon sijaan.

| Backend     | Elinkaari    | Palvelu (akseli A) | Rele backend (akseli B) | Terveys       | Oletusportti |
| ----------- | ------------ | ------------------ | ----------------------- | ------------- | ------------ |
| `ts`        | `in-process` | —                  | `ts` (syntyperäinen)    | —             | —            |
| `bifrost`   | `external`¹  | —¹                 | `bifrost` / `auto`      | `/health`     | —            |
| `cliproxy`  | `supervised` | `cliproxy`         | — (palveluntarjoaja)    | `/v1/models`  | 8317         |
| `9router`   | `supervised` | `9router`          | — (palveluntarjoaja)    | `/api/health` | 20130        |
| `vibeproxy` | `external`   | —                  | — (toimittajan sovitin) | `/v1/models`  | —            |

¹ Bifrostin ylennystä `supervised` sulautetuksi palveluksi (installable/startable alkaen `/api/services/bifrost/`) seurataan [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ssä; kunnes se sulautuu, Bifrost on `external` -only (saatavissa vain `BIFROST_BASE_URL` kautta).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) anna soittajien suodattaa sen mukaan, mitä moottori voi todellisuudessa tehdä sen sijaan, että koodaa id-haaroja.

## Axis A — sulautetut palvelut (valvottu prosessipuoli)

- **Valvottujen prosessien rekisteri:** `src/lib/services/bootstrap.ts` `SERVICES[]` (tänään: `9router`, `cliproxy`).
- **Elinkaari omistaja:** `src/lib/services/ServiceSupervisor.ts` — `start()` synnyttää lapsen, portit `waitForHealthy()`, napauttaa stdout/stderr :n rengaspuskuriin; `stop()` SIGTERM→SIGKILL; kaikki sarjoitetaan lukon alla.
- **Valtioliitto** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` plus ortogonaalinen `HealthState = healthy | unhealthy | unknown`.
- **Miksi erillinen prosessi (ei in-proc SDK)?** Prosessin eristäminen tekee install/start/stop/health/logs itsenäisesti ohjattavan sivuvaunua kohden ja mahdollistaa takaisinkytkentäsuojan käytön. In-proc-sovittimen mallintaminen on tulevaa työtä. — `native-hot-path` -ominaisuuslippu on siellä, missä se ilmaistaan.

### Elinkaarireittisopimus (`/api/services/<tool>/…`)

Tilakoodit ovat**state/verb/path-specific suunnittelun mukaan** — tämä on sopimus, ei epäjohdonmukaisuus:

| Soittaa                            | Kunto                            | Status                               |
| ---------------------------------- | -------------------------------- | ------------------------------------ |
| `POST .../start`                   | palvelu `not_installed`          | **409** (edellytys)                  |
| `POST .../stop`                    | jo pysähtynyt                    | **200** (idempotentti ei-op)         |
| `GET .../status`                   | OK                               | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                   | kutemisen epäonnistuminen        | **503** ( ohimenevä )                |
| `GET .../status`, `.../stop`       | huomaamaton virhe                | **500**                              |
| `GET /api/services/<x>/logs`       | tuntematon työkalu `<x>`         | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`        | `X-Reveal-Confirm: yes` puuttuu  | **403** (vain 9 reititin)            |
| **mikä tahansa** `/api/services/*` | soittaja ei loopback/private-LAN | **403 LOCAL_ONLY**                   |

Kaikki virhekappaleet muotoilee `createErrorResponse()` → `{ error: { message, type }, requestId }`, jossa `type` on johdettu tilasta (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) ja on konetoiminen erottelija. Viestit on valmiiksi desinfioitu (`sanitizeErrorMessage()`, Hard Rule #12).

**Silmukkasuoja** on yleisin `403`:n lähde: `/api/services/` on `LOCAL_ONLY_API_PREFIXES` ssä (`src/server/authz/routeGuard.ts`) ja `src/server/authz/policies/management.ts` hylkää kaikki ei-paluupalauttimet/ei-yksityiset LAN-soittajat** ennen todennusta** , koska nämä reitit synnyttävät lapsiprosesseja (Kovat säännöt 15 ja 17). Niiden saavuttaminen julkisen tunnelin kautta on suunniteltu `403`.

## Akselin B —-releen reitityksen taustaosa (lähetyspuoli)

Välityspalvelimen polku `/api/v1/relay/chat/completions` valitsee lähetystaustaohjelman. `/v1/chat/completions` ja `/v1/messages` lukevat saman asetuksen `src/shared/services/bifrost/bifrostRouting.ts` kautta ja säilyttävät joitain pyyntöjä alkuperäisessä liukuhihnassa: katso [Bifrost-päätepisteet](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Valinta** (`resolveRelayRoutingBackend`): yksi globaali env-vaihtokytkin — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Jos ei ole asetettu, `auto` kun Bifrost on määritetty + käytössä, muuten `ts`.
- **Käyttäytyminen:**
  - `bifrost` (pakotettu): Bifrost-vika → kova `502`, ei varaa. Pyyntö, joka pysyy alkuperäisenä (muokkauskytkin on päällä tai agenttivartija hylkää asiakkaan), palvelee alkuperäistä putkistoa.
  - `auto`: kokeile Bifrostia, failure/cooldown ssä putoa hiljaa alkuperäiseen.
  - `ts` / post-fallback: alkuperäinen `open-sse` translator/executor-liukuhihna.
- **Jäähdytys:** per-`baseUrl` vikajäähdytys `bifrostCooldown.ts` ssä.

Valinta on** kaikki tai ei mitään viestitasolla tänään** — `release/v3.8.43` ssä ei ole palveluntarjoaja- tai pyyntökohtaista moottorinvaihtoa. Pyyntökohtaisen portin lisää sivuvaunumanifestityö ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), joka sallii `auto` reitittää vain manifestiin kelpaavat palveluntarjoajat Bifrostin kautta.

## Koontinäyttöintegraatio

Palvelujen koontinäyttö tekee kyselyn `GET /api/services/<tool>/status` 5 sekunnin välein tiedoston
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` kautta.
Kysely palauttaa arvon `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Jaettua saatavuuskontekstin tarjoajaa ei ole —
jokainen komponentti kutsuu hookia työkalukohtaisesti. Ehdon `!res.ok` täyttyessä hook
näyttää tällä hetkellä pelkän virheen `HTTP <status>`; `error.type`-kentän yhdistäminen
ihmisen ymmärtämään selitykseen on seurattu käyttökokemusparannus, ei sopimusmuutos.

## Seuraukset

- Uudet moottorit rekisteröidään kerran kohteessa `ROUTER_BACKENDS`; niitä käyttävät
  komponentit saavat ne käyttöönsä kykelykyselyillä ilman uusia tunnistekohtaisia haaroja.
- Kysymykseen "Onko tämä palvelu vai reititystaustajärjestelmä?" vastataan `lifecycle`-kentän
  perusteella, ei sen mukaan, missä luettelossa tunniste sattuu esiintymään.
- Bifrostin valvonta (#5817) ja natiivin hot pathin migraatio (#5670) perustuvat tähän
  jaettuun sopimukseen sen sijaan, että kukin rinnakkaisprosessi käsiteltäisiin erikoistapauksena.
