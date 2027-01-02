# Router Backends & Embedded Services — architecture contract (ADR) (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Statuss:** Pieņemts ·** Konteksts:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Līgums:** `domain/routing/routerBackends.ts` (ierakstītais reģistra — kods nonāk kopā ar [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Šis ADR parāda, kā `ts` (vietējais), `bifrost`, `cliproxy`, `9router` un ar VibeProxy saderīgie dzinēji ir saistīti viens ar otru, tāpēc autori pārstāj sajaukt divas arhitektoniski atšķirīgas lietas. Tas dokumentē drukāto reģistru, ko ieviesis maršrutētāja aizmugursistēmas reģistrs, kā vienoto patiesības avotu šim modelim.

## Galvenā atšķirība — divas ortogonālas asis

Dzinēja lomu apraksta **divas neatkarīgas asis**, kas reģistra
`RouterBackendDefinition` ir kodētas kopā:

1. **Dzīves cikls** (`RouterBackendLifecycle`) — _kā dzinējs darbojas_:
   - `in-process` — darbojas OmniRoute Node procesā (vietējais TS konveijers).
   - `supervised` — lokāls bērnprocess, kuru OmniRoute instalē/palaiž/aptur/pārbauda tā darbspēju,
     izmantojot `ServiceSupervisor`, un pēc tam izmanto kā nodrošinātāja savienojumu.
   - `external` — HTTP galapunkts, uz kuru OmniRoute nosūta pieprasījumus, bet kuru
     **nepārvalda** (konfigurēts ar vides bāzes URL).
   - `disabled` — reģistrēts, bet nav atlasāms.
2. **Atlases ass** (releja maršrutēšanas aizmugursistēma) — _vai relejs uz to nosūta pieprasījumus_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` failā
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

Kļūda, no kuras jāizvairās: “iegulto pakalpojumu” un “maršrutēšanas aizmugursistēmu” uzskatīt par vienu
sarakstu. Tie nav viens un tas pats. `supervised` dzinējs (9router/cliproxy) ir **nodrošinātāja
savienojums, ko izmanto vietējais konveijers**, nevis alternatīva releja pieprasījumu nosūtīšanas
aizmugursistēma. `bifrost` ir pretējs gadījums — releja pieprasījumu nosūtīšanas aizmugursistēma, kas (vēsturiski)
bija tikai `external`.

## Reģistrs — viens patiesības avots

`domain/routing/routerBackends.ts` līgumā (kods tiek reģistrēts ar [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) tiek deklarēts katrs dzinējs vienreiz, norādot tā dzīves ciklu, iespējas, pakalpojuma identitāti, noklusējuma portu, veselības konfigurāciju un telemetrijas atbalstu. Patērētāji meklē dzinējus, izmantojot `getRouterBackend(id)`, `listRouterBackends()` un `listRouterBackendsByCapability(cap)` nevis katrai blakusvāģim īpašu korpusu.

| Aizmugursistēma | Dzīves cikls | Pakalpojums (A ass) | Releja aizmugursistēma (ass B)      | Veselība      | Noklusējuma ports |
| --------------- | ------------ | ------------------- | ----------------------------------- | ------------- | ----------------- |
| `ts`            | `in-process` | —                   | `ts` (dzimtā)                       | —             | —                 |
| `bifrost`       | `external`¹  | —¹                  | `bifrost` / `auto`                  | `/health`     | —                 |
| `cliproxy`      | `supervised` | `cliproxy`          | — (nodrošinātājs)                   | `/v1/models`  | 8317              |
| `9router`       | `supervised` | `9router`           | — (nodrošinātājs)                   | `/api/health` | 20130             |
| `vibeproxy`     | `external`   | —                   | — (pakalpojumu sniedzēja adapteris) | `/v1/models`  | —                 |

¹ Bifrost paaugstināšana uz `supervised` iegulto pakalpojumu (installable/startable no `/api/services/bifrost/`) tiek izsekota [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; līdz saplūst, Bifrost ir `external` -only (sasniedzams tikai caur `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) ļaujiet zvanītājiem filtrēt pēc tā, ko dzinējs faktiski var paveikt, nevis pēc stingras kodēšanas pa ID zariem.

## Axis A — embedded services (supervised process side)

- **Uzraudzīto procesu reģistrs:** `src/lib/services/bootstrap.ts` `SERVICES[]` (šodien: `9router`, `cliproxy`).
- **Dzīves cikla īpašnieks:** `src/lib/services/ServiceSupervisor.ts` — `start()` nārsto bērnu, ieslēdz `waitForHealthy()`, piesit stdout/stderr gredzena buferim; `stop()` SIGTERM→SIGKILL; visi seriāli zem slēdzenes.
- **Valsts savienība** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error` plus ortogonāls `HealthState = healthy | unhealthy | unknown`.
- **Kāpēc atsevišķs process (nevis in-proc SDK)?** Process isolation is what makes install/start/stop/health/logs independently controllable per sidecar and lets the loopback spawn-guard apply. Modeling an in-proc adapter is future work — the `native-hot-path` capability flag is where that would be expressed.

### Dzīves cikla maršruta līgums (`/api/services/<tool>/…`)

Statusa kodi ir**state/verb/path-specific pēc dizaina** — šis ir līgums, nevis neatbilstība:

| Zvaniet                       | Stāvoklis                            | Statuss                              |
| ----------------------------- | ------------------------------------ | ------------------------------------ |
| `POST .../start`              | serviss `not_installed`              | **409** (priekšnosacījums)           |
| `POST .../stop`               | jau apstājies                        | **200** (idempotents no-op)          |
| `GET .../status`              | OK                                   | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`              | nārsta neveiksme                     | **503** (pārejošs)                   |
| `GET .../status`, `.../stop`  | nenovērsta kļūda                     | **500**                              |
| `GET /api/services/<x>/logs`  | nezināms rīks `<x>`                  | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`   | trūkst `X-Reveal-Confirm: yes`       | **403** (tikai 9 maršrutētājs)       |
| **jebkura** `/api/services/*` | zvanītājs nevis loopback/private-LAN | **403 LOCAL_ONLY**                   |

Visus kļūdu korpusus veido `createErrorResponse()` → `{ error: { message, type }, requestId }`, kur `type` tiek atvasināts no statusa (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) un ir mašīndarbības diskriminators. Messages are pre-sanitized (`sanitizeErrorMessage()`, Hard Rule #12).

**Cilpas aizsargs** ir visizplatītākais `403` avots: `/api/services/` ir `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) un `src/server/authz/policies/management.ts` noraida jebkuru zvanītāju, kas nav atpakaļcilpas/neprivātā LAN.** pirms autorizācijas** , because these routes spawn child processes (Hard Rules 15 and 17). To sasniegšana caur publisku tuneli ir `403` pēc dizaina.

## B ass — releja maršrutēšanas aizmugursistēma (nosūtīšanas puse)

Releja starpniekservera ceļš `/api/v1/relay/chat/completions` atlasa nosūtīšanas aizmugursistēmu. `/v1/chat/completions` un `/v1/messages` nolasa vienu un to pašu iestatījumu, izmantojot `src/shared/services/bifrost/bifrostRouting.ts`, un saglabā dažus pieprasījumus vietējā konveijerā: skatiet [sadaļu Bifrost beigu punkti](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Izlase** (`resolveRelayRoutingBackend`): viens globāls env pārslēgs — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Ja ir atiestatīts, `auto` kad Bifrost ir konfigurēts,+ ir iespējots, pretējā gadījumā `ts`.
- **Uzvedība:**
  - `bifrost` (piespiedu): Bifrost atteice → hard `502`, bez atkāpšanās. Pieprasījums, kas paliek vietējais (ir ieslēgts rediģēšanas slēdzis vai aģenta apsargs atteiktu klientam), tiek apkalpots, izmantojot vietējo konveijeru.
  - `auto`: izmēģiniet Bifrost, uz failure/cooldown klusi pārejiet uz dzimto.
  - `ts` / post-atkāpšanās: vietējais `open-sse` translator/executor konveijers.
- **Atdzesēšana:** per-`baseUrl` atteices dzesēšana `bifrostCooldown.ts`.

Atlase ir** šodien stafetes līmenī visu vai neko** — vietnē `release/v3.8.43` nav pieejama dzinēja maiņa atkarībā no pakalpojumu sniedzēja vai pieprasījuma. Pieprasījuma vārtus pievieno blakusvāģa manifesta darbs ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifests + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), kas ļauj `auto` maršrutēt tikai manifestam piemērotos pakalpojumu sniedzējus caur Bifrost.

## Informācijas paneļa integrācija

Pakalpojumu informācijas panelis ik pēc 5 sekundēm veic `GET /api/services/<tool>/status` aptauju, izmantojot
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
kas atgriež `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Nav kopīga pieejamības konteksta nodrošinātāja —
katrs komponents izsauc āķi katram rīkam atsevišķi. Ja `!res.ok`, āķis pašlaik parāda tikai
`HTTP <status>`; lauka `error.type` kartēšana uz lietotājam saprotamu skaidrojumu ir
ieplānots UX uzlabojums, nevis līguma izmaiņa.

## Sekas

- Jauni dzinēji tiek reģistrēti vienreiz sadaļā `ROUTER_BACKENDS`; patērētāji tiem piekļūst, izmantojot iespēju
  vaicājumus, bez jauniem katram identifikatoram paredzētiem nosacījumu zariem.
- Uz jautājumu «Vai tas ir pakalpojums vai maršrutēšanas aizmugursistēma?» atbild lauks `lifecycle`, nevis
  tas, kurā sarakstā attiecīgais identifikators ir iekļauts.
- Bifrost pārraudzība (#5817) un kritiskā izpildes ceļa migrācija uz vietējo implementāciju (#5670) izmanto šo
  kopīgo līgumu, nevis katrai pavadošajai sistēmai paredzētu īpašu apstrādi.
