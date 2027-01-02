# Resilience Guide (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute में तीन विशिष्ट लेकिन संबंधित लचीलापन तंत्र हैं। प्रत्येक का एक अलग दायरा और उद्देश्य है। रूटिंग व्यवहार को डीबग करते समय उन्हें अलग रखें।

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **लचीलेपन टॉगल के लिए Env-बनाम-डैशबोर्ड प्राथमिकता।** ऑप्ट-इन लचीलापन पर्यावरण — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — से वरीयता प्राप्त टॉगल केवल _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) की आपूर्ति करता है। एक बूलियन `resilienceSettings` (डैशबोर्ड → में कायम रहा** सेटिंग्स → लचीलापन** / `PATCH /api/resilience`, `key_value` में संग्रहीत) env मान पर जीत हासिल करता है: सामान्यीकरण (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) जब भी मौजूद होता है तो संग्रहीत बूलियन रखता है। परिनियोजन पर ऐसे env var को `true` पर सेट करना जहां डैशबोर्ड पहले से ही `false` सहेजता है इसलिए कुछ भी नहीं बदलता है — टॉगल को फ्लिप करता है** सेटिंग्स → लचीलापन** (या संग्रहीत फ़ील्ड साफ़ करें) इसके बजाय।

## 1. प्रदाता सर्किट ब्रेकर

**दायरा:** संपूर्ण प्रदाता (जैसे, `glm`, `openai`, `anthropic`)।

**उद्देश्य:** उस प्रदाता को ट्रैफ़िक भेजना बंद करें जो upstream/service स्तर पर बार-बार विफल हो रहा है।

**कार्यान्वयन:**

- कोर क्लास: `src/shared/utils/circuitBreaker.ts`
- वायरिंग: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- स्थिति API: `GET /api/monitoring/health`
- API रीसेट करें: `POST /api/resilience/reset`
- रैपर्स: `open-sse/services/accountFallback.ts`
- DB तालिका: `domain_circuit_breakers`

**राज्य:**

- `CLOSED` — सामान्य यातायात की अनुमति है
- `DEGRADED` — ट्रैफ़िक अभी भी अनुमत है, लेकिन उन्नत प्रदाता विफलताओं को ट्रैक किया जा रहा है; पर्याप्त सफलताओं पर, वैध कनेक्शन परीक्षण पर, या अंतिम विफलता प्रकार के लिए सबसे लंबे समय तक `OPEN` होल्ड के बाद `CLOSED` पर लौटता है (इसका `cooldownByKind` मान, अन्यथा `resetTimeout`, × `maxBackoffMultiplier`, कम से कम एक कूलडाउन) बिना किसी नई विफलता के
- `OPEN` — प्रदाता अस्थायी रूप से अवरुद्ध; कॉम्बो रूटिंग इसे छोड़ देता है
- `HALF_OPEN` — रीसेट का समय समाप्त हो गया; जांच अनुरोध की अनुमति दी गई

**कॉन्फ़िगर करने योग्य डिफ़ॉल्ट (`open-sse/config/constants.ts`, डैशबोर्ड → सेटिंग्स → लचीलापन में उजागर):**

| कक्षा      | पर अपमानित | पर खुलता है  | टाइमआउट रीसेट करें |
| --------- | ---------- | ---------- | --------------- |
| OAuth     | 5 विफलताएँ  | 8 विफलताएँ  | 60              |
| एपीआई-कुंजी | 7 असफलताएँ  | 12 असफलताएँ | 30s             |

जब कोई प्रदाता `DEGRADED` में प्रवेश करता है तो`degradationThreshold` नियंत्रित करता है; `failureThreshold` इसके खुलने और छोड़े जाने पर नियंत्रण करता है। `PROVIDER_PROFILES.local` (2 विफलताएं/15s) को `open-sse/config/constants.ts` में परिभाषित किया गया है** अभी तक वायर्ड नहीं किया गया है** : `getProviderCategory()` केवल `oauth` या `apikey` लौटाता है, इसलिए स्थानीय प्रदाता OAuth या API-कुंजी प्रोफ़ाइल का उपयोग करते हैं।

**यात्रा कोड:** केवल प्रदाता-स्तरीय स्थितियाँ `[408, 500, 502, 503, 504]`। खाता-स्तरीय त्रुटियों के लिए NOT यात्रा करें (अधिकांश 401/403/429 — वे कूलडाउन या लॉकआउट से संबंधित हैं)।

**आलसी पुनर्प्राप्ति:** जब `OPEN` समाप्त हो जाता है, `getStatus()`, `canExecute()`, `getRetryAfterMs()` स्थिति को `HALF_OPEN` पर ताज़ा करें। वही पढ़ता है (और अगली विफलता) एक पुराने `DEGRADED` `CLOSED` पर वापस क्षय करता है। किसी पृष्ठभूमि टाइमर की आवश्यकता नहीं है.

---

### ऑप्ट-इन वैश्विक प्रदाता कूलडाउन (विंडो गेट)

एक चौथा,** में चुनें** परत (`PROVIDER_COOLDOWN_ENABLED`, default** बंद** ) `open-sse/services/providerCooldownTracker.ts` में विफल प्रदाताओं की एक क्रॉस-रिक्वेस्ट मेमोरी रखता है, जिसे कॉम्बो लक्ष्य रिज़ॉल्यूशन द्वारा परामर्श दिया जाता है, इसलिए लगातार कॉम्बो अनुरोध एक प्रदाता को फिर से चलना बंद कर देते हैं जो अभी विफल हुआ है। प्रदाता-स्तरीय प्रविष्टियाँ `PROVIDER_PROFILES` विंडो गेट का सम्मान करती हैं:

| प्रोफ़ाइल | (`providerFailureThreshold`) के बाद की यात्राएँ | अंदर (`providerFailureWindowMs`) | (`providerCooldownMs`) के लिए ठंडा |
| ------- | -------------------------------------------: | ------------------------------: | -------------------------------: |
| OAuth   |                                         `10` |                         `15min` |                           `5min` |
| API कुंजी |                                         `15` |                         `30min` |                          `10min` |

प्रदाता उस सीमा से नीचे है** नहीं** ठंडा माना जाता है; एक सफलता खिड़की साफ़ कर देती है. कनेक्शन-स्तरीय प्रविष्टियाँ (`provider:connectionId`) इसके बजाय घातीय `minRetryCooldownMs → maxRetryCooldownMs` बैकऑफ़ रखती हैं। ओवरराइड: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`। प्रतिगमन गार्ड: `tests/unit/provider-cooldown-window-gate.test.ts`।

## 2. कनेक्शन कूलडाउन

**दायरा:** एकल प्रदाता connection/account/key.

**उद्देश्य:** एक खराब कुंजी को छोड़ दें जबकि उसी प्रदाता के लिए अन्य कनेक्शन सेवा देते रहें।

**कार्यान्वयन:**

- अनुपलब्ध चिह्नित करें: `src/sse/services/auth.ts::markAccountUnavailable()`
- चयन: `getProviderCredentials*` एक ही फ़ाइल में
- कूलडाउन कैल्क: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिंग्स: `src/lib/resilience/settings.ts`

**प्रति कनेक्शन फ़ील्ड:**

- कूलडाउन समाप्त होने तक `rateLimitedUntil` — टाइमस्टैम्प
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — घातीय बैकऑफ़ काउंटर

**डिफ़ॉल्ट कूलडाउन:**

- OAuth आधार: 5s
- एपीआई-कुंजी आधार: 3एस
- एपीआई-कुंजी 429: अपस्ट्रीम `Retry-After` /reset headers/parseable रीसेट टेक्स्ट को प्राथमिकता देता है
- बैकऑफ़: `baseCooldownMs * 2 ** failureIndex`

**प्रति-प्रदाता पुनः प्रयास में देरी।** प्रदाता विवरण पृष्ठ में एक है** पुन: प्रयास में देरी** चयन करें (स्वचालित, 15 सेकंड से 1 घंटे तक)। यह `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, `PATCH /api/resilience` के माध्यम से) बचाता है। जब दर-सीमा त्रुटि में कोई अपस्ट्रीम पुनः प्रयास संकेत नहीं होता है, तो वह मान प्रदाता के लिए स्केल किए गए बैकऑफ़ को बदल देता है और `backoffLevel` को 0 (`open-sse/services/rotationConfig.ts::overrideFor`) पर रीसेट कर देता है। दर-सीमित त्रुटि के लिए प्राथमिकता, सबसे पहले उच्चतम: अपस्ट्रीम पुनः प्रयास संकेत, फिर प्रति-कनेक्शन `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, फिर प्रति-प्रदाता पुनः प्रयास विलंब, फिर env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, फिर स्केल्ड बैकऑफ़। स्वतः फ़ील्ड हटा देता है. यह केवल दर-सीमा कारण को प्रभावित करता है, अंतिम स्थिति को कभी नहीं।

**प्रति प्रदाता आंतरिक `Retry-After` सीमा।** एक वैकल्पिक `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (पूर्णांक, 1-2592000, `PATCH /api/resilience`, डिफ़ॉल्ट रूप से खाली) एक NEW आंतरिक प्रतीक्षा को सीमित करता है जो अपस्ट्रीम `Retry-After` हेडर से आता है: `checkFallbackError()` में connection/model कोल्डाउन, स्ट्रीमिंग और गैर-स्ट्रीमिंग त्रुटि पथ (`internalRetryAfterMs`) द्वारा पढ़ा गया आंतरिक प्रतीक्षा, कुंजी-स्वास्थ्य ठहराव और Codex रोटेशन कोल्डाउन। यह प्रभावी प्रोफ़ाइल में `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) के रूप में हल हो जाता है। नियम:

- केवल सेटिंग सहेजे जाने के बाद बनाई गई प्रतीक्षा को सीमित किया गया है; पहले से संग्रहीत कूलडाउन अपने मूल समय पर समाप्त हो जाते हैं।
- सीलिंग सेट के साथ, `Retry-After` सख्ती से पढ़ा जाता है: सकारात्मक पूरे सेकंड या भविष्य की HTTP तिथि। `60junk`, `-1`, `0`, `1.5` और समाप्त तिथियों को हटा दिया जाता है, और एक वैध `X-RateLimit-Reset` तब भी अपनी मूल अवधि के साथ लागू होता है (इसे कभी भी सीमित नहीं किया जाता है)।
- स्पष्ट नियम कूलडाउन, दैनिक (TPD), साप्ताहिक और सत्र कोटा पथ, बॉडी/`RetryInfo` संकेत और सिंथेटिक गेटवे पुनर्कथन अपनी स्वयं की समय सीमा रखते हैं।
- क्लाइंट को वापस भेजा गया `Retry-After` स्ट्रीमिंग और गैर-स्ट्रीमिंग त्रुटियों में समान रूप से, मान के साथ या उसके बिना, इस सेटिंग द्वारा कैप नहीं किया गया है: यह अपस्ट्रीम द्वारा भेजे गए जैसा ही रहता है, केवल `CLIENT_RETRY_AFTER_MAX_SECONDS` के अधीन है।
- बिना किसी मूल्य वाला प्रदाता पिछले व्यवहार को बिल्कुल वैसा ही रखता है। कोई फीचर ध्वज नहीं है.

**वज्ररोधी-झुंड रक्षक:** समवर्ती विफलताओं को ओवर-एक्सटेंडिंग कोल्डाउन या डबल-इंक्रीमेंटिंग `backoffLevel` से रोकता है।

**समवर्ती-सीमा 429 बैकऑफ़ सीढ़ी पर नहीं चढ़ते हैं।** एक `429` जिसका शरीर एक समवर्ती सीमा ("बहुत अधिक समवर्ती अनुरोध", "समवर्ती सीमा", "समानांतर अनुरोध सीमा", GLM `并发数过高`) की रिपोर्ट करता है, इसका मतलब है कि खाता स्वस्थ है लेकिन व्यस्त है। `checkFallbackError()` कारण `concurrency_limited` लौटाता है: अब अगले कनेक्शन पर विफल, इसे एक निश्चित `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) या अपस्ट्रीम पुनः प्रयास संकेत के लिए ठंडा करें, `backoffLevel` अपरिवर्तित रखें, और `skipProviderBreaker` सेट करें। एक स्पष्ट कोटा निकाय अभी भी जीतता है, इसलिए एक निकाय जो कोटा पैटर्न से भी मेल खाता है वह कोटा निर्णय पर कायम रहता है। जांच: `src/shared/utils/classify429.ts` में `looksLikeConcurrencyLimit()` ; फैसला: `open-sse/services/accountFallback/concurrencyLimit429.ts`। `classify429()` (ब्रेकर का `FailureKind`) अपरिवर्तित है और अभी भी इन निकायों के लिए `rate_limit` पढ़ता है।

**स्ट्रीम सामग्री स्टॉल खाते को ठंडा नहीं करते हैं।** जब कंटेंट-स्टॉल वॉचडॉग (`open-sse/utils/streamHandler.ts`) उस स्ट्रीम को छोड़ देता है जिसने समय पर कोई मॉडल आउटपुट नहीं भेजा है, `markAccountUnavailable()` कनेक्शन पर त्रुटि रिकॉर्ड करता है लेकिन कोई कूलडाउन सेट नहीं करता है: स्टॉल उस अनुरोध से संबंधित होता है, जो अक्सर बिना किसी आउटपुट के एक लंबा तर्क होता है। ऑपरेटर `resilienceSettings.streamStallCooldown.enabled` (डिफ़ॉल्ट `false`) के साथ वापस ऑप्ट इन कर सकते हैं।

**`p2c` खाता चयन के लिए ऑप्ट-इन विलंबता संकेत।** प्रत्येक प्रेषित प्रयास एक इन-मेमोरी रोलिंग विंडो में प्रति कनेक्शन (और प्रति कनेक्शन + मॉडल) के समय-से-पहले-बाइट और परिणाम को रिकॉर्ड करता है: 15 मिनट के भीतर अंतिम 20 नमूने (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` से `src/sse/handlers/chatHelpers.ts` में रिकॉर्ड किए गए)। जब `resilienceSettings.p2cLatency.weight` `0` (रेंज 0-20, डिफ़ॉल्ट `0` = बंद) से ऊपर है, तो `src/sse/services/auth.ts` में `compareP2CConnections()` जोड़ी के प्रत्येक उम्मीदवार के लिए `weight` अंक जोड़ता है। इसका आधा हिस्सा तेज उम्मीदवार के अनुपात के रूप में विलंबता से आता है (दोगुना धीमा पूरा आधा लेता है) और आधा रोलिंग त्रुटि दर से आता है। यह शब्द तभी लागू होता है जब दोनों उम्मीदवारों के पास कम से कम 3 नमूने हों, इसलिए नए खातों पर जुर्माना नहीं लगाया जाता है, और इसकी सीमा कोटा-अवरुद्ध और कोटा-समाप्त दंड के नीचे रहती है। उस नियम का मतलब है कि एक धीमा खाता उस मुकाबले में जीत हासिल करता रहता है जिसे कभी आज़माया नहीं गया है, इसलिए बिना आज़माए खाते को उसका पहला नमूना कभी नहीं मिलता है। `p2cLatency.oneSidedFloorMs` (रेंज 0-600000, डिफ़ॉल्ट `0` = बंद) एक तरफा तुलना का विकल्प चुनता है: जब केवल एक उम्मीदवार के पास 3 नमूने होते हैं, तो यह विलंबता दंड लेता है यदि इसका औसत TTFB फर्श से ऊपर है, फर्श के खिलाफ मापा जाता है (दो बार फर्श पूरा आधा लेता है), साथ ही इसकी त्रुटि दर आधी होती है। परीक्षण न किए गए उम्मीदवार को कभी दंडित नहीं किया जाता है। यह अपना कोई सर्किट नहीं जोड़ता है: विफल खातों को अभी भी कूलडाउन, लॉकआउट और ब्रेकर परतों द्वारा नियंत्रित किया जाता है। एक तरफा फर्श जोड़ने के लिए इसे `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, या `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` के साथ सेट करें।

**रीज़निंग फ़्रेम सामग्री-स्टॉल बजट को पुनरारंभ करते हैं।** एक तर्क मॉडल अपने पहले दृश्यमान टोकन से पहले मिनटों तक सोच सकता है: Claude `thinking_delta` फ्रेम को स्ट्रीम करता है जिसका सोच पाठ खाली हो सकता है, और Responses API एक के बाद एक तर्क आइटम को स्ट्रीम करता है। `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) इन फ़्रेमों को पहचानता है, और वॉचडॉग टर्न को रद्द करने के बजाय प्रत्येक पर अपना बजट पुनः आरंभ करता है। वे अभी भी मॉडल आउटपुट नहीं हैं, इसलिए एक मोड़ जो केवल तर्क के साथ समाप्त होता है उसे अभी भी खाली बताया जाता है, और एक मोड़ जो तर्क करना बंद कर देता है और केवल दिल की धड़कन भेजता है वह अभी भी निगरानी में जाता है।

Kiro के बाइनरी `reasoningContentEvent` फ्रेम एक गैर-रिक्त हस्ताक्षर के साथ निष्पादक के माध्यम से इस तर्क गतिविधि को एक खाली `reasoning_content` डेल्टा के रूप में संरक्षित करते हैं। हस्ताक्षर अग्रेषित नहीं किया गया है. मेटाडेटा, अधूरे फ़्रेम और खाली हस्ताक्षर सामग्री बजट को पुनरारंभ नहीं करते हैं; स्वतंत्र सक्रिय-स्ट्रीम टाइमआउट और क्लाइंट रद्दीकरण अभी भी लागू होता है (`open-sse/executors/kiro/reasoning.ts`)।

**टर्मिनल स्थितियाँ (NOT कोल्डाउन):**

- `banned` — प्रतिबंधित-कीवर्ड / खाता-प्रतिबंध पहचान द्वारा सेट किया गया है (देखें [BAN_DETECTION](../security/BAN_DETECTION.md) )। अपस्ट्रीम प्रति-अनुरोध अस्वीकार (`request_rejected`, उदाहरण के लिए Anthropic OAuth 403 "अनुरोध की अनुमति नहीं है") इसे कभी भी सेट न करें: उन्हें प्रति कनेक्शन और मॉडल के अनुसार गिना जाता है और उस मॉडल को `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 घंटे) पर बढ़ते कूलडाउन के साथ रोटेशन से बाहर ले जाता है, या जब कोई मॉडल ज्ञात नहीं होता है तो कनेक्शन को ठंडा करता है — `open-sse/services/requestRejectedStreak.ts`
- `expired` (घातीय बैकऑफ़ — के साथ बाउंडेड रिट्रीज़ — `EXPIRED_RETRY_MAX = 3` के बाद टर्मिनल में संक्रमण ताकि खाता स्थायी रूप से निष्क्रिय होने से पहले क्षणिक OAuth त्रुटियां स्वयं ठीक हो सकें)
- `credits_exhausted`

ये तब तक बने रहते हैं जब तक कि क्रेडेंशियल बदल नहीं जाते या कोई ऑपरेटर उन्हें रीसेट नहीं कर देता। टर्मिनल स्थिति को क्षणिक कूलडाउन स्थिति के साथ अधिलेखित न करें।

**आलसी पुनर्प्राप्ति:** जब `rateLimitedUntil` समाप्त हो जाता है, तो कनेक्शन फिर से योग्य हो जाता है। सफल उपयोग पर, `clearAccountError()` सभी त्रुटि फ़ील्ड साफ़ कर देता है।

### प्रति-कनेक्शन कूलिंग ऑप्ट-आउट (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` प्रत्येक क्षणिक विफलता के दौरान कनेक्शन को निष्क्रिय रखता है। त्रुटि अभी भी रिकॉर्ड की गई है (`lastError`, `errorCode`), लेकिन:

- निरंतर शीतलन कभी चिपकता नहीं है: `src/lib/db/providers.ts` में `buildMergedConnectionUpdate()` एक भविष्य `rateLimitedUntil`, एक क्षणिक `testStatus` (`unavailable` / `rate_limited`) और `backoffLevel` `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) के माध्यम से गिराता है, चाहे जो भी लेखक ने उन्हें बनाया हो; `setConnectionRateLimitUntil()` एक नो-ऑप है;
- फ़्लैग को सक्षम करने से जो पहले से मौजूद था वह साफ़ हो जाता है, और `clearCoolingForOptedOutConnections()` स्टार्टअप पर ऐसी पंक्तियों को साफ़ कर देता है;
- मॉडल लॉकआउट (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex चाइल्ड (codex/spark) कूलडाउन, कनेक्शन-स्कोप्ड सर्किट ब्रेकर, कॉम्बो प्रति-कनेक्शन कूलडाउन ट्रैकर, अकाउंट सेमाफोर ब्लॉक और रेट-लिमिट मैनेजर का अपस्ट्रीम पॉज़ सभी `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s कैश) पढ़ते हैं।

टर्मिनल स्थितियाँ (`banned`, `expired`, `credits_exhausted`, `deactivated`) अभी भी कनेक्शन को हटा देती हैं, और इसी तरह Claude "अतिरिक्त उपयोग को अवरुद्ध करता है" गार्ड खर्च करता है (`lastErrorSource: "extra_usage"`), जो कूलिंग के बजाय ऑपरेटर की नीति है। प्रदाता-व्यापी तंत्र (प्रदाता सर्किट ब्रेकर, प्रदाता कूलडाउन विंडो) अप्रभावित हैं।

### Claude OAuth उपयोग दीवार: निम्न-प्राथमिकता लेन + सत्र-सीमा रीसेट

**दायरा:** एक Claude सदस्यता (OAuth) कनेक्शन। दोनों विशेषताएं हैं** प्रति कनेक्शन ऑप्ट-इन करें** (संपादित करें कनेक्शन → Claude अनुभाग → `lowPriorityMode` / `autoLimitReset` `providerSpecificData` में, दोनों डिफ़ॉल्ट बंद) और दर्पण Claude Code के `/low-priority` और `/limit-reset` कमांड (तार अनुबंध Claude Code 2.1.263 से कैप्चर किया गया)।

**कार्यान्वयन:**

- राज्य मशीन + प्रतिक्रिया वर्गीकरण: `open-sse/services/claudeLowPriority.ts`
- status/claim क्लाइंट रीसेट करें: `open-sse/services/claudeLimitReset.ts`
- निष्पादक हुक (हेडर इंजेक्शन + समान-खाता पुनः प्रयास): `open-sse/executors/base.ts::execute()`
- ऑप्ट-इन दृढ़ता: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**चालू कर देना:** 5 घंटे की उपयोग दीवार — a `429` जिसके हेडर में `anthropic-ratelimit-unified-status: rejected` होता है और, जब खाता पात्र होता है, `anthropic-ratelimit-unified-slow-offer: treatment`। उस पहली दीवार 429 से पहले कुछ भी नहीं भेजा जाता है; एकीकृत हेडर के बिना बर्स्ट 429 सामान्य कूलडाउन पथ से गुजरता है।

**निचली-प्राथमिकता वाली लेन** (`lowPriorityMode`):

- दीवार 429 पर निष्पादक प्रस्ताव स्वीकार करता है और तुरंत पुनः प्रयास करता है** वही** `anthropic-usage-limit: slow` के साथ खाता; घोषित `anthropic-ratelimit-unified-reset` (+ 60s ग्रेस) तक लेन सक्रिय रहती है और उस विंडो में प्रत्येक अनुरोध में हेडर होता है। इंटरसेप्ट किया गया 429 कभी भी `handleChatCore` तक नहीं पहुंचता है, इसलिए कनेक्शन है** नहीं** ठंडा होने पर रखें और घुमाएँ नहीं।
- बाद की प्रतिक्रियाओं पर `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` लेन बनाए रखें; `slot_busy` (429) या एक `529` सर्वर के `anthropic-ratelimit-unified-slow-retry-after` (डिफ़ॉल्ट 20s, क्लैंप 5-600s, ± 30% जिटर) की प्रतीक्षा करें और पुनः प्रयास करें, लेन समाप्त होने के बाद `anthropic-ratelimit-unified-slow-max-wait` (डिफ़ॉल्ट 20 मिनट, क्लैंप 1 मिनट-6 घंटे) — द्वारा सीमित और 10 मिनट का कूल-ऑफ ब्लॉक पुनः स्वीकृति। प्रतीक्षा को अतिरिक्त रूप से अनुरोध के स्वयं के अपस्ट्रीम-स्टार्ट टाइमआउट (`resolveFetchStartTimeout`, 10 मिनट डिफ़ॉल्ट रूप से) शून्य से 5 एस मार्जिन के बचे हुए हिस्से द्वारा सीमित किया गया है: उस सीमा के बिना 20 मिनट का डिफ़ॉल्ट अधिकतम-प्रतीक्षा अनुरोध से अधिक समय तक रहेगा और नींद को मध्य-प्रतीक्षा में निरस्त कर दिया जाएगा, सुंदर `max_wait` अंत + कूल-ऑफ के बजाय एक `TimeoutError` सामने आएगा।
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, एक 5h-विंडो रोलओवर, या `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (जो इसे किसी भी स्थिति पर `extra_usage` के रूप में समाप्त करता है, क्योंकि भुगतान किया गया ओवरएज अब दीवार को कवर करता है) लेन समाप्त करें; फिर प्रतिक्रिया सामान्य शीतलन पथ पर प्रवाहित होती है। `budget_exhausted` घोषित बजट रीसेट (≤ 8 दिन) तक याद रखा जाता है।
- दीवार की जांच निष्पादक के स्वयं के 400-संचालित इंट्रा-प्रयास रिट्रीट (संदर्भ संपादन, thinking/effort क्लैंप, परम ऑटो-लर्न) के बाद चलती है, इसलिए एक दीवार 429 जो केवल उन रिट्रीटों में से एक पर सतह होती है, अभी भी कूलडाउन पथ तक पहुंचने के बजाय इंटरसेप्ट की जाती है।
- राज्य प्रति कनेक्शन इन-मेमोरी है (पुनः स्वीकार करने के लिए पुनः आरंभ करने पर एक अतिरिक्त दीवार 429 खर्च होती है)।

**सत्र-सीमा रीसेट** (`autoLimitReset`, लेन से पहले प्रयास किया गया जब दोनों चालू हों):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ब्लॉक; जब `arm: "reset"` और `available: true`, `{ "program": "juniper_tide" }` के साथ `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` से संगठन UUID, बूटस्ट्रैप फ़ॉलबैक)।
- `result: reset|not_limited` → अनुरोध को पूरी गति से पुनः प्रयास किया जाता है (कोई धीमा हेडर नहीं)। `already_used` / `not_offered` memoise `next_available_at` (डिफ़ॉल्ट एक सप्ताह); कोई भी विफलता 15 मिनट पीछे चली जाती है। रीसेट सप्ताह में एक बार होता है और फिर भी इसे साप्ताहिक सीमा में गिना जाता है।

प्रतिगमन गार्ड: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`।

### बैंक्ड रीसेट स्वतः लागू करें

**दायरा:** Codex और Claude सदस्यता (OAuth) कनेक्शन।** में चुनें** : `bankedResetAutoApply` सेटिंग बंद है और डिफ़ॉल्ट रूप से `dry-run` मोड में है (सेटिंग्स → AI → ऑटो-लागू बैंक्ड रीसेट)।

**उद्देश्य:** जब कोई खाता उपयोग की दीवार से टकराता है, तो प्रदाता सीमा पृष्ठ पर "रिडीम" दबाने के लिए ऑपरेटर की प्रतीक्षा करने के बजाय, बैंक किए गए रीसेट को स्वयं खर्च करें।

| क्रेडिट प्रकार (`creditTypes`) | क्या छुड़ाया जाता है                    | यह कहां चलता है                                 |
| --------------------------- | ----------------------------------- | --------------------------------------------- |
| `codexCredits`              | Codex क्रेडिट रीसेट करें                 | पृष्ठभूमि कार्य, हर 60 सेकंड में                      |
| `claudeCredits`             | Claude बैंकीकृत अनुदान (`GRANT` क्रेडिट)  | पृष्ठभूमि कार्य, हर 60 सेकंड में                      |
| `claudeSessionReset`        | Claude साप्ताहिक सत्र-सीमा रीसेट (ऊपर) | प्रति-खाता टॉगल के समान नीति के माध्यम से अनुरोध पथ |

**कार्यान्वयन:**

- शुद्ध निर्णय (दोनों पथों के लिए एक नियम निर्धारित): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- पृष्ठभूमि कार्य: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` में प्रारंभ)
- Claude अनुरोध-पथ गेट: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` में `setClaudeLimitResetPolicy()` के माध्यम से पंजीकृत
- इतिहास, कैप्स और वेबहुक: `src/lib/usage/bankedResetAudit.ts`
- इतिहास API: `GET /api/settings/banked-reset-auto/history?limit=50` (प्रबंधन प्राधिकरण)

**निर्णय आदेश** (पहला असफल नियम दर्ज कारण है):

1. सुविधा बंद, क्रेडिट प्रकार बंद, या खाता दायरे से बाहर (`accountScope` `all` / `selected` प्लस प्रति-खाता `connections` मानचित्र)।
2. वैकल्पिक UTC शेड्यूल के बाहर (`startHourUtc` > `endHourUtc` आधी रात को पार करता है)।
3. पिछले 24 घंटों में कैप्स: `maxPerAccountPerDay` (1), `maxPerDay` (3), और `minSpacingMinutes` (30) किन्हीं दो मोचनों के बीच।
4. ट्रिगर: एक दीवार वाली `session` या `weekly` विंडो ( `getQuotaWindowStatus().reachedThreshold` से पढ़ें, `isAccountQuotaExhausted()` नहीं, जो केवल खर्च की गई प्रत्येक विंडो के साथ एक खाते की रिपोर्ट करती है), या उस खाते पर `expiringCreditHours` (24) के भीतर समाप्त होने वाला क्रेडिट जिसने कम से कम `expiringCreditMinUsedPercent` (50) का उपयोग किया है।
5. प्राकृतिक-रीसेट गार्ड: जब दीवार वाली 5-घंटे की विंडो `sessionResetGuardMinutes` (90), या दीवार वाली साप्ताहिक विंडो `weeklyResetGuardHours` (12) के भीतर रीसेट हो जाती है, तो छोड़ें।
6. साप्ताहिक तल: जब साप्ताहिक शेष `weeklyFloorPercent` (10) से कम हो तो 5 घंटे का रीसेट छोड़ दें।
7. `last-resort` मोड: छोड़ें जबकि उसी प्रदाता के किसी अन्य इन-स्कोप खाते में दोनों विंडो में कम से कम `poolHeadroomPercent` (10) बचा हो। एक्सपायरिंग-क्रेडिट ट्रिगर्स इसे बायपास कर देते हैं।
8. `dry-run` एक पंक्ति रिकॉर्ड करता है और कुछ भी रिडीम नहीं करता; `last-resort` और `eager` रिडीम करें।

गुम कोटा डेटा कभी भी मोचन को अनलॉक नहीं करता है: एक अज्ञात रीसेट समय या साप्ताहिक उपयोग स्किप हो जाता है।

**Claude सत्र रीसेट:** सुविधा बंद होने पर, या `claudeSessionReset` बंद होने पर, प्रति-खाता `autoLimitReset` टॉगल बिल्कुल पहले की तरह ही निर्णय लेता है। दोनों के चालू होने पर, यह सुविधा प्रति-खाता टॉगल को प्रतिस्थापित कर देती है: एक इन-स्कोप खाता केवल तभी दावा कर सकता है जब पॉलिसी इसकी अनुमति देती है, और `dry-run` मोड में कोई दावा नहीं किया जाता है।

**सुरक्षा:** कार्य प्रति टिक अधिकतम एक क्रेडिट को भुनाता है, क्रेडिट को सूचीबद्ध करने से पहले निर्णय लेता है (एक छोड़े गए खाते को कभी भी सूचीबद्ध नहीं किया जाता है), निष्क्रियता कुंजी `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` उपयोग करता है, और असफल लिस्टिंग या मोचन के बाद 1 घंटे के लिए खाते को बंद कर देता है। प्रत्येक मोचन, विफलता और ड्राई-रन निर्णय `audit_log` को लिखा जाता है (`action: "bankedReset.redeem"`, कोई टोकन या क्रेडिट आईडी नहीं); कैप्स को उन पंक्तियों से गिना जाता है, इसलिए वे पुनरारंभ होने से बचे रहते हैं। सफल रिडेम्प्शन भी `provider.reset_redeemed` वेबहुक को सक्रिय करता है।

प्रतिगमन गार्ड: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`।

### सत्र आत्मीयता (#7274)

**दायरा:** एक क्लाइंट सत्र (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` हेडर) को एक कनेक्शन पर पिन किया गया है,** कोई** प्रदाता.

**उद्देश्य:** सभी अनुरोधों के लिए एक ही खाते पर मल्टी-टर्न एजेंट (Claude Code, एडर, कस्टम एजेंट) रखें, जिससे प्रति-खाता सत्र स्थिति वाले प्रदाताओं पर क्रॉस-अकाउंट संदर्भ हानि और बार-बार कोल्ड-स्टार्ट 429 को कम किया जा सके।

**कार्यान्वयन:**

- TTL संकल्प: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- पिन selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- नए पिन: `fill-first`, `priority` और `cost-optimized` प्राथमिकता क्रम में पहले पात्र खाते में एक नया सत्र पिन करते हैं (खातों को उनकी समवर्ती सीमा पर छोड़ देते हैं), इसलिए निचली प्राथमिकताएँ केवल विफल रहती हैं। `expiry-first` `expiryFirstOrder: "deadline"` के साथ इसे उस खाते में पिन करता है जिसका कोटा पहले रीसेट होता है। अन्य खाता रणनीतियाँ, और `expiry-first` अपने डिफ़ॉल्ट `rate` क्रम में, इसे कम से कम हाल ही में उपयोग किए गए खाते (`startsNewSessionsOnLru()`) पर पिन करें।
- हेडर निष्कर्षण (जेनेरिक, कोई भी प्रदाता): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- स्थायी पिन तालिका: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- सेटिंग: `sessionAffinityTtlMs` (एमएस में वैश्विक TTL, `0` अक्षम करता है) — `src/lib/db/settings.ts`। माइग्रेशन `124_generic_session_affinity_ttl.sql` द्वारा कोडेक्स-केवल `codexSessionAffinityTtlMs` से नाम बदला गया, जो किसी भी पूर्व-कॉन्फ़िगर Codex TTL नए डिफ़ॉल्ट के रूप में ले जाता है।

#7274 से पहले, `codex` छोड़कर प्रत्येक प्रदाता के लिए `resolveSessionAffinityTtlMs()` को `0` में हार्ड-बेल किया गया था, इसलिए TTL सेटिंग (और सत्र हेडर) का कहीं और कोई प्रभाव नहीं पड़ा, भले ही पिनिंग तंत्र और हेडर निष्कर्षण पहले से ही प्रदाता-अज्ञेयवादी थे। सुधार ने उस शीघ्र-वापसी को हटा दिया; वैश्विक स्तर पर `0` से ऊपर सेट होने के बाद TTL अब प्रत्येक प्रदाता पर समान रूप से लागू होता है।

तीन सत्र-एफ़िनिटी हेडर को कभी भी अपस्ट्रीम में अग्रेषित नहीं किया जाता है — निष्पादक क्लाइंट हेडर को पास करने के बजाय स्क्रैच से अपने स्वयं के अपस्ट्रीम हेडर का निर्माण करते हैं, इसलिए यह केवल एक आंतरिक सहसंबंध आईडी रहता है।

### निरस्त क्रेडेंशियल के बाद विफलता (`revokedCredentialFailover`)

**दायरा:** एक ग्राहक अनुरोध (कॉम्बो अनुरोध का प्रत्येक लक्ष्य इसे साझा करता है)। में चुनें; अनुपस्थित या `any-account` डिफ़ॉल्ट फ़ेलओवर रखता है।

**उद्देश्य:** जब कोई खाता निरस्तीकरण-वर्ग 401 (`token_invalidated`, `token_revoked`, एक अस्वीकृत ताज़ा टोकन, एक निष्क्रिय खाता) के साथ उत्तर देता है, तो डिफ़ॉल्ट राउटर अगले खाते पर अनुरोध को फिर से चलाता है। OAuth सीटों के लिए जो एक अपस्ट्रीम कार्यक्षेत्र साझा करती हैं (उदाहरण के लिए कई ChatGPT Business/Team सीटें), जो उसी कार्यक्षेत्र की सहोदर सीट पर निरस्त सीट पर शुरू हुई बातचीत को दोहराती है। जो ऑपरेटर 401 को प्रदर्शित करना चाहेंगे, वे उस विफलता को सीमित या बंद कर सकते हैं।

- सेटिंग: `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (डिफ़ॉल्ट) है, `other-workspace` (समान `providerSpecificData.workspaceId` वाले खातों को छोड़ें, मान Codex `chatgpt-account-id` के रूप में भेजता है) या `none` (प्रदाता का कोई अन्य खाता नहीं; ग्राहक को 401 मिलता है)। `providers` प्रति प्रदाता आईडी `mode` को ओवरराइड करता है। स्कीमा: `src/shared/validation/settingsSchemas.ts`; संकल्प: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`।
- प्रवर्तन: `src/sse/handlers/chat/revokedCredentialFailover.ts` (वर्गीकरणकर्ता और अनुरोध-स्कोप्ड गार्ड), `src/sse/handlers/chat.ts` में `handleSingleModelChat` से जुड़ा हुआ। एक कॉम्बो लक्ष्य गार्ड ब्लॉक को स्थानीय रूप से `revoked_credential_failover_blocked`, एक अनुरोध-स्कोप कोड के साथ उत्तर दिया जाता है, इसलिए जिस खाते को उसने कभी डायल नहीं किया है वह ठंडा नहीं होता है।
- केवल इन-रिक्वेस्ट फ़ेलओवर बदलता है। निरस्त किया गया खाता अभी भी पहले की तरह `markAccountUnavailable` और ताज़ा पथ द्वारा चिह्नित है, और बाद का अनुरोध सामान्य रूप से रूट किया जाता है। बिना कार्यक्षेत्र आईडी वाले खातों को कभी भी साझा आईडी वाला नहीं माना जाता; जब यह बहुत अधिक अनुमेय हो तो `none` उपयोग करें।

प्रतिगमन गार्ड: `tests/unit/revoked-credential-failover.test.ts`।

### विशिष्ट प्रबंधित सत्र कनेक्शन पट्टे

**दायरा:** एक सक्रिय प्रबंधित HTTP client/session एक योग्य OmniRoute कनेक्शन का स्वामी है।

**उद्देश्य:** उन ग्राहकों के लिए टिकाऊ विशिष्ट कनेक्शन स्वामित्व प्रदान करें जिन्हें अनुरोधों के बीच एक कठिन रूटिंग बाड़ की आवश्यकता है। यह सत्र आत्मीयता से भिन्न है, जो एक नरम निरंतरता प्राथमिकता है: एक विशेष पट्टा SQLite में जीवनचक्र स्थिति को बनाए रखता है, वैश्विक सक्रिय-स्वामी और सक्रिय-कनेक्शन विशिष्टता को लागू करता है, और प्रदाता प्रेषण से पहले एक पुरानी पीढ़ी को अस्वीकार करता है।

यह सुविधा प्रति API कुंजी में ऑप्ट-इन है। एक प्रबंधित कुंजी में `lease:exclusive` दायरा और एक स्पष्ट गैर-रिक्त `allowedConnections` सूची होनी चाहिए। कोई भी HTTP क्लाइंट जीवनचक्र समापन बिंदु का उपयोग कर सकता है; किसी ग्राहक नाम, उपयोगकर्ता-एजेंट, प्रदाता, OAuth विधि या मॉडल की आवश्यकता नहीं है। पट्टे पर एक कनेक्शन होता है, मॉडल नहीं, इसलिए मॉडल परिवर्तन बंधन को बरकरार रखता है जबकि कनेक्शन सामान्य रूप से पात्र रहता है। सामान्य मॉडल, कोटा, स्वास्थ्य, कूलडाउन और अनुमति सूची नियम आधिकारिक बने रहते हैं और उसी पीढ़ी को दूसरे मुफ्त पात्र कनेक्शन में परिवर्तित कर सकते हैं।

जीवनचक्र JSON क्रियाओं `acquire`, `renew`, और `release` के साथ `POST /api/v1/session-leases` है। प्रबंधित अनुमान अनुरोध अपारदर्शी `X-OmniRoute-Lease-Owner` मान और सटीक `X-OmniRoute-Lease-Generation` प्रस्तुत करते हैं। स्वामी 43 बेस64यूआरएल वर्णों के बाद `vlo_` उपयोग करता है; केवल इसका SHA-256 हैश संग्रहीत है। प्रत्येक अंतिम प्रेषण बाड़ प्रमाणित API कुंजी ID और सक्रिय कनेक्शन ID भी बांधता है। लीज नियंत्रण हेडर को लॉग से हटा दिया जाता है, अनुरोध स्नैपशॉट और अपस्ट्रीम निष्पादक हेडर को बरकरार रखा जाता है।

यदि सामान्य रूटिंग में योग्य प्रबंधित उम्मीदवार हैं, लेकिन प्रत्येक स्वतंत्र उम्मीदवार एक विदेशी सक्रिय पट्टे पर कब्जा कर लिया गया है, OmniRoute HTTP `429`, पट्टा-क्षमता-अनुपलब्ध कोड, एक प्रतीक्षा-क्षमता स्थिति, और जल्द से जल्द प्रासंगिक समाप्ति से प्राप्त एक बाध्य `Retry-After` लौटाता है। साधारण खाली पात्रता पट्टा विवाद नहीं है और इसके मौजूदा रूटिंग त्रुटि शब्दार्थ को बनाए रखता है।

संबंधित तंत्र अलग रहते हैं:

- OAuth सत्र अधिभोग OAuth खातों के लिए प्रक्रिया-स्थानीय सॉफ्ट वितरण है।
- अकाउंट सेमाफोर अनुरोध-समवर्ती परमिट प्रदान करते हैं और अनुरोध पूरा होने पर समाप्त हो जाते हैं।
- विशिष्ट प्रबंधित सत्र पट्टे एक पीढ़ी की बाड़ के साथ टिकाऊ जीवनचक्र स्वामित्व हैं।

---

## 3. मॉडल तालाबंदी

**दायरा:** प्रदाता + कनेक्शन + मॉडल ट्रिपल।

**स्थिति के अनुसार मुख्य दायरा:** असफल स्थिति यह तय करती है कि लॉकआउट किस कुंजी को लिखता है (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — एक कोटा या पात्रता संकेत — लॉक करें** कोटा परिवार** : कोडेक्स के लिए संपूर्ण `codex` / `spark` स्कोप (कनेक्शन का प्रत्येक `gpt-5*` मॉडल), अन्य प्रदाताओं के लिए `getQuotaScopedModelForProvider()`।
- `404` नंगे मॉडल को लॉक करता है (`getModelLockKey()` `not_found` को संकीर्ण करता है)।
- कोई भी अन्य स्थिति — `5xx` transport/server विफलताओं और OmniRoute के स्वयं के संश्लेषित `502` गुणवत्ता सत्यापन से — लॉक कर देता है** एकदम सही** केवल provider/connection/model टुपल। एक मॉडल पर ख़राब स्ट्रीम खाते के कोटा के बारे में सबूत नहीं है; इस नियम से पहले `codex/gpt-5.6-luna` पर एक खाली प्रतिक्रिया ने उस कनेक्शन के प्रत्येक `gpt-5*` मॉडल को 2-30 मिनट (एस्कलेटिंग) के लिए रूटिंग से हटा दिया था, जबकि इसका कोटा अछूता था।
- कॉल करने वाले का स्पष्ट `scope` विकल्प हमेशा जीतता है (Antigravity `"exact"` को पास करता है)।

**उद्देश्य:** जब केवल एक मॉडल अनुपलब्ध हो या कोटा-सीमित हो तो पूरे कनेक्शन को अक्षम करने से बचें।

**उदाहरण:**

- प्रति-मॉडल कोटा प्रदाता 429 लौटा रहे हैं
- स्थानीय प्रदाता एक लापता मॉडल के लिए 404 लौटा रहे हैं
- प्रदाता-विशिष्ट mode/model अनुमति विफलताएँ (जैसे, Grok मोड)

**कार्यान्वयन:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### मॉडल कूलडाउन डैशबोर्ड (v3.8.0)

UI: सेटिंग्स → मॉडल कूलडाउन (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

सक्रिय लॉकआउट को सूचीबद्ध करता है: प्रदाता, कनेक्शन, मॉडल, कारण, expiresAt। ऑपरेटर कार्ड से किसी मॉडल को मैन्युअल रूप से पुनः सक्षम कर सकते हैं।

**REST API:**

- `GET /api/resilience/model-cooldowns` — सूची सक्रिय लॉकआउट
- `DELETE /api/resilience/model-cooldowns` — मैनुअल पुन: सक्षम करें। बॉडी: `{provider, connection, model}`. प्रामाणिक: प्रबंधन.

### कूलडाउन मैनेजर

UI: मॉनिटरिंग → कूलडाउन मैनेजर (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)।

प्रत्येक प्रदाता पृष्ठ को खोलने के बजाय, प्रत्येक कनेक्शन के लिए एक पृष्ठ जो क्षणिक कारण से रूटिंग से बाहर है। यह कनेक्शन कोल्डाउन, मॉडल लॉकआउट और टर्मिनल स्थितियों को सूचीबद्ध करता है, उन्हें प्रति कनेक्शन, चयन के लिए, या प्रदाता के सभी कनेक्शनों के लिए साफ़ करता है, और सबसे अधिक ट्यून किए गए कोल्डाउन नियमों को संपादित करता है: `streamStallCooldown.enabled` और OAuth / API-कुंजी `connectionCooldown` बेस कोल्डाउन और अधिकतम बैकऑफ़ चरण ( `PATCH /api/resilience` के माध्यम से सहेजे गए)। टर्मिनल स्थितियाँ (`banned`, `expired`, `credits_exhausted`) सूचीबद्ध हैं लेकिन यहां कभी साफ़ नहीं की गईं।

**त्रुटि शीतलन नियम** उसी पृष्ठ पर कार्ड ऑपरेटर त्रुटि नियमों (`settings.providerErrorRules`) को संपादित करता है और प्रति-प्रदाता कैच-ऑल डिफॉल्ट्स (`settings.providerErrorDefaults`) को `PATCH /api/settings` — के माध्यम से संपादित करता है, वे कैसे मेल खाते हैं, इसके लिए §7 के तहत "ऑपरेटर-घोषित नियम" देखें। अवधियाँ डिफ़ॉल्ट हैं (कोई स्पष्ट कूलडाउन नहीं), 30 मिनट, 1 घंटा, 5 घंटे, 24 घंटे, या कस्टम 1 से 43,200 मिनट (30 दिन)।

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: प्रबंधन):

- स्थिति, शेष कूलडाउन, बैकऑफ स्तर, अंतिम त्रुटि प्रकार और मॉडल लॉकआउट के साथ `GET /api/resilience/cooldowns[?provider=]` — कनेक्शन (कोई क्रेडेंशियल नहीं)
- `POST /api/resilience/cooldowns` — बॉडी `{connectionIds: string[]}` या `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` लौटाता है

### लॉकआउट सेटिंग्स UI + सफलता-क्षय पुनर्प्राप्ति (v3.8.23)

मॉडल लॉकआउट हमेशा ऑन हार्डकोडेड व्यवहार से पूरी तरह से कॉन्फ़िगर करने योग्य, अपने स्वयं के सेटिंग्स कार्ड और एक स्व-उपचार पुनर्प्राप्ति पथ के साथ ऑप्ट-इन सुविधा में चला गया।

**सेटिंग कार्ड:** सेटिंग्स → मॉडल लॉकआउट (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)। यह है** विशिष्ट** उपरोक्त केवल पढ़ने योग्य `ModelCooldownsCard` से (जो केवल सक्रिय लॉकआउट को सूचीबद्ध करता है) — नया कार्ड पैरामीटर कॉन्फ़िगर करता है। डिफ़ॉल्ट `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) में रहते हैं:

| सेटिंग                    | गलती करना                        | अर्थ                                                       |
| ----------------------- | -------------------------------- | --------------------------------------------------------- |
| `enabled`               | `false`                          | मास्टर टॉगल — मॉडल लॉकआउट है** डिफ़ॉल्ट रूप से बंद** .           |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | अपस्ट्रीम स्थितियाँ जिन्हें मॉडल-स्कोप विफलता के रूप में गिना जाता है। |
| `baseCooldownMs`        | `120_000` (120 एस)               | पहली विफलता के लिए प्रारंभिक लॉकआउट अवधि.                    |
| `maxCooldownMs`         | `1_800_000` (30 मिनट)            | बढ़े हुए कूलडाउन पर रोक लगाएं।                                 |
| `maxBackoffSteps`       | `10`                             | अधिकतम घातीय-बैकऑफ़ एस्केलेशन चरण।                             |
| `useExponentialBackoff` | `true`                           | क्या बार-बार असफलताएं तेजी से ठंडक बढ़ाती हैं।                    |

सेटिंग्स सामान्य सेटिंग्स स्टोर के माध्यम से बनी रहती हैं और लचीलापन सेटिंग्स स्कीमा के माध्यम से मान्य होती हैं; कार्ड `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` के साथ) और `maxBackoffSteps` क्लैंप करता है।

**सफलता-क्षय पुनर्प्राप्ति:** पुनर्प्राप्ति है** नहीं** विशुद्ध रूप से टाइमर समाप्ति। एक स्वस्थ प्रतिक्रिया मॉडल की विफलता की गिनती को वापस नीचे ले जाती है, इसलिए एक मॉडल जो मध्य-विंडो को पुनर्प्राप्त करता है वह अपने टाइमर से पहले बढ़ना बंद कर देता है (और साफ़ हो जाता है)। एक सफल कॉम्बो लक्ष्य पर, `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) को कॉल करता है, जो** आधा** संग्रहीत `failureCount` (`Math.floor(failureCount / 2)`); जब यह `0` तक पहुंचता है तो लॉकआउट प्रविष्टि पूरी तरह से हटा दी जाती है। समकक्ष `recordModelLockoutFailure()` एस्केलेशन विंडो के भीतर विफलताओं पर गिनती बढ़ाता है (और कूलडाउन को बढ़ाता है)। यह सफलता-क्षय सादे टाइमर समाप्ति — के अतिरिक्त है या तो पथ एक मॉडल को फिर से सक्षम कर सकता है।

### क्रॉस-कुंजी मॉडल कूलडाउन (ऑप्ट-इन, डिफ़ॉल्ट रूप से बंद)

**दायरा:** प्रदाता + मॉडल, उस प्रदाता के प्रत्येक connection/key पर।

**उद्देश्य:** एकल क्षणिक अपस्ट्रीम आउटेज को कुंजी पूल के आकार से गुणा होने से रोकें। जब किसी प्रदाता की कई अलग-अलग कुंजियाँ क्षणिक सर्वर त्रुटि के साथ एक ही मॉडल का उत्तर देती हैं, तो शेष कुंजियों के माध्यम से घूमने से उसी विफलता पर प्रत्येक प्रयास समाप्त हो जाता है। एक बार जब गार्ड यात्रा करता है तो यह मॉडल को थोड़े समय के लिए ALL कुंजियों पर ठंडा कर देता है ताकि रूटिंग तुरंत किसी सहोदर मॉडल या लक्ष्य पर आगे बढ़ जाए; उसी प्रदाता पर अन्य मॉडल पात्र बने रहेंगे।

**कार्यान्वयन:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` में `markAccountUnavailable()` से रिकॉर्ड किया गया, `open-sse/services/accountFallback.ts` में `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` द्वारा परामर्श किया गया, और `clearModelLock()`, `decayModelFailureCount()` (स्वस्थ प्रतिक्रिया) और `clearAllModelLockouts()` द्वारा साफ़ किया गया। `scanTransientModelLock()` और कॉम्बो कोल्डाउन हेल्पर लघु कॉम्बो पुनः प्रयास प्रतीक्षा के लिए कारण `cross_key_model_cooldown` क्षणिक के रूप में वर्गीकृत करते हैं।

**अपरिवर्तनीय:**

- जब तक `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (डिफ़ॉल्ट `false`) बंद न हो।
- केवल >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` के बाद यात्राएं (डिफ़ॉल्ट `2`)** विशिष्ट** `connectionId` s, `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (डिफ़ॉल्ट `120000`) के भीतर योग्यता स्थिति के साथ उसी `(provider, model)` विफल कर देता है।
- एक कुंजी के बार-बार विफल होने से वह कभी ख़राब नहीं होती; कूलडाउन ट्रिप होने पर विफलता विंडो रीसेट हो जाती है।
- `429` को कभी भी गिना नहीं जाता, भले ही सूचीबद्ध किया गया हो; केवल क्षणिक 5xx कोड स्वीकार किए जाते हैं (डिफ़ॉल्ट `502,503,504`)।
- कूलडाउन अवधि `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (डिफ़ॉल्ट `45000`) है; समाप्ति आलसी है और बासी failures/entries एक बंधे हुए मानचित्र के साथ पढ़ने और लिखने पर काट दिया जाता है ताकि राज्य मेमोरी को लीक न कर सके।
- वैकल्पिक प्रदाता फ़िल्टर: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (अल्पविराम से अलग किए गए कैनोनिकल आईडी, सभी प्रदाताओं को अनसेट = )।

प्रतिगमन गार्ड: `tests/unit/cross-key-model-cooldown.test.ts`।

**राज्य:** तालाबंदी की जाती है** स्मृति में** ( `ModelLockoutEntry` के प्रति-प्रक्रिया `Map` s को `provider:connectionId:model` द्वारा कुंजीबद्ध किया जाता है, `provider:connectionId:exact:model` द्वारा सटीक-स्कोप लॉक), DB — पर कायम नहीं रहते हैं, वे पुनरारंभ होने पर खो जाते हैं। _सेटिंग्स_ कायम हैं; सक्रिय तालाबंदी _राज्य_ अल्पकालिक है।

---

## 4. कोटा-शेयर समवर्ती नियंत्रण (v3.8.36)

सदस्यता खाते (GLM, MiniMax, आदि) अक्सर केवल ~ 1-3 समवर्ती अनुरोध स्वीकार करते हैं; इससे अधिक होने पर 429 और कूलडाउन ट्रिगर हो जाते हैं। यह नीचे तीव्र है** कोटा शेयर** (`qtSd/…`) कॉम्बो, जहां कई API कुंजियाँ एक अपस्ट्रीम खाता साझा करती हैं। तीन परतें किसी साझा खाते को बाढ़ से बचाती हैं।

### प्रति-कनेक्शन समवर्ती सीमा (`max_concurrent`)

प्रत्येक प्रदाता कनेक्शन एक `max_concurrent` छत (`provider_connections.max_concurrent`, कनेक्शन मोडल / API / DB में सेट) घोषित कर सकता है। इसे बिना किसी सीमा के खाली छोड़ दें। यह एकल घुंडी है जो — के नीचे क्रमबद्धता परत को चलाती है और इसे खाते की वास्तविक संगामिति (जैसे GLM ~ 1, MiniMax ~ 2) पर सेट करती है।

एक आदेशित रणनीति के साथ एक कॉम्बो में, एक लक्ष्य जिसके सभी कनेक्शन उनकी सीमा पर हैं, उसे पार कर लिया जाता है जबकि दूसरा लक्ष्य अनुरोध को पूरा कर सकता है। जब कोई चरण कोई कनेक्शन नहीं बताता है, तो प्रदाता की खाता रणनीति उन कनेक्शनों में से चुनती है जिनमें अभी भी स्लॉट है। जब कोई नहीं कर सकता, या जब कॉम्बो का एक ही लक्ष्य होता है, तो कोई कनेक्शन नाम वाला चरण एक स्लॉट की प्रतीक्षा करता है। एक चरण जो अपने कनेक्शन को नाम देता है, या रणनीति प्रति कनेक्शन एक लक्ष्य में विस्तारित होती है, तब तक प्रतीक्षा नहीं करती जब तक कि उसके प्रदाता की अपनी खाता कतार न हो: जब प्रत्येक चरण को इस तरह छोड़ दिया जाता है, तो उत्तर `429 concurrency_limited` है। कॉम्बो पर `0` ऊपर `queueDepth` के साथ, दोनों प्रकार के चरण कॉम्बो के आगे बढ़ने से पहले एक स्लॉट के लिए `queueTimeoutMs` तक प्रतीक्षा करते हैं।

### प्रति-मॉडल समवर्ती कैप्स (`modelConcurrency`)

एक कनेक्शन अतिरिक्त रूप से अपने `rateLimitOverrides` मानचित्र के अंदर सटीक प्रति-मॉडल समवर्ती छत की घोषणा कर सकता है:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

इसे कनेक्शन मोडल में सेट करें (** दर सीमा → प्रति-मॉडल समवर्ती कैप को ओवरराइड करती है** , प्रति पंक्ति एक `model=cap` ) या समान JSON आकार के साथ `PATCH /api/providers/[id]` के माध्यम से। मुख्य शब्दार्थ:

- **कनेक्शन-व्यापी बनाम मॉडल-विशिष्ट:** `maxConcurrent` साझा कनेक्शन-व्यापी सीमा बनी हुई है। जब दोनों लागू होते हैं, तो दोनों गेट परमाणु रूप से एक ही मिश्रित गेट (`global → provider → account → model`) में प्राप्त हो जाते हैं; प्रभावी व्यवहार सख्त लागू सीमा है।
- **सटीक मॉडल-कुंजी मिलान:** कुंजी वह मॉडल स्ट्रिंग है जो रिज़ॉल्यूशन — को रूट करने के बाद निष्पादक को दी जाती है, सामान्यतः नंगे अपस्ट्रीम मॉडल आईडी (`glm-5`), न कि क्लाइंट-साइड `provider/model` उपनाम (`zai/glm-5` `glm-5` मेल नहीं खाता)। मान धनात्मक-पूर्णांक समवर्ती-अनुरोध सीमाएँ हैं।
- **स्थानीय कतार, कोई खोज नहीं:** अतिरिक्त अनुरोध मौजूदा queue/timeout शब्दार्थ (टाइप किए गए `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` प्रवेश त्रुटियों) के साथ स्थानीय रूप से कतार में हैं। OmniRoute अपस्ट्रीम नीति की खोज या अनुमान नहीं लगाता है, — यह ऑपरेटर द्वारा कॉन्फ़िगर की गई सटीक सीमा को लागू करता है। एक संतृप्त मॉडल गेट कभी भी प्रदाता को अक्षम नहीं करता है और कभी भी स्थायी मॉडल लॉकआउट नहीं बनाता है; अपस्ट्रीम 429/cooldown/fallback व्यवहार त्रुटि बैकस्टॉप बना हुआ है।
- **प्रति-कनेक्शन, प्रति-प्रक्रिया दायरा:** कैप्स प्रति डेटाबेस कनेक्शन हैं और मेमोरी में रखे गए हैं, इसलिए एक ही अपस्ट्रीम API कुंजी का पुन: उपयोग करने वाले दो कनेक्शन एक दूसरे के साथ समन्वयित नहीं होते हैं।
- **अपुष्ट का अर्थ है अपरिवर्तित:** मानचित्र को हटाने (या डैशबोर्ड फ़ील्ड को खाली छोड़ने) से कोई मॉडल गेट नहीं जुड़ता है। किसी सार्वभौमिक प्रदाता सीमा का दावा किए बिना उदाहरण कॉन्फ़िगरेशन:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### प्रति-कनेक्शन दैनिक अनुरोध सीमा (`rpd`)

`rateLimitOverrides.rpd` यह निर्धारित करता है कि एक कनेक्शन प्रति दिन कितने चैट अनुरोध भेजता है। इसे कनेक्शन मोडल में सेट करें (** दर सीमा → RPD से आगे निकल जाती है** ) या API के माध्यम से ; `0` या रिक्त फ़ील्ड का अर्थ है कोई सीमा नहीं:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **रीसेट करें:** `rolling` (डिफ़ॉल्ट) पिछले 24 घंटों की गिनती करता है; `fixed` `rpdResetTime` पर एक नया दिन शुरू करता है (UTC, डिफ़ॉल्ट `00:00`)।
- **खिड़की:** `rpdWindowHours` (1-24, डिफ़ॉल्ट 24) कैप द्वारा कवर की गई अवधि को छोटा कर देता है। रोलिंग उतने ही घंटे पीछे गिनती है। फिक्स्ड `rpdResetTime` से उस लंबाई की विंडो को गिनता है और हर दिन वहां से शुरू होता है: `00:00` से `5` 05, 10, 15, 20 और 00 बजे रीसेट होता है।
- **क्या मायने रखता है:** प्रदाता को सौंपे गए प्रत्येक चैट प्रयास में विफल प्रयास और डैशबोर्ड मॉडल परीक्षण शामिल हैं। जिस अनुरोध को स्थानीय कतार अस्वीकार कर देती है, उसे उसका स्लॉट वापस मिल जाता है।
- **टोपी पर:** कनेक्शन को अगला रीसेट `rate_limited_until` = मिलता है, और अनुरोध किसी अन्य खाते या कॉम्बो लक्ष्य पर जाता है। कोई भी नहीं बचे होने पर, ग्राहक को दर-सीमा त्रुटि मिलती है। यह एक स्थानीय इनकार है: कोई ब्रेकर विफलता नहीं, कोई मॉडल लॉकआउट नहीं।
- **टोपी बदलना** पुराने द्वारा लिखे गए विराम को हटाता है और गिनती रखता है। प्रदाता द्वारा निर्धारित लंबे समय तक कूलडाउन को कभी भी छोटा या हटाया नहीं जाता है।
- **पुनः आरंभ करें:** गिनती `key_value` (नेमस्पेस `rpdCounters`) में रखी जाती है, 15 सेकंड के भीतर और शटडाउन पर लिखी जाती है।

### कोटा-शेयर अनुरोध क्रमांकन

जब कोटा-शेयर प्रेषण एक ऐसे कनेक्शन को लक्षित करता है जो सकारात्मक `max_concurrent` घोषित करता है, तो उसके लिए समवर्ती अनुरोध किया जाता है** खाता** प्रति-कनेक्शन सेमाफोर (कुंजी `qsconn:<connectionId>`) के माध्यम से क्रमबद्ध किया जाता है: अतिरिक्त अनुरोध** कतार में प्रतीक्षा करें** खाते में बाढ़ लाने के बजाय। यह है** फेल-खुला** — एक संतृप्त कतार या टाइमआउट किसी प्रेषण योग्य अनुरोध को अस्वीकार करने के बजाय बिना किसी स्लॉट के आगे बढ़ता है। टॉगल इन करें** सेटिंग्स → लचीलापन → कोटा-शेयर प्रति-कनेक्शन संगामिति** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, डिफ़ॉल्ट चालू)। `max_concurrent` कैप के बिना व्यवहार अपरिवर्तित रहता है।

> कोटा-शेयर रूटिंग गेट (`selectQuotaShareTarget`, DRR + P2C) स्वयं विफल-खुला है और केवल एक एट-कैप कनेक्शन — प्राथमिकता देता है, एकल-कनेक्शन पूल के साथ यह हार्ड-लिमिट नहीं कर सकता है, इसलिए यह सेमाफोर वास्तव में बाढ़ को शामिल करता है।

### कॉम्बो कूलडाउन-अवेयर पुनः प्रयास करें

राउंड-रॉबिन, फ़्यूज़न और पाइपलाइन (सक्षम होने पर) को छोड़कर प्रत्येक कॉम्बो रणनीति के लिए, एक अनुरोध जो SHORT क्षणिक कोल्डाउन के लिए 429 को क्रिस्टलीकृत करेगा, उसे प्रतीक्षा करता है और 429 — वापस करने के बजाय फिर से भेजता है, यह मल्टी-मॉडल कॉम्बो पर जेमिनी-क्लास TPM/RPM विंडोज़ (~ 60s रिट्री-आफ्टर) को कवर करता है, उदाहरण के लिए 2-मॉडल कॉम्बो के दोनों लक्ष्य प्रति-मॉडल दर सीमा तक पहुंचते हैं। `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) से घिरा हुआ** सेटिंग्स → लचीलापन** ; `COMBO_COOLDOWN_WAIT_*` env vars तब तक डिफॉल्ट सेट करता है जब तक कोई मान वहां सहेजा न जाए। यह कभी भी `quota_exhausted` (आधी रात तक लॉक) या auth/not-found कारणों पर प्रतीक्षा नहीं करता है। `comboTimeoutMs` सेट के साथ, एक प्रतीक्षा जो उस समय सीमा के शुरू होने से पहले समाप्त नहीं हो सकती (#18998): कॉम्बो एक `COMBO_TIMEOUT` 504 के बजाय अपने टर्मिनल प्रतिक्रिया के साथ तुरंत उत्तर देता है।

एक लक्ष्य जिसका लॉक ख़त्म हो गया जबकि एक धीमा लक्ष्य अभी भी इनकार कर रहा था वह पहले से ही मुफ़्त है, इसलिए कॉम्बो धीमे वाले की प्रतीक्षा करने के बजाय तुरंत एक अतिरिक्त राउंड शुरू करता है। अतिरिक्त राउंड की गणना `maxAttempts` में नहीं की जाती है, लेकिन इसकी कॉल की गणना `maxGlobalAttempts` में की जाती है। यदि यह विफल हो जाता है, तो अगला इंतजार उन लक्ष्यों के लिए होता है जो इसके शुरू होने पर अभी भी लॉक थे, और वह इंतजार मायने रखता है। जब प्रतीक्षा की अनुमति नहीं होती है, या जब `comboTimeoutMs` पिछले राउंड की तुलना में कम समय छोड़ता है तो कोई अतिरिक्त राउंड नहीं होता है।

राउंड-रॉबिन अभी भी एक कनेक्शन पर पिन किए गए देशी-कोडेक्स टर्न के लिए इस प्रतीक्षा का उपयोग करता है।

एक कॉम्बो `config.comboCooldownWaitEnabled: false` से बाहर निकल सकता है। केवल शाब्दिक `false` इन साझा कॉम्बो प्रतीक्षा (पोस्ट-डिस्पैच कूलडाउन और प्री-डिस्पैच circuit-open/model-lock प्रतीक्षा) और उनके प्रतीक्षा-बजट टाइमआउट-फ्लोर एक्सटेंशन को अक्षम करता है। गुम या `true` वैश्विक नीति को संरक्षित करता है; `true` विश्व स्तर पर अक्षम प्रतीक्षा को सक्षम नहीं कर सकता। एक स्पष्ट `targetTimeoutMs` अभी भी जीतता है। यह ऑप्ट-आउट अलग-अलग नेटिव-कोडेक्स टर्न-पिन प्री-डिस्पैच प्रतीक्षा को नहीं बदलता है।

वही गेट प्री-डिस्पैच केस (#16319) को कवर करता है: जब कॉम्बो के प्रत्येक लक्ष्य को किसी भी प्रयास से पहले छोड़ दिया जाता है क्योंकि इसका मॉडल एक छोटे क्षणिक लॉकआउट में बैठता है, तो शून्य-प्रयास पथ एक संकेत-रहित `503 ALL_TARGETS_SKIPPED` उत्तर देने के बजाय, उसी छत के नीचे लॉक आउट की प्रतीक्षा करता है और फिर से भेजता है। जब किसी प्रतीक्षा की अनुमति नहीं होती है (छत, प्रयास या बजट समाप्त हो जाता है, या सुविधा बंद हो जाती है), टर्मिनल प्रतिक्रिया जल्द से जल्द क्षणिक लॉक समाप्ति से `retry_after` / `reset_at` ले जाने वाले `429 rate_limit_error` में अपग्रेड हो जाती है; कोटा, प्रमाणीकरण और नहीं मिले ताले संकेत-रहित 503 रखते हैं।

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

## 5. अनुरोध कतार प्रवेश नियंत्रण (v3.8.49 · समस्या #6593)

**दायरा**: स्थानीय प्रति-प्रदाता+कनेक्शन दर-सीमा कतार (`open-sse/services/rateLimitManager.ts`,
Bottleneck द्वारा समर्थित), ऊपर दिए गए तीन तंत्रों से एक स्तर नीचे।

**`maxWaitMs` कतार-प्रतीक्षा को सीमित करता है; `executionMaxWaitMs` निष्पादन को सीमित करता है।**
दोनों जानबूझकर अलग हैं, और इनमें से कोई भी दूसरे के मान को प्रभावित नहीं करता।

`resilienceSettings.requestQueue.maxWaitMs` **कतार-प्रतीक्षा बजट** है: यह
प्रदाता स्लॉट की प्रतीक्षा करने और फिर QUEUED अवस्था में रहने, दोनों को
कवर करता है, और इसका टाइमर उसी क्षण साफ़ हो जाता है जब जॉब QUEUED से बाहर निकलकर निष्पादन शुरू करता है
(`rateLimitManager.ts`, `wrappedFn`)। जो अनुरोध इसे पार कर जाता है, वह कभी अपस्ट्रीम तक नहीं पहुँचता। डिफ़ॉल्ट 30000ms है, जो
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` द्वारा `src/lib/resilience/settings.ts` में दिया जाता है और
`tests/unit/ratelimit-admission-control-6593.test.ts` द्वारा निश्चित किया गया है, इसलिए
इसमें बदलाव करने पर यह परीक्षण लाल हो जाएगा, न कि यह अनुच्छेद चुपचाप पुराना पड़ा रहेगा।

`resilienceSettings.requestQueue.executionMaxWaitMs` वह मान है जो Bottleneck को जॉब के
`expiration` के रूप में मिलता है; इसका टाइमर केवल डिस्पैच के बाद शुरू होता है। यह ऐसे निष्पादकों के लिए
अंतिम सुरक्षा-सीमा है जिनका अपना अपस्ट्रीम टाइमआउट नहीं है, और जब निष्पादक का अपना फ़ेच-आरंभ टाइमआउट अधिक लंबा हो, तो इसे उसी तक बढ़ा दिया जाता है, ताकि यह स्वस्थ रूप से चल रही प्रतिक्रिया को बीच में समाप्त न कर सके। डिफ़ॉल्ट 600000ms (10 min) है।

कतार बजट को `expiration` में देना ही पहले नॉन-इन्क्रिमेंटल गेटवे को बीच में समाप्त कर देता था — वे पहले बाइट मिलने से पहले वैध रूप से कई मिनट तक चलते हैं — और इसी वजह से expiration को
`code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) के रूप में दिखाया जाता है, जबकि कतार बजट कतार-टाइमआउट कोड देता है। दोनों में से किसी को `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) या डैशबोर्ड
(**सेटिंग्स → रेज़िलिएंस**) के ज़रिए ओवरराइड करें। सामान्यीकृत किए जाने पर दोनों को
1ms–24h तक सीमित किया जाता है।

दोनों के लिए प्राथमिकता: पर्यावरण चर केवल _डिफ़ॉल्ट_ प्रदान करता है। `resilienceSettings.requestQueue` में
सहेजा गया मान (डैशबोर्ड / API पैच, `key_value` में संग्रहीत) उस पर प्राथमिकता रखता है, और प्रति-कनेक्शन
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` उससे भी ऊपर होता है। पहले से सहेजा गया मान रखने वाले
डिप्लॉयमेंट पर पर्यावरण चर सेट करने से इसलिए कुछ नहीं बदलता — इसके बजाय सहेजी गई सेटिंग हटाएँ या अपडेट करें।

कतार में रहने की अवधि `maxWaitMs` से सीमित है; नीचे दिया गया `maxQueueDepth` यह सीमित करता है कि एक बार में कितने कॉलर कतार में रखे जा सकते हैं।

**बॉडी में बताए गए रिट्राई: गति-नियमन बनाम लॉकआउट।** 429 बॉडी अपनी प्रतीक्षा-अवधि बता सकती है
(Gemini `RetryInfo.retryDelay`, "retry after Ns" पाठ), जिसे
`updateFromResponseBody` पढ़ता है। कनेक्शन के `maxWaitMs` में समाने वाली प्रतीक्षा गति-नियमन है: लिमिटर
उतनी अवधि के लिए अपना रिज़र्वॉयर खाली कर देता है और उसके फिर भरने पर कतारबद्ध कॉल डिस्पैच होती हैं। `maxWaitMs`
से लंबी प्रतीक्षा ऐसी नहीं है जिसे कतार में बैठकर काटा जा सके — दैनिक कोटा समाप्त होने पर Gemini
`retryDelay: "86399s"` के साथ जवाब देता है। पुनर्निर्मित 429 (#16528) में रिले किया गया `Retry-After`
पहले ही फ़ॉलबैक इंजन को उस अवधि के लिए मॉडल लॉक कर देता है, लेकिन उसके लिए लिमिटर को भी रोकने पर
कुंजी तक जल्दी पहुँचने वाली कोई भी कॉल (उदाहरण के लिए रेज़िलिएंस रीसेट के बाद) पूरे `maxWaitMs` तक फिर भी अटकी रहेगी। जब ऐसी प्रतीक्षा टाइप किए गए Google `RetryInfo`
विवरण से आती है (`google_rpc_retry_info` स्रोत-सूचना) और कुंजी का लिमिटर पहले से मॉडल तक सीमित है
(`getLimiterKey` देखें), तो 429 इसके बजाय उस कनेक्शन पर मॉडल लॉकआउट बन जाता है
(`lockModelForLongBodyRetry` in `open-sse/services/rateLimitManager/bodyRetryPause.ts`, अधिकतम 24h तक सीमित), और लिमिटर को बिना रोके छोड़ दिया जाता है। खाता चयन
`isModelLocked()` के ज़रिए ऐसे लॉक किए गए मॉडल को छोड़ देता है, और कनेक्शन पर पिन किए गए लक्ष्यों के लिए कॉम्बो प्री-डिस्पैच गेट भी ऐसा ही करता है। antigravity में, जहाँ लिमिटर प्रति कोटा-परिवार है, लॉक ठीक उसी मॉडल पर लगता है, जैसे उसके अन्य कोटा लॉक में। जब कोई अलियास उस मॉडल में resolve हो जाता है, तो क्लाइंट द्वारा माँगा गया नाम भी लॉक हो जाता है, क्योंकि ये जाँचें अनुरोधित नाम का उपयोग करती हैं; इसे सटीक रूप से (`lockExactModel`) लॉक किया जाता है, इसलिए antigravity के किसी कोटा-परिवार या codex scope को पार करने वाला अलियास अपना नाम कभी लॉक नहीं करता। साधारण-पाठ संकेत, अनटाइप्ड `retryDelay`, या पूरे कनेक्शन के साथ साझा किया गया लिमिटर इस विराम को बनाए रखता है। जब 429 पथ द्वारा अभी-अभी पुनर्निर्मित लिमिटर रुकता है, तो जिस कॉलर का शेष कतार-समय उस विराम के समाप्त होने से पहले समाप्त हो जाता है, उसे उस अवधि के समाप्त होने तक प्रतीक्षा कराने के बजाय कतार-टाइमआउट कोड (`checkLimiterPause`) के साथ तुरंत अस्वीकार कर दिया जाता है; दर्ज किया गया समाप्ति-बिंदु लिमिटर बनाए जाने से पहले तय किया जाता है, वहीं जहाँ Bottleneck अपना रिफ्रेश क्लॉक शुरू करता है, और रिज़र्वॉयर में बाद का कोई भी बदलाव उस समाप्ति-बिंदु को भुला देता है। इसका परीक्षण
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` और
`tests/unit/rate-limit-body-retry-pause.test.ts` में किया गया है।

**`maxQueueDepth` — ऑप्ट-इन प्रवेश सीमा (नया)।** `resilienceSettings.requestQueue.maxQueueDepth`
यह सीमा तय करता है कि एक प्रदाता+कनेक्शन के लिए एक समय में कितने अनुरोध कतार में
(अभी डिस्पैच न किए गए) रह सकते हैं। जब कतार में पहले से `maxQueueDepth`
अनुरोध हों, तो नया अनुरोध टाइप की गई
`code: "RATE_LIMIT_QUEUE_FULL"` त्रुटि के साथ तुरंत अस्वीकार कर दिया जाता है **इससे पहले** कि वह कभी `limiter.schedule()` तक पहुँचे
— इसलिए यह अस्वीकृति कम लागत में होती है और उस अनुरोध के लिए होने वाले किसी भी डाउनस्ट्रीम प्रॉम्प्ट-संपीड़न / अनुवाद कार्य से पहले हो जाती है। डिफ़ॉल्ट `0` = अक्षम, जिससे मौजूदा असीमित-कतार व्यवहार बना रहता है; मान
0–100000 तक सीमित है। इसे `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) या
`resilienceSettings.requestQueue.maxQueueDepth` (डैशबोर्ड/API पैच) के ज़रिए ओवरराइड करें।

प्रवेश-जाँच स्वयं एक शुद्ध फ़ंक्शन है
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), इसलिए वास्तविक Bottleneck लिमिटर के बिना भी इसका यूनिट परीक्षण किया जा सकता है।

> #6593 को खोलने वाले RFC ने एक `bypassCompressionOnRateLimit`
> फ़्लैग भी प्रस्तावित किया था। इस रेपो की `open-sse/services/compression/` पाइपलाइन
> आउटबाउंड LLM रिक्वेस्ट (`chatCore.ts`,
> लगभग `resolveCompressionSettings`/`selectCompressionStrategy` ब्लॉक के आसपास) पर
> प्रॉम्प्ट/कॉन्टेक्स्ट कम्प्रेशन है — सिंथेसाइज़ किए गए 429 बॉडी पर HTTP रिस्पॉन्स कम्प्रेशन नहीं —
> इसलिए शाब्दिक बाईपास फ़्लैग के लिए कोई मेल खाता कोड पाथ मौजूद नहीं है। वह प्रॉम्प्ट-कम्प्रेशन चरण
> भी वर्तमान में रिक्वेस्ट पाइपलाइन में `withRateLimit()` से _पहले_ चलता है, इसलिए
> क्यू-फुल अस्वीकार (queue-full rejection) पर इसे छोड़ने के लिए पुनःक्रमित करना
> इस issue के दायरे से अलग, एक बड़ा बदलाव है; इसे जानबूझकर यहाँ लागू **नहीं** किया गया
> और यदि CPU-बचत का लाभ पुनःक्रमण जोखिम के लायक हो, तो इसे फ़ॉलो-अप के रूप में छोड़ दिया गया है।

### रेट-लिमिट ऑटो-एनेबल सेफ़्टी नेट और कनेक्शन सुरक्षा (`rateLimitProtection`)

**ऑटो-एनेबल सेफ़्टी नेट** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, डिफ़ॉल्ट `true`):
डिफ़ॉल्ट रूप से, OmniRoute सभी सक्रिय API-key प्रोवाइडर कनेक्शन (`getProviderCategory(provider) === "apikey"`) के लिए रेट-लिमिट क्यू सुरक्षा को स्वचालित रूप से सक्षम करता है। यह सुनिश्चित करता है कि रेट-संवेदनशील अपस्ट्रीम API keys पर आने वाले अनुरोध अपस्ट्रीम 429 त्रुटियों में बर्स्ट होने के बजाय Bottleneck के माध्यम से कतारबद्ध और थ्रॉटल किए जाएँ। सेफ़्टी नेट को `RATE_LIMIT_AUTO_ENABLE` एनवायरनमेंट वेरिएबल (`false`/`0`/`off` अक्षम करता है, `true`/`1`/`on` चालू करने के लिए बाध्य करता है) के माध्यम से ओवरराइड किया जा सकता है, जो सहेजी गई डैशबोर्ड सेटिंग (**सेटिंग्स → रेज़िलिएंस** / `PATCH /api/resilience`) पर प्राथमिकता लेता है।

**प्रति-कनेक्शन `rateLimitProtection` की सेमेंटिक्स:**
प्रति-कनेक्शन रेट-लिमिट सुरक्षा प्रोवाइडर कनेक्शन पर `rateLimitProtection` बूलियन फ़ील्ड के माध्यम से ट्रैक की जाती है (SQLite में `rate_limit_protection` के रूप में सहेजी जाती है):

- **स्पष्ट रूप से चालू (`rateLimitProtection === true`)**: इस कनेक्शन के लिए रेट-लिमिट सुरक्षा स्पष्ट रूप से सक्षम है, चाहे प्रोवाइडर श्रेणी कुछ भी हो या ऑटो-एनेबल सेफ़्टी नेट चालू हो या न हो।
- **स्पष्ट रूप से बंद (`rateLimitProtection === false`)**: स्पष्ट सुरक्षा को अक्षम करता है, लेकिन किसी सक्रिय API-key कनेक्शन को वैश्विक ऑटो-एनेबल सेफ़्टी नेट से ऑप्ट-आउट **नहीं** कराता। `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) में, `false` और `undefined` समतुल्य हैं: केवल `rateLimitProtection === true` को ही स्पष्ट ओवरराइड माना जाता है। यदि `rateLimitProtection` `false` है (या सेट नहीं है), तो कोई सक्रिय API-key कनेक्शन फिर भी ऑटो-एनेबल शर्त से मेल खाता है और रेट-लिमिट संरक्षित बना रहता है।
- **प्रति-कनेक्शन ऑप्ट-आउट नहीं**: कोई ऑपरेटर वर्तमान में यह व्यक्त नहीं कर सकता कि "यह एकल सक्रिय API-key कनेक्शन रेट-लिमिट क्यू सुरक्षा के बिना चलना चाहिए", जबकि अन्य कनेक्शनों के लिए ऑटो-एनेबल सक्रिय रखा जाए। API-key कनेक्शनों को पूरी तरह से रेट-लिमिट कतारों के बिना चलाने के लिए, सेफ़्टी नेट को विश्व स्तर पर बंद करना होगा (`RATE_LIMIT_AUTO_ENABLE=false` या `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)।

**समर्थित राइट पाथ:**

- **`POST /api/rate-limits`**: किसी कनेक्शन के लिए `rateLimitProtection` टॉगल करने का समर्थित प्रबंधन राइट पाथ (`{ connectionId: string, enabled: boolean }`)। इसे `enabled: true` के साथ कॉल करने से स्पष्ट सुरक्षा चालू हो जाती है; इसे `enabled: false` के साथ कॉल करने से स्पष्ट सुरक्षा हट जाती है (हालांकि सक्रिय API-key कनेक्शन, यदि ऑटो-एनेबल चालू है, तो वैश्विक सेफ़्टी नेट के अंतर्गत कवर बने रहते हैं)।
- **`PUT /api/providers/[id]`**: जानबूझकर `rateLimitProtection` को स्वीकार या फ़्लिप **नहीं** करता (#11278)। `PUT /api/providers/[id]` के माध्यम से प्रोवाइडर कनेक्शन मेटाडेटा अपडेट करने से सहेजी गई रेट-लिमिट सुरक्षा स्थिति कभी नहीं बदलेगी।

---

## 6. स्लो-स्ट्रीम थ्रूपुट वॉचडॉग (#9709)

वैकल्पिक `resilienceSettings.streamRecovery.throughputWatchdog` गार्ड एक अपस्ट्रीम का पता लगाता है जो अभी भी टुकड़े भेज रहा है लेकिन कॉन्फ़िगर किए गए उपयोगी-आउटपुट दर के नीचे सहायक आउटपुट का उत्पादन कर रहा है। यह जानबूझकर निष्क्रिय टाइमआउट से अलग है: दिल की धड़कन और मेटाडेटा न तो टाइमर को रीसेट करते हैं और न ही प्रगति के रूप में गिने जाते हैं। यह कठिन प्रयास की समय सीमा (#9153) से भी अलग है, जो आउटपुट गुणवत्ता की परवाह किए बिना एक पूर्ण सुरक्षा सीमा बनी हुई है।

वॉचडॉग को गर्भपात करने से पहले वार्म-अप अवधि की आवश्यकता होती है, जिसके बाद पूरी तरह से रोलिंग विंडो होती है। यह चैट पूर्णताओं और प्रतिक्रियाओं API आउटपुट इवेंट (एक रूढ़िवादी UTF-8 बाइट प्रॉक्सी) से टेक्स्ट डेल्टा की गणना करता है, केवल-उपयोग और खाली घटनाओं को अनदेखा करता है, और टूल-कॉल या रीज़निंग इवेंट उड़ान के दौरान निर्णय को निलंबित कर देता है। यह डिफ़ॉल्ट रूप से अक्षम है और इसे `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` के साथ सक्षम किया जा सकता है (वह env मान केवल डिफ़ॉल्ट — सहेजे गए `resilienceSettings.streamRecovery.throughputWatchdog.enabled` बूलियन जीतता है; इस गाइड के शीर्ष पर env-बनाम-डैशबोर्ड प्राथमिकता नोट देखें); विंडो, वार्म-अप, न्यूनतम दर और न्यूनतम मापने योग्य आउटपुट सामान्य लचीलापन-सेटिंग्स सामान्यीकरण परत से बंधे हैं।

सक्षम होने पर, वॉचडॉग गर्भपात केवल सक्रिय अपस्ट्रीम प्रयास पर लागू होता है। किसी भी क्लाइंट-दृश्यमान बाइट्स से पहले, मौजूदा समान-खाता शीघ्र-पुनर्प्राप्ति पथ प्रयास को फिर से खोल सकता है। प्रतिबद्ध होने के बाद, स्ट्रीम को कभी भी आँख बंद करके दोबारा नहीं चलाया जाता है; केवल मौजूदा सुरक्षित मध्य-धारा निरंतरता अनुबंध ही प्रत्यय सिल सकता है। अंतिम रूप एकल-शॉट रहता है, इसलिए उपयोग लेखांकन और सेमाफोर रिलीज़ को दोहराया नहीं जाता है।

---

## 7. अपस्ट्रीम स्थिति पुनर्कथन (गलत कोटा त्रुटियां)

**दायरा:** एक अपस्ट्रीम गेटवे जो गलत HTTP स्थिति के साथ अस्थायी कोटा समाप्ति की रिपोर्ट करता है।

**उद्देश्य:** भ्रामक स्थिति BEFORE वर्गीकरण को ठीक करें, ताकि डाउनस्ट्रीम उपभोक्ता (फ़ॉलबैक इंजन, कॉम्बो एकत्रीकरण, क्लाइंट-सामना प्रतिक्रिया) विफलता की वास्तविक पुनः प्रयास योग्य प्रकृति को देख सकें।

कुछ गेटवे गैर-पुनः प्रयास योग्य HTTP स्थिति के साथ TEMPORARY कोटा समाप्त होने का संकेत देते हैं। `agentrouter.org` मानक `429` के बजाय चीनी बॉडी (`用户额度不足` / `额度不足`) के साथ `403` (कभी-कभी `400`) लौटाता है। Claude कोड जैसे ग्राहक `403` को स्थायी मानते हैं और सत्र को निरस्त कर देते हैं, और सुधार के बिना फ़ॉलबैक इंजन इसे कोटा ईवेंट के बजाय `AUTH_ERROR` के रूप में वर्गीकृत करेगा।

**कार्यान्वयन:**

- रजिस्ट्री + मिलानकर्ता: `open-sse/config/upstreamStatusRestatement.ts` — नियमों की एक प्रति-प्रदाता सूची (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), जो `applyStatusRestatement()` के माध्यम से मेल खाती है।
- कॉल साइट: `open-sse/handlers/chatCore.ts` में `providerFailure:` ब्लॉक (लाइन 3654 के आसपास), `parseUpstreamError()` एक त्रुटि HTTP स्थिति (`!providerResponse.ok`) के साथ एक अपस्ट्रीम प्रतिक्रिया को पार्स करने के ठीक बाद, और किसी भी वर्गीकरण के चलने से पहले, इसलिए प्रत्येक डाउनस्ट्रीम उपभोक्ता सही स्थिति देखता है। एक `200` SSE स्ट्रीम के अंदर एम्बेडेड त्रुटियां एक अलग, बाद में स्ट्रीम-पार्सिंग पथ का अनुसरण करती हैं और हैं** नहीं** आज इस हुक द्वारा कवर किया गया — एक ज्ञात सीमा है, एजेंटराउटर की गलत स्थिति के लिए अभी तक इसकी आवश्यकता नहीं है (जो एक त्रुटि HTTP स्थिति के रूप में सामने आती है)।
- पुनः प्रयास करने की पात्रता: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) में है, इसलिए एक पुनः दर्ज की गई त्रुटि मृत `403` के रूप में सामने आने के बजाय एक वास्तविक पुनः प्रयास विंडो लाती है।
- सिंथेटिक `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) केवल वही है जो पुनर्कथित प्रतिक्रिया बताती है** ग्राहक** ; यह स्वयं कनेक्शन की आंतरिक cooldown/lockout अवधि — नहीं है जो कि किसी भी तंत्र द्वारा अलग से नियंत्रित होती है जो वास्तव में पुनर्स्थापित त्रुटि को संभालती है (कनेक्शन कूलडाउन का एस्केलेटिंग बैकऑफ़, §2, एपीआई-कुंजी प्रदाताओं के लिए बेस `3s` ; या मॉडल लॉकआउट, §3, एजेंटराउटर जैसे प्रति-मॉडल-कोटा प्रदाताओं के लिए)। राउटर 60 के दशक की विंडो की तुलना में जल्द ही आंतरिक रूप से पुनः प्रयास करने के योग्य हो सकता है, जो कि क्लाइंट — जानबूझकर हेडरूम के लिए विज्ञापित है, बग नहीं।

स्थायी त्रुटियाँ (एजेंटराउटर की `无权访问模型` — इस मॉडल तक कोई पहुंच नहीं है) को NEVER द्वारा पुनर्स्थापित किया जाता है: `excludeMarkers` `textMarkers` हिट होने पर भी नियम को वीटो करता है, इसलिए त्रुटि अपनी मूल स्थिति बनाए रखती है और कुछ भी इसे हमेशा के लिए पुनः प्रयास नहीं करता है। मिलान प्रदाता वर्गीकरण नियम (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, एक `6h` घोषित बेस कोल्डाउन) को `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ जेनेरिक एपिकी-श्रेणी `FORBIDDEN` अर्ली-रिटर्न, `honorsRuleLockScope(provider)` पर गेटेड (#10334 — वर्तमान में `HONORS_RULE_LOCK_SCOPE_PROVIDERS` अनुमति सूची के माध्यम से एजेंटराउटर- `providerErrorRules.ts`) द्वारा परामर्श दिया जाता है। नियम का घोषित 6h कोल्डाउन `fallbackResult.baseCooldownMs` के रूप में प्रवाहित होता है, लेकिन यह अभी भी पहले से मौजूद प्रति-मॉडल-कोटा लॉकआउट पथ (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, कोल्डाउन स्रोत को छोड़कर #10334 द्वारा अपरिवर्तित) को फीड करता है: यह हर दूसरे मॉडल लॉकआउट की तरह ऑपरेटर के `mlSettings.maxCooldownMs` (डिफ़ॉल्ट `1_800_000ms` / 30min) से जुड़ा होता है, और _लगातार लॉकआउट कारण_ पहले से मौजूद हार्डकोडेड रहता है `"forbidden"`, नियम के `"auth_error"` — नहीं, केवल कूलडाउन अवधि को अंत-से-अंत तक सम्मानित किया जाता है, कारण स्ट्रिंग को नहीं। कनेक्शन स्वयं सक्रिय रहता है; एक ही कनेक्शन पर सहोदर मॉडल अप्रभावित रहते हैं।

पुनर्स्थापित कोटा त्रुटियाँ (`额度不足`) उत्पादन में एक प्रदाता नियम तक पहुँचती हैं (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, अपने स्वयं के — का कोई घोषित कोल्डाउन नहीं है, दृढ़ता परत का स्केल किया गया बैकऑफ़ डिफ़ॉल्ट लागू होता है)। चूँकि #10334, `scope` पर `ProviderErrorRuleMatch` IS अंत-से-अंत तक उपभोग किया जाता है, लेकिन** केवल** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` अनुमति सूची में प्रदाताओं के लिए (`providerErrorRules.ts` — आज केवल `"agentrouter"`, `honorsRuleLockScope()` के माध्यम से गेटेड)। प्रत्येक अन्य प्रदाता के लिए `scope` सूचनात्मक रहता है, बिल्कुल #10334 से पहले की तरह। `checkFallbackError` मिलान किए गए नियम के दायरे को `fallbackResult.ruleScope` के रूप में प्रदर्शित करता है; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) एक साझा गार्ड है जो पुष्टि करता है `ruleScope` एक कनेक्शन-व्यापी, स्व-पुनर्प्राप्ति सिग्नल (स्कोप `"connection"`, कारण `quota_exhausted`, कभी `permanent`, कभी `creditsExhausted` — एक स्थायी खाता स्थिति के साथ भविष्य के नियम युग्मन स्कोप `"connection"` के खिलाफ एक बचाव) के रूप में सम्मान करने के लिए एक zq वास्तव में सुरक्षित है। दो उपभोक्ता इसे कहते हैं:

- **अटलता** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): पासथ्रू-प्रदाता में पड़ने के बजाय** प्रति-मॉडल** लॉकआउट शाखा (एजेंटराउटर `passthroughModels: true` → `hasPerModelQuota()` रिटर्न `true` है), यह लागू होता है** अस्थायी कनेक्शन ठंडा** — `testStatus: "unavailable"` + `rateLimitedUntil`, कभी भी टर्मिनल स्थिति (`credits_exhausted`/`banned`/`expired`) — नहीं होती है, इसलिए मैन्युअल क्रेडेंशियल रीसेट की आवश्यकता के बजाय कूलडाउन समाप्त होने पर कनेक्शन स्वयं ठीक हो जाता है। `disableCooling: true` (#2997) के साथ कनेक्शन के लिए छोड़ दिया गया: वह ऑप्ट-आउट प्रति-मॉडल लॉकआउट को भी छोड़ देता है, इसलिए कनेक्शन रूटेबल रहता है (नीचे "प्रति-कनेक्शन कूलिंग ऑप्ट-आउट" देखें)।
- **समान-अनुरोध कॉम्बो रूटिंग** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): वही गार्ड इन-मेमोरी `exhaustedConnections` सेट, कुंजीयुक्त `${provider}:${connectionId}` में कनेक्शन को चिह्नित करता है। यह केवल एक शेष समान-अनुरोध लक्ष्य को छोड़ देता है जो _स्वयं पहले से ही उस सटीक `connectionId`_ को अपने लक्ष्य ऑब्जेक्ट (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` लुकअप से पहले) — पर ले जाता है, एक सादा मॉडल-सूची कॉम्बो, जहां सहोदर लक्ष्यों में स्वयं का कोई पिन किया हुआ `connectionId` नहीं होता है और एक को केवल प्रतिक्रिया के `X-OmniRoute-Selected-Connection-Id` हेडर से प्रति-डिस्पैच हल किया जाता है, कभी भी उस कुंजी मिलान को हिट नहीं करता है। उस सामान्य मामले के लिए, हाल ही में समाप्त हुए खाते का पुन: उपयोग करने वाले शेष पैर के खिलाफ वास्तविक सुरक्षा NOT यह सेट — है, यह उपरोक्त दृढ़ता परत है (कनेक्शन का `rateLimitedUntil` अब भविष्य में है) विफलता के लिए `transientRateLimitedProviders` दबाने वाले इसी गार्ड के साथ संयुक्त है (देखें "दो-चरण डिज़ाइन" और `targetExhaustion.ts` में `isAgentrouterConnectionQuotaScope` शाखा पर कोड टिप्पणी): उस सेट को अचिह्नित छोड़ दिया गया है, `combo.ts` का `allowRateLimitedConnection` Force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) प्रदाता के शेष पैरों के लिए NOT किक इन करता है, इसलिए क्रेडेंशियल चयन के `rateLimitedUntil` फ़िल्टर (`src/sse/services/auth.ts:1238`) को सामान्य रूप से सम्मानित किया जाता है और शेष पैर या तो एक अलग, अभी भी योग्य एजेंटराउटर कनेक्शन चुनता है या बिना किसी क्रेडेंशियल उपलब्ध होने के साथ विफल हो जाता है — यह कनेक्शन पर अपना रास्ता मजबूर नहीं करता है यह शाखा अभी ठंडी हुई है।

### दो-चरणीय डिज़ाइन: स्थिति पुनर्कथन, फिर वर्गीकरण

स्थिति पुनर्कथन (`upstreamStatusRestatement.ts`) और प्रदाता वर्गीकरण नियम (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) अलग-अलग रजिस्ट्रियां हैं जो प्रदाता आईडी और टेक्स्ट मार्करों पर कुंजी रखते हैं, लेकिन वे अलग-अलग स्थानों पर चलते हैं और अलग-अलग उद्देश्यों को पूरा करते हैं: पुनर्कथन `chatCore.ts` शुरुआत में HTTP स्थिति को फिर से लिखता है; वर्गीकरण नियम फ़ॉलबैक `reason` चुनें और `scope` (`model` / `provider` / `connection`) `checkFallbackError()` (`open-sse/services/accountFallback.ts`) के अंदर लॉक करें।

वर्गीकरण नियम केवल पूर्ण त्रुटि देखते हैं** मूलपाठ** ( `额度不足` जैसे बॉडी मार्करों से मेल खाने की आवश्यकता) `providerErrorRules.ts` — में `FULL_TEXT_RULE_PROVIDERS` अनुमति सूची में सूचीबद्ध प्रदाताओं के लिए वर्तमान में केवल `"agentrouter"`। हर दूसरे के लिए** अंतर्निर्मित कैटलॉग** प्रदाता, `checkFallbackError` केवल संरचित त्रुटि (`{code, type}`) `getProviderErrorRuleMatch` को सौंपता है, जो header/status/code-based नियमों के लिए पर्याप्त है लेकिन बॉडी-टेक्स्ट मार्करों के लिए अंधा है। सहायक `resolveRuleMatchBody()` यह चयन करता है: अनुमतिप्राप्त प्रदाताओं के लिए पूर्ण त्रुटि पाठ, अन्यथा संरचित त्रुटि। एक जोड़ना** निर्मित में** `FULL_TEXT_RULE_PROVIDERS` के लिए प्रदाता एक स्पष्ट प्रति-प्रदाता ऑप्ट-इन — है, यह मौजूद है ताकि सूची में मौजूद प्रत्येक प्रदाता के लिए डिफ़ॉल्ट पथ बाइट-दर-बाइट अपरिवर्तित रहे।

एक नियम का `scope` (`model` / `provider` / `connection`) `FULL_TEXT_RULE_PROVIDERS` से एक अलग ऑप्ट-इन है: `checkFallbackError` केवल इसे `fallbackResult.ruleScope` के रूप में प्रदर्शित करता है, और डाउनस्ट्रीम उपभोक्ता इसे केवल एक सूचनात्मक लेबल के अलावा किसी अन्य चीज़ के रूप में सम्मान देते हैं, उसी फ़ाइल में `HONORS_RULE_LOCK_SCOPE_PROVIDERS` अनुमति सूची में प्रदाताओं के लिए (आज केवल `honorsRuleLockScope()` — के माध्यम से गेट किया गया `"agentrouter"`)। एक प्रदाता के उस अनुमति सूची में आने के बाद एक `scope: "connection"` मैच वास्तव में क्या करता है, इसके लिए ऊपर "पुनर्स्थापित कोटा त्रुटियाँ" देखें।

**#11104 — ऑपरेटर-घोषित नियम दोनों अनुमति सूचियों को बायपास करते हैं।** एक ऑपरेटर इस फ़ाइल को संपादित किए बिना `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) के माध्यम से रनटाइम पर प्रति-प्रदाता नियम घोषित कर सकता है। `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — अनुमति सूचियों के पीछे एक ऑपरेटर नियम लागू करना जिसका उद्देश्य सुरक्षा करना है** गलती करना** अंतर्निहित कैटलॉग नियमों — का व्यवहार पहले से ही वहां सूचीबद्ध लोगों को छोड़कर प्रत्येक प्रदाता के लिए सेटिंग्स तंत्र को निष्क्रिय बना देगा, क्योंकि नियम घोषित करना पहले से ही ऑपरेटर का स्पष्ट ऑप्ट-इन है। `resolveRuleMatchBody()` और `honorsRuleLockScope()` दोनों पहले `hasOperatorRuleForProvider()` जांच करते हैं: ऑपरेटर नियम वाले एक प्रदाता को कच्चा त्रुटि पाठ मिलता है और उसके घोषित `scope` सम्मानित किया जाता है, भले ही वह किसी भी अनुमति सूची में दिखाई देता हो।

**ऑपरेटर द्वारा घोषित नियम** (`OperatorProviderErrorRule`): प्रत्येक नियम में एक वैकल्पिक `status` और एक वैकल्पिक `match` (त्रुटि पाठ का एक सादा, केस-असंवेदनशील सबस्ट्रिंग, कभी RegExp नहीं होता है, इसलिए यह ReDoS कारण नहीं बन सकता है), और दोनों में से कम से कम एक सेट होना चाहिए। जब दोनों सेट हो जाते हैं तो वे AND-ed होते हैं; छोड़ा गया फ़ील्ड किसी भी चीज़ से मेल खाता है, इसलिए `{match: "insufficient_quota"}` उस कोड वाली किसी भी स्थिति से मेल खाता है। पहला मिलान नियम जीतता है. `cooldownMs` 30 दिनों तक स्वीकार करता है; कुल मिलाकर अधिकतम 50 नियम।

**कैच-ऑल डिफॉल्ट्स** (`settings.providerErrorDefaults`, ऑप्ट-इन, `setOperatorProviderErrorDefaults` के माध्यम से सेट): `{[provider]: {cooldownMs, scope?, reason?}}` `cooldownMs` के साथ 1 मिनट से 30 दिन तक। डिफ़ॉल्ट केवल तभी लागू होता है जब कोई ऑपरेटर नियम और कोई अंतर्निहित कैटलॉग नियम मेल नहीं खाता है, और केवल 402, 403, 408, 429 और 5xx त्रुटियों पर लागू होता है। अनुरोध-आकार की त्रुटियाँ (400, 404, 409, 413, 422) और नंगे 401 अपना स्वयं का प्रबंधन रखते हैं। कोई स्पष्ट `reason` न होने से, कारण स्थिति से आता है, उसी तरह जैसे `classifyError` करता है। डिफ़ॉल्ट घोषित करना `hasOperatorRuleForProvider()` के लिए एक ऑपरेटर नियम के रूप में गिना जाता है, इसलिए इसका `scope` (डिफ़ॉल्ट `"connection"`) सम्मानित है। डिफ़ॉल्ट का प्रभावी कूलडाउन उसके `cooldownMs` और प्रदाता के स्वयं के पुनः प्रयास संकेत (`Retry-After`, `x-ratelimit-reset` या शरीर में एक रीसेट संकेत) का लंबा होना है, वही संकेत इंजन का सम्मान करता है जब कनेक्शन-कूलडाउन सेटिंग "अपस्ट्रीम रिट्री संकेत का उपयोग करें" चालू है), इसलिए एक डिफ़ॉल्ट एक छोटे अपस्ट्रीम संकेत को बढ़ा सकता है लेकिन कभी भी वास्तविक रीसेट को छोटा नहीं कर सकता है। एक स्पष्ट ऑपरेटर नियम अपना सटीक `cooldownMs` रखता है। न तो कोई नियम और न ही कोई डिफ़ॉल्ट `markAccountUnavailable` में कनेक्शन-कूलडाउन गार्ड को बायपास करता है: एक सक्रिय, लंबे समय तक कूलडाउन को कभी छोटा नहीं किया जाता है और टर्मिनल स्थिति को कभी भी ओवरराइट नहीं किया जाता है। अंतर्निहित टेक्स्ट डिटेक्टर जो पहले `checkFallbackError` में चलते हैं (क्रेडिट समाप्त, दैनिक कोटा, खाता निष्क्रिय) अभी भी अपने स्वयं के वाक्यांशों के लिए प्राथमिकता लेते हैं।

**ज्ञात गैप — `providerRuleRegistry` HTTP 400 के लिए कभी परामर्श नहीं लिया जाता।** `checkFallbackError` की `BAD_REQUEST` शाखा पूरी तरह से अपने स्वयं के पैटर्न सरणियों (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, आदि `accountFallback.ts` में) के माध्यम से स्थिति 400 को वर्गीकृत करती है और इसके ऊपर `configuredRule`/`getProviderErrorRuleMatch` शाखा तक पहुंचने से पहले वापस आ जाती है। `status: 400` के साथ एक अंतर्निहित कैटलॉग नियम (या एक ऑपरेटर नियम) वाक्यात्मक रूप से मान्य है लेकिन कभी सक्रिय नहीं होगा। कोई भी मौजूदा नियम आज 400 को लक्षित नहीं करता है, इसलिए उत्पादन में कुछ भी प्रभावित — होता है, लेकिन भविष्य के 400 नियम के लिए पहले इस शाखा को छूने की आवश्यकता होती है, जो एक नियम जोड़ने की तुलना में एक बड़ा बदलाव है (यह पहले से ही पैटर्न-सरणी व्यवहार पर निर्भर प्रत्येक प्रदाता के लिए 400 को पुनर्वर्गीकृत करता है) और एकल-प्रदाता नियम जोड़ने के दायरे से बाहर है।

### एक नया कोटा-गलत बताने वाला गेटवे जोड़ा जा रहा है

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) में एक नियम सरणी पंजीकृत करें। `textMarkers` प्रदाता-विशिष्ट रखें; कभी भी सामान्य अंग्रेजी वाक्यांशों का पुन: उपयोग न करें जो `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) से टकराते हों।
2. वैकल्पिक रूप से सही लॉक स्कोप चुनने के लिए `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) में वर्गीकरण नियम पंजीकृत करें (खाता-व्यापी कोटा के लिए `connection`, प्रति-मॉडल त्रुटियों के लिए `model` )। यह चरण केवल उन प्रदाताओं के लिए उत्पादन में प्रभावी होता है जिनके नियमों को पूर्ण त्रुटि पाठ (बॉडी मार्कर) की आवश्यकता होती है: प्रदाता आईडी को उसी फ़ाइल — में `FULL_TEXT_RULE_PROVIDERS` में जोड़ें अन्यथा `checkFallbackError` केवल नियम को संरचित `{code, type}` त्रुटि सौंपता है और बॉडी-टेक्स्ट नियम कभी भी लाइव ट्रैफ़िक से मेल नहीं खाएगा। जो नियम पूरी तरह से `status`/`headers` (जैसे ओपनकोड या मिनिमैक्स) से मेल खाते हैं, उन्हें इस ऑप्ट-इन की आवश्यकता नहीं है। अलग से, यदि नियम `scope: "connection"` घोषित करता है और इरादा एक वास्तविक कनेक्शन-व्यापी कूलडाउन प्लस समान-अनुरोध कॉम्बो स्किप (सिर्फ एक सूचनात्मक लेबल नहीं) है, तो उसी फ़ाइल — में `HONORS_RULE_LOCK_SCOPE_PROVIDERS` में प्रदाता आईडी जोड़ें, यही `markAccountUnavailable()` (`src/sse/services/auth.ts`) और `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`) में `isAgentrouterConnectionQuotaScope()` -style खपत को गेट करता है; इसके बिना, `scope` अभी भी `fallbackResult.ruleScope` के माध्यम से बहता है लेकिन इस पर कुछ भी कार्य नहीं करता है।
3. `tests/unit/upstream-status-restatement.test.ts` और `tests/unit/agentrouter-error-rules.test.ts` को प्रतिबिंबित करने वाले इकाई परीक्षण जोड़ें (अस्थायी / गैर-क्रेडिट समाप्त गार्ड सहित, और — यदि प्रदाता को अनुमति सूची की आवश्यकता है तो — एक परीक्षण का दावा करता है कि `resolveRuleMatchBody()` केवल उस प्रदाता के लिए पूर्ण पाठ लौटाता है)।

`chatCore.ts`, `classifyError`, या कॉम्बो में किसी बदलाव की आवश्यकता नहीं है।

#### निकास-बाल्टी वाला ताला (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ओपनकोड परिवार) में प्रदाताओं को आईपी-बकेटेड अपस्ट्रीम के रूप में माना जाता है (ओपनकोड फ्री टियर आईपी-बकेटेड है, न कि खाता-बकेटेड — देखें #9611): एक status-429 वर्गीकृत `quota_exhausted`** या** `rate_limit_exceeded` प्रत्येक अनुमति-सूचीबद्ध-परिवार कनेक्शन को ठंडा कर देता है, जिसका अंतिम ज्ञात निकास IP विफल कनेक्शन से मेल खाता है, इससे पहले कि रोटेशन उन्हें — N-1 गारंटी-विफल अपस्ट्रीम कॉल ( #10460/#10525 के समान आकार) से बचने की कोशिश कर सके। `rate_limit_exceeded` जानबूझकर शामिल किया गया है: `markAccountUnavailable` पथ पर ओपनकोड-विशिष्ट नियम कभी मेल नहीं खाते हैं (कोई headers/body `checkFallbackError` को नहीं दिया जाता है, opencode `FULL_TEXT_RULE_PROVIDERS` में नहीं है), इसलिए एक 429 जिसका मुख्य भाग सदस्यता-कोटा पाठ ("मासिक उपयोग सीमा तक पहुंच गया") `quota_exhausted` कोटा-पाठ फ़ॉलबैक (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h कोल्डाउन) द्वारा वर्गीकृत किया जाता है, इससे पहले कि `status_429` नियम कभी भी — तक पहुंच जाए। कोटा-पाठ-मुक्त 429 (सादा दर सीमित) `status_429` नियम के माध्यम से `rate_limit_exceeded` के रूप में वर्गीकृत करता है और फिर भी IP परिवार को ठंडा करता है। किसी स्वीकृत सूचीबद्ध प्रदाता के लिए आईपी-बकेट दर सीमा समाप्त कोटा के समान ही संकेत है। ईमानदार सीमाएँ:

- **सर्वोत्तम प्रयास** : लॉक कनेक्शन के अंतिम ज्ञात `egress_ip` `proxy_logs` (24h विंडो, सिंक्रोनस, कोई कैश नहीं) से हल करता है। कोल्ड कैश (एग्रेस IP कभी जांच नहीं की गई) या कोई पंक्ति → नहीं है, असफल कनेक्शन अभी भी शाखा द्वारा ठंडा किया गया है (आज की तरह दर्ज किया गया है), केवल कोई सिबलिंग लॉक नहीं है।
- **कभी टर्मिनल नहीं** : कूलडाउन एक नवीनीकरण कोटा विंडो (`testStatus: "unavailable"`) है; एक स्थायी स्थिति कभी भी आईपी-स्तरीय सिग्नल से प्राप्त नहीं होती है। `disableCooling` कनेक्शन शाखा को पूरी तरह से छोड़ देते हैं।
- **अनुमति प्राप्त परिवार के लिए ग्रैन्युलैरिटी परिवर्तन लॉक करें** : यह एक कार्यक्षेत्र परिवर्तन है, न कि केवल सहोदर अनुकूलन। ओपनकोड एक `passthroughModels` प्रदाता है, इसलिए इस शाखा से पहले 429 ने एक प्रति-मॉडल लॉकआउट तैयार किया था; यह अब एक कनेक्शन कोल्डाउन — उत्पन्न करता है जिसमें एक ऑपरेटर बिना किसी सहोदर के एकल कनेक्शन चला रहा है। वह ग्रैन्युलैरिटी है जिसे ओपनकोड नियम तालिका पहले से ही सही (`scope: "connection"`, `providerErrorRules.ts`) घोषित करती है, अब तक इसका सम्मान नहीं किया गया क्योंकि ओपनकोड `HONORS_RULE_LOCK_SCOPE_PROVIDERS` में नहीं है। शाखा विफल कनेक्शन के कोल्डाउन + `backoffLevel` स्वयं लिखती है, कनेक्शन-स्कोप्ड एजेंटराउटर शाखा को प्रतिबिंबित करती है, और प्रति-मॉडल ब्लॉक — लौटाती है और नीचे दिया गया सामान्य पथ कभी नहीं पहुंचा है।
- **कॉम्बो शामिल है** : एजेंटराउटर शाखा की तरह, स्कोप जानबूझकर `persistUnavailableState`/`isCombo` डाउनग्रेड को अनदेखा करता है जो एक कॉम्बो कॉलर 429 पर लागू होता है। प्रति-मॉडल लॉकआउट इस स्कोप का कमजोर रूप नहीं है, यह गलत इकाई है: यह समाप्त हो चुके IP के बारे में कुछ नहीं कहता है, इसलिए कॉम्बो रोटेशन प्रति भाई-बहन के लिए एक गारंटी-विफल कॉल को जलाता रहेगा।
- **भाई-बहन की सुरक्षा** : एक भाई जो पहले से ही टर्मिनल (banned/credits_exhausted) या पहले से ही लंबे समय तक कोल्डाउन में है, उसे कभी भी अधिलेखित नहीं किया जाता है।
- **विशेष अनुमति सूची** : `EGRESS_BUCKETED_LOCK_PROVIDERS` को चौड़ा करना एक स्पष्ट मालिक का निर्णय है; कोई सामान्य वायरिंग नहीं (पैटर्न #10334/#10419)। सहोदर क्वेरी उसी अनुमति सूची को SQL शाब्दिक के रूप में दोहराने के बजाय बांधती है, इसलिए इसे चौड़ा करने से एक-पंक्ति परिवर्तन बना रहता है।
- **निकास IP रोटेशन, दोनों दिशाओं** : लुकअप विंडो (24 घंटे) ईग्रेस-आईपी कैश TTL (5 मिनट) से कहीं अधिक चौड़ी है, इसलिए "अंतिम ज्ञात IP" इतिहास है, वर्तमान स्थिति नहीं। यदि किसी कनेक्शन का प्रॉक्सी विंडो के भीतर घूमता है तो लॉक हो सकता है** याद** वास्तव में साझा किया गया IP (रिकॉर्ड किया गया IP नया, अप्राप्य है) — और सममित रूप से यह हो सकता है** एक भाई-बहन को शांत करें जो तब से दूर चला गया है** थके हुए IP से। दूसरे मामले की लागत यह है कि भाई-बहन को एक कूलडाउन विंडो मिलती है; दोनों ही इतिहास-आधारित लुकअप की स्वीकृत सर्वोत्तम-प्रयास सीमाएँ हैं।
- **लागत** : `proxy_logs` के दो बाउंडेड स्कैन ( `idx_pl_timestamp` के माध्यम से विंडो-फ़िल्टर किए गए), केवल 429 आवृत्ति पर। कोई नया सूचकांक नहीं (माइग्रेशन 134 YAGNI)। मध्यम आकार की वास्तविक-यातायात DB प्रति पर मापा गया; एक उच्च-थ्रूपुट उदाहरण एक ही विंडो में आनुपातिक रूप से अधिक पंक्तियाँ रखता है।

---

## अन्य लचीलापन सुविधाएँ

- **22 रूटिंग रणनीतियाँ** (प्राथमिकता, भारित, राउंड-रॉबिन, संदर्भ-रिले, भरण-प्रथम, पी2सी, यादृच्छिक, कम से कम उपयोग किया गया, लागत-अनुकूलित, रीसेट-जागरूक, रीसेट-विंडो, समाप्ति-प्रथम, हेडरूम, कोटा-भारित, सख्त-यादृच्छिक, ऑटो, एलकेजीपी, संदर्भ-अनुकूलित, कैश-अनुकूलित, फ़्यूज़न, पाइपलाइन, जेईवी) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) देखें।
- **रीसेट-जागरूक रूटिंग** (v3.8.0) — कोटा रीसेट समय के अनुसार कनेक्शन को प्राथमिकता देता है।
- **पृष्ठभूमि मोड गिरावट** — एक Responses API अनुरोध जो चैट पूर्णताओं के माध्यम से जाता है, `background: true` खो देता है और लॉग में एक चेतावनी के साथ, समकालिक रूप से पूरा हो जाता है। जो प्रदाता सीधे Responses API का उपयोग करते हैं वे अभी तक इसका समर्थन नहीं करते हैं: [समस्या निवारण](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) देखें।
- **गतिशील उपकरण सीमा का पता लगाना** टूल संख्या सीमा समाप्त होने पर — प्रदाताओं से पीछे हट जाता है।
- **आपातकालीन फ़ॉलबैक** — `OMNIROUTE_EMERGENCY_FALLBACK` द्वारा नियंत्रित; ऑपरेटर इसे पुनः प्रारंभ किए बिना फ़ीचर फ़्लैग पृष्ठ से ओवरराइड कर सकते हैं। कॉम्बो लक्ष्य और स्वचालित जांच (डैशबोर्ड खाता परीक्षण, कॉम्बो लाइव परीक्षण, आकलन) इसे कभी नहीं लेते हैं, इसलिए एक परीक्षण परीक्षण किए गए खाते की अपनी त्रुटि की रिपोर्ट करता है।

---

## जब OmniRoute स्वयं पहुंच योग्य नहीं है

प्रदाता सर्किट ब्रेकर, कनेक्शन कूलडाउन और मॉडल लॉकआउट सभी गेटवे के अंदर चलते हैं। यदि क्लाइंट गेटवे तक नहीं पहुंच पाता है, तो उसे कनेक्शन त्रुटि मिलती है। OmniRoute उस विफलता को रोक नहीं सकता। क्लाइंट निर्णय लेता है कि पुनः प्रयास करना है या नहीं और कौन सा संदेश दिखाना है।

OmniRoute तेजी से विफल हो जाता है और कोई स्वचालित क्लाइंट-साइड फ़ॉलबैक नहीं भेजता है। गेटवे डाउन होने पर किसी प्रदाता को सीधे अनुरोध भेजने से बजट, प्रमुख नीतियां, रेलिंग और अनुरोध लॉग छूट जाएंगे, और उपयोगकर्ता के स्वयं के प्रदाता खाते को बिना किसी सूचना के बिल भेज दिया जाएगा। OmniRoute बिना क्लाइंट का उपयोग करने के लिए, इसे स्पष्ट रूप से स्विच करें:

- `omniroute config disconnect claude` (या `codex`) क्लाइंट को वापस अपने प्रदाता की ओर इंगित करता है। यह गेटवे बंद होने के साथ काम करता है: यह केवल क्लाइंट की कॉन्फ़िगरेशन फ़ाइल को संपादित करता है और `<DATA_DIR>/backups/<tool>/` में बैकअप का पुन: उपयोग करता है।
- `omniroute config reconnect claude` (या `codex`) क्लाइंट को कनेक्ट होने के दौरान सहेजी गई सेटिंग्स के साथ वापस OmniRoute पर इंगित करता है।

- `GET /api/health` प्रमाणीकरण के बिना जीवंतता की जाँच करता है।
- `GET /api/health/ping` तत्परता की जाँच करता है, जिसमें यह भी शामिल है कि डेटाबेस प्रतिक्रिया देता है या नहीं।
- `GET /api/monitoring/health` प्रमाणित कॉल करने वालों को एक गहन स्वास्थ्य अवलोकन प्रदान करता है।
- `omniroute launch <tool>` क्लाइंट शुरू करने से पहले `/api/monitoring/health` की जांच करता है। यह स्वचालित रूप से एक स्थानीय गेटवे प्रारंभ कर सकता है। `--no-start` के साथ, एक अगम्य गेटवे का परिणाम `GatewayUnreachable` और निकास कोड `69` है।

किसी क्लाइंट को OmniRoute से डिस्कनेक्ट करने के लिए, [क्लाइंट कॉन्फ़िगरेशन वापस लाएं का](../guides/UNINSTALL.md#revert-client-configuration) पालन करें।

---

## डिबगिंग

- Weighted combo `503 all_targets_cooling_down` लौटाता है (`Retry-After` सेट, `diagnostics.excluded` हर टारगेट को `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` के साथ सूचीबद्ध करता है) → पूल कॉन्फ़िगर और कनेक्टेड है, हर टारगेट बस किसी रेज़िलिएन्स टाइमर द्वारा बाहर किया गया है; `[COMBO] Weighted selection: every target excluded before dispatch — …` चेतावनी कारणों और शेष सेकंडों को बताती है। उसी combo से `404 no_executable_targets` का मतलब है कि कोई रेज़िलिएन्स टाइमर शामिल नहीं था (चलाने के लिए कुछ नहीं, या हर अकाउंट उपलब्धता जाँच में विफल रहा)। यह `targetResolution.ts` में एकत्रित exclusions से `open-sse/services/combo/pinRecovery.ts` में बनाया गया है।
- किसी प्रोवाइडर की सभी keys स्किप हो जाएँ → सर्किट ब्रेकर स्थिति और प्रत्येक कनेक्शन की `rateLimitedUntil`/`testStatus` दोनों जाँचें।
- रीसेट विंडो के बाद भी प्रोवाइडर स्थायी रूप से बाहर रहे → कोड `getStatus()`/`canExecute()` के बजाय कच्चा `state` पढ़ रहा है।
- एक key विफल हो, बाकी काम करें → सर्किट ब्रेकर के बजाय कनेक्शन कूलडाउन को प्राथमिकता दें।
- केवल एक मॉडल विफल हो → कनेक्शन कूलडाउन के बजाय मॉडल लॉकआउट को प्राथमिकता दें।
- स्थिति को स्वयं ठीक हो जानी चाहिए लेकिन नहीं होती → भविष्य का टाइमस्टैम्प और expired स्थिति को रिफ्रेश करने वाला read path जाँचें। स्थायी स्थितियों के लिए मैन्युअल बदलाव आवश्यक हैं।

---

## मॉडल की अनुपलब्धता की पुष्टि की गई

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` डिफ़ॉल्ट रूप से बंद है और इसे पुनरारंभ किए बिना सक्षम किया जा सकता है। यह निरंतर, एकल-कुंजी OpenAI कनेक्शन और सत्यापन योग्य अपस्ट्रीम चैट-पूर्णता या प्रतिक्रिया समापन बिंदु के साथ संगत कनेक्शन पर लागू होता है। एक स्पष्ट HTTP 404 को अपस्ट्रीम पर भेजे गए सटीक मॉडल की पहचान करनी चाहिए। 24 घंटे के भीतर दो स्वतंत्र अनुरोध उस कनेक्शन, संशोधन, समापन बिंदु और मॉडल की अनुपस्थिति की पुष्टि करते हैं। पुष्टिकरण दूसरे अवलोकन के 30 दिन बाद समाप्त हो जाता है। समान दायरे के लिए स्वीकार की गई एक सफल प्रतिक्रिया इसे साफ़ करती है, और क्रेडेंशियल या एंडपॉइंट परिवर्तन अद्यतन कनेक्शन को एक नया संशोधन देते हैं। जांच अभी भी मॉडल की जांच कर सकती है, और उनकी विफलताएं पुष्टि में योगदान नहीं देती हैं।

रूटिंग पुष्टि किए गए लक्ष्यों को छोड़ देता है और फिर भी किसी अन्य कनेक्शन या कॉम्बो लक्ष्य का चयन कर सकता है। यदि पुष्टि की गई अनुपस्थिति के कारण कोई लक्ष्य पात्र नहीं रहता है, तो सीधी चैट `404 model_not_found` लौटाती है। समाप्ति कभी भी क्लाइंट-फेसिंग `Retry-After` आपूर्ति नहीं करती है। कैटलॉग दृश्यता और सामान्य कूल्डाउन को अलग-अलग प्रबंधित किया जाता है।

<a id="runtime-state--agent-quick-reference"></a>

## रनटाइम स्थिति — एजेंट त्वरित संदर्भ

> `AGENTS.md` → "रेसिलिएंस रनटाइम स्टेट" (PR #12743) से शब्दशः स्थानांतरित कर दिया गया है ताकि एजेंट गाइड 40k संदर्भ बजट के अंतर्गत रहे। यह उपरोक्त अनुभागों का संक्षिप्त, एजेंट-सामना करने वाला दृश्य है; क्रमांकित अनुभाग पूर्ण संदर्भ बने रहते हैं।

OmniRoute में तीन संबंधित लेकिन विशिष्ट अस्थायी-विफलता तंत्र हैं। रूटिंग व्यवहार को डीबग करते समय उनका दायरा अलग रखें। एक नज़र में मानचित्र के लिए [3-परत लचीलापन आरेख](../diagrams/exported/resilience-3layers.svg) (स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) देखें।

### प्रदाता सर्किट ब्रेकर

**दायरा** : संपूर्ण प्रदाता, उदाहरण के लिए `glm`, `openai`, `anthropic`.

**उद्देश्य** : ऐसे प्रदाता को ट्रैफ़िक भेजना बंद करें जो upstream/service स्तर पर बार-बार विफल हो रहा है, ताकि एक अस्वस्थ प्रदाता हर अनुरोध को धीमा न कर दे।

**कार्यान्वयन** :

- कोर क्लास: `src/shared/utils/circuitBreaker.ts`
- चैट gate/execution वायरिंग: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- रनटाइम स्थिति API: `src/app/api/monitoring/health/route.ts`
- साझा रैपर: `open-sse/services/accountFallback.ts`
- सतत स्थिति तालिका: `domain_circuit_breakers`

**राज्य अमेरिका** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: सामान्य यातायात की अनुमति है.
- `DEGRADED`: पूर्व-चेतावनी बैंड — विफलताओं ने गिरावट की सीमा को पार कर लिया है लेकिन अभी तक ब्रेकर की सीमा को पार नहीं किया है; ट्रैफ़िक अभी भी बह रहा है, डैशबोर्ड चेतावनी दिखाते हैं। एक वैध कनेक्शन परीक्षण या बिना किसी नई विफलता वाली एक शांत विंडो इसे `CLOSED` पर लौटा देती है (`docs/architecture/RESILIENCE_GUIDE.md` में विंडो है)।
- `OPEN`: प्रदाता अस्थायी रूप से अवरुद्ध है; कॉल करने वालों को प्रदाता-सर्किट-ओपन प्रतिक्रिया या किसी अन्य लक्ष्य के लिए कॉम्बो रूटिंग स्किप मिलता है।
- `HALF_OPEN`: रीसेट टाइमआउट बीत चुका है; जांच अनुरोध की अनुमति दें. सफलता ब्रेकर को बंद कर देती है, असफलता उसे दोबारा खोल देती है।

**चूक** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` में `src/sse/handlers/chatHelpers.ts` में `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` के माध्यम से उपभोग किया जाता है)। संपूर्ण-प्रदाता ब्रेकर `circuitBreakerThreshold` / `circuitBreakerReset` पर चलता है:

| प्रोफ़ाइल | पर अवक्रमित हो जाता है | (`circuitBreakerThreshold`) पर खुलता है | रीसेट (`circuitBreakerReset`) |
| ------- | -------------------: | ------------------------------------: | ---------------------------: |
| OAuth   |                  `5` |                                   `8` |                        `60s` |
| API कुंजी |                  `7` |                                  `12` |                        `30s` |

एक `local` प्रोफ़ाइल (`2` विफलताएं / `15s`) भी `PROVIDER_PROFILES` में मौजूद है, लेकिन इसे ब्रेकर में वायर्ड नहीं किया गया है: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) केवल `oauth` या `apikey` स्वीकार करता है, और `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) उन दो में से एक लौटाता है (अपंजीकृत प्रदाताओं को `apikey` मिलता है)।

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) और `providerCooldownMs` (5/10/1 min) — OAuth/API key/local को भी परिभाषित करता है, जहां स्थानीय मान उपरोक्त कारणों से निष्क्रिय हैं: ये शक्ति प्रदान करते हैं** ऑप्ट-इन वैश्विक प्रदाता कूलडाउन का विंडो गेट** (`PROVIDER_COOLDOWN_ENABLED`, डिफ़ॉल्ट बंद) — `open-sse/services/providerCooldownTracker.ts` में एक प्रदाता-स्तरीय प्रविष्टि केवल `providerFailureWindowMs` के अंदर `providerFailureThreshold` विफलताओं के बाद कूलिंग के रूप में गिना जाता है, और फिर `providerCooldownMs` के लिए ठंडा होता है। वे NOT लाइव ब्रेकर की दहलीज हैं — उन्हें ब्रेकर व्यवहार की अपेक्षा करते हुए ट्यून न करें। प्रत्येक डिफ़ॉल्ट `OMNIROUTE_PROVIDER_BREAKER_*` और `OMNIROUTE_CIRCUIT_BREAKER_*` env vars के माध्यम से अतिरंजित है; रनटाइम-सटीक संदर्भ तालिका `docs/architecture/RESILIENCE_GUIDE.md` में रहती है।

केवल प्रदाता-स्तर की विफलता स्थितियाँ ही प्रदाता ब्रेकर को प्रभावित कर सकती हैं:

```ts
(408, 500, 502, 503, 504);
```

अधिकांश `401`, `403`, या `429` मामलों जैसी सामान्य account/key/model त्रुटियों के लिए संपूर्ण-प्रदाता ब्रेकर को ट्रिप न करें। वे आम तौर पर कनेक्शन कूलडाउन या मॉडल लॉकआउट से संबंधित होते हैं। एक सामान्य एपीआई-कुंजी प्रदाता `403` पुनर्प्राप्त करने योग्य होना चाहिए जब तक कि इसे टर्मिनल provider/account त्रुटि के रूप में वर्गीकृत न किया जाए।

ब्रेकर आलसी पुनर्प्राप्ति का उपयोग करता है, पृष्ठभूमि टाइमर का नहीं। जब `OPEN` समाप्त हो जाता है, तो `getStatus()`, `canExecute()`, और `getRetryAfterMs()` जैसे रीड्स राज्य को `HALF_OPEN` पर रीफ्रेश करते हैं, इसलिए डैशबोर्ड और कॉम्बो उम्मीदवार बिल्डर्स एक समाप्त प्रदाता को हमेशा के लिए बाहर नहीं रखते हैं।

### कनेक्शन कूलडाउन

**दायरा** : एक प्रदाता connection/account/key.

**उद्देश्य** : अस्थायी रूप से एक खराब key/account छोड़ दें जबकि उसी प्रदाता के लिए अन्य कनेक्शनों को अनुरोध जारी रखने की अनुमति दें।

**कार्यान्वयन** :

- Write/update पथ: `src/sse/services/auth.ts::markAccountUnavailable()`
- खाता selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- कूलडाउन गणना: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिंग्स: `src/lib/resilience/settings.ts`

प्रदाता कनेक्शन पर महत्वपूर्ण फ़ील्ड:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

खाता चयन के दौरान, एक कनेक्शन छोड़ दिया जाता है जब:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

कूलडाउन भी आलसी होते हैं: जब `rateLimitedUntil` अतीत में होता है, तो कनेक्शन फिर से योग्य हो जाता है। सफल उपयोग पर, `clearAccountError()` `testStatus`, `rateLimitedUntil`, त्रुटि फ़ील्ड और `backoffLevel` को साफ़ करता है।

डिफ़ॉल्ट कनेक्शन कूलडाउन व्यवहार:

- OAuth बेस कोल्डाउन: `5s`।
- एपीआई-कुंजी बेस कोल्डाउन: `3s`।
- एपीआई-कुंजी `429` उपलब्ध होने पर अपस्ट्रीम पुनः प्रयास संकेत (`Retry-After`, रीसेट हेडर, या पार्स करने योग्य रीसेट टेक्स्ट) को प्राथमिकता देनी चाहिए।
- बार-बार पुनर्प्राप्त करने योग्य विफलताएं घातीय बैकऑफ़ का उपयोग करती हैं:

```ts
baseCooldownMs * 2 ** failureIndex;
```

एंटी-थंडरिंग-हर्ड गार्ड एक ही कनेक्शन पर समवर्ती विफलताओं को बार-बार कूलडाउन बढ़ाने या `backoffLevel` दोगुना करने से रोकता है।

टर्मिनल स्थितियाँ कूल्डाउन नहीं हैं। `banned`, `expired` (जो `EXPIRED_RETRY_MAX` के माध्यम से N बाउंडेड रिट्रीट के बाद ही टर्मिनल बन जाता है), और `credits_exhausted` उद्देश्य तब तक अनुपलब्ध रहना है जब तक credentials/settings बदल न जाए या कोई ऑपरेटर उन्हें रीसेट न कर दे। टर्मिनल स्थिति को क्षणिक कूलडाउन स्थिति के साथ अधिलेखित न करें।

### मॉडल तालाबंदी

**दायरा** : प्रदाता + कनेक्शन + मॉडल।

**उद्देश्य** : जब केवल एक मॉडल अनुपलब्ध हो या उस कनेक्शन के लिए कोटा-सीमित हो तो पूरे कनेक्शन को अक्षम करने से बचें।

उदाहरण:

- प्रति-मॉडल कोटा प्रदाता `429` लौटा रहे हैं।
- स्थानीय प्रदाता एक लापता मॉडल के लिए `404` लौटा रहे हैं।
- प्रदाता-विशिष्ट mode/model अनुमति विफलताएँ जैसे चयनित Grok मोड।

मॉडल लॉकआउट `open-sse/services/accountFallback.ts` में रहता है और उसी कनेक्शन को अन्य मॉडलों की सेवा जारी रखने देता है।

### डिबगिंग मार्गदर्शन

- यदि किसी प्रदाता की सभी कुंजियाँ छोड़ दी गई हैं, तो प्रदाता ब्रेकर स्थिति और प्रत्येक कनेक्शन के `rateLimitedUntil`/`testStatus` दोनों का निरीक्षण करें।
- यदि कोई प्रदाता रीसेट विंडो के बाद स्थायी रूप से बाहर रखा हुआ दिखाई देता है, तो जांचें कि क्या कोड `getStatus()`/`canExecute()` का उपयोग करने के बजाय कच्चा `state` पढ़ रहा है।
- यदि एक प्रदाता कुंजी विफल हो जाती है लेकिन अन्य को काम करना चाहिए, तो प्रदाता ब्रेकर के बजाय कनेक्शन कूलडाउन को प्राथमिकता दें।
- यदि केवल एक मॉडल विफल होता है, तो कनेक्शन कूलडाउन के बजाय मॉडल लॉकआउट को प्राथमिकता दें।
- यदि किसी राज्य को स्वयं पुनर्प्राप्त करना चाहिए, तो उसके पास भविष्य में timestamp/reset टाइमआउट और एक पढ़ने का पथ होना चाहिए जो समाप्त हो चुकी स्थिति को ताज़ा करता है। स्थायी स्थितियों के लिए मैन्युअल क्रेडेंशियल या कॉन्फ़िगरेशन परिवर्तन की आवश्यकता होती है।

---

## TLS फ़िंगरप्रिंटिंग और स्टील्थ

प्रोवाइडर-विशिष्ट स्टील्थ (JA3/JA4, CCH, ऑब्फस्केशन) अलग से दस्तावेज़ित है — `docs/security/STEALTH_GUIDE.md` देखें (git; `/docs` में कंपाइल नहीं किया गया)।

---

## रेज़िलियंस परीक्षण (Phase 8 · Block C)

रेज़िलियंस लॉजिक के यूनिट टेस्टों के अलावा, तीन टेस्ट वास्तविक स्ट्रेस/विफलता
परिस्थितियों में रनटाइम का प्रयोग करते हैं (सभी इंटीग्रेशन/नाइटली — कोई भी PR को ब्लॉक नहीं करता):

| टेस्ट         | क्या                                                                                                                                                                                | चलाएँ                                    |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Chaos       | फेक-अपस्ट्रीम नोड वास्तविक latency/reset/timeout/503 इंजेक्ट करता है; यह सत्यापित करता है कि सर्किट ब्रेकर खुलता/रिकवर होता है और `checkFallbackError` 503 को रिकवरेबल फ़ॉलबैक के रूप में वर्गीकृत करता है। | `RUN_CHAOS_INT=1 npm run test:chaos`    |
| Heap-growth | `--expose-gc` के तहत प्रत्येक `createSSEStream` पर ~500 स्ट्रीम; यदि हीप निर्धारित सीमा से अधिक बढ़ती है तो विफल होता है (OOM गार्ड #3069)।                                                    | `npm run test:heap`                     |
| k6 soak     | `/api/monitoring/health` के विरुद्ध निरंतर लोड; p95/एरर थ्रेशोल्ड।                                                                                                                        | `k6 run tests/load/k6-soak.js` (नाइटली) |

`.github/workflows/nightly-resilience.yml` (cron + dispatch) द्वारा ऑर्केस्ट्रेटेड।
डिफ़ॉल्ट `test:integration` में, chaos और heap स्वयं-स्किप हो जाते हैं (`RUN_CHAOS_INT`/`--expose-gc` के बिना)।

---

## यह भी देखें

- [आर्किटेक्चर गाइड](./ARCHITECTURE.md) — सिस्टम आर्किटेक्चर और इंटरनल्स
- [उपयोगकर्ता गाइड](../guides/USER_GUIDE.md) — प्रोवाइडर, कॉम्बो, CLI इंटीग्रेशन
- [Auto-Combo इंजन](../routing/AUTO-COMBO.md) — 16-फ़ैक्टर स्कोरिंग, मोड पैक
