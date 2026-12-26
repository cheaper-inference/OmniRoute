# Router Backends & Embedded Services — architecture contract (ADR) (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Állapot:** Elfogadva ·** Kontextus:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Szerződés:** `domain/routing/routerBackends.ts` (a beírt registry — kód a [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) -vel érkezik)

Ez ADR rögzíti, hogy `ts` (natív), `bifrost`, `cliproxy`, `9router` és VibeProxy-kompatibilis motorok hogyan kapcsolódnak egymáshoz, így a közreműködők nem kevernek össze két, építészetileg eltérő dolgot. A router-backend-registry által bevezetett gépelt beállításjegyzéket dokumentálja, mint az egyetlen igazságforrást a modellhez.

## Az alapvető különbség — két ortogonális tengely

Egy motor szerepét **két független tengely** írja le, amelyeket a nyilvántartás `RouterBackendDefinition` típusa együtt kódol:

1. **Életciklus** (`RouterBackendLifecycle`) — _hogyan fut a motor_:
   - `in-process` — az OmniRoute Node-folyamatán belül fut (a natív TS-folyamatlánc).
   - `supervised` — egy helyi gyermekfolyamat, amelyet az OmniRoute a `ServiceSupervisor` segítségével telepít, indít el, állít le és ellenőriz állapot szempontjából, majd szolgáltatói kapcsolatként használ.
   - `external` — egy HTTP-végpont, amelyhez az OmniRoute kéréseket irányít, de amelyet **nem** kezel (egy környezeti változóban megadott alap-URL konfigurálja).
   - `disabled` — regisztrálva van, de nem választható ki.
2. **Kiválasztási tengely** (a relay útválasztási háttérrendszere) — _a relay továbbít-e hozzá kéréseket_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` a
   `src/app/api/v1/relay/chat/completions/routingBackend.ts` fájlban.

Az elkerülendő hiba: a „beágyazott szolgáltatást” és az „útválasztási háttérrendszert” egyetlen listaként kezelni. Ezek nem azonosak. Egy `supervised` motor (9router/cliproxy) a **natív folyamatlánc által használt szolgáltatói kapcsolat**, nem pedig egy alternatív relay-továbbítási háttérrendszer. A `bifrost` ennek a fordítottja — egy relay-továbbítási háttérrendszer, amely (történelmileg) kizárólag `external` volt.

## A rendszerleíró — az igazság egyetlen forrása

A `domain/routing/routerBackends.ts` szerződés (a kód [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) vel érkezik) minden motort egyszer deklarál, annak életciklusával, képességeivel, szolgáltatásazonosítójával, alapértelmezett portjával, állapotkonfigurációjával és telemetriai támogatásával. A fogyasztók a motorokat `getRouterBackend(id)`, `listRouterBackends()` és `listRouterBackendsByCapability(cap)` segítségével keresik fel az egyes oldalkocsik speciális burkolata helyett.

| Háttérrendszer | Életciklus   | Szolgáltatás (A tengely) | Relé háttér (B tengely)  | Egészség      | Alapértelmezett port |
| -------------- | ------------ | ------------------------ | ------------------------ | ------------- | -------------------- |
| `ts`           | `in-process` | —                        | `ts` (natív)             | —             | —                    |
| `bifrost`      | `external`¹  | —¹                       | `bifrost` / `auto`       | `/health`     | —                    |
| `cliproxy`     | `supervised` | `cliproxy`               | — (szolgáltató)          | `/v1/models`  | 8317                 |
| `9router`      | `supervised` | `9router`                | — (szolgáltató)          | `/api/health` | 20130                |
| `vibeproxy`    | `external`   | —                        | — (szolgáltatói adapter) | `/v1/models`  | —                    |

¹ A Bifrost előléptetése `supervised` beágyazott szolgáltatásgá (installable/startable `/api/services/bifrost/` ből) [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ben van nyomon követve; amíg össze nem olvad, a Bifrost `external` -only (csak `BIFROST_BASE_URL` keresztül érhető el).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) hagyja, hogy a hívók az azonosítónkénti ágak kemény kódolása helyett az alapján szűrjenek, hogy mire képes egy motor.

## A tengely — beágyazott szolgáltatások (felügyelt folyamatoldal)

- **A felügyelt folyamatok nyilvántartása:** `src/lib/services/bootstrap.ts` `SERVICES[]` (ma: `9router`, `cliproxy`).
- **Életciklus tulajdonosa:** `src/lib/services/ServiceSupervisor.ts` — `start()` szüli a gyermeket, bekapja `waitForHealthy()`, stdout/stderr csap egy gyűrűpufferbe; `stop()` SIGTERM→SIGKILL; minden zár alatt szerializálva.
- **Államszövetség** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, plusz egy ortogonális `HealthState = healthy | unhealthy | unknown`.
- **Miért egy külön folyamat (nem egy in-proc SDK)?** A folyamat elkülönítése teszi install/start/stop/health/logs oldalkocsinként függetlenül vezérelhetővé, és lehetővé teszi a loopback spawn-guard alkalmazását. Az in-proc adapter modellezése a jövőbeli munka. — a `native-hot-path` képesség jelzője az, ahol ez kifejeződik.

### Életciklus útvonal szerződés (`/api/services/<tool>/…`)

Az állapotkódok**state/verb/path-specific tervezés szerint** — ez a szerződés, nem következetlenség:

| Hívás                           | Állapot                          | Állapot                              |
| ------------------------------- | -------------------------------- | ------------------------------------ |
| `POST .../start`                | szerviz `not_installed`          | **409** (előfeltétel)                |
| `POST .../stop`                 | már megállt                      | **200** (idempotens no-op)           |
| `GET .../status`                | OK                               | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                | spawn hiba                       | **503** (átmeneti)                   |
| `GET .../status`, `.../stop`    | fel nem fogott hiba              | **500**                              |
| `GET /api/services/<x>/logs`    | ismeretlen szerszám `<x>`        | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`     | hiányzik `X-Reveal-Confirm: yes` | **403** (csak 9 router)              |
| **bármilyen** `/api/services/*` | hívó nem loopback/private-LAN    | **403 LOCAL_ONLY**                   |

Az összes hibatestet `createErrorResponse()` → `{ error: { message, type }, requestId }` formálja, ahol `type` a státuszból (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) származik, és a gépileg végrehajtható megkülönböztető. Az üzenetek előzetesen fertőtlenítettek (`sanitizeErrorMessage()`, kemény szabály #12).

**A hurokvédő** a `403` leggyakoribb forrása: `/api/services/` `LOCAL_ONLY_API_PREFIXES` ben (`src/server/authz/routeGuard.ts`) található, és `src/server/authz/policies/management.ts` elutasít minden nem visszahurkolt / nem privát LAN-hívót** hitelesítés előtt** , mert ezek az útvonalak gyermekfolyamatokat hoznak létre (15. és 17. kemény szabály). Elérni őket egy nyilvános alagúton keresztül `403` tervezés.

## B tengely — relé irányító háttér (feladási oldal)

A `/api/v1/relay/chat/completions` továbbítási proxy elérési útja kiválaszt egy küldési háttérrendszert. `/v1/chat/completions` és `/v1/messages` ugyanazt a beállítást olvassa be `src/shared/services/bifrost/bifrostRouting.ts` keresztül, és néhány kérést megtart a natív folyamatban: lásd: [Bifrost végpontok](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Kiválasztás** (`resolveRelayRoutingBackend`): egyetlen globális env kapcsoló — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Ha nincs beállítva, `auto` ha a Bifrost be van állítva,+ engedélyezve van, különben `ts`.
- **Viselkedés:**
  - `bifrost` (kényszerített): Bifrost meghibásodás → kemény `502`, nincs tartalék.
  - `auto`: próbáld ki a Bifrostot, a failure/cooldown csendesen átesik a natívra.
  - `ts` / post-fallback: a natív `open-sse` translator/executor folyamat.
- **Lehűtés:** per-`baseUrl` hibahűtés `bifrostCooldown.ts`.

A kiválasztás az** ma mindent vagy semmit a relé szintjén** — nincs szolgáltatónkénti vagy kérésenkénti motorcsere a `release/v3.8.43`. A kérésenkénti kaput hozzáadja az oldalkocsi-manifest munka ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), amely lehetővé teszi, hogy `auto` csak a manifest-jogosult szolgáltatókat irányítsa a Bifroston keresztül.

## Integráció az irányítópulttal

A szolgáltatások irányítópultja 5 másodpercenként lekérdezi a `GET /api/services/<tool>/status` végpontot a
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`
fájlon keresztül, amely a következőt adja vissza: `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Nincs megosztott rendelkezésreállásikontextus-szolgáltató —
minden komponens eszközönként hívja meg a hookot. `!res.ok` esetén a hook jelenleg egy
egyszerű `HTTP <status>` üzenetet jelenít meg; az `error.type` mező közérthető magyarázatra
való leképezése nyomon követett UX-fejlesztés, nem pedig a kontraktus módosítása.

## Következmények

- Az új motorokat egyszer kell regisztrálni a `ROUTER_BACKENDS` alatt; a fogyasztók képesség-
  lekérdezéseken keresztül érik el őket, új, azonosítónkénti elágazások nélkül.
- Arra a kérdésre, hogy „Ez egy szolgáltatás vagy egy útválasztási háttérrendszer?”, a `lifecycle` mező
  ad választ, nem pedig az, hogy egy adott azonosító melyik listában szerepel.
- A Bifrost felügyelete (#5817) és a natív gyorsútvonal-migráció (#5670) erre a
  megosztott kontraktusra épül, ahelyett, hogy minden egyes sidecart különleges esetként kezelne.
