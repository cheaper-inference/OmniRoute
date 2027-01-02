# Resilience Guide (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

Tá trí mheicníocht athléimneachta ar leith ach gaolmhar OmniRoute. Tá raon feidhme agus cuspóir difriúil ag gach ceann acu. Coinnigh ar leithligh iad agus iompar ródaithe á dífhabhtú.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Foinse: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Tosaíocht Env-vs-deais le haghaidh athléimneacht scoránaigh.** Scoránaigh an rogha an diúltaithe i athléimneacht síol ón timpeallacht — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — sholáthar ach an _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Lean boolean in `resilienceSettings` (Deais →** Socruithe → Athléimneacht** Bhuaigh / `PATCH /api/resilience`, stóráilte i `key_value`) thar an luach env: coimeádann normalú (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) an boolean stóráilte aon uair a bhíonn ceann ann. Ag socrú env var den sórt sin go `true` ar imscaradh inar sábháladh an painéal cheana `false` mar sin ní athraítear rud ar bith — smeach an scoránaigh isteach** Socruithe → Athléimneacht** (nó soiléir an réimse stóráilte) ina ionad sin.

## 1. Soláthraí Circuit Breaker

**Scóip:** soláthraí iomlán (m.sh., `glm`, `openai`, `anthropic`).

**Cuspóir:** stop a chur le trácht a sheoladh chuig soláthraí atá ag teip arís agus arís eile ar an leibhéal upstream/service.

**Cur i bhfeidhm:**

- Bunrang: `src/shared/utils/circuitBreaker.ts`
- Sreangú: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stádas API: `GET /api/monitoring/health`
- Athshocraigh API: `POST /api/resilience/reset`
- Fillteáin: `open-sse/services/accountFallback.ts`
- tábla DB : `domain_circuit_breakers`

**Stáit:**

- `CLOSED` — gnáththrácht ceadaithe
- Tá trácht `DEGRADED` — fós ceadaithe, ach tá teipeanna soláthraithe ardaithe á rianú; filleann ar `CLOSED` ar dhóthain ratha, ar thástáil nasc bailí, nó tar éis an shealbhú `OPEN` is faide don chineál teip dheireanach (a luach `cooldownByKind`, eile `resetTimeout`, × `maxBackoffMultiplier`, fuarú amháin ar a laghad) gan teip nua
- soláthraí `OPEN` — bac go sealadach; scipeann ródú teaglama é
- tá teorainn ama athshocraithe `HALF_OPEN` — caite; iarratas taiscéalaíochta ceadaithe

**Réamhshocruithe inchumraithe (`open-sse/config/constants.ts`, nochta i Socruithe Deais → Resilience → ):**

| Aicme       | Díghrádaithe ag | Osclaítear ag | Athshocraigh teorainn ama |
| ----------- | --------------- | ------------- | ------------------------- |
| OAuth       | 5 teip          | 8 teip        | 60s                       |
| API-eochair | 7 teip          | 12 teip       | 30s                       |

rialaíonn `degradationThreshold` nuair a théann soláthraí isteach `DEGRADED`; rialaíonn `failureThreshold` nuair a osclaíonn sé agus nuair a dhéantar scipeáil air. Tá `PROVIDER_PROFILES.local` (2 theip / 15s) sainmhínithe i `open-sse/config/constants.ts` ach** gan sreang fós** : ní thagann `getProviderCategory()` ar ais ach `oauth` nó `apikey`, mar sin úsáideann soláthraithe áitiúla an phróifíl OAuth nó API-key.

**Cóid turais:** stádas soláthraí amháin `[408, 500, 502, 503, 504]`. Déan turas NOT le haghaidh earráidí ar leibhéal cuntais (baineann an chuid is mó 401/403/429 — leo siúd le fuarú nó frithdhúnadh).

**Aisghabháil leisciúil:** nuair a théann `OPEN` in éag, `getStatus()`, `canExecute()`, `getRetryAfterMs()` refresh state to `HALF_OPEN`. Léann an rud céanna (agus an chéad teip eile) meath `DEGRADED` sean ar ais go `CLOSED`. Níl aon lasc ama cúlra ag teastáil.

---

### Fuarú Soláthraí Opt-isteach Domhanda (geata na fuinneoige)

ceathrú,** rogha an diúltaithe** ciseal (`PROVIDER_COOLDOWN_ENABLED`, réamhshocraithe** as** ) go gcoimeádann sé cuimhne tras-iarratais ar sholáthraithe a dteipeann orthu i `open-sse/services/providerCooldownTracker.ts`, i gcomhairle leis trí réiteach spriocanna teaglama ionas go stopann iarratais teaglama i ndiaidh a chéile ag siúl arís ar sholáthraí ar theip air. Onóir iontrálacha ar leibhéal an tsoláthraí geata na fuinneoige `PROVIDER_PROFILES` :

| Próifíl     | turais tar éis (`providerFailureThreshold`) | istigh (`providerFailureWindowMs`) | fuaraíonn do (`providerCooldownMs`) |
| ----------- | ------------------------------------------: | ---------------------------------: | ----------------------------------: |
| OAuth       |                                        `10` |                            `15min` |                              `5min` |
| eochair API |                                        `15` |                            `30min` |                             `10min` |

Faoi bhun na tairsí tá an soláthraí** nach bhfuil** mheas fuarú; glanann rath an fhuinneog. Coinníonn iontrálacha leibhéal ceangail (`provider:connectionId`) an t-iarmhír `minRetryCooldownMs → maxRetryCooldownMs` easpónantúil ina ionad sin. Sáraítear: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Garda aischéimnithí: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Cooldown Ceangal

**Scóip:** soláthraí amháin connection/account/key.

**Cuspóir:** scipeáil eochair olc amháin agus naisc eile don soláthraí céanna fós ag freastal.

**Cur i bhfeidhm:**

- Níl an marc ar fáil: `src/sse/services/auth.ts::markAccountUnavailable()`
- Roghnú: `getProviderCredentials*` sa chomhad céanna
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Socruithe: `src/lib/resilience/settings.ts`

**Réimsí in aghaidh an naisc:**

- stampa ama `rateLimitedUntil` — go dtí go rachaidh an fuarú in éag
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — cuntar backoff easpónantúil

**Coigeartuithe réamhshocraithe:**

- OAuth : 5s
- Bonn API-eochair: 3s
- API-eochair 429: is fearr le téacs athshocraithe in aghaidh an tsrutha `Retry-After` /reset headers/parseable
- Cúltaca: `baseCooldownMs * 2 ** failureIndex`

**Moill atriail in aghaidh an tsoláthraí.** Tá a** Bain triail eile as moill** roghnaigh (Auto, 15s suas go dtí 1h). Sábhálann sé `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, trí `PATCH /api/resilience`). Nuair nach mbíonn leid athiarrachta in aghaidh an tsrutha in aghaidh earráide teorann ráta, cuirtear an luach sin in ionad an chúltaca scálaithe don soláthraí agus athshocraíonn sé `backoffLevel` go 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Tosaíocht d'earráid ráta-teoranta, is airde ar dtús: leid retry in aghaidh an tsrutha, ansin in aghaidh an naisc `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, ansin an mhoill in aghaidh an tsoláthraí athiarracht, ansin env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, ansin an cúlchiste scálaithe. Auto bhaint as an réimse. Ní théann sé i bhfeidhm ach ar an gcúis teorainn-ráta, ní stáit chríochfoirt.

**Uasteorainn inmheánach `Retry-After` in aghaidh an tsoláthraí.** Cuireann `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` roghnach (slánuimhir, 1–2592000, `PATCH /api/resilience`, folamh de réir réamhshocraithe) teorainn le fanacht inmheánach NEW a thagann ón gceanntásc `Retry-After` in aghaidh an tsrutha: an fuarú connection/model i `checkFallbackError()`, an fanacht inmheánach á léamh ag na cosáin earráide sruthú agus neamhshruthaithe (`internalRetryAfterMs`), an sos eochair-shláinte agus an fuarú uainíochta Codex. Réitíonn sé isteach sa phróifíl éifeachtach mar `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Rialacha:

- Ní chuirtear teorainn le feithimh a chruthaítear tar éis an socrú a shábháil; téann fuarúnna atá stóráilte cheana féin in éag ag a mbun-am.
- Leis an uasteorainn a leagtar, léitear `Retry-After` go docht: soicind iomlán dearfach nó dáta HTTP sa todhchaí. Cuirtear `60junk`, `-1`, `0`, `1.5` agus dátaí éagtha i leataobh, agus tá feidhm ag `X-RateLimit-Reset` bailí ansin lena ré bunaidh (ní chuirtear teorainn leis).
- Coinníonn fuarú rialacha soiléire, na cosáin chuóta laethúla (TPD), seachtainiúla agus seisiúin, leideanna coirp/`RetryInfo` agus an t-athráiteas geata sintéiseach a gcuid spriocdhátaí féin.
- Níl teorainn leis an `Retry-After` a sheoltar ar ais chuig cliaint ag an socrú seo, le luach nó gan luach, in earráidí sruthaithe agus neamhshruthaithe araon: fanann sé mar a sheoltar é in aghaidh an tsrutha, faoi réir `CLIENT_RETRY_AFTER_MAX_SECONDS` amháin .
- Coinníonn soláthraí gan luach an t-iompar roimhe seo go díreach. Níl aon bhratach gné.

**Garda tréada frith-thundering:** cosc ar theipeanna comhthráthacha ó ró-shíneadh fuarú nó méadú faoi dhó `backoffLevel`.

**Ní dhreapann 429s teorainn airgeadra an dréimire cúlaithe.** Ciallaíonn `429` a dtuairiscíonn a chorp teorainn chomhairgeadra ("iomarca iarrataí comhthráthacha", "teorainn airgeadra", "teorainn iarratais chomhuaineach", GLM `并发数过高`) go bhfuil an cuntas sláintiúil ach gnóthach. tuairisceáin `checkFallbackError()` fáth `concurrency_limited`: teip ar aghaidh go dtí an chéad nasc eile anois, fuaraigh an ceann seo le haghaidh `CONCURRENCY_LIMIT_COOLDOWN_MS` seasta (1s) nó an leid retry in aghaidh an tsrutha, coinnigh `backoffLevel` gan athrú, agus socraigh `skipProviderBreaker`. Buann comhlacht cuóta sainráite fós, agus mar sin fanann comhlacht a mheaitseálann patrún cuóta ina fhíorasc cuóta. Brath: `looksLikeConcurrencyLimit()` i `src/shared/utils/classify429.ts`; fíorasc: `open-sse/services/accountFallback/concurrencyLimit429.ts`. Níl aon athrú ar `classify429()` ( `FailureKind` an bhriseora ) agus fós léann `rate_limit` do na coirp seo.

**Ní fhuaraíonn stallaí ábhar sruth an cuntas.** Nuair a ghéilleann faireoir an t-ábhar-stábla (`open-sse/utils/streamHandler.ts`) ar shruth nár sheol aon aschur múnla in am, taifeadann `markAccountUnavailable()` an earráid ar an gceangal ach ní shocraíonn sé fuarú: baineann an stalla leis an iarratas sin, is minic a bhíonn seal fada réasúnaíochta gan aon aschur fós. Is féidir le hoibreoirí tarraingt ar ais isteach le `resilienceSettings.streamStallCooldown.enabled` (réamhshocraithe `false`).

**Comhartha latency rogha an diúltaithe le haghaidh roghnú cuntais `p2c`.** Taifeadann gach iarracht seolta a ham go dtí an chéad bheart agus an toradh in aghaidh an naisc (agus in aghaidh an mhúnla nasc + ) i bhfuinneog rollta i gcuimhne: an 20 sampla deiridh laistigh de 15 nóiméad (`open-sse/services/connectionLatencyTracker.ts`, taifeadta ó `safeLogEvents()` in `src/sse/handlers/chatHelpers.ts`). Nuair a bhíonn `resilienceSettings.p2cLatency.weight` os cionn `0` (raon 0-20, `0` = as réamhshocraithe), cuireann `compareP2CConnections()` in `src/sse/services/auth.ts` suas le pointí `weight` do gach iarrthóir den phéire. Tagann leath de sin ó fhola mar chóimheas leis an iarrthóir níos tapúla (tógann dhá uair chomh mall an leath iomlán) agus leath ón ráta rollta earráide. Ní bheidh feidhm ag an téarma ach amháin nuair a bhíonn 3 shampla ar a laghad ag an mbeirt iarrthóir, agus mar sin ní ghearrtar pionós ar chuntais nua, agus fanann a uasteorainn faoi bhun na bpionós cuóta-sceite agus ídithe cuóta. Ciallaíonn an riail sin go gcoinníonn cuntas mall naisc bhuaite i gcoinne ceann nár baineadh triail as, agus mar sin ní fhaigheann an té nár baineadh triail as a chéad samplaí riamh. roghnaíonn `p2cLatency.oneSidedFloorMs` (raon 0-600000, réamhshocraithe `0` = off) comparáid aon-thaobh: nuair nach bhfuil ach 3 shampla ag iarrthóir amháin, glacann sé an pionós latency má tá a TTFB meán os cionn an urláir, arna thomhas in aghaidh an urláir (dhá uair a thógann an t-urlár an leath iomlán), móide leath a ráta earráide. Ní ghearrtar pionós ar an iarrthóir nár bhain triail as. Ní chuireann sé aon chiorcad dá chuid féin leis: tá cuntais theip fós á láimhseáil ag na sraitheanna fuarú, frithdhúnadh agus briste. Socraigh é le `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, nó `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` chun an t-urlár aon-thaobh a chur leis.

**Atosaíonn frámaí réasúnaíochta an buiséad ábhar-stábla.** Is féidir le samhail réasúnaíochta smaoineamh ar feadh nóiméid roimh a chéad chomhartha infheicthe: sruthaíonn Claude frámaí `thinking_delta` a bhféadfadh a dtéacs smaointeoireachta a bheith folamh, agus sruthaíonn an Responses API mír réasúnaíochta amháin i ndiaidh a chéile. Aithníonn `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) na frámaí seo, agus atosaíonn an faireoir a bhuiséad ar gach ceann acu in ionad an seal a chur ar ceal. Ní aschur eiseamláireach iad go fóill, mar sin tuairiscítear go bhfuil seal a chríochnaíonn le réasúnaíocht amháin folamh, agus cas a stopann réasúnaíocht agus nach gcuireann ach buillí croí a thurais fós ar an faire.

Coinníonn frámaí dénártha Kiro `reasoningContentEvent` le síniú neamhfholamh an ghníomhaíocht réasúnaíochta seo tríd an seiceadóir mar dheilt `reasoning_content` folamh. Níl an síniú curtha ar aghaidh. Ní atosóidh meiteashonraí, frámaí neamhiomlána agus sínithe folmha an buiséad ábhair; tá an teorainn ama neamhspleách don sruth gníomhach agus cealú an chliaint i bhfeidhm fós (`open-sse/executors/kiro/reasoning.ts`).

**stáit críochfoirt (NOT cooldowns):**

- `banned` — socraithe ag brath cosc-eochairfhocal/cuntas-cosc (féach [BAN_DETECTION](../security/BAN_DETECTION.md) ). Diúltuithe in aghaidh an tsrutha in aghaidh an iarratais (`request_rejected`, m.sh. Anthropic OAuth 403 "Ní cheadaítear an t-iarratas") riamh é a shocrú: déantar iad a chomhaireamh de réir nasc agus múnla agus tógtar an tsamhail sin as rothlú le fuarú méadaithe a bhfuil teorainn leis ag `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), nó fuaraigh an nasc nuair nach bhfuil aon mhúnla ar eolas — `open-sse/services/requestRejectedStreak.ts`
- `expired` (aistrithe go dtí an teirminéal tar éis teorannaithe atriallta — `EXPIRED_RETRY_MAX = 3` le cúl-aschur easpónantúil — ionas gur féidir le hearráidí neamhbhuan OAuth iad féin a leigheas sula ndéantar an cuntas a dhíghníomhachtú go buan)
- `credits_exhausted`

Fanann siad seo go dtí go n-athraíonn na dintiúir nó go n-athshocraíonn oibreoir iad. Ná scríobh stáit teirminéil le staid neamhbhuan fuarúcháin.

**Aisghabháil leisciúil:** nuair a bhíonn `rateLimitedUntil` caite, éiríonn nasc incháilithe arís. Ar úsáid rathúil, glanann `clearAccountError()` gach réimse earráide.

### Rogha an diúltaithe fuaraithe in aghaidh an naisc (`disableCooling`, #2997)

Coinníonn `providerSpecificData.disableCooling === true` nasc in-rothlaithe trí gach teip neamhbhuan. Tá an earráid taifeadta fós (`lastError`, `errorCode`), ach:

- Ní sheasann fuarú leanúnach riamh: titeann `buildMergedConnectionUpdate()` i `src/lib/db/providers.ts` `rateLimitedUntil` amach anseo , `testStatus` neamhbhuan (`unavailable` / `rate_limited`) agus `backoffLevel` trí `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), cibé scríbhneoir a chruthaigh iad; Is `setConnectionRateLimitUntil()` aon-op;
- trí chumasú na brataí glanann an méid a bhí fós ann, agus scuabann `clearCoolingForOptedOutConnections()` sraitheanna dá leithéid ag am tosaithe;
- frithdhúnadh samhail (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), fuarú síos leanbh Codex (codex/spark), an scoradán ciorcad nasctha-scoped, an rianaitheoir fuarú in aghaidh an naisc teaglama, bloc semaphore an chuntais agus sosanna in aghaidh srutha an bhainisteora ráta-teorainn gach léamh `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s taisce).

Tógann stáit críochfoirt (`banned`, `expired`, `credits_exhausted`, `deactivated`) an nasc amach fós, agus mar sin déanann an "bloc úsáide breise" Claude garda a chaitheamh (`lastErrorSource: "extra_usage"`), arb é polasaí oibreora é seachas fuarú. Níl aon tionchar ar mheicníochtaí ar fud an tsoláthraí (scoradán ciorcaid an tsoláthraí, fuinneog fuarú an tsoláthraí).

### balla úsáide Claude OAuth : lána tosaíochta níos ísle + seisiún-teorainn athshocrú

**Scóip:** nasc amháin Claude síntiús (OAuth). Tá an dá ghné** rogha an diúltaithe do gach nasc** (Cuir an nasc → Claude alt → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData`, an dá réamhshocrú as) in eagar agus scáthánaigh `/low-priority` Claude Code agus `/limit-reset` (conradh sreinge a gabhadh ó Claude Code 2.1.263).

**Cur i bhfeidhm:**

- Aicmiú freagartha meaisín stáit + : `open-sse/services/claudeLowPriority.ts`
- Athshocraigh cliant status/claim : `open-sse/services/claudeLimitReset.ts`
- Hook seiceadóir (instealladh ceanntásc + atriail ar an gcuntas céanna): `open-sse/executors/base.ts::execute()`
- Marthanacht rogha an diúltaithe: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Truicear:** an balla úsáide 5-uair an chloig — a `429` a bhfuil `anthropic-ratelimit-unified-status: rejected` ar a gceanntásca agus, nuair a bhíonn an cuntas incháilithe, `anthropic-ratelimit-unified-slow-offer: treatment`. Ní chuirtear aon ní roimh an gcéad bhalla sin 429; téann pléasctha 429 gan ceanntásca aontaithe tríd an ngnáthchosán fuarú.

**Lána tosaíochta níos ísle** (`lowPriorityMode`):

- Ar an mballa 429 glacann an seiceadóir leis an tairiscint agus déanann sé iarracht ar ais láithreach** céanna** cuntas le `anthropic-usage-limit: slow`; fanann an lána gníomhach go dtí an `anthropic-ratelimit-unified-reset` fógartha (+ 60s grace) agus tá an ceanntásc ar gach iarratas san fhuinneog sin. Ní shroicheann an 429 idircheapadh `handleChatCore`, mar sin tá an nasc** nach bhfuil** a chur i cooldown agus nach bhfuil rothlú ar shiúl.
- `anthropic-ratelimit-unified-slow-status` ar fhreagraí níos déanaí: `active` / `not_needed` coinnigh an lána; `slot_busy` (429) nó `529` fan `anthropic-ratelimit-unified-slow-retry-after` an fhreastalaí (20s réamhshocraithe, clamp 5-600s, ± 30% Giodam) agus atriail, teorantach le `anthropic-ratelimit-unified-slow-max-wait` (réamhshocraithe 20 min, clamp 1 nóim–6 h) — anuas go gcríochnaíonn an lána agus bloc glacadh fionnuar 10 nóiméad. Cuirtear teorainn chomh maith leis an fanacht ar an méid atá fágtha d’am istigh in aghaidh an tsrutha ón iarratas féin (`resolveFetchStartTimeout`, 10 nóim de réir réamhshocraithe) lúide corrlach 5 s: gan an teorainn sin bheadh an réamhshocrú 20 nóiméad ag fanacht níos faide ná an t-iarratas agus chuirfí deireadh leis an gcodladh i lár an fheithimh, ag tabhairt dromchla ar `TimeoutError` in ionad an `max_wait` deireadh + galánta galánta.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, rolladh fhuinneog 5h-, nó `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (a chríochnaíonn sé mar `extra_usage` ar aon stádas, ós rud é go gclúdaíonn ró-íocaíocht íoctha an balla anois) deireadh an lána; sreabhann an freagra ansin chuig an ngnáthchosán fuarú. cuimhnítear ar `budget_exhausted` go dtí go ndéanfar an buiséad a athshocrú (≤ 8 lá).
- Ritheann an tseiceáil balla tar éis atriallta intéirrínigh 400-tiomáinte an seiceadóir féin (eagarthóireacht comhthéacs, teanntáin thinking/effort, param auto-foghlaim), agus mar sin déantar balla 429 nach bhfuil ach dromchlaí ar cheann de na trialacha sin a idircheapadh fós in ionad an cosán fuarú a bhaint amach.
- Is cuimhneachán an stáit in aghaidh an naisc (cosnaíonn atosú balla amháin breise 429 le glacadh arís).

**Athshocrú teorainn an tseisiúin** (`autoLimitReset`, triailte roimh an lána nuair a bhíonn an dá cheann ar siúl):

- bloc `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; nuair `arm: "reset"` agus `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` le `{ "program": "juniper_tide" }` (eagraíocht UUID ó `providerSpecificData.organizationUUID`, fallback bootstrap).
- `result: reset|not_limited` → atriailtear an t-iarratas ar lánluas (gan ceanntásc mall). `already_used` / `not_offered` memoise `next_available_at` (réamhshocraithe seachtain amháin); Tacaíonn aon teip 15 nóiméad. Uair sa tseachtain a dhéantar an t-athshocrú agus tá sé fós san áireamh i dtreo na teorann seachtainiúil.

Gardaí aischéimnithí: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Athshocraíochtaí bainc a chur i bhfeidhm go huathoibríoch

**Scóip:** naisc síntiús Codex agus Claude (OAuth).** Diúltú isteach** : tá an socrú `bankedResetAutoApply` múchta agus i mód `dry-run` de réir réamhshocraithe (Socruithe → AI → Athshocraigh bainc a chur i bhfeidhm go huathoibríoch).

**Cuspóir:** athshocraigh bainc a chaitheamh ina n-aonar nuair a bhuaileann cuntas balla úsáide, in ionad fanacht ar oibreoir "Fuascailt" a bhrú ar an leathanach Teorainneacha Soláthraí.

| Cineál creidmheasa (`creditTypes`) | Cad atá fuascailte                                         | I gcás ina ritheann sé                                                         |
| ---------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `codexCredits`                     | creidmheasanna athshocrú Codex                             | post cúlra, gach 60 s                                                          |
| `claudeCredits`                    | deontais bainc Claude ( creidmheasanna `GRANT` )           | post cúlra, gach 60 s                                                          |
| `claudeSessionReset`               | athshocrú teorainn sheisiúin sheachtainiúil Claude (thuas) | cosán iarratais, tríd an mbeartas céanna leis an scorán in aghaidh an chuntais |

**Cur i bhfeidhm:**

- Cinneadh glan (sraith riail amháin don dá chosán): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Post cúlra: `src/lib/services/bankedResetAutoApply.ts` (tosaithe i `src/instrumentation-node.ts`)
- Claude iarratas-cosán geata: `src/lib/usage/claudeSessionResetPolicy.ts`, cláraithe trí `setClaudeLimitResetPolicy()` i `open-sse/services/claudeLimitReset.ts`
- Stair, caipíní agus gréasán: `src/lib/usage/bankedResetAudit.ts`
- Stair API: `GET /api/settings/banked-reset-auto/history?limit=50` (údar bainistíochta)

**Ordú breithe** (is é an chéad riail a theipeann ar an gcúis taifeadta):

1. Gné as, cineál creidmheasa as, nó cuntas as raon feidhme (`accountScope` `all` / `selected` móide an léarscáil `connections` in aghaidh an chuntais).
2. Lasmuigh den sceideal roghnach UTC (trasnaíonn `startHourUtc` > `endHourUtc` meán oíche).
3. Caipíní thar an 24 h deiridh: `maxPerAccountPerDay` (1), `maxPerDay` (3), agus `minSpacingMinutes` (30) idir dhá fhuascailt ar bith.
4. Truicear: fuinneog le ballaí `session` nó `weekly` (léamh ó `getQuotaWindowStatus().reachedThreshold`, ní `isAccountQuotaExhausted()`, nach dtuairiscíonn ach cuntas a bhfuil gach fuinneog caite), nó creidmheas ag dul in éag laistigh de `expiringCreditHours` (24) ar chuntas a d’úsáid `expiringCreditMinUsedPercent` (50) ar a laghad.
5. Garda athshocraithe nádúrtha: scipeáil nuair a athshocraíonn an fhuinneog le ballaí 5 uaire laistigh de `sessionResetGuardMinutes` (90), nó an fhuinneog sheachtainiúil le ballaí laistigh de `weeklyResetGuardHours` (12).
6. Urlár seachtainiúil: skip athshocrú 5 uair an chloig nuair a bhíonn an fuílleach seachtainiúil faoi bhun `weeklyFloorPercent` (10).
7. modh `last-resort` : scipeáil agus tá ar a laghad `poolHeadroomPercent` (10) fágtha sa dá fhuinneog ag cuntas laistigh de raon feidhme eile an tsoláthraí céanna. Spreagann creidmheas dul in éag é seo.
8. taifeadann `dry-run` as a chéile agus ní fhuasclaíonn sé rud ar bith; `last-resort` agus `eager` fhuascailt.

Ní dhíghlasálann sonraí cuóta atá ar iarraidh fuascailt riamh: ní fios am athshocraithe nó scipeann úsáid sheachtainiúil.

**athshocrú seisiún Claude :** agus an ghné as, nó `claudeSessionReset` as, cinneann an scoránaigh `autoLimitReset` in aghaidh an chuntais díreach mar a rinneadh cheana. Agus an dá cheann ar aghaidh, cuirtear an ghné in ionad na scorán in aghaidh an chuntais: ní fhéadfaidh cuntas laistigh den raon feidhme éileamh a dhéanamh ach amháin nuair a cheadaíonn an polasaí é, agus i mód `dry-run` ní dhéantar aon éileamh.

**Sábháilteacht:** fuasclaíonn an post creidmheas amháin ar a mhéad in aghaidh an tic, socraíonn sé roimh chreidmheasanna a liostú (ní liostaítear cuntas scipeála riamh), úsáideann eochracha idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, agus tacaíonn sé le cuntas ar feadh 1 uaire tar éis liostú teipthe nó fuascailte. Scríobhtar gach cinneadh maidir le fuascailt, teip agus rith tirim chuig `audit_log` (`action: "bankedReset.redeem"`, gan aon comharthaí nó aitheantas creidmheasa); déantar na caipíní a chomhaireamh ó na sraitheanna sin, ionas go mairfidh siad atosú. Cuireann fuascailtí rathúla tine ar an mbó gréasáin `provider.reset_redeemed` freisin.

Gardaí aischéimnithí: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### cleamhnas an tseisiúin (#7274)

**Scóip:** seisiún cliant amháin (ceanntásc `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) pionáilte chuig nasc amháin, le haghaidh** ar bith** soláthraí.

**Cuspóir:** gníomhaire il-casadh (Claude Code, aider, gníomhairí saincheaptha) a choinneáil ar an gcuntas céanna ar fud na n-iarratas, ag laghdú caillteanas comhthéacs traschuntais agus 429s fuar-tús arís agus arís eile ar sholáthraithe le stát seisiún in aghaidh an chuntais.

**Cur i bhfeidhm:**

- taifeach TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Bioráin nua: bioráin `fill-first`, `priority` agus `cost-optimized` seisiún nua chuig an gcéad chuntas incháilithe in ord tosaíochta (cuntais gan bacadh le teorainn airgeadra), mar sin ní fhanann tosaíochtaí níos ísle ach amháin. `expiry-first` le `expiryFirstOrder: "deadline"` é chuig an gcuntas a athshocraíonn a chuóta ar dtús. Nascann na straitéisí cuntais eile, agus `expiry-first` ina ord réamhshocraithe `rate`, é chuig an gcuntas is lú a úsáidtear le déanaí (`startsNewSessionsOnLru()`).
- Eastóscadh ceanntásc (cineálta, aon soláthraí): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tábla bioráin marthanach: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Socrú: `sessionAffinityTtlMs` ( TTL domhanda in ms, díchumasaítear `0` ) — `src/lib/db/settings.ts`. Athainmnithe ón Codex-amháin `codexSessionAffinityTtlMs` trí imirce `124_generic_session_affinity_ttl.sql`, a iompraíonn aon Codex TTL a bhí cumraithe roimhe seo mar an réamhshocrú nua.

Sular #7274, cuireadh faoi bhannaí crua `resolveSessionAffinityTtlMs()` go `0` le haghaidh gach soláthraí seachas `codex`, agus mar sin ní raibh aon éifeacht ag an socrú TTL (agus na ceanntásca seisiúin) áit ar bith eile cé go raibh an mheicníocht feannála agus eastóscadh ceanntásca cheana féin ag an soláthraí-agnostic. Bhain an deisiú sin ar ais go luath; Baineann an TTL anois go haonfhoirmeach le gach soláthraí a luaithe a shocraítear é go domhanda os cionn `0`.

Ní chuirtear na trí cheanntásc cleamhnais seisiúin ar aghaidh choíche. Tógann seiceadóirí — in aghaidh an tsrutha a gceanntásca in aghaidh srutha féin ón tús seachas ceanntásca cliant a chur tríd, mar sin ní fhanann sé seo ach aitheantas comhghaoil inmheánach.

### Teip tar éis dintiúir cúlghairthe (`revokedCredentialFailover`)

**Scóip:** iarratas cliant amháin (roinneann gach sprioc d'iarratas teaglama é). Liostáil; as láthair nó coinníonn `any-account` an teip réamhshocraithe.

**Cuspóir:** nuair a fhreagraíonn cuntas le haicme cúlghairme 401 (`token_invalidated`, `token_revoked`, comhartha athnuachana diúltaithe, cuntas díghníomhaithe), athsheinneann an ródaire réamhshocraithe an t-iarratas ar an gcéad chuntas eile. Maidir le suíocháin OAuth a roinneann spás oibre amháin in aghaidh an tsrutha (mar shampla roinnt suíochán ChatGPT Business/Team ), a imríonn comhrá a thosaigh ar an suíochán cúlghairthe ar shuíochán dearthár nó deirfiúracha den spás oibre céanna. Is féidir le hoibreoirí ar fearr leo dromchla an 401 a theorannú nó a mhúchadh.

- Socrú: `revokedCredentialFailover: { mode, providers }` — `mode` is `any-account` (réamhshocraithe), `other-workspace` (scipeáil cuntais leis an `providerSpecificData.workspaceId` céanna , an luach a sheolann Codex mar `chatgpt-account-id`) nó `none` (gan aon chuntas eile ag an soláthraí; faigheann an cliant an 401). sáraíonn `providers` `mode` in aghaidh an aitheantais soláthraí. Scéimre: `src/shared/validation/settingsSchemas.ts`; taifeach: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Forfheidhmiú: `src/sse/handlers/chat/revokedCredentialFailover.ts` (aicmitheoir agus garda scóip iarratais), sreangaithe isteach i `handleSingleModelChat` i `src/sse/handlers/chat.ts`. Freagraítear sprioc teaglama na bloic garda go háitiúil le `revoked_credential_failover_blocked`, cód iarratas-scóipe, mar sin ní fhuaraítear an cuntas nár dhiailiú sé riamh.
- Ní athraíonn ach an teip ar an iarratas. Tá an cuntas cúlghairthe marcáilte fós le `markAccountUnavailable` agus an cosán athnuachana mar a rinneadh cheana, agus déantar iarratas níos déanaí a stiúradh de ghnáth. Ní dhéileáiltear riamh le cuntais gan aitheantas spáis oibre mar chuntas a roinnt; úsáid `none` nuair atá sé sin ró-cheadaitheach.

Garda aischéimnithí: `tests/unit/revoked-credential-failover.test.ts`.

### Léasanna nasctha seisiúin bainistithe eisiacha

**Scóip:** tá nasc OmniRoute incháilithe amháin ag HTTP client/session bainistithe gníomhach.

**Cuspóir:** úinéireacht nasc eisiach buan a sholáthar do chliaint a bhfuil fál ródaithe crua ag teastáil uathu thar iarratais. Ní hionann é sin agus cleamhnas seisiúin, arb é is rogha le leanúnachas bog é: leanann léas eisiach staid shaolré i SQLite, forfheidhmíonn sé uathúlacht úinéir gníomhach domhanda agus nasc gníomhach, agus diúltaíonn sé giniúint sean roimh sheoladh soláthraí.

Is í an ghné rogha an diúltaithe in aghaidh API eochair. Caithfidh an raon feidhme `lease:exclusive` agus liosta `allowedConnections` neamhfholamh a bheith ag eochair bhainistithe. Is féidir le haon chliant HTTP an críochphointe saolré a úsáid; níl aon ainm cliaint, gníomhaire úsáideora, soláthraí, modh OAuth, nó samhail ag teastáil. Is le nasc an léas, ní le samhail, mar sin coinníonn athrú samhla an ceangailteach fad is a bhíonn an nasc incháilithe de ghnáth. Fanann gnáthrialacha eiseamláire, cuóta, sláinte, fuarú síos agus ceadliostaí údarásach agus féadfaidh siad an ghlúin chéanna a aistriú go nasc incháilithe saor in aisce eile.

Is é `POST /api/v1/session-leases` an saolré le gníomhartha JSON `acquire`, `renew`, agus `release`. Léiríonn iarratais bainistithe an luach `X-OmniRoute-Lease-Owner` teimhneach agus `X-OmniRoute-Lease-Generation` beacht. Úsáideann an t-úinéir `vlo_` agus 43 carachtar base64url ina dhiaidh; ní stóráiltear ach a hash SHA-256. Ceanglaíonn gach fál seolta deiridh freisin an eochair API fíordheimhnithe ID agus nasc gníomhach ID. Baintear ceanntásca rialaithe léasa de logaí, coimeádtar pictiúir iarratais, agus ceanntásca seiceadóir réamhtheachtacha.

Má tá iarrthóirí cáilithe bainistithe ag gnáthródú ach go bhfuil léas gníomhach eachtrach á áitiú ag gach iarrthóir saor in aisce, tuairisceáin OmniRoute HTTP `429`, cód acmhainneacht léasa-níl ar fáil, staid feithimh le hacmhainn, agus `Retry-After` teorannaithe a dhíorthaítear ón dul in éag is luaithe ábhartha. Ní conspóid léasa é gnáthcháilitheacht fholamh agus coimeádann sí a shéimeantaic earráide ródaithe reatha.

Fanann meicníochtaí gaolmhara ar leithligh:

- Is éard atá i seilbh seisiún OAuth ná dáileadh bog próiseas-áitiúil do chuntais OAuth.
- Deonaíonn semaphores cuntais ceadanna iarratais-chomhairgeadra agus críochnaíonn siad nuair a chríochnaíonn iarratas.
- Is úinéireacht marthanach saolré le fál giniúna iad léasanna seisiún bainistithe eisiacha.

---

## 3. Frithdhúnadh Samhail

**Scóip:** soláthraí + nasc samhail + triple.

**Eochairscóip de réir stádais:** socraíonn an stádas teip cén eochair a scríobhann frithdhúnadh chuici (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — comhartha cuóta nó teidlíochta — glas an** teaghlach cuóta** : le haghaidh codex an raon feidhme iomlán `codex` / `spark` (gach samhail `gpt-5*` den nasc), do sholáthraithe eile `getQuotaScopedModelForProvider()`.
- glasann `404` an tsamhail lom (`getModelLockKey()` narrows `not_found`).
- Stádas ar bith eile teipeanna — `5xx` transport/server agus OmniRoute sintéiseithe `502` féin ó bhailíochtú cáilíochta glasálann — an** cruinn** provider/connection/model tuple amháin. Ní fianaise é drochshruth ar mhúnla amháin faoi chuóta an chuntais; roimh an riail seo bhain freagra folamh amháin ar `codex/gpt-5.6-luna` gach samhail `gpt-5*` den cheangail sin as an ródú ar feadh 2-30 nóiméad (ag ardú) agus níor baineadh leas as a chuóta.
- Bíonn an bua i gcónaí ag rogha `scope` sainráite an ghlaoiteora ( téann Antigravity thar `"exact"`).

**Cuspóir:** seachain nasc iomlán a dhíchumasú nuair nach bhfuil ach múnla amháin ar fáil nó nuair nach bhfuil ach samhail amháin teoranta dó.

**Samplaí:**

- Soláthraithe cuóta in aghaidh an mhúnla ag filleadh 429
- Soláthraithe áitiúla ag tabhairt 404 ar ais do mhúnla amháin atá in easnamh
- Teip ar chead mode/model a bhaineann go sonrach leis an soláthraí (m.sh., modhanna Grok )

**Cur i bhfeidhm:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Painéal Samhail Cooldowns 3.8.0

UI: Socruithe → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Liostaíonn sé frithdhúnadh gníomhach le: soláthraí, nasc, múnla, cúis, expiresAt. Is féidir le hoibreoirí múnla ón gcárta a athchumasú de láimh.

**REST API:**

- `GET /api/resilience/model-cooldowns` — liosta frithdhúnadh gníomhach
- `DELETE /api/resilience/model-cooldowns` — lámhleabhar ath-chumasú. Comhlacht: `{provider, connection, model}`. Údar: bainistíocht.

### Bainisteoir Cooldown

UI: Monatóireacht → Bainisteoir Cooldown (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Leathanach amháin do gach nasc atá as bealach ar chúis dhíomuan, in ionad gach leathanach soláthraí a oscailt. Liostaíonn sé fuascailtí nasc, frithdhúnadh samhlacha agus stáit teirminéil, glanann sé iad in aghaidh an naisc, le haghaidh roghnúcháin, nó le haghaidh gach nasc de chuid soláthraí, agus déanann sé eagarthóireacht ar na rialacha fuarúcháin is mó a bhfuil fonn orthu: `streamStallCooldown.enabled` agus an fuarú bonn `connectionCooldown` OAuth / API-eochair agus céimeanna cúlaithe uasta (sábháilte trí `PATCH /api/resilience`). Tá stáit críochfoirt (`banned`, `expired`, `credits_exhausted`) liostaithe ach níor glanta anseo riamh.

Tá an** Earráid rialacha fuarú** Déanann cárta ar an leathanach céanna eagarthóireacht ar na rialacha earráide oibreora (`settings.providerErrorRules`) agus ar na mainneachtainí uileghabhálach in aghaidh an tsoláthraí (`settings.providerErrorDefaults`) trí `PATCH /api/settings` — féach "Rialacha dearbhaithe oibrithe" faoi §7 le haghaidh conas a mheaitseálann siad. Is iad na tréimhsí Réamhshocrú (gan fuarú soiléir), 30 min, 1 h, 5 h, 24 h, nó saincheaptha 1 go 43,200 nóiméad (30 lá).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: bainistíochta):

- naisc `GET /api/resilience/cooldowns[?provider=]` — le stádas, an fuarú atá fágtha, leibhéal an chúlaithe, an cineál earráide is déanaí agus frithdhúnadh na samhla (gan dintiúirí)
- comhlacht `POST /api/resilience/cooldowns` — `{connectionIds: string[]}` nó `{all: true, provider?}`; Filleann `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Socruithe frithdhúnadh UI + aisghabháil rath-lobhála (v3.8.23)

Chuaigh frithdhúnadh na samhla ó iompar crua-chóid go gné lán-chumraithe, rogha an diúltaithe lena chárta socruithe féin agus cosán aisghabhála féin-leighis.

**Cárta socruithe:** Socruithe → Frithdhúnadh Samhail (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Tá sé seo** leithleach** ón `ModelCooldownsCard` inléite amháin thuas (nach bhfuil ach _lists_ frithdhúnadh gníomhach) — an cárta nua _cumraíonn na paraiméadair_. Maireann na réamhshocruithe i `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Socrú                   | Réamhshocrú                      | Brí                                                                           |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Tá frithdhúnadh samhail máistir scoránaigh —** as de réir réamhshocraithe** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stádais in aghaidh an tsrutha a áirítear mar theip ar raon feidhme na samhla. |
| `baseCooldownMs`        | `120_000` (120 s)                | Ré frithdhúnadh tosaigh don chéad teip.                                       |
| `maxCooldownMs`         | `1_800_000` (30 nóim)            | Caipín ar an fuarú ardaithe.                                                  |
| `maxBackoffSteps`       | `10`                             | Uaschéimeanna formhéadaithe easpónantúla-chúltaca.                            |
| `useExponentialBackoff` | `true`                           | Cibé an méadaíonn teipeanna arís agus arís eile an fuarú go heaspónantúil.    |

Fanann socruithe tríd an ngnáthstór socruithe agus bailíochtaítear iad trí scéimre na socruithe athléimneachta; teanntáin an cárta `baseCooldownMs`/`maxCooldownMs` ( le `maxCooldownMs ≥ baseCooldownMs`) agus `maxBackoffSteps`.

**Aisghabháil rath-lobhartha:** tá aisghabháil** nach bhfuil** éag uaineadóir amháin. Siúlann freagra sláintiúil teip an mhúnla ar ais síos ionas go stopann samhail a d’aisghabh an lárfhuinneog ag dul in airde (agus a ghlanann) sula n-éireodh lena lasc ama. Ar sprioc rathúil teaglama, glaonna `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), a** leatha** an `failureCount` stóráilte (`Math.floor(failureCount / 2)`); nuair a shroicheann sé `0` scriostar an iontráil frithdhúnadh ina iomláine. Ardaíonn an comhghleacaí `recordModelLockoutFailure()` an comhaireamh (agus méadaíonn sé an fuarú) ar theipeanna laistigh den fhuinneog ardaithe. Tá an meath ratha seo sa bhreis ar ghnáth-amadóir in éag — is féidir le ceachtar cosán samhail a athchumasú.

### Fuarú Samhail Tras-Eochrach (rogha an diúltaithe, múchta de réir réamhshocraithe)

**Scóip:** samhail + soláthraí, thar gach connection/key den soláthraí sin.

**Cuspóir:** stop a chur le briseadh aonair neamhbhuan in aghaidh an tsrutha ó bheith iolraithe faoi mhéid na heochrach. Nuair a fhreagraíonn roinnt eochracha ar leith de chuid soláthraí an tsamhail chéanna le hearráid neamhbhuan ar an bhfreastalaí, ní dhéantar ach gach iarracht ar an teip chéanna a rothlú trí na heochracha atá fágtha. Nuair a thurais an garda fuaraíonn sé an múnla ar eochracha ALL ar feadh tréimhse ghearr agus mar sin déanann sé dul chun cinn a ródú láithreach chuig samhail nó sprioc dearthár; fanann samhlacha eile ar an soláthraí céanna incháilithe.

**Cur i bhfeidhm:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), taifeadta ó `markAccountUnavailable()` i `src/sse/services/auth.ts`, i gcomhairle le `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` i `open-sse/services/accountFallback.ts`, agus glanta ag `clearModelLock()`, `decayModelFailureCount()` (freagra sláintiúil) agus `clearAllModelLockouts()`. Rangaíonn `scanTransientModelLock()` agus an cúntóir fuarú teaglama an chúis go bhfuil `cross_key_model_cooldown` neamhbhuan le haghaidh tréimhsí gearra atriail teaglama.

**Athraitheacha:**

- As mura `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (réamhshocraithe `false`).
- Turais tar éis >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` amháin (réamhshocraithe `2`)** leithleach** teipeann `connectionId` s an `(provider, model)` céanna le stádas cáilitheach laistigh de `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` réamhshocraithe ).
- Ní theipeann ar eochair amháin arís agus arís eile í; athshocraíonn an fhuinneog teip nuair a théann an fuarú síos.
- ní chomhairtear `429` riamh, fiú má liostaítear é; ní ghlactar ach le cóid neamhbhuan 5xx (réamhshocraithe `502,503,504`).
- Is é an ré fuarú `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (réamhshocraithe `45000`); tá an dul in éag leisciúil agus stale failures/entries á mbrú ar léamh agus scríobh, le léarscáil teorann ionas nach féidir leis an stát cuimhne a sceitheadh.
- Scagaire soláthraí roghnach: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (aitheantais chanónacha scartha le camóg, = gan socrú gach soláthraí).

Garda aischéimnithí: `tests/unit/cross-key-model-cooldown.test.ts`.

**Luaigh:** frithdhúnadh ar siúl** i gcuimhne** (in aghaidh an phróisis `Map` s de `ModelLockoutEntry` arna n-eochrú ag `provider:connectionId:model`, glas scóip bheacht ag `provider:connectionId:exact:model`), nach leantar leis an DB — cailltear iad ar atosú. Tá na _settings_ fós ann; tá an frithdhúnadh gníomhach _state_ gearrthéarmach.

---

## 4. Rialú Comhairgeadra Cuóta-Scair (v3.8.36)

Is minic nach nglacann cuntais síntiús (GLM, MiniMax, etc.) ach ~ 1-3 iarratas comhthráthach; má sháraíonn sé sin truicear 429s agus fuarú. Tá sé seo géarmhíochaine faoi** cuóta-roinnt** (`qtSd/…`) combos, ina roinneann roinnt eochracha API cuntas amháin in aghaidh an tsrutha. Coinníonn trí shraith cuntas roinnte ó bheith tuilte.

### Teorainn airgeadra in aghaidh an naisc (`max_concurrent`)

Is féidir le gach nasc soláthraí uasteorainn `max_concurrent` a dhearbhú (`provider_connections.max_concurrent`, atá leagtha síos sa mhodh nasc / API / DB). Fág é folamh gan teorainn. Is é seo an knob aonair a thiomáineann an ciseal sraitheachú faoi bhun — é a shocrú le comhairgeadra fíor an chuntais (m.sh. GLM ~ 1, MiniMax ~ 2).

I teaglama le straitéis ordaithe, aistrítear thargaid a bhfuil a naisc go léir faoi bhun na teorann agus is féidir le sprioc eile an t-iarratas a sheirbheáil. Nuair nach n-ainmníonn céim aon nasc, roghnaíonn straitéis chuntas an tsoláthraí i measc na naisc a bhfuil sliotán fós acu. Nuair nach féidir le haon cheann, nó nuair a bhíonn sprioc amháin ag an teaglama, fanann céim nach n-ainmnítear aon nasc le sliotán. Ní fhanann céim a ainmníonn a nasc, nó a leathnaíonn an straitéis ina sprioc amháin in aghaidh an naisc, mura bhfuil scuaine cuntais dá chuid féin ag an soláthraí: nuair a dhéantar gach céim a scipeáil ar an mbealach seo, is é an freagra `429 concurrency_limited`. Le `queueDepth` thuas `0` ar an teaglama, fanann an dá chineál céim suas go dtí `queueTimeoutMs` le haghaidh sliotán sula dtéann an teaglama ar aghaidh.

### Teorainneacha airgeadra in aghaidh an mhúnla (`modelConcurrency`)

Is féidir le nasc freisin uasteorainneacha comhairgeadra beachta in aghaidh an mhúnla a dhearbhú laistigh dá léarscáil `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Socraigh é sa mhodh nasctha (** Sáraíonn teorainn ráta → Teorainneacha comhairgeadra Per-model** , `model=cap` amháin in aghaidh an líne) nó trí `PATCH /api/providers/[id]` leis an gcruth JSON céanna. Séimeantaic eochair:

- **Nasc-leathan vs samhail-shonrach:** Tá `maxConcurrent` fós ar an uasteorainn nasc-roinnte. Nuair a bhíonn an dá cheann i bhfeidhm, faightear an dá gheata go adamhach sa gheata ilchodach céanna (`global → provider → account → model`); is é an t-iompar éifeachtach an teorainn infheidhme is déine.
- **Meaitseáil beacht-eochair mhúnla:** is í an eochair an teaghrán múnla a chuirtear ar aghaidh chuig an seiceadóir tar éis taifeach — a ródú de ghnáth an t-aitheantas múnla lom in aghaidh an tsrutha (`glm-5`), ní ailias `provider/model` taobh an chliaint (ní mheaitseálann `zai/glm-5` `glm-5`). Is uasteorainneacha iarratais comhthráthacha deimhneacha iad luachanna.
- **Ciúáil áitiúil, gan aon fhionnachtain:** scuaine iarrataí barrachais go háitiúil leis an queue/timeout semantics atá ann cheana féin (earráidí clóscríofa iontrála `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute ní aimsíonn nó ní tátal a bhaint as beartas réamhtheachtacha — forfheidhmíonn sé na huasteorainneacha cruinne a chumraigh an t-oibreoir. Ní dhíchumasaíonn geata múnla sáithithe an soláthraí riamh agus ní chruthaíonn sé frithdhúnadh múnla buan riamh; Tá iompar 429/cooldown/fallback in aghaidh an tsrutha fós mar chúlstop earráide.
- **In aghaidh an naisc, raon feidhme in aghaidh an phróisis:** tá caipíní de réir nasc bunachar sonraí agus coinnítear i gcuimhne iad, mar sin ní dhéanann dhá nasc a athúsáidtear an eochair API in aghaidh an tsrutha céanna a chomhordú lena chéile.
- **Ciallaíonn neamhchumraithe gan athrú:** má fhágtar an léarscáil ar lár (nó má fhágtar páirc an deais bán) ní chuirtear aon gheata samhail leis. Cumraíocht shamplach gan aon teorainn uilíoch soláthraí a dhearbhú:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Teorainn iarratais laethúil in aghaidh an naisc (`rpd`)

cuireann `rateLimitOverrides.rpd` teorainn le cé mhéad iarratas comhrá a sheolann nasc in aghaidh an lae. Socraigh é sa mhodh nasctha (** Sáraítear teorainn an ráta → RPD** ) nó tríd an API; Ciallaíonn `0` nó réimse bán gan caipín:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Athshocraigh:** `rolling` (réamhshocraithe) comhaireamh na 24 uair an chloig dheireanach; Tosaíonn `fixed` lá nua ag `rpdResetTime` (UTC, réamhshocraithe `00:00`).
- **Fuinneog:** Giorraíonn `rpdWindowHours` (1–24, réamhshocraithe 24) an tréimhse a chlúdaíonn an caipín. Rolling chomhaireamh go leor uaireanta ar ais. Fuinneoga comhairimh sheasta den fhad sin ó `rpdResetTime` agus tosaíonn sé ansin gach lá: athshocraíonn `5` ó `00:00` ag 05, 10, 15, 20 agus 00 h.
- **Cad is cuntas:** gach iarracht chomhrá a tugadh don soláthraí, cinn ar theip orthu agus tástálacha samhail an deais san áireamh. Tugann iarratas a dhiúltaíonn an scuaine áitiúil a sliotán ar ais.
- **Ag an gcaipín:** faigheann an nasc `rate_limited_until` = a chéad athshocrú eile, agus téann an t-iarratas chuig cuntas eile nó chuig sprioc teaglama. Gan aon cheann fágtha, faigheann an cliant earráid teorainn an ráta. Is diúltú áitiúil é: gan aon chliseadh briste, gan aon frithdhúnadh múnla.
- **Athrú ar an caipín** ardaíonn sé an sos a scríobh an seancheann agus coimeádann sé an comhaireamh. Ní ghearrtar nó ní ghearrtar riamh fuascailt níos faide a shocraíonn an soláthraí.
- **Atosaigh:** coinnítear an comhaireamh in `key_value` (namespace `rpdCounters`), scríofa laistigh de 15 soicind agus ar múchadh.

### Srathú iarratais cuóta-roinnte

Nuair a dhíríonn seoladh cuóta-roinnte ar nasc a dhearbhaíonn `max_concurrent` dearfach , iarratais chomhthráthacha chuige sin** cuntas** á sraithiú trí sheimeafóir in aghaidh an naisc (eochair `qsconn:<connectionId>`): iarratais iomarcacha** fan sa scuaine** in ionad an cuntas a thuilte. Tá sé** teip-oscailte** — téann scuaine sáithithe nó teorainn ama ar aghaidh gan sliotán seachas iarraidh inseolta a dhiúltú riamh. Scoránaigh isteach** Socruithe → Athléimneacht → Cuóta-scair in aghaidh an naisc concurrency** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, réamhshocraithe ar siúl). Gan caipín `max_concurrent` níl aon athrú ar an iompar.

> Tá an geata ródaithe cuóta-roinnte (`selectQuotaShareTarget`, DRR + P2C) ann féin ar oscailt gan teip agus gan ach _deprioritizes_ nasc at-cap — le linn aon-naisc ní féidir leis teorainn chrua a dhéanamh, mar sin is é an semaphore seo a bhfuil an tuile ann i ndáiríre.

### Atriail faoi fhuarú teaglama

I gcás gach straitéis teaglama seachas robin bhabhta, comhleá agus píblíne (nuair atá sé cumasaithe), fanann iarratas a chriostalódh 429 le haghaidh fuarú neamhbhuan SHORT amach agus a athsheolann seachas an 429 — a thabhairt ar ais clúdaíonn sé seo fuinneoga Gemini-class TPM/RPM (~ 60s retry-after) ar il-samhail de spriocanna combos, m.sh. Ar teorainn le `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) i** Socruithe → Athléimneacht** ; `COMBO_COOLDOWN_WAIT_*` env vars socraigh na réamhshocruithe go dtí go sábhálfar luach ann. Ní fhanann sé ar chúiseanna `quota_exhausted` (faoi ghlas go meán oíche) nó auth/not-found. Le `comboTimeoutMs` set, ní thosaíonn fanacht nach féidir a chríochnú roimh an spriocdháta sin (#18998): freagraíonn an teaglama ag an am céanna lena fhreagra teirminéil in ionad `COMBO_TIMEOUT` 504.

Tá sprioc a raibh a ghlas ar siúl amach cé go raibh sprioc níos moille fós ag diúltú saor in aisce cheana féin, mar sin tosaíonn an teaglama babhta breise ag an am céanna in ionad fanacht leis an gceann níos moille. Ní áirítear an babhta breise i dtreo `maxAttempts`, ach comhaireamh a ghlaonna i dtreo `maxGlobalAttempts`. Má theipeann air, is é an chéad fanacht eile ná na spriocanna a bhí fós faoi ghlas nuair a thosaigh sé, agus is é an feithimh sin a chomhaireamh. Níl aon bhabhta breise ann nuair nach gceadaítear fanacht, nó nuair a fhágann `comboTimeoutMs` níos lú ama ná mar a ghlac an babhta deireanach.

Úsáideann Round-robin fós an feithimh seo le haghaidh cas dúchais-Codex atá pionnáilte chuig nasc amháin.

Is féidir le teaglama rogha an diúltaithe le `config.comboCooldownWaitEnabled: false`. Ní dhíchumasaíonn ach `false` litriúil na feithimh teaglama comhroinnte seo (fionnuarú iar-seolta agus feithimh circuit-open/model-lock réamhsheolta) agus a síneadh ama laistigh den bhuiséad feithimh. Ar iarraidh nó `true` caomhnaíonn an beartas domhanda; Ní féidir le `true` feithimh díchumasaithe domhanda a chumasú. Bhuaigh `targetTimeoutMs` follasach fós. Ní athraíonn an rogha diúltaithe seo an feithimh réamhsheolta réamhsheolta dúchais-Codex ar leith.

Clúdaíonn an geata céanna an cás réamhsheolta (#16319): nuair a dhéantar gach sprioc teaglama a scipeáil sula ndéantar aon iarracht toisc go bhfuil a mhúnla suite i bhfrithdhúnadh gearr neamhbhuan, fanann an cosán náid-iarracht an frithdhúnadh faoi na huasteorainneacha agus na hathsheoltaí céanna, in ionad `503 ALL_TARGETS_SKIPPED` gan leid a fhreagairt. Nuair nach gceadaítear fanacht (uasteorainn, iarracht nó buiséad ídithe, nó an ghné as feidhm), uasghrádaítear an fhreagairt teirminéil go `429 rate_limit_error` ag iompar `retry_after` / `reset_at` ón dul in éag is luaithe maidir le glas neamhbhuan; coinníonn cuóta, glais údaraithe agus gan aimsiú an 503 gan leid.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Rialú Iontrála Scuaine Iarratas (v3.8.49 · eagrán #6593)

**Raon feidhme**: an scuaine áitiúil teorannaithe ráta in aghaidh an tsoláthraí+an cheangail (`open-sse/services/rateLimitManager.ts`,
a bhfuil Bottleneck mar bhonn faoi), sraith amháin faoi bhun na dtrí mheicníocht thuas.

**Cuireann `maxWaitMs` teorainn leis an bhfeitheamh sa scuaine; cuireann `executionMaxWaitMs` teorainn leis an rith.**
Coinnítear an dá cheann scartha d'aon ghnó, agus ní úsáidtear ceachtar acu mar ionchur don cheann eile.

Is é `resilienceSettings.requestQueue.maxWaitMs` an **buiséad feithimh sa scuaine**: cumhdaíonn sé
fanacht le sliotán soláthraí agus ansin fanacht sa staid QUEUED, agus glantar a amadóir
a luaithe a fhágann an jab QUEUED agus a thosaíonn sé ag rith
(`rateLimitManager.ts`, `wrappedFn`). Ní shroicheann iarratas a sháraíonn é
an tseirbhís réamhtheachtach choíche. Is é 30000ms an réamhshocrú, arna sholáthar ag `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
in `src/lib/resilience/settings.ts` agus arna dhaingniú ag
`tests/unit/ratelimit-admission-control-6593.test.ts`, ionas go dteipfidh ar an
tástáil sin má athraítear é, seachas ligean don alt seo dul as dáta go ciúin.

Is é `resilienceSettings.requestQueue.executionMaxWaitMs` an luach a fhaigheann Bottleneck
mar `expiration` an jab, agus ní thosaíonn a amadóir go dtí tar éis an tseolta. Is
cúlstop é do riteoirí nach bhfuil teorainn ama réamhtheachtach dá gcuid féin acu, agus
ardaítear é go teorainn ama thús-fetch an riteora féin nuair is faide í sin, ionas
nach féidir leis freagairt shláintiúil atá ar bun a ghearradh as. Is é 600000ms (10 nóiméad) an réamhshocrú.

Ba é buiséad na scuaine a chur isteach in `expiration` an rud a mharaíodh geataí
neamh-incriminteacha agus iad i mbun oibre — is dlisteanach dóibh rith ar feadh nóiméad sula dtagann na chéad bhearta —
agus sin é an fáth a gcuirtear dul in éag i láthair mar `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), agus cód theorainn ama na scuaine ag gabháil
le buiséad na scuaine. Sáraigh ceachtar acu trí `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (athróg timpeallachta) nó tríd an deais
(**Socruithe → Athléimneacht**). Cuirtear teorainn 1ms–24h leis an dá cheann nuair a normalaítear iad.

**Tosaíocht, don dá cheann:** ní sholáthraíonn an athróg timpeallachta ach an _réamhshocrú_. Bíonn tosaíocht ag luach
a coinníodh in `resilienceSettings.requestQueue` (paiste deaise / API, stóráilte
in `key_value`) air, agus bíonn tosaíocht ag
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` in aghaidh an cheangail air sin. Dá bhrí sin,
ní athraítear rud ar bith má shocraítear an athróg timpeallachta ar imscaradh a bhfuil luach coinnithe aige cheana —
glan nó nuashonraigh an socrú coinnithe ina ionad.

Cuireann `maxWaitMs` teorainn leis an tréimhse chónaithe sa scuaine; cuireann `maxQueueDepth` thíos teorainn leis an líon
glaoiteoirí a fhéadfar a chur sa scuaine ag aon am amháin.

**Atriailí a shonraítear sa chorp: rialáil luais vs frithdhúnadh.** Is féidir le corp 429 a thréimhse feithimh féin
a ainmniú (Gemini `RetryInfo.retryDelay`, téacs "retry after Ns"), rud a
léann `updateFromResponseBody`. Is rialáil luais é fanacht a luíonn laistigh de `maxWaitMs`
an cheangail: folmhaíonn an teorantóir a thaiscumar ar feadh na tréimhse sin agus seoltar glaonna sa scuaine
nuair a líontar arís é. Ní féidir leis an scuaine fanacht trí thréimhse níos faide ná `maxWaitMs` —
freagraíonn Gemini do chuóta laethúil ídithe le
`retryDelay: "86399s"`. Cuireann an `Retry-After` a athsheoltar ar an 429 atógtha (#16528)
faoi deara cheana féin don inneall cúltaca an tsamhail a ghlasáil don tréimhse sin, ach dá gcuirfí
an teorantóir ar sos di freisin, chuirfí moill fós ar aon ghlao a shroicheann an eochair go luath
(tar éis athshocrú athléimneachta, mar shampla) ar feadh `maxWaitMs` ar fad. Nuair a thagann fanacht den sórt sin ó mhionsonra clóscríofa Google `RetryInfo`
(an bhunáitíocht `google_rpc_retry_info`) agus nuair atá teorantóir na heochrach
scóipithe don tsamhail cheana féin (féach `getLimiterKey`), déantar frithdhúnadh samhla
ar an gceangal den 429 ina ionad (`lockModelForLongBodyRetry` in
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, caipín 24h), agus fágtar an
teorantóir gan sos. Léimeann roghnú cuntais thar an nglas sin trí
`isModelLocked()`, agus déanann geata réamhsheolta an teaglaim amhlaidh freisin i gcás spriocanna atá ceangailte
leis an gceangal. Ar antigravity, a bhfuil a theorantóir in aghaidh an teaghlaigh chuóta, cuirtear an glas
ar an tsamhail bheacht, ar nós a ghlais chuóta eile. Cuirtear glas freisin ar an ainm a d'iarr an cliant
nuair a réitigh ailias é chuig an tsamhail sin, toisc go n-úsáideann na seiceálacha sin
an t-ainm iarrtha; glasáiltear go beacht é (`lockExactModel`), mar sin ní chuirtear glas riamh ar ailias dá chuid féin
a thrasnaíonn teaghlach cuóta antigravity nó scóip codex. Coinníonn
leid phróis, `retryDelay` neamhchlóscríofa, nó
teorantóir atá comhroinnte ag an gceangal iomlán an sos. Nuair a chuirtear an teorantóir a
d'atóg cosán 429 díreach anois ar sos, diúltaítear láithreach do ghlaoiteoir a dtiocfaidh deireadh lena thréimhse scuaine atá fágtha
sula dtiocfaidh deireadh leis an sos, le cód theorainn ama na scuaine
(`checkLimiterPause`), seachas fanacht go rachadh an tréimhse sin in éag; déantar an deireadh taifeadta a
ancaireacht sula dtógtar an teorantóir, san áit a dtosaíonn Bottleneck a chlog
athnuachana, agus déanann aon athrú níos déanaí ar an taiscumar dearmad air. Cumhdaítear é ag
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` agus
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — caipín iontrála roghnach (nua).** Cuireann `resilienceSettings.requestQueue.maxQueueDepth`
teorainn leis an líon iarratas a fhéadfaidh fanacht sa scuaine (gan a bheith seolta fós) le haghaidh aon
soláthraí+ceangail amháin ag aon am amháin. Nuair atá `maxQueueDepth`
iarratas sa scuaine cheana féin, diúltaítear go tapa d'iarratas nua le hearráid chlóscríofa
`code: "RATE_LIMIT_QUEUE_FULL"` **sula** sroicheann sé `limiter.schedule()` riamh
— mar sin tá an diúltú saor agus tarlaíonn sé roimh aon obair iartheachtach
chomhbhrúite / aistriúcháin leide don iarratas sin. Réamhshocrú `0` =
díchumasaithe, rud a chaomhnaíonn iompar reatha na scuaine gan teorainn; teorainn 0–100000.
Sáraigh trí `RATE_LIMIT_MAX_QUEUE_DEPTH` (athróg timpeallachta) nó
`resilienceSettings.requestQueue.maxQueueDepth` (paiste deaise/API).

Is feidhm íon í an tseiceáil iontrála féin
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), ionas
gur féidir í a thástáil le tástáil aonaid gan fíortheorantóir Bottleneck.

> Mhol an RFC a d'oscail #6593 bratach `bypassCompressionOnRateLimit`
> freisin. Is éard is píblíne `open-sse/services/compression/` sa stóras seo ná
> comhbhrú leide/comhthéacs ar an iarratas LLM amach (`chatCore.ts`,
> timpeall ar bhloc `resolveCompressionSettings`/`selectCompressionStrategy`),
> ní comhbhrú freagartha HTTP ar choirp 429 sintéisithe — níl aon
> chonair chóid mheaitseála ann do bhratach sheachanta litriúil. Ritheann an
> chéim chomhbhrú leide sin _roimh_ `withRateLimit()` i bpíblíne an iarratais
> faoi láthair freisin, mar sin is athrú ar leith, níos mó é athordú chun
> í a scipeáil ar dhiúltú scuaine-lána ná raon feidhme na saincheiste seo;
> níor cuireadh i bhfeidhm anseo é d'aon turas agus fágtar mar obair
> leantach é má fiú riosca an athordaithe an gnóthachan coigiltis CPU.

### Eangach Sábháilteachta Uathchumasaithe Ráta-Teorann & Cosaint Nasc (`rateLimitProtection`)

**Eangach sábháilteachta uathchumasaithe** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, réamhshocrú `true`):
De réir réamhshocraithe, cumasaíonn OmniRoute cosaint scuaine ráta-teorann go huathoibríoch do gach nasc gníomhach soláthraí eochair-API (`getProviderCategory(provider) === "apikey"`). Cinntíonn sé seo go gcuirtear iarratais isteach chuig eochracha API suasshrutha atá íogair maidir le rátaí ar scuaine agus go sriantar iad trí Bottleneck, seachas iad a phléascadh isteach in earráidí 429 suasshrutha. Is féidir an eangach sábháilteachta a shárú tríd an athróg timpeallachta `RATE_LIMIT_AUTO_ENABLE` (díchumasaíonn `false`/`0`/`off`, cuireann `true`/`1`/`on` i bhfeidhm go héigeantach), a bhfuil tosacht aige ar an socrú deais buanaithe (**Socruithe → Athléimneacht** / `PATCH /api/resilience`).

**Séimeantaic `rateLimitProtection` in aghaidh an nasc:**
Rianaítear cosaint ráta-teorann in aghaidh an nasc trí réimse Búlaíne `rateLimitProtection` ar naisc sholáthraithe (buanaítear mar `rate_limit_protection` in SQLite):

- **Casta air go sainráite (`rateLimitProtection === true`)**: Tá cosaint ráta-teorann cumasaithe go sainráite don nasc seo, beag beann ar chatagóir an tsoláthraí ná cibé an bhfuil an eangach sábháilteachta uathchumasaithe casta air.
- **Casta as go sainráite (`rateLimitProtection === false`)**: Díchumasaíonn sé an chosaint shainráite, ach **ní** roghnaíonn sé nasc gníomhach eochair-API amach as an eangach sábháilteachta uathchumasaithe dhomhanda. In `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), tá `false` agus `undefined` comhionann le chéile: ní mheastar ach `rateLimitProtection === true` mar shárú sainráite. Má tá `rateLimitProtection` `false` (nó gan socrú), chomhlíonann nasc gníomhach eochair-API an coinníoll uathchumasaithe i gcónaí agus fanann sé faoi chosaint ráta-teorann.
- **Gan roghnú amach in aghaidh an nasc**: Ní féidir le hoibreoir faoi láthair a lua go gcaithfidh "an nasc aonair gníomhach eochair-API seo rith gan chosaint scuaine ráta-teorann" agus uathchumasú á choinneáil gníomhach do naisc eile. Chun naisc eochair-API a rith go hiomlán gan scuaineanna ráta-teorann, ní mór an eangach sábháilteachta a chasadh as go domhanda (`RATE_LIMIT_AUTO_ENABLE=false` nó `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Conairí scríofa tacaithe:**

- **`POST /api/rate-limits`**: An chonair scríofa bainistíochta tacaithe chun `rateLimitProtection` a scoránú do nasc (`{ connectionId: string, enabled: boolean }`). Má ghlaoitear é seo le `enabled: true`, casfar an chosaint shainráite air; má ghlaoitear é seo le `enabled: false`, bainfear an chosaint shainráite (cé go bhfanann naisc ghníomhacha eochair-API clúdaithe faoin eangach sábháilteachta dhomhanda má tá uathchumasú casta air).
- **`PUT /api/providers/[id]`**: D'aon turas **ní** ghlacann sé le `rateLimitProtection` ná ní iompaíonn sé é (#11278). Ní athróidh nuashonrú meiteashonraí nasc soláthraí trí `PUT /api/providers/[id]` stát buanaithe na cosanta ráta-teorann riamh.

---

## 6. Faire tréchur mall-srutha (#9709)

Aimsíonn an garda roghnach `resilienceSettings.streamRecovery.throughputWatchdog` sruth in aghaidh srutha atá fós ag seoladh smután ach a tháirgeann aschur cúnta faoi bhun an ráta aschuir úsáideacha cumraithe. Tá sé sainiúil d’aon ghnó ón teorainn ama díomhaoin: ní athshocraíonn buillí croí agus meiteashonraí an t-amadóir agus ní áirítear iad mar dhul chun cinn. Tá sé difriúil freisin ón spriocdháta d’iarrachtaí crua (#9153), atá fós ina uasteorainn sábháilteachta iomlán beag beann ar cháilíocht an aschuir.

Teastaíonn tréimhse teo suas ón faire agus fuinneog rollta iomlán ina dhiaidh sin sular féidir leis tobscoir. Áiríonn sé deiltí téacs ó Chríochnú Comhrá agus Freagraí imeachtaí aschuir API (seachfhreastalaí beart coimeádach UTF-8 ), tugann sé neamhaird d’imeachtaí úsáide amháin agus d’imeachtaí folamha, agus cuireann sé breithiúnas ar fionraí fad is atá imeachtaí glao-uirlisí nó réasúnaíochta ar siúl. Tá sé díchumasaithe de réir réamhshocraithe agus is féidir é a chumasú le `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ní shíolchuireann an luach env sin ach an — réamhshocraithe a bhuann boolean `resilienceSettings.streamRecovery.throughputWatchdog.enabled` sábháilte; féach an nóta tosaíochta env-vs-dashboard ag barr an treoirleabhair seo); tá an fhuinneog, an téamh suas, an t-íosráta, agus an t-íosmhéid aschuir intomhaiste teorantach ag gnáthchiseal normalaithe na socruithe athléimneachta.

Nuair a bheidh sé cumasaithe, ní chuirtear ginmhilleadh faire i bhfeidhm ach amháin ar an iarracht ghníomhach in aghaidh an tsrutha. Roimh aon bhearta atá le feiceáil ag an gcliant, féadfaidh cosán luath-aisghabhála an chuntais chéanna atá ann cheana an iarracht a oscailt arís. Tar éis tiomantas, ní dhéantar an sruth a athchraoladh go dall; ní féidir ach leis an gconradh leanúnach lárshrutha sábháilte atá ann cheana féin iarmhír a ghreamú. Fanann bailchríoch ina lámhaigh aonair, mar sin ní dhéantar cuntasaíocht úsáide agus scaoileadh semaphore a mhacasamhlú.

---

## 7. Athráiteas Stádais In aghaidh srutha (earráidí cuóta míshonraithe)

**Scóip:** geata amháin in aghaidh an tsrutha a thuairiscíonn ídiú cuóta sealadach leis an stádas HTTP mícheart.

**Cuspóir:** aicmiú BEFORE stádas míthreorach a cheartú, agus mar sin feiceann tomhaltóirí iartheachtacha (inneall fallback, comhiomlánú teaglama, an freagra atá os comhair na gcliant) fíor-nádúr in-triail na teipe.

Comharthaíonn roinnt geataí ídiú cuóta TEMPORARY le stádas HTTP neamh-in-athtriallach. Filleann `agentrouter.org` `403` ( uaireanta `400`) le comhlacht Síneach (`用户额度不足` / `额度不足`) in ionad an `429` caighdeánach . Caitheann cliaint cosúil le Claude Code go bhfuil `403` buan agus cuireann siad deireadh leis an seisiún, agus gan é a cheartú dhéanfadh an t-inneall cúltaca é a rangú mar `AUTH_ERROR` in ionad imeacht cuóta.

**Cur i bhfeidhm:**

- Comhoiriúnóir + Chlárlann: `open-sse/config/upstreamStatusRestatement.ts` — liosta rialacha in aghaidh an tsoláthraí (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), arna mheaitseáil trí `applyStatusRestatement()`.
- Suíomh glao: an bloc `providerFailure:` i `open-sse/handlers/chatCore.ts` (thart ar líne 3654), díreach tar éis `parseUpstreamError()` freagra in aghaidh an tsrutha a pharsáil le stádas earráide HTTP (`!providerResponse.ok`), agus sula ritheann aon aicmiú, mar sin feiceann gach tomhaltóir le sruth an stádas ceartaithe. Leanann earráidí atá leabaithe taobh istigh de shruth `200` SSE cosán parsála srutha ar leith níos déanaí agus déantar iad** nach bhfuil** clúdaithe ag an Hook lá atá inniu ann — teorainn ar eolas, nach bhfuil ag teastáil go fóill le haghaidh misstatus gníomhaire ródaire (a dromchla mar stádas HTTP earráid).
- Cáilitheacht atriail: tá `429` i `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), agus mar sin bíonn fíorfhuinneog atriail i gceist le hearráid athluaite seachas dromchlú a bheith uirthi mar `403` marbh .
- Níl sa `defaultRetryAfterMs` `60s` (`upstreamStatusRestatement.ts`) ach an méid a insíonn an freagra athshonraithe** cliant** ; ní hí ré inmheánach cooldown/lockout — an naisc féin atá á rialú go leithleach ag cibé meicníocht a láimhseálann an earráid athshonraithe (aschur méadaitheach Connection Cooldown, §2, base `3s` do sholáthraithe API-eochair; nó Frithdhúnadh Samhail, §3, do sholáthraithe in aghaidh an mhúnla-cuóta cosúil le ródaire gníomhaire). Féadfaidh an ródaire a bheith incháilithe chun triail eile a bhaint as go hinmheánach níos luaithe ná an fhuinneog 60í a fhógraíonn sé don chliant — spás cloiginn d’aon ghnó, ní fabht.

Déantar earráidí buana ( `无权访问模型` — ag an ngníomhaire aon rochtain ar an múnla seo) a athlua NEVER : crosann `excludeMarkers` an riail fiú nuair a bhuaileann `textMarkers`, mar sin coinníonn an earráid a stádas bunaidh agus ní dhéanfaidh aon rud é a thriail go deo. Téitear i gcomhairle leis an riail maidir le haicmiú an tsoláthraí meaitseála (`agentrouter-model-access-denied` i `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, fuarú bonn dearbhaithe `6h` ) trí `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ an apikey-category cineálach `FORBIDDEN` luath-aischur, geataithe ar `honorsRuleLockScope(provider)` (#10334 — faoi láthair agentrouter-exclusivelist in `HONORS_RULE_LOCK_SCOPE_PROVIDERS` `providerErrorRules.ts`). Sreabhann fuarú fógartha na rialach 6h tríd mar `fallbackResult.baseCooldownMs`, ach cothaíonn sé an cosán frithdhúnadh in aghaidh an mhúnla-cuóta atá ann cheana féin (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, gan athrú ag #10334 ach amháin i gcás an fhoinse fuarú): tá sé clampáilte síos go dtí `mlSettings.maxCooldownMs` an oibreora (réamhshocraithe `1_800_000ms` / 30min), cosúil le gach model_resistant lockout eile, agus an cód glasála réamhshocrú `"forbidden"`, ní `"auth_error"` — an riail ach is é an ré fuarú onóir deireadh go deireadh, ní an teaghrán chúis. Fanann an nasc féin gníomhach; níl aon tionchar ar mhúnlaí siblíní ar an nasc céanna.

Sroicheann earráidí cuóta athshonraithe (`额度不足`) riail an tsoláthraí i dtáirgeadh (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, níl aon fhuarú dearbhaithe dá chuid féin — feidhm ag réamhshocrú scálaithe cúlchiste na sraithe marthanachta). Ós rud #10334, `scope` ar `ProviderErrorRuleMatch` IS itear deireadh go deireadh, ach** amháin** do sholáthraithe sa liosta ceadaithe `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — inniu amháin `"agentrouter"`, gated via `honorsRuleLockScope()`). I gcás gach soláthraí eile tá `scope` fós faisnéiseach, díreach mar a bhí roimhe seo #10334. tugann `checkFallbackError` dromchla ar raon feidhme na rialach comhoiriúnaithe mar `fallbackResult.ruleScope`; Is é `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) an garda roinnte a dhearbhaíonn go bhfuil `ruleScope` i ndáiríre sábháilte chun ómós a thabhairt dó mar chomhartha féin-aisghabhála ar fud an cheangail (scóip `"connection"`, fáth `quota_exhausted`, riamh `permanent`, riamh `creditsExhausted` — mar chosaint i gcoinne riail todhchaíochta raon feidhme péireála `"connection"` le stát cuntais bhuan). Glaonn dhá thomhaltóir air:

- **Marthanacht** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): in ionad titim isteach sa soláthróir pastrí** in aghaidh an tsamhail** brainse frithdhúnadh (tá gníomhaire frithdhúnadh `passthroughModels: true` → `hasPerModelQuota()` tuairisceáin `true`), feidhmíonn sé a** fuarú nasc sealadach** — `testStatus: "unavailable"` + `rateLimitedUntil`, ní stádas teirminéil riamh (`credits_exhausted`/`banned`/`expired`) — mar sin éiríonn leis an nasc féin-aisghabháil nuair a théann an fuarú i léig in ionad athshocrú dintiúir láimhe a bheith ag teastáil. Léim ar naisc le `disableCooling: true` (#2997): scipeann an rogha an diúltaithe sin an frithdhúnadh in aghaidh an mhúnla freisin, agus mar sin fanann an nasc in-rothlú (féach "Diúltú diúltaithe fuaraithe in aghaidh an naisc" thíos).
- **Ródú teaglama den iarratas céanna** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): marcálann an garda céanna an nasc isteach sa tacar `exhaustedConnections` in-memory, keyed `${provider}:${connectionId}`. Ní scipeann sé seo ach sprioc CÉANNA IARRATAIS a iompraíonn _féin an `connectionId` cruinn sin _ cheana féin ar a sprioc réad féin (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` roimh an cuardach `exhaustedConnections` ) — teaglama liosta samhail simplí, áit nach n-iompraíonn spriocanna siblíní aon `connectionId` pinn dá gcuid féin agus nach réitítear ceann amháin in aghaidh an tseolta ó mheaitseálaí na heochrach `X-OmniRoute-Selected-Connection-Id` sin riamh. Maidir leis an gcás coitianta sin, is é an fíorchosaint i gcoinne cos atá fágtha ag athúsáid an chuntais atá díreach ídithe NOT this Set — is é an ciseal marthanachta thuas (tá `rateLimitedUntil` an cheangail anois sa todhchaí) in éineacht leis an ngarda céanna seo a shochtann `transientRateLimitedProviders` don teip (féach "Dearadh dhá chéim" agus an cód trácht ar an brainse `isAgentrouterConnectionQuotaScope` in `targetExhaustion.ts` left-marks `open-sse/services/combo.ts:1005-1013` `combo.ts` `:2734-2738`) cuireann `allowRateLimitedConnection` isteach ar na cosa atá fágtha ag an soláthraí, mar sin de ghnáth tugtar onóir NOT scagaire `rateLimitedUntil` an tsoláthraí roghnúcháin (`src/sse/services/auth.ts:1238`) agus roghnaíonn cos atá fágtha nasc ródaire gníomhaire difriúil atá fós incháilithe nó má theipeann air gan aon dintiúir ar fáil — ní chuireann sé iallach ar a bhealach ar ais go dtí an nasc atá an brainse seo fuaraithe.

### Dearadh dhá chéim: athráiteas stádais, ansin rangú

Is clárlanna ar leith iad athráiteas stádais (`upstreamStatusRestatement.ts`) agus rialacha aicmithe soláthraí (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) a eochair ar aitheantas an tsoláthraí agus na marcóirí téacs, ach a ritheann siad in áiteanna éagsúla agus a fhreastalaíonn ar chuspóirí éagsúla: athscríobhann athráiteas an stádas HTTP go luath in `chatCore.ts`; rialacha aicmithe roghnaigh an `reason` fallback agus glas `scope` (`model` / `provider` / `connection`) taobh istigh `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Ní fheiceann rialacha aicmithe ach earráid iomlán** téacs** (ag teastáil chun marcóirí coirp cosúil le `额度不足` a mheaitseáil) do sholáthraithe atá liostaithe sa liosta ceadaithe `FULL_TEXT_RULE_PROVIDERS` i `providerErrorRules.ts` — faoi láthair amháin `"agentrouter"`. I gcás gach eile** catalóg ionsuite** soláthraí, lámha `checkFallbackError` `getProviderErrorRuleMatch` ach an earráid struchtúrtha (`{code, type}`), atá go leor do rialacha header/status/code-based ach dall ar an gcorp-téacs marcóirí. Déanann an cúntóir `resolveRuleMatchBody()` an rogha seo: téacs earráide iomlán do sholáthraithe ceadaithe, an earráid struchtúrtha ar shlí eile. Nuair a chuirtear a** ionsuite** Soláthraí go `FULL_TEXT_RULE_PROVIDERS` is rogha an diúltaithe in aghaidh an tsoláthraí — sainráite é atá ann ionas go bhfanann cosán réamhshocraithe gach soláthraí nach bhfuil ar an liosta beart-ar-bheart gan athrú.

Is rogha `FULL_TEXT_RULE_PROVIDERS` ar leith é `scope` (`model` / `provider` / `connection`) riail : ní thugann `checkFallbackError` dromchla air ach mar `fallbackResult.ruleScope`, agus ní thugann tomhaltóirí iartheachtacha ach é mar rud ar bith seachas lipéad faisnéiseach, do sholáthraithe sa liosta ceadaithe `HONORS_RULE_LOCK_SCOPE_PROVIDERS` sa chomhad céanna (geata via `honorsRuleLockScope()` — inniu amháin `"agentrouter"`). Féach "Earráidí cuóta athshonraithe" thuas le haghaidh cad a dhéanann meaitseáil `scope: "connection"` iarbhír nuair a bhíonn soláthraí ar an liosta ceadaithe sin.

**Seachnaíonn rialacha #11104 — oibrithe-dearbhaithe an dá cheadliosta.** Is féidir le hoibreoir riail in aghaidh an tsoláthraí a dhearbhú ag am rite trí `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) gan an comhad seo a chur in eagar. Gating riail oibreoir taobh thiar `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlists — i gceist a chosaint ar an** réamhshocraithe** D'fhágfadh iompar na rialacha catalóige ionsuite — an mheicníocht socruithe támh do gach soláthraí seachas na cinn atá liostaithe ann cheana féin, ós rud é go ndearbhaítear an riail mar rogha an diúltaithe sainráite don oibreoir cheana féin. `resolveRuleMatchBody()` agus `honorsRuleLockScope()` araon seiceáil `hasOperatorRuleForProvider()` ar dtús: faigheann soláthraí a bhfuil riail oibreora aige an téacs earráide amh agus tugtar onóir dá `scope` dearbhaithe, is cuma an bhfuil sé le feiceáil i gceachtar den dá liosta ceadaithe freisin.

**Rialacha dearbhaithe ag oibreoir** (`OperatorProviderErrorRule`): tá `status` roghnach agus `match` roghnach ag gach riail (fotheaghrán simplí cás-neamhíogair den téacs earráide, riamh RegExp, mar sin ní féidir é a chur faoi deara ReDoS), agus ní mór ceann amháin den dá cheann ar a laghad a shocrú. Nuair a leagtar an dá tá siad AND-ed; meaitseálann réimse fágtha ar lár rud ar bith, mar sin meaitseálann `{match: "insufficient_quota"}` aon stádas a iompraíonn an cód sin. Bhuaigh an chéad riail meaitseála. glacann `cooldownMs` suas le 30 lá; ar a mhéad 50 riail san iomlán.

**Gabháil-gach réamhshocraithe** (`settings.providerErrorDefaults`, rogha an diúltaithe, socraithe trí `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` le `cooldownMs` ó 1 nóiméad go 30 lá. Ní bhíonn feidhm ag réamhshocrú ach amháin nuair nach bhfuil aon riail oibreora agus aon riail chatalóg ionsuite ag teacht le chéile, agus nuair nach mbíonn ach earráidí 402, 403, 408, 429 agus 5xx. Coinníonn earráidí i gcruth iarratais (400, 404, 409, 413, 422) agus 401s lom a láimhseáil féin. Gan aon `reason` follasach , tagann an chúis as an stádas, ar an mbealach céanna a dhéanann `classifyError` é. Is riail oibreora do `hasOperatorRuleForProvider()` í an réamhshocrú a dhearbhú, mar sin tugtar onóir dá `scope` (réamhshocraithe `"connection"`). Is é fuarú éifeachtach réamhshocraithe an ceann is faide dá `cooldownMs` agus leid ath-triail an tsoláthraí féin (`Retry-After`, `x-ratelimit-reset` nó leid athshocraithe sa chorp, an leid céanna a thugann an t-inneall onóracha nuair a bhíonn an socrú nasc-fhuaraithe "bain úsáid as leideanna retry in aghaidh an tsrutha" ar siúl), agus mar sin is féidir le réamhshocrú leid gearr in aghaidh an tsrutha a shíneadh ach gan fíor-athshocrú a ghearradh riamh. Coinníonn riail oibreora sainráite a `cooldownMs` cruinn. Ní sheachnaíonn riail ná réamhshocrú na gardaí nasctha-fuaraithe in `markAccountUnavailable`: ní ghiorraítear fuarú gníomhach níos faide agus ní fhorscríobhtar stádas teirminéil choíche. Is iad na brathadóirí téacs ionsuite a ritheann níos luaithe in `checkFallbackError` (creidmheasanna ídithe, cuóta laethúil, cuntas díghníomhaithe) tosaíocht fós dá gcuid frásaí féin.

**Ní théitear i gcomhairle riamh le bearna aitheanta — `providerRuleRegistry` le haghaidh HTTP 400.** Rangaíonn brainse `checkFallbackError`'s `BAD_REQUEST` stádas 400 go hiomlán trína eagair phatrúin féin (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, etc. i `accountFallback.ts`) agus filleann sé sula sroichfear an brainse `configuredRule`/`getProviderErrorRuleMatch` os a chionn. Tá riail chatalóg ionsuite (nó riail oibreora) le `status: 400` bailí ó thaobh comhréire ach ní dhéanfar é a thine choíche. Ní dhíríonn aon riail atá ann cheana féin ar 400 inniu, agus mar sin ní dhéantar difear — ar aon ní i dtáirgeadh ach ní mór an brainse seo a chur i dteagmháil léi ar dtús le riail 400 sa todhchaí, rud is athrú níos mó ná riail a chur leis (athrangaíonn sé 400 do gach soláthraí atá ag brath cheana féin ar an iompar patrún-eagar) agus tá sé as an scóip le haghaidh breisiú riail aon-soláthraí.

### Ag cur geata nua cuóta-meallta leis

1. Cláraigh eagar rialacha amháin in `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Coinnigh `textMarkers` soláthraí-sonrach; Ná athúsáid frásaí cineálacha Béarla a imbhuaileann le `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) riamh.
2. Roghnaigh go roghnach rialacha aicmithe a chlárú in `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) chun an raon ceart glasála a phiocadh (`connection` le haghaidh cuóta ar fud an chuntais, `model` le haghaidh earráidí in aghaidh na samhla). Ní thiocfaidh an chéim seo i bhfeidhm ach amháin i dtáirgeadh do sholáthraithe a dteastaíonn téacs iomlán na hearráide de réir rialacha (marcóirí coirp): cuir an t-aitheantas soláthraí le `FULL_TEXT_RULE_PROVIDERS` sa chomhad céanna — ar shlí eile ní bhfaighidh `checkFallbackError` ach an riail leis an earráid struchtúrtha `{code, type}` agus ní bheidh riail comhlacht-téacs mar aon le trácht beo choíche. Ní bhíonn an rogha seo de dhíth ar rialacha a mheaitseálann go hiomlán ar `status`/`headers` (cosúil le Opencode nó Minimax). Ar leithligh, má dhearbhaíonn an riail `scope: "connection"` agus an rún atá ann ná fuarú iarbhír ar fud an cheangail móide scipeáil teaglama aon-iarratais (ní hamháin lipéad faisnéise), cuir an t-aitheantas soláthraí go `HONORS_RULE_LOCK_SCOPE_PROVIDERS` sa chomhad céanna — is é seo an méid geataí tomhaltas `isAgentrouterConnectionQuotaScope()` -style i `markAccountUnavailable()` (`src/sse/services/auth.ts`) agus `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); gan é, sreabhann `scope` trí `fallbackResult.ruleScope` fós ach ní fheidhmíonn aon rud air.
3. Cuir leis tástálacha aonaid a léiríonn `tests/unit/upstream-status-restatement.test.ts` agus `tests/unit/agentrouter-error-rules.test.ts` (lena n-áirítear na gardaí neamhbhuan / neamh-chreidmheasa sceite, agus — má tá an liosta ceadaithe de dhíth ar an soláthraí — cuireann tástáil ag dearbhú `resolveRuleMatchBody()` an téacs iomlán ar ais don soláthraí sin amháin).

Níl gá le hathruithe ar `chatCore.ts`, `classifyError`, nó teaglama.

#### Glas le buicéad ag dul amach (#10880)

Déileáiltear le soláthraithe i `EGRESS_BUCKETED_LOCK_PROVIDERS` (teaghlach opencode) mar IP-buicéadaithe in aghaidh an tsrutha (tá an ciseal saor ó chóid oscailte le IP-buicéad, ní le buicéad cuntais — féach #9611): a status-429 classified `quota_exhausted`** nó** Fuaraíonn `rate_limit_exceeded` gach nasc teaghlaigh-cheadaithe a bhfuil a n-imeacht dheireanach aitheanta IP ag teacht leis na naisc a dteipeann orthu, sular féidir leis an rothlú iad a thriail — ag seachaint glaonna in aghaidh srutha ráthaithe-teipthe N-1 (an cruth céanna le #10460/#10525). tá `rate_limit_exceeded` san áireamh d’aon ghnó: ar an gcosán `markAccountUnavailable` ní réitíonn na rialacha a bhaineann go sonrach le opencode riamh (ní thugtar headers/body do `checkFallbackError`, níl an cód oscailte in `FULL_TEXT_RULE_PROVIDERS`), mar sin déantar 429 a iompraíonn a chorp an téacs síntiús-cuóta ("teorainn úsáide míosúil sroichte") a rangú mar `quota_exhausted` de réir an chuóta-théacs a thagann ar ais (`buildSubscriptionQuotaFallback`, `accountFallback.ts` mar riail faoi `status_429` riamh) — Rangaíonn 429 gan chuóta-téacs (srianadh gnáthráta) tríd an riail `status_429` mar `rate_limit_exceeded` agus fós fuaraíonn sé an teaghlach IP síos. Do sholáthraí ceadaithe is ionann teorainn ráta IP-buicéadaithe agus cuóta ídithe. Teorainneacha macánta:

- **Dea-iarracht** : réitíonn an glas an `egress_ip` is déanaí ar a dtugtar an nasc ó `proxy_logs` (fuinneog 24h, sioncrónach, gan taisce). Taisce fuar (níor scrúdaíodh dul amach IP ) nó gan aon ró → tá an nasc atá ag teip fós fuaraithe ag an mbrainse (taifeadta mar atá inniu), níl ach aon deartháir nó deirfiúr faoi ghlas.
- **Ná teirminéal riamh** : is fuinneog chuóta athnuachana é an fuarú (`testStatus: "unavailable"`); ní dhíorthaítear staid bhuan riamh ó chomhartha leibhéal IP. naisc `disableCooling` skip an brainse go hiomlán.
- **Cuir glas ar athruithe gráinneachta don teaghlach atá ceadaithe** : is athrú scóip é seo, ní hamháin leas iomlán a bhaint as sibling. is soláthraí `passthroughModels` é opencode, mar sin roimh an bhrainse seo tháirg 429 frithdhúnadh per-MODEL; Táirgeann sé anois nasc fuarú — lena n-áirítear d'oibreoir a ritheann nasc amháin gan aon deartháir nó deirfiúr ar bith. Is é sin an gráinneacht a dhearbhaíonn an tábla rialacha opencode ceart cheana féin (`scope: "connection"`, `providerErrorRules.ts`) , níor tugadh an onóir dó go dtí seo toisc nach bhfuil an opencode in `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Scríobhann an brainse fuarú + `backoffLevel` an nasc a theipeann air féin, ag léiriú an bhrainse gníomhaire nasc-scóipeála, agus filleann — an bloc in aghaidh an mhúnla agus ní shroichtear an cosán cineálach thíos riamh.
- **Teaglama san áireamh** : cosúil leis an brainse agentrouter, déanann an raon feidhme neamhaird d'aon ghnó ar an íosghrádú `persistUnavailableState`/`isCombo` tá feidhm ag glaoiteoir teaglama ar 429. Níl frithdhúnadh in aghaidh an mhúnla mar fhoirm níos laige den raon feidhme seo, is é an t-aonad mícheart é: ní deir sé rud ar bith faoin IP ídithe, mar sin coinníonn an uainíocht teaglama glao ráthaithe amháin in aghaidh an deartháir nó deirfiúr.
- **Sábháilteacht deartháireacha** : ní fhorscríobhtar deartháir nó deirfiúr cheana féin (banned/credits_exhausted) nó atá i bhfriothálaí níos faide cheana féin.
- **Liosta ceadaithe eisiach** : is cinneadh sainráite úinéara é leathnú `EGRESS_BUCKETED_LOCK_PROVIDERS` ; gan sreangú cineálach (patrún #10334/#10419). Ceanglaíonn an cheist sibling an cheadliosta céanna seachas é a athrá mar SQL litriúil, agus mar sin ní bheidh aon athrú aonlíne ann dá leathnú.
- **Egress IP rothlú, an dá threo** : tá an fhuinneog cuardaigh (24h) i bhfad níos leithne ná an taisce egress-IP TTL (5 nóiméad), mar sin is é " IP is déanaí ar a dtugtar" an stair, ní an staid reatha. Má rothlaíonn seachfhreastalaí naisc laistigh den fhuinneog féadfaidh an glasáil** chailleann** IP fíorroinnte (is é an IP taifeadta an ceann nua, neamh-ídithe) — agus go siméadrach féadfaidh sé** fionnuar deartháir nó deirfiúr atá tar éis rothlú ó shin** ón IP traochta . Cosnaíonn an dara cás fuinneog fuarúcháin amháin don sibling sin; glactar leis an dá theorainneacha iarrachta is fearr de chuardach bunaithe ar stair.
- **Costas** : dhá scan theoranta de `proxy_logs` (scagtha le fuinneog trí `idx_pl_timestamp`), ag minicíocht 429 amháin. Gan innéacs nua (imirce 134 YAGNI). Tomhaistear é ar chóip DB fíor-thráchta de mhéid measartha; coinníonn cás ard-thréchuir níos mó sraitheanna go comhréireach san fhuinneog chéanna.

---

## Gnéithe Eile Athléimneachta

- **22 straitéis ródaithe** (tosaíocht, ualaithe, robin bhabhta, comhthéacs sealaíochta, fill-first, p2c, randamach, is lú úsáide, costas-optamaithe, athshocrú-eolas, athshocrú-fhuinneog, éaga-an chéad, headroom, cuóta-ualaithe, docht-randamach, uathoibríoch, lkgp, comhthéacs-optamaithe, taisce-optamaithe, comhleá, píblíne, — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **Ródú ar an eolas faoi athshocrú** (v3.8.0) Tugann — tosaíocht do naisc de réir am athshocraithe cuóta.
- **Díghrádú mód cúlra** — iarratas Responses API a théann trí Críochnaithe Comhrá cailleann `background: true` agus a chríochnaíonn go sioncronach, le rabhadh sa loga. Ní thacaíonn soláthraithe a úsáideann an Responses API go díreach leis go fóill: féach [Fabhtcheartú](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Brath teorainn dinimiciúla uirlisí** Tacaíonn — le soláthraithe nuair a shroicheann teorainneacha comhaireamh uirlisí.
- **Cúltaca éigeandála** — arna rialú ag `OMNIROUTE_EMERGENCY_FALLBACK`; is féidir le hoibreoirí é a shárú ó leathanach na mBratach Gné gan atosú. Ní thógann spriocanna teaglama agus tóireadóirí uathoibrithe (tástáil cuntais an deais, an tástáil bheo teaglama, measúnuithe) é riamh, mar sin tuairiscíonn tástáil earráid an chuntais thástáilte féin.

---

## Nuair a bhíonn OmniRoute féin dosroichte

Ritheann an soláthróir scoradán ciorcaid, fuarú nasc, agus frithdhúnadh samhail laistigh den gheata. Mura féidir leis an gcliant an geata a bhaint amach, faigheann sé earráid cheangail. ní féidir le OmniRoute an teip sin a thascradh. Cinneann an cliant ar cheart triail a bhaint as arís agus cén teachtaireacht a thaispeánfar.

theipeann ar OmniRoute go tapa agus ní sheolann sé aon aisfhilleadh uathoibríoch ar thaobh an chliaint. Má sheoltar iarratais díreach chuig soláthraí agus an geata thíos, ní bheadh sé sin ró-fhógartha ar bhuiséid, ar phríomhbheartais, ar ráillí cosanta agus ar logaí iarratas, agus bhilleálfaí cuntas soláthraí an úsáideora féin gan fógra. Chun cliant gan OmniRoute a úsáid , aistrigh go sainráite é:

- Tugann `omniroute config disconnect claude` (nó `codex`) an cliant ar ais chuig a sholáthraí féin. Oibríonn sé leis an ngeata stoptha: ní chuireann sé in eagar ach comhad cumraíochta an chliaint agus athúsáideann sé na cúltacaí in `<DATA_DIR>/backups/<tool>/`.
- Tugann `omniroute config reconnect claude` (nó `codex`) an cliant ar ais go OmniRoute leis na socruithe a shábháiltear agus é ceangailte.

- seiceálann `GET /api/health` beocht gan fíordheimhniú.
- seiceálann `GET /api/health/ping` ullmhacht, lena n-áirítear an bhfreagraíonn an bunachar sonraí.
- Tugann `GET /api/monitoring/health` forbhreathnú sláinte níos doimhne do ghlaoiteoirí fíordheimhnithe.
- `omniroute launch <tool>` probes `/api/monitoring/health` roimh thosú ar an gcliant. Féadann sé geata áitiúil a thosú go huathoibríoch. Le `--no-start`, bíonn `GatewayUnreachable` agus cód scoir `69` mar thoradh ar gheata dosroichte .

Chun cliant a dhínascadh ó OmniRoute, lean [cumraíocht an chliaint ar ais](../guides/UNINSTALL.md#revert-client-configuration).

---

## Dífhabhtú

- Freagraíonn an teaglaim ualaithe le `503 all_targets_cooling_down` (`Retry-After` socraithe, liostaíonn `diagnostics.excluded` gach sprioc le `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → tá an linn cumraithe agus ceangailte, níl ach gach sprioc eisiata ag amadóir athléimneachta; ainmníonn an rabhadh `[COMBO] Weighted selection: every target excluded before dispatch — …` na cúiseanna agus na soicindí atá fágtha. Ciallaíonn `404 no_executable_targets` ón teaglaim chéanna nach raibh aon amadóir athléimneachta i gceist (faic le rith, nó theip ar gach cuntas tástálaí na hinfhaighteachta). Tógtha in `open-sse/services/combo/pinRecovery.ts` ó na heisiaimh a bailíodh in `targetResolution.ts`.
- Gach eochair le haghaidh soláthraí scáinte → seiceáil staid an chuardabhrisithe AGUS `rateLimitedUntil`/`testStatus` gach ceangail.
- Soláthraí eisiata go buan tar éis fhuinneog an athshocraithe → cód ag léamh `state` amh in ionad `getStatus()`/`canExecute()`.
- Theipeann ar eochair amháin, ba cheart go n-oibreodh cinn eile → bíodh togha ag fuarú ceangail seachas an cuardabristeoir.
- Mura dteipeann ach ar mhúnla amháin → bíodh togha ag glasáil múnla seachas fuarú ceangail.
- Ba cheart don staid féintéarnamh a dhéanamh ach ní dhéanann → seiceáil an bhfuil stampa ama sa todhchaí ann + conair léite a athnuachanann an staid éagtha. Éilíonn stádais bhuanacha athruithe láimhe.

---

## Níl fáil ar mhúnla deimhnithe

tá `MODEL_AVAILABILITY_EVIDENCE_ENABLED` múchta de réir réamhshocraithe agus is féidir é a chumasú gan atosú. Baineann sé le naisc OpenAI marthanacha aon-eochair agus naisc chomhoiriúnacha le críochphointe infhíoraithe comhrá in aghaidh an tsrutha nó Freagraí. Caithfidh HTTP 404 sainráite an tsamhail chruinn a seoladh chuig an sruth in aghaidh an tsrutha a shainaithint. Deimhníonn dhá iarratas neamhspleácha laistigh de 24 uair an chloig neamhláithreacht don nasc, athbhreithniú, críochphointe agus samhail sin. Téann an deimhniú in éag 30 lá tar éis an dara breathnóireacht. Glanann freagra rathúil a nglactar leis don raon feidhme céanna é, agus tugann athruithe creidiúnacha nó críochphointí athbhreithniú úr ar an nasc nuashonraithe. Is féidir le tóireoirí an tsamhail a sheiceáil fós, agus ní chuireann a dteipeanna le deimhniú.

Ní scipeann an ródú na spriocanna deimhnithe agus féadann sé nasc nó sprioc teaglama eile a roghnú fós. Mura bhfuil aon sprioc fós incháilithe mar gheall ar asláithreacht dheimhnithe, filleann comhrá díreach `404 model_not_found`. Ní sholáthraíonn an dul in éag `Retry-After` atá os comhair na gcliant. Déantar infheictheacht na catalóige agus gnáthfhuaraithe a bhainistiú ar leithligh.

<a id="runtime-state--agent-quick-reference"></a>

## Tagairt thapa gníomhaire — runtime state

> Ar athraíodh a ionad focal ar fhocal ó `AGENTS.md` → "Resilience Runtime State" (PR #12743) agus mar sin fanann treoir na ngníomhairí faoi bhuiséad comhthéacs 40k. Is é an dearcadh comhdhlúite, aghaidh ar ghníomhairí de na hailt thuas; fanann na hailt uimhrithe mar thagairt iomlán.

Tá trí mheicníocht theip shealadach ghaolmhar ach ar leith OmniRoute. Coinnigh a scóip ar leith nuair a bhíonn iompar ródaithe á dífhabhtú. Féach ar an [léaráid athléimneachta 3-chiseal](../diagrams/exported/resilience-3layers.svg) (foinse: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) le haghaidh sracfhéachaint ar léarscáil.

### Soláthraí Circuit Breaker

**Raon feidhme** : soláthraí iomlán, m.sh. `glm`, `openai`, `anthropic`.

**Cuspóir** : stop a chur le trácht a sheoladh chuig soláthraí a theipeann arís agus arís eile ar an leibhéal upstream/service, mar sin ní mhoillíonn soláthraí míshláintiúil amháin gach iarratas.

**Cur i bhfeidhm** :

- Bunrang: `src/shared/utils/circuitBreaker.ts`
- Comhrá gate/execution sreangú: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stádas ama rite API: `src/app/api/monitoring/health/route.ts`
- Cumhdaigh roinnte: `open-sse/services/accountFallback.ts`
- Tábla stáit fós: `domain_circuit_breakers`

**Stáit** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: ceadaítear gnáththrácht.
- `DEGRADED`: theip ar bhanna luathrabhaidh — an tairseach díghrádaithe ach ní raibh an tairseach briste fós; sreabhann an trácht go fóill, taispeánann daais an rabhadh. Tugann tástáil bhailí naisc nó fuinneog chiúin gan teip nua ar ais go `CLOSED` (tá an fhuinneog ag `docs/architecture/RESILIENCE_GUIDE.md` ).
- `OPEN`: tá an soláthraí bactha go sealadach; faigheann glaoiteoirí freagra oscailte-chiorcad-soláthraí nó scipeanna ródaithe teaglama chuig sprioc eile.
- `HALF_OPEN`: tá teorainn ama athshocraithe caite; iarratas taiscéalaíochta a cheadú. Rath Dúnann an breaker, teip osclaíonn sé arís.

**Réamhshocruithe** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, arna gcaitheamh trí `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` i `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` i `src/sse/handlers/chatHelpers.ts`). Ritheann an briseoir soláthróir uile ar `circuitBreakerThreshold` / `circuitBreakerReset`:

| Próifíl     | díghrádaíonn ag | osclaíonn ag (`circuitBreakerThreshold`) | athshocrú (`circuitBreakerReset`) |
| ----------- | --------------: | ---------------------------------------: | --------------------------------: |
| OAuth       |             `5` |                                      `8` |                             `60s` |
| eochair API |             `7` |                                     `12` |                             `30s` |

Tá próifíl `local` ( teipeanna `2` / `15s`) ann freisin i `PROVIDER_PROFILES`, ach níl sé sreangaithe isteach sa bhriseadh: ní ghlacann `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) ach `oauth` nó `apikey`, agus cuireann `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ar ais ceann den dá cheann sin (faigh soláthraithe neamhchláraithe `apikey`).

Sainmhíníonn `PROVIDER_PROFILES` freisin `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min ) agus `providerCooldownMs` (5/10/1 min ) — OAuth/API key/local, áit a bhfuil na luachanna áitiúla támh ar an gcúis chéanna thuas: tá na luachanna seo** geata fuinneoige an tsoláthraí domhanda rogha an diúltaithe Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, réamhshocraithe as) — ní áirítear iontráil ar leibhéal an tsoláthraí i `open-sse/services/providerCooldownTracker.ts` ach mar fhuarú tar éis teipeanna `providerFailureThreshold` taobh istigh de `providerFailureWindowMs`, agus ansin fuaraíonn sé le haghaidh `providerCooldownMs`. Tá siad NOT tairseacha an scoradáin beo — ná bí ag súil leo ag súil le hiompar briste. Is féidir gach réamhshocrú a shárú trí na `OMNIROUTE_PROVIDER_BREAKER_*` agus `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; tá an tábla tagartha cruinn-ama rite ina chónaí in `docs/architecture/RESILIENCE_GUIDE.md`.

Níor cheart ach stádas teipe ar leibhéal an tsoláthraí a thurais ar an soláthróir:

```ts
(408, 500, 502, 503, 504);
```

Ná turas ar an scoradán soláthraí uile le haghaidh gnáth-earráidí account/key/model mar an chuid is mó cásanna `401`, `403`, nó `429`. Is le fuascailt cheangail nó frithdhúnadh samhail a bhaineann na cinn sin de ghnáth. Ba cheart go mbeadh soláthraí cineálach API-eochair `403` in-aisghabhála mura rangaítear é mar earráid teirminéil provider/account.

Úsáideann an scoradán aisghabháil leisciúil, ní lasc ama cúlra. Nuair a théann `OPEN` in éag, léann cosúil le `getStatus()`, `canExecute()`, agus `getRetryAfterMs()` an stát a athnuachan go `HALF_OPEN`, mar sin ní choinníonn dashboards agus tógálaithe iarrthóra teaglama ag eisiamh soláthraí atá imithe in éag go deo.

### Ceangal Fuarú

**Raon feidhme** : soláthraí amháin connection/account/key.

**Cuspóir** : scipeáil droch key/account amháin go sealadach agus ligean do naisc eile don soláthraí céanna leanúint ar aghaidh ag freastal ar iarratais.

**Cur i bhfeidhm** :

- cosán Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Cuntas selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Ríomh fuarú: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Socruithe: `src/lib/resilience/settings.ts`

Réimsí tábhachtacha ar naisc soláthraí:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Le linn roghnú an chuntais, ní dhéantar nasc a dhéanamh agus:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Bíonn na fuaráin leisciúil freisin: nuair a bhíonn `rateLimitedUntil` san am atá caite, éiríonn an nasc incháilithe arís. Ar úsáid rathúil, glanann `clearAccountError()` `testStatus`, `rateLimitedUntil`, réimsí earráide, agus `backoffLevel`.

Iompar réamhshocraithe um chúngú nasc:

- fuarú bonn OAuth : `5s`.
- Fuarú bonn eochair API: `3s`.
- Ba cheart gurbh fhearr le API-eochair `429` leideanna atriail in aghaidh an tsrutha (`Retry-After`, athshocraigh ceanntásca, nó téacs athshocraithe in-parseáilte) nuair atá siad ar fáil.
- Úsáideann teipeanna in-aisghabhála arís agus arís eile cúlú easpónantúil:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Coscann an garda tréada frith-thundering teipeanna comhthráthacha ar an nasc céanna ó shíneadh arís agus arís eile ar an fuarú nó méadú dúbailte `backoffLevel`.

Ní fuascailtí iad stáit chríochfoirt. Tá sé beartaithe go bhfanfaidh `banned`, `expired` (a thagann chun bheith ina teirminéal ach amháin tar éis a theorannú credentials/settings trí `EXPIRED_RETRY_MAX`) agus go dtí go n-athshocróidh `credits_exhausted` iad. Ná scríobh stáit teirminéil le staid neamhbhuan fuarúcháin.

### Frithdhúnadh Múnla

**Raon feidhme** : soláthraí + nasc + samhail.

**Cuspóir** : seachain nasc iomlán a dhíchumasú nuair nach bhfuil ach múnla amháin ar fáil nó nuair nach bhfuil ach cuóta teoranta don nasc sin.

Samplaí:

- Soláthraithe cuóta in aghaidh an mhúnla ag filleadh `429`.
- Soláthraithe áitiúla ag filleadh `404` do mhúnla amháin atá in easnamh.
- Teipeanna ar chead mode/model a bhaineann go sonrach le soláthraí ar nós modhanna Grok roghnaithe.

Cónaíonn frithdhúnadh múnla i `open-sse/services/accountFallback.ts` agus ligeann sé don nasc céanna leanúint ar aghaidh ag freastal ar mhúnlaí eile.

### Treoir Dífhabhtaithe

- Má dhéantar na heochracha go léir do sholáthraí a dhíbirt, déan iniúchadh ar staid bhriste an tsoláthraí agus ar `rateLimitedUntil`/`testStatus`.
- Má dhealraíonn sé go bhfuil soláthraí eisiata go buan tar éis na fuinneoige athshocraithe, seiceáil an bhfuil an cód ag léamh amh `state` seachas `getStatus()`/`canExecute()` a úsáid.
- Má theipeann ar eochair soláthraí amháin ach gur cheart go n-oibreoidh cinn eile, b'fhearr le fuarú nasc thar an soláthróir.
- Mura dteipeann ach ar shamhail amháin, b’fhearr le frithdhúnadh na samhla seachas fuarú nasc.
- Más rud é gur cheart do stát é féin a ghnóthú, ba cheart go mbeadh teorainn ama timestamp/reset aige amach anseo agus cosán léite a athnuachan staid atá imithe in éag. Teastaíonn athruithe láimhe nó cumraíochta le haghaidh stádas buan.

---

## Méarlorgú TLS & Rúndacht

Tá an rúndacht shonrach don tsoláthraí (JA3/JA4, CCH, doiléirú) doiciméadaithe ar leithligh — féach `docs/security/STEALTH_GUIDE.md` (git; ní chuirtear san áireamh i `/docs` é).

---

## Tástáil athléimneachta (Céim 8 · Bloc C)

Thar thástálacha aonaid ar loighic na hathléimneachta, cuireann tri thástáil an t-am rite faoi choinníollacha fíor struis/teipe (comhtháthú/oíche iad go léir — ní chuireann aon cheann bac ar PRanna):

| Tástáil       | Cad                                                                                                                                                                                                                            | Rith                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| Chaos         | Insteallann nód upstream bréige moill/athshocrú/am-amuigh/503 fíora; bailíochtaíonn sé go n-osclaíonn an briseoir ciorcaid agus go n-aisghabhann sé, agus go rangúiltear `checkFallbackError` 503 mar chúltaca in-aisghabhtha. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Fás an chairn | ~500 sruth in aghaidh `createSSEStream` faoi `--expose-gc`; teipeann sé má fhásann an carn thar an uasteorainn (garda OOM #3069).                                                                                              | `npm run test:heap`                    |
| k6 soak       | Ualach leanúnach i gcoinne `/api/monitoring/health`; tairseacha p95/earráide.                                                                                                                                                  | `k6 run tests/load/k6-soak.js` (oíche) |

Comhordaithe ag `.github/workflows/nightly-resilience.yml` (cron + seoladh láimhe). Sa `test:integration` réamhshocraithe, scipeálann an chaos agus an carn iad féin (gan `RUN_CHAOS_INT`/`--expose-gc`).

---

## Féach freisin

- [Treoir Ailtireachta](./ARCHITECTURE.md) — Ailtireacht agus inmheánaigh an chórais
- [Treoir Úsáideora](../guides/USER_GUIDE.md) — Soláthraithe, teaglama, comhtháthú CLI
- [Inneall Auto-Combo](../routing/AUTO-COMBO.md) — Scóráil 16-fachtóir, pacáistí mód
