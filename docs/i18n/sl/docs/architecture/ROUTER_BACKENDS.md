# Router Backends & Embedded Services — architecture contract (ADR) (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **status:** Sprejeto ·** Kontekst:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Pogodba:** `domain/routing/routerBackends.ts` (tipkana registrska koda — pristane z [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Ta ADR določa, kako so `ts` (izvorni), `bifrost`, `cliproxy`, `9router` in VibeProxy združljivi motorji med seboj povezani, tako da sodelujoči prenehajo mešati dve stvari, ki sta arhitekturno različni. Dokumentira vtipkani register, ki ga je uvedlo delo usmerjevalnika-zalednega registra kot edini vir resnice za ta model.

## Ključna razlika — dve pravokotni osi

Vloga pogona je opisana z **dvema neodvisnima osema**, ki sta skupaj kodirani v `RouterBackendDefinition` registra:

1. **Življenjski cikel** (`RouterBackendLifecycle`) — _kako se pogon izvaja_:
   - `in-process` — izvaja se znotraj procesa Node aplikacije OmniRoute (izvorni cevovod TS).
   - `supervised` — lokalni podrejeni proces, ki ga OmniRoute namesti/zažene/ustavi/preverja njegovo stanje
     prek `ServiceSupervisor`, nato pa ga uporablja kot povezavo s ponudnikom.
   - `external` — končna točka HTTP, na katero OmniRoute posreduje zahteve, vendar je **ne** upravlja
     (konfigurirana je z osnovnim URL-jem iz okoljske spremenljivke).
   - `disabled` — registriran, vendar ga ni mogoče izbrati.
2. **Os izbire** (usmerjevalno zaledje posrednika) — _ali posrednik vanj usmerja zahteve_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` v
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Napaka, ki se ji je treba izogniti: obravnavanje »vgrajene storitve« in »usmerjevalnega zaledja« kot enega seznama. To nista. Pogon `supervised` (9router/cliproxy) je **povezava s ponudnikom, ki jo uporablja izvorni cevovod**, in ne nadomestno zaledje za posrednikovo usmerjanje zahtev. `bifrost` je nasprotno — usmerjevalno zaledje posrednika, ki je bilo (zgodovinsko) omejeno na `external`.

## Register — je edini vir resnice

Pogodba `domain/routing/routerBackends.ts` (koda pristane z [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) enkrat prijavi vsak motor z njegovim življenjskim ciklom, zmogljivostmi, identiteto storitve, privzetimi vrati, konfiguracijo zdravja in podporo za telemetrijo. Potrošniki iščejo motorje prek `getRouterBackend(id)`, `listRouterBackends()` in `listRouterBackendsByCapability(cap)` namesto da bi vsako stransko prikolico posebej opremili.

| Zaledje     | življenjski cikel | Storitev (os A) | Zadaj releja (os B)   | zdravje       | Privzeta vrata |
| ----------- | ----------------- | --------------- | --------------------- | ------------- | -------------- |
| `ts`        | `in-process`      | —               | `ts` (domače)         | —             | —              |
| `bifrost`   | `external`¹       | —¹              | `bifrost` / `auto`    | `/health`     | —              |
| `cliproxy`  | `supervised`      | `cliproxy`      | — (ponudnik)          | `/v1/models`  | 8317           |
| `9router`   | `supervised`      | `9router`       | — (ponudnik)          | `/api/health` | 20130          |
| `vibeproxy` | `external`        | —               | — (adapter ponudnika) | `/v1/models`  | —              |

¹ Bifrostovo napredovanje v vgrajeno storitev `supervised` (installable/startable iz `/api/services/bifrost/`) se spremlja v [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; dokler se ne združi, je Bifrost `external` -only (dosegljiv izključno prek `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) klicateljem omogoča filtriranje glede na to, kaj mehanizem dejansko zmore, namesto da trdo kodira veje na ID.

## Vgrajene storitve Axis A — (stran nadzorovanega procesa)

- **Register nadzorovanih procesov:** `src/lib/services/bootstrap.ts` `SERVICES[]` (danes: `9router`, `cliproxy`).
- **Lastnik življenjskega cikla:** `src/lib/services/ServiceSupervisor.ts` — `start()` sproži otroka, zapre `waitForHealthy()`, pritisne stdout/stderr na medpomnilnik obroča; `stop()` SIGTERM→SIGKILL; vse serijsko pod ključavnico.
- **Državna unija** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` plus ortogonalni `HealthState = healthy | unhealthy | unknown`.
- **Zakaj ločen postopek (ne SDK v procesu)?** Izolacija procesa je tisto, zaradi česar je install/start/stop/health/logs mogoče neodvisno nadzorovati na stransko prikolico in omogoča uporabo varovalke pred drstitvijo. Modeliranje vmesnika v procesu je prihodnje delo — kjer bi bila izražena zastavica zmogljivosti `native-hot-path`.

### Pogodba o poti življenjskega cikla (`/api/services/<tool>/…`)

Statusne kode so**state/verb/path-specific po zasnovi** — to je pogodba, ne nedoslednost:

| Pokliči                          | Pogoj                             | Stanje                               |
| -------------------------------- | --------------------------------- | ------------------------------------ |
| `POST .../start`                 | storitev `not_installed`          | **409** (predpogoj)                  |
| `POST .../stop`                  | že ustavljeno                     | **200** (idempotent no-op)           |
| `GET .../status`                 | OK                                | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                 | neuspeh drstenja                  | **503** (prehodno)                   |
| `GET .../status`, `.../stop`     | neulovljena napaka                | **500**                              |
| `GET /api/services/<x>/logs`     | neznano orodje `<x>`              | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`      | manjka `X-Reveal-Confirm: yes`    | **403** (samo 9router)               |
| **katerikoli** `/api/services/*` | klicatelj ne loopback/private-LAN | **403 LOCAL_ONLY**                   |

Vsa telesa napak so oblikovana z `createErrorResponse()` → `{ error: { message, type }, requestId }`, kjer je `type` izpeljan iz statusa (`500→server_error`, `404→not_found`, `409→conflict`, sicer `invalid_request`) in je diskriminator, ki ga strojno izvede. Sporočila so predhodno razčiščena (`sanitizeErrorMessage()`, Hard Rule #12).

**Varovalo za povratno zanko** je najpogostejši vir `403`: `/api/services/` je v `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) in `src/server/authz/policies/management.ts` zavrne vse klicatelje brez povratne zanke / nezasebnega LAN-ja** pred avt** , ker te poti sprožijo podrejene procese (trda pravila 15 in 17). Doseči jih skozi javni tunel je `403` po zasnovi.

## Zaledje za usmerjanje releja osi B — (odpremna stran)

Relejna posredniška pot `/api/v1/relay/chat/completions` izbere zaledje pošiljanja. `/v1/chat/completions` in `/v1/messages` prebereta isto nastavitev prek `src/shared/services/bifrost/bifrostRouting.ts` in obdržita nekatere zahteve v izvornem cevovodu: glejte [končne točke Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Izbira** (`resolveRelayRoutingBackend`): en sam globalni env preklop — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Če ni nastavljeno, `auto` ko je Bifrost konfiguriran + omogočen, sicer `ts`.
- **Vedenje:**
  - `bifrost` (prisilno): Bifrost napaka → težko `502`, brez rezerve. Zahtevo, ki ostane izvorna (stikalo za redigiranje je vklopljeno ali pa bi agent varuh zavrnil odjemalca), streže izvorni cevovod.
  - `auto`: poskusi Bifrost, na failure/cooldown tiho pade skozi native.
  - `ts` / post-fallback: izvorni cevovod `open-sse` translator/executor.
- **Ohladitev:** ohlajanje napake per-`baseUrl` v `bifrostCooldown.ts`.

Izbor je** danes na štafetni ravni vse ali nič** — na `release/v3.8.43` ni zamenjave motorja na ponudnika ali na zahtevo. Vrata na zahtevo dodaja stransko delo manifesta ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), ki `auto` omogoča, da prek Bifrosta usmerja samo ponudnike, primerne za manifest.

## Integracija nadzorne plošče

Nadzorna plošča storitev vsakih 5 s poizveduje po `GET /api/services/<tool>/status` prek
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
ki vrne `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Skupni ponudnik konteksta razpoložljivosti ne obstaja —
vsaka komponenta pokliče kavelj za posamezno orodje. Pri `!res.ok` kavelj trenutno prikaže
le `HTTP <status>`; preslikava polja `error.type` v uporabniku razumljivo razlago je
načrtovana izboljšava uporabniške izkušnje, ne sprememba pogodbe.

## Posledice

- Novi pogoni se enkrat registrirajo v `ROUTER_BACKENDS`; odjemalci jih pridobijo prek poizvedb
  o zmogljivostih brez novih vej za posamezne identifikatorje.
- Na vprašanje »Ali je to storitev ali usmerjevalno zaledje?« odgovarja polje `lifecycle`, ne
  seznam, na katerem se identifikator slučajno pojavi.
- Nadzorovanje Bifrosta (#5817) in selitev kritične poti na izvorno izvajanje (#5670) temeljita na tej
  skupni pogodbi, namesto da bi vsako spremljevalno storitev obravnavala kot poseben primer.
