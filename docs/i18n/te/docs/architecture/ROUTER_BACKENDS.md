# Router Backends & Embedded Services — architecture contract (ADR) (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **స్థితి:** ఆమోదించబడింది ·** సందర్భం:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** ఒప్పందం:** `domain/routing/routerBackends.ts` ( [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) తో టైప్ చేసిన రిజిస్ట్రీ — కోడ్ ల్యాండ్స్)

ఈ ADR `ts` (స్థానిక), `bifrost`, `cliproxy`, `9router`, మరియు VibeProxy-అనుకూల ఇంజిన్లు ఒకదానికొకటి ఎలా సంబంధం కలిగి ఉన్నాయో తెలియజేస్తుంది, కాబట్టి కంట్రిబ్యూటర్లు నిర్మాణపరంగా విభిన్నమైన రెండు విషయాలను సమ్మిళితం చేయడం ఆపివేస్తారు. ఇది రౌటర్-బ్యాకెండ్-రిజిస్ట్రీ వర్క్ ద్వారా పరిచయం చేయబడిన టైప్ చేసిన రిజిస్ట్రీని ఆ మోడల్కు సత్యం యొక్క ఏకైక మూలంగా డాక్యుమెంట్ చేస్తుంది.

## ప్రధాన వ్యత్యాసం — రెండు పరస్పర స్వతంత్ర అక్షాలు

ఒక ఇంజిన్ పాత్రను **రెండు స్వతంత్ర అక్షాలు** వివరిస్తాయి; ఇవి రిజిస్ట్రీలోని
`RouterBackendDefinition`లో కలిపి ఎన్కోడ్ చేయబడ్డాయి:

1. **లైఫ్సైకిల్** (`RouterBackendLifecycle`) — _ఇంజిన్ ఎలా నడుస్తుంది_:
   - `in-process` — OmniRoute Node ప్రాసెస్ లోపల నడుస్తుంది (నేటివ్ TS పైప్లైన్).
   - `supervised` — OmniRoute, `ServiceSupervisor` ద్వారా ఇన్స్టాల్/ప్రారంభం/నిలిపివేత/హెల్త్-చెక్ చేసే
     స్థానిక చైల్డ్ ప్రాసెస్; ఆపై దానిని ప్రొవైడర్ కనెక్షన్గా ఉపయోగిస్తుంది.
   - `external` — OmniRoute అభ్యర్థనలను పంపే HTTP ఎండ్పాయింట్, కానీ దాన్ని **నిర్వహించదు**
     (env బేస్ URL ద్వారా కాన్ఫిగర్ చేయబడుతుంది).
   - `disabled` — నమోదు చేయబడింది, కానీ ఎంచుకోలేరు.
2. **ఎంపిక అక్షం** (రిలే రౌటింగ్ బ్యాకెండ్) — _రిలే దానికి అభ్యర్థనలను పంపుతుందా లేదా_:
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`లో
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"`.

నివారించాల్సిన పొరపాటు: "ఎంబెడెడ్ సర్వీస్" మరియు "రౌటింగ్ బ్యాకెండ్"లను ఒకే
జాబితాగా పరిగణించడం. అవి ఒకటి కావు. `supervised` ఇంజిన్ (9router/cliproxy) అనేది **నేటివ్ పైప్లైన్ ఉపయోగించే
ప్రొవైడర్ కనెక్షన్**, ప్రత్యామ్నాయ రిలే డిస్పాచ్ బ్యాకెండ్ కాదు. `bifrost` దీనికి వ్యతిరేకం — ఇది (చారిత్రకంగా)
`external`-మాత్రమే అయిన రిలే డిస్పాచ్ బ్యాకెండ్.

## రిజిస్ట్రీ — సత్యం యొక్క ఏకైక మూలం

`domain/routing/routerBackends.ts` ఒప్పందం ( [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) తో కూడిన కోడ్) ప్రతి ఇంజిన్ను దాని జీవితచక్రం, సామర్థ్యాలు, సేవా గుర్తింపు, డిఫాల్ట్ పోర్ట్, ఆరోగ్య కాన్ఫిగరేషన్ మరియు టెలిమెట్రీ మద్దతుతో ఒకసారి ప్రకటిస్తుంది. వినియోగదారులు ప్రతి సైడ్కార్కు ప్రత్యేక కేసింగ్కు బదులుగా `getRouterBackend(id)`, `listRouterBackends()`, మరియు `listRouterBackendsByCapability(cap)` ద్వారా ఇంజిన్లను చూస్తారు.

| బ్యాకెండ్       | జీవితచక్రం      | సేవ (అక్షం A) | రిలే బ్యాకెండ్ (అక్షం B)  | ఆరోగ్యం         | డిఫాల్ట్ పోర్ట్ |
| ----------- | ------------ | ----------- | ------------------ | ------------- | -------- |
| `ts`        | `in-process` | —           | `ts` (స్థానిక)        | —             | —        |
| `bifrost`   | `external`¹  | —¹          | `bifrost` / `auto` | `/health`     | —        |
| `cliproxy`  | `supervised` | `cliproxy`  | — (ప్రొవైడర్)          | `/v1/models`  | 8317     |
| `9router`   | `supervised` | `9router`   | — (ప్రొవైడర్)          | `/api/health` | 20130    |
| `vibeproxy` | `external`   | —           | — (ప్రొవైడర్ అడాప్టర్)    | `/v1/models`  | —        |

¹ `supervised` ఎంబెడెడ్ సేవకు ( `/api/services/bifrost/` నుండిinstallable/startable ) Bifrost యొక్క ప్రమోషన్ [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) లో ట్రాక్ చేయబడుతుంది; ఇది విలీనం అయ్యే వరకు, Bifrost `external` -only ( `BIFROST_BASE_URL` ద్వారా మాత్రమే చేరుకోవచ్చు).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) పర్-ఐడి బ్రాంచ్లను హార్డ్-కోడింగ్ చేయడం కంటే ఇంజిన్ వాస్తవానికి ఏమి చేయగలదో కాలర్లను ఫిల్టర్ చేయనివ్వండి.

## అక్షం A — ఎంబెడెడ్ సేవలు (పర్యవేక్షిత ప్రాసెస్ వైపు)

- **పర్యవేక్షిత ప్రాసెస్ల రిజిస్ట్రీ:** `src/lib/services/bootstrap.ts` `SERVICES[]`
  (ప్రస్తుతం: `9router`, `cliproxy`).
- **లైఫ్సైకిల్ యజమాని:** `src/lib/services/ServiceSupervisor.ts` — `start()` చైల్డ్
  ప్రాసెస్ను స్పాన్ చేస్తుంది, `waitForHealthy()` పూర్తయ్యే వరకు గేట్ చేస్తుంది, stdout/stderrను రింగ్ బఫర్లోకి మళ్లిస్తుంది;
  `stop()` SIGTERM→SIGKILL; అన్నీ ఒక లాక్ కింద క్రమబద్ధీకరించబడతాయి.
- **స్టేట్ యూనియన్** (`src/lib/services/types.ts`):
  `not_installed | stopped | starting | running | stopping | error`, దీనితో పాటు స్వతంత్రంగా
  `HealthState = healthy | unhealthy | unknown`.
- **ప్రత్యేక ప్రాసెస్ ఎందుకు (ఇన్-ప్రాసెస్ SDK కాకుండా)?** ప్రాసెస్ ఐసోలేషన్ వల్లనే
  ప్రతి సైడ్కార్కు install/start/stop/health/logsను స్వతంత్రంగా నియంత్రించవచ్చు మరియు
  లూప్బ్యాక్ స్పాన్-గార్డ్ను వర్తింపజేయవచ్చు. ఇన్-ప్రాసెస్ అడాప్టర్ను మోడల్ చేయడం భవిష్యత్ పని —
  దాన్ని వ్యక్తీకరించాల్సిన ప్రదేశం `native-hot-path` సామర్థ్య ఫ్లాగ్.

### లైఫ్సైకిల్ రూట్ ఒప్పందం (`/api/services/<tool>/…`)

స్టేటస్ కోడ్లు **ఉద్దేశపూర్వకంగా state/verb/pathకు నిర్దిష్టమైనవి** — ఇది ఒప్పందమే, అసంగతత
కాదు:

| కాల్                           | షరతు                         | స్టేటస్                                 |
| ---------------------------- | ---------------------------- | ------------------------------------ |
| `POST .../start`             | సేవ `not_installed`           | **409** (ముందస్తు షరతు)               |
| `POST .../stop`              | ఇప్పటికే ఆపివేయబడింది               | **200** (ఐడెంపొటెంట్ నో-ఆప్)               |
| `GET .../status`             | సరే                           | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | స్పాన్ వైఫల్యం                    | **503** (తాత్కాలికం)                     |
| `GET .../status`, `.../stop` | పట్టుకోని లోపం                   | **500**                              |
| `GET /api/services/<x>/logs` | తెలియని టూల్ `<x>`               | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | `X-Reveal-Confirm: yes` లేదు  | **403** (`9router`కు మాత్రమే)           |
| **ఏదైనా** `/api/services/*`    | కాలర్ loopback/private-LAN కాదు | **403 LOCAL_ONLY**                   |

అన్ని ఎరర్ బాడీలు `createErrorResponse()` ద్వారా →
`{ error: { message, type }, requestId }` ఆకృతిలో ఉంటాయి, ఇక్కడ `type` స్టేటస్ నుండి
ఉత్పన్నమవుతుంది (`500→server_error`, `404→not_found`, `409→conflict`, లేకపోతే `invalid_request`) మరియు
ఇది మెషీన్ ద్వారా చర్య తీసుకోగల డిస్క్రిమినేటర్. సందేశాలు ముందుగానే శానిటైజ్ చేయబడతాయి
(`sanitizeErrorMessage()`, కఠిన నియమం #12).

**లూప్బ్యాక్ గార్డ్** అనేది `403`కు అత్యంత సాధారణ మూలం: `/api/services/` అనేది
`LOCAL_ONLY_API_PREFIXES`లో ఉంది (`src/server/authz/routeGuard.ts`) మరియు
`src/server/authz/policies/management.ts` ఏదైనా non-loopback / non-private-LAN
కాలర్ను **ఆథ్కు ముందే** తిరస్కరిస్తుంది, ఎందుకంటే ఈ రూట్లు చైల్డ్ ప్రాసెస్లను స్పాన్ చేస్తాయి (కఠిన నియమాలు 15
మరియు 17). పబ్లిక్ టన్నెల్ ద్వారా వీటిని చేరుకోవడం ఉద్దేశపూర్వకంగానే `403` అవుతుంది.

## యాక్సిస్ B — రిలే రూటింగ్ బ్యాకెండ్ (డిస్పాచ్ సైడ్)

రిలే ప్రాక్సీ పాత్ `/api/v1/relay/chat/completions` డిస్పాచ్ బ్యాకెండ్ను ఎంచుకుంటుంది. `/v1/chat/completions` మరియు `/v1/messages` ఒకే సెట్టింగ్ను `src/shared/services/bifrost/bifrostRouting.ts` ద్వారా చదివి కొన్ని అభ్యర్థనలను స్థానిక పైప్లైన్లో ఉంచుతాయి: [Bifrost ముగింపు పాయింట్లను](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes) చూడండి.

- **ఎంపిక** (`resolveRelayRoutingBackend`): ఒకే గ్లోబల్ env టోగుల్ — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. సెట్ చేయకుంటే, Bifrost కాన్ఫిగర్ చేయబడినప్పుడు+ `auto` ప్రారంభించబడితే, లేకపోతే `ts`.
- **ప్రవర్తన:**
  - `bifrost` (బలవంతంగా): Bifrost వైఫల్యం → హార్డ్ `502`, ఫాల్బ్యాక్ లేదు.
  - `auto`: Bifrostని ప్రయత్నించండి, failure/cooldown లో నిశ్శబ్దంగా స్థానికంగా వస్తుంది.
  - `ts` / పోస్ట్-ఫాల్బ్యాక్: స్థానిక `open-sse` translator/executor పైప్లైన్.
- **కూల్డౌన్:** `bifrostCooldown.ts` లో per-`baseUrl` వైఫల్యం కూల్డౌన్.

ఎంపిక ఉంది** ఈ రోజు రిలే స్థాయిలో అన్నీ లేదా ఏమీ లేవు** — `release/v3.8.43` లో ప్రతి ప్రొవైడర్ లేదా ప్రతి అభ్యర్థన ఇంజిన్ స్వాప్ లేదు. ప్రతి అభ్యర్థన గేట్ సైడ్కార్-మానిఫెస్ట్ వర్క్ ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) మానిఫెస్ట్ + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) ద్వారా జోడించబడుతోంది, ఇది Bifrost ద్వారా మానిఫెస్ట్-అర్హత ఉన్న ప్రొవైడర్లను మాత్రమే `auto` మార్గాన్ని అనుమతిస్తుంది.

## డ్యాష్బోర్డ్ అనుసంధానం

సేవల డ్యాష్బోర్డ్ ప్రతి 5sకు
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` ద్వారా
`GET /api/services/<tool>/status`ను పోల్ చేస్తుంది, ఇది `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`ను తిరిగి అందిస్తుంది. భాగస్వామ్య availability-context ప్రొవైడర్ ఏదీ లేదు —
ప్రతి కాంపోనెంట్ ఒక్కో టూల్ కోసం ఈ హుక్ను కాల్ చేస్తుంది. `!res.ok` అయినప్పుడు, ప్రస్తుతం ఈ హుక్ కేవలం
`HTTP <status>`ను చూపిస్తుంది; `error.type` ఫీల్డ్ను మనుషులకు అర్థమయ్యే వివరణకు మ్యాప్ చేయడం
ట్రాక్ చేయబడుతున్న UX మెరుగుదల మాత్రమే, కాంట్రాక్ట్ మార్పు కాదు.

## పర్యవసానాలు

- కొత్త ఇంజిన్లు `ROUTER_BACKENDS`లో ఒక్కసారి నమోదు అవుతాయి; కొత్త per-id బ్రాంచ్లు లేకుండానే వినియోగదారులు capability
  క్వెరీల ద్వారా వాటిని పొందుతారు.
- "ఇది సేవా లేదా రౌటింగ్ బ్యాకెండా?" అనే ప్రశ్నకు సమాధానం, ఏ జాబితాలో ఒక id కనిపిస్తుందనే దాని ద్వారా కాకుండా,
  `lifecycle` ఫీల్డ్ ద్వారా నిర్ణయించబడుతుంది.
- Bifrost పర్యవేక్షణ (#5817) మరియు స్థానిక hot-path మైగ్రేషన్ (#5670), ప్రతి sidecarను ప్రత్యేక సందర్భంగా పరిగణించే బదులు
  ఈ భాగస్వామ్య కాంట్రాక్ట్పై ఆధారపడి నిర్మించబడతాయి.
