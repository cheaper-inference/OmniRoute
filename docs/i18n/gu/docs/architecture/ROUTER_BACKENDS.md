# Router Backends & Embedded Services — architecture contract (ADR) (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **સ્થિતિ:** સ્વીકાર્યું ·** સંદર્ભ:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** કરાર:** `domain/routing/routerBackends.ts` (ટાઈપ કરેલ રજિસ્ટ્રી — કોડ [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) સાથે ઉતરે છે)

આ ADR પિન કરે છે કે કેવી રીતે `ts` (મૂળ), `bifrost`, `cliproxy`, `9router` અને VibeProxy-સુસંગત એન્જિનો એકબીજા સાથે સંબંધિત છે, તેથી ફાળો આપનારાઓ બે વસ્તુઓને જોડવાનું બંધ કરે છે જે આર્કિટેક્ચરલી અલગ છે. તે રાઉટર-બેકએન્ડ-રજિસ્ટ્રી કાર્ય દ્વારા રજૂ કરાયેલ ટાઇપ કરેલ રજિસ્ટ્રીને તે મોડેલ માટે સત્યના એક સ્ત્રોત તરીકે દસ્તાવેજ કરે છે.

## મુખ્ય તફાવત — બે પરસ્પર સ્વતંત્ર અક્ષો

એન્જિનની ભૂમિકા **બે સ્વતંત્ર અક્ષો** દ્વારા વર્ણવાય છે, જે રજિસ્ટ્રીના
`RouterBackendDefinition`માં એકસાથે એન્કોડ કરેલા છે:

1. **લાઇફસાઇકલ** (`RouterBackendLifecycle`) — _એન્જિન કેવી રીતે ચાલે છે_:
   - `in-process` — OmniRoute Node પ્રોસેસની અંદર ચાલે છે (નેટિવ TS પાઇપલાઇન).
   - `supervised` — એક સ્થાનિક ચાઇલ્ડ પ્રોસેસ, જેને OmniRoute `ServiceSupervisor`
     મારફતે ઇન્સ્ટોલ/શરૂ/બંધ કરે છે અને તેનું હેલ્થ-ચેક કરે છે, ત્યારબાદ તેને પ્રોવાઇડર કનેક્શન તરીકે વાપરે છે.
   - `external` — એક HTTP એન્ડપોઇન્ટ, જેના પર OmniRoute વિનંતીઓ મોકલે છે પરંતુ તેને મેનેજ
     **કરતું નથી** (env બેઝ URL દ્વારા કૉન્ફિગર કરેલું).
   - `disabled` — નોંધાયેલું છે, પરંતુ પસંદ કરી શકાતું નથી.
2. **પસંદગી અક્ષ** (રિલે રૂટિંગ બેકએન્ડ) — _રિલે તેના પર વિનંતીઓ મોકલે છે કે નહીં_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"`
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`માં.

ટાળવાની ભૂલ: "એમ્બેડેડ સર્વિસ" અને "રૂટિંગ બેકએન્ડ"ને એક જ
યાદી માનવી. તેઓ એક નથી. `supervised` એન્જિન (9router/cliproxy) એ **નેટિવ પાઇપલાઇન દ્વારા વપરાતું પ્રોવાઇડર
કનેક્શન** છે, વૈકલ્પિક રિલે ડિસ્પેચ બેકએન્ડ નહીં. `bifrost` તેનાથી વિપરીત છે — એક એવું રિલે ડિસ્પેચ બેકએન્ડ જે (ઐતિહાસિક રીતે)
માત્ર `external` હતું.

## રજિસ્ટ્રી — સત્યનો એક જ સ્ત્રોત

`domain/routing/routerBackends.ts` કોન્ટ્રાક્ટ ( [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) સાથેનો કોડ લેન્ડ થાય છે) દરેક એન્જિનને તેના જીવનચક્ર, ક્ષમતાઓ, સેવા ઓળખ, ડિફોલ્ટ પોર્ટ, હેલ્થ કોન્ફિગ અને ટેલિમેટ્રી સપોર્ટ સાથે એકવાર જાહેર કરે છે. ગ્રાહકો દરેક સાઇડકારને સ્પેશિયલ-કેસિંગને બદલે `getRouterBackend(id)`, `listRouterBackends()`, અને `listRouterBackendsByCapability(cap)` દ્વારા એન્જિન જુએ છે.

| બેકએન્ડ       | જીવનચક્ર      | સેવા (અક્ષ A) | રિલે બેકએન્ડ (અક્ષ B)  | આરોગ્ય         | ડિફૉલ્ટ પોર્ટ |
| ----------- | ------------ | ----------- | ------------------ | ------------- | ----------- |
| `ts`        | `in-process` | —           | `ts` (મૂળ)          | —             | —           |
| `bifrost`   | `external`¹  | —¹          | `bifrost` / `auto` | `/health`     | —           |
| `cliproxy`  | `supervised` | `cliproxy`  | — (પ્રદાતા)         | `/v1/models`  | 8317        |
| `9router`   | `supervised` | `9router`   | — (પ્રદાતા)         | `/api/health` | 20130       |
| `vibeproxy` | `external`   | —           | — (પ્રોવાઇડર એડેપ્ટર) | `/v1/models`  | —           |

¹ `supervised` એમ્બેડેડ સેવામાં બાયફ્રોસ્ટનું પ્રમોશન ( `/api/services/bifrost/` માંથીinstallable/startable ) [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) માં ટ્રૅક કરવામાં આવે છે; જ્યાં સુધી તે મર્જ ન થાય ત્યાં સુધી, Bifrost `external` -only છે (ફક્ત `BIFROST_BASE_URL` દ્વારા પહોંચી શકાય છે).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) કૉલર્સને હાર્ડ-કોડિંગ પ્રતિ-આઇડી શાખાઓને બદલે એન્જિન ખરેખર શું કરી શકે છે તેના આધારે ફિલ્ટર કરવા દો.

## અક્ષ A — એમ્બેડેડ સેવાઓ (સુપરવાઇઝ્ડ પ્રોસેસ બાજુ)

- **સુપરવાઇઝ્ડ પ્રોસેસોની રજિસ્ટ્રી:** `src/lib/services/bootstrap.ts` `SERVICES[]`
  (હાલમાં: `9router`, `cliproxy`).
- **લાઇફસાઇકલ માલિક:** `src/lib/services/ServiceSupervisor.ts` — `start()` ચાઇલ્ડ પ્રોસેસ
  સ્પોન કરે છે, `waitForHealthy()` પર ગેટ કરે છે, stdout/stderrને રિંગ બફરમાં
  કૅપ્ચર કરે છે; `stop()` SIGTERM→SIGKILL કરે છે; આ બધું લૉક હેઠળ ક્રમબદ્ધ થાય છે.
- **સ્ટેટ યુનિયન** (`src/lib/services/types.ts`):
  `not_installed | stopped | starting | running | stopping | error`, ઉપરાંત એક
  સ્વતંત્ર `HealthState = healthy | unhealthy | unknown`.
- **અલગ પ્રોસેસ શા માટે (ઇન-પ્રોક SDK કેમ નહીં)?** પ્રોસેસ આઇસોલેશનના કારણે
  દરેક સાઇડકાર માટે install/start/stop/health/logsને સ્વતંત્ર રીતે નિયંત્રિત કરી શકાય
  છે અને લૂપબૅક સ્પોન-ગાર્ડ લાગુ કરી શકાય છે. ઇન-પ્રોક ઍડેપ્ટરનું મોડેલિંગ ભવિષ્યનું
  કાર્ય છે — તેને `native-hot-path` ક્ષમતા ફ્લૅગમાં વ્યક્ત કરવામાં આવશે.

### લાઇફસાઇકલ રૂટ કોન્ટ્રાક્ટ (`/api/services/<tool>/…`)

સ્ટેટસ કોડ્સ **ડિઝાઇન પ્રમાણે state/verb/path-વિશિષ્ટ છે** — આ કોન્ટ્રાક્ટ છે,
અસંગતતા નહીં:

| કૉલ                          | શરત                            | સ્ટેટસ                                 |
| ---------------------------- | ------------------------------ | ------------------------------------ |
| `POST .../start`             | સેવા `not_installed`            | **409** (પૂર્વશરત)                     |
| `POST .../stop`              | પહેલેથી જ બંધ                     | **200** (ઇડેમ્પોટન્ટ નો-ઓપ)             |
| `GET .../status`             | બરાબર                          | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | સ્પોન નિષ્ફળતા                   | **503** (કામચલાઉ)                    |
| `GET .../status`, `.../stop` | ન પકડાયેલી ભૂલ                   | **500**                              |
| `GET /api/services/<x>/logs` | અજાણ્યું ટૂલ `<x>`                 | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | `X-Reveal-Confirm: yes` ગેરહાજર | **403** (માત્ર 9router)               |
| **કોઈપણ** `/api/services/*`  | કૉલર loopback/private-LAN નથી  | **403 LOCAL_ONLY**                   |

બધા એરર બોડી `createErrorResponse()` દ્વારા આ સ્વરૂપમાં બને છે →
`{ error: { message, type }, requestId }`, જ્યાં `type` સ્ટેટસ પરથી મેળવવામાં આવે છે
(`500→server_error`, `404→not_found`, `409→conflict`, અન્યથા `invalid_request`) અને
તે મશીન દ્વારા કાર્યવાહી કરી શકાય તેવો ભેદક છે. સંદેશાઓ અગાઉથી સૅનિટાઇઝ કરવામાં
આવે છે (`sanitizeErrorMessage()`, કડક નિયમ #12).

**લૂપબૅક ગાર્ડ** એ `403`નું સૌથી સામાન્ય કારણ છે: `/api/services/`નો સમાવેશ
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`)માં થાય છે અને
`src/server/authz/policies/management.ts` કોઈપણ નોન-લૂપબૅક / નોન-પ્રાઇવેટ-LAN
કૉલરને **ઑથ પહેલાં** નકારે છે, કારણ કે આ રૂટ્સ ચાઇલ્ડ પ્રોસેસોને સ્પોન કરે છે
(કડક નિયમો 15 અને 17). પબ્લિક ટનલ મારફતે તેમના સુધી પહોંચવા પર ડિઝાઇન પ્રમાણે
`403` મળે છે.

## Axis B — રિલે રૂટીંગ બેકએન્ડ (ડિસ્પેચ સાઇડ)

રિલે પ્રોક્સી પાથ `/api/v1/relay/chat/completions` ડિસ્પેચ બેકએન્ડ પસંદ કરે છે. `/v1/chat/completions` અને `/v1/messages` `src/shared/services/bifrost/bifrostRouting.ts` દ્વારા સમાન સેટિંગ વાંચે છે અને મૂળ પાઇપલાઇન પર કેટલીક વિનંતીઓ રાખે છે: [Bifrost endpoints](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes) જુઓ.

- **પસંદગી** (`resolveRelayRoutingBackend`): સિંગલ ગ્લોબલ એન્વ ટૉગલ — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. જો સેટ ન કરેલ હોય, `auto` જ્યારે Bifrost ગોઠવેલ હોય + સક્ષમ હોય, અન્યથા `ts`.
- **વર્તન:**
  - `bifrost` (બળજબરીથી): બાયફ્રોસ્ટ નિષ્ફળતા → હાર્ડ `502`, કોઈ ફોલબેક નથી.
  - `auto`: Bifrost અજમાવી જુઓ, failure/cooldown પર ચુપચાપ મૂળ સ્થાને જાઓ.
  - `ts` / પોસ્ટ-ફોલબેક: મૂળ `open-sse` translator/executor પાઇપલાઇન.
- **કૂલડાઉન:** `bifrostCooldown.ts` માં per-`baseUrl` નિષ્ફળતા કૂલડાઉન.

પસંદગી છે** આજે રિલે સ્તરે બધું-અથવા-કંઈ નથી** — `release/v3.8.43` પર પ્રતિ-પ્રદાતા અથવા પ્રતિ-વિનંતી એન્જિન સ્વેપ નથી. પ્રતિ-વિનંતી ગેટ સાઇડકાર-મેનિફેસ્ટ વર્ક ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) મેનિફેસ્ટ + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) દ્વારા ઉમેરવામાં આવી રહ્યો છે, જે `auto` રૂટ માત્ર મેનિફેસ્ટ-પાત્ર પ્રદાતાઓને Bifrost દ્વારા કરી શકે છે.

## ડૅશબોર્ડ એકીકરણ

સેવાઓનું ડૅશબોર્ડ
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`
મારફતે દર 5s એ `GET /api/services/<tool>/status` પોલ કરે છે, જે
`{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }` પરત કરે છે. કોઈ સહિયારું availability-context provider નથી —
દરેક component દરેક tool માટે hookને કૉલ કરે છે. `!res.ok` થવા પર hook હાલમાં માત્ર
`HTTP <status>` દર્શાવે છે; `error.type` fieldને માનવી સમજી શકે તેવી સમજૂતી સાથે મેપ કરવું
એ ટ્રૅક કરાયેલો UX સુધારો છે, contractમાં ફેરફાર નથી.

## પરિણામો

- નવા engines `ROUTER_BACKENDS`માં એક વાર register થાય છે; consumersને નવી per-id branches
  વિના capability queries મારફતે તે ઉપલબ્ધ થાય છે.
- "આ service છે કે routing backend?" તેનો જવાબ કોઈ id કઈ listમાં દેખાય છે તેના આધારે નહીં,
  પરંતુ `lifecycle` field દ્વારા મળે છે.
- Bifrost supervision (#5817) અને native hot-path migration (#5670), દરેક sidecarને
  વિશિષ્ટ રીતે હેન્ડલ કરવાને બદલે, આ સહિયારા contract પર આધારિત છે.
