# Resilience Guide (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute మూడు విభిన్నమైన కానీ సంబంధిత స్థితిస్థాపకత విధానాలను కలిగి ఉంది. ప్రతిదానికి భిన్నమైన పరిధి మరియు ప్రయోజనం ఉంటుంది. రూటింగ్ ప్రవర్తనను డీబగ్ చేస్తున్నప్పుడు వాటిని వేరుగా ఉంచండి.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> మూలం: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **రెసిలెన్స్ టోగుల్ల కోసం Env-vs-డ్యాష్బోర్డ్ ప్రాధాన్యత.** ఎన్విరాన్మెంట్ — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — నుండి సీడ్ చేయబడిన ఆప్ట్-ఇన్ రెసిలెన్స్ _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`)ని మాత్రమే సరఫరా చేస్తుంది. ఒక బూలియన్ `resilienceSettings` (డ్యాష్బోర్డ్ →** సెట్టింగులు → స్థితిస్థాపకత** / `PATCH /api/resilience`, `key_value` లో నిల్వ చేయబడింది ) env విలువపై గెలుస్తుంది: సాధారణీకరణ (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) నిల్వ చేయబడిన బూలియన్ను ఉనికిలో ఉంచుతుంది. డ్యాష్బోర్డ్ ఇప్పటికే `false` ని సేవ్ చేసిన డిప్లాయ్మెంట్లో అటువంటి env varని `true` కి సెట్ చేయడం వలన ఏదీ మారదు — టోగుల్ ఇన్ని తిప్పండి** సెట్టింగులు → స్థితిస్థాపకత** (లేదా నిల్వ చేసిన ఫీల్డ్ను క్లియర్ చేయండి) బదులుగా.

## 1. ప్రొవైడర్ సర్క్యూట్ బ్రేకర్

**పరిధి:** మొత్తం ప్రొవైడర్ (ఉదా, `glm`, `openai`, `anthropic`).

**ప్రయోజనం:** upstream/service స్థాయిలో పదే పదే విఫలమవుతున్న ప్రొవైడర్కి ట్రాఫిక్ను పంపడాన్ని ఆపివేయండి.

**అమలు:**

- కోర్ క్లాస్: `src/shared/utils/circuitBreaker.ts`
- వైరింగ్: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- స్థితి API: `GET /api/monitoring/health`
- రీసెట్ API: `POST /api/resilience/reset`
- రేపర్లు: `open-sse/services/accountFallback.ts`
- DB పట్టిక: `domain_circuit_breakers`

**రాష్ట్రాలు:**

- `CLOSED` — సాధారణ ట్రాఫిక్ అనుమతించబడుతుంది
- `DEGRADED` — ట్రాఫిక్ ఇప్పటికీ అనుమతించబడింది, కానీ ఎలివేటెడ్ ప్రొవైడర్ వైఫల్యాలు ట్రాక్ చేయబడుతున్నాయి; `CLOSED` కి తగినంత విజయాలు, చెల్లుబాటు అయ్యే కనెక్షన్ పరీక్షపై లేదా చివరి వైఫల్య రకం (దాని `cooldownByKind` విలువ, లేకపోతే `resetTimeout`, × `maxBackoffMultiplier`, కనీసం ఒక కూల్డౌన్) కోసం ఎక్కువ కాలం `OPEN` హోల్డ్ తర్వాత కొత్త వైఫల్యం లేకుండా తిరిగి వస్తుంది
- `OPEN` — ప్రొవైడర్ తాత్కాలికంగా బ్లాక్ చేయబడింది; కాంబో రూటింగ్ దానిని దాటవేస్తుంది
- `HALF_OPEN` — రీసెట్ గడువు ముగిసింది; విచారణ అభ్యర్థన అనుమతించబడింది

**కాన్ఫిగర్ చేయదగిన డిఫాల్ట్లు (`open-sse/config/constants.ts`, డాష్బోర్డ్ → సెట్టింగ్లు → రెసిలెన్స్లో బహిర్గతం):**

| తరగతి  | వద్ద దిగజారింది | వద్ద తెరవబడుతుంది | గడువు ముగిసింది |
| ----- | ---------- | -------------- | ------------ |
| OAuth | 5 వైఫల్యాలు   | 8 వైఫల్యాలు       | 60లు         |
| API-కీ | 7 వైఫల్యాలు   | 12 వైఫల్యాలు      | 30సె          |

ప్రొవైడర్ `DEGRADED` లోకి ప్రవేశించినప్పుడు`degradationThreshold` నియంత్రిస్తుంది; `failureThreshold` తెరిచినప్పుడు మరియు దాటవేయబడినప్పుడు నియంత్రిస్తుంది. `PROVIDER_PROFILES.local` (2 వైఫల్యాలు / 15లు) `open-sse/config/constants.ts` లో నిర్వచించబడింది కానీ** ఇంకా వైర్ చేయలేదు** : `getProviderCategory()` `oauth` లేదా `apikey` మాత్రమే అందిస్తుంది, కాబట్టి స్థానిక ప్రొవైడర్లు OAuth లేదా API-కీ ప్రొఫైల్ని ఉపయోగిస్తారు.

**ట్రిప్ కోడ్లు:** ప్రొవైడర్-స్థాయి స్థితిగతులు మాత్రమే `[408, 500, 502, 503, 504]`. ఖాతా-స్థాయి లోపాల కోసం NOT ట్రిప్ చేయండి (చాలా 401/403/429 — కూల్డౌన్ లేదా లాకౌట్కు చెందినవి).

**సోమరితనం రికవరీ:** `OPEN` గడువు ముగిసినప్పుడు, `getStatus()`, `canExecute()`, `getRetryAfterMs()` స్థితిని `HALF_OPEN` కి రిఫ్రెష్ చేయండి. అదే రీడ్లు (మరియు తదుపరి వైఫల్యం) పాత `DEGRADED` తిరిగి `CLOSED` కి క్షీణింపజేస్తుంది. నేపథ్య టైమర్ అవసరం లేదు.

---

### ఎంపిక గ్లోబల్ ప్రొవైడర్ కూల్డౌన్ (విండో గేట్)

నాల్గవది,** ఎంపిక** పొర (`PROVIDER_COOLDOWN_ENABLED`, డిఫాల్ట్** ఆఫ్** ) `open-sse/services/providerCooldownTracker.ts` లో విఫలమైన ప్రొవైడర్ల యొక్క క్రాస్-రిక్వెస్ట్ మెమరీని ఉంచుతుంది, కాంబో టార్గెట్ రిజల్యూషన్ ద్వారా సంప్రదించబడుతుంది కాబట్టి వరుసగా కాంబో రిక్వెస్ట్లు విఫలమైన ప్రొవైడర్ను తిరిగి నడవడం ఆపివేస్తుంది. ప్రొవైడర్-స్థాయి ఎంట్రీలు `PROVIDER_PROFILES` విండో గేట్ను గౌరవిస్తాయి:

| ప్రొఫైల్  | తర్వాత ప్రయాణాలు (`providerFailureThreshold`) | లోపల (`providerFailureWindowMs`) | (`providerCooldownMs`) కోసం చల్లబరుస్తుంది |
| ----- | ---------------------------------------: | ------------------------------: | -------------------------------------: |
| OAuth |                                     `10` |                         `15min` |                                 `5min` |
| API కీ |                                     `15` |                         `30min` |                                `10min` |

థ్రెషోల్డ్ దిగువన ప్రొవైడర్ ఉన్నారు** కాదు** శీతలీకరణగా పరిగణించబడుతుంది; ఒక విజయం విండోను క్లియర్ చేస్తుంది. కనెక్షన్-స్థాయి ఎంట్రీలు (`provider:connectionId`) బదులుగా ఎక్స్పోనెన్షియల్ `minRetryCooldownMs → maxRetryCooldownMs` బ్యాక్ఆఫ్ను ఉంచుతాయి. ఓవర్రైడ్లు: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. రిగ్రెషన్ గార్డ్: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. కనెక్షన్ కూల్డౌన్

**పరిధి:** ఒకే ప్రొవైడర్ connection/account/key.

**ప్రయోజనం:** అదే ప్రొవైడర్కి సంబంధించిన ఇతర కనెక్షన్లు అందిస్తూనే ఉండగా, ఒక చెడ్డ కీని దాటవేయండి.

**అమలు:**

- అందుబాటులో లేదని గుర్తు పెట్టండి: `src/sse/services/auth.ts::markAccountUnavailable()`
- ఎంపిక: అదే ఫైల్లో `getProviderCredentials*`
- కూల్డౌన్ కాల్క్: `open-sse/services/accountFallback.ts::checkFallbackError()`
- సెట్టింగ్లు: `src/lib/resilience/settings.ts`

**ఒక్కో కనెక్షన్కి ఫీల్డ్లు:**

- కూల్డౌన్ గడువు ముగిసే వరకు`rateLimitedUntil` — టైమ్స్టాంప్
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ఎక్స్పోనెన్షియల్ బ్యాక్ఆఫ్ కౌంటర్

**డిఫాల్ట్ కూల్డౌన్లు:**

- OAuth బేస్: 5సె
- API-కీ బేస్: 3సె
- API-కీ 429: అప్స్ట్రీమ్ `Retry-After`/ రీసెట్ headers/parseable రీసెట్ టెక్స్ట్ను ఇష్టపడుతుంది
- బ్యాక్ఆఫ్: `baseCooldownMs * 2 ** failureIndex`

**ప్రతి ప్రొవైడర్ మళ్లీ ప్రయత్నించడం ఆలస్యం.** ప్రొవైడర్ వివరాల పేజీలో a** ఆలస్యం మళ్లీ ప్రయత్నించండి** ఎంచుకోండి (ఆటో, 15సె నుండి 1గం వరకు). ఇది `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` ద్వారా) ఆదా చేస్తుంది. రేటు-పరిమితి లోపం అప్స్ట్రీమ్ మళ్లీ ప్రయత్నించే సూచనను కలిగి ఉండనప్పుడు, ఆ విలువ ప్రొవైడర్ కోసం స్కేల్ చేసిన బ్యాక్ఆఫ్ను భర్తీ చేస్తుంది మరియు `backoffLevel` 0 (`open-sse/services/rotationConfig.ts::overrideFor`)కి రీసెట్ చేస్తుంది. రేట్-పరిమిత ఎర్రర్కు ప్రాధాన్యత, ముందుగా అత్యధికం: అప్స్ట్రీమ్ పునఃప్రయత్న సూచన, ఆపై ప్రతి-కనెక్షన్ `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, ఆపై ప్రతి-ప్రదాత పునఃప్రయత్నం ఆలస్యం, ఆపై env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, ఆపై స్కేల్ చేయబడిన బ్యాక్ఆఫ్. ఫీల్డ్ను ఆటో తీసివేస్తుంది. ఇది రేటు-పరిమితి కారణాన్ని మాత్రమే ప్రభావితం చేస్తుంది, ఎప్పుడూ టెర్మినల్ స్టేట్లను ప్రభావితం చేస్తుంది.

**ప్రతి ప్రొవైడర్కి అంతర్గత `Retry-After` సీలింగ్.** ఒక ఐచ్ఛిక `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (పూర్ణాంకం, 1–2592000, `PATCH /api/resilience`, డిఫాల్ట్గా ఖాళీ) అప్స్ట్రీమ్ `Retry-After` హెడర్ నుండి వచ్చే NEW అంతర్గత నిరీక్షణను పరిమితం చేస్తుంది: `checkFallbackError()` లోని connection/model కూల్డౌన్ , స్ట్రీమింగ్ మరియు నాన్-స్ట్రీమింగ్ ఎర్రర్ పాత్ల ద్వారా చదవబడిన అంతర్గత నిరీక్షణ (`internalRetryAfterMs` Codex pause కూల్డౌన్ పాత్లు), ఇది `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) వలె ప్రభావవంతమైన ప్రొఫైల్లోకి పరిష్కరిస్తుంది. నియమాలు:

- సెట్టింగ్ సేవ్ చేయబడిన తర్వాత సృష్టించబడిన నిరీక్షణలు మాత్రమే మూసివేయబడతాయి; ఇప్పటికే నిల్వ చేయబడిన కూల్డౌన్లు వాటి అసలు సమయానికి ముగుస్తాయి.
- సీలింగ్ సెట్తో, `Retry-After` ఖచ్చితంగా చదవబడుతుంది: సానుకూల మొత్తం సెకన్లు లేదా భవిష్యత్తు HTTP తేదీ. `60junk`, `-1`, `0`, `1.5` మరియు గడువు ముగిసిన తేదీలు విస్మరించబడతాయి మరియు చెల్లుబాటు అయ్యే `X-RateLimit-Reset` ఇప్పటికీ దాని అసలు వ్యవధితో వర్తిస్తుంది (ఇది ఎప్పుడూ క్యాప్ చేయబడదు).
- స్పష్టమైన నియమ కూల్డౌన్లు, రోజువారీ (TPD), వారంవారీ మరియు సెషన్ కోటా పాత్లు, శరీరం/`RetryInfo` సూచనలు మరియు సింథటిక్ గేట్వే పునఃస్థాపన వారి స్వంత గడువులను ఉంచుతాయి.
- క్లయింట్లకు తిరిగి పంపబడిన `Retry-After` స్ట్రీమింగ్ మరియు స్ట్రీమింగ్ కాని ఎర్రర్లలో విలువతో లేదా లేకుండా ఈ సెట్టింగ్ ద్వారా క్యాప్ చేయబడదు: ఇది అప్స్ట్రీమ్ పంపిన విధంగానే ఉంటుంది, కేవలం `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- విలువ లేని ప్రొవైడర్ మునుపటి ప్రవర్తనను ఖచ్చితంగా ఉంచుతుంది. ఫీచర్ ఫ్లాగ్ లేదు.

**యాంటీ థండరింగ్-హెర్డ్ గార్డ్:** కూల్డౌన్ లేదా డబుల్ ఇంక్రిమెంటింగ్ `backoffLevel` నుండి ఏకకాల వైఫల్యాలను నిరోధిస్తుంది.

**కాన్కరెన్సీ-పరిమితి 429లు బ్యాక్ఆఫ్ నిచ్చెన ఎక్కవు.** ఒక `429` శరీరం ఏకకాల పరిమితిని ("చాలా ఎక్కువ ఉమ్మడి అభ్యర్థనలు", "ఏకకాలిక పరిమితి", "సమాంతర అభ్యర్థన పరిమితి", GLM `并发数过高`) నివేదిస్తుంది అంటే ఖాతా ఆరోగ్యంగా ఉంది కానీ బిజీగా ఉంది. `checkFallbackError()` రీటర్న్ `concurrency_limited` ని తిరిగి ఇస్తుంది: ఇప్పుడు తదుపరి కనెక్షన్కి విఫలమవుతుంది, స్థిరమైన `CONCURRENCY_LIMIT_COOLDOWN_MS` (1సె) లేదా అప్స్ట్రీమ్ రీట్రీ సూచన కోసం దీన్ని చల్లబరుస్తుంది, `backoffLevel` మార్చకుండా ఉంచండి మరియు `skipProviderBreaker` సెట్ చేయండి. స్పష్టమైన కోటా విభాగం ఇప్పటికీ గెలుస్తుంది, కాబట్టి కోటా నమూనాతో సరిపోలిన శరీరం కూడా కోటా తీర్పులో కొనసాగుతుంది. గుర్తింపు: `src/shared/utils/classify429.ts` లో `looksLikeConcurrencyLimit()` ; తీర్పు: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (బ్రేకర్స్ `FailureKind`) మారదు మరియు ఇప్పటికీ ఈ బాడీల కోసం `rate_limit` చదువుతుంది.

**స్ట్రీమ్ కంటెంట్ స్టాల్స్ ఖాతాను చల్లబరచవు.** కంటెంట్-స్టాల్ వాచ్డాగ్ (`open-sse/utils/streamHandler.ts`) సరైన సమయంలో మోడల్ అవుట్పుట్ పంపని స్ట్రీమ్ను వదిలివేసినప్పుడు, `markAccountUnavailable()` కనెక్షన్లో ఎర్రర్ను రికార్డ్ చేస్తుంది కానీ కూల్డౌన్ సెట్ చేయదు: స్టాల్ ఆ అభ్యర్థనకు చెందినది, చాలా తరచుగా అవుట్పుట్ లేకుండా సుదీర్ఘ రీజనింగ్ టర్న్ ఉంటుంది. ఆపరేటర్లు `resilienceSettings.streamStallCooldown.enabled` (డిఫాల్ట్ `false`)తో తిరిగి ఎంచుకోవచ్చు.

**`p2c` ఖాతా ఎంపిక కోసం ఆప్ట్-ఇన్ లేటెన్సీ సిగ్నల్.** ప్రతి పంపిన ప్రయత్నం దాని సమయం-నుండి-మొదటి-బైట్ మరియు ప్రతి కనెక్షన్కు (మరియు ప్రతి కనెక్షన్ + మోడల్కు) ఇన్-మెమరీ రోలింగ్ విండోలో ఫలితాన్ని నమోదు చేస్తుంది: చివరి 20 నమూనాలు 15 నిమిషాలలోపు (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` నుండి `src/sse/handlers/chatHelpers.ts` లో రికార్డ్ చేయబడింది). `resilienceSettings.p2cLatency.weight` `0` కంటే ఎక్కువగా ఉన్నప్పుడు (పరిధి 0-20, డిఫాల్ట్ `0` = ఆఫ్), `src/sse/services/auth.ts` లోని `compareP2CConnections()` జతలోని ప్రతి అభ్యర్థికి `weight` పాయింట్లను జోడిస్తుంది. అందులో సగం వేగవంతమైన అభ్యర్థికి (రెండుసార్లు నెమ్మదిగా పూర్తి సగం తీసుకుంటుంది) మరియు సగం రోలింగ్ ఎర్రర్ రేట్కు నిష్పత్తిగా జాప్యం నుండి వస్తుంది. ఇద్దరు అభ్యర్థులు కనీసం 3 నమూనాలను కలిగి ఉన్నప్పుడు మాత్రమే ఈ పదం వర్తిస్తుంది, కాబట్టి కొత్త ఖాతాలకు జరిమానా విధించబడదు మరియు దాని సీలింగ్ కోటా-బ్లాక్ చేయబడిన మరియు కోటా-అయిపోయిన పెనాల్టీల కంటే తక్కువగా ఉంటుంది. ఆ నియమం అంటే స్లో ఖాతా ఎప్పుడూ ప్రయత్నించని దానితో సంబంధాలను గెలుస్తుంది, కాబట్టి ప్రయత్నించనిది దాని మొదటి నమూనాలను పొందదు. `p2cLatency.oneSidedFloorMs` (పరిధి 0-600000, డిఫాల్ట్ `0` = ఆఫ్) ఏకపక్ష పోలికను ఎంచుకుంటుంది: ఒక అభ్యర్థి మాత్రమే 3 నమూనాలను కలిగి ఉన్నప్పుడు, దాని సగటు TTFB ఫ్లోర్కు ఎగువన ఉంటే, అది నేలపై (రెండుసార్లు ఫ్లోర్ పూర్తి సగం తీసుకుంటుంది), దాని లోపం-రేటు సగానికిపైగా ఉంటే అది జాప్యం పెనాల్టీని తీసుకుంటుంది. ప్రయత్నించని అభ్యర్థికి ఎప్పుడూ జరిమానా విధించబడదు. ఇది దాని స్వంత సర్క్యూట్ను జోడించదు: విఫలమైన ఖాతాలు ఇప్పటికీ కూల్డౌన్, లాకౌట్ మరియు బ్రేకర్ లేయర్ల ద్వారా నిర్వహించబడతాయి. వన్-సైడ్ ఫ్లోర్ను జోడించడానికి `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` లేదా `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` తో సెట్ చేయండి.

**రీజనింగ్ ఫ్రేమ్లు కంటెంట్-స్టాల్ బడ్జెట్ను పునఃప్రారంభించాయి.** ఒక రీజనింగ్ మోడల్ దాని మొదటి కనిపించే టోకెన్కు ముందు నిమిషాల పాటు ఆలోచించగలదు: Claude `thinking_delta` ఫ్రేమ్లను ప్రసారం చేస్తుంది, దీని ఆలోచన వచనం ఖాళీగా ఉండవచ్చు మరియు ప్రతిస్పందనలు API ఒక తార్కిక అంశాన్ని మరొకదానిని ప్రసారం చేస్తుంది. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ఈ ఫ్రేమ్లను గుర్తిస్తుంది మరియు వాచ్డాగ్ టర్న్ను రద్దు చేయడానికి బదులుగా ప్రతిదానిపై దాని బడ్జెట్ను పునఃప్రారంభిస్తుంది. అవి ఇప్పటికీ మోడల్ అవుట్పుట్ కావు, కాబట్టి తార్కికంతో మాత్రమే ముగిసే మలుపు ఇప్పటికీ ఖాళీగా నివేదించబడింది మరియు తార్కికతను ఆపివేసి, హృదయ స్పందనలను మాత్రమే పంపే మలుపు ఇప్పటికీ వాచ్డాగ్ను కదిలిస్తుంది.

ఖాళీ లేని సంతకంతోKiro యొక్క బైనరీ `reasoningContentEvent` ఫ్రేమ్లు ఈ రీజనింగ్ యాక్టివిటీని ఎగ్జిక్యూటర్ ద్వారా ఖాళీ `reasoning_content` డెల్టాగా భద్రపరుస్తాయి. సంతకం ఫార్వార్డ్ చేయబడదు. మెటాడేటా, అసంపూర్ణ ఫ్రేమ్లు మరియు ఖాళీ సంతకాలు కంటెంట్ బడ్జెట్ను పునఃప్రారంభించవు; స్వతంత్ర యాక్టివ్-స్ట్రీమ్ గడువు ముగిసింది మరియు క్లయింట్ రద్దు ఇప్పటికీ వర్తిస్తుంది (`open-sse/executors/kiro/reasoning.ts`).

**టెర్మినల్ స్టేట్స్ (NOT కూల్డౌన్లు):**

- `banned` — నిషేధించబడిన-కీవర్డ్ / ఖాతా-బాన్ గుర్తింపు ద్వారా సెట్ చేయబడింది ( [BAN_DETECTION](../security/BAN_DETECTION.md) చూడండి). అప్స్ట్రీమ్ పర్-రిక్వెస్ట్ తిరస్కరణలు (`request_rejected`, ఉదా Anthropic OAuth 403 "అభ్యర్థన అనుమతించబడదు") దీన్ని ఎప్పుడూ సెట్ చేయలేదు: అవి ఒక్కో కనెక్షన్ మరియు మోడల్కు లెక్కించబడతాయి మరియు `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) వద్ద క్యాప్ చేయబడిన గ్రోయింగ్ కూల్డౌన్తో ఆ మోడల్ను రొటేషన్ నుండి తీసివేయండి లేదా మోడల్ — `open-sse/services/requestRejectedStreak.ts` తెలియనప్పుడు కనెక్షన్ని చల్లబరుస్తుంది.
- `expired` (ఎక్స్పోనెన్షియల్ బ్యాక్ఆఫ్ — తో — `EXPIRED_RETRY_MAX = 3` తిరిగి ప్రయత్నించిన తర్వాత టెర్మినల్కు పరివర్తనాలు ఖాతా శాశ్వతంగా నిష్క్రియం చేయబడే ముందు తాత్కాలిక OAuth లోపాలు స్వీయ-నయం చేయగలవు)
- `credits_exhausted`

ఆధారాలను మార్చే వరకు లేదా ఆపరేటర్ వాటిని రీసెట్ చేసే వరకు ఇవి కొనసాగుతాయి. తాత్కాలిక కూల్డౌన్ స్థితితో టెర్మినల్ స్థితులను ఓవర్రైట్ చేయవద్దు.

**సోమరితనం రికవరీ:** `rateLimitedUntil` గతించినప్పుడు, కనెక్షన్ మళ్లీ అర్హత పొందుతుంది. విజయవంతమైన ఉపయోగంలో, `clearAccountError()` అన్ని ఎర్రర్ ఫీల్డ్లను క్లియర్ చేస్తుంది.

### ప్రతి-కనెక్షన్ కూలింగ్ నిలిపివేత (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ప్రతి తాత్కాలిక వైఫల్యం ద్వారా కనెక్షన్ను రూటబుల్గా ఉంచుతుంది. లోపం ఇప్పటికీ రికార్డ్ చేయబడింది (`lastError`, `errorCode`), కానీ:

- నిరంతర శీతలీకరణ ఎన్నటికీ అంటుకోదు: `src/lib/db/providers.ts` లో `buildMergedConnectionUpdate()` భవిష్యత్ `rateLimitedUntil` పడిపోతుంది, ఒక తాత్కాలిక `testStatus` (`unavailable` / `rate_limited`) మరియు `backoffLevel` ద్వారా `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), వాటిని ఏ రచయిత ఉత్పత్తి చేసినా; `setConnectionRateLimitUntil()` ఒక నో-ఆప్;
- ఫ్లాగ్ను ఎనేబుల్ చేయడం ద్వారా ఇప్పటికే ఉన్న వాటిని క్లియర్ చేస్తుంది మరియు `clearCoolingForOptedOutConnections()` స్టార్టప్లో అటువంటి అడ్డు వరుసలను స్వీప్ చేస్తుంది;
- మోడల్ లాక్అవుట్లు (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex చైల్డ్ (codex/spark) కూల్డౌన్లు, కనెక్షన్-స్కోప్డ్ సర్క్యూట్ బ్రేకర్, కాంబో పర్-కనెక్షన్ కూల్డౌన్ ట్రాకర్, ఖాతా సెమాఫోర్ బ్లాక్ మరియు రేట్-లిమిట్ మేనేజర్ యొక్క అప్స్ట్రీమ్ పాజ్లు అన్నీ రీడ్ `isConnectionCoolingDisabled()`, (`src/lib/db/providers/rateLimit.ts`)

టెర్మినల్ స్టేట్స్ (`banned`, `expired`, `credits_exhausted`, `deactivated`) ఇప్పటికీ కనెక్షన్ను తీసివేస్తుంది మరియు Claude "అదనపు వినియోగాన్ని నిరోధించడం" ఖర్చు గార్డ్ (`lastErrorSource: "extra_usage"`) చేస్తుంది, ఇది శీతలీకరణ కంటే ఆపరేటర్ విధానం. ప్రొవైడర్-వైడ్ మెకానిజమ్స్ (ప్రొవైడర్ సర్క్యూట్ బ్రేకర్, ప్రొవైడర్ కూల్డౌన్ విండో) ప్రభావితం కాలేదు.

### Claude OAuth వినియోగ గోడ: తక్కువ-ప్రాధాన్యత లేన్ + సెషన్-పరిమితి రీసెట్

**పరిధి:** ఒక Claude సబ్స్క్రిప్షన్ (OAuth) కనెక్షన్. రెండు లక్షణాలు ఉన్నాయి** ప్రతి కనెక్షన్కి ఎంపిక** ( `providerSpecificData` లో కనెక్షన్ → Claude విభాగం → `lowPriorityMode` / `autoLimitReset` ని సవరించండి, రెండూ డిఫాల్ట్ ఆఫ్లో ఉన్నాయి) మరియు Claude కోడ్ యొక్క `/low-priority` మరియు `/limit-reset` ఆదేశాలను ప్రతిబింబిస్తాయి ( Claude కోడ్ 2.1.263 నుండి వైర్ కాంట్రాక్ట్ క్యాప్చర్ చేయబడింది).

**అమలు:**

- రాష్ట్ర యంత్రం + ప్రతిస్పందన వర్గీకరణ: `open-sse/services/claudeLowPriority.ts`
- status/claim క్లయింట్ని రీసెట్ చేయండి: `open-sse/services/claudeLimitReset.ts`
- ఎగ్జిక్యూటర్ హుక్ (హెడర్ ఇంజెక్షన్ + అదే-ఖాతా పునఃప్రయత్నం): `open-sse/executors/base.ts::execute()`
- ఎంపిక పట్టుదల: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ట్రిగ్గర్:** 5-గంటల వినియోగ గోడ — a `429` దీని శీర్షికలు `anthropic-ratelimit-unified-status: rejected` కలిగి ఉంటాయి మరియు ఖాతాకు అర్హత ఉన్నప్పుడు, `anthropic-ratelimit-unified-slow-offer: treatment`. ఆ మొదటి గోడ 429కి ముందు ఏమీ పంపబడలేదు; యూనిఫైడ్ హెడర్లు లేకుండా బర్స్ట్ 429 సాధారణ కూల్డౌన్ మార్గం గుండా వెళుతుంది.

**తక్కువ ప్రాధాన్యత గల లేన్** (`lowPriorityMode`):

- గోడ 429లో కార్యనిర్వాహకుడు ఆఫర్ను అంగీకరించి, వెంటనే దాన్ని మళ్లీ ప్రయత్నిస్తాడు** అదే** `anthropic-usage-limit: slow` తో ఖాతా; ప్రకటించిన `anthropic-ratelimit-unified-reset` (+ 60s గ్రేస్) వరకు లేన్ సక్రియంగా ఉంటుంది మరియు ఆ విండోలోని ప్రతి అభ్యర్థన హెడర్ను కలిగి ఉంటుంది. అంతరాయం కలిగించిన 429 ఎప్పుడూ `handleChatCore` చేరుకోదు, కాబట్టి కనెక్షన్** కాదు** కూల్డౌన్లో ఉంచండి మరియు దూరంగా తిప్పబడదు.
- తదుపరి ప్రతిస్పందనలపై`anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` లేన్ను ఉంచండి; `slot_busy` (429) లేదా ఒక `529` సర్వర్ యొక్క `anthropic-ratelimit-unified-slow-retry-after` (డిఫాల్ట్ 20లు, క్లాంప్ 5–600లు, ± 30% జిట్టర్) వేచి ఉండి, మళ్లీ ప్రయత్నించండి, `anthropic-ratelimit-unified-slow-max-wait` (డిఫాల్ట్ 20 నిమి, క్లాంప్ 1 నిమి–6 గం) — దాటి la1 కూల్ఆఫ్ను ముగించి, la1ని బ్లాక్ చేయండి తిరిగి అంగీకారం. అభ్యర్థన యొక్క స్వంత అప్స్ట్రీమ్-ప్రారంభ సమయం ముగిసింది (`resolveFetchStartTimeout`, డిఫాల్ట్గా 10 నిమిషాలు) 5 సెకన్ల మార్జిన్ను మినహాయించి, నిరీక్షణ అదనంగా ఉంటుంది: ఆ పరిమితి లేకుండా 20-నిమిషాల డిఫాల్ట్ గరిష్ట-నిరీక్షణ `max_wait` మించిపోతుంది మరియు `TimeoutError` అంతిమంగా వేచి ఉండదు, అంతిమంగా వేచి ఉండదు + -ఆఫ్.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-విండో రోల్ఓవర్ లేదా `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ఇది ఏదైనా స్థితిపై `extra_usage` గా ముగుస్తుంది, ఎందుకంటే చెల్లించిన ఓవర్రేజ్ ఇప్పుడు గోడను కవర్ చేస్తుంది) లేన్ను ముగించండి; ప్రతిస్పందన సాధారణ కూల్డౌన్ మార్గానికి ప్రవహిస్తుంది. ప్రకటించిన బడ్జెట్ రీసెట్ (≤ 8 రోజులు) వరకు `budget_exhausted` గుర్తుంచుకోబడుతుంది.
- కార్యనిర్వాహకుడి స్వంత 400-నడిచే ఇంట్రా-అటెంప్ట్ రీట్రీల తర్వాత వాల్ చెక్ నడుస్తుంది (సందర్భ సవరణ, thinking/effort క్లాంప్లు, పారామ్ ఆటో-లెర్న్), కాబట్టి వాల్ 429 ఆ రీట్రీలలో ఒకదానిపై మాత్రమే ఉపరితలాలు మాత్రమే కూల్డౌన్ మార్గాన్ని చేరుకోవడానికి బదులుగా అడ్డగించబడుతుంది.
- ప్రతి కనెక్షన్కు రాష్ట్రం మెమరీలో ఉంది (పునఃప్రారంభానికి ఒక అదనపు వాల్ 429 తిరిగి అంగీకరించడానికి ఖర్చు అవుతుంది).

**సెషన్-పరిమితి రీసెట్** (`autoLimitReset`, రెండూ ఆన్లో ఉన్నప్పుడు లేన్కు ముందు ప్రయత్నించబడ్డాయి):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` బ్లాక్; ఎప్పుడు `arm: "reset"` మరియు `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` తో `{ "program": "juniper_tide" }` ( `providerSpecificData.organizationUUID` నుండి సంస్థ UUID, బూట్స్ట్రాప్ ఫాల్బ్యాక్).
- `result: reset|not_limited` → అభ్యర్థన పూర్తి వేగంతో మళ్లీ ప్రయత్నించబడింది (నెమ్మదిగా హెడర్ లేదు). `already_used` / `not_offered` memoise `next_available_at` (డిఫాల్ట్ ఒక వారం); ఏదైనా వైఫల్యం 15 నిమిషాల వెనుకబడి ఉంటుంది. రీసెట్ వారానికి ఒకసారి మరియు ఇప్పటికీ వారపు పరిమితిలో లెక్కించబడుతుంది.

రిగ్రెషన్ గార్డ్లు: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### బ్యాంకింగ్ రీసెట్లను స్వయంచాలకంగా వర్తింపజేయండి

**పరిధి:** Codex మరియు Claude సబ్స్క్రిప్షన్ (OAuth) కనెక్షన్లు.** ఎంపిక** : `bankedResetAutoApply` సెట్టింగ్ ఆఫ్లో ఉంది మరియు డిఫాల్ట్గా `dry-run` మోడ్లో ఉంది (సెట్టింగ్లు → AI → ఆటో-అప్లై బ్యాంకింగ్ రీసెట్లు).

**ప్రయోజనం:** ఖాతా వినియోగ గోడను తాకినప్పుడు, ప్రొవైడర్ పరిమితుల పేజీలో "రిడీమ్" నొక్కడానికి ఆపరేటర్ కోసం వేచి ఉండటానికి బదులుగా, బ్యాంకింగ్ రీసెట్లను వారి స్వంతంగా ఖర్చు చేయండి.

| క్రెడిట్ రకం (`creditTypes`) | ఏమి రీడీమ్ చేయబడింది                         | అది ఎక్కడ నడుస్తుంది                       |
| ------------------------ | ------------------------------------- | -------------------------------------- |
| `codexCredits`           | Codex క్రెడిట్లను రీసెట్ చేయండి                | నేపథ్య ఉద్యోగం, ప్రతి 60 సె                   |
| `claudeCredits`          | Claude బ్యాంకింగ్ గ్రాంట్లు (`GRANT` క్రెడిట్లు) | నేపథ్య ఉద్యోగం, ప్రతి 60 సె                   |
| `claudeSessionReset`     | Claude వారపు సెషన్-పరిమితి రీసెట్ (పైన)         | ప్రతి ఖాతా టోగుల్ వలె అదే విధానం ద్వారా అభ్యర్థన మార్గం |

**అమలు:**

- స్వచ్ఛమైన నిర్ణయం (రెండు మార్గాలకు ఒక నియమం సెట్): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- నేపథ్య ఉద్యోగం: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` లో ప్రారంభించబడింది)
- Claude అభ్యర్థన-మార్గం గేట్: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` లో `setClaudeLimitResetPolicy()` ద్వారా నమోదు చేయబడింది
- చరిత్ర, పరిమితులు మరియు వెబ్హూక్: `src/lib/usage/bankedResetAudit.ts`
- చరిత్ర API: `GET /api/settings/banked-reset-auto/history?limit=50` (నిర్వహణ ప్రమాణీకరణ)

**నిర్ణయ క్రమం** (మొదటి విఫలమైన నియమం నమోదు చేయబడిన కారణం):

1. ఫీచర్ ఆఫ్, క్రెడిట్ టైప్ ఆఫ్ లేదా స్కోప్ లేదు (`accountScope` `all` / `selected` ప్లస్ పర్-ఖాతా `connections` మ్యాప్).
2. ఐచ్ఛిక UTC షెడ్యూల్ వెలుపల (`startHourUtc` > `endHourUtc` అర్ధరాత్రి దాటుతుంది).
3. గత 24 గంటలలో క్యాప్లు: ఏవైనా రెండు రీడీమ్ల మధ్య `maxPerAccountPerDay` (1), `maxPerDay` (3), మరియు `minSpacingMinutes` (30).
4. ట్రిగ్గర్: గోడతో కూడిన `session` లేదా `weekly` విండో ( `getQuotaWindowStatus().reachedThreshold` నుండి చదవండి, `isAccountQuotaExhausted()` కాదు, ఇది ఖర్చు చేసిన ప్రతి విండోతో ఒక ఖాతాను మాత్రమే నివేదిస్తుంది), లేదా కనీసం `expiringCreditMinUsedPercent` (50) ఉపయోగించిన ఖాతాలో `expiringCreditHours` (24)లోపు గడువు ముగిసే క్రెడిట్.
5. సహజ-రీసెట్ గార్డ్: వాల్డ్ 5-గంటల విండోను `sessionResetGuardMinutes` (90) లోపల రీసెట్ చేసినప్పుడు లేదా `weeklyResetGuardHours` (12) లోపల వాల్డ్ వీక్లీ విండోను స్కిప్ చేయండి.
6. వీక్లీ ఫ్లోర్: వారానికి `weeklyFloorPercent` (10) కంటే తక్కువగా ఉన్నప్పుడు 5-గంటల రీసెట్ను దాటవేయండి.
7. `last-resort` మోడ్: ఒకే ప్రొవైడర్ యొక్క మరొక ఇన్-స్కోప్ ఖాతా రెండు విండోలలో కనీసం `poolHeadroomPercent` (10) మిగిలి ఉండగా దాటవేయి. గడువు ముగిసిన క్రెడిట్ ట్రిగ్గర్లు దీనిని దాటవేస్తాయి.
8. `dry-run` వరుసను రికార్డ్ చేస్తుంది మరియు దేనినీ రీడీమ్ చేయదు; `last-resort` మరియు `eager` రీడీమ్.

తప్పిపోయిన కోటా డేటా రిడెంప్షన్ను ఎప్పటికీ అన్లాక్ చేయదు: తెలియని రీసెట్ సమయం లేదా వారంవారీ వినియోగం దాటవేయబడుతుంది.

**Claude సెషన్ రీసెట్:** ఫీచర్ ఆఫ్ లేదా `claudeSessionReset` ఆఫ్తో, ప్రతి-ఖాతా `autoLimitReset` టోగుల్ మునుపటిలానే నిర్ణయిస్తుంది. రెండూ ఆన్తో, ఫీచర్ ప్రతి ఖాతా టోగుల్లను భర్తీ చేస్తుంది: పాలసీ అనుమతించినప్పుడు మాత్రమే ఇన్-స్కోప్ ఖాతా క్లెయిమ్ చేయవచ్చు మరియు `dry-run` మోడ్లో క్లెయిమ్ చేయబడదు.

**భద్రత:** జాబ్ ఒక్కో టిక్కు గరిష్టంగా ఒక క్రెడిట్ని రీడీమ్ చేస్తుంది, క్రెడిట్లను లిస్టింగ్ చేయడానికి ముందు నిర్ణయిస్తుంది (దాటవేయబడిన ఖాతా ఎప్పుడూ జాబితా చేయబడదు), ఐడెంపోటెన్సీ కీలను ఉపయోగిస్తుంది `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, మరియు విఫలమైన లిస్టింగ్ లేదా రిడెంప్షన్ తర్వాత 1 గం వరకు ఖాతాను బ్యాకప్ చేస్తుంది. ప్రతి విముక్తి, వైఫల్యం మరియు డ్రై-రన్ నిర్ణయం `audit_log` (`action: "bankedReset.redeem"`, టోకెన్లు లేదా క్రెడిట్ ఐడిలు లేవు)కి వ్రాయబడతాయి; టోపీలు ఆ వరుసల నుండి లెక్కించబడతాయి, కాబట్టి అవి పునఃప్రారంభించబడినప్పుడు మనుగడలో ఉంటాయి. విజయవంతమైన రీడెంప్షన్లు `provider.reset_redeemed` వెబ్హుక్ను కూడా కాల్చేస్తాయి.

రిగ్రెషన్ గార్డ్లు: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### సెషన్ అనుబంధం (#7274)

**పరిధి:** ఒక క్లయింట్ సెషన్ (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` హెడర్) ఒక కనెక్షన్కి పిన్ చేయబడింది, దీని కోసం** ఏదైనా** ప్రొవైడర్.

**ప్రయోజనం:** అభ్యర్థనల అంతటా ఒకే ఖాతాలో మల్టీ-టర్న్ ఏజెంట్ (Claude కోడ్, సహాయకుడు, కస్టమ్ ఏజెంట్లు)ని ఉంచడం, క్రాస్-ఖాతా సందర్భ నష్టాన్ని తగ్గించడం మరియు ఒక్కో ఖాతా సెషన్ స్థితి కలిగిన ప్రొవైడర్లపై పునరావృతమయ్యే కోల్డ్-స్టార్ట్ 429లు.

**అమలు:**

- TTL రిజల్యూషన్: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- పిన్ selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- కొత్త పిన్లు: `fill-first`, `priority` మరియు `cost-optimized` ప్రాధాన్యతా క్రమంలో మొదటి అర్హత గల ఖాతాకు కొత్త సెషన్ను పిన్ చేయండి (వారి కాన్కరెన్సీ క్యాప్లో ఖాతాలను దాటవేయడం), కాబట్టి తక్కువ ప్రాధాన్యతలు వైఫల్యం-మాత్రమే ఉంటాయి. ఇతర ఖాతా వ్యూహాలు దీన్ని కనీసం ఇటీవల ఉపయోగించిన ఖాతాకు (`startsNewSessionsOnLru()`) పిన్ చేస్తాయి.
- హెడర్ ఎక్స్ట్రాక్షన్ (జెనరిక్, ఏదైనా ప్రొవైడర్): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- పెర్సిస్టెడ్ పిన్ టేబుల్: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- సెట్టింగ్: `sessionAffinityTtlMs` (msలో గ్లోబల్ TTL, `0` డిజేబుల్లు) — `src/lib/db/settings.ts`. మైగ్రేషన్ `124_generic_session_affinity_ttl.sql` ద్వారా కోడెక్స్-మాత్రమే `codexSessionAffinityTtlMs` నుండి పేరు మార్చబడింది, ఇది కొత్త డిఫాల్ట్గా గతంలో కాన్ఫిగర్ చేయబడిన ఏదైనా Codex TTL కలిగి ఉంటుంది.

#7274 కంటే ముందు, `codex` మినహా ప్రతి ప్రొవైడర్కు `resolveSessionAffinityTtlMs()` హార్డ్-బెయిల్డ్ `0` కి అందించబడింది, కాబట్టి పిన్నింగ్ మెకానిజం మరియు హెడర్ ఎక్స్ట్రాక్షన్ ప్రొవైడర్-అజ్ఞాతవాసి అయినప్పటికీ TTL సెట్టింగ్ (మరియు సెషన్ హెడర్లు) మరెక్కడా ప్రభావం చూపలేదు. పరిష్కారము ఆ ముందస్తు రాబడిని తీసివేసింది; TTL ఇప్పుడు ప్రపంచవ్యాప్తంగా ఒకసారి `0` పైన సెట్ చేసిన ప్రతి ప్రొవైడర్కు ఏకరీతిగా వర్తిస్తుంది.

మూడు సెషన్-అఫినిటీ హెడర్లు ఎప్పుడూ ఫార్వార్డ్ చేయబడవు అప్స్ట్రీమ్ — ఎగ్జిక్యూటర్లు క్లయింట్ హెడర్లను పాస్ చేయడం కంటే స్క్రాచ్ నుండి వారి స్వంత అప్స్ట్రీమ్ హెడర్లను నిర్మిస్తారు, కాబట్టి ఇది అంతర్గత సహసంబంధ ID మాత్రమే.

### రద్దు చేయబడిన క్రెడెన్షియల్ (`revokedCredentialFailover`) తర్వాత వైఫల్యం

**పరిధి:** ఒక క్లయింట్ అభ్యర్థన (కాంబో అభ్యర్థన యొక్క ప్రతి లక్ష్యం దానిని భాగస్వామ్యం చేస్తుంది). ఎంపిక; హాజరుకాని లేదా `any-account` డిఫాల్ట్ వైఫల్యాన్ని ఉంచుతుంది.

**ప్రయోజనం:** ఒక ఖాతా ఉపసంహరణ-తరగతి 401 (`token_invalidated`, `token_revoked`, తిరస్కరించబడిన రిఫ్రెష్ టోకెన్, నిష్క్రియం చేయబడిన ఖాతా)తో సమాధానం ఇచ్చినప్పుడు, డిఫాల్ట్ రూటర్ తదుపరి ఖాతాలో అభ్యర్థనను రీప్లే చేస్తుంది. ఒక అప్స్ట్రీమ్ వర్క్స్పేస్ను పంచుకునే OAuth సీట్ల కోసం (ఉదాహరణకు అనేక ChatGPT Business/Team సీట్లు), అదే వర్క్స్పేస్లోని తోబుట్టువుల సీటులో ఉపసంహరించబడిన సీటుపై ప్రారంభమైన సంభాషణను రీప్లే చేస్తుంది. 401 కంటే ఎక్కువగా ఉండే ఆపరేటర్లు ఆ వైఫల్యాన్ని పరిమితం చేయవచ్చు లేదా ఆఫ్ చేయవచ్చు.

- సెట్టింగ్: `revokedCredentialFailover: { mode, providers }` — `mode` అనేది `any-account` (డిఫాల్ట్), `other-workspace` (అదే `providerSpecificData.workspaceId` తో ఖాతాలను దాటవేయి, విలువ Codex పంపుతుంది `chatgpt-account-id`) లేదా `none` (ప్రొవైడర్ యొక్క ఇతర ఖాతా లేదు; క్లయింట్ 401 పొందుతుంది). `providers` ప్రతి ప్రొవైడర్ IDకి `mode` భర్తీ చేస్తుంది. స్కీమా: `src/shared/validation/settingsSchemas.ts`; రిజల్యూషన్: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- ఎన్ఫోర్స్మెంట్: `src/sse/handlers/chat/revokedCredentialFailover.ts` (క్లాసిఫైయర్ మరియు రిక్వెస్ట్-స్కోప్డ్ గార్డ్), `src/sse/handlers/chat.ts` లో `handleSingleModelChat` లోకి వైర్ చేయబడింది. గార్డ్ బ్లాక్ల కాంబో లక్ష్యం స్థానికంగా `revoked_credential_failover_blocked`, అభ్యర్థన-స్కోప్డ్ కోడ్తో సమాధానం ఇవ్వబడుతుంది, కనుక ఇది ఎప్పుడూ డయల్ చేయని ఖాతా చల్లబడదు.
- అభ్యర్థనలో వైఫల్యం మాత్రమే మారుతుంది. ఉపసంహరించబడిన ఖాతా ఇప్పటికీ `markAccountUnavailable` మరియు రిఫ్రెష్ పాత్తో మునుపటిలాగా గుర్తించబడింది మరియు తర్వాత అభ్యర్థన సాధారణంగా రూట్ చేయబడుతుంది. వర్క్స్పేస్ ఐడి లేని ఖాతాలు ఎప్పుడూ షేరింగ్గా పరిగణించబడవు; అది చాలా అనుమతించబడినప్పుడు `none` ఉపయోగించండి.

రిగ్రెషన్ గార్డ్: `tests/unit/revoked-credential-failover.test.ts`.

### ప్రత్యేకమైన నిర్వహించబడే సెషన్ కనెక్షన్ లీజులు

**పరిధి:** ఒక సక్రియ నిర్వహించబడే HTTP client/session ఒక అర్హత గల OmniRoute కనెక్షన్ని కలిగి ఉంది.

**ప్రయోజనం:** అభ్యర్థనల అంతటా కఠినమైన రూటింగ్ ఫెన్స్ అవసరమయ్యే క్లయింట్ల కోసం మన్నికైన ప్రత్యేక కనెక్షన్ యాజమాన్యాన్ని అందించండి. ఇది సెషన్ అఫినిటీకి భిన్నంగా ఉంటుంది, ఇది మృదువైన కొనసాగింపు ప్రాధాన్యత: ఒక ప్రత్యేకమైన లీజు SQLite లో జీవితచక్ర స్థితిని కొనసాగిస్తుంది, గ్లోబల్ యాక్టివ్-ఓనర్ మరియు యాక్టివ్-కనెక్షన్ ప్రత్యేకతను అమలు చేస్తుంది మరియు ప్రొవైడర్ పంపడానికి ముందు పాత తరాన్ని తిరస్కరిస్తుంది.

ఫీచర్ ప్రతి API కీని ఎంపిక చేస్తుంది. నిర్వహించబడే కీ తప్పనిసరిగా `lease:exclusive` పరిధిని మరియు స్పష్టమైన ఖాళీ కాని `allowedConnections` జాబితాను కలిగి ఉండాలి. ఏదైనా HTTP క్లయింట్ జీవితచక్ర ముగింపు బిందువును ఉపయోగించవచ్చు; క్లయింట్ పేరు, వినియోగదారు ఏజెంట్, ప్రొవైడర్, OAuth పద్ధతి లేదా మోడల్ అవసరం లేదు. లీజు ఒక కనెక్షన్ని కలిగి ఉంది, మోడల్ కాదు, కాబట్టి కనెక్షన్ సాధారణంగా అర్హత ఉన్నప్పుడే మోడల్ మార్పు బైండింగ్ను కలిగి ఉంటుంది. సాధారణ మోడల్, కోటా, ఆరోగ్యం, కూల్డౌన్ మరియు అనుమతి జాబితా నియమాలు అధికారికంగా ఉంటాయి మరియు అదే తరాన్ని మరొక ఉచిత అర్హత కనెక్షన్కి మార్చవచ్చు.

జీవితచక్రం JSON చర్యలతో `POST /api/v1/session-leases`, `acquire` మరియు `renew` `release` నిర్వహించబడే అనుమితి అభ్యర్థనలు అపారదర్శక `X-OmniRoute-Lease-Owner` విలువను మరియు ఖచ్చితమైన `X-OmniRoute-Lease-Generation` ప్రదర్శిస్తాయి. యజమాని `vlo_` తర్వాత 43 base64url అక్షరాలను ఉపయోగిస్తాడు; దాని SHA-256 హాష్ మాత్రమే నిల్వ చేయబడుతుంది. ప్రతి చివరి డిస్పాచ్ ఫెన్స్ కూడా ప్రామాణీకరించబడిన API కీ ID మరియు యాక్టివ్ కనెక్షన్ ID బంధిస్తుంది. లాగ్లు, రిటైన్డ్ రిక్వెస్ట్ స్నాప్షాట్లు మరియు అప్స్ట్రీమ్ ఎగ్జిక్యూటర్ హెడర్ల నుండి లీజు నియంత్రణ హెడర్లు తీసివేయబడతాయి.

సాధారణ రౌటింగ్లో అర్హత కలిగిన మేనేజ్డ్ అభ్యర్థులు ఉన్నప్పటికీ, ప్రతి ఉచిత అభ్యర్థి విదేశీ యాక్టివ్ లీజుతో ఆక్రమించబడి ఉంటే, OmniRoute HTTP `429`, లీజు-కెపాసిటీ-అందుబాటులో లేని కోడ్, సామర్థ్యం కోసం వేచి ఉండే స్థితి మరియు ముందస్తు సంబంధిత గడువు నుండి పొందబడిన పరిమిత `Retry-After` తిరిగి ఇస్తుంది. సాధారణ ఖాళీ అర్హత లీజు వివాదం కాదు మరియు దాని ప్రస్తుత రూటింగ్ ఎర్రర్ సెమాంటిక్స్ను ఉంచుతుంది.

సంబంధిత యంత్రాంగాలు వేరుగా ఉంటాయి:

- OAuth సెషన్ ఆక్యుపెన్సీ అనేది OAuth ఖాతాల కోసం ప్రాసెస్-స్థానిక సాఫ్ట్ డిస్ట్రిబ్యూషన్.
- ఖాతా సెమాఫోర్స్ అభ్యర్థన-కకరెన్సీ అనుమతులను మంజూరు చేస్తాయి మరియు అభ్యర్థన పూర్తయినప్పుడు ముగుస్తుంది.
- ప్రత్యేకమైన నిర్వహించబడే సెషన్ లీజులు తరం కంచెతో మన్నికైన జీవితచక్ర యాజమాన్యం.

---

## 3. మోడల్ లాక్అవుట్

**పరిధి:** ప్రొవైడర్ + కనెక్షన్ + మోడల్ ట్రిపుల్.

**స్థితి ఆధారిత పరిధి:** లాక్అవుట్ ఏ కీకి వ్రాయాలో విఫలమైన స్థితి నిర్ణయిస్తుంది
(`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — కోటా లేదా అర్హత సంకేతం — **కోటా కుటుంబాన్ని** లాక్ చేస్తుంది:
  codex కోసం మొత్తం `codex` / `spark` పరిధి (కనెక్షన్లోని ప్రతి `gpt-5*` మోడల్),
  ఇతర ప్రొవైడర్ల కోసం `getQuotaScopedModelForProvider()`.
- `404` బేర్ మోడల్ను లాక్ చేస్తుంది (`getModelLockKey()` `not_found` ను సంకుచితం చేస్తుంది).
- ఇతర ఏ స్థితి అయినా — `5xx` ట్రాన్స్పోర్ట్/సర్వర్ వైఫల్యాలు మరియు నాణ్యత ధృవీకరణ ద్వారా
  OmniRoute స్వయంగా రూపొందించిన `502` — ఖచ్చితమైన
  ప్రొవైడర్/కనెక్షన్/మోడల్ టపుల్ను మాత్రమే లాక్ చేస్తుంది. ఒక మోడల్లోని చెడు స్ట్రీమ్
  ఖాతా కోటా గురించి ఆధారం కాదు; ఈ నియమానికి ముందు
  `codex/gpt-5.6-luna` లో వచ్చిన ఒక ఖాళీ ప్రతిస్పందన ఆ కనెక్షన్లోని ప్రతి `gpt-5*`
  మోడల్ను 2–30 నిమిషాల పాటు (క్రమంగా పెరుగుతూ) రూటింగ్ నుంచి తొలగించేది,
  అయితే దాని కోటా ప్రభావితం కాలేదు.
- కాలర్ ఇచ్చే స్పష్టమైన `scope` ఎంపిక ఎల్లప్పుడూ ప్రాధాన్యం పొందుతుంది
  (Antigravity `"exact"` ను పంపుతుంది).

**ఉద్దేశ్యం:** ఒక మోడల్ మాత్రమే అందుబాటులో లేకపోయినా లేదా కోటా పరిమితికి లోనైనా,
మొత్తం కనెక్షన్ను నిలిపివేయకుండా చూడటం.

**ఉదాహరణలు:**

- `429` ను అందించే ప్రతి-మోడల్ కోటా ప్రొవైడర్లు
- లేని ఒక మోడల్ కోసం `404` ను అందించే లోకల్ ప్రొవైడర్లు
- ప్రొవైడర్-నిర్దిష్ట మోడ్/మోడల్ అనుమతి వైఫల్యాలు (ఉదా., Grok మోడ్లు)

**అమలు:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### మోడల్ కూల్డౌన్ల డ్యాష్బోర్డ్ (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

క్రియాశీల లాక్అవుట్లను వీటితో జాబితా చేస్తుంది: ప్రొవైడర్, కనెక్షన్, మోడల్, కారణం, expiresAt.
ఆపరేటర్లు కార్డ్ నుంచే మోడల్ను మాన్యువల్గా మళ్లీ ప్రారంభించవచ్చు.

**REST API:**

- `GET /api/resilience/model-cooldowns` — క్రియాశీల లాక్అవుట్లను జాబితా చేస్తుంది
- `DELETE /api/resilience/model-cooldowns` — మాన్యువల్గా మళ్లీ ప్రారంభించడం. బాడీ: `{provider, connection, model}`. Auth: management.

### కూల్డౌన్ మేనేజర్

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

తాత్కాలిక కారణంతో రూటింగ్ నుంచి బయట ఉన్న ప్రతి కనెక్షన్ కోసం, ప్రతి ప్రొవైడర్ పేజీని
తెరవాల్సిన అవసరం లేకుండా, ఒకే పేజీని అందిస్తుంది. ఇది కనెక్షన్ కూల్డౌన్లు, మోడల్
లాక్అవుట్లు మరియు టెర్మినల్ స్థితులను జాబితా చేస్తుంది; వాటిని కనెక్షన్ వారీగా,
ఎంచుకున్న వాటి కోసం లేదా ఒక ప్రొవైడర్కు చెందిన అన్ని కనెక్షన్ల కోసం క్లియర్ చేస్తుంది;
అలాగే ఎక్కువగా సర్దుబాటు చేయబడే కూల్డౌన్ నియమాలను సవరించవచ్చు:
`streamStallCooldown.enabled` మరియు OAuth / API-key `connectionCooldown` బేస్ కూల్డౌన్
మరియు గరిష్ఠ బ్యాక్ఆఫ్ దశలు (`PATCH /api/resilience` ద్వారా సేవ్ చేయబడతాయి).
టెర్మినల్ స్థితులు (`banned`, `expired`, `credits_exhausted`) జాబితా చేయబడతాయి కానీ
ఇక్కడ ఎప్పుడూ క్లియర్ చేయబడవు.

అదే పేజీలోని **Error cooldown rules** కార్డ్ ఆపరేటర్ ఎర్రర్ నియమాలను
(`settings.providerErrorRules`) మరియు ప్రతి-ప్రొవైడర్ క్యాచ్-ఆల్ డిఫాల్ట్లను
(`settings.providerErrorDefaults`) `PATCH /api/settings` ద్వారా సవరిస్తుంది —
అవి ఎలా సరిపోలుతాయో §7 లోని "Operator-declared rules" చూడండి. వ్యవధులు Default
(స్పష్టమైన కూల్డౌన్ లేదు), 30 min, 1 h, 5 h, 24 h లేదా 1 నుండి 43,200 నిమిషాల
వరకు అనుకూల విలువ (30 రోజులు).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — స్థితి, మిగిలిన కూల్డౌన్, బ్యాక్ఆఫ్ స్థాయి,
  చివరి ఎర్రర్ రకం మరియు మోడల్ లాక్అవుట్లతో కూడిన కనెక్షన్లు (ఆధారాలు లేవు)
- `POST /api/resilience/cooldowns` — బాడీ `{connectionIds: string[]}` లేదా
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` ను అందిస్తుంది

### లాక్అవుట్ సెట్టింగ్ల UI + విజయ-క్షీణత రికవరీ (v3.8.23)

మోడల్ లాక్అవుట్ ఎల్లప్పుడూ అమలయ్యే హార్డ్కోడ్ ప్రవర్తన నుంచి, స్వంత సెట్టింగ్ల కార్డ్
మరియు స్వీయ-సరిదిద్దుకునే రికవరీ మార్గం కలిగిన, పూర్తిగా కాన్ఫిగర్ చేయగల
ఆప్ట్-ఇన్ ఫీచర్గా మారింది.

**సెట్టింగ్ల కార్డ్:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
ఇది పైన పేర్కొన్న చదవడానికి మాత్రమే ఉండే `ModelCooldownsCard` నుంచి **భిన్నమైనది**
(ఇది క్రియాశీల లాక్అవుట్లను మాత్రమే _జాబితా చేస్తుంది_) — కొత్త కార్డ్
_పారామీటర్లను కాన్ఫిగర్ చేస్తుంది_. డిఫాల్ట్లు
`DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) లో ఉంటాయి:

| సెట్టింగ్                   | డిఫాల్ట్                             | అర్థం                                         |
| ----------------------- | -------------------------------- | -------------------------------------------- |
| `enabled`               | `false`                          | మాస్టర్ టాగుల్ — మోడల్ లాక్అవుట్ **డిఫాల్ట్గా ఆఫ్లో ఉంటుంది**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | మోడల్-పరిధి వైఫల్యంగా పరిగణించే అప్స్ట్రీమ్ స్థితులు.         |
| `baseCooldownMs`        | `120_000` (120 s)                | మొదటి వైఫల్యానికి ప్రారంభ లాక్అవుట్ వ్యవధి.                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | పెంచబడిన కూల్డౌన్కు గరిష్ఠ పరిమితి.                    |
| `maxBackoffSteps`       | `10`                             | ఎక్స్పోనెన్షియల్-బ్యాక్ఆఫ్ పెరుగుదల దశల గరిష్ఠ సంఖ్య.       |
| `useExponentialBackoff` | `true`                           | పునరావృత వైఫల్యాలు కూల్డౌన్ను ఎక్స్పోనెన్షియల్గా పెంచాలా.      |

సెట్టింగ్లు సాధారణ సెట్టింగ్ల స్టోర్ ద్వారా నిల్వ చేయబడతాయి మరియు
రెసిలియెన్స్ సెట్టింగ్ల స్కీమా ద్వారా ధృవీకరించబడతాయి; కార్డ్
`baseCooldownMs`/`maxCooldownMs` విలువలను (`maxCooldownMs ≥ baseCooldownMs` తో)
మరియు `maxBackoffSteps` ను పరిమితిలో ఉంచుతుంది.

**విజయ-క్షీణత రికవరీ:** రికవరీ కేవలం టైమర్ ముగింపుపైనే ఆధారపడదు. ఆరోగ్యకరమైన
ప్రతిస్పందన మోడల్ వైఫల్యాల లెక్కను తగ్గిస్తుంది; అందువల్ల మధ్యలో పునరుద్ధరించబడిన
మోడల్ పెరుగుదలను ఆపి, టైమర్ ముగియకముందే లాక్అవుట్ను క్లియర్ చేయగలదు.
విజయవంతమైన కాంబో లక్ష్యంపై, `open-sse/services/combo.ts`
`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) ను పిలుస్తుంది;
ఇది నిల్వ చేసిన `failureCount` ను సగానికి తగ్గిస్తుంది
(`Math.floor(failureCount / 2)`); అది `0` కు చేరుకున్నప్పుడు లాక్అవుట్ ఎంట్రీ పూర్తిగా
తొలగించబడుతుంది. దీనికి ప్రతిరూపమైన `recordModelLockoutFailure()` వైఫల్యాలపై లెక్కను
పెంచుతుంది (మరియు పెరుగుదల విండోలో కూల్డౌన్ను పెంచుతుంది). ఈ విజయ-క్షీణత సాధారణ
టైమర్ ముగింపుకు అదనంగా పనిచేస్తుంది — ఈ రెండు మార్గాల్లో ఏదైనా మోడల్ను
మళ్లీ ప్రారంభించగలదు.

### క్రాస్-కీ మోడల్ కూల్డౌన్ (ఆప్ట్-ఇన్, డిఫాల్ట్గా ఆఫ్)

**పరిధి:** ప్రొవైడర్ + మోడల్, ఆ ప్రొవైడర్ యొక్క ప్రతి connection/key అంతటా.

**ప్రయోజనం:** కీ పూల్ పరిమాణంతో గుణించబడకుండా ఒక తాత్కాలిక అప్స్ట్రీమ్ అంతరాయాన్ని ఆపండి. ప్రొవైడర్ యొక్క అనేక విభిన్న కీలు తాత్కాలిక సర్వర్ లోపంతో ఒకే మోడల్కు సమాధానమిచ్చినప్పుడు, మిగిలిన కీల ద్వారా తిప్పడం వలన అదే వైఫల్యంపై ప్రతి ప్రయత్నాన్ని కాల్చివేస్తుంది. గార్డు ట్రిప్లు చేసిన తర్వాత అది మోడల్ను ALL కీలపై తక్కువ వ్యవధిలో చల్లబరుస్తుంది కాబట్టి వెంటనే తోబుట్టువుల మోడల్కి లేదా లక్ష్యానికి చేరువ చేస్తుంది; అదే ప్రొవైడర్లోని ఇతర మోడల్లు అర్హత కలిగి ఉంటాయి.

**అమలు:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` లో `markAccountUnavailable()` నుండి రికార్డ్ చేయబడింది, `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` ద్వారా `open-sse/services/accountFallback.ts` లో సంప్రదించబడింది మరియు `clearModelLock()`, `decayModelFailureCount()` (ఆరోగ్యకరమైన ప్రతిస్పందన) మరియు `clearAllModelLockouts()` ద్వారా క్లియర్ చేయబడింది. `scanTransientModelLock()` మరియు కాంబో కూల్డౌన్ హెల్పర్ చిన్న కాంబో రీట్రీ వెయిట్ల కోసం `cross_key_model_cooldown` కారణాన్ని తాత్కాలికంగా వర్గీకరిస్తాయి.

**మార్పులేనివి:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (డిఫాల్ట్ `false`) తప్ప ఆఫ్.
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (డిఫాల్ట్ `2`) తర్వాత మాత్రమే పర్యటనలు** విభిన్నమైన** `connectionId` s అదే `(provider, model)` `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (డిఫాల్ట్ `120000`)లో క్వాలిఫైయింగ్ స్టేటస్తో విఫలం చేస్తుంది.
- ఒక కీ పదేపదే విఫలమైతే దాన్ని ఎప్పుడూ ట్రిప్ చేయదు; కూల్డౌన్ ట్రిప్ చేసినప్పుడు వైఫల్య విండో రీసెట్ అవుతుంది.
- జాబితా చేయబడినప్పటికీ,`429` ఎప్పటికీ లెక్కించబడదు; తాత్కాలిక 5xx కోడ్లు మాత్రమే ఆమోదించబడతాయి (డిఫాల్ట్ `502,503,504`).
- కూల్డౌన్ వ్యవధి `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (డిఫాల్ట్ `45000`); గడువు తీరిపోయింది మరియు పాత failures/entries చదవడం మరియు వ్రాయడంపై కత్తిరించబడుతుంది, సరిహద్దు మ్యాప్తో రాష్ట్రం మెమరీని లీక్ చేయదు.
- ఐచ్ఛిక ప్రొవైడర్ ఫిల్టర్: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (కామాతో వేరు చేయబడిన కానానికల్ ఐడిలు, = అందరు ప్రొవైడర్లను సెట్ చేయవద్దు).

రిగ్రెషన్ గార్డ్: `tests/unit/cross-key-model-cooldown.test.ts`.

**స్థితి:** లాక్అవుట్లు **మెమరీలోనే** ఉంచబడతాయి (`ModelLockoutEntry` యొక్క
`provider:connectionId:model` కీతో కూడిన ప్రతి-ప్రాసెస్ `Map`లు, మరియు
`provider:connectionId:exact:model` కీతో కూడిన ఖచ్చిత-స్కోప్ లాక్లు), అవి
DBలో నిల్వ చేయబడవు — పునఃప్రారంభించినప్పుడు అవి కోల్పోతాయి. _సెట్టింగ్లు_ నిల్వ చేయబడతాయి; సక్రియ లాక్అవుట్ _స్థితి_ తాత్కాలికమైనది.

---

## 4. కోటా-షేర్ కాన్కరెన్సీ కంట్రోల్ (v3.8.36)

సబ్స్క్రిప్షన్ ఖాతాలు (GLM, MiniMax, మొదలైనవి) తరచుగా ~ 1–3 ఏకకాల అభ్యర్థనలను మాత్రమే అంగీకరిస్తాయి; మించితే 429లు మరియు కూల్డౌన్లను ప్రేరేపిస్తుంది. ఇది కింద తీవ్రంగా ఉంటుంది** కోటా-వాటా** (`qtSd/…`) కాంబోలు, ఇక్కడ అనేక API కీలు ఒక అప్స్ట్రీమ్ ఖాతాను పంచుకుంటాయి. మూడు లేయర్లు భాగస్వామ్య ఖాతాను వరదలకు గురికాకుండా ఉంచుతాయి.

### పర్-కనెక్షన్ కాన్కరెన్సీ క్యాప్ (`max_concurrent`)

ప్రతి ప్రొవైడర్ కనెక్షన్ `max_concurrent` సీలింగ్ను ప్రకటించగలదు (`provider_connections.max_concurrent`, కనెక్షన్ మోడల్లో సెట్ చేయబడింది / API / DB). పరిమితి లేకుండా ఖాళీగా ఉంచండి. ఇది — దిగువన ఉన్న సీరియలైజేషన్ లేయర్ను డ్రైవ్ చేసే సింగిల్ నాబ్, దీన్ని ఖాతా యొక్క నిజమైన కాన్కరెన్సీకి సెట్ చేస్తుంది (ఉదా GLM ~ 1, MiniMax ~ 2).

### ప్రతి మోడల్ కాన్కరెన్సీ క్యాప్స్ (`modelConcurrency`)

ఒక కనెక్షన్ దాని `rateLimitOverrides` మ్యాప్ లోపల ఖచ్చితమైన ప్రతి మోడల్ కాన్కరెన్సీ సీలింగ్లను అదనంగా ప్రకటించగలదు:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

దీన్ని కనెక్షన్ మోడల్లో సెట్ చేయండి (** ధర పరిమితి → పర్-మోడల్ కాన్కరెన్సీ క్యాప్లను భర్తీ చేస్తుంది** , ఒక పంక్తికి ఒక `model=cap` ) లేదా అదే JSON ఆకారంతో `PATCH /api/providers/[id]` ద్వారా. ముఖ్య అర్థశాస్త్రం:

- **కనెక్షన్-వైడ్ vs మోడల్-నిర్దిష్ట:** `maxConcurrent` భాగస్వామ్య కనెక్షన్-వైడ్ సీలింగ్గా మిగిలిపోయింది. రెండూ వర్తించినప్పుడు, రెండు గేట్లు ఒకే కాంపోజిట్ గేట్లో (`global → provider → account → model`) పరమాణుపరంగా పొందబడతాయి; సమర్థవంతమైన ప్రవర్తన అనేది కఠినమైన వర్తించే పరిమితి.
- **ఖచ్చితమైన మోడల్-కీ మ్యాచ్:** రిజల్యూషన్ — ని రౌటింగ్ చేసిన తర్వాత ఎగ్జిక్యూటర్కు అందించిన మోడల్ స్ట్రింగ్ కీ, సాధారణంగా బేర్ అప్స్ట్రీమ్ మోడల్ ఐడి (`glm-5`), క్లయింట్ వైపు `provider/model` అలియాస్ కాదు (`zai/glm-5` `glm-5` తో సరిపోలడం లేదు). విలువలు సానుకూల-పూర్ణాంకం ఏకకాలిక-అభ్యర్థన పైకప్పులు.
- **స్థానిక క్యూలో ఉంది, కనుగొనబడలేదు:** ఇప్పటికే ఉన్న queue/timeout సెమాంటిక్స్తో స్థానికంగా అదనపు అభ్యర్థనలు క్యూలో ఉన్నాయి (టైప్ చేసిన `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` అడ్మిషన్ లోపాలు). OmniRoute అప్స్ట్రీమ్ పాలసీని కనుగొనలేదు లేదా ఊహించలేదు — ఇది ఆపరేటర్ కాన్ఫిగర్ చేసిన ఖచ్చితమైన సీలింగ్లను అమలు చేస్తుంది. సంతృప్త మోడల్ గేట్ ప్రొవైడర్ను ఎప్పటికీ నిలిపివేయదు మరియు శాశ్వత మోడల్ లాకౌట్ను సృష్టించదు; అప్స్ట్రీమ్ 429/cooldown/fallback ప్రవర్తన లోపం బ్యాక్స్టాప్గా మిగిలిపోయింది.
- **ప్రతి-కనెక్షన్, ప్రతి-ప్రాసెస్ పరిధి:** క్యాప్లు ఒక్కో డేటాబేస్ కనెక్షన్కి ఉంటాయి మరియు మెమరీలో ఉంచబడతాయి, కాబట్టి ఒకే అప్స్ట్రీమ్ API కీని మళ్లీ ఉపయోగించే రెండు కనెక్షన్లు ఒకదానితో ఒకటి సమన్వయం చేసుకోవు.
- **కాన్ఫిగర్ చేయబడలేదు అంటే మారలేదు:** మ్యాప్ను వదిలివేయడం (లేదా డాష్బోర్డ్ ఫీల్డ్ను ఖాళీగా ఉంచడం) మోడల్ గేట్ను జోడించదు. యూనివర్సల్ ప్రొవైడర్ పరిమితిని నిర్దేశించకుండా ఉదాహరణ కాన్ఫిగరేషన్:

```text
glm-5=1
glm-4.7=3
```

### కోటా-షేర్ అభ్యర్థన సీరియలైజేషన్

కోటా-షేర్ డిస్పాచ్ సానుకూల `max_concurrent` ప్రకటించే కనెక్షన్ను లక్ష్యంగా చేసుకున్నప్పుడు, దానికి ఏకకాలిక అభ్యర్థనలు** ఖాతా** ప్రతి-కనెక్షన్ సెమాఫోర్ (కీ `qsconn:<connectionId>`) ద్వారా సీరియలైజ్ చేయబడతాయి: అదనపు అభ్యర్థనలు** క్యూలో వేచి ఉండండి** అకౌంట్ని నింపే బదులు. ఇది** విఫలం-ఓపెన్** — ఒక సంతృప్త క్యూ లేదా గడువు ముగిసినప్పుడు పంపదగిన అభ్యర్థనను తిరస్కరించడం కంటే స్లాట్ లేకుండా కొనసాగుతుంది. టోగుల్ ఇన్ చేయండి** సెట్టింగ్లు → రెసిలెన్స్ → కోటా-షేర్ పర్-కనెక్షన్ కాన్కరెన్సీ** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, డిఫాల్ట్ ఆన్). `max_concurrent` క్యాప్ లేకుండా ప్రవర్తన మారదు.

> కోటా-షేర్ రూటింగ్ గేట్ (`selectQuotaShareTarget`, DRR + P2C) దానంతట అదే విఫలం-ఓపెన్ చేయబడింది మరియు సింగిల్-కనెక్షన్ పూల్తో అట్-క్యాప్ కనెక్షన్ — మాత్రమే _deprioritizes_ అది హార్డ్-లిమిట్ చేయలేనిది, కాబట్టి ఈ సెమాఫోర్ వాస్తవానికి వరదను కలిగి ఉంటుంది.

### కాంబో కూల్డౌన్-అవేర్ మళ్లీ ప్రయత్నించండి

ప్రతి కాంబో స్ట్రాటజీకి (ఎనేబుల్ చేసినప్పుడు), SHORT ట్రాన్సియెంట్ కూల్డౌన్ కోసం 429ని స్ఫటికీకరించే అభ్యర్థన వేచి ఉండి, 429 — ని తిరిగి ఇచ్చే బదులు మళ్లీ పంపబడుతుంది, ఇది జెమిని-క్లాస్ TPM/RPM విండోలను (~ 60s రీట్రీ-తర్వాత) కవర్ చేస్తుంది, మల్టీ-ఉదాహరణకు, కాంబో 2 కాంబోస్ల కాంబోస్లో 2. ప్రతి మోడల్ రేటు పరిమితి. లో `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ద్వారా సరిహద్దు** సెట్టింగులు → స్థితిస్థాపకత** . ఇది `quota_exhausted` (అర్ధరాత్రి వరకు లాక్ చేయబడింది) లేదా auth/not-found కారణాలపై ఎప్పుడూ వేచి ఉండదు. `comboTimeoutMs` సెట్తో, ఆ గడువుకు ముందు పూర్తి చేయలేని నిరీక్షణ ప్రారంభం కాదు (#18998): కాంబో `COMBO_TIMEOUT` 504కి బదులుగా దాని టెర్మినల్ ప్రతిస్పందనతో ఒకేసారి సమాధానం ఇస్తుంది.

`config.comboCooldownWaitEnabled: false` తో కాంబో నిలిపివేయవచ్చు. లిటరల్ `false` మాత్రమే ఈ భాగస్వామ్య కాంబో వెయిట్లను (పోస్ట్-డిస్పాచ్ కూల్డౌన్ మరియు ప్రీ-డిస్పాచ్ circuit-open/model-lock వెయిట్లు) మరియు వాటి వెయిట్-బడ్జెట్ టైమ్ అవుట్-ఫ్లోర్ ఎక్స్టెన్షన్ను నిలిపివేస్తుంది. తప్పిపోయిన లేదా `true` ప్రపంచ విధానాన్ని సంరక్షిస్తుంది; `true` ప్రపంచవ్యాప్తంగా డిసేబుల్ వెయిటింగ్ని ప్రారంభించలేదు. స్పష్టమైన `targetTimeoutMs` ఇప్పటికీ గెలుస్తుంది. ఈ నిలిపివేత ప్రత్యేక స్థానిక-కోడెక్స్ టర్న్-పిన్ ప్రీ-డిస్పాచ్ నిరీక్షణను మార్చదు.

అదే గేట్ ప్రీ-డిస్పాచ్ కేస్ను కవర్ చేస్తుంది (#16319): కాంబో యొక్క ప్రతి లక్ష్యం ఏదైనా ప్రయత్నం చేసే ముందు దాని మోడల్ చిన్న తాత్కాలిక లాకౌట్లో ఉన్నందున దాటవేయబడినప్పుడు, సున్నా-ప్రయత్నం మార్గం సూచన లేని `503 ALL_TARGETS_SKIPPED` సమాధానం ఇవ్వడానికి బదులుగా అదే పైకప్పుల క్రింద లాక్ అవుట్ కోసం వేచి ఉండి, మళ్లీ పంపుతుంది. వేచి ఉండాల్సిన అవసరం లేనప్పుడు (సీలింగ్, ప్రయత్నం లేదా బడ్జెట్ అయిపోయినది లేదా ఫీచర్ ఆఫ్లో ఉంది), టెర్మినల్ ప్రతిస్పందన `429 rate_limit_error` క్యారీయింగ్ `retry_after` / `reset_at` కి ప్రారంభ తాత్కాలిక లాక్ గడువు నుండి అప్గ్రేడ్ అవుతుంది; కోటా, ప్రామాణీకరణ మరియు కనుగొనబడని లాక్లు సూచన-తక్కువ 503ని ఉంచుతాయి.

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

## 5. రిక్వెస్ట్ క్యూ అడ్మిషన్ కంట్రోల్ (v3.8.49 · issue #6593)

**స్కోప్**: లోకల్ పెర్-ప్రొవైడర్+కనెక్షన్ రేట్-లిమిట్ క్యూ (`open-sse/services/rateLimitManager.ts`,
Bottleneck ఆధారంగా), పైన పేర్కొన్న మూడు మెకానిజమ్లకు ఒక లేయర్ క్రింద.

**`maxWaitMs` క్యూ నిరీక్షణకు హద్దు; `executionMaxWaitMs` ఎగ్జిక్యూషన్కు హద్దు.**
ఈ రెండూ ఉద్దేశపూర్వకంగానే వేరుగా ఉంటాయి, ఒకటి మరొకదానికి ఫీడ్ అవ్వదు.

`resilienceSettings.requestQueue.maxWaitMs` అనేది **క్యూ-వెయిట్ బడ్జెట్**: ఇది
ప్రొవైడర్ స్లాట్ కోసం ఎదురుచూడటం ఆపై QUEUED స్థితిలో కూర్చోవడం రెండింటినీ కవర్ చేస్తుంది, మరియు జాబ్ QUEUED నుండి బయలుదేరి ఎగ్జిక్యూట్ అవ్వడం ప్రారంభించిన క్షణంలోనే దాని టైమర్ క్లియర్ అవుతుంది
(`rateLimitManager.ts`, `wrappedFn`). దీన్ని మించిన రిక్వెస్ట్ ఎప్పటికీ అప్స్ట్రీమ్ను చేరుకోదు. డిఫాల్ట్ 30000ms, ఇది
`src/lib/resilience/settings.ts` లోని `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` ద్వారా అందించబడుతుంది మరియు
`tests/unit/ratelimit-admission-control-6593.test.ts` ద్వారా పిన్ చేయబడింది, కాబట్టి దీన్ని మార్చితే ఈ పేరా నిశ్శబ్దంగా పాతబడిపోకుండా ఆ టెస్ట్ ఎరుపు రంగులో ఫెయిల్ అవుతుంది.

`resilienceSettings.requestQueue.executionMaxWaitMs` అనేది Bottleneck జాబ్ `expiration` గా స్వీకరించేది, దాని టైమర్ డిస్పాచ్ తర్వాత మాత్రమే ప్రారంభమవుతుంది. ఇది
తమ సొంత అప్స్ట్రీమ్ టైమౌట్ లేని ఎగ్జిక్యూటర్ల కోసం ఒక బ్యాక్స్టాప్, మరియు ఎగ్జిక్యూటర్ యొక్క సొంత fetch-start టైమౌట్ దానికంటే పొడవుగా ఉన్నప్పుడు దానికి పెంచబడుతుంది, కాబట్టి ఆరోగ్యకరమైన ఇన్-ఫ్లైట్ రెస్పాన్స్ను ఇది కత్తిరించలేదు. డిఫాల్ట్ 600000ms (10 నిమిషాలు).

క్యూ బడ్జెట్ను `expiration` లోకి ఫీడ్ చేయడమే గతంలో నాన్-ఇన్క్రిమెంటల్
గేట్వేలను మిడ్-ఫ్లైట్లో చంపేది — అవి మొదటి బైట్లకు ముందు నిమిషాల పాటు చట్టబద్ధంగా నడుస్తాయి —
మరియు అందుకే expiration `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) గా వెల్లడి అవుతుంది, అయితే క్యూ బడ్జెట్ క్యూ-టైమౌట్ కోడ్ను కలిగి ఉంటుంది. వాటిలో దేనినైనా `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) లేదా డాష్బోర్డ్ ద్వారా ఓవర్రైడ్ చేయండి
(**Settings → Resilience**). సాధారణీకరించినప్పుడు రెండూ 1ms–24h మధ్య క్లాంప్ చేయబడతాయి.

**రెండింటికీ ప్రాధాన్యత:** env వేరియబుల్ _డిఫాల్ట్_ను మాత్రమే అందిస్తుంది. `resilienceSettings.requestQueue` లో
(డాష్బోర్డ్ / API ప్యాచ్ ద్వారా, `key_value` లో నిల్వ చేయబడినది) పర్సిస్ట్ చేయబడిన విలువ దానిని ఓడిస్తుంది, మరియు
పెర్-కనెక్షన్ `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` దానిని ఓడిస్తుంది. ఇప్పటికే పర్సిస్ట్ చేయబడిన విలువ ఉన్న డిప్లాయ్మెంట్పై env వేరియబుల్ను సెట్ చేయడం వల్ల ఏమీ మారదు — బదులుగా పర్సిస్ట్ చేయబడిన సెట్టింగ్ను క్లియర్ చేయండి లేదా అప్డేట్ చేయండి.

క్యూ నివాసం `maxWaitMs` ద్వారా హద్దు చేయబడుతుంది; క్రింది `maxQueueDepth` ఒకేసారి ఎంతమంది కాలర్లు క్యూలో ఉండవచ్చో హద్దు చేస్తుంది.

**బాడీలో పేర్కొన్న రీట్రైలు: పేసింగ్ vs లాకౌట్.** ఒక 429 బాడీ తన సొంత నిరీక్షణను పేర్కొనవచ్చు (Gemini `RetryInfo.retryDelay`, "retry after Ns" టెక్స్ట్), దాన్ని
`updateFromResponseBody` చదువుతుంది. కనెక్షన్ `maxWaitMs` కి సరిపోయే నిరీక్షణ అనేది పేసింగ్: లిమిటర్ ఆ సమయం పాటు తన రిజర్వాయర్ను ఖాళీ చేస్తుంది మరియు అది నిండుకున్నప్పుడు క్యూలో ఉన్న కాల్స్ డిస్పాచ్ అవుతాయి. `maxWaitMs` కంటే పొడవైన నిరీక్షణను క్యూ కూర్చొని గడపలేదు — Gemini నిండిపోయిన రోజువారీ కోటాకు
`retryDelay: "86399s"` తో జవాబిస్తుంది. పునర్నిర్మించిన 429 పై రిలే చేయబడిన `Retry-After` (#16528)
ఇప్పటికే ఫాల్బ్యాక్ ఇంజిన్ను ఆ విండో కోసం మోడల్ను లాక్ చేయిస్తుంది, కానీ దాని కోసం లిమిటర్ను కూడా పాజ్ చేయడం వల్ల, కీని ముందుగానే చేరుకునే ఏ కాల్ అయినా (ఉదాహరణకు రెసిలియన్స్ రీసెట్ తర్వాత) మొత్తం `maxWaitMs` పాటు నిలిచిపోతుంది. అలాంటి నిరీక్షణ టైప్ చేయబడిన Google `RetryInfo`
డీటెయిల్ నుండి వచ్చినప్పుడు (`google_rpc_retry_info` మూలం) మరియు కీ యొక్క లిమిటర్ ఇప్పటికే మోడల్కు స్కోప్ చేయబడి ఉన్నప్పుడు (`getLimiterKey` చూడండి), ఆ 429 ఆ కనెక్షన్పై మోడల్
లాకౌట్గా మారుతుంది (`open-sse/services/rateLimitManager/bodyRetryPause.ts` లోని `lockModelForLongBodyRetry`, గరిష్ఠంగా 24h క్యాప్), మరియు
లిమిటర్ పాజ్ చేయకుండా వదిలేయబడుతుంది. అకౌంట్ సెలెక్షన్ ఆ లాక్ను
`isModelLocked()` ద్వారా స్కిప్ చేస్తుంది, మరియు కనెక్షన్కు పిన్ చేయబడిన టార్గెట్ల కోసం కాంబో ప్రీ-డిస్పాచ్ గేట్ కూడా అలాగే చేస్తుంది. లిమిటర్ కోటా ఫ్యామిలీ వారీగా ఉండే antigravity పై, లాక్ ఇతర కోటా లాక్ల మాదిరిగానే సరిగ్గా మోడల్పై ఉంటుంది. ఒక అలియాస్ దానిని ఆ మోడల్కు రిజాల్వ్ చేసినప్పుడు క్లయింట్ అడిగిన పేరు కూడా లాక్ అవుతుంది, ఎందుకంటే ఆ చెక్లు అభ్యర్థించిన పేరును ఉపయోగిస్తాయి; ఇది సరిగ్గా (`lockExactModel`) లాక్ అవుతుంది, కాబట్టి antigravity కోటా ఫ్యామిలీని లేదా codex స్కోప్ను దాటే అలియాస్ తన సొంతదాన్ని ఎప్పుడూ లాక్ చేయదు. ఒక ప్రోస్ హింట్, టైప్ చేయని `retryDelay`, లేదా మొత్తం కనెక్షన్ పంచుకునే లిమిటర్ పాజ్ను కొనసాగిస్తుంది. 429 మార్గం ఇప్పుడే పునర్నిర్మించిన లిమిటర్ పాజ్ అయినప్పుడు, పాజ్ ముగిసేలోపే తన మిగిలిన క్యూ సమయం ముగిసిపోయే కాలర్, ఆ సమయాన్ని గడపడం బదులు వెంటనే క్యూ-టైమౌట్ కోడ్తో
(`checkLimiterPause`) తిరస్కరించబడుతుంది; నమోదు చేయబడిన ముగింపు లిమిటర్ నిర్మించబడే ముందే యాంకర్ చేయబడుతుంది, అక్కడే Bottleneck తన రిఫ్రెష్
క్లాక్ను ప్రారంభిస్తుంది, మరియు రిజర్వాయర్కు తర్వాత జరిగే ఏ మార్పు అయినా దాన్ని మర్చిపోతుంది. దీన్ని
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` మరియు
`tests/unit/rate-limit-body-retry-pause.test.ts` కవర్ చేస్తాయి.

**`maxQueueDepth` — ఆప్ట్-ఇన్ అడ్మిషన్ క్యాప్ (కొత్తది).** `resilienceSettings.requestQueue.maxQueueDepth`
ఒక పెర్-ప్రొవైడర్+కనెక్షన్కు ఒకేసారి ఎన్ని రిక్వెస్ట్లు క్యూలో (ఇంకా డిస్పాచ్ కానివి) ఉండవచ్చో హద్దు చేస్తుంది. క్యూ ఇప్పటికే `maxQueueDepth`
రిక్వెస్ట్లను కలిగి ఉన్నప్పుడు, కొత్త రిక్వెస్ట్ `limiter.schedule()` ను చేరుకోక**ముందే** టైప్ చేయబడిన
`code: "RATE_LIMIT_QUEUE_FULL"` ఎర్రర్తో ఫాస్ట్-రిజెక్ట్ చేయబడుతుంది
— కాబట్టి ఆ రిజెక్షన్ చవకైనది మరియు ఆ రిక్వెస్ట్ కోసం ఏదైనా డౌన్స్ట్రీమ్
ప్రాంప్ట్-కంప్రెషన్ / ట్రాన్స్లేషన్ పని జరగకముందే జరుగుతుంది. డిఫాల్ట్ `0` =
నిష్క్రియం, ఇప్పటికే ఉన్న అపరిమిత-క్యూ ప్రవర్తనను కాపాడుతుంది; హద్దు 0–100000. `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) లేదా
`resilienceSettings.requestQueue.maxQueueDepth` (డాష్బోర్డ్/API ప్యాచ్) ద్వారా ఓవర్రైడ్ చేయండి.

అడ్మిషన్ చెక్ తానే ఒక ప్యూర్ ఫంక్షన్
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) కాబట్టి నిజమైన Bottleneck లిమిటర్ లేకుండానే దీన్ని యూనిట్-టెస్ట్ చేయవచ్చు.

> #6593ను ఓపెన్ చేసిన RFC `bypassCompressionOnRateLimit` ఫ్లాగ్ను కూడా
> ప్రతిపాదించింది. ఈ రిపో యొక్క `open-sse/services/compression/` పైప్లైన్ అనేది
> అవుట్బౌండ్ LLM రిక్వెస్ట్పై ప్రాంప్ట్/కాంటెక్స్ట్ కంప్రెషన్ (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` బ్లాక్ చుట్టూ) — సింతసైజ్
> చేయబడిన 429 బాడీలపై HTTP రెస్పాన్స్ కంప్రెషన్ కాదు — లిటరల్ బైపాస్ ఫ్లాగ్ కోసం
> సరిపోయే కోడ్ పాత్ లేదు. ఆ ప్రాంప్ట్-కంప్రెషన్ స్టెప్ కూడా ప్రస్తుతం రిక్వెస్ట్
> పైప్లైన్లో `withRateLimit()` కంటే _ముందు_ నడుస్తుంది, కాబట్టి క్యూ-ఫుల్
> రిజెక్షన్పై దాన్ని స్కిప్ చేయడానికి రీఆర్డర్ చేయడం అనేది ఈ ఇష్యూ స్కోప్ కంటే
> ప్రత్యేకమైన, పెద్ద మార్పు; ఇది ఇక్కడ ఉద్దేశపూర్వకంగా అమలు చేయబడ**లేదు** మరియు
> CPU-ఆదా లాభం రీఆర్డరింగ్ రిస్క్కు విలువైనదైతే ఫాలో-అప్గా వదిలివేయబడింది.

### రేట్-లిమిట్ ఆటో-ఎనేబుల్ సేఫ్టీ నెట్ & కనెక్షన్ ప్రొటెక్షన్ (`rateLimitProtection`)

**ఆటో-ఎనేబుల్ సేఫ్టీ నెట్** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, డిఫాల్ట్ `true`):
డిఫాల్ట్గా, OmniRoute అన్ని యాక్టివ్ API-కీ ప్రొవైడర్ కనెక్షన్ల కోసం రేట్-లిమిట్ క్యూ ప్రొటెక్షన్ను స్వయంచాలకంగా ఎనేబుల్ చేస్తుంది (`getProviderCategory(provider) === "apikey"`). ఇది రేట్-సెన్సిటివ్ అప్స్ట్రీమ్ API కీలకు వచ్చే ఇన్కమింగ్ రిక్వెస్ట్లు అప్స్ట్రీమ్ 429 ఎర్రర్లలోకి బరస్ట్ అవ్వకుండా Bottleneck ద్వారా క్యూ చేయబడి థ్రాటిల్ చేయబడేలా నిర్ధారిస్తుంది. సేఫ్టీ నెట్ను `RATE_LIMIT_AUTO_ENABLE` ఎన్విరాన్మెంట్ వేరియబుల్ ద్వారా ఓవర్రైడ్ చేయవచ్చు (`false`/`0`/`off` డిజేబుల్ చేస్తుంది, `true`/`1`/`on` ఆన్గా ఫోర్స్ చేస్తుంది), ఇది పర్సిస్ట్ చేయబడిన డాష్బోర్డ్ సెట్టింగ్ (**సెట్టింగ్స్ → రెసిలియన్స్** / `PATCH /api/resilience`) కంటే ప్రాధాన్యత పొందుతుంది.

**పర్-కనెక్షన్ `rateLimitProtection` సిమాంటిక్స్:**
పర్-కనెక్షన్ రేట్-లిమిట్ ప్రొటెక్షన్ ప్రొవైడర్ కనెక్షన్లపైన `rateLimitProtection` బూలియన్ ఫీల్డ్ ద్వారా ట్రాక్ చేయబడుతుంది (SQLiteలో `rate_limit_protection`గా పర్సిస్ట్ చేయబడింది):

- **ఎక్స్ప్లిసిట్ ఆన్ (`rateLimitProtection === true`)**: ప్రొవైడర్ కేటగరీ లేదా ఆటో-ఎనేబుల్ సేఫ్టీ నెట్ ఆన్ చేయబడిందా లేదా అనే దానితో సంబంధం లేకుండా, ఈ కనెక్షన్ కోసం రేట్-లిమిట్ ప్రొటెక్షన్ స్పష్టంగా ఎనేబుల్ చేయబడింది.
- **ఎక్స్ప్లిసిట్ ఆఫ్ (`rateLimitProtection === false`)**: ఎక్స్ప్లిసిట్ ప్రొటెక్షన్ను డిజేబుల్ చేస్తుంది, కానీ యాక్టివ్ API-కీ కనెక్షన్ను గ్లోబల్ ఆటో-ఎనేబుల్ సేఫ్టీ నెట్ నుండి ఆప్ట్-అవుట్ **చేయదు**. `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`)లో, `false` మరియు `undefined` సమానం: కేవలం `rateLimitProtection === true` మాత్రమే ఎక్స్ప్లిసిట్ ఓవర్రైడ్గా పరిగణించబడుతుంది. `rateLimitProtection` `false`గా ఉంటే (లేదా సెట్ చేయకపోతే), యాక్టివ్ API-కీ కనెక్షన్ ఇంకా ఆటో-ఎనేబుల్ కండిషన్కు మ్యాచ్ అవుతుంది మరియు రేట్-లిమిట్ ప్రొటెక్ట్ చేయబడి ఉంటుంది.
- **పర్-కనెక్షన్ ఆప్ట్-అవుట్ లేదు**: ఇతరుల కోసం ఆటో-ఎనేబుల్ను యాక్టివ్గా ఉంచుతూ, "ఈ ఒకే యాక్టివ్ API-కీ కనెక్షన్ రేట్-లిమిట్ క్యూ ప్రొటెక్షన్ లేకుండా నడవాలి" అని ఆపరేటర్ ప్రస్తుతం వ్యక్తపరచలేరు. API-కీ కనెక్షన్లను రేట్-లిమిట్ క్యూలు లేకుండా పూర్తిగా నడపడానికి, సేఫ్టీ నెట్ను గ్లోబల్గా ఆఫ్ చేయాలి (`RATE_LIMIT_AUTO_ENABLE=false` లేదా `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**సపోర్ట్ చేయబడిన రైట్ పాత్లు:**

- **`POST /api/rate-limits`**: కనెక్షన్ కోసం `rateLimitProtection`ను టాగుల్ చేయడానికి సపోర్ట్ చేయబడిన మేనేజ్మెంట్ రైట్ పాత్ (`{ connectionId: string, enabled: boolean }`). దీన్ని `enabled: true`తో కాల్ చేస్తే ఎక్స్ప్లిసిట్ ప్రొటెక్షన్ ఆన్ అవుతుంది; దీన్ని `enabled: false`తో కాల్ చేస్తే ఎక్స్ప్లిసిట్ ప్రొటెక్షన్ తొలగించబడుతుంది (అయితే ఆటో-ఎనేబుల్ ఆన్లో ఉంటే, యాక్టివ్ API-కీ కనెక్షన్లు గ్లోబల్ సేఫ్టీ నెట్ కింద కవర్ అవుతూనే ఉంటాయి).
- **`PUT /api/providers/[id]`**: ఉద్దేశపూర్వకంగా `rateLimitProtection`ను యాక్సెప్ట్ చేయ**దు** లేదా ఫ్లిప్ చేయ**దు** (#11278). `PUT /api/providers/[id]` ద్వారా ప్రొవైడర్ కనెక్షన్ మెటాడేటాను అప్డేట్ చేయడం పర్సిస్ట్ చేయబడిన రేట్-లిమిట్ ప్రొటెక్షన్ స్టేట్ను ఎప్పటికీ మార్చదు.

---

## 6. స్లో-స్ట్రీమ్ నిర్గమాంశ వాచ్డాగ్ (#9709)

ఐచ్ఛిక `resilienceSettings.streamRecovery.throughputWatchdog` గార్డ్ అప్స్ట్రీమ్ను గుర్తిస్తుంది, అది ఇప్పటికీ భాగాలను పంపుతోంది కానీ కాన్ఫిగర్ చేయబడిన ఉపయోగకరమైన-అవుట్పుట్ రేటు కంటే తక్కువ అసిస్టెంట్ అవుట్పుట్ను ఉత్పత్తి చేస్తుంది. ఇది నిష్క్రియ సమయం ముగిసే సమయానికి ఉద్దేశపూర్వకంగా భిన్నంగా ఉంటుంది: హృదయ స్పందనలు మరియు మెటాడేటా టైమర్ను రీసెట్ చేయవు మరియు పురోగతిగా పరిగణించబడవు. ఇది హార్డ్ అటెంప్ట్ డెడ్లైన్ (#9153) నుండి కూడా విభిన్నంగా ఉంటుంది, ఇది అవుట్పుట్ నాణ్యతతో సంబంధం లేకుండా సంపూర్ణ భద్రతా సీలింగ్గా ఉంటుంది.

వాచ్డాగ్కు వార్మ్-అప్ పీరియడ్ అవసరం, దాని తర్వాత పూర్తిగా రోలింగ్ విండో అవసరం. ఇది చాట్ పూర్తిలు మరియు ప్రతిస్పందనల నుండి టెక్స్ట్ డెల్టాలను గణిస్తుంది API అవుట్పుట్ ఈవెంట్లు (ఒక సాంప్రదాయిక UTF-8 బైట్ ప్రాక్సీ), వాడుక-మాత్రమే మరియు ఖాళీ ఈవెంట్లను విస్మరిస్తుంది మరియు టూల్-కాల్ లేదా రీజనింగ్ ఈవెంట్లు విమానంలో ఉన్నప్పుడు తీర్పును నిలిపివేస్తుంది. ఇది డిఫాల్ట్గా నిలిపివేయబడింది మరియు `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` తో ప్రారంభించబడుతుంది (ఆ env విలువ డిఫాల్ట్ — సేవ్ చేసిన `resilienceSettings.streamRecovery.throughputWatchdog.enabled` బూలియన్ గెలుస్తుంది; ఈ గైడ్ ఎగువన ఉన్న env-vs-డాష్బోర్డ్ ప్రాధాన్యత గమనికను చూడండి); విండో, వార్మప్, కనిష్ట రేటు మరియు కనిష్ట కొలవగల అవుట్పుట్ సాధారణ స్థితిస్థాపకత-సెట్టింగ్ల సాధారణీకరణ లేయర్తో కట్టుబడి ఉంటాయి.

ప్రారంభించబడినప్పుడు, యాక్టివ్ అప్స్ట్రీమ్ ప్రయత్నానికి మాత్రమే వాచ్డాగ్ అబార్ట్ వర్తించబడుతుంది. ఏదైనా క్లయింట్-కనిపించే బైట్లకు ముందు, ఇప్పటికే ఉన్న అదే-ఖాతా ముందస్తు పునరుద్ధరణ మార్గం ప్రయత్నాన్ని మళ్లీ తెరవవచ్చు. కమిట్ అయిన తర్వాత, స్ట్రీమ్ గుడ్డిగా రీప్లే చేయబడదు; ఇప్పటికే ఉన్న సురక్షితమైన మధ్య-ప్రవాహ కొనసాగింపు ఒప్పందం మాత్రమే ప్రత్యయాన్ని కుట్టగలదు. ఫైనలైజేషన్ ఒకే-షాట్గా మిగిలిపోయింది, కాబట్టి వినియోగ అకౌంటింగ్ మరియు సెమాఫోర్ విడుదల నకిలీవి కావు.

---

## 7. అప్స్ట్రీమ్ స్థితి పునఃప్రకటన (తప్పుగా నివేదించబడిన కోటా లోపాలు)

**పరిధి:** తాత్కాలిక కోటా పూర్తిగా వినియోగించబడిందని తప్పు HTTP స్థితితో నివేదించే ఒక అప్స్ట్రీమ్ గేట్వే.

**ఉద్దేశ్యం:** వర్గీకరణకు **ముందే** తప్పుదారి పట్టించే స్థితిని సరిచేయడం, తద్వారా దిగువ వినియోగదారులు (ఫాల్బ్యాక్ ఇంజిన్, కాంబో సమీకరణ, క్లయింట్కు కనిపించే ప్రతిస్పందన) వైఫల్య స్వభావం తిరిగి ప్రయత్నించదగినదని సరిగ్గా గుర్తించగలరు.

కొన్ని గేట్వేలు TEMPORARY quota exhaustionను తిరిగి ప్రయత్నించలేని HTTP
స్థితితో సూచిస్తాయి. `agentrouter.org` ప్రామాణిక `429`కు బదులుగా చైనీస్ బాడీ
(`用户额度不足` / `额度不足`)తో `403` (కొన్నిసార్లు `400`)ను అందిస్తుంది. Claude
Code వంటి క్లయింట్లు `403`ను శాశ్వతమైనదిగా పరిగణించి సెషన్ను నిలిపివేస్తాయి,
మరియు సవరణ లేకపోతే ఫాల్బ్యాక్ ఇంజిన్ దీనిని కోటా ఈవెంట్కు బదులుగా
`AUTH_ERROR`గా వర్గీకరిస్తుంది.

**అమలు:**

- రిజిస్ట్రీ + మ్యాచర్: `open-sse/config/upstreamStatusRestatement.ts` — ప్రతి ప్రొవైడర్ నిబంధనల జాబితా (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` ద్వారా సరిపోలింది.
- కాల్ సైట్: `open-sse/handlers/chatCore.ts`లోని `providerFailure:` బ్లాక్
  (సుమారు 3654వ లైన్), `parseUpstreamError()` అప్స్ట్రీమ్ ప్రతిస్పందనను ఎర్రర్
  HTTP స్థితితో (`!providerResponse.ok`) పార్స్ చేసిన వెంటనే, అలాగే ఏదైనా
  వర్గీకరణ ప్రారంభమయ్యే ముందు. అందువల్ల ప్రతి దిగువ వినియోగదారుకూ సవరించిన
  స్థితి కనిపిస్తుంది. `200` SSE స్ట్రీమ్లో పొందుపరచబడిన ఎర్రర్లు ప్రత్యేకమైన,
  తరువాత జరిగే స్ట్రీమ్-పార్సింగ్ మార్గాన్ని అనుసరిస్తాయి; అవి ప్రస్తుతం ఈ
  హుక్ పరిధిలోకి రావు — ఇది తెలిసిన పరిమితి, ఇంకా agentrouter యొక్క తప్పు
  స్థితికి అవసరం రాలేదు (అది ఎర్రర్ HTTP స్థితిగా కనిపిస్తుంది).
- తిరిగి ప్రయత్నించే అర్హత: `429` అనేది
  `RETRY_AFTER_ELIGIBLE_STATUSES`లో (`open-sse/services/combo/unavailableRetryGate.ts`)
  ఉంది. అందువల్ల సవరించబడిన ఎర్రర్ చెల్లని `403`గా బయటపడకుండా నిజమైన
  తిరిగి-ప్రయత్న వ్యవధిని కలిగి ఉంటుంది.
- సింథటిక్ `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) అనేది
  సవరించిన ప్రతిస్పందన **క్లయింట్కు** తెలియజేసేది మాత్రమే; అది కనెక్షన్కి
  సంబంధించిన అంతర్గత cooldown/lockout వ్యవధి కాదు — సవరించబడిన ఎర్రర్ను
  వాస్తవంగా నిర్వహించే యంత్రాంగం దానిని వేరుగా నియంత్రిస్తుంది (Connection
  Cooldown యొక్క పెరుగుతున్న backoff, §2, API-key ప్రొవైడర్లకు ప్రాథమిక
  `3s`; లేదా agentrouter వంటి ఒక్కో-మోడల్-కోటా ప్రొవైడర్లకు Model Lockout,
  §3). క్లయింట్కు ప్రకటించే 60s విండో కంటే ముందే రూటర్ అంతర్గతంగా మళ్లీ
  ప్రయత్నించడానికి అర్హత పొందవచ్చు — ఇది ఉద్దేశపూర్వకంగా ఉంచిన అదనపు
  వెసులుబాటు, బగ్ కాదు.

శాశ్వత ఎర్రర్లు (agentrouter యొక్క `无权访问模型` — ఈ మోడల్కు యాక్సెస్ లేదు)
ఎప్పటికీ పునఃప్రకటించబడవు: `textMarkers` సరిపోలినప్పటికీ `excludeMarkers`
నియమాన్ని తిరస్కరిస్తుంది. అందువల్ల ఎర్రర్ తన అసలు స్థితినే కొనసాగిస్తుంది,
మరియు ఏదీ ఎప్పటికీ తిరిగి ప్రయత్నించదు. సరిపోలిన ప్రొవైడర్ వర్గీకరణ నియమం
(`open-sse/config/providerErrorRules.ts`లోని
`agentrouter-model-access-denied`: `reason: "auth_error"`, `scope: "model"`,
ప్రకటిత `6h` ప్రాథమిక cooldown)ను
`checkFallbackError` (`open-sse/services/accountFallback.ts`)
_సాధారణ apikey-వర్గం `FORBIDDEN` ముందస్తు-రిటర్న్కు ముందు_ పరిశీలిస్తుంది.
ఇది `honorsRuleLockScope(provider)` (#10334 — ప్రస్తుతం
`providerErrorRules.ts`లోని `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist ద్వారా
agentrouterకు మాత్రమే పరిమితం)పై ఆధారపడి ఉంటుంది. నియమంలో ప్రకటించిన 6h
cooldown `fallbackResult.baseCooldownMs`గా ప్రవహిస్తుంది, అయితే ఇది ఇప్పటికీ
ముందుగా ఉన్న ఒక్కో-మోడల్-కోటా lockout మార్గాన్నే
(`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`) ఉపయోగిస్తుంది
(#10334 ద్వారా cooldown మూలం తప్ప మరేదీ మార్చబడలేదు): ఇది ప్రతి ఇతర మోడల్
lockoutల మాదిరిగానే ఆపరేటర్ యొక్క `mlSettings.maxCooldownMs` (డిఫాల్ట్
`1_800_000ms` / 30min)కు తగ్గించబడుతుంది, మరియు _నిల్వ చేయబడిన lockout కారణం_
ముందుగా హార్డ్కోడ్ చేయబడిన `"forbidden"`గానే ఉంటుంది, నియమంలోని
`"auth_error"` కాదు — కారణం స్ట్రింగ్ కాదు, cooldown వ్యవధి మాత్రమే
మొదటి నుంచి చివరి వరకు గౌరవించబడుతుంది. కనెక్షన్ స్వయంగా సక్రియంగానే ఉంటుంది;
అదే కనెక్షన్లోని సహోదర మోడళ్లపై ప్రభావం ఉండదు.

సవరించబడిన కోటా ఎర్రర్లు (`额度不足`) ప్రొడక్షన్లో ఒక ప్రొవైడర్ నియమానికి
చేరుతాయి (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, స్వంతంగా ప్రకటించిన cooldown లేదు — persistence
లేయర్ యొక్క స్కేల్ చేయబడిన backoff డిఫాల్ట్ వర్తిస్తుంది). #10334 నుంచి,
`ProviderErrorRuleMatch`లోని `scope` మొదటి నుంచి చివరి వరకు వినియోగించబడుతుంది,
కానీ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlistలో ఉన్న ప్రొవైడర్లకు మాత్రమే
(`providerErrorRules.ts` — ప్రస్తుతం `"agentrouter"` మాత్రమే,
`honorsRuleLockScope()` ద్వారా నియంత్రించబడుతుంది). మిగతా ప్రతి ప్రొవైడర్కు
`scope` #10334కు ముందు ఉన్నట్లే కేవలం సమాచారాత్మకంగానే ఉంటుంది.
`checkFallbackError` సరిపోలిన నియమంలోని scopeను `fallbackResult.ruleScope`గా
బయటపెడుతుంది; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) అనేది `ruleScope`ను కనెక్షన్-వ్యాప్త,
స్వయంగా పునరుద్ధరించుకునే సంకేతంగా గౌరవించడం నిజంగా సురక్షితమేనని నిర్ధారించే
సామూహిక గార్డ్ (scope `"connection"`, reason `quota_exhausted`, ఎప్పటికీ
`permanent` కాదు, ఎప్పటికీ `creditsExhausted` కాదు — భవిష్యత్తులో scope
`"connection"`ను శాశ్వత account స్థితితో జతచేసే నియమాన్ని నిరోధించే
రక్షణ). దీనిని రెండు వినియోగదారులు పిలుస్తారు:

- **పట్టుదల** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): పాస్త్రూ-ప్రొవైడర్లో పడిపోవడానికి బదులుగా** ప్రతి మోడల్** లాకౌట్ బ్రాంచ్ (ఏజెంట్రౌటర్ అనేది `passthroughModels: true` → `hasPerModelQuota()` రిటర్న్స్ `true`), ఇది వర్తిస్తుంది** తాత్కాలిక కనెక్షన్ కూల్డౌన్** — `testStatus: "unavailable"` + `rateLimitedUntil`, ఎప్పుడూ టెర్మినల్ స్థితి (`credits_exhausted`/`banned`/`expired`) — కాబట్టి మాన్యువల్ క్రెడెన్షియల్ రీసెట్ అవసరం కాకుండా కూల్డౌన్ ల్యాప్స్ అయిన తర్వాత కనెక్షన్ స్వీయ-రికవరీ అవుతుంది. `disableCooling: true` తో కనెక్షన్ల కోసం దాటవేయబడింది (#2997): ఆ నిలిపివేత ప్రతి మోడల్ లాకౌట్ను కూడా దాటవేస్తుంది, కాబట్టి కనెక్షన్ రూటబుల్గా ఉంటుంది (క్రింద ఉన్న "పర్-కనెక్షన్ కూలింగ్ ఆప్ట్-అవుట్" చూడండి).
- **అదే అభ్యర్థన కాంబో రూటింగ్** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): అదే గార్డు ఇన్-మెమరీ `exhaustedConnections` సెట్లో కనెక్షన్ను గుర్తు చేస్తుంది, కీడ్ `${provider}:${connectionId}`. ఇది _ఇప్పటికే దాని స్వంత టార్గెట్ ఆబ్జెక్ట్పై (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` లుక్అప్కు ముందు) — ఒక సాదా మోడల్-జాబితా కాంబోపై `connectionId` ఇప్పటికే కలిగి ఉన్న మిగిలిన ఒకే-అభ్యర్థన లక్ష్యాన్ని మాత్రమే దాటవేస్తుంది, ఇక్కడ తోబుట్టువులు వారి స్వంత `connectionId` డిక్వెస్ట్ రెస్పాన్స్ను మాత్రమే పరిష్కరిస్తారు. `X-OmniRoute-Selected-Connection-Id` హెడర్, ఆ కీలక మ్యాచ్ను ఎప్పుడూ తాకదు. ఆ సాధారణ సందర్భంలో, ఇప్పుడే అయిపోయిన ఖాతాను మళ్లీ ఉపయోగించకుండా మిగిలిన కాలుకు వ్యతిరేకంగా నిజమైన రక్షణ NOT ఈ సెట్ — ఇది పైన ఉన్న పెర్సిస్టెన్స్ లేయర్ (కనెక్షన్ యొక్క `rateLimitedUntil` ఇప్పుడు భవిష్యత్తులో ఉంది) వైఫల్యం కోసం `transientRateLimitedProviders` అణిచివేసే ఇదే గార్డుతో కలిపి ఉంటుంది ("రెండు-దశల డిజైన్" మరియు `isAgentrouterConnectionQuotaScope` బ్రాంచ్లో `targetExhaustion.ts` తో ఎడమవైపు ఉన్న కోడ్ కామెంట్ను చూడండి): `combo.ts` యొక్క `allowRateLimitedConnection` ఫోర్స్-అనుమతి (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) ప్రొవైడర్ యొక్క మిగిలిన కాళ్ళ కోసం NOT కిక్ ఇన్ చేస్తుంది, కాబట్టి క్రెడెన్షియల్ సెలక్షన్ యొక్క `rateLimitedUntil` ఫిల్టర్ (`src/sse/services/auth.ts:1238`) సాధారణంగా గౌరవించబడుతుంది మరియు మిగిలిన లెగ్ వేరొక దానిని ఎంచుకుంటుంది, — అర్హత లేని ఏజెంట్ట్రౌటర్ కనెక్షన్లో ఇది ఫోర్స్ బ్యాక్లో అందుబాటులో ఉండదు శాఖ ఇప్పుడే చల్లబడింది.

### రెండు-దశల రూపకల్పన: స్థితి పునర్వ్యాఖ్యానం, ఆపై వర్గీకరణ

స్థితి పునర్వ్యాఖ్యానం (`upstreamStatusRestatement.ts`) మరియు provider
వర్గీకరణ నియమాలు (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) రెండూ provider id మరియు text markers ఆధారంగా పనిచేసే
వేర్వేరు registries, కానీ అవి వేర్వేరు ప్రదేశాల్లో అమలై వేర్వేరు ప్రయోజనాలను అందిస్తాయి:
restatement `chatCore.ts`లో HTTP statusను ముందుగానే తిరిగి రాస్తుంది;
వర్గీకరణ నియమాలు `checkFallbackError()`లో fallback `reason`ను ఎంచుకుని
`scope` (`model` / `provider` / `connection`)ను lock చేస్తాయి
(`open-sse/services/accountFallback.ts`).

`providerErrorRules.ts`లోని `FULL_TEXT_RULE_PROVIDERS` allowlistలో
చేర్చిన providers కోసం మాత్రమే వర్గీకరణ నియమాలు పూర్తి error **text**ను
చూస్తాయి (body markers వంటి `额度不足`ను match చేయడానికి ఇది అవసరం) —
ప్రస్తుతం `"agentrouter"` మాత్రమే. మిగిలిన ప్రతి **built-in catalog** provider కోసం,
`checkFallbackError`, `getProviderErrorRuleMatch`కు structured error
(`{code, type}`)ను మాత్రమే అందిస్తుంది; ఇది header/status/code ఆధారిత నియమాలకు
సరిపోతుంది, కానీ body-text markersను చూడలేడు.
`resolveRuleMatchBody()` helper ఈ ఎంపికను నిర్వహిస్తుంది: allowlistలో ఉన్న
providersకు పూర్తి error text, మిగిలిన వాటికి structured error.
`FULL_TEXT_RULE_PROVIDERS`కు **built-in** providerను జోడించడం స్పష్టమైన
per-provider opt-in — జాబితాలో లేని ప్రతి provider కోసం default path
byte-for-byte మారకుండా ఉండటానికే ఇది ఉంది.

ఒక rule యొక్క `scope` (`model` / `provider` / `connection`) అనేది
`FULL_TEXT_RULE_PROVIDERS` నుంచి వేరు అయిన opt-in: `checkFallbackError` దాన్ని
`fallbackResult.ruleScope`గా మాత్రమే అందిస్తుంది, అలాగే downstream consumers
అదే fileలోని `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlistలో ఉన్న providers కోసం
మాత్రమే దాన్ని informational label కంటే ఎక్కువగా గౌరవిస్తారు
(`honorsRuleLockScope()` ద్వారా gate చేయబడుతుంది — ప్రస్తుతం `"agentrouter"` మాత్రమే).
Provider ఆ allowlistలో ఉన్న తర్వాత `scope: "connection"` match వాస్తవంగా ఏమి
చేస్తుందో తెలుసుకోవడానికి పైన ఉన్న "Restated quota errors"ను చూడండి.

**#11104 — operator ప్రకటించిన rules రెండు allowlistsనూ దాటవేస్తాయి.** ఒక operator
`settings.providerErrorRules` ద్వారా runtimeలో ప్రతి providerకు ruleను ప్రకటించవచ్చు
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`),
ఈ fileను మార్చాల్సిన అవసరం లేదు. Operator ruleను
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — **default**
behaviorను రక్షించడానికి ఉద్దేశించిన built-in catalog rules యొక్క allowlists —
వెనుక gate చేస్తే, ఆ settings mechanismలో ఇప్పటికే జాబితాలో ఉన్న providers తప్ప
మిగిలిన ప్రతి providerకు అది పనిచేయదు; ఎందుకంటే ruleను ప్రకటించడమే operator యొక్క
స్పష్టమైన opt-in. `resolveRuleMatchBody()` మరియు `honorsRuleLockScope()` రెండూ
ముందుగా `hasOperatorRuleForProvider()`ను తనిఖీ చేస్తాయి: operator rule ఉన్న providerకు
raw error text లభిస్తుంది మరియు అది ఏ allowlistలో ఉన్నా లేకపోయినా, దాని ప్రకటించిన
`scope` గౌరవించబడుతుంది.

**Operator ప్రకటించిన rules** (`OperatorProviderErrorRule`): ప్రతి ruleకు
ఐచ్ఛిక `status` మరియు ఐచ్ఛిక `match` ఉంటాయి (`match` error textలోని
సాధారణ, case-insensitive substring; ఇది ఎప్పుడూ RegExp కాదు, కాబట్టి ReDoSకు
కారణం కాలేదు), మరియు ఈ రెండింటిలో కనీసం ఒకదాన్ని తప్పనిసరిగా సెట్ చేయాలి.
రెండూ సెట్ చేసినప్పుడు అవి AND చేయబడతాయి; ఒక field ఇవ్వకపోతే అది ఏదైనా విలువతో
match అవుతుంది, కాబట్టి `{match: "insufficient_quota"}` ఆ codeను కలిగి ఉన్న
ఏ statusనైనా match చేస్తుంది. ముందుగా match అయిన rule గెలుస్తుంది.
`cooldownMs` గరిష్ఠంగా 30 రోజులను అంగీకరిస్తుంది; మొత్తం rules గరిష్ఠంగా 50.

**అన్ని సందర్భాలకు వర్తించే డిఫాల్ట్లు** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` ద్వారా సెట్ చేయబడతాయి): `{[provider]: {cooldownMs, scope?, reason?}}`
`cooldownMs` 1 నిమిషం నుండి 30 రోజుల వరకు ఉండవచ్చు. ఆపరేటర్ నియమం మరియు అంతర్నిర్మిత కేటలాగ్ నియమం ఏదీ సరిపోలనప్పుడు మాత్రమే, అలాగే 402, 403, 408, 429 మరియు 5xx లోపాలకు మాత్రమే డిఫాల్ట్ వర్తిస్తుంది. Request-shape లోపాలు (400, 404, 409, 413, 422) మరియు ప్రత్యేకమైన 401లకు వాటి స్వంత నిర్వహణ కొనసాగుతుంది. స్పష్టమైన `reason` లేకపోతే, `classifyError` చేసే విధంగానే కారణం status నుండి వస్తుంది. డిఫాల్ట్ను ప్రకటించడం `hasOperatorRuleForProvider()` కోసం ఆపరేటర్ నియమంగా లెక్కించబడుతుంది, కాబట్టి దాని `scope` (డిఫాల్ట్గా `"connection"`) గౌరవించబడుతుంది. డిఫాల్ట్కు ప్రభావవంతమైన cooldown, దాని `cooldownMs` మరియు provider అందించిన స్వంత retry సూచన (`Retry-After`, `x-ratelimit-reset` లేదా bodyలోని reset సూచన — connection-cooldown సెట్టింగ్లో "use upstream retry hints" ఆన్లో ఉన్నప్పుడు engine గౌరవించే అదే సూచన) వీటిలో ఎక్కువదిగా ఉంటుంది. అందువల్ల డిఫాల్ట్ చిన్న upstream సూచనను పొడిగించగలదు, కానీ నిజమైన resetను ఎప్పటికీ ముందుగా ముగించదు. స్పష్టమైన ఆపరేటర్ నియమం దాని ఖచ్చితమైన `cooldownMs`ను కొనసాగిస్తుంది. `markAccountUnavailable`లోని connection-cooldown రక్షణలను నియమం లేదా డిఫాల్ట్ ఏదీ దాటవేయదు: సక్రియంగా ఉన్న, ఎక్కువ వ్యవధి కలిగిన cooldown ఎప్పటికీ తగ్గించబడదు మరియు terminal status ఎప్పటికీ ఓవర్రైట్ చేయబడదు. `checkFallbackError`లో ముందుగా అమలయ్యే అంతర్నిర్మిత text detectorలు (credits exhausted, daily quota, account deactivated) తమకు సంబంధించిన పదబంధాల విషయంలో ఇప్పటికీ ప్రాధాన్యత పొందుతాయి.

**తెలిసిన లోటు — `providerRuleRegistry` HTTP 400 కోసం ఎప్పుడూ పరిశీలించబడదు.**
`checkFallbackError`లోని `BAD_REQUEST` శాఖ status 400ను పూర్తిగా తన స్వంత pattern arrays (`accountFallback.ts`లోని `MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` మొదలైనవి) ద్వారా వర్గీకరిస్తుంది; దాని పైనున్న `configuredRule`/`getProviderErrorRuleMatch` శాఖకు చేరుకునేలోపే return అవుతుంది. `status: 400` కలిగిన అంతర్నిర్మిత కేటలాగ్ నియమం (లేదా ఆపరేటర్ నియమం) సింటాక్స్ పరంగా చెల్లుబాటు అయినప్పటికీ ఎప్పటికీ అమలుకాదు. ప్రస్తుతం ఏ నియమమూ 400ను లక్ష్యంగా చేసుకోలేదు, కాబట్టి productionలో ఏదీ ప్రభావితం కాదు — అయితే భవిష్యత్తులో 400 నియమం అవసరమైతే ముందుగా ఈ శాఖను మార్చాలి. ఇది నియమాన్ని జోడించడం కంటే పెద్ద మార్పు, ఎందుకంటే pattern-array ప్రవర్తనపై ఇప్పటికే ఆధారపడుతున్న ప్రతి provider కోసం 400 వర్గీకరణను ఇది మార్చుతుంది; అందువల్ల ఒకే provider నియమం జోడింపు పరిధికి ఇది బయట ఉంటుంది.

### కొత్త quota-misstating gatewayను జోడించడం

1. `statusRestatementRegistry`లో ఒక rule arrayను నమోదు చేయండి
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers`
   provider-specificగా ఉంచండి; `CREDITS_EXHAUSTED_SIGNALS`తో ఢీకొనే
   సాధారణ English పదబంధాలను ఎప్పుడూ మళ్లీ ఉపయోగించవద్దు
   (`open-sse/services/accountFallback.ts`).
2. సరైన lock scopeను ఎంచుకోవడానికి classification rulesను
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`)లో
   ఐచ్ఛికంగా నమోదు చేయవచ్చు (`connection` account-wide quota కోసం,
   `model` ప్రతి-model లోపాల కోసం). ఈ దశ productionలో పూర్తి error text
   అవసరమైన providersకే ప్రభావితం అవుతుంది (body markers): అదే ఫైల్లో
   provider idను `FULL_TEXT_RULE_PROVIDERS`కు జోడించండి — లేకపోతే
   `checkFallbackError` structured `{code, type}` errorనే నియమానికి
   అందిస్తుంది, మరియు body-text rule live trafficలో ఎప్పటికీ match కాదు.
   `status`/`headers`పై మాత్రమే match అయ్యే నియమాలకు (Opencode లేదా
   Minimax నియమాల వంటివి) ఈ opt-in అవసరం లేదు. అదనంగా, నియమం
   `scope: "connection"`ను ప్రకటించి, ఉద్దేశ్యం నిజమైన connection-wide
   cooldownతో పాటు same-request combo skip కావాలంటే (కేవలం
   informational label కాకుండా), అదే ఫైల్లో provider idను
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS`కు జోడించండి — ఇదే
   `markAccountUnavailable()` (`src/sse/services/auth.ts`)లోని
   `isAgentrouterConnectionQuotaScope()`-శైలి consumptionను మరియు
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`)ను నియంత్రిస్తుంది;
   ఇది లేకపోతే `scope` `fallbackResult.ruleScope`లో కొనసాగుతుంది, కానీ
   దాని ఆధారంగా ఏ చర్యా జరగదు.
3. `tests/unit/upstream-status-restatement.test.ts` మరియు
   `tests/unit/agentrouter-error-rules.test.ts`ను అనుసరించే unit testsను
   జోడించండి (అందులో not-permanent / not-creditsExhausted guards ఉండాలి;
   అలాగే providerకు allowlist అవసరమైతే, ఆ provider కోసం మాత్రమే
   `resolveRuleMatchBody()` పూర్తి textను తిరిగి ఇస్తుందని నిర్ధారించే testను
   జోడించాలి).

`chatCore.ts`, `classifyError` లేదా comboలో ఎలాంటి మార్పులూ అవసరం లేదు.

#### ఎగ్రెస్-బకెట్డ్ లాక్ (#10880)

Providers in `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode family) are treated as IP-bucketed upstream (the opencode free tier is IP-bucketed, not account-bucketed — see #9611): a status-429 classified `quota_exhausted` **or** `rate_limit_exceeded` cools down every allowlisted-family connection whose last known egress IP matches the failing connection's, before the rotation can try them — avoiding N-1 guaranteed-failed upstream calls (same shape as #10460/#10525). `rate_limit_exceeded` ఉద్దేశపూర్వకంగా చేర్చబడింది: `markAccountUnavailable` మార్గంలో ఓపెన్కోడ్-నిర్దిష్ట నియమాలు ఎప్పటికీ సరిపోలడం లేదు ( `checkFallbackError` కి headers/body అందించబడదు, ఓపెన్కోడ్ `FULL_TEXT_RULE_PROVIDERS` లో లేదు), కాబట్టి 429 సబ్స్క్రిప్షన్-కోటా టెక్స్ట్ ("నెలవారీ వినియోగ పరిమితిని చేరుకుంది") కలిగి ఉన్న 429 టెక్స్ట్ ద్వారా `quota_exhausted` వర్గీకరించబడింది (quota-`buildSubscriptionQuotaFallback` `accountFallback.ts`; కూల్డౌన్) `status_429` నియమం — చేరుకోకముందే, కోటా-టెక్స్ట్-ఫ్రీ 429 (సాధారణ రేటు పరిమితి) `status_429` నియమం ద్వారా `rate_limit_exceeded` గా వర్గీకరిస్తుంది మరియు ఇప్పటికీ IP కుటుంబాన్ని చల్లబరుస్తుంది. అనుమతించబడిన ప్రొవైడర్ కోసం IP-బకెట్ చేయబడిన రేట్ పరిమితి అనేది అయిపోయిన కోటాకు సమానమైన సంకేతం. నిజాయితీ పరిమితులు:

- **ఉత్తమ-ప్రయత్నం** : లాక్ `proxy_logs` (24h విండో, సింక్రోనస్, కాష్ లేదు) నుండి కనెక్షన్ యొక్క చివరిగా తెలిసిన `egress_ip` పరిష్కరిస్తుంది. కోల్డ్ కాష్ (ఎగ్రెస్ IP ఎప్పుడూ ప్రోబ్ చేయబడలేదు) లేదా అడ్డు వరుస → లేదు, విఫలమైన కనెక్షన్ ఇప్పటికీ బ్రాంచ్ ద్వారా చల్లబడుతుంది (నేటిలాగే రికార్డ్ చేయబడింది), తోబుట్టువులెవరూ మాత్రమే లాక్ చేయబడరు.
- **ఎప్పుడూ టెర్మినల్ కాదు** : కూల్డౌన్ అనేది పునరుద్ధరించే కోటా విండో (`testStatus: "unavailable"`); శాశ్వత స్థితి ఎప్పుడూ IP-స్థాయి సిగ్నల్ నుండి ఉద్భవించదు. `disableCooling` కనెక్షన్లు శాఖను పూర్తిగా దాటవేస్తాయి.
- **అనుమతించబడిన కుటుంబం కోసం గ్రాన్యులారిటీ మార్పులను లాక్ చేయండి** : ఇది స్కోప్ మార్పు, తోబుట్టువుల ఆప్టిమైజేషన్ మాత్రమే కాదు. opencode అనేది `passthroughModels` ప్రొవైడర్, కాబట్టి ఈ శాఖకు ముందు ఒక 429 ప్రతి మోడల్ లాకౌట్ను ఉత్పత్తి చేసింది; ఇది ఇప్పుడు తోబుట్టువులు లేకుండా ఒకే కనెక్షన్ని నడుపుతున్న ఆపరేటర్తో సహా కనెక్షన్ కూల్డౌన్ — ఉత్పత్తి చేస్తుంది. ఇది ఓపెన్కోడ్ రూల్ టేబుల్ ఇప్పటికే సరైనదని (`scope: "connection"`, `providerErrorRules.ts`) ప్రకటించిన గ్రాన్యులారిటీ, ఓపెన్కోడ్ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` లో లేనందున ఇప్పటివరకు గౌరవించబడలేదు. బ్రాంచ్ విఫలమైన కనెక్షన్ యొక్క కూల్డౌన్ + `backoffLevel` ని వ్రాస్తుంది, కనెక్షన్-స్కోప్డ్ ఏజెంట్రూటర్ బ్రాంచ్ను ప్రతిబింబిస్తుంది మరియు — ప్రతి మోడల్ బ్లాక్ను తిరిగి ఇస్తుంది మరియు దిగువన ఉన్న సాధారణ మార్గం ఎప్పుడూ చేరుకోలేదు.
- **కాంబో చేర్చబడింది** : agentrouter శాఖ వలె, స్కోప్ ఉద్దేశపూర్వకంగా `persistUnavailableState`/`isCombo` డౌన్గ్రేడ్ని విస్మరిస్తుంది ఒక కాంబో కాలర్ 429కి వర్తిస్తుంది. ప్రతి మోడల్ లాకౌట్ ఈ స్కోప్ యొక్క బలహీనమైన రూపం కాదు, ఇది తప్పు యూనిట్: ఇది అయిపోయిన IP గురించి ఏమీ చెప్పదు, కాబట్టి ప్రతి కాల్కి కాంబో బర్నింగ్ గ్యారెంటీగా ఉంటుంది.
- **తోబుట్టువుల భద్రత** : ఒక తోబుట్టువు ఇప్పటికే టెర్మినల్ (banned/credits_exhausted) లేదా ఇప్పటికే ఎక్కువ కూల్డౌన్లో ఉన్నట్లయితే ఎప్పటికీ ఓవర్రైట్ చేయబడదు.
- **ప్రత్యేక అనుమతి జాబితా** : `EGRESS_BUCKETED_LOCK_PROVIDERS` విస్తరించడం అనేది స్పష్టమైన యజమాని నిర్ణయం; సాధారణ వైరింగ్ లేదు (నమూనా #10334/#10419). తోబుట్టువుల ప్రశ్న SQL లిటరల్గా పునరావృతం కాకుండా అదే అనుమతి జాబితాను బంధిస్తుంది, కాబట్టి దాన్ని విస్తరించడం అనేది ఒక-లైన్ మార్పుగా ఉంటుంది.
- **ఎగ్రెస్ IP భ్రమణం, రెండు దిశలు** : లుక్అప్ విండో (24గం) ఎగ్రెస్-IP కాష్ TTL (5 నిమి) కంటే చాలా వెడల్పుగా ఉంది, కాబట్టి "చివరిగా తెలిసిన IP" అనేది చరిత్ర, ప్రస్తుత స్థితి కాదు. కనెక్షన్ యొక్క ప్రాక్సీ విండోలో తిప్పబడితే లాక్ ఉండవచ్చు** మిస్** ఒక యదార్ధంగా భాగస్వామ్యం చేయబడిన IP (రికార్డు చేయబడిన IP కొత్తది, పూర్తికానిది) — మరియు సుష్టంగా ఇది ఉండవచ్చు** అప్పటి నుండి దూరంగా తిరుగుతున్న ఒక తోబుట్టువును చల్లబరుస్తుంది** అయిపోయిన IP నుండి. రెండవ సందర్భంలో ఆ తోబుట్టువు ఒక కూల్డౌన్ విండో ఖర్చు అవుతుంది; రెండూ చరిత్ర-ఆధారిత శోధన యొక్క ఉత్తమ-ప్రయత్న పరిమితులుగా ఆమోదించబడ్డాయి.
- **ఖర్చు** : `proxy_logs` యొక్క రెండు బౌండెడ్ స్కాన్లు ( `idx_pl_timestamp` ద్వారా విండో-ఫిల్టర్ చేయబడినవి), 429 ఫ్రీక్వెన్సీ వద్ద మాత్రమే. కొత్త సూచిక లేదు (మైగ్రేషన్ 134 YAGNI). మోస్తరు పరిమాణంలో ఉన్న రియల్-ట్రాఫిక్ DB కాపీపై కొలుస్తారు; అధిక-నిర్గమాంశ ఉదాహరణ అదే విండోలో దామాషా ప్రకారం ఎక్కువ వరుసలను కలిగి ఉంటుంది.

---

## ఇతర స్థితిస్థాపకత లక్షణాలు

- **22 రూటింగ్ వ్యూహాలు** (ప్రాధాన్యత, వెయిటెడ్, రౌండ్-రాబిన్, కాంటెక్స్ట్-రిలే, ఫిల్-ఫస్ట్, p2c, యాదృచ్ఛికం, తక్కువ-ఉపయోగించినది, ఖర్చు-ఆప్టిమైజ్ చేయబడినది, రీసెట్-అవేర్, రీసెట్-విండో, ఎక్స్పైరీ-ఫస్ట్, హెడ్రూమ్, కోటా-వెయిటెడ్, స్ట్రిక్ట్-రాండమ్, ఆటో, ఎల్కెజిపి, కాంటెక్స్ట్-ఆప్టిమైజ్డ్, కాష్-ఫ్యూజన్ చూడండి) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **రీసెట్-అవేర్ రూటింగ్** (v3.8.0) — కోటా రీసెట్ సమయం ద్వారా కనెక్షన్లకు ప్రాధాన్యతనిస్తుంది.
- **బ్యాక్గ్రౌండ్ మోడ్ డిగ్రేడేషన్** — ప్రతిస్పందనలు API `background: true` హెచ్చరికతో సమకాలీకరించడానికి దిగజారింది.
- **డైనమిక్ సాధనం పరిమితి గుర్తింపు** టూల్ కౌంట్ పరిమితులు తాకినప్పుడు — ప్రొవైడర్లను ఆపివేస్తుంది.
- **ఎమర్జెన్సీ ఫాల్బ్యాక్** — `OMNIROUTE_EMERGENCY_FALLBACK` ద్వారా నియంత్రించబడుతుంది; ఆపరేటర్లు పునఃప్రారంభించకుండానే ఫీచర్ ఫ్లాగ్ల పేజీ నుండి దాన్ని భర్తీ చేయవచ్చు. కాంబో టార్గెట్లు మరియు ఆటోమేటెడ్ ప్రోబ్లు (డ్యాష్బోర్డ్ ఖాతా పరీక్ష, కాంబో లైవ్ టెస్ట్, అసెస్మెంట్లు) ఎప్పుడూ తీసుకోవు, కాబట్టి పరీక్ష పరీక్షించిన ఖాతా యొక్క స్వంత లోపాన్ని నివేదిస్తుంది.

---

## OmniRoute స్వయంగా చేరుకోలేనప్పుడు

ప్రొవైడర్ సర్క్యూట్ బ్రేకర్, కనెక్షన్ కూల్డౌన్ మరియు మోడల్ లాకౌట్ అన్నీ గేట్వే లోపల నడుస్తాయి. క్లయింట్ గేట్వేని చేరుకోలేకపోతే, అది కనెక్షన్ ఎర్రర్ను పొందుతుంది. OmniRoute ఆ వైఫల్యాన్ని అడ్డుకోలేదు. క్లయింట్ మళ్లీ ప్రయత్నించాలో లేదో మరియు ఏ సందేశాన్ని చూపించాలో నిర్ణయిస్తారు.

OmniRoute వేగంగా విఫలమవుతుంది మరియు ఆటోమేటిక్ క్లయింట్-సైడ్ ఫాల్బ్యాక్ను రవాణా చేయదు. గేట్వే డౌన్లో ఉన్నప్పుడు నేరుగా ప్రొవైడర్కు అభ్యర్థనలను పంపడం వలన బడ్జెట్లు, కీలక విధానాలు, గార్డ్రైల్లు మరియు అభ్యర్థన లాగ్లు దాటవేయబడతాయి మరియు నోటీసు లేకుండా వినియోగదారు స్వంత ప్రొవైడర్ ఖాతాకు బిల్లు చేయబడుతుంది. OmniRoute లేకుండా క్లయింట్ని ఉపయోగించడానికి, దానిని స్పష్టంగా మార్చండి:

- `omniroute config disconnect claude` (లేదా `codex`) క్లయింట్ను దాని స్వంత ప్రొవైడర్కు తిరిగి చూపుతుంది. గేట్వే ఆపివేయబడిన దానితో ఇది పని చేస్తుంది: ఇది క్లయింట్ యొక్క కాన్ఫిగరేషన్ ఫైల్ను మాత్రమే ఎడిట్ చేస్తుంది మరియు `<DATA_DIR>/backups/<tool>/` లో బ్యాకప్లను మళ్లీ ఉపయోగిస్తుంది.
- `omniroute config reconnect claude` (లేదా `codex`) క్లయింట్ని కనెక్ట్ చేసినప్పుడు సేవ్ చేసిన సెట్టింగ్లతో తిరిగి OmniRoute కి పాయింట్ చేస్తుంది.

- `GET /api/health` ప్రామాణీకరణ లేకుండా ప్రత్యక్షతను తనిఖీ చేస్తుంది.
- `GET /api/health/ping` డేటాబేస్ ప్రతిస్పందిస్తుందా లేదా అనేదానితో సహా సంసిద్ధతను తనిఖీ చేస్తుంది.
- `GET /api/monitoring/health` ప్రామాణీకరించబడిన కాలర్లకు లోతైన ఆరోగ్య అవలోకనాన్ని అందిస్తుంది.
- క్లయింట్ను ప్రారంభించే ముందు`omniroute launch <tool>` `/api/monitoring/health` ప్రోబ్ చేస్తుంది. ఇది స్థానిక గేట్వేని స్వయంచాలకంగా ప్రారంభించగలదు. `--no-start` తో, చేరుకోలేని గేట్వే ఫలితంగా `GatewayUnreachable` మరియు నిష్క్రమణ కోడ్ `69`.

OmniRoute నుండి క్లయింట్ను డిస్కనెక్ట్ చేయడానికి, [రివర్ట్ క్లయింట్ కాన్ఫిగరేషన్ని](../guides/UNINSTALL.md#revert-client-configuration) అనుసరించండి.

---

## డీబగ్గింగ్

- వెయిటెడ్ కాంబో `503 all_targets_cooling_down` అని సమాధానం ఇస్తుంది (`Retry-After` సెట్ చేయబడింది, `diagnostics.excluded` ప్రతి లక్ష్యాన్ని `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`తో జాబితా చేస్తుంది) → పూల్ కాన్ఫిగర్ చేయబడి కనెక్ట్ చేయబడింది, ప్రతి లక్ష్యం కేవలం ఒక స్థితిస్థాపకత టైమర్ ద్వారా మినహాయించబడింది; `[COMBO] Weighted selection: every target excluded before dispatch — …` హెచ్చరిక కారణాలను మరియు మిగిలిన సెకన్లను పేర్కొంటుంది. అదే కాంబో నుండి వచ్చే `404 no_executable_targets` అంటే ఏ స్థితిస్థాపకత టైమర్ పాల్గోలేదని అర్థం (అమలు చేయడానికి ఏమీ లేదు, లేదా ప్రతి ఖాతా అందుబాటు పరీక్షలో విఫలమైంది). `targetResolution.ts`లో సేకరించిన మినహాయింపుల నుండి `open-sse/services/combo/pinRecovery.ts`లో నిర్మించబడింది.
- ఒక ప్రొవైడర్ యొక్క అన్ని కీలు దాటవేయబడ్డాయి → సర్క్యూట్ బ్రేకర్ స్థితిని మరియు ప్రతి కనెక్షన్ యొక్క `rateLimitedUntil`/`testStatus` రెండింటినీ తనిఖీ చేయండి.
- రీసెట్ విండో తర్వాత ప్రొవైడర్ శాశ్వతంగా మినహాయించబడింది → `getStatus()`/`canExecute()`కు బదులుగా ముడి `state`ను చదువుతున్న కోడ్.
- ఒక కీ విఫలమైంది, ఇతరులు పనిచేయాలి → సర్క్యూట్ బ్రేకర్ కంటే కనెక్షన్ కూల్డౌన్కు ప్రాధాన్యత ఇవ్వండి.
- ఒక్క మోడల్ మాత్రమే విఫలమవుతుంది → కనెక్షన్ కూల్డౌన్ కంటే మోడల్ లాక్అవుట్కు ప్రాధాన్యత ఇవ్వండి.
- స్థితి స్వయంచాలకంగా పునరుద్ధరించాలి కానీ పునరుద్ధరించడం లేదు → భవిష్యత్ టైమ్స్టాంప్ + గడువు ముగిసిన స్థితిని రిఫ్రెష్ చేసే రీడ్ పాత్ కోసం తనిఖీ చేయండి. శాశ్వత స్థితులకు మాన్యువల్ మార్పులు అవసరం.

---

## మోడల్ లభ్యత నిర్ధారించబడింది

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` డిఫాల్ట్గా ఆఫ్లో ఉంది మరియు పునఃప్రారంభించకుండానే ప్రారంభించబడవచ్చు. ఇది స్థిరమైన, సింగిల్-కీ OpenAI కనెక్షన్లకు మరియు ధృవీకరించదగిన అప్స్ట్రీమ్ చాట్-పూర్తిలు లేదా ప్రతిస్పందనల ముగింపు పాయింట్తో అనుకూల కనెక్షన్లకు వర్తిస్తుంది. ఒక స్పష్టమైన HTTP 404 తప్పనిసరిగా అప్స్ట్రీమ్కు పంపబడిన ఖచ్చితమైన మోడల్ను గుర్తించాలి. 24 గంటలలోపు రెండు స్వతంత్ర అభ్యర్థనలు ఆ కనెక్షన్, పునర్విమర్శ, ఎండ్పాయింట్ మరియు మోడల్ కోసం లేవని నిర్ధారిస్తాయి. రెండవ పరిశీలన తర్వాత 30 రోజుల తర్వాత నిర్ధారణ గడువు ముగుస్తుంది. అదే స్కోప్ కోసం ఆమోదించబడిన విజయవంతమైన ప్రతిస్పందన దానిని క్లియర్ చేస్తుంది మరియు క్రెడెన్షియల్ లేదా ఎండ్పాయింట్ మార్పులు అప్డేట్ చేయబడిన కనెక్షన్కి తాజా పునర్విమర్శను అందిస్తాయి. ప్రోబ్స్ ఇప్పటికీ మోడల్ను తనిఖీ చేయగలవు మరియు వాటి వైఫల్యాలు నిర్ధారణకు దోహదం చేయవు.

రూటింగ్ ధృవీకరించబడిన లక్ష్యాలను దాటవేస్తుంది మరియు ఇప్పటికీ మరొక కనెక్షన్ లేదా కాంబో లక్ష్యాన్ని ఎంచుకోవచ్చు. నిర్ధారిత గైర్హాజరు కారణంగా లక్ష్యం ఏదీ అర్హత పొందకపోతే, ప్రత్యక్ష చాట్ `404 model_not_found` ని అందిస్తుంది . గడువు ముగింపు క్లయింట్-ఫేసింగ్ `Retry-After` ఎప్పుడూ సరఫరా చేయదు. కేటలాగ్ దృశ్యమానత మరియు సాధారణ కూల్డౌన్లు విడివిడిగా నిర్వహించబడతాయి.

<a id="runtime-state--agent-quick-reference"></a>

## రన్టైమ్ స్టేట్ — ఏజెంట్ త్వరిత సూచన

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) నుండి యథాతథంగా తరలించబడింది కాబట్టి ఏజెంట్ గైడ్ 40k సందర్భ బడ్జెట్లో ఉంటుంది. ఇది ఎగువ విభాగాల యొక్క ఘనీభవించిన, ఏజెంట్-ముఖ వీక్షణ; సంఖ్యా విభాగాలు పూర్తి సూచనగా ఉంటాయి.

OmniRoute మూడు సంబంధిత కానీ విభిన్నమైన తాత్కాలిక-వైఫల్య విధానాలను కలిగి ఉంది. రూటింగ్ ప్రవర్తనను డీబగ్గింగ్ చేసేటప్పుడు వాటి పరిధిని వేరుగా ఉంచండి. ఒక చూపులో మ్యాప్ కోసం [3-లేయర్ రెసిలెన్స్ రేఖాచిత్రం](../diagrams/exported/resilience-3layers.svg) (మూలం: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) చూడండి.

### ప్రొవైడర్ సర్క్యూట్ బ్రేకర్

**పరిధి** : మొత్తం ప్రొవైడర్, ఉదా `glm`, `openai`, `anthropic`.

**ప్రయోజనం** : upstream/service స్థాయిలో పదే పదే విఫలమవుతున్న ప్రొవైడర్కు ట్రాఫిక్ను పంపడం ఆపివేయండి, కాబట్టి ఒక అనారోగ్య ప్రదాత ప్రతి అభ్యర్థనను నెమ్మదింపజేయదు.

**అమలు** :

- కోర్ క్లాస్: `src/shared/utils/circuitBreaker.ts`
- చాట్ gate/execution వైరింగ్: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- రన్టైమ్ స్థితి API: `src/app/api/monitoring/health/route.ts`
- షేర్డ్ రేపర్లు: `open-sse/services/accountFallback.ts`
- నిరంతర స్థితి పట్టిక: `domain_circuit_breakers`

**రాష్ట్రాలు** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: సాధారణ ట్రాఫిక్ అనుమతించబడుతుంది.
- `DEGRADED`: ముందస్తు హెచ్చరిక బ్యాండ్ — వైఫల్యాలు డిగ్రేడేషన్ థ్రెషోల్డ్ను దాటాయి కానీ బ్రేకర్ థ్రెషోల్డ్ను ఇంకా దాటలేదు; ట్రాఫిక్ ఇప్పటికీ ప్రవహిస్తుంది, డ్యాష్బోర్డ్లు హెచ్చరికను చూపుతాయి. చెల్లుబాటు అయ్యే కనెక్షన్ పరీక్ష లేదా కొత్త వైఫల్యం లేని నిశ్శబ్ద విండో దానిని `CLOSED` కి తిరిగి ఇస్తుంది (`docs/architecture/RESILIENCE_GUIDE.md` విండోను కలిగి ఉంది).
- `OPEN`: ప్రొవైడర్ తాత్కాలికంగా బ్లాక్ చేయబడింది; కాలర్లు ప్రొవైడర్-సర్క్యూట్-ఓపెన్ రెస్పాన్స్ను పొందుతారు లేదా కాంబో రూటింగ్ మరొక లక్ష్యానికి దాటవేస్తారు.
- `HALF_OPEN`: రీసెట్ సమయం ముగిసింది; ప్రోబ్ అభ్యర్థనను అనుమతించండి. విజయం బ్రేకర్ను మూసివేస్తుంది, వైఫల్యం దాన్ని మళ్లీ తెరుస్తుంది.

**డిఫాల్ట్లు** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` లో `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` ద్వారా వినియోగించబడుతుంది `src/sse/handlers/chatHelpers.ts`. మొత్తం ప్రొవైడర్ బ్రేకర్ `circuitBreakerThreshold` / `circuitBreakerReset` పై నడుస్తుంది:

| ప్రొఫైల్  | వద్ద క్షీణిస్తుంది | (`circuitBreakerThreshold`) వద్ద తెరవబడుతుంది | రీసెట్ (`circuitBreakerReset`) |
| ----- | -----------: | -----------------------------------------: | --------------------------: |
| OAuth |          `5` |                                        `8` |                       `60s` |
| API కీ |          `7` |                                       `12` |                       `30s` |

ఒక `local` ప్రొఫైల్ (`2` వైఫల్యాలు / `15s`) `PROVIDER_PROFILES` లో కూడా ఉంది, కానీ అది బ్రేకర్లోకి వైర్ చేయబడదు: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) `oauth` లేదా `apikey` మాత్రమే అంగీకరిస్తుంది మరియు `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ఆ రెండింటిలో ఒకదాన్ని అందిస్తుంది (నమోదు చేయని ప్రొవైడర్లు `apikey` పొందుతారు).

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) మరియు `providerCooldownMs` (5/10/1 min) — OAuth/API key/local కూడా నిర్వచిస్తుంది, ఇక్కడ పైన పేర్కొన్న అదే కారణంగా స్థానిక విలువలు జడంగా ఉంటాయి: ఇవి శక్తినిస్తాయి** ఆప్ట్-ఇన్ గ్లోబల్ ప్రొవైడర్ కూల్డౌన్ విండో గేట్** (`PROVIDER_COOLDOWN_ENABLED`, డిఫాల్ట్ ఆఫ్) — `open-sse/services/providerCooldownTracker.ts` లో ప్రొవైడర్-స్థాయి నమోదు `providerFailureWindowMs` లోపల `providerFailureThreshold` వైఫల్యాల తర్వాత మాత్రమే శీతలీకరణగా పరిగణించబడుతుంది, ఆపై `providerCooldownMs` కోసం చల్లబడుతుంది. అవి NOT లైవ్ బ్రేకర్ యొక్క థ్రెషోల్డ్లు — బ్రేకర్ ప్రవర్తనను ఆశించి వాటిని ట్యూన్ చేయవు. ప్రతి డిఫాల్ట్ `OMNIROUTE_PROVIDER_BREAKER_*` మరియు `OMNIROUTE_CIRCUIT_BREAKER_*` env vars ద్వారా భర్తీ చేయబడుతుంది; రన్టైమ్-ఖచ్చితమైన సూచన పట్టిక `docs/architecture/RESILIENCE_GUIDE.md` లో నివసిస్తుంది.

ప్రొవైడర్-స్థాయి వైఫల్య స్థితి మాత్రమే ప్రొవైడర్ బ్రేకర్ను ట్రిప్ చేయాలి:

```ts
(408, 500, 502, 503, 504);
```

చాలా `401`, `403`, లేదా `429` కేసులు వంటి సాధారణ account/key/model ఎర్రర్ల కోసం మొత్తం ప్రొవైడర్ బ్రేకర్ను ట్రిప్ చేయవద్దు. అవి సాధారణంగా కనెక్షన్ కూల్డౌన్ లేదా మోడల్ లాకౌట్కు చెందినవి. సాధారణ API-కీ ప్రొవైడర్ `403` అనేది టెర్మినల్ provider/account ఎర్రర్గా వర్గీకరించబడినంత వరకు తిరిగి పొందగలిగేలా ఉండాలి.

బ్రేకర్ లేజీ రికవరీని ఉపయోగిస్తుంది, బ్యాక్గ్రౌండ్ టైమర్ కాదు. `OPEN` గడువు ముగిసినప్పుడు, `getStatus()`, `canExecute()`, మరియు `getRetryAfterMs()` వంటి రీడ్లు రాష్ట్రాన్ని `HALF_OPEN` కి రిఫ్రెష్ చేస్తాయి, కాబట్టి డాష్బోర్డ్లు మరియు కాంబో క్యాండిడేట్ బిల్డర్లు గడువు ముగిసిన ప్రొవైడర్ను ఎప్పటికీ మినహాయించవు.

### కనెక్షన్ కూల్డౌన్

**పరిధి** : ఒక ప్రొవైడర్ connection/account/key.

**ప్రయోజనం** : రిక్వెస్ట్లను అందించడం కొనసాగించడానికి అదే ప్రొవైడర్ కోసం ఇతర కనెక్షన్లను అనుమతించేటప్పుడు ఒక చెడ్డ key/account తాత్కాలికంగా దాటవేయండి.

**అమలు** :

- Write/update మార్గం: `src/sse/services/auth.ts::markAccountUnavailable()`
- ఖాతా selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- కూల్డౌన్ లెక్కింపు: `open-sse/services/accountFallback.ts::checkFallbackError()`
- సెట్టింగ్లు: `src/lib/resilience/settings.ts`

ప్రొవైడర్ కనెక్షన్లలో ముఖ్యమైన ఫీల్డ్లు:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

ఖాతా ఎంపిక సమయంలో, కనెక్షన్ దాటవేయబడింది:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

కూల్డౌన్లు కూడా బద్ధకంగా ఉంటాయి: `rateLimitedUntil` గతంలో ఉన్నప్పుడు, కనెక్షన్ మళ్లీ అర్హత పొందుతుంది. విజయవంతమైన ఉపయోగంలో, `clearAccountError()` `testStatus`, `rateLimitedUntil`, ఎర్రర్ ఫీల్డ్లు మరియు `backoffLevel` లను క్లియర్ చేస్తుంది.

డిఫాల్ట్ కనెక్షన్ కూల్డౌన్ ప్రవర్తన:

- OAuth బేస్ కూల్డౌన్: `5s`.
- API-కీ బేస్ కూల్డౌన్: `3s`.
- API-కీ `429` అందుబాటులో ఉన్నప్పుడు అప్స్ట్రీమ్ రీట్రీ సూచనలను (`Retry-After`, రీసెట్ హెడర్లు లేదా అన్వయించదగిన రీసెట్ టెక్స్ట్) ఇష్టపడాలి.
- పునరావృతమయ్యే రికవరీ వైఫల్యాలు ఎక్స్పోనెన్షియల్ బ్యాక్ఆఫ్ను ఉపయోగిస్తాయి:

```ts
baseCooldownMs * 2 ** failureIndex;
```

యాంటీ-థండరింగ్-హెర్డ్ గార్డు ఒకే కనెక్షన్పై ఏకకాలిక వైఫల్యాలను పదేపదే కూల్డౌన్ లేదా డబుల్-ఇన్క్రిమెంటింగ్ `backoffLevel` పొడిగించకుండా నిరోధిస్తుంది.

టెర్మినల్ రాష్ట్రాలు కూల్డౌన్లు కావు. `banned`, `expired` (ఇది `EXPIRED_RETRY_MAX` ద్వారా N సరిహద్దుతో తిరిగి ప్రయత్నించిన తర్వాత మాత్రమే టెర్మినల్ అవుతుంది), మరియు `credits_exhausted` credentials/settings మార్పు లేదా ఆపరేటర్ వాటిని రీసెట్ చేసే వరకు అందుబాటులో ఉండకుండా ఉండటానికి ఉద్దేశించబడ్డాయి. తాత్కాలిక కూల్డౌన్ స్థితితో టెర్మినల్ స్థితులను ఓవర్రైట్ చేయవద్దు.

### మోడల్ లాకౌట్

**పరిధి** : ప్రొవైడర్ + కనెక్షన్ + మోడల్.

**ప్రయోజనం** : ఒక మోడల్ మాత్రమే అందుబాటులో లేనప్పుడు లేదా ఆ కనెక్షన్కు కోటా పరిమితంగా ఉన్నప్పుడు మొత్తం కనెక్షన్ని నిలిపివేయడాన్ని నివారించండి.

ఉదాహరణలు:

- ప్రతి మోడల్ కోటా ప్రొవైడర్లు `429` తిరిగి ఇస్తున్నారు .
- తప్పిపోయిన ఒక మోడల్ కోసం స్థానిక ప్రొవైడర్లు `404` తిరిగి ఇస్తున్నారు.
- ఎంచుకున్న Grok మోడ్ల వంటి ప్రొవైడర్-నిర్దిష్ట mode/model అనుమతి వైఫల్యాలు.

మోడల్ లాకౌట్ `open-sse/services/accountFallback.ts` లో నివసిస్తుంది మరియు అదే కనెక్షన్ని ఇతర మోడల్లకు అందించడం కొనసాగించడానికి అనుమతిస్తుంది.

### డీబగ్గింగ్ మార్గదర్శకం

- ప్రొవైడర్ కోసం అన్ని కీలు దాటవేయబడితే, ప్రొవైడర్ బ్రేకర్ స్థితి మరియు ప్రతి కనెక్షన్ యొక్క `rateLimitedUntil`/`testStatus` రెండింటినీ తనిఖీ చేయండి.
- రీసెట్ విండో తర్వాత ప్రొవైడర్ శాశ్వతంగా మినహాయించబడినట్లు కనిపిస్తే, కోడ్ `getStatus()`/`canExecute()` ఉపయోగించకుండా raw `state` రీడింగ్ చేస్తుందో లేదో తనిఖీ చేయండి.
- ఒక ప్రొవైడర్ కీ విఫలమైనప్పటికీ, ఇతరులు పని చేస్తే, ప్రొవైడర్ బ్రేకర్ కంటే కనెక్షన్ కూల్డౌన్కు ప్రాధాన్యత ఇవ్వండి.
- ఒక మోడల్ మాత్రమే విఫలమైతే, కనెక్షన్ కూల్డౌన్ కంటే మోడల్ లాక్అవుట్కు ప్రాధాన్యత ఇవ్వండి.
- ఒక రాష్ట్రం స్వీయ-పునరుద్ధరణను కలిగి ఉంటే, అది భవిష్యత్తులో timestamp/reset సమయం ముగిసింది మరియు గడువు ముగిసిన స్థితిని రిఫ్రెష్ చేసే రీడ్ పాత్ను కలిగి ఉండాలి. శాశ్వత హోదాలకు మాన్యువల్ క్రెడెన్షియల్ లేదా కాన్ఫిగర్ మార్పులు అవసరం.

---

## TLS ఫింగర్ప్రింటింగ్ & స్టెల్త్

ప్రొవైడర్-నిర్దిష్ట స్టెల్త్ (JA3/JA4, CCH, అస్పష్టీకరణ) విడిగా డాక్యుమెంట్ చేయబడింది — `docs/security/STEALTH_GUIDE.md` చూడండి (git; `/docs`లోకి కంపైల్ చేయబడలేదు).

---

## రెసిలియన్స్ టెస్టింగ్ (దశ 8 · బ్లాక్ C)

రెసిలియన్స్ లాజిక్ కోసం యూనిట్ టెస్ట్లకు మించి, మూడు టెస్ట్లు నిజమైన స్ట్రెస్/వైఫల్య పరిస్థితుల్లో రన్టైమ్ను పరీక్షిస్తాయి (అన్నీ ఇంటిగ్రేషన్/నైట్లీ — ఏదీ PRలను బ్లాక్ చేయవు):

| టెస్ట్         | ఏమిటి                                                                                                                                                        | రన్                                   |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Chaos       | ఫేక్-అప్స్ట్రీమ్ నోడ్ నిజమైన లేటెన్సీ/రీసెట్/టైమ్అవుట్/503ను ఇంజెక్ట్ చేస్తుంది; సర్క్యూట్ బ్రేకర్ ఓపెన్/రికవర్ అవుతుందని మరియు `checkFallbackError` 503ను రికవరబుల్ ఫాల్బ్యాక్గా వర్గీకరిస్తుందని ధృవీకరిస్తుంది. | `RUN_CHAOS_INT=1 npm run test:chaos` |
| Heap-growth | `--expose-gc` కింద `createSSEStream`కి ~500 స్ట్రీమ్లు; హీప్ పరిమితిని దాటి పెరిగితే ఫెయిల్ అవుతుంది (OOM గార్డ్ #3069).                                                            | `npm run test:heap`                  |
| k6 soak     | `/api/monitoring/health`పై నిరంతర లోడ్; p95/ఎర్రర్ థ్రెష్హోల్డ్లు.                                                                                                     | `k6 run tests/load/k6-soak.js` (నైట్లీ) |

`.github/workflows/nightly-resilience.yml` ద్వారా ఆర్కెస్ట్రేట్ చేయబడింది (cron + dispatch). డిఫాల్ట్ `test:integration`లో, chaos మరియు heap సెల్ఫ్-స్కిప్ అవుతాయి (`RUN_CHAOS_INT`/`--expose-gc` లేకుండా).

---

## ఇవి కూడా చూడండి

- [ఆర్కిటెక్చర్ గైడ్](./ARCHITECTURE.md) — సిస్టమ్ ఆర్కిటెక్చర్ మరియు ఇంటర్నల్స్
- [యూజర్ గైడ్](../guides/USER_GUIDE.md) — ప్రొవైడర్లు, కాంబోలు, CLI ఇంటిగ్రేషన్
- [ఆటో-కాంబో ఇంజిన్](../routing/AUTO-COMBO.md) — 16-ఫ్యాక్టర్ స్కోరింగ్, మోడ్ ప్యాక్లు
