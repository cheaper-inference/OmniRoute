# Resilience Guide (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute मध्ये तीन वेगळ्या परंतु संबंधित लवचिकता यंत्रणा आहेत. प्रत्येकाची व्याप्ती आणि उद्देश वेगळा असतो. राउटिंग वर्तन डीबग करताना त्यांना वेगळे ठेवा.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **लवचिकता टॉगलसाठी Env-vs-डॅशबोर्ड प्राधान्य.** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — फक्त _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) पुरवते. `resilienceSettings` (डॅशबोर्ड → मध्ये एक बुलियन कायम आहे** सेटिंग्ज → लवचिकता** / `PATCH /api/resilience`, `key_value` मध्ये संग्रहित ) env मूल्यावर विजय मिळवते: सामान्यीकरण (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) जेव्हा एखादे अस्तित्वात असते तेव्हा संचयित बुलियन ठेवते. अशा env var `true` वर सेट करणे जेथे डॅशबोर्डने आधीच `false` जतन केले आहे त्यामुळे काहीही बदलत नाही — टॉगल फ्लिप करा** सेटिंग्ज → लवचिकता** (किंवा संग्रहित फील्ड साफ करा) त्याऐवजी.

## 1. प्रदाता सर्किट ब्रेकर

**व्याप्ती:** संपूर्ण प्रदाता (उदा. `glm`, `openai`, `anthropic`).

**उद्देश:** upstream/service स्तरावर वारंवार अयशस्वी होणाऱ्या प्रदात्याकडे रहदारी पाठवणे थांबवा.

**अंमलबजावणी:**

- मुख्य वर्ग: `src/shared/utils/circuitBreaker.ts`
- वायरिंग: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- स्थिती API: `GET /api/monitoring/health`
- API रीसेट करा : `POST /api/resilience/reset`
- आवरण: `open-sse/services/accountFallback.ts`
- DB टेबल: `domain_circuit_breakers`

**राज्ये:**

- `CLOSED` — सामान्य रहदारीला परवानगी आहे
- `DEGRADED` — रहदारीला अद्याप परवानगी आहे, परंतु उन्नत प्रदाता अपयशांचा मागोवा घेतला जात आहे; पुरेसे यश मिळाल्यावर, वैध कनेक्शन चाचणीवर, किंवा नवीन अपयशाशिवाय (त्याचे `cooldownByKind` मूल्य, अन्यथा `resetTimeout`, × `maxBackoffMultiplier`, किमान एक कूलडाउन) साठी सर्वात लांब `OPEN` होल्ड केल्यानंतर `CLOSED` वर परत येते
- `OPEN` — प्रदाता तात्पुरते अवरोधित केले; कॉम्बो राउटिंग ते वगळते
- `HALF_OPEN` — रीसेट कालबाह्य झाले; चौकशी विनंतीला परवानगी

**कॉन्फिगर करण्यायोग्य डीफॉल्ट (`open-sse/config/constants.ts`, डॅशबोर्ड → सेटिंग्ज → लवचिकता मध्ये उघड):**

| वर्ग    | येथे मानहानी झाली | वाजता उघडेल | टाइमआउट रीसेट करा |
| ------ | --------------- | ---------- | ---------------- |
| OAuth  | 5 अपयश          | 8 अपयश     | 60 चे दशक         |
| API-की | 7 अपयश          | 12 अपयश    | 30 चे दशक         |

जेव्हा एखादा प्रदाता `DEGRADED` मध्ये प्रवेश करतो तेव्हा`degradationThreshold` नियंत्रित करतो; `failureThreshold` जेव्हा उघडते आणि वगळले जाते तेव्हा ते नियंत्रित करते. `PROVIDER_PROFILES.local` (2 अपयश / 15s) `open-sse/config/constants.ts` मध्ये परिभाषित केले आहे परंतु** अद्याप वायर्ड नाही** : `getProviderCategory()` फक्त `oauth` किंवा `apikey` परत करते, म्हणून स्थानिक प्रदाते OAuth किंवा API-की प्रोफाइल वापरतात.

**ट्रिप कोड:** फक्त प्रदाता-स्तरीय स्थिती `[408, 500, 502, 503, 504]`. खाते-स्तरीय त्रुटींसाठी NOT सहल करा (बहुतेक 401/403/429 — ते कूलडाउन किंवा लॉकआउटशी संबंधित आहेत).

**आळशी पुनर्प्राप्ती:** `OPEN` कालबाह्य झाल्यावर, `getStatus()`, `canExecute()`, `getRetryAfterMs()` `HALF_OPEN` वर रीफ्रेश करा. त्याच वाचन (आणि पुढील अपयश) एक शिळा `DEGRADED` परत `CLOSED` वर क्षय होतो. पार्श्वभूमी टाइमर आवश्यक नाही.

---

### ग्लोबल प्रोव्हायडर कूलडाउनची निवड करा (विंडो गेट)

चौथा,** निवड करा** स्तर (`PROVIDER_COOLDOWN_ENABLED`, डीफॉल्ट** बंद** ) `open-sse/services/providerCooldownTracker.ts` मध्ये अयशस्वी प्रदात्याची क्रॉस-रिक्वेस्ट मेमरी ठेवते, कॉम्बो टार्गेट रिझोल्यूशनद्वारे सल्लामसलत केली जाते त्यामुळे सलग कॉम्बो विनंत्या नुकतेच अयशस्वी झालेल्या प्रदात्याला पुन्हा चालणे थांबवतात. प्रदाता-स्तरीय नोंदी `PROVIDER_PROFILES` विंडो गेटचा सन्मान करतात:

| प्रोफाइल | (`providerFailureThreshold`) नंतरच्या सहली | आत (`providerFailureWindowMs`) | (`providerCooldownMs`) साठी थंड |
| ------- | ---------------------------------------: | -----------------------------: | -----------------------------: |
| OAuth   |                                     `10` |                        `15min` |                         `5min` |
| API की  |                                     `15` |                        `30min` |                        `10min` |

थ्रेशोल्डच्या खाली प्रदाता आहे** नाही** थंड मानले जाते; यश खिडकी साफ करते. कनेक्शन-स्तरीय नोंदी (`provider:connectionId`) त्याऐवजी घातांक `minRetryCooldownMs → maxRetryCooldownMs` बॅकऑफ ठेवतात. अधिलिखित: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. रीग्रेशन गार्ड: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. कनेक्शन कूलडाउन

**व्याप्ती:** एकल प्रदाता connection/account/key.

**उद्देश:** त्याच प्रदात्यासाठी इतर कनेक्शन सेवा देत असताना एक खराब की वगळा.

**अंमलबजावणी:**

- अनुपलब्ध चिन्हांकित करा: `src/sse/services/auth.ts::markAccountUnavailable()`
- निवड: त्याच फाइलमध्ये `getProviderCredentials*`
- कूलडाउन कॅल्क: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिंग्ज: `src/lib/resilience/settings.ts`

**प्रति कनेक्शन फील्ड:**

- कूलडाउन कालबाह्य होईपर्यंत `rateLimitedUntil` — टाइमस्टॅम्प
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — घातांकीय बॅकऑफ काउंटर

**डीफॉल्ट कूलडाउन्स:**

- OAuth बेस: 5s
- API-की बेस: 3s
- API-की 429: अपस्ट्रीम `Retry-After`/ headers/parseable रीसेट मजकूर रीसेट करण्यास प्राधान्य देते
- बॅकऑफ: `baseCooldownMs * 2 ** failureIndex`

**प्रति-प्रदाता पुन्हा प्रयत्न विलंब.** प्रदाता तपशील पृष्ठावर a आहे** विलंब पुन्हा प्रयत्न करा** निवडा (स्वयं, 15s पर्यंत 1h पर्यंत). हे `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` द्वारे) वाचवते. जेव्हा दर-मर्यादा त्रुटीमध्ये अपस्ट्रीम पुन्हा प्रयत्न करण्याचा इशारा नसतो, तेव्हा ते मूल्य प्रदात्यासाठी स्केल केलेले बॅकऑफ बदलते आणि `backoffLevel` 0 (`open-sse/services/rotationConfig.ts::overrideFor`) वर रीसेट करते. दर-मर्यादित त्रुटीसाठी प्राधान्य, प्रथम सर्वोच्च: अपस्ट्रीम पुन्हा प्रयत्न संकेत, नंतर प्रति-कनेक्शन `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, नंतर प्रति-प्रदाता पुन्हा प्रयत्न विलंब, नंतर env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, नंतर स्केल केलेला बॅकऑफ. ऑटो फील्ड काढून टाकते. हे केवळ दर-मर्यादेच्या कारणावर परिणाम करते, कधीही टर्मिनल स्थितींवर नाही.

**प्रति प्रदाता अंतर्गत `Retry-After` मर्यादा.** एक पर्यायी `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (पूर्णांक, 1–2592000, `PATCH /api/resilience`, डीफॉल्टनुसार रिक्त) अपस्ट्रीम `Retry-After` शीर्षलेखातून येणारी NEW अंतर्गत प्रतीक्षा बंधनकारक आहे: `checkFallbackError()` मधील connection/model कूलडाउन, प्रवाह आणि नॉन-स्ट्रीमिंग त्रुटी मार्गांद्वारे वाचलेली अंतर्गत प्रतीक्षा), the Codex -the key-the-use `internalRetryAfterMs` हे `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) म्हणून प्रभावी प्रोफाइलमध्ये निराकरण करते. नियम:

- सेटिंग सेव्ह केल्यानंतर तयार केलेली फक्त प्रतीक्षा मर्यादित केली जाते; आधीपासून संग्रहित केलेले कूलडाउन त्यांच्या मूळ वेळेत कालबाह्य होतात.
- कमाल मर्यादा सेटसह, `Retry-After` काटेकोरपणे वाचले जाते: सकारात्मक संपूर्ण सेकंद किंवा भविष्यातील HTTP तारीख. `60junk`, `-1`, `0`, `1.5` आणि कालबाह्य तारखा टाकून दिल्या जातात आणि वैध `X-RateLimit-Reset` त्यानंतरही त्याच्या मूळ कालावधीसह लागू होते (ते कधीही कॅप केलेले नसते).
- स्पष्ट नियम कूलडाउन्स, दैनिक (TPD), साप्ताहिक आणि सत्र कोटा मार्ग, बॉडी/`RetryInfo` इशारे आणि सिंथेटिक गेटवे रीस्टेटमेंट त्यांच्या स्वतःच्या मुदती ठेवतात.
- क्लायंटला परत पाठवलेला `Retry-After` या सेटिंगद्वारे, स्ट्रीमिंग आणि नॉन-स्ट्रीमिंग एररमध्ये, मूल्यासह किंवा त्याशिवाय कॅप केलेले नाही: ते अपस्ट्रीमने पाठवलेले असते, फक्त `CLIENT_RETRY_AFTER_MAX_SECONDS` च्या अधीन असते.
- कोणतेही मूल्य नसलेला प्रदाता मागील वर्तन अचूक ठेवतो. कोणतेही वैशिष्ट्य ध्वज नाही.

**मेघगर्जनाविरोधी-कळप रक्षक:** अति-विस्तारित कूलडाउन किंवा दुहेरी-वाढीव `backoffLevel` पासून समवर्ती अपयशांना प्रतिबंधित करते.

**कॉन्करन्सी-लिमिट 429 बॅकऑफ शिडीवर चढत नाहीत.** एक `429` ज्याचे शरीर समवर्ती मर्यादा नोंदवते ("बर्याच समवर्ती विनंत्या", "समांतर मर्यादा", "समांतर विनंती मर्यादा", GLM `并发数过高`) म्हणजे खाते निरोगी परंतु व्यस्त आहे. `checkFallbackError()` रिटर्न कारण `concurrency_limited`: आता पुढील कनेक्शनवर अयशस्वी व्हा, हे निश्चित `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) किंवा अपस्ट्रीम पुन्हा प्रयत्न संकेतासाठी थंड करा, `backoffLevel` अपरिवर्तित ठेवा आणि `skipProviderBreaker` सेट करा. स्पष्ट कोटा बॉडी अजूनही जिंकते, त्यामुळे कोटा पॅटर्नशी देखील जुळणारी बॉडी कोटा निर्णयच राहते. शोध: `looksLikeConcurrencyLimit()` मध्ये `src/shared/utils/classify429.ts`; निर्णय: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (ब्रेकरचा `FailureKind`) अपरिवर्तित आहे आणि तरीही या शरीरांसाठी `rate_limit` वाचतो.

**प्रवाह सामग्रीचे स्टॉल खाते थंड करत नाहीत.** जेव्हा कंटेंट-स्टॉल वॉचडॉग (`open-sse/utils/streamHandler.ts`) स्ट्रीम सोडतो ज्याने वेळेत कोणतेही मॉडेल आउटपुट पाठवले नाही, तेव्हा `markAccountUnavailable()` कनेक्शनवर त्रुटी नोंदवते परंतु कूलडाउन सेट करत नाही: स्टॉल त्या विनंतीचा असतो, बहुतेकदा अद्याप कोणतेही आउटपुट नसताना दीर्घ तर्क वळण असते. ऑपरेटर `resilienceSettings.streamStallCooldown.enabled` (डिफॉल्ट `false`) सह पुन्हा निवड करू शकतात.

**`p2c` खाते निवडीसाठी ऑप्ट-इन लेटन्सी सिग्नल.** प्रत्येक डिस्पॅच केलेला प्रयत्न टाइम-टू-फर्स्ट-बाइट आणि परिणाम प्रति कनेक्शन (आणि प्रति कनेक्शन + मॉडेल) इन-मेमरी रोलिंग विंडोमध्ये रेकॉर्ड करतो: शेवटचे 20 नमुने 15 मिनिटांत (`open-sse/services/connectionLatencyTracker.ts`, `src/sse/handlers/chatHelpers.ts` मध्ये `safeLogEvents()` वरून रेकॉर्ड केलेले). जेव्हा `resilienceSettings.p2cLatency.weight` `0` वर असते (श्रेणी 0-20, डीफॉल्ट `0` = ऑफ), `src/sse/services/auth.ts` मधील `compareP2CConnections()` जोडीच्या प्रत्येक उमेदवाराला `weight` पॉइंट्स पर्यंत जोडते. त्यातील अर्धा भाग वेगवान उमेदवाराच्या गुणोत्तराच्या रूपात लेटन्सीमधून येतो (धीमी पूर्ण अर्धा घेते त्यापेक्षा दुप्पट) आणि अर्धा रोलिंग एरर रेटमधून येतो. जेव्हा दोन्ही उमेदवारांचे किमान 3 नमुने असतील तेव्हाच ही संज्ञा लागू होते, त्यामुळे नवीन खात्यांवर दंड आकारला जात नाही आणि त्याची कमाल मर्यादा कोटा-अवरोधित आणि कोटा-थकवलेल्या दंडाच्या खाली राहते. त्या नियमाचा अर्थ असा आहे की धीमे खाते कधीही प्रयत्न न केलेल्या खात्याशी संबंध जिंकत राहते, म्हणून प्रयत्न न केलेल्याला त्याचे पहिले नमुने मिळत नाहीत. `p2cLatency.oneSidedFloorMs` (श्रेणी 0-600000, डीफॉल्ट `0` = ऑफ) एकतर्फी तुलनेची निवड करते: जेव्हा फक्त एका उमेदवाराकडे 3 नमुने असतात, तेव्हा त्याची सरासरी TTFB मजल्याच्या वर असल्यास, मजल्याच्या विरूद्ध मोजले जाते (दुप्पट मजला पूर्ण अर्धा घेतो), तसेच त्याची अर्धी त्रुटी-दर. चाचणी न केलेल्या उमेदवाराला कधीही दंड केला जात नाही. हे स्वतःचे कोणतेही सर्किट जोडत नाही: अपयशी खाती अजूनही कूलडाउन, लॉकआउट आणि ब्रेकर लेयरद्वारे हाताळली जातात. एकतर्फी मजला जोडण्यासाठी `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, किंवा `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` सह सेट करा.

**रिझनिंग फ्रेम्स सामग्री-स्टॉल बजेट रीस्टार्ट करतात.** तर्क मॉडेल त्याच्या पहिल्या दृश्यमान टोकनच्या काही मिनिटांपूर्वी विचार करू शकते: Claude `thinking_delta` फ्रेम्स ज्यांचा विचार मजकूर रिक्त असू शकतो, आणि प्रतिसाद API एकामागून एक तर्क आयटम प्रवाहित करतो. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) या फ्रेम्स ओळखतो आणि वॉचडॉग वळण रद्द करण्याऐवजी प्रत्येकावर त्याचे बजेट पुन्हा सुरू करतो. ते अद्याप मॉडेल आउटपुट नाहीत, म्हणून केवळ तर्काने समाप्त होणारे वळण अजूनही रिक्त म्हणून नोंदवले जाते आणि एक वळण जे तर्क थांबवते आणि फक्त हृदयाचे ठोके पाठवते ते अजूनही वॉचडॉगला ट्रिप करते.

रिकाम्या स्वाक्षरीसह Kiro च्या बायनरी `reasoningContentEvent` फ्रेम्स एक्झिक्युटरद्वारे रिकाम्या `reasoning_content` डेल्टा म्हणून ही तर्क क्रिया जतन करतात. स्वाक्षरी पुढे पाठवली जात नाही. मेटाडेटा, अपूर्ण फ्रेम्स आणि रिकाम्या स्वाक्षर्या सामग्री बजेट रीस्टार्ट करत नाहीत; स्वतंत्र सक्रिय प्रवाह कालबाह्य आणि क्लायंट रद्द करणे अद्याप लागू आहे (`open-sse/executors/kiro/reasoning.ts`).

**टर्मिनल अवस्था (NOT cooldowns):**

- `banned` — प्रतिबंधित-कीवर्ड / खाते-बंदी शोध ( [BAN_DETECTION](../security/BAN_DETECTION.md) पहा) द्वारे सेट केले आहे. अपस्ट्रीम प्रति-विनंती नाकारणे (`request_rejected`, उदा. Anthropic OAuth 403 "विनंती अनुमत नाही") ते कधीही सेट करत नाही: ते प्रति कनेक्शन आणि मॉडेल मोजले जातात आणि `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) वर वाढत्या कूलडाऊनसह ते मॉडेल रोटेशनमधून बाहेर काढतात किंवा कोणतेही मॉडेल — `open-sse/services/requestRejectedStreak.ts` माहित नसताना कनेक्शन थंड करा.
- `expired` (बाऊंड केलेल्या पुन्हा प्रयत्नांनंतर टर्मिनलवर संक्रमण — `EXPIRED_RETRY_MAX = 3` घातांकीय बॅकऑफ — सह त्यामुळे खाते कायमचे निष्क्रिय होण्यापूर्वी क्षणिक OAuth त्रुटी स्वतःच बरे होऊ शकतात)
- `credits_exhausted`

क्रेडेन्शियल बदलेपर्यंत किंवा ऑपरेटर त्यांना रीसेट करेपर्यंत हे टिकून राहतात. क्षणिक कूलडाउन स्थितीसह टर्मिनल स्थिती अधिलिखित करू नका.

**आळशी पुनर्प्राप्ती:** `rateLimitedUntil` गेल्यावर, कनेक्शन पुन्हा पात्र होते. यशस्वी वापरावर, `clearAccountError()` सर्व त्रुटी फील्ड साफ करते.

### प्रति-कनेक्शन कूलिंग ऑप्ट-आउट (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` प्रत्येक क्षणिक बिघाडानंतर कनेक्शन रूट करण्यायोग्य ठेवते. त्रुटी अद्याप रेकॉर्ड केली आहे (`lastError`, `errorCode`), परंतु:

- पर्सिस्टेड कूलिंग कधीही चिकटत नाही: `src/lib/db/providers.ts` मधील `buildMergedConnectionUpdate()` भविष्यातील `rateLimitedUntil`, एक क्षणिक `testStatus` (`unavailable` / `rate_limited`) आणि `backoffLevel` द्वारे `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) ड्रॉप करते , जे कोणत्याही लेखकाने त्यांची निर्मिती केली आहे; `setConnectionRateLimitUntil()` एक नो-ऑप आहे;
- ध्वज सक्षम केल्याने आधीच काय टिकून होते ते साफ होते आणि `clearCoolingForOptedOutConnections()` स्टार्टअपवर अशा पंक्ती स्वीप करते;
- मॉडेल लॉकआउट्स (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex चाइल्ड (codex/spark) कूलडाउन्स, कनेक्शन-स्कोप केलेले सर्किट ब्रेकर, कॉम्बो प्रति-कनेक्शन कूलडाउन ट्रॅकर, खाते सेमाफोर ब्लॉक आणि दर-मर्यादा व्यवस्थापकाचे अपस्ट्रीम विराम देतात `src/lib/db/providers/rateLimit.ts` `isConnectionCoolingDisabled()` ().

टर्मिनल राज्ये (`banned`, `expired`, `credits_exhausted`, `deactivated`) अजूनही कनेक्शन काढून घेतात आणि त्याचप्रमाणे Claude "अतिरिक्त वापर अवरोधित करते" खर्च गार्ड (`lastErrorSource: "extra_usage"`) करते, जे थंड होण्याऐवजी ऑपरेटर धोरण आहे. प्रदाता-विस्तृत यंत्रणा (प्रदाता सर्किट ब्रेकर, प्रदाता कूलडाउन विंडो) अप्रभावित आहेत.

### Claude OAuth वापर भिंत: निम्न-प्राधान्य लेन + सत्र-मर्यादा रीसेट

**व्याप्ती:** एक Claude सबस्क्रिप्शन (OAuth) कनेक्शन. दोन्ही वैशिष्ट्ये आहेत** प्रति कनेक्शन निवड** ( `providerSpecificData` मध्ये कनेक्शन → Claude विभाग → `lowPriorityMode` / `autoLimitReset` संपादित करा, दोन्ही डीफॉल्ट बंद) आणि मिरर Claude कोडचे `/low-priority` आणि `/limit-reset` कमांड्स (वायर कॉन्ट्रॅक्ट Claude कोड 2.1.263 वरून कॅप्चर केलेले).

**अंमलबजावणी:**

- राज्य मशीन + प्रतिसाद वर्गीकरण: `open-sse/services/claudeLowPriority.ts`
- status/claim क्लायंट रीसेट करा: `open-sse/services/claudeLimitReset.ts`
- एक्झिक्यूटर हुक (हेडर इंजेक्शन + समान-खाते पुन्हा प्रयत्न): `open-sse/executors/base.ts::execute()`
- निवड चिकाटी: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ट्रिगर:** 5-तास वापर वॉल — a `429` ज्याच्या शीर्षलेखांमध्ये `anthropic-ratelimit-unified-status: rejected` असते आणि खाते पात्र असताना, `anthropic-ratelimit-unified-slow-offer: treatment`. त्या पहिल्या भिंतीपूर्वी काहीही पाठवले जात नाही 429; युनिफाइड हेडरशिवाय बर्स्ट 429 सामान्य कूलडाउन मार्गावरून जातो.

**निम्न-प्राधान्य लेन** (`lowPriorityMode`):

- वॉल 429 वर एक्झिक्युटर ऑफर स्वीकारतो आणि लगेच पुन्हा प्रयत्न करतो** समान** `anthropic-usage-limit: slow` सह खाते; घोषित `anthropic-ratelimit-unified-reset` (+ 60s कृपा) होईपर्यंत लेन सक्रिय राहते आणि त्या विंडोमधील प्रत्येक विनंती शीर्षलेख घेऊन जाते. इंटरसेप्टेड 429 कधीही `handleChatCore` वर पोहोचत नाही, म्हणून कनेक्शन आहे** नाही** कूलडाउनमध्ये ठेवा आणि फिरवले जात नाही.
- नंतरच्या प्रतिसादांवर `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` लेन ठेवा; `slot_busy` (429) किंवा `529` सर्व्हरच्या `anthropic-ratelimit-unified-slow-retry-after` प्रतीक्षा करा (डीफॉल्ट 20s, क्लॅम्प 5–600s, ± 30% जिटर) आणि पुन्हा प्रयत्न करा, `anthropic-ratelimit-unified-slow-max-wait` द्वारे बांधलेले (डिफॉल्ट 20 मि, क्लॅम्प 1 मिनिट–6 h) — नंतर कूल ऑफ 10 मिनिटे पूर्ण झाले. पुन्हा स्वीकृती. विनंतीच्या स्वतःच्या अपस्ट्रीम-स्टार्ट टाइमआउट (`resolveFetchStartTimeout`, 10 मिनिटे बाय डीफॉल्ट) वजा 5 s मार्जिन: त्या कॅपशिवाय 20-मिनिटांची डीफॉल्ट कमाल-प्रतीक्षा विनंतीपेक्षा जास्त काळ राहते आणि झोपेची मध्य-प्रतीक्षा रद्द केली जाईल, त्याऐवजी `TimeoutError` एन्डफुल `max_wait` + ऐवजी थांबेल.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, एक 5h-विंडो रोलओव्हर, किंवा `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (जे कोणत्याही स्थितीवर `extra_usage` म्हणून समाप्त करते, कारण पेड ओव्हरेज आता भिंत व्यापते) लेन समाप्त करा; प्रतिसाद नंतर सामान्य कूलडाउन मार्गाकडे वाहतो. घोषित बजेट रीसेट होईपर्यंत `budget_exhausted` लक्षात ठेवले जाते (≤ 8 दिवस).
- वॉल चेक एक्झिक्युटरच्या स्वतःच्या 400-चालित इंट्रा-प्रयत्नांच्या प्रयत्नांनंतर चालते (संदर्भ संपादन, thinking/effort क्लॅम्प्स, पॅराम ऑटो-लर्न), त्यामुळे एक वॉल 429 जी केवळ त्या प्रयत्नांपैकी एकावर दिसते ती अजूनही कूलडाउन मार्गावर पोहोचण्याऐवजी रोखली जाते.
- स्थिती प्रति कनेक्शन मेमरीमध्ये आहे (पुन्हा स्वीकारण्यासाठी रीस्टार्टसाठी एक अतिरिक्त भिंतीची किंमत 429 आहे).

**सत्र-मर्यादा रीसेट** (`autoLimitReset`, दोन्ही चालू असताना लेनच्या आधी प्रयत्न केला):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ब्लॉक; जेव्हा `arm: "reset"` आणि `available: true`, `{ "program": "juniper_tide" }` सह `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` वरून UUID, बूटस्ट्रॅप फॉलबॅक).
- `result: reset|not_limited` → विनंती पूर्ण गतीने पुन्हा प्रयत्न केली जाते (मंद शीर्षलेख नाही). `already_used` / `not_offered` memoise `next_available_at` (डिफॉल्ट एक आठवडा); कोणतीही अपयश 15 मिनिटांनी परत येते. रीसेट आठवड्यातून एकदा आहे आणि तरीही साप्ताहिक मर्यादेत मोजले जाते.

प्रतिगमन रक्षक: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### स्वयं-लागू बँक केलेले रीसेट

**व्याप्ती:** Codex आणि Claude सबस्क्रिप्शन (OAuth) कनेक्शन.** निवड करा** : `bankedResetAutoApply` सेटिंग बंद आहे आणि डीफॉल्टनुसार `dry-run` मोडमध्ये आहे (सेटिंग्ज → AI → स्वयं-लागू बँक केलेले रीसेट).

**उद्देश:** प्रदाता मर्यादा पृष्ठावरील "रिडीम" दाबण्यासाठी ऑपरेटरची वाट पाहण्याऐवजी जेव्हा खाते वापराच्या भिंतीवर आदळते तेव्हा बँक केलेले रीसेट स्वतःच खर्च करा.

| क्रेडिट प्रकार (`creditTypes`) | कशाची पूर्तता केली जाते                    | कुठे चालते                                  |
| --------------------------- | -------------------------------------- | ---------------------------------------- |
| `codexCredits`              | Codex क्रेडिट रीसेट करा                   | बॅकग्राउंड जॉब, प्रत्येक ६० से                  |
| `claudeCredits`             | Claude बँक अनुदान (`GRANT` क्रेडिट)        | बॅकग्राउंड जॉब, प्रत्येक ६० से                  |
| `claudeSessionReset`        | Claude साप्ताहिक सत्र-मर्यादा रीसेट (वरील) | प्रति-खाते टॉगल सारख्याच धोरणाद्वारे विनंती पथ |

**अंमलबजावणी:**

- शुद्ध निर्णय (दोन्ही मार्गांसाठी एक नियम सेट): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- पार्श्वभूमी नोकरी: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` मध्ये सुरू झाले)
- Claude विनंती-मार्ग गेट: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` मध्ये `setClaudeLimitResetPolicy()` द्वारे नोंदणीकृत
- इतिहास, कॅप्स आणि वेबहुक: `src/lib/usage/bankedResetAudit.ts`
- इतिहास API: `GET /api/settings/banked-reset-auto/history?limit=50` (व्यवस्थापन प्रमाणीकरण)

**निर्णयाचा आदेश** (पहिला अयशस्वी नियम रेकॉर्ड केलेले कारण आहे):

1. वैशिष्ट्य बंद, क्रेडिट प्रकार बंद, किंवा खाते व्याप्तीबाहेर (`accountScope` `all` / `selected` अधिक प्रति खाते `connections` नकाशा).
2. पर्यायी UTC शेड्यूलच्या बाहेर (`startHourUtc` > `endHourUtc` मध्यरात्री पार करते).
3. शेवटच्या 24 तासांमधले कॅप्स: `maxPerAccountPerDay` (1), `maxPerDay` (3), आणि `minSpacingMinutes` (30) कोणत्याही दोन रिडेम्शन दरम्यान.
4. ट्रिगर: भिंत असलेली `session` किंवा `weekly` विंडो ( `getQuotaWindowStatus().reachedThreshold` वरून वाचा, `isAccountQuotaExhausted()` नाही, जे फक्त प्रत्येक विंडो खर्च केलेल्या खात्याचा अहवाल देते), किंवा किमान `expiringCreditMinUsedPercent` (50) वापरलेल्या खात्यावर `expiringCreditHours` (24) मध्ये कालबाह्य होणारी क्रेडिट.
5. नॅचरल-रीसेट गार्ड: `sessionResetGuardMinutes` (90) मध्ये भिंतीची 5-तास विंडो रीसेट होते तेव्हा वगळा किंवा `weeklyResetGuardHours` (12) मध्ये भिंती असलेली साप्ताहिक विंडो.
6. साप्ताहिक मजला: जेव्हा साप्ताहिक शिल्लक `weeklyFloorPercent` (10) च्या खाली असेल तेव्हा 5-तासांचा रीसेट वगळा.
7. `last-resort` मोड: त्याच प्रदात्याच्या दुसऱ्या इन-स्कोप खात्यात दोन्ही विंडोमध्ये किमान `poolHeadroomPercent` (10) शिल्लक असताना वगळा. एक्सपायरींग-क्रेडिट ट्रिगर याला बायपास करतात.
8. `dry-run` पंक्ती रेकॉर्ड करते आणि काहीही रिडीम करत नाही; `last-resort` आणि `eager` रिडीम करा.

गहाळ कोटा डेटा कधीही विमोचन अनलॉक करत नाही: अज्ञात रीसेट वेळ किंवा साप्ताहिक वापर वगळला जातो.

**Claude सत्र रीसेट:** वैशिष्ट्य बंद किंवा `claudeSessionReset` बंद सह, प्रति खाते `autoLimitReset` टॉगल पूर्वीप्रमाणेच ठरवते. दोन्ही चालू असताना, वैशिष्ट्य प्रति-खाते टॉगलची जागा घेते: इन-स्कोप खाते केवळ पॉलिसी परवानगी देते तेव्हाच दावा करू शकते आणि `dry-run` मोडमध्ये कोणताही दावा केला जात नाही.

**सुरक्षितता:** नोकरी प्रति टिक जास्तीत जास्त एक क्रेडिट रिडीम करते, क्रेडिट सूचीबद्ध करण्यापूर्वी निर्णय घेते (वगळलेले खाते कधीही सूचीबद्ध केले जात नाही), इडेम्पोटेंसी की `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` वापरते आणि अयशस्वी सूची किंवा रिडीम झाल्यानंतर 1 तासासाठी खाते बंद करते. प्रत्येक पूर्तता, अयशस्वी आणि ड्राय-रन निर्णय `audit_log` (`action: "bankedReset.redeem"`, कोणतेही टोकन किंवा क्रेडिट आयडी नाहीत); टोप्या त्या पंक्तींमधून मोजल्या जातात, त्यामुळे ते पुन्हा सुरू झाल्यावर टिकून राहतात. यशस्वी रिडीम्प्शन देखील `provider.reset_redeemed` वेबहुक सक्रिय करतात.

प्रतिगमन रक्षक: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### सत्र आत्मीयता (#7274)

**व्याप्ती:** एक क्लायंट सत्र (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` शीर्षलेख) एका कनेक्शनवर पिन केले, यासाठी** कोणतेही** प्रदाता

**उद्देश:** विनंत्यांदरम्यान एकाच खात्यावर मल्टी-टर्न एजंट (Claude कोड, सहाय्यक, कस्टम एजंट्स) ठेवा, क्रॉस-खाते संदर्भ हानी कमी करा आणि प्रति-खाते सत्र स्थिती असलेल्या प्रदात्यांवर कोल्ड-स्टार्ट 429 पुन्हा करा.

**अंमलबजावणी:**

- TTL ठराव: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- पिन selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- नवीन पिन: `fill-first`, `priority` आणि `cost-optimized` प्राधान्य क्रमाने प्रथम पात्र खात्यावर नवीन सत्र पिन करतात (त्यांच्या समवर्ती कॅपवर खाती वगळणे), त्यामुळे कमी प्राधान्यक्रम केवळ फेलओव्हर राहतात. इतर खाते धोरणे ते कमीतकमी अलीकडे वापरलेल्या खात्यावर (`startsNewSessionsOnLru()`) पिन करतात.
- हेडर एक्सट्रॅक्शन (जेनेरिक, कोणताही प्रदाता): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- पर्सिस्टेड पिन टेबल: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- सेटिंग: `sessionAffinityTtlMs` (ms मध्ये जागतिक TTL, `0` अक्षम करते) — `src/lib/db/settings.ts`. माइग्रेशन `124_generic_session_affinity_ttl.sql` द्वारे Codex-only `codexSessionAffinityTtlMs` वरून पुनर्नामित केले, जे नवीन डीफॉल्ट म्हणून पूर्वी कॉन्फिगर केलेल्या Codex TTL वर नेले जाते.

#7274 पूर्वी, `codex` वगळता प्रत्येक प्रदात्यासाठी `resolveSessionAffinityTtlMs()` `0` ला हार्ड-बेल्ड केले होते, त्यामुळे TTL सेटिंग (आणि सत्र शीर्षलेख) वर कुठेही परिणाम झाला नाही जरी पिनिंग यंत्रणा आणि शीर्षलेख काढणे आधीच प्रदाता-अज्ञेयवादी होते. निराकरण ते लवकर-रिटर्न काढले; TTL आता `0` वर जागतिक स्तरावर सेट केल्यानंतर प्रत्येक प्रदात्याला समान रीतीने लागू होते.

तीन सत्र-ॲफिनिटी शीर्षलेख कधीही अग्रेषित केले जात नाहीत अपस्ट्रीम — एक्झिक्युटर्स क्लायंट हेडर पास करण्याऐवजी स्क्रॅचमधून त्यांचे स्वतःचे अपस्ट्रीम शीर्षलेख तयार करतात, त्यामुळे हे केवळ अंतर्गत सहसंबंध आयडी राहते.

### रद्द केलेल्या क्रेडेंशियल नंतर फेलओव्हर (`revokedCredentialFailover`)

**व्याप्ती:** एक क्लायंट विनंती (कॉम्बो विनंतीचे प्रत्येक लक्ष्य ते सामायिक करते). निवड करणे; अनुपस्थित किंवा `any-account` डीफॉल्ट फेलओव्हर ठेवते.

**उद्देश:** जेव्हा खाते रद्दीकरण-वर्ग 401 (`token_invalidated`, `token_revoked`, नाकारलेले रीफ्रेश टोकन, निष्क्रिय खाते) सह उत्तर देते, तेव्हा डीफॉल्ट राउटर पुढील खात्यावर विनंती पुन्हा प्ले करतो. एक अपस्ट्रीम वर्कस्पेस शेअर करणाऱ्या OAuth सीट्ससाठी (उदाहरणार्थ अनेक ChatGPT Business/Team सीट्स), जे त्याच वर्कस्पेसच्या सिबलिंग सीटवर रद्द केलेल्या सीटवर सुरू झालेले संभाषण पुन्हा प्ले करते. जे ऑपरेटर 401 वर आणणे पसंत करतात ते फेलओव्हर मर्यादित किंवा बंद करू शकतात.

- सेटिंग: `revokedCredentialFailover: { mode, providers }` — `mode` हे `any-account` (डिफॉल्ट), `other-workspace` (समान `providerSpecificData.workspaceId` असलेली खाती वगळा, Codex `chatgpt-account-id` म्हणून पाठवते मूल्य ) किंवा `none` (प्रदात्याचे दुसरे कोणतेही खाते नाही; क्लायंटला 401 मिळते). `providers` प्रति प्रदाता आयडी `mode` ओव्हरराइड करते. स्कीमा: `src/shared/validation/settingsSchemas.ts`; ठराव: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- अंमलबजावणी: `src/sse/handlers/chat/revokedCredentialFailover.ts` (क्लासिफायर आणि रिक्वेस्ट-स्कोप्ड गार्ड), `src/sse/handlers/chat.ts` मध्ये `handleSingleModelChat` मध्ये वायर्ड. गार्ड ब्लॉक्सच्या कॉम्बो टार्गेटला स्थानिकरित्या `revoked_credential_failover_blocked`, विनंती-स्कोप कोडसह उत्तर दिले जाते, त्यामुळे ते कधीही डायल केलेले खाते थंड केले जात नाही.
- फक्त विनंतीतील फेलओव्हर बदलते. रद्द केलेले खाते `markAccountUnavailable` आणि रीफ्रेश मार्गाने पूर्वीप्रमाणेच चिन्हांकित केले जाते आणि नंतरची विनंती सामान्यपणे राउट केली जाते. वर्कस्पेस आयडी नसलेली खाती कधीही शेअरिंग म्हणून गणली जात नाहीत; जेव्हा ते खूप परवानगी असेल तेव्हा `none` वापरा.

प्रतिगमन रक्षक: `tests/unit/revoked-credential-failover.test.ts`.

### अनन्य व्यवस्थापित सत्र कनेक्शन लीज

**व्याप्ती:** एक सक्रिय व्यवस्थापित HTTP client/session कडे एक पात्र OmniRoute कनेक्शन आहे.

**उद्देश:** ज्या क्लायंटला विनंत्यांवर कठोर राउटिंग कुंपण आवश्यक आहे त्यांच्यासाठी टिकाऊ अनन्य कनेक्शन मालकी प्रदान करा. हे सेशन ॲफिनिटीपेक्षा वेगळे आहे, जे एक मऊ सातत्य प्राधान्य आहे: एक अनन्य लीज SQLite मध्ये जीवनचक्र स्थिती कायम ठेवते, जागतिक सक्रिय-मालक आणि सक्रिय-कनेक्शन विशिष्टता लागू करते आणि प्रदाता पाठवण्यापूर्वी एक जुनी पिढी नाकारते.

वैशिष्ट्य प्रति API की निवडणे आहे. व्यवस्थापित की मध्ये `lease:exclusive` स्कोप आणि स्पष्ट नॉन-रिक्त `allowedConnections` सूची असणे आवश्यक आहे. कोणताही HTTP क्लायंट लाइफसायकल एंडपॉइंट वापरू शकतो; क्लायंटचे नाव, वापरकर्ता-एजंट, प्रदाता, OAuth पद्धत किंवा मॉडेल आवश्यक नाही. लीजच्या मालकीचे कनेक्शन असते, मॉडेल नाही, त्यामुळे कनेक्शन सामान्यतः पात्र असताना मॉडेल बदल बंधनकारक ठेवते. सामान्य मॉडेल, कोटा, हेल्थ, कूलडाउन आणि अनुमती असलेले नियम अधिकृत राहतील आणि त्याच पिढीला दुसऱ्या विनामूल्य पात्र कनेक्शनवर संक्रमित करू शकतात.

जीवनचक्र `POST /api/v1/session-leases` आहे JSON क्रिया `acquire`, `renew`, आणि `release`. व्यवस्थापित अनुमान विनंत्या अपारदर्शक `X-OmniRoute-Lease-Owner` मूल्य आणि अचूक `X-OmniRoute-Lease-Generation` सादर करतात. मालक `vlo_` वापरतो त्यानंतर 43 base64url वर्ण; फक्त त्याची SHA-256 हॅश साठवली जाते. प्रत्येक अंतिम डिस्पॅच कुंपण प्रमाणीकृत API की ID आणि सक्रिय कनेक्शन ID देखील बांधते. लीज कंट्रोल हेडर लॉगमधून काढून टाकले जातात, रिक्वेस्ट स्नॅपशॉट्स आणि अपस्ट्रीम एक्झिक्यूटर हेडर.

सामान्य राउटिंगमध्ये पात्र व्यवस्थापित उमेदवार असल्यास परंतु प्रत्येक मुक्त उमेदवार परदेशी सक्रिय लीजने व्यापलेला असल्यास, OmniRoute HTTP `429`, लीज-क्षमता-अनुपलब्ध कोड, प्रतीक्षेसाठी-क्षमतेची स्थिती आणि लवकरात लवकर संबंधित कालबाह्यतेपासून व्युत्पन्न केलेली `Retry-After` परत करते. सामान्य रिक्त पात्रता ही लीज विवाद नाही आणि तिचे विद्यमान रूटिंग त्रुटी शब्दार्थ ठेवते.

संबंधित यंत्रणा स्वतंत्र राहतात:

- OAuth सत्र वहिवाट ही OAuth खात्यांसाठी प्रक्रिया-स्थानिक सॉफ्ट वितरण आहे.
- खाते सेमाफोर्स विनंती-समस्या परवानगी देतात आणि विनंती पूर्ण झाल्यावर समाप्त होतात.
- अनन्य व्यवस्थापित सत्र लीज हे पिढीच्या कुंपणासह टिकाऊ जीवनचक्र मालकी आहेत.

---

## 3. मॉडेल लॉकआउट

**व्याप्ती:** provider + connection + model त्रिकूट.

**स्थितीनुसार मुख्य व्याप्ती:** कोणत्या key वर लॉकआउट लिहायचा हे अपयशी status ठरवतो
(`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — quota किंवा entitlement signal — **quota family** लॉक करा:
  codex साठी संपूर्ण `codex` / `spark` scope (connection मधील प्रत्येक
  `gpt-5*` model), इतर providers साठी `getQuotaScopedModelForProvider()`.
- `404` bare model लॉक करतो (`getModelLockKey()` `not_found` अरुंद करते).
- इतर कोणतेही status — `5xx` transport/server failures आणि quality validation मधून
  OmniRoute ने स्वतः तयार केलेला `502` — फक्त अचूक
  provider/connection/model tuple लॉक करतात. एका model वरील खराब stream हा account च्या
  quota बद्दल पुरावा नाही; या नियमापूर्वी `codex/gpt-5.6-luna` वरील एक रिकामा response
  त्या connection मधील प्रत्येक `gpt-5*` model ला routing मधून 2–30 मिनिटांसाठी
  (escalating) काढत असे, तर त्याचे quota अपरिवर्तित राहत असे.
- Caller चा स्पष्ट `scope` option नेहमी प्राधान्य घेतो (Antigravity `"exact"` पास करते).

**उद्देश:** केवळ एक model unavailable किंवा quota-limited असताना संपूर्ण connection
अक्षम करणे टाळणे.

**उदाहरणे:**

- 429 परत करणारे प्रति-model quota providers
- एका नसलेल्या model साठी 404 परत करणारे local providers
- Provider-specific mode/model permission failures (उदा., Grok modes)

**अंमलबजावणी:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### मॉडेल कूलडाउन्स डॅशबोर्ड (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

यामध्ये सक्रिय lockouts ची यादी असते: provider, connection, model, reason, expiresAt.
Operators कार्डमधून एखादे model मॅन्युअली पुन्हा सक्षम करू शकतात.

**REST API:**

- `GET /api/resilience/model-cooldowns` — सक्रिय lockouts ची यादी
- `DELETE /api/resilience/model-cooldowns` — मॅन्युअल पुन्हा-सक्षमीकरण. Body: `{provider, connection, model}`. Auth: management.

### कूलडाउन मॅनेजर

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

तात्पुरत्या कारणामुळे routing मधून बाहेर असलेल्या प्रत्येक connection साठी एकच पृष्ठ,
प्रत्येक provider चे पृष्ठ स्वतंत्रपणे उघडण्याऐवजी. यामध्ये connection cooldowns,
model lockouts आणि terminal states ची यादी असते; ते connection नुसार, निवडीनुसार किंवा
एखाद्या provider मधील सर्व connections साठी साफ करता येतात. तसेच सर्वाधिक समायोजित
केले जाणारे cooldown नियम संपादित करता येतात: `streamStallCooldown.enabled` आणि OAuth /
API-key `connectionCooldown` base cooldown तसेच maximum backoff steps (`PATCH /api/resilience`
द्वारे जतन केले जातात). Terminal states (`banned`, `expired`, `credits_exhausted`) यादीत
दाखवले जातात, परंतु येथे कधीही साफ केले जात नाहीत.

त्याच पृष्ठावरील **Error cooldown rules** कार्ड operator error rules
(`settings.providerErrorRules`) आणि प्रत्येक provider साठीचे catch-all defaults
(`settings.providerErrorDefaults`) `PATCH /api/settings` द्वारे संपादित करते — ते कसे
जुळतात यासाठी §7 अंतर्गत "Operator-declared rules" पहा. Durations Default (कोणताही
explicit cooldown नाही), 30 min, 1 h, 5 h, 24 h किंवा 1 ते 43,200 मिनिटांचा
custom कालावधी (30 दिवस) असू शकतो.

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — status, उर्वरित cooldown, backoff level,
  शेवटचा error type आणि model lockouts असलेली connections (credentials नाहीत)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` किंवा
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` परत करते

### लॉकआउट settings UI + success-decay recovery (v3.8.23)

Model lockout नेहमी-सक्रिय hardcoded behavior मधून स्वतःच्या settings card आणि
self-healing recovery path असलेल्या पूर्णपणे configurable, opt-in feature मध्ये बदलले.

**Settings card:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
हे वरील read-only `ModelCooldownsCard` पेक्षा **वेगळे** आहे (जे फक्त सक्रिय lockouts
_यादीत नोंदवते_) — नवीन card _parameters configure करते_. Defaults
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`) मध्ये असतात:

| Setting                 | Default                          | Meaning                                                        |
| ----------------------- | -------------------------------- | -------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — model lockout **डीफॉल्टनुसार बंद** आहे.            |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Model-scoped failure म्हणून गणले जाणारे upstream statuses.         |
| `baseCooldownMs`        | `120_000` (120 s)                | पहिल्या failure साठीचा प्रारंभिक lockout duration.                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | वाढवलेल्या cooldown ची कमाल मर्यादा.                              |
| `maxBackoffSteps`       | `10`                             | Exponential-backoff escalation steps ची कमाल संख्या.             |
| `useExponentialBackoff` | `true`                           | वारंवार होणाऱ्या failures मुळे cooldown exponentially वाढवायचा का. |

Settings सामान्य settings store द्वारे persist होतात आणि resilience settings schema
द्वारे validate होतात; card `baseCooldownMs`/`maxCooldownMs` ला
(`maxCooldownMs ≥ baseCooldownMs` सह) तसेच `maxBackoffSteps` ला मर्यादित करते.

**Success-decay recovery:** recovery ही केवळ timer expiry वर आधारित नाही. निरोगी
response model ची failure count कमी करत नेतो, त्यामुळे मधल्या कालावधीत recover झालेले
model escalation थांबवते (आणि साफ होते) — timer संपण्यापूर्वीच. यशस्वी combo target वर
`open-sse/services/combo.ts` `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`) कॉल करते, जे साठवलेली
`failureCount` (`Math.floor(failureCount / 2)`) **अर्धी** करते; ती `0` वर पोहोचल्यावर
lockout entry पूर्णपणे delete केली जाते. याउलट `recordModelLockoutFailure()` escalation
window मधील failures वर count वाढवते (आणि cooldown escalate करते). हे success-decay
साध्या timer expiry व्यतिरिक्त आहे — कोणत्याही मार्गाने model पुन्हा सक्षम होऊ शकते.

### क्रॉस-की मॉडेल कूलडाउन (ऑप्ट-इन, डीफॉल्टनुसार बंद)

**व्याप्ती:** प्रदाता + मॉडेल, त्या प्रदात्याच्या प्रत्येक connection/key वर.

**उद्देश:** एका क्षणिक अपस्ट्रीम आउटेजला की पूलच्या आकाराने गुणाकार करण्यापासून थांबवा. जेव्हा प्रदात्याच्या अनेक भिन्न की एकाच मॉडेलला क्षणिक सर्व्हर त्रुटीसह उत्तर देतात, तेव्हा उर्वरित की मधून फिरणे फक्त त्याच अपयशावर प्रत्येक प्रयत्न बर्न करते. एकदा गार्ड ट्रिप झाल्यावर ते ALL कीजवर मॉडेलला थोड्या काळासाठी थंड करते त्यामुळे भावंडाच्या मॉडेल किंवा लक्ष्याकडे त्वरित मार्गक्रमण केले जाते; त्याच प्रदात्यावरील इतर मॉडेल्स पात्र राहतील.

**अंमलबजावणी:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` मध्ये `markAccountUnavailable()` वरून रेकॉर्ड केलेले, `open-sse/services/accountFallback.ts` मध्ये `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` द्वारे सल्लामसलत केली जाते आणि `clearModelLock()`, `decayModelFailureCount()` (निरोगी प्रतिसाद) आणि `clearAllModelLockouts()` द्वारे साफ केले जाते. `scanTransientModelLock()` आणि कॉम्बो कूलडाउन हेल्पर शॉर्ट कॉम्बो रीप्रयत्न प्रतीक्षासाठी `cross_key_model_cooldown` कारण चंचल म्हणून वर्गीकृत करते.

**अपरिवर्तनीय:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (डिफॉल्ट `false`) नसल्यास बंद.
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (डिफॉल्ट `2`) नंतरच सहली** वेगळे** `connectionId` s `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (डिफॉल्ट `120000`) मध्ये पात्रता स्थितीसह समान `(provider, model)` अयशस्वी होते.
- एक की वारंवार अयशस्वी झाल्यामुळे ती कधीच चुकत नाही; कूलडाउन ट्रिप झाल्यावर अपयश विंडो रीसेट होते.
- `429` गणना केली जात नाही, जरी सूचीबद्ध केले तरीही; फक्त क्षणिक 5xx कोड स्वीकारले जातात (डिफॉल्ट `502,503,504`).
- कूलडाउन कालावधी `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` आहे (डिफॉल्ट `45000`); एक्सपायरी आळशी आहे आणि शिळे failures/entries वाचन आणि लिहिण्यावर छाटले जातात, एका बाउंडेड नकाशासह त्यामुळे स्टेट मेमरी लीक होऊ शकत नाही.
- पर्यायी प्रदाता फिल्टर: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (स्वल्पविरामाने विभक्त केलेले कॅनॉनिकल आयडी, = सर्व प्रदाते अनसेट करा).

प्रतिगमन रक्षक: `tests/unit/cross-key-model-cooldown.test.ts`.

**स्थिती:** लॉकआउट्स **मेमरीमध्ये** ठेवले जातात (`Map`s प्रति-प्रक्रिया, `ModelLockoutEntry` द्वारे, `provider:connectionId:model` की केलेले; अचूक-स्कोप लॉक `provider:connectionId:exact:model` द्वारे), डेटाबेसमध्ये नाही — त्यामुळे रीस्टार्ट केल्यावर ते नष्ट होतात. _सेटिंग्ज_ कायमस्वरूपी जतन केल्या जातात; सक्रिय लॉकआउट _स्थिती_ तात्पुरती असते.

---

## 4. कोटा-शेअर करन्सी कंट्रोल (v3.8.36)

सदस्यता खाती (GLM, MiniMax, इ.) सहसा फक्त ~ 1–3 समवर्ती विनंत्या स्वीकारतात; ओलांडल्यास 429 आणि कूलडाउन ट्रिगर होतात. या अंतर्गत तीव्र आहे** कोटा-शेअर** (`qtSd/…`) कॉम्बोज, जेथे अनेक API की एक अपस्ट्रीम खाते सामायिक करतात. तीन स्तर पूर येण्यापासून सामायिक खाते ठेवतात.

### प्रति-कनेक्शन कॉन्करन्सी कॅप (`max_concurrent`)

प्रत्येक प्रदाता कनेक्शन `max_concurrent` मर्यादा घोषित करू शकते (`provider_connections.max_concurrent`, कनेक्शन मोडल / API / DB मध्ये सेट केलेले). कोणत्याही मर्यादेसाठी ते रिक्त सोडा. हे एकल नॉब आहे जे — खाली अनुक्रमिकरण स्तर चालवते ते खात्याच्या वास्तविक समरूपतेवर सेट करते (उदा. GLM ~ 1, MiniMax ~ 2).

### प्रति-मॉडेल कॉन्करन्सी कॅप्स (`modelConcurrency`)

कनेक्शन अतिरिक्तपणे त्याच्या `rateLimitOverrides` नकाशामध्ये अचूक प्रति-मॉडेल समवर्ती मर्यादा घोषित करू शकते:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

ते कनेक्शन मॉडेलमध्ये सेट करा (** दर मर्यादा → प्रति-मॉडेल समवर्ती कॅप्स ओव्हरराइड करते** , प्रति ओळ एक `model=cap` ) किंवा समान JSON आकारासह `PATCH /api/providers/[id]` द्वारे. मुख्य शब्दार्थ:

- **कनेक्शन-विस्तृत वि मॉडेल-विशिष्ट:** `maxConcurrent` ही सामायिक कनेक्शन-विस्तृत कमाल मर्यादा राहते. जेव्हा दोन्ही लागू होतात तेव्हा दोन्ही गेट्स एकाच संमिश्र गेटमध्ये आण्विकरित्या प्राप्त केले जातात (`global → provider → account → model`); प्रभावी वर्तन ही कठोर लागू मर्यादा आहे.
- **अचूक मॉडेल-की जुळणी:** मुख्य म्हणजे — रूटिंग रिझोल्यूशन नंतर एक्झिक्यूटरला दिलेली मॉडेल स्ट्रिंग आहे सामान्यतः बेअर अपस्ट्रीम मॉडेल आयडी (`glm-5`), क्लायंट-साइड `provider/model` उर्फ नाही (`zai/glm-5` `glm-5` शी जुळत नाही). मूल्ये ही धन-पूर्णांक समवर्ती-विनंती मर्यादा आहेत.
- **स्थानिक रांग, शोध नाही:** विद्यमान queue/timeout शब्दार्थांसह (टाइप केलेल्या `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` प्रवेश त्रुटी) स्थानिक पातळीवर जादा विनंत्या रांगेत आहेत. OmniRoute अपस्ट्रीम पॉलिसी शोधत नाही किंवा अनुमान लावत नाही — ते ऑपरेटरने कॉन्फिगर केलेली अचूक मर्यादा लागू करते. संतृप्त मॉडेल गेट कधीही प्रदाता अक्षम करत नाही आणि कायम मॉडेल लॉकआउट तयार करत नाही; अपस्ट्रीम 429/cooldown/fallback वर्तन त्रुटी बॅकस्टॉप राहते.
- **प्रति-कनेक्शन, प्रति-प्रक्रिया व्याप्ती:** कॅप्स प्रत्येक डेटाबेस कनेक्शन असतात आणि मेमरीमध्ये ठेवल्या जातात, त्यामुळे समान अपस्ट्रीम API की पुन्हा वापरणारे दोन कनेक्शन एकमेकांशी समन्वय साधत नाहीत.
- **कॉन्फिगर न केलेले म्हणजे अपरिवर्तित:** नकाशा वगळणे (किंवा डॅशबोर्ड फील्ड रिक्त सोडणे) मॉडेल गेट जोडत नाही. कोणत्याही सार्वत्रिक प्रदात्याची मर्यादा न सांगता कॉन्फिगरेशनचे उदाहरण:

```text
glm-5=1
glm-4.7=3
```

### कोटा-शेअर विनंती अनुक्रमांक

जेव्हा कोटा-शेअर डिस्पॅच सकारात्मक `max_concurrent` घोषित करणारे कनेक्शन लक्ष्य करते, तेव्हा त्यास समवर्ती विनंत्या** खाते** प्रति-कनेक्शन सेमाफोर (की `qsconn:<connectionId>`) द्वारे अनुक्रमित केले जातात: अतिरिक्त विनंत्या** रांगेत थांबा** खाते भरण्याऐवजी. आहे** फेल-ओपन** — एक संतृप्त रांग किंवा टाइमआउट कधीही पाठवण्यायोग्य विनंती नाकारण्याऐवजी स्लॉटशिवाय पुढे जाते. टॉगल इन करा** सेटिंग्ज → लवचिकता → कोटा-शेअर प्रति-कनेक्शन कॉन्करन्सी** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, डीफॉल्ट चालू). `max_concurrent` कॅपशिवाय वर्तन अपरिवर्तित आहे.

> कोटा-शेअर राउटिंग गेट (`selectQuotaShareTarget`, DRR + P2C) हे स्वतःच फेल-ओपन आहे आणि फक्त _deprioritizes_ at-cap कनेक्शन — एकल-कनेक्शन पूलसह ते हार्ड-लिमिट करू शकत नाही, त्यामुळे या सेमाफोरमध्ये प्रत्यक्षात पूर समाविष्ट आहे.

### कॉम्बो कूलडाउन-अवेअर पुन्हा प्रयत्न

For every combo strategy (when enabled), a request that would crystallize a 429 for a SHORT transient cooldown waits it out and re-dispatches instead of returning the 429 — this covers Gemini-class TPM/RPM windows (~60s retry-after) on multi-model combos, e.g. both targets of a 2-model combo hitting a per-model rate limit. Bounded by `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) in **Settings → Resilience**. It never waits on `quota_exhausted` (locked until midnight) or auth/not-found reasons. With `comboTimeoutMs` set, a wait that cannot finish before that deadline does not start (#18998): the combo answers at once with its terminal response instead of a `COMBO_TIMEOUT` 504.

कॉम्बो `config.comboCooldownWaitEnabled: false` सह निवड रद्द करू शकतो. केवळ शाब्दिक `false` या सामायिक कॉम्बो वेट्स (पोस्ट-डिस्पॅच कूलडाउन आणि प्री-डिस्पॅच circuit-open/model-lock वेट्स) आणि त्यांचे प्रतीक्षा-बजेट कालबाह्य-फ्लोर विस्तार अक्षम करते. गहाळ किंवा `true` जागतिक धोरण राखून ठेवते; `true` जागतिक स्तरावर अक्षम प्रतीक्षा सक्षम करू शकत नाही. एक स्पष्ट `targetTimeoutMs` अजूनही जिंकतो. हे निवड रद्द केल्याने वेगळे नेटिव्ह-कोडेक्स टर्न-पिन प्री-डिस्पॅच प्रतीक्षा बदलत नाही.

हेच गेट प्री-डिस्पॅच केस (#16319) कव्हर करते: जेव्हा कॉम्बोचे प्रत्येक लक्ष्य कोणताही प्रयत्न करण्यापूर्वी वगळले जाते कारण त्याचे मॉडेल लहान क्षणिक लॉकआउटमध्ये बसते, तेव्हा शून्य-प्रयत्न मार्ग समान मर्यादांखाली लॉक आउटची वाट पाहतो आणि इशारा-रहित `503 ALL_TARGETS_SKIPPED` ला उत्तर देण्याऐवजी पुन्हा-डिस्पॅच करतो. जेव्हा प्रतीक्षा करण्याची परवानगी दिली जात नाही (सीलिंग, प्रयत्न किंवा बजेट संपले किंवा वैशिष्ट्य बंद), टर्मिनल प्रतिसाद लवकरात लवकर चंचल लॉक एक्सपायरीपासून `retry_after` / `reset_at` घेऊन जाणाऱ्या `429 rate_limit_error` वर अपग्रेड होतो; कोटा, प्रमाणीकरण आणि न सापडलेले लॉक हिंट-लेस 503 ठेवतात.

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

## 5. विनंती रांग प्रवेश नियंत्रण (v3.8.49 · issue #6593)

**व्याप्ती**: स्थानिक प्रति-प्रदाता+कनेक्शन रेट-लिमिट रांग (`open-sse/services/rateLimitManager.ts`,
Bottleneck द्वारे समर्थित), वरील तीन यंत्रणांच्या एका स्तराखाली.

**`maxWaitMs` रांग-प्रतीक्षा मर्यादित करते; `executionMaxWaitMs` अंमलबजावणी मर्यादित करते.**
हे दोन्ही जाणीवपूर्वक वेगळे ठेवलेले आहेत, आणि एकमेकांना कोणताही पुरवठा करत नाहीत.

`resilienceSettings.requestQueue.maxWaitMs` हा **रांग-प्रतीक्षा बजेट** आहे: यात
प्रदाता स्लॉटची वाट पाहणे आणि नंतर QUEUED मध्ये बसणे समाविष्ट आहे, आणि
जॉब QUEUED सोडून अंमलबजावणी सुरू करताच त्याचा टाइमर साफ होतो
(`rateLimitManager.ts`, `wrappedFn`). हा बजेट ओलांडणारी विनंती अपस्ट्रीमपर्यंत
कधीच पोहोचत नाही. डीफॉल्ट 30000ms, `src/lib/resilience/settings.ts` मधील
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` द्वारे पुरवले जाते आणि
`tests/unit/ratelimit-admission-control-6593.test.ts` द्वारे पिन केले जाते, म्हणून
त्यात बदल झाल्यास ती चाचणी लाल होते — हा परिच्छेद शांतपणे कालबाह्य राहत नाही.

`resilienceSettings.requestQueue.executionMaxWaitMs` हे Bottleneck ला जॉब
`expiration` म्हणून मिळते, ज्याचा टाइमर फक्त डिस्पॅचनंतर सुरू होतो. हे
स्वतःचा अपस्ट्रीम टाइमआउट नसलेल्या एक्झिक्युटरसाठी बॅकस्टॉप आहे, आणि
एक्झिक्युटरचा स्वतःचा फेच-स्टार्ट टाइमआउट जास्त असल्यास ते त्या पातळीपर्यंत
वाढवले जाते, म्हणून ते निरोगी इन-फ्लाइट प्रतिसाद कापू शकत नाही. डीफॉल्ट
600000ms (10 मिनिटे).

रांग बजेट `expiration` मध्ये घालणे हेच नॉन-इन्क्रिमेंटल गेटवेना मधल्या
उड्डाणात मारणारे होते — ते पहिल्या बाइट्सपूर्वी अनेक मिनिटे चालणे पूर्णपणे
योग्य आहे — आणि म्हणूनच expiration `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) म्हणून समोर येते, तर रांग बजेट
रांग-टाइमआउट कोड बाळगते. दोन्हींपैकी कोणतेही `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) किंवा डॅशबोर्ड
(**सेटिंग्ज → रेझिलियन्स**) द्वारे ओव्हरराइड करा. दोन्ही नॉर्मलाइझ करताना
1ms–24h पर्यंत क्लॅम्प केले जातात.

**दोन्हींसाठी प्राधान्यक्रम:** env var फक्त _डीफॉल्ट_ पुरवते.
`resilienceSettings.requestQueue` मध्ये टिकवलेले मूल्य (डॅशबोर्ड / API patch,
`key_value` मध्ये साठवलेले) त्यावर मात करते, आणि प्रति-कनेक्शन
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` त्यावर मात करते. त्यामुळे
आधीपासून टिकवलेले मूल्य असलेल्या डिप्लॉयमेंटवर env var सेट केल्याने काहीही
बदलत नाही — त्याऐवजी टिकवलेले सेटिंग साफ करा किंवा अपडेट करा.

रांगेतील वास्तव्य `maxWaitMs` द्वारे मर्यादित आहे; खालील `maxQueueDepth` एकाच
वेळी किती कॉलर्स रांगेत असू शकतात हे मर्यादित करते.

**बॉडी-नमूद रीट्राय: पेसिंग विरुद्ध लॉकआउट.** 429 बॉडी स्वतःची प्रतीक्षा नमूद
करू शकते (Gemini `RetryInfo.retryDelay`, "retry after Ns" मजकूर), जे
`updateFromResponseBody` वाचते. कनेक्शनच्या `maxWaitMs` मध्ये बसणारी प्रतीक्षा
म्हणजे पेसिंग: लिमिटर तोपर्यंत आपला रिझर्व्हॉयर रिकामा करते आणि तो पुन्हा
भरल्यावर रांगेतील कॉल डिस्पॅच होतात. `maxWaitMs` पेक्षा जास्त प्रतीक्षा रांगेत
बसून संपवता येत नाही — Gemini संपलेल्या दैनिक कोट्याला `retryDelay: "86399s"`
ने उत्तर देते. पुनर्निर्मित 429 वर रिले केलेला `Retry-After` (#16528) फॉलबॅक
इंजिनला त्या कालखंडासाठी मॉडेल लॉक करायला आधीच भाग पाडते, परंतु त्यासाठी
लिमिटरही पॉज केल्यास कीकडे लवकर पोहोचणारा कोणताही कॉल (उदाहरणार्थ, रेझिलियन्स
रीसेटनंतर) संपूर्ण `maxWaitMs` साठी अडेल. अशी प्रतीक्षा टाइप्ड Google `RetryInfo`
तपशिलातून (`google_rpc_retry_info` प्रोव्हनन्स) आल्यास आणि कीचा लिमिटर आधीच
मॉडेलपुरता स्कोप झालेला असल्यास (`getLimiterKey` पहा), 429 त्याऐवजी त्या
कनेक्शनवरील मॉडेल लॉकआउट बनते
(`open-sse/services/rateLimitManager/bodyRetryPause.ts` मधील
`lockModelForLongBodyRetry`, 24h वर कॅप), आणि लिमिटर पॉज न करता ठेवले जाते.
अकाउंट निवड `isModelLocked()` द्वारे त्या लॉकमुळे स्किप होते, आणि कनेक्शनला पिन
केलेल्या टार्गेटसाठीचा कॉम्बो प्री-डिस्पॅच गेटही तसाच स्किप होतो. antigravity वर,
जिथे लिमिटर प्रति कोटा-कुटुंब असतो, लॉक नेमक्या मॉडेलवर असते, त्याच्या इतर
कोटा लॉक्सप्रमाणेच. अलियासने क्लायंटने मागितलेले नाव त्या मॉडेलवर रिझॉल्व्ह
केल्यास ते नावही लॉक होते, कारण त्या तपासण्या विनंती केलेले नाव वापरतात; ते
नेमके लॉक केले जाते (`lockExactModel`), म्हणून antigravity कोटा-कुटुंब किंवा codex
स्कोप ओलांडणारा अलियास स्वतःचे नाव कधीही लॉक करत नाही. प्रोज हिंट, अनटाइप्ड
`retryDelay`, किंवा संपूर्ण कनेक्शनमध्ये शेअर केलेला लिमिटर असल्यास पॉज कायम
राहतो. 429 पथने नुकताच पुनर्निर्मित केलेला लिमिटर खरोखर पॉज होतो तेव्हा, ज्या
कॉलरचा उरलेला रांग वेळ पॉज संपण्यापूर्वीच संपतो, तो तो वेळ संपेपर्यंत वाट न
पाहता लगेच रांग-टाइमआउट कोडसह (`checkLimiterPause`) परत पाठवला जातो; नोंदवलेला
शेवट लिमिटर तयार होण्यापूर्वी अँकर केला जातो — जिथे Bottleneck आपली रिफ्रेश
घडी सुरू करते — आणि रिझर्व्हॉयरमधील कोणताही पुढील बदल तो विसरून जातो.
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` आणि
`tests/unit/rate-limit-body-retry-pause.test.ts` द्वारे कव्हर केलेले आहे.

**`maxQueueDepth` — ऑप्ट-इन प्रवेश कॅप (नवीन).**
`resilienceSettings.requestQueue.maxQueueDepth` एका प्रदाता+कनेक्शनसाठी एकाच वेळी
किती विनंत्या रांगेत (अजून डिस्पॅच न झालेल्या) असू शकतात हे मर्यादित करते.
रांगेत आधीच `maxQueueDepth` विनंत्या असताना, नवीन विनंती टाइप्ड
`code: "RATE_LIMIT_QUEUE_FULL"` त्रुटीसह फास्ट-रिजेक्ट केली जाते — ती
`limiter.schedule()` पर्यंत पोहोचण्याच्या **आधीच** — म्हणून रिजेक्शन स्वस्त असते
आणि त्या विनंतीसाठीच्या कोणत्याही डाउनस्ट्रीम प्रॉम्प्ट-कॉम्प्रेशन / भाषांतर
कार्याच्या आधी घडते. डीफॉल्ट `0` = अक्षम, विद्यमान अमर्यादित-रांग वर्तन
टिकवले जाते; मर्यादा 0–100000. `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) किंवा
`resilienceSettings.requestQueue.maxQueueDepth` (डॅशबोर्ड/API patch) द्वारे
ओव्हरराइड करा.

प्रवेश तपासणी स्वतः एक शुद्ध फंक्शन आहे
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) म्हणून
ती खऱ्या Bottleneck लिमिटरशिवाय युनिट-टेस्ट करता येते.

> #6593 उघडणाऱ्या RFC ने `bypassCompressionOnRateLimit`
> फ्लॅगचाही प्रस्ताव मांडला होता. या रेपोमधील `open-sse/services/compression/` पाइपलाइन ही
> आउटबाउंड LLM विनंतीवरील प्रॉम्प्ट/कॉन्टेक्स्ट कॉम्प्रेशन आहे (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` ब्लॉकजवळ),
> संश्लेषित 429 बॉडीजवरील HTTP प्रतिसाद कॉम्प्रेशन नाही — शब्दशः बायपास फ्लॅगशी जुळणारा कोड पथ येथे नाही. ती प्रॉम्प्ट-कॉम्प्रेशन पायरी
> सध्या विनंती पाइपलाइनमध्ये `withRateLimit()` च्या _आधी_ चालते, त्यामुळे
> रांग-भरल्यामुळे नाकारणी झाल्यावर ती वगळण्यासाठीचे पुनःक्रमण हा या issue च्या व्याप्तीपेक्षा वेगळा, मोठा
> बदल आहे; तो येथे जाणीवपूर्वक लागू केला **गेला नाही** आणि CPU-बचतीचा फायदा
> पुनःक्रमणाच्या धोक्याइतका मोलाचा आहे का यावर तो फॉलो-अप म्हणून सोडला आहे.

### रेट-लिमिट ऑटो-एनेबल सेफ्टी नेट आणि कनेक्शन प्रोटेक्शन (`rateLimitProtection`)

**ऑटो-एनेबल सेफ्टी नेट** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, डीफॉल्ट `true`):
डीफॉल्टनुसार, OmniRoute सर्व सक्रिय API-की प्रोव्हायडर कनेक्शन्ससाठी (`getProviderCategory(provider) === "apikey"`) रेट-लिमिट रांग संरक्षण आपोआप सक्षम करतो. यामुळे रेट-संवेदनशील अपस्ट्रीम API कीजकडे येणाऱ्या विनंत्या अपस्ट्रीम 429 त्रुटींमध्ये झपाट्याने जाण्याऐवजी Bottleneck मधून रांगेत लावल्या जातात आणि थ्रॉटल केल्या जातात. सेफ्टी नेट `RATE_LIMIT_AUTO_ENABLE` एन्व्हायरन्मेंट व्हेरिएबलद्वारे ओव्हरराइड केले जाऊ शकते (`false`/`0`/`off` अक्षम करते, `true`/`1`/`on` सक्तीने चालू करते), जे टिकवलेल्या डॅशबोर्ड सेटिंगपेक्षा (**सेटिंग्ज → रेझिलियन्स** / `PATCH /api/resilience`) प्राधान्य घेते.

**प्रति-कनेक्शन `rateLimitProtection` चे सिमॅन्टिक्स:**
प्रति-कनेक्शन रेट-लिमिट संरक्षण प्रोव्हायडर कनेक्शन्सवरील `rateLimitProtection` बुलियन फील्डद्वारे ट्रॅक केले जाते (SQLite मध्ये `rate_limit_protection` म्हणून टिकवलेले):

- **स्पष्ट चालू (`rateLimitProtection === true`)**: प्रोव्हायडर श्रेणी किंवा ऑटो-एनेबल सेफ्टी नेट चालू आहे का याचा विचार न करता, या कनेक्शनसाठी रेट-लिमिट संरक्षण स्पष्टपणे सक्षम केले जाते.
- **स्पष्ट बंद (`rateLimitProtection === false`)**: स्पष्ट संरक्षण अक्षम करते, परंतु सक्रिय API-की कनेक्शनला जागतिक ऑटो-एनेबल सेफ्टी नेटमधून बाहेर काढत **नाही**. `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) मध्ये, `false` आणि `undefined` समतुल्य आहेत: फक्त `rateLimitProtection === true` लाच स्पष्ट ओव्हरराइड मानले जाते. `rateLimitProtection` `false` असल्यास (किंवा सेट नसल्यास), सक्रिय API-की कनेक्शन तरीही ऑटो-एनेबल अटीशी जुळते आणि रेट-लिमिट संरक्षित राहते.
- **प्रति-कनेक्शन ऑप्ट-आउट नाही**: इतरांसाठी ऑटो-एनेबल सक्रिय ठेवताना ऑपरेटर सध्या "हे एकल सक्रिय API-की कनेक्शन रेट-लिमिट रांग संरक्षणाशिवाय चालले पाहिजे" असे व्यक्त करू शकत नाही. API-की कनेक्शन्स रेट-लिमिट रांगांशिवाय पूर्णपणे चालवण्यासाठी, सेफ्टी नेट जागतिक पातळीवर बंद केले पाहिजे (`RATE_LIMIT_AUTO_ENABLE=false` किंवा `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**समर्थित राइट पथ:**

- **`POST /api/rate-limits`**: कनेक्शनसाठी `rateLimitProtection` टॉगल करण्यासाठीचा समर्थित व्यवस्थापन राइट पथ (`{ connectionId: string, enabled: boolean }`). हे `enabled: true` सह कॉल केल्याने स्पष्ट संरक्षण चालू होते; हे `enabled: false` सह कॉल केल्याने स्पष्ट संरक्षण काढले जाते (जरी ऑटो-एनेबल चालू असल्यास सक्रिय API-की कनेक्शन्स जागतिक सेफ्टी नेट अंतर्गत संरक्षित राहतात).
- **`PUT /api/providers/[id]`**: जाणीवपूर्वक `rateLimitProtection` स्वीकारत नाही किंवा फ्लिप करत नाही (#11278). `PUT /api/providers/[id]` द्वारे प्रोव्हायडर कनेक्शन मेटाडेटा अपडेट केल्याने टिकवलेली रेट-लिमिट संरक्षण स्थिती कधीही बदलणार नाही.

---

## 6. स्लो-स्ट्रीम थ्रूपुट वॉचडॉग (#9709)

पर्यायी `resilienceSettings.streamRecovery.throughputWatchdog` गार्ड एक अपस्ट्रीम शोधतो जो अजूनही भाग पाठवत आहे परंतु कॉन्फिगर केलेल्या उपयुक्त-आउटपुट दर खाली असिस्टंट आउटपुट तयार करतो. हे निष्क्रिय कालबाह्यतेपासून जाणूनबुजून वेगळे आहे: हृदयाचे ठोके आणि मेटाडेटा टाइमर रीसेट करत नाहीत आणि प्रगती म्हणून गणले जात नाहीत. हे कठोर प्रयत्नांच्या अंतिम मुदती (#9153) पासून देखील वेगळे आहे, जे आउटपुट गुणवत्तेची पर्वा न करता परिपूर्ण सुरक्षा मर्यादा राहते.

वॉचडॉगला वॉर्म-अप कालावधी आवश्यक असतो आणि त्यानंतर संपूर्ण रोलिंग विंडो गर्भपात होण्यापूर्वी. हे चॅट पूर्णता आणि प्रतिसाद API आउटपुट इव्हेंट (एक पुराणमतवादी UTF-8 बाइट प्रॉक्सी) मधील मजकूर डेल्टाची गणना करते, केवळ-वापर आणि रिकाम्या इव्हेंट्सकडे दुर्लक्ष करते आणि टूल-कॉल किंवा रिजनिंग इव्हेंट फ्लाइटमध्ये असताना निर्णय निलंबित करते. हे डीफॉल्टनुसार अक्षम केले जाते आणि `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` सह सक्षम केले जाऊ शकते (ते env मूल्य केवळ डीफॉल्ट — जतन केलेल्या `resilienceSettings.streamRecovery.throughputWatchdog.enabled` बुलियन विजयांना सीड करते; या मार्गदर्शकाच्या शीर्षस्थानी env-vs-डॅशबोर्ड अग्रक्रम टिप पहा); विंडो, वॉर्म-अप, किमान दर आणि किमान मोजण्यायोग्य आउटपुट सामान्य लवचिकता-सेटिंग्ज नॉर्मलायझेशन लेयरने बांधलेले आहेत.

सक्षम केल्यावर, वॉचडॉग रद्द करणे केवळ सक्रिय अपस्ट्रीम प्रयत्नांवर लागू केले जाते. कोणत्याही क्लायंट-दृश्यमान बाइट्सपूर्वी, विद्यमान समान-खाते लवकर पुनर्प्राप्ती मार्ग प्रयत्न पुन्हा उघडू शकतो. कमिट केल्यानंतर, प्रवाह कधीही आंधळेपणाने पुन्हा प्ले केला जात नाही; फक्त विद्यमान सुरक्षित मिड-स्ट्रीम कंटिन्युएशन कॉन्ट्रॅक्ट प्रत्यय जोडू शकतो. अंतिमीकरण एकल-शॉट राहते, म्हणून वापर लेखांकन आणि सेमाफोर प्रकाशन डुप्लिकेट केले जात नाही.

---

## 7. अपस्ट्रीम स्थितीचे पुनर्लेखन (चुकीच्या quota त्रुटी)

**व्याप्ती:** तात्पुरती quota संपल्याचे चुकीचा HTTP status देणारा एक upstream gateway.

**उद्देश:** वर्गीकरणापूर्वी दिशाभूल करणारा status दुरुस्त करणे, जेणेकरून downstream consumers (fallback engine, combo aggregation, client-facing response) अपयशाचे खरे retryable स्वरूप पाहतील.

काही gateways TEMPORARY quota exhaustion दर्शवण्यासाठी non-retryable HTTP
status वापरतात. `agentrouter.org` मानक `429` ऐवजी Chinese body
(`用户额度不足` / `额度不足`) सह `403` (कधी कधी `400`) परत करते. Claude
Code सारखे clients `403` ला permanent मानून session रद्द करतात आणि दुरुस्तीशिवाय
fallback engine त्याचे वर्गीकरण `AUTH_ERROR` ऐवजी quota event म्हणून करेल.

**अंमलबजावणी:**

- रेजिस्ट्री + मॅचर: `open-sse/config/upstreamStatusRestatement.ts` — प्रत्येक प्रदात्याच्या नियमांची सूची (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` द्वारे जुळलेली.
- Call site: `open-sse/handlers/chatCore.ts` मधील `providerFailure:` block
  (सुमारे line 3654), जिथे `parseUpstreamError()` upstream response चा error HTTP
  status (`!providerResponse.ok`) असलेला प्रतिसाद parse करते त्यानंतर लगेच आणि
  कोणतेही classification चालण्यापूर्वी, त्यामुळे प्रत्येक downstream consumer ला
  दुरुस्त केलेला status दिसतो. `200` SSE stream मध्ये embedded असलेल्या errors
  स्वतंत्र, नंतरच्या stream-parsing path चे अनुसरण करतात आणि आज या hook च्या
  कक्षेत **नाहीत** — ही ज्ञात मर्यादा आहे; agentrouter च्या misstatus साठी
  सध्या त्याची गरज नाही, कारण तो error HTTP status म्हणून दिसतो.
- Retry eligibility: `429` हे `RETRY_AFTER_ELIGIBLE_STATUSES` मध्ये आहे
  (`open-sse/services/combo/unavailableRetryGate.ts`), त्यामुळे restated error
  dead `403` म्हणून दिसण्याऐवजी वास्तविक retry window घेऊन येतो.
- Synthetic `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) हे
  फक्त restated response **client** ला सांगते; ते connection चा अंतर्गत
  cooldown/lockout duration नाही — तो restated error प्रत्यक्षात हाताळणाऱ्या
  mechanism नुसार स्वतंत्रपणे नियंत्रित केला जातो (Connection Cooldown चे
  escalating backoff, §2, API-key providers साठी base `3s`; किंवा Model Lockout,
  §3, agentrouter सारख्या per-model-quota providers साठी). Router client ला
  जाहीर केलेल्या 60s window पेक्षा लवकर अंतर्गतरीत्या retry करण्यास पात्र होऊ
  शकतो — हा हेतुपुरस्सर headroom आहे, bug नाही.

Permanent errors (agentrouter चे `无权访问模型` — या model ला प्रवेश नाही) कधीही
restated केले जात **नाहीत**: `textMarkers` जुळले तरी `excludeMarkers` नियमाला
veto करते, त्यामुळे error त्याचा मूळ status राखतो आणि त्यावर अनंतकाळ retry होत
नाही. जुळणारा provider classification rule
(`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, घोषित `6h` base cooldown) generic
apikey-category `FORBIDDEN` early-return च्या _आधी_ `checkFallbackError`
(`open-sse/services/accountFallback.ts`) द्वारे तपासला जातो,
`honorsRuleLockScope(provider)` (#10334 — सध्या
`providerErrorRules.ts` मधील `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist द्वारे
फक्त agentrouter साठी) या अटीवर. नियमाचा घोषित 6h cooldown
`fallbackResult.baseCooldownMs` म्हणून पुढे जातो, परंतु तो अद्याप पूर्वीपासून
असलेल्या per-model-quota lockout path
(`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`) मध्येच feed होतो
(`#10334` ने cooldown source वगळता यात बदल केलेला नाही): तो operator च्या
`mlSettings.maxCooldownMs` (`1_800_000ms` / 30min चे default) पर्यंत खाली
clamp केला जातो, प्रत्येक इतर model lockout प्रमाणेच, आणि _persisted lockout
reason_ पूर्वीपासून hardcoded असलेला `"forbidden"` राहतो, नियमातील
`"auth_error"` नाही — end-to-end फक्त cooldown duration मान्य केला जातो, reason
string नाही. Connection स्वतः active राहते; त्याच connection वरील sibling models
प्रभावित होत नाहीत.

Restated quota errors (`额度不足`) production मध्ये provider rule पर्यंत पोहोचतात
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, स्वतःचा घोषित cooldown नाही — persistence layer चा scaled backoff
default लागू होतो). #10334 पासून `ProviderErrorRuleMatch` वरील `scope`
end-to-end वापरला जातो, परंतु **फक्त** `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
allowlist मधील providers साठी (`providerErrorRules.ts` — आज फक्त
`"agentrouter"`, `honorsRuleLockScope()` द्वारे नियंत्रित). इतर प्रत्येक
provider साठी `scope` माहितीपरच राहतो, #10334 पूर्वीप्रमाणेच.
`checkFallbackError` जुळलेल्या rule चा scope `fallbackResult.ruleScope` म्हणून
दाखवते; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) हा shared guard आहे, जो `ruleScope` ला
connection-wide, self-recovering signal म्हणून वापरणे खरोखर सुरक्षित आहे याची
पुष्टी करतो (scope `"connection"`, reason `quota_exhausted`, कधीही `permanent`
नाही, कधीही `creditsExhausted` नाही — भविष्यातील एखाद्या rule ने scope
`"connection"` ला permanent account state सोबत जोडण्यापासून बचाव). दोन
consumers त्याला call करतात:

- **चिकाटी** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): पासथ्रू-प्रदात्यामध्ये पडण्याऐवजी** प्रति-मॉडेल** लॉकआउट शाखा (एजंटरूटर हे `passthroughModels: true` → `hasPerModelQuota()` रिटर्न `true` आहे), ते लागू होते** तात्पुरते कनेक्शन कूलडाउन** — `testStatus: "unavailable"` + `rateLimitedUntil`, कधीही टर्मिनल स्थिती (`credits_exhausted`/`banned`/`expired`) — नाही त्यामुळे कूलडाउन लॅप्स झाल्यावर मॅन्युअल क्रेडेन्शियल रीसेटची आवश्यकता न होता कनेक्शन स्वत: ची पुनर्प्राप्त होते. `disableCooling: true` (#2997) सह कनेक्शनसाठी वगळले: ते प्रति-मॉडेल लॉकआउट देखील निवड रद्द करते, त्यामुळे कनेक्शन राउटेबल राहते (खाली "पर-कनेक्शन कूलिंग ऑप्ट-आउट" पहा).
- **समान-विनंती कॉम्बो राउटिंग** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): समान गार्ड इन-मेमरी `exhaustedConnections` सेट, कीड `${provider}:${connectionId}` मध्ये कनेक्शन चिन्हांकित करतो. हे फक्त एक उरलेले समान-विनंती लक्ष्य वगळते जे _स्वत: आधीच अचूक `connectionId`_ स्वतःच्या लक्ष्य ऑब्जेक्टवर ठेवते (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` लुकअप आधी) — एक साधा मॉडेल-लिस्ट कॉम्बो, जिथे भावंड लक्ष्ये कोणतेही पिन केलेले नसतात आणि त्यांच्या स्वत: च्या प्रतिसादातून फक्त एक `connectionId` सोडवला जातो. `X-OmniRoute-Selected-Connection-Id` शीर्षलेख, तो मुख्य सामना कधीही हिट होत नाही. For that common case, the real protection against a remaining leg reusing the just-exhausted account is NOT this Set — it is the persistence layer above (the connection's `rateLimitedUntil` is now in the future) combined with this same guard suppressing `transientRateLimitedProviders` for the failure (see "Two-stage design" and the code comment on the `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for the provider's remaining legs, so credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) is honored normally and a remaining leg either picks a different, still-eligible agentrouter connection or fails with no credentials available — it does not force its way back onto the connection this branch just cooled down.

### Two-stage design: status restatement, then classification

Status restatement (`upstreamStatusRestatement.ts`) आणि provider
classification rules (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) हे दोन्ही provider id आणि text markers वर आधारित स्वतंत्र
registries आहेत; परंतु ते वेगवेगळ्या ठिकाणी चालतात आणि त्यांचे उद्देशही वेगळे आहेत:
restatement `chatCore.ts` मध्ये HTTP status लवकर rewrite करते;
classification rules `checkFallbackError()` मध्ये fallback `reason` निवडतात आणि
`scope` (`model` / `provider` / `connection`) lock करतात
(`open-sse/services/accountFallback.ts`).

Classification rules ना पूर्ण error **text** दिसतो (body markers जसे `额度不足`
जुळवण्यासाठी आवश्यक) फक्त `providerErrorRules.ts` मधील
`FULL_TEXT_RULE_PROVIDERS` allowlist मध्ये असलेल्या providers साठी — सध्या फक्त
`"agentrouter"`. इतर प्रत्येक **built-in catalog** provider साठी
`checkFallbackError`, `getProviderErrorRuleMatch` ला फक्त structured error
(`{code, type}`) देते; header/status/code-आधारित rules साठी हे पुरेसे आहे, परंतु
body-text markers साठी ते blind असते.
`resolveRuleMatchBody()` helper ही निवड करते: allowlisted providers साठी पूर्ण error
text, अन्यथा structured error. एखादा **built-in** provider
`FULL_TEXT_RULE_PROVIDERS` मध्ये जोडणे हा त्या provider साठी स्पष्ट opt-in आहे —
या यादीत नसलेल्या प्रत्येक provider साठी default path byte-for-byte अपरिवर्तित राहावा
यासाठी ही रचना आहे.

एखाद्या rule चे `scope` (`model` / `provider` / `connection`) हे
`FULL_TEXT_RULE_PROVIDERS` पासून स्वतंत्र opt-in आहे:
`checkFallbackError` ते फक्त `fallbackResult.ruleScope` म्हणून पुढे पाठवते आणि
downstream consumers ते informational label पेक्षा अधिक काही म्हणून फक्त
त्याच file मधील `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist मधील providers साठीच
मान्य करतात (`honorsRuleLockScope()` द्वारे gating — आज फक्त `"agentrouter"`).
एखादा provider त्या allowlist मध्ये आल्यानंतर `scope: "connection"` match प्रत्यक्षात
काय करते, यासाठी वरील "Restated quota errors" पहा.

**#11104 — operator-declared rules दोन्ही allowlists ला bypass करतात.** Operator
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) द्वारे
runtime मध्ये प्रति-provider rule घोषित करू शकतो; या file मध्ये बदल करण्याची गरज नाही.
Operator rule ला `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`
यांच्या मागे ठेवणे — या allowlists **default** built-in catalog rules चे संरक्षण
करण्यासाठी आहेत — यामुळे settings mechanism आधीच सूचीबद्ध असलेल्या providers व्यतिरिक्त
प्रत्येक provider साठी inert ठरेल, कारण rule घोषित करणे हा operator चा स्पष्ट opt-in
आधीच आहे. `resolveRuleMatchBody()` आणि `honorsRuleLockScope()` दोन्ही प्रथम
`hasOperatorRuleForProvider()` तपासतात: operator rule असलेल्या provider ला raw error
text मिळतो आणि त्याचा घोषित `scope` मानला जातो, तो provider कोणत्याही allowlist मध्ये
असला किंवा नसला तरी.

**Operator-declared rules** (`OperatorProviderErrorRule`): प्रत्येक rule मध्ये
optional `status` आणि optional `match` असतो (`match` हा error text मधील साधा,
case-insensitive substring असतो, कधीही RegExp नसतो; त्यामुळे ReDoS होऊ शकत नाही),
आणि दोन्हीपैकी किमान एक सेट केलेला असणे आवश्यक आहे. दोन्ही सेट असल्यास त्यांच्यात
AND केले जाते; एखादे field वगळले असल्यास ते कोणत्याही मूल्याशी match होते, त्यामुळे
`{match: "insufficient_quota"}` हा code असलेल्या कोणत्याही status शी match होतो.
पहिला match होणारा rule लागू होतो. `cooldownMs` कमाल 30 दिवस स्वीकारते; एकूण
जास्तीत जास्त 50 rules.

**सर्वसमावेशक डीफॉल्ट्स** (`settings.providerErrorDefaults`, opt-in, `setOperatorProviderErrorDefaults` द्वारे सेट केलेले): `{[provider]: {cooldownMs, scope?, reason?}}`
यामध्ये `cooldownMs` 1 मिनिटापासून 30 दिवसांपर्यंत असतो. कोणताही operator नियम आणि कोणताही built-in catalog नियम जुळला नसेल, तेव्हाच डीफॉल्ट लागू होतो; तसेच तो केवळ 402, 403, 408, 429 आणि 5xx त्रुटींना लागू होतो. Request-shape त्रुटी (400, 404, 409, 413, 422) आणि केवळ 401 असलेल्या त्रुटींची स्वतःची हाताळणी कायम राहते. स्पष्ट `reason` नसल्यास, `classifyError` ज्या पद्धतीने करते त्याच पद्धतीने status वरून reason घेतला जातो. डीफॉल्ट घोषित केल्यास `hasOperatorRuleForProvider()` साठी तो operator नियम मानला जातो; त्यामुळे त्याचा `scope` (डीफॉल्ट `"connection"`) लागू होतो. डीफॉल्टचा प्रभावी cooldown हा त्याच्या `cooldownMs` आणि provider च्या स्वतःच्या retry hint (`Retry-After`, `x-ratelimit-reset` किंवा body मधील reset hint — connection-cooldown setting "use upstream retry hints" चालू असताना engine ज्या hint चा सन्मान करते तोच hint) यांपैकी अधिक मोठा असतो. त्यामुळे डीफॉल्ट अल्प upstream hint वाढवू शकतो, पण वास्तविक reset लवकर संपवू शकत नाही. स्पष्ट operator नियम त्याचा अचूक `cooldownMs` कायम ठेवतो. `markAccountUnavailable` मधील connection-cooldown guards ला कोणताही नियम किंवा डीफॉल्ट वगळत नाही: सक्रिय, अधिक मोठा cooldown कधीही कमी केला जात नाही आणि terminal status कधीही बदलला जात नाही. `checkFallbackError` मध्ये आधी चालणारे built-in text detectors (credits exhausted, daily quota, account deactivated) त्यांच्या स्वतःच्या phrases साठी अजूनही प्राधान्य राखतात.

**ज्ञात उणीव — `providerRuleRegistry` चा HTTP 400 साठी कधीही सल्ला घेतला जात नाही.**
`checkFallbackError` ची `BAD_REQUEST` शाखा status 400 चे वर्गीकरण पूर्णपणे स्वतःच्या pattern arrays (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, इत्यादी `accountFallback.ts` मधील) द्वारे करते आणि तिच्या वरील `configuredRule`/`getProviderErrorRuleMatch` शाखेपर्यंत पोहोचण्यापूर्वीच परत येते.
`status: 400` असलेला built-in catalog नियम (किंवा operator नियम) syntactically valid असला तरी तो कधीही लागू होणार नाही. सध्या कोणताही विद्यमान नियम 400 ला लक्ष्य करत नाही, त्यामुळे production मध्ये काहीही प्रभावित होत नाही — परंतु भविष्यातील 400 नियमासाठी आधी ही शाखा बदलावी लागेल. हे केवळ नियम जोडण्यापेक्षा मोठे बदल आहे, कारण pattern-array वर्तनावर आधीपासून अवलंबून असलेल्या प्रत्येक provider साठी ते 400 चे वर्गीकरण बदलते; म्हणून एका provider साठी नियम जोडण्याच्या व्याप्तीबाहेर आहे.

### नवीन quota-misstating gateway जोडणे

1. `statusRestatementRegistry` मध्ये (`open-sse/config/upstreamStatusRestatement.ts`) एक rule array नोंदवा. `textMarkers` provider-specific ठेवा; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) शी संघर्ष करणारी generic English phrases कधीही पुन्हा वापरू नका.
2. योग्य lock scope निवडण्यासाठी `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) मध्ये classification rules ऐच्छिकरीत्या नोंदवा (`connection` account-wide quota साठी, `model` प्रति-model त्रुटींसाठी). हा टप्पा production मध्ये केवळ अशा providers साठी प्रभावी होतो ज्यांच्या rules ना पूर्ण error text (body markers) आवश्यक असतो: त्याच file मधील `FULL_TEXT_RULE_PROVIDERS` मध्ये provider id जोडा — अन्यथा `checkFallbackError` rule ला structured `{code, type}` errorच देईल आणि body-text rule live traffic शी कधीही जुळणार नाही. केवळ `status`/`headers` वर जुळणाऱ्या rules ना (Opencode किंवा Minimax च्या rules प्रमाणे) या opt-in ची आवश्यकता नसते. स्वतंत्रपणे, जर rule ने `scope: "connection"` घोषित केले असेल आणि उद्देश प्रत्यक्ष connection-wide cooldown तसेच same-request combo skip हा असेल (फक्त माहितीपर label नव्हे), तर त्याच file मधील `HONORS_RULE_LOCK_SCOPE_PROVIDERS` मध्ये provider id जोडा — `markAccountUnavailable()` (`src/sse/services/auth.ts`) आणि `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`) मधील `isAgentrouterConnectionQuotaScope()`-style consumption याचद्वारे नियंत्रित होते; हे न केल्यास `scope` तरीही `fallbackResult.ruleScope` मधून पुढे जाते, परंतु त्यावर कोणतीही क्रिया होत नाही.
3. `tests/unit/upstream-status-restatement.test.ts`
   आणि `tests/unit/agentrouter-error-rules.test.ts` यांच्यासारख्या unit tests जोडा (यामध्ये not-permanent / not-creditsExhausted guards समाविष्ट करा; तसेच — provider ला allowlist आवश्यक असल्यास — `resolveRuleMatchBody()` त्या provider साठीच full text परत करते हे तपासणारी test जोडा).

`chatCore.ts`, `classifyError` किंवा combo मध्ये कोणतेही बदल आवश्यक नाहीत.

#### एग्रेस-बकेटेड लॉक (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ओपनकोड फॅमिली) मधील प्रदात्यांना IP-बकेटेड अपस्ट्रीम मानले जाते (ओपनकोड फ्री टियर आयपी-बकेट केलेले आहे, खाते-बकेट केलेले नाही — पहा #9611): एक status-429 वर्गीकृत `quota_exhausted`** किंवा** `rate_limit_exceeded` प्रत्येक अनुमत-सूचीबद्ध-कौटुंबिक कनेक्शन थंड करते ज्यांचे शेवटचे ज्ञात egress IP अयशस्वी कनेक्शनशी जुळते, रोटेशन N-1 गॅरंटीड-अयशस्वी अपस्ट्रीम कॉल ( #10460/#10525 सारखाच आकार) टाळून — प्रयत्न करण्यापूर्वी. `rate_limit_exceeded` मुद्दाम समाविष्ट केले आहे: `markAccountUnavailable` मार्गावर ओपनकोड-विशिष्ट नियम कधीही जुळत नाहीत ( `checkFallbackError` ला कोणतेही headers/body दिलेले नाही, `FULL_TEXT_RULE_PROVIDERS` मध्ये नाही ओपनकोड), म्हणून 429 ज्याच्या शरीरात सबस्क्रिप्शन-कोटा मजकूर आहे ("मासिक वापर मर्यादा गाठली आहे") `quota_exhausted` द्वारे वर्गीकृत आहे (`buildSubscriptionQuotaFallback`; cooldown) `accountFallback.ts` नियम `status_429` — पोहोचण्यापूर्वी 429 कोटा-मजकूर मुक्त (साधा दर मर्यादित) `status_429` नियमाद्वारे `rate_limit_exceeded` म्हणून वर्गीकृत करते आणि तरीही IP कुटुंबाला थंड करते. परवानगी दिलेल्या प्रदात्यासाठी आयपी-बकेटेड रेट मर्यादा संपलेल्या कोट्याप्रमाणेच सिग्नल आहे. प्रामाणिक मर्यादा:

- **सर्वोत्तम-प्रयत्न** : लॉक कनेक्शनचे शेवटचे ज्ञात `egress_ip` `proxy_logs` वरून सोडवते (24h विंडो, सिंक्रोनस, कॅशे नाही). कोल्ड कॅशे (एग्रेस IP कधीही प्रोब केलेले नाही) किंवा कोणतीही पंक्ती → अयशस्वी कनेक्शन अद्याप शाखेद्वारे थंड केले जाते (आजच्या प्रमाणे रेकॉर्ड केलेले आहे), फक्त कोणताही भावंड लॉक केलेला नाही.
- **कधीही टर्मिनल नाही** : कूलडाउन एक नूतनीकरण कोटा विंडो आहे (`testStatus: "unavailable"`); कायमस्वरूपी स्थिती कधीही IP-स्तर सिग्नलमधून प्राप्त होत नाही. `disableCooling` कनेक्शन शाखा पूर्णपणे वगळतात.
- **परवानगी दिलेल्या कुटुंबासाठी लॉक ग्रॅन्युलॅरिटी बदल** : हा केवळ एक भावंड ऑप्टिमायझेशन नव्हे तर स्कोप बदल आहे. opencode हा `passthroughModels` प्रदाता आहे, म्हणून या शाखेच्या आधी 429 ने प्रति-मॉडेल लॉकआउट तयार केले; हे आता एक कनेक्शन कूलडाउन — तयार करते ज्यामध्ये एकच कनेक्शन चालवणाऱ्या ऑपरेटरसाठी अजिबात भाऊ नाही. ओपनकोड नियम सारणीने आधीच बरोबर (`scope: "connection"`, `providerErrorRules.ts`) घोषित केलेले ग्रॅन्युलॅरिटी आहे , आतापर्यंत कधीही सन्मानित केलेले नाही कारण opencode `HONORS_RULE_LOCK_SCOPE_PROVIDERS` मध्ये नाही . शाखा अयशस्वी कनेक्शनचे कूलडाउन + `backoffLevel` स्वतः लिहिते, कनेक्शन-स्कोप केलेल्या एजंट्रोउटर शाखेचे मिररिंग करते आणि प्रति-मॉडेल ब्लॉक — परत करते आणि खालील जेनेरिक मार्ग कधीही पोहोचला नाही.
- **कॉम्बो समाविष्ट** : agentrouter शाखेप्रमाणे, स्कोप जाणूनबुजून `persistUnavailableState`/`isCombo` डाउनग्रेडकडे दुर्लक्ष करते कॉम्बो कॉलर 429 ला लागू होतो. प्रति-मॉडेल लॉकआउट हे या स्कोपचे कमकुवत स्वरूप नाही, ते चुकीचे युनिट आहे: ते थकलेल्या IP बद्दल काहीही सांगत नाही, त्यामुळे कॉम्बो रोटेशन प्रति कॉल बर्निंग वन-रोटेशन हमी देते.
- **भावंड सुरक्षितता** : एक भावंड आधीपासून टर्मिनल (banned/credits_exhausted) किंवा आधीच दीर्घ कूलडाउनमध्ये कधीही ओव्हरराईट केले जात नाही.
- **अनन्य अनुमती यादी** : `EGRESS_BUCKETED_LOCK_PROVIDERS` रुंद करणे हा मालकाचा स्पष्ट निर्णय आहे; जेनेरिक वायरिंग नाही (पॅटर्न #10334/#10419). सिबलिंग क्वेरी SQL शब्दशः म्हणून पुनरावृत्ती करण्याऐवजी तीच अनुमत सूची बांधते, म्हणून ती रुंद करणे एक-रेषेतील बदल राहते.
- **Egress IP रोटेशन, दोन्ही दिशा** : लुकअप विंडो (24h) egress-IP कॅशे TTL (5 मिनिट) पेक्षा खूप विस्तृत आहे, म्हणून "अंतिम ज्ञात IP" हा इतिहास आहे, वर्तमान स्थिती नाही. जर कनेक्शनची प्रॉक्सी विंडोमध्ये फिरली तर लॉक होऊ शकते** चुकणे** वास्तविकपणे सामायिक केलेले IP (रेकॉर्ड केलेले IP नवीन, न संपलेले आहे) — आणि सममितीयरित्या ते असू शकते** तेव्हापासून दूर फिरवलेल्या भावंडाला थंड करा** संपलेल्या IP पासून दुसऱ्या केसची किंमत आहे की भावंड एक कूलडाउन विंडो; इतिहास-आधारित लुकअपच्या सर्वोत्तम-प्रयत्न मर्यादा दोन्ही स्वीकारल्या जातात.
- **खर्च** : `proxy_logs` चे दोन बाउंड स्कॅन ( `idx_pl_timestamp` द्वारे विंडो-फिल्टर केलेले), फक्त 429 वारंवारतेवर. नवीन निर्देशांक नाही (स्थलांतर 134 YAGNI). मध्यम आकाराच्या रिअल-ट्रॅफिक DB कॉपीवर मोजले; उच्च-थ्रूपुट उदाहरणामध्ये समान विंडोमध्ये प्रमाणानुसार अधिक पंक्ती असतात.

---

## इतर लवचिकता वैशिष्ट्ये

- **22 राउटिंग धोरण** (प्राधान्य, भारित, राउंड-रॉबिन, संदर्भ-रिले, फिल-फर्स्ट, p2c, यादृच्छिक, कमीत कमी वापरलेले, खर्च-ऑप्टिमाइझ केलेले, रीसेट-जागरूक, रीसेट-विंडो, एक्सपायरी-फर्स्ट, हेडरूम, कोटा-वेटेड, कठोर-यादृच्छिक, ऑटो, lkgp, संदर्भ-अनुकूलित, पाइपलाइन, पाइपलाइन, ऑप्टिमाइझ्ड) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) पहा.
- **रीसेट-जागरूक राउटिंग** (v3.8.0) — कोटा रीसेट वेळेनुसार कनेक्शनला प्राधान्य देते.
- **पार्श्वभूमी मोड खराब होणे** चेतावणीसह समक्रमित करण्यासाठी — प्रतिसाद API `background: true` कमी केले.
- **डायनॅमिक साधन मर्यादा ओळख** — प्रदात्यांना पाठीशी घालते जेव्हा साधन संख्या मर्यादा हिट होते.
- **आणीबाणी फॉलबॅक** — `OMNIROUTE_EMERGENCY_FALLBACK` द्वारे नियंत्रित; ऑपरेटर रीस्टार्ट न करता वैशिष्ट्य ध्वज पृष्ठावरून ते अधिलिखित करू शकतात. कॉम्बो टार्गेट्स आणि ऑटोमेटेड प्रोब्स (डॅशबोर्ड अकाउंट टेस्ट, कॉम्बो लाइव्ह टेस्ट, असेसमेंट) ते कधीच घेत नाहीत, म्हणून टेस्ट टेस्ट केलेल्या खात्याच्या स्वतःच्या एररचा अहवाल देते.

---

## जेव्हा OmniRoute स्वतःच अगम्य असतो

प्रदाता सर्किट ब्रेकर, कनेक्शन कूलडाउन आणि मॉडेल लॉकआउट सर्व गेटवेच्या आत चालतात. क्लायंट गेटवेपर्यंत पोहोचू शकत नसल्यास, त्याला कनेक्शन त्रुटी येते. OmniRoute ते अपयश रोखू शकत नाही. पुन्हा प्रयत्न करायचा की नाही आणि कोणता संदेश दाखवायचा हे क्लायंट ठरवतो.

OmniRoute जलद अपयशी ठरते आणि स्वयंचलित क्लायंट-साइड फॉलबॅक पाठवत नाही. गेटवे बंद असताना थेट प्रदात्याला विनंत्या पाठवण्याने बजेट, मुख्य धोरणे, रेलिंग आणि विनंती लॉग वगळले जातील आणि वापरकर्त्याच्या स्वतःच्या प्रदाता खात्याला सूचना न देता बिल केले जाईल. OmniRoute शिवाय क्लायंट वापरण्यासाठी, ते स्पष्टपणे स्विच करा:

- `omniroute config disconnect claude` (किंवा `codex`) क्लायंटला त्याच्या स्वतःच्या प्रदात्याकडे परत निर्देशित करते. हे थांबलेल्या गेटवेसह कार्य करते: ते फक्त क्लायंटची कॉन्फिगरेशन फाइल संपादित करते आणि `<DATA_DIR>/backups/<tool>/` मधील बॅकअप पुन्हा वापरते.
- `omniroute config reconnect claude` (किंवा `codex`) क्लायंट कनेक्ट असताना सेव्ह केलेल्या सेटिंग्जसह OmniRoute कडे परत निर्देशित करते.

- `GET /api/health` प्रमाणीकरणाशिवाय जिवंतपणा तपासते.
- `GET /api/health/ping` डेटाबेस प्रतिसाद देतो की नाही यासह तत्परता तपासते.
- `GET /api/monitoring/health` ऑथेंटिकेट केलेल्या कॉलर्सना सखोल आरोग्य विहंगावलोकन देते.
- `omniroute launch <tool>` क्लायंट सुरू करण्यापूर्वी `/api/monitoring/health` तपासते. तो आपोआप लोकल गेटवे सुरू करू शकतो. `--no-start` सह, एक अगम्य गेटवेचा परिणाम `GatewayUnreachable` आणि एक्झिट कोड `69` मध्ये होतो.

OmniRoute वरून क्लायंट डिस्कनेक्ट करण्यासाठी, [रिव्हर्ट क्लायंट कॉन्फिगरेशनचे](../guides/UNINSTALL.md#revert-client-configuration) अनुसरण करा.

---

## डीबगिंग

- वेटेड कॉम्बो `503 all_targets_cooling_down` उत्तर देते (`Retry-After` सेट, `diagnostics.excluded` प्रत्येक टार्गेट `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` सह सूचीबद्ध करते) → पूल कॉन्फिगर आणि कनेक्ट केलेला आहे, प्रत्येक टार्गेट फक्त रेझिलियन्स टायमरमुळे वगळलेला आहे; `[COMBO] Weighted selection: every target excluded before dispatch — …` हा इशारा कारणे आणि उरलेले सेकंद नमूद करतो. त्याच कॉम्बोकडून आलेला `404 no_executable_targets` म्हणजे कोणताही रेझिलियन्स टायमर सहभागी नव्हता (चालवण्यासारखे काही नाही, किंवा प्रत्येक अकाउंट अव्हेलेबिलिटी प्रोबमध्ये अयशस्वी). `targetResolution.ts` मध्ये गोळा केलेल्या एक्सक्लूझन्सपासून `open-sse/services/combo/pinRecovery.ts` मध्ये तयार केलेले.
- एखाद्या प्रोव्हायडरच्या सर्व की वगळल्या → सर्किट ब्रेकर स्टेट **आणि** प्रत्येक कनेक्शनचा `rateLimitedUntil`/`testStatus` दोन्ही तपासा.
- रीसेट विंडोनंतर प्रोव्हायडर कायमचा वगळला → `getStatus()`/`canExecute()` ऐवजी कच्चा `state` वाचणारा कोड.
- एक की अयशस्वी, इतर कार्य करायला हव्यात → सर्किट ब्रेकरऐवजी कनेक्शन कूलडाउनला प्राधान्य द्या.
- फक्त एक मॉडेल अयशस्वी → कनेक्शन कूलडाउनऐवजी मॉडेल लॉकआउटला प्राधान्य द्या.
- स्टेटने स्वतः रिकव्हर व्हायला हवे पण होत नाही → भविष्यातील टाइमस्टॅम्प + एक्सपायर्ड स्टेट रिफ्रेश करणारा रीड पाथ तपासा. कायमस्वरूपी स्टेटसना मॅन्युअल बदल आवश्यक असतात.

---

## मॉडेल अनुपलब्धतेची पुष्टी केली

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` डीफॉल्टनुसार बंद आहे आणि रीस्टार्ट न करता सक्षम केले जाऊ शकते. हे पर्सिस्टेड, सिंगल-की OpenAI कनेक्शन्स आणि व्हेरिफाय करण्यायोग्य अपस्ट्रीम चॅट-कम्प्लिशन्स किंवा रिस्पॉन्स एंडपॉइंटसह सुसंगत कनेक्शन्सना लागू होते. स्पष्ट HTTP 404 ने अपस्ट्रीमला पाठवलेले अचूक मॉडेल ओळखणे आवश्यक आहे. 24 तासांच्या आत दोन स्वतंत्र विनंत्या त्या कनेक्शन, पुनरावृत्ती, एंडपॉइंट आणि मॉडेलच्या अनुपस्थितीची पुष्टी करतात. दुसऱ्या निरीक्षणानंतर ३० दिवसांनी पुष्टीकरण कालबाह्य होते. समान कार्यक्षेत्रासाठी स्वीकारण्यात आलेला यशस्वी प्रतिसाद तो साफ करतो आणि क्रेडेन्शियल किंवा एंडपॉइंट बदल अद्ययावत कनेक्शनला नवीन पुनरावृत्ती देतात. प्रोब अजूनही मॉडेल तपासू शकतात, आणि त्यांचे अपयश पुष्टीकरणासाठी योगदान देत नाहीत.

रूटिंग पुष्टी केलेले लक्ष्य वगळते आणि तरीही दुसरे कनेक्शन किंवा कॉम्बो लक्ष्य निवडू शकते. पुष्टी केलेल्या अनुपस्थितीमुळे कोणतेही लक्ष्य पात्र राहिल्यास, थेट चॅट `404 model_not_found` परत करतो. एक्सपायरी कधीही क्लायंट-फेसिंग `Retry-After` पुरवत नाही. कॅटलॉग दृश्यमानता आणि सामान्य कूलडाउन स्वतंत्रपणे व्यवस्थापित केले जातात.

<a id="runtime-state--agent-quick-reference"></a>

## रनटाइम स्टेट — एजंट द्रुत संदर्भ

> `AGENTS.md` → "रेजिलियन्स रनटाइम स्टेट" (PR #12743) वरून शब्दशः हलवले आहे त्यामुळे एजंट मार्गदर्शक 40k संदर्भ बजेट अंतर्गत राहील. हे वरील विभागांचे घनरूप, एजंट-फेसिंग दृश्य आहे; क्रमांकित विभाग पूर्ण संदर्भ राहतात.

OmniRoute मध्ये तीन संबंधित परंतु वेगळ्या तात्पुरत्या-अयशस्वी यंत्रणा आहेत. रूटिंग वर्तन डीबग करताना त्यांची व्याप्ती वेगळी ठेवा. एका दृष्टीक्षेपात नकाशासाठी [3-लेयर लवचिकता आकृती](../diagrams/exported/resilience-3layers.svg) (स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) पहा.

### प्रदाता सर्किट ब्रेकर

**व्याप्ती** : संपूर्ण प्रदाता, उदा. `glm`, `openai`, `anthropic`.

**उद्देश** : upstream/service स्तरावर वारंवार अयशस्वी होणाऱ्या प्रदात्याकडे रहदारी पाठवणे थांबवा, त्यामुळे एक अस्वस्थ प्रदाता प्रत्येक विनंती कमी करत नाही.

**अंमलबजावणी** :

- मुख्य वर्ग: `src/shared/utils/circuitBreaker.ts`
- चॅट gate/execution वायरिंग: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- रनटाइम स्थिती API: `src/app/api/monitoring/health/route.ts`
- शेअर केलेले रॅपर्स: `open-sse/services/accountFallback.ts`
- कायम राज्य सारणी: `domain_circuit_breakers`

**राज्ये** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: सामान्य रहदारीला परवानगी आहे.
- `DEGRADED`: लवकर-चेतावणी बँड — अपयशांनी डिग्रेडेशन थ्रेशोल्ड ओलांडला आहे परंतु अद्याप ब्रेकर थ्रेशोल्ड नाही; वाहतूक अजूनही वाहते, डॅशबोर्ड चेतावणी दर्शवतात. वैध कनेक्शन चाचणी किंवा नवीन अपयश नसलेली शांत विंडो ती `CLOSED` वर परत करते (`docs/architecture/RESILIENCE_GUIDE.md` कडे विंडो आहे).
- `OPEN`: प्रदाता तात्पुरते अवरोधित आहे; कॉलरला प्रदाता-सर्किट-ओपन प्रतिसाद मिळतो किंवा कॉम्बो रूटिंग वगळून दुसऱ्या लक्ष्याकडे जाते.
- `HALF_OPEN`: रीसेट कालबाह्य झाले आहे; चौकशी विनंतीला परवानगी द्या. यश ब्रेकर बंद करते, अपयश पुन्हा उघडते.

**डीफॉल्ट** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` मध्ये `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` मध्ये `src/sse/handlers/chatHelpers.ts` द्वारे सेवन केले जाते). संपूर्ण-प्रदाता ब्रेकर `circuitBreakerThreshold` / `circuitBreakerReset` वर चालतो:

| प्रोफाइल | येथे degrades | (`circuitBreakerThreshold`) वाजता उघडते | रीसेट करा (`circuitBreakerReset`) |
| ------- | ----------: | -------------------------------------: | -------------------------------: |
| OAuth   |         `5` |                                    `8` |                            `60s` |
| API की  |         `7` |                                   `12` |                            `30s` |

एक `local` प्रोफाइल (`2` अपयश / `15s`) देखील `PROVIDER_PROFILES` मध्ये अस्तित्वात आहे, परंतु ते ब्रेकरमध्ये वायर्ड केलेले नाही: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) फक्त `oauth` किंवा `apikey` स्वीकारते आणि `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) त्या दोनपैकी एक परत करते (नोंदणीकृत नसलेल्या प्रदात्यांना `apikey` मिळते).

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) आणि `providerCooldownMs` (5/10/1 min) — OAuth/API key/local व्याख्या देखील करते, जेथे स्थानिक मूल्ये वरीलप्रमाणेच कारणास्तव जड असतात: या शक्ती** ऑप्ट-इन ग्लोबल प्रोव्हायडर कूलडाउनचे विंडो गेट** (`PROVIDER_COOLDOWN_ENABLED`, डीफॉल्ट बंद) — `open-sse/services/providerCooldownTracker.ts` मधील प्रदाता-स्तरीय एंट्री केवळ `providerFailureWindowMs` मध्ये `providerFailureThreshold` अयशस्वी झाल्यानंतर कूलिंग म्हणून मोजली जाते आणि नंतर `providerCooldownMs` साठी थंड होते. ते थेट ब्रेकरचे थ्रेशोल्ड NOT आहेत — त्यांना ब्रेकरच्या वर्तनाची अपेक्षा करत नाहीत. प्रत्येक डीफॉल्ट `OMNIROUTE_PROVIDER_BREAKER_*` आणि `OMNIROUTE_CIRCUIT_BREAKER_*` env vars द्वारे ओव्हररिडेबल आहे; रनटाइम-अचूक संदर्भ सारणी `docs/architecture/RESILIENCE_GUIDE.md` मध्ये राहते.

फक्त प्रदाता-स्तरीय अपयश स्थितींनी प्रदाता ब्रेकरला ट्रिप केले पाहिजे:

```ts
(408, 500, 502, 503, 504);
```

बहुतेक `401`, `403`, किंवा `429` प्रकरणांसारख्या सामान्य account/key/model त्रुटींसाठी संपूर्ण-प्रदाता ब्रेकर ट्रिप करू नका. ते सहसा कनेक्शन कूलडाउन किंवा मॉडेल लॉकआउटशी संबंधित असतात. जेनेरिक API-की प्रदाता `403` हे टर्मिनल provider/account त्रुटी म्हणून वर्गीकृत केल्याशिवाय पुनर्प्राप्त करण्यायोग्य असावे.

ब्रेकर आळशी पुनर्प्राप्ती वापरतो, पार्श्वभूमी टाइमर नाही. `OPEN` कालबाह्य झाल्यावर, `getStatus()`, `canExecute()`, आणि `getRetryAfterMs()` सारखे वाचन `HALF_OPEN` वर स्टेट रिफ्रेश करते, त्यामुळे डॅशबोर्ड आणि कॉम्बो उमेदवार बिल्डर्स कालबाह्य प्रदात्याला कायमचे वगळत नाहीत.

### कनेक्शन Cooldown

**व्याप्ती** : एक प्रदाता connection/account/key.

**उद्देश** : त्याच प्रदात्यासाठी विनंत्या देणे सुरू ठेवण्यासाठी इतर कनेक्शनला परवानगी देताना एक खराब key/account तात्पुरता वगळा.

**अंमलबजावणी** :

- Write/update मार्ग: `src/sse/services/auth.ts::markAccountUnavailable()`
- खाते selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- कूलडाउन गणना: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिंग्ज: `src/lib/resilience/settings.ts`

प्रदाता कनेक्शनवरील महत्त्वाचे फील्ड:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

खाते निवडीदरम्यान, कनेक्शन वगळले जाते जेव्हा:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns देखील आळशी आहेत: `rateLimitedUntil` भूतकाळात असताना, कनेक्शन पुन्हा पात्र होते. यशस्वी वापरावर, `clearAccountError()` `testStatus`, `rateLimitedUntil`, त्रुटी फील्ड आणि `backoffLevel` साफ करते.

डीफॉल्ट कनेक्शन कूलडाउन वर्तन:

- OAuth बेस कूलडाउन: `5s`.
- API-की बेस कूलडाउन: `3s`.
- API-की `429` उपलब्ध असताना अपस्ट्रीम पुन्हा प्रयत्न करण्याच्या सूचनांना प्राधान्य दिले पाहिजे (`Retry-After`, हेडर रीसेट करा किंवा पार्स करण्यायोग्य रीसेट मजकूर).
- वारंवार पुनर्प्राप्त करण्यायोग्य अपयश घातांकीय बॅकऑफ वापरतात:

```ts
baseCooldownMs * 2 ** failureIndex;
```

अँटी-थंडरिंग-हर्ड गार्ड एकाच कनेक्शनवर वारंवार कूलडाउन वाढवण्यापासून किंवा `backoffLevel` दुहेरी वाढवण्यापासून समवर्ती अपयश प्रतिबंधित करतो.

टर्मिनल राज्ये कूलडाउन नाहीत. `banned`, `expired` (जे `EXPIRED_RETRY_MAX` द्वारे N बाउंड केलेले पुन: प्रयत्न केल्यानंतरच टर्मिनल बनते), आणि credentials/settings बदलेपर्यंत किंवा ऑपरेटर त्यांना रीसेट करेपर्यंत `credits_exhausted` अनुपलब्ध राहण्याचा हेतू आहे. क्षणिक कूलडाउन स्थितीसह टर्मिनल स्थिती अधिलिखित करू नका.

### मॉडेल लॉकआउट

**व्याप्ती** : प्रदाता + कनेक्शन + मॉडेल.

**उद्देश** : फक्त एक मॉडेल अनुपलब्ध असताना किंवा त्या कनेक्शनसाठी कोटा-मर्यादित असताना संपूर्ण कनेक्शन अक्षम करणे टाळा.

उदाहरणे:

- प्रति-मॉडेल कोटा प्रदाता `429` परत करत आहेत.
- एका हरवलेल्या मॉडेलसाठी `404` परत करणारे स्थानिक प्रदाते.
- प्रदाता-विशिष्ट mode/model परवानगी अयशस्वी जसे की निवडलेले Grok मोड.

मॉडेल लॉकआउट `open-sse/services/accountFallback.ts` मध्ये राहतो आणि तेच कनेक्शन इतर मॉडेलना सेवा देत राहते.

### डीबगिंग मार्गदर्शन

- प्रदात्यासाठी सर्व की वगळल्या गेल्या असल्यास, प्रदाता ब्रेकर स्थिती आणि प्रत्येक कनेक्शनचे `rateLimitedUntil`/`testStatus` दोन्ही तपासा.
- रीसेट विंडोनंतर प्रदाता कायमचा वगळलेला दिसत असल्यास, कोड `getStatus()`/`canExecute()` वापरण्याऐवजी raw `state` वाचत आहे का ते तपासा.
- जर एक प्रदाता की अयशस्वी झाली परंतु इतरांनी कार्य केले तर, प्रदाता ब्रेकरपेक्षा कनेक्शन कूलडाउनला प्राधान्य द्या.
- फक्त एक मॉडेल अयशस्वी झाल्यास, कनेक्शन कूलडाउनपेक्षा मॉडेल लॉकआउटला प्राधान्य द्या.
- जर एखाद्या राज्याने स्वत: ची पुनर्प्राप्ती केली असेल, तर त्यात भविष्यातील timestamp/reset कालबाह्य आणि कालबाह्य स्थिती रीफ्रेश करणारा वाचन मार्ग असावा. कायमस्वरूपी स्थितींसाठी मॅन्युअल क्रेडेन्शियल किंवा कॉन्फिगरेशन बदल आवश्यक आहेत.

---

## TLS फिंगरप्रिंटिंग आणि स्टेल्थ

प्रोव्हायडर-विशिष्ट स्टेल्थ (JA3/JA4, CCH, ऑबफस्केशन) स्वतंत्रपणे दस्तऐवजीकृत आहे — `docs/security/STEALTH_GUIDE.md` पहा (git; `/docs` मध्ये कंपाइल केलेले नाही).

---

## रेझिलियन्स चाचणी (फेज 8 · ब्लॉक C)

रेझिलियन्स लॉजिकसाठीच्या युनिट टेस्ट्सच्या पलीकडे, तीन चाचण्या खऱ्या ताण/अपयश परिस्थितींखाली रनटाइमची कसोटी तपासतात (सर्व इंटिग्रेशन/नाइटली — त्यापैकी कोणतीही PR ब्लॉक करत नाही):

| चाचणी   | काय                                                                                                                                                                           | चालवा                                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| केऑस     | फेक-अपस्ट्रीम नोड खरी लेटन्सी/रीसेट/टाइमआउट/503 इंजेक्ट करतो; सर्किट ब्रेकर उघडतो/पुनर्प्राप्त होतो आणि `checkFallbackError` 503 ला रिकव्हर करण्यायोग्य फॉलबॅक म्हणून वर्गीकृत करते याची पडताळणी करतो. | `RUN_CHAOS_INT=1 npm run test:chaos`    |
| हीप-वाढ | `--expose-gc` अंतर्गत प्रत्येक `createSSEStream` साठी ~500 स्ट्रीम्स; हीप मर्यादेच्या पलीकडे वाढल्यास अयशस्वी होते (OOM गार्ड #3069).                                                         | `npm run test:heap`                     |
| k6 सोक  | `/api/monitoring/health` विरुद्ध सातत्यपूर्ण लोड; p95/एरर थ्रेशहोल्ड्स.                                                                                                                | `k6 run tests/load/k6-soak.js` (नाइटली) |

`.github/workflows/nightly-resilience.yml` (cron + डिस्पॅच) द्वारे ऑर्केस्ट्रेट केलेले. डीफॉल्ट `test:integration` मध्ये, केऑस आणि हीप स्वतः-स्किप करतात (`RUN_CHAOS_INT`/`--expose-gc` शिवाय).

---

## आणखी पहा

- [आर्किटेक्चर मार्गदर्शक](./ARCHITECTURE.md) — सिस्टम आर्किटेक्चर आणि अंतर्गत बाबी
- [वापरकर्ता मार्गदर्शक](../guides/USER_GUIDE.md) — प्रोव्हायडर्स, कॉम्बो, CLI इंटिग्रेशन
- [ऑटो-कॉम्बो इंजिन](../routing/AUTO-COMBO.md) — 16-फॅक्टर स्कोअरिंग, मोड पॅक्स
