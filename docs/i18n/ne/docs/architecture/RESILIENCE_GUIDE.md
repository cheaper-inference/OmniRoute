# Resilience Guide (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute तीन अलग तर सम्बन्धित लचिलोपन संयन्त्रहरू छन्। प्रत्येकको फरक दायरा र उद्देश्य छ। राउटिङ व्यवहार डिबग गर्दा तिनीहरूलाई अलग राख्नुहोस्।

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **लचिलोपन टगलहरूको लागि Env-vs-ड्यासबोर्ड प्राथमिकता।** वातावरण — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ले _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) लाई मात्र आपूर्ति गर्दछ। एक बुलियन `resilienceSettings` (ड्यासबोर्ड →** सेटिङहरू → लचिलोपन** / `PATCH /api/resilience`, `key_value` मा भण्डारण गरिएको ) env मानमा जित्छ: सामान्यीकरण (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ले भण्डारण गरिएको बुलियनलाई राख्छ जब कुनै अवस्थित हुन्छ। डिप्लोयमेन्टमा `true` मा यस्तो env var सेट गर्दै जहाँ ड्यासबोर्डले पहिले नै `false` बचत गरेको छ त्यसैले — टगललाई फ्लिप गर्न केही परिवर्तन गर्दैन।** सेटिङ्हरू → लचिलोपन** (वा भण्डारण क्षेत्र खाली गर्नुहोस्) यसको सट्टा।

## 1. प्रदायक सर्किट ब्रेकर

**दायरा:** सम्पूर्ण प्रदायक (जस्तै, `glm`, `openai`, `anthropic`)।

**उद्देश्य:** upstream/service स्तरमा बारम्बार असफल हुने प्रदायकलाई ट्राफिक पठाउन रोक्नुहोस्।

**कार्यान्वयन:**

- कोर कक्षा: `src/shared/utils/circuitBreaker.ts`
- तार: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- स्थिति API: `GET /api/monitoring/health`
- API रिसेट गर्नुहोस्: `POST /api/resilience/reset`
- र्यापरहरू: `open-sse/services/accountFallback.ts`
- DB तालिका: `domain_circuit_breakers`

**राज्यहरू:**

- `CLOSED` — सामान्य यातायात अनुमति छ
- `DEGRADED` — ट्राफिक अझै पनि अनुमति छ, तर उन्नत प्रदायक विफलताहरू ट्र्याक गरिँदैछ; पर्याप्त सफलताहरूमा, वैध जडान परीक्षणमा, वा पछिल्लो असफलता प्रकारको लागि सबैभन्दा लामो `OPEN` होल्ड पछि (यसको `cooldownByKind` मान, अन्यथा `resetTimeout`, × `maxBackoffMultiplier`, कम्तिमा एउटा कूलडाउन) बिना नयाँ असफलतामा `CLOSED` मा फर्किन्छ।
- `OPEN` — प्रदायक अस्थायी रूपमा अवरुद्ध; कम्बो राउटिङले यसलाई छोड्छ
- `HALF_OPEN` — रिसेट समय समाप्त भयो; छानबिन अनुरोधलाई अनुमति दिइएको छ

**कन्फिगर योग्य पूर्वनिर्धारितहरू (`open-sse/config/constants.ts`, ड्यासबोर्ड → सेटिङहरू → लचिलोपनमा प्रकट गरिएको ):**

| कक्षा     | मा अपमानित | मा खुल्छ  | टाइमआउट रिसेट गर्नुहोस् |
| -------- | ---------- | ------- | ------------------- |
| OAuth    | 5 असफल     | 8 असफल  | ६० को दशक           |
| API-कुञ्जी | 7 असफल     | 12 असफल | ३० सेकेन्ड             |

`degradationThreshold` नियन्त्रण गर्छ जब प्रदायकले `DEGRADED` मा प्रवेश गर्छ; `failureThreshold` नियन्त्रण गर्छ जब यो खुल्छ र छोडिन्छ। `PROVIDER_PROFILES.local` (2 विफलता / 15s) `open-sse/config/constants.ts` मा परिभाषित गरिएको छ तर** अझै तार छैन** : `getProviderCategory()` `oauth` वा `apikey` मात्र फर्काउँछ, त्यसैले स्थानीय प्रदायकहरूले OAuth वा API-कुञ्जी प्रोफाइल प्रयोग गर्छन्।

**यात्रा कोडहरू:** केवल प्रदायक-स्तर स्थिति `[408, 500, 502, 503, 504]`। खाता-स्तर त्रुटिहरूको लागि NOT यात्रा गर्नुहोस् (धेरै 401/403/429 — ती कूलडाउन वा लकआउटसँग सम्बन्धित छन्)।

**अल्छी रिकभरी:** जब `OPEN` म्याद सकिन्छ, `getStatus()`, `canExecute()`, `getRetryAfterMs()` रिफ्रेस स्थिति `HALF_OPEN` मा। उही पढाइ (र अर्को असफलता) एक बासी `DEGRADED` `CLOSED` मा क्षय गर्छ। कुनै पृष्ठभूमि टाइमर आवश्यक छैन।

---

### अप्ट-इन ग्लोबल प्रदायक कूलडाउन (विन्डो गेट)

चौथो,** अप्ट-इन** तह (`PROVIDER_COOLDOWN_ENABLED`, पूर्वनिर्धारित** बन्द** ) `open-sse/services/providerCooldownTracker.ts` मा असफल प्रदायकहरूको क्रस-अनुरोध मेमोरी राख्छ, कम्बो लक्ष्य रिजोल्युसनद्वारा परामर्श लिइन्छ त्यसैले लगातार कम्बो अनुरोधहरूले भर्खरै असफल भएको प्रदायकलाई पुन: हिड्न रोक्छ। प्रदायक-स्तर प्रविष्टिहरूले `PROVIDER_PROFILES` विन्डो गेटलाई सम्मान गर्दछ:

| प्रोफाइल  | यात्रा पछि (`providerFailureThreshold`) | भित्र (`providerFailureWindowMs`) | (`providerCooldownMs`) को लागि चिसो |
| -------- | -------------------------------------: | -------------------------------: | ----------------------------------: |
| OAuth    |                                   `10` |                          `15min` |                              `5min` |
| API कुञ्जी |                                   `15` |                          `30min` |                             `10min` |

थ्रेसहोल्ड मुनि प्रदायक छ** होइन** चिसो मानिन्छ; सफलताले सञ्झ्याल खाली गर्दछ। जडान-स्तर प्रविष्टिहरू (`provider:connectionId`) को सट्टा घातांक `minRetryCooldownMs → maxRetryCooldownMs` ब्याकअफ राख्नुहोस्। ओभरराइडहरू: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`। रिग्रेसन गार्ड: `tests/unit/provider-cooldown-window-gate.test.ts`।

## 2. जडान कूलडाउन

**दायरा:** एकल प्रदायक connection/account/key.

**उद्देश्य:** एउटै प्रदायकका लागि अन्य जडानहरू सेवा गरिरहँदा एउटा खराब कुञ्जी छोड्नुहोस्।

**कार्यान्वयन:**

- अनुपलब्ध चिन्ह लगाउनुहोस्: `src/sse/services/auth.ts::markAccountUnavailable()`
- चयन: एउटै फाइलमा `getProviderCredentials*`
- कूलडाउन क्याल्क: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिङहरू: `src/lib/resilience/settings.ts`

**प्रति जडान क्षेत्रहरू:**

- कूलडाउनको म्याद समाप्त नभएसम्म `rateLimitedUntil` — टाइमस्ट्याम्प
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — घातीय ब्याकअफ काउन्टर

**पूर्वनिर्धारित कूलडाउनहरू:**

- OAuth आधार: 5s
- API-कुञ्जी आधार: 3s
- API-key 429: upstream `Retry-After` /reset headers/parseable रिसेट पाठ मनपर्छ
- ब्याकअफ: `baseCooldownMs * 2 ** failureIndex`

**प्रति-प्रदायक पुन: प्रयास ढिलाइ।** प्रदायक विवरण पृष्ठमा एक छ** ढिलाइ पुन: प्रयास गर्नुहोस्** चयन गर्नुहोस् (स्वतः, 15 सेकेन्ड सम्म 1 घन्टा सम्म)। यसले `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1-21600, `PATCH /api/resilience` मार्फत) बचत गर्छ। जब दर-सीमा त्रुटिले कुनै अपस्ट्रीम पुन: प्रयास सङ्केत गर्दैन, त्यो मानले प्रदायकको लागि स्केल गरिएको ब्याकअफलाई प्रतिस्थापन गर्छ र `backoffLevel` लाई 0 (`open-sse/services/rotationConfig.ts::overrideFor`) मा रिसेट गर्छ। दर-सीमित त्रुटिको लागि प्राथमिकता, सबैभन्दा पहिले: अपस्ट्रीम पुन: प्रयास सङ्केत, त्यसपछि प्रति-जडान `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, त्यसपछि प्रति-प्रदायक पुन: प्रयास विलम्ब, त्यसपछि env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, त्यसपछि स्केल गरिएको ब्याकअफ। स्वतः फिल्ड हटाउँछ। यसले दर-सीमा कारणलाई मात्र असर गर्छ, कहिले पनि टर्मिनल अवस्थाहरूमा हुँदैन।

**प्रति प्रदायक आन्तरिक `Retry-After` छत।** एक वैकल्पिक `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (पूर्णांक, 1–2592000, `PATCH /api/resilience`, पूर्वनिर्धारित रूपमा खाली) ले अपस्ट्रीम `Retry-After` हेडरबाट आउने NEW आन्तरिक पर्खाइलाई बाउन्ड गर्दछ: `checkFallbackError()` मा connection/model कूलडाउन, स्ट्रिमिङ र गैर-स्ट्रिमिङ त्रुटि मार्गहरूद्वारा पढिएको आन्तरिक प्रतीक्षा), the `internalRetryAfterMs`-the Codex कूलडाउन। यसले `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) को रूपमा प्रभावकारी प्रोफाइलमा समाधान गर्दछ। नियम:

- सेटिङ् सुरक्षित गरिसकेपछि मात्र बनाइएका पर्खाइहरू क्याप हुन्छन्; पहिले नै भण्डार गरिएको कूलडाउनहरू तिनीहरूको मूल समयमा समाप्त हुन्छ।
- छत सेटको साथ, `Retry-After` कडाईका साथ पढिन्छ: सकारात्मक पूर्ण सेकेन्ड वा भविष्यको HTTP मिति। `60junk`, `-1`, `0`, `1.5` र म्याद सकिएको मितिहरू खारेज गरिन्छ, र एक मान्य `X-RateLimit-Reset` अझै पनि यसको मूल अवधिको साथ लागू हुन्छ (यो कहिले पनि क्याप गरिएको छैन)।
- स्पष्ट नियम कूलडाउनहरू, दैनिक (TPD), साप्ताहिक र सत्र कोटा मार्गहरू, शरीर/`RetryInfo` संकेतहरू र सिंथेटिक गेटवे रिस्टेटमेन्टले आफ्नै समयसीमा राख्छ।
- ग्राहकहरूलाई फिर्ता पठाइएको `Retry-After` स्ट्रिमिङ र गैर-स्ट्रिमिङ त्रुटिहरू समान रूपमा, यो सेटिङद्वारा क्याप गरिएको छैन, स्ट्रिमिङ र गैर-स्ट्रिमिङ त्रुटिहरू: यो अपस्ट्रीमले पठाएको रूपमा रहन्छ, केवल `CLIENT_RETRY_AFTER_MAX_SECONDS` को अधीनमा।
- कुनै मूल्य नभएको प्रदायकले अघिल्लो व्यवहारलाई ठीक राख्छ। त्यहाँ कुनै सुविधा झण्डा छैन।

**गर्जन विरोधी बथान गार्ड:** समवर्ती विफलताहरूलाई अति-विस्तारित कूलडाउन वा डबल-वृद्धि `backoffLevel` बाट रोक्छ।

**Concurrency-limit 429s ले ब्याकअफ सीढी चढ्दैन।** एक `429` जसको शरीरले समवर्ती सीमा रिपोर्ट गर्दछ ("धेरै समवर्ती अनुरोधहरू", "समस्या सीमा", "समानान्तर अनुरोध सीमा", GLM `并发数过高`) भनेको खाता स्वस्थ तर व्यस्त छ। `checkFallbackError()` कारण `concurrency_limited` फर्काउँछ : अब अर्को जडानमा असफल हुनुहोस्, यसलाई निश्चित `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) वा अपस्ट्रिम पुन: प्रयास सङ्केतको लागि चिसो गर्नुहोस्, `backoffLevel` अपरिवर्तित राख्नुहोस्, र `skipProviderBreaker` सेट गर्नुहोस्। स्पष्ट कोटा निकाय अझै पनि जित्छ, त्यसैले कोटा ढाँचासँग मिल्ने निकाय पनि कोटा निर्णय रहन्छ। पत्ता लगाउने: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; फैसला: `open-sse/services/accountFallback/concurrencyLimit429.ts`। `classify429()` (ब्रेकरको `FailureKind`) अपरिवर्तित छ र अझै पनि यी निकायहरूको लागि `rate_limit` पढ्छ।

**स्ट्रिम सामग्री स्टलहरूले खाता चिसो गर्दैनन्।** जब सामग्री-स्टल वाचडग (`open-sse/utils/streamHandler.ts`) ले स्ट्रिममा छोड्छ जुन समयमा कुनै मोडेल आउटपुट पठाइएको छैन, `markAccountUnavailable()` जडानमा त्रुटि रेकर्ड गर्दछ तर कुनै कूलडाउन सेट गर्दैन: स्टल त्यो अनुरोधसँग सम्बन्धित छ, प्राय: कुनै आउटपुट बिना लामो तर्कको मोड। अपरेटरहरूले `resilienceSettings.streamStallCooldown.enabled` (पूर्वनिर्धारित `false`) को साथ अप्ट इन गर्न सक्छन्।

**`p2c` खाता चयनको लागि अप्ट-इन विलम्बता संकेत।** प्रत्येक पठाइएको प्रयासले यसको समय-देखि-पहिलो-बाइट र परिणाम प्रति जडान (र प्रति जडान + मोडेल) इन-मेमोरी रोलिङ विन्डोमा रेकर्ड गर्दछ: अन्तिम 20 नमूनाहरू 15 मिनेट भित्र (`open-sse/services/connectionLatencyTracker.ts`, `src/sse/handlers/chatHelpers.ts` मा `safeLogEvents()` बाट रेकर्ड गरिएको)। जब `resilienceSettings.p2cLatency.weight` `0` भन्दा माथि हुन्छ (दायरा 0-20, पूर्वनिर्धारित `0` = बन्द), `src/sse/services/auth.ts` मा `compareP2CConnections()` जोडीको प्रत्येक उम्मेद्वारलाई `weight` अंकहरू थप्छ। यसको आधा छिटो उम्मेद्वारको अनुपातको रूपमा विलम्बताबाट आउँछ (दोगुना ढिलोले पूरा आधा लिन्छ) र आधा रोलिङ त्रुटि दरबाट। दुबै उम्मेद्वारहरूसँग कम्तिमा 3 नमूनाहरू भएमा मात्र यो शब्द लागू हुन्छ, त्यसैले नयाँ खाताहरू दण्डित हुँदैनन्, र यसको छत कोटा-ब्लक गरिएको र कोटा-निकालिएको दण्डभन्दा तल रहन्छ। त्यो नियमको अर्थ हो कि ढिलो खाताले कहिल्यै प्रयास नगरिएको एकको विरुद्ध जित्ने सम्बन्ध कायम राख्छ, त्यसैले प्रयास नगरिएकोले कहिल्यै आफ्नो पहिलो नमूनाहरू प्राप्त गर्दैन। `p2cLatency.oneSidedFloorMs` (दायरा 0-600000, पूर्वनिर्धारित `0` = off) एक-पक्षीय तुलनामा अप्ट गर्दछ: जब केवल एक उम्मेद्वारले 3 नमूनाहरू छन्, यदि यसको औसत TTFB भुइँ भन्दा माथि छ भने, भुइँको विरुद्ध मापन (दोब्बर भुइँले पूरा आधा लिन्छ), साथै यसको त्रुटि-दर आधा। अपरिचित उम्मेदवारलाई कहिल्यै दण्डित हुँदैन। यसले आफ्नै कुनै सर्किट थप्दैन: असफल खाताहरू अझै पनि कूलडाउन, लकआउट र ब्रेकर तहहरूद्वारा ह्यान्डल हुन्छन्। यसलाई `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, वा `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` एकतर्फी भुइँ थप्नको लागि सेट गर्नुहोस्।

**तर्क फ्रेमहरू सामग्री-स्टल बजेट पुन: सुरु गर्नुहोस्।** तर्क मोडेलले आफ्नो पहिलो देखिने टोकन अघि मिनेटको लागि सोच्न सक्छ: Claude स्ट्रिम `thinking_delta` फ्रेमहरू जसको सोच पाठ खाली हुन सक्छ, र Responses API ले एक पछि अर्को तर्क वस्तु स्ट्रिम गर्दछ। `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ले यी फ्रेमहरू पहिचान गर्छ, र वाचडगले पालो रद्द गर्नुको सट्टा प्रत्येकमा आफ्नो बजेट पुन: सुरु गर्छ। तिनीहरू अझै पनि मोडेल आउटपुट छैनन्, त्यसैले तर्कको साथ मात्र समाप्त हुने पालो अझै पनि खाली रूपमा रिपोर्ट गरिएको छ, र एउटा पालो जसले तर्कलाई रोक्छ र केवल मुटुको धड्कन पठाउँछ भने अझै पनि वाचडगलाई यात्रा गर्दछ।

Kiro को बाइनरी `reasoningContentEvent` फ्रेमहरू गैर-खाली हस्ताक्षरको साथ एक खाली `reasoning_content` डेल्टाको रूपमा कार्यकारी मार्फत यस तर्क गतिविधिलाई सुरक्षित गर्दछ। हस्ताक्षर फर्वार्ड गरिएको छैन। मेटाडेटा, अपूर्ण फ्रेमहरू र खाली हस्ताक्षरहरूले सामग्री बजेट पुन: सुरु गर्दैन; स्वतन्त्र सक्रिय-स्ट्रिम टाइमआउट र ग्राहक रद्द अझै पनि लागू हुन्छ (`open-sse/executors/kiro/reasoning.ts`)।

**टर्मिनल अवस्थाहरू (NOT cooldowns):**

- `banned` — प्रतिबन्धित-कीवर्ड / खाता-प्रतिबन्ध पत्ता लगाउने ( [BAN_DETECTION](../security/BAN_DETECTION.md) हेर्नुहोस्) द्वारा सेट गरिएको छ। अपस्ट्रीम प्रति-अनुरोध अस्वीकारहरू (`request_rejected`, जस्तै Anthropic OAuth 403 "अनुरोध अनुमति छैन") यसलाई कहिले पनि सेट नगर्नुहोस्: तिनीहरू प्रति जडान र मोडेल गणना गरिन्छन् र `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) मा बढ्दो कूलडाउन क्याप गरी त्यो मोडेललाई रोटेशनबाट बाहिर लैजान्छ, वा कुनै मोडेल — `open-sse/services/requestRejectedStreak.ts` थाहा नभएको बेला जडानलाई चिसो पार्छ।
- `expired` (बाउन्डेड पुन: प्रयास पछि टर्मिनलमा ट्रान्जिसनहरू — `EXPIRED_RETRY_MAX = 3` घातांक ब्याकअफ — सँग हुन्छ त्यसैले खाता स्थायी रूपमा निष्क्रिय हुनु अघि क्षणिक OAuth त्रुटिहरू आफैं निको हुन सक्छन्)
- `credits_exhausted`

यी प्रमाणहरू परिवर्तन नभएसम्म वा अपरेटरले तिनीहरूलाई रिसेट नगरेसम्म कायम रहन्छ। क्षणिक कूलडाउन अवस्थाको साथ टर्मिनल अवस्थाहरू अधिलेखन नगर्नुहोस्।

**अल्छी रिकभरी:** जब `rateLimitedUntil` बितिसकेको छ, जडान फेरि योग्य हुन्छ। सफल प्रयोगमा, `clearAccountError()` सबै त्रुटि क्षेत्रहरू खाली गर्दछ।

### प्रति-जडान कूलिङ अप्ट-आउट (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` प्रत्येक क्षणिक विफलता मार्फत जडान राउटेबल राख्छ। त्रुटि अझै पनि रेकर्ड गरिएको छ (`lastError`, `errorCode`), तर:

- निरन्तर चिसोपन कहिल्यै टाँस्दैन: `src/lib/db/providers.ts` मा `buildMergedConnectionUpdate()` ले भविष्यको `rateLimitedUntil`, एक क्षणिक `testStatus` (`unavailable` / `rate_limited`) र `backoffLevel` मार्फत `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), जुनसुकै लेखकले तिनीहरूलाई उत्पादन गर्छ; `setConnectionRateLimitUntil()` एक नो-अप हो;
- झण्डा सक्षम गर्नाले पहिले नै कायम रहेको कुरा सफा गर्छ, र `clearCoolingForOptedOutConnections()` स्टार्टअपमा त्यस्ता पङ्क्तिहरू स्वीप गर्दछ;
- मोडेल तालाबन्दीहरू (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex चाइल्ड (codex/spark) कूलडाउनहरू, जडान-स्कोप गरिएको सर्किट ब्रेकर, कम्बो प्रति-कनेक्सन कूलडाउन ट्र्याकर, खाता सेमाफोर ब्लक र दर-सीमा प्रबन्धकको अपस्ट्रीम पजहरू सबै पढ्नुहोस् `isConnectionCoolingDisabled()` `src/lib/db/providers/rateLimit.ts`)।

टर्मिनल राज्यहरू (`banned`, `expired`, `credits_exhausted`, `deactivated`) ले अझै पनि जडान बाहिर लैजान्छ, र त्यसैगरी Claude "अतिरिक्त उपयोगलाई रोक्छ" खर्च गार्ड (`lastErrorSource: "extra_usage"`), जुन कूलिङको सट्टा अपरेटर नीति हो। प्रदायक-विस्तृत संयन्त्रहरू (प्रदायक सर्किट ब्रेकर, प्रदायक कूलडाउन विन्डो) अप्रभावित छन्।

### Claude OAuth उपयोग पर्खाल: तल्लो प्राथमिकता लेन + सत्र-सीमा रिसेट

**दायरा:** एक Claude सदस्यता (OAuth) जडान। दुवै विशेषताहरू छन्** प्रति जडान अप्ट-इन** (जडान → Claude खण्ड → `lowPriorityMode` / `autoLimitReset` लाई `providerSpecificData` मा सम्पादन गर्नुहोस्, दुबै पूर्वनिर्धारित बन्द) र मिरर Claude Code को `/low-priority` र `/limit-reset` आदेशहरू (तार अनुबंध Claude Code 2.1.263 बाट कब्जा गरिएको)।

**कार्यान्वयन:**

- राज्य मेसिन + प्रतिक्रिया वर्गीकरण: `open-sse/services/claudeLowPriority.ts`
- status/claim ग्राहक रिसेट गर्नुहोस्: `open-sse/services/claudeLimitReset.ts`
- एक्जिक्युटर हुक (हेडर इन्जेक्सन + समान-खाता पुन: प्रयास): `open-sse/executors/base.ts::execute()`
- अप्ट-इन दृढता: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**ट्रिगर:** 5-घण्टा उपयोगको पर्खाल — a `429` जसको हेडरमा `anthropic-ratelimit-unified-status: rejected` हुन्छ र, जब खाता योग्य हुन्छ, `anthropic-ratelimit-unified-slow-offer: treatment`। त्यो पहिलो पर्खाल अघि केहि पठाइएको छैन 429; एकीकृत हेडर बिनाको बर्स्ट ४२९ सामान्य कूलडाउन पथमा जान्छ।

**तल्लो प्राथमिकता लेन** (`lowPriorityMode`):

- पर्खाल 429 मा कार्यकारीले प्रस्ताव स्वीकार गर्दछ र तुरुन्तै पुन: प्रयास गर्दछ** समान** `anthropic-usage-limit: slow` सँग खाता; लेन घोषित `anthropic-ratelimit-unified-reset` (+ 60s अनुग्रह) सम्म सक्रिय रहन्छ र त्यो विन्डोमा प्रत्येक अनुरोध हेडर बोक्छ। अवरोधित 429 कहिल्यै `handleChatCore` पुग्दैन, त्यसैले जडान हो** होइन** कूलडाउनमा राख्नुहोस् र टाढा घुमाइएको छैन।
- पछिका प्रतिक्रियाहरूमा`anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` लेन राख्नुहोस्; `slot_busy` (429) वा `529` सर्भरको `anthropic-ratelimit-unified-slow-retry-after` पर्खनुहोस् (पूर्वनिर्धारित 20s, क्ल्याम्प 5–600s, ± 30% jitter) र पुन: प्रयास गर्नुहोस्, `anthropic-ratelimit-unified-slow-max-wait` द्वारा बाउन्ड गरिएको (पूर्वनिर्धारित 20 मिनेट, क्ल्याम्प 1 मिनेट–6 h) — विगतमा र कूल अफ 10 मिनेटको अन्त्य हुन्छ। पुन: स्वीकृति। प्रतिक्षालाई अनुरोधको आफ्नै अपस्ट्रिम-स्टार्ट टाइमआउट (`resolveFetchStartTimeout`, 10 मिनेट पूर्वनिर्धारित रूपमा) माइनस 5 सेकेन्ड मार्जिनले पनि क्याप गरेको छ: त्यो क्याप बिना 20-मिनेटको पूर्वनिर्धारित अधिकतम-प्रतीक्षाले अनुरोधलाई जीवित राख्नेछ र निद्रा मिड-वेटलाई रद्द गरिनेछ, कूल `max_wait` को सट्टामा `TimeoutError`-endful +-off surfacing।
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-सञ्झ्याल रोलओभर, वा `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (जसले कुनै पनि स्थितिमा `extra_usage` को रूपमा समाप्त गर्दछ, किनकि भुक्तान ओभरेजले अब पर्खाललाई ढाक्छ) लेनको अन्त्य गर्नुहोस्; प्रतिक्रिया त्यसपछि सामान्य कूलडाउन मार्गमा बग्छ। `budget_exhausted` घोषणा गरिएको बजेट रिसेट नभएसम्म सम्झिन्छ (≤ 8 दिन)।
- पर्खाल जाँच कार्यकर्ताको आफ्नै 400-संचालित अन्तर-प्रयास पुन: प्रयासहरू पछि चल्छ (सन्दर्भ सम्पादन, thinking/effort क्ल्याम्पहरू, परम स्वत-लर्न), त्यसैले एक पर्खाल 429 जुन ती पुन: प्रयासहरू मध्ये एकमा मात्र सतहमा छ, अझै पनि कूलडाउन पथमा पुग्नुको सट्टा रोकिन्छ।
- राज्य प्रति जडान मेमोरी इन-मेमोरी छ (पुन: सुरु गर्दा पुन: स्वीकार गर्न एक अतिरिक्त पर्खाल 429 खर्च हुन्छ)।

**सत्र-सीमा रिसेट** (`autoLimitReset`, लेन अघि प्रयास गरे जब दुबै अन छन्):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ब्लक; जब `arm: "reset"` र `available: true`, `{ "program": "juniper_tide" }` सँग `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` बाट संगठन UUID, बुटस्ट्र्याप फलब्याक)।
- `result: reset|not_limited` → अनुरोध पूर्ण गतिमा पुन: प्रयास गरिएको छ (कुनै ढिलो हेडर छैन)। `already_used` / `not_offered` memoise `next_available_at` (पूर्वनिर्धारित एक हप्ता); कुनै पनि असफलता 15 मिनेट बन्द हुन्छ। रिसेट हप्तामा एक पटक हुन्छ र अझै पनि साप्ताहिक सीमा तिर गणना हुन्छ।

रिग्रेसन गार्डहरू: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`।

### स्वत: लागू बैंक रिसेटहरू

**दायरा:** Codex र Claude सदस्यता (OAuth) जडानहरू।** अप्ट-इन** : `bankedResetAutoApply` सेटिङ बन्द छ र पूर्वनिर्धारित रूपमा `dry-run` मोडमा छ (सेटिङहरू → AI → स्वत: लागू बैंक रिसेटहरू)।

**उद्देश्य:** प्रदायक सीमा पृष्ठमा "रिडिम" थिच्न अपरेटरको लागि पर्खनुको सट्टा, खाताले प्रयोगको पर्खालमा हिर्काउँदा बैंक रिसेटहरू आफैंमा खर्च गर्नुहोस्।

| क्रेडिट प्रकार (`creditTypes`) | के रिडिम गरिएको छ                     | जहाँ चल्छ                                         |
| --------------------------- | ------------------------------------ | ----------------------------------------------- |
| `codexCredits`              | Codex रिसेट क्रेडिट                     | पृष्ठभूमि कार्य, प्रत्येक 60 सेकेन्ड                      |
| `claudeCredits`             | Claude बैंक अनुदान (`GRANT` क्रेडिट)      | पृष्ठभूमि कार्य, प्रत्येक 60 सेकेन्ड                      |
| `claudeSessionReset`        | Claude साप्ताहिक सत्र-सीमा रिसेट (माथि) | अनुरोध मार्ग, प्रति-खाता टगलको रूपमा उही नीति मार्फत |

**कार्यान्वयन:**

- शुद्ध निर्णय (दुवै मार्गको लागि एक नियम सेट): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- पृष्ठभूमि कार्य: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` मा सुरु भयो)
- Claude अनुरोध-मार्ग गेट: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` मा `setClaudeLimitResetPolicy()` मार्फत दर्ता
- इतिहास, क्याप्स र वेबहुक: `src/lib/usage/bankedResetAudit.ts`
- इतिहास API: `GET /api/settings/banked-reset-auto/history?limit=50` (व्यवस्थापन प्रमाणीकरण)

**निर्णय आदेश** (पहिलो असफल नियम रेकर्ड गरिएको कारण हो):

1. सुविधा बन्द, क्रेडिट प्रकार बन्द, वा दायरा बाहिर खाता (`accountScope` `all` / `selected` प्लस प्रति-खाता `connections` नक्सा)।
2. वैकल्पिक UTC तालिका बाहिर (`startHourUtc` > `endHourUtc` मध्यरात पार गर्दछ)।
3. पछिल्लो २४ घण्टामा क्याप्स: `maxPerAccountPerDay` (1), `maxPerDay` (3), र `minSpacingMinutes` (30) कुनै पनि दुई छुटकाराहरू बीच।
4. ट्रिगर: पर्खाल भएको `session` वा `weekly` सञ्झ्याल ( `getQuotaWindowStatus().reachedThreshold` बाट पढ्नुहोस्, `isAccountQuotaExhausted()` होइन, जसले प्रत्येक सञ्झ्याल खर्च भएको खाता रिपोर्ट गर्दछ), वा कम्तिमा `expiringCreditMinUsedPercent` (50) प्रयोग गरेको खातामा `expiringCreditHours` (24) भित्र समाप्त भएको क्रेडिट।
5. प्राकृतिक-रिसेट गार्ड: `sessionResetGuardMinutes` (90) भित्र पर्खालको 5-घण्टा सञ्झ्याल रिसेट हुँदा, वा `weeklyResetGuardHours` (12) भित्र पर्खालको साप्ताहिक विन्डो रिसेट हुँदा छोड्नुहोस्।
6. साप्ताहिक तल्ला: साप्ताहिक बाँकी `weeklyFloorPercent` (10) भन्दा कम हुँदा 5-घण्टा रिसेट छोड्नुहोस्।
7. `last-resort` मोड: छोड्नुहोस् जबकि उही प्रदायकको अर्को इन-स्कोप खाता दुबै विन्डोहरूमा कम्तिमा `poolHeadroomPercent` (10) बाँकी छ। म्याद सकिने-क्रेडिट ट्रिगरहरूले यसलाई बाइपास गर्छन्।
8. `dry-run` पङ्क्ति रेकर्ड गर्दछ र केहि पनि रिडिम गर्दैन; `last-resort` र `eager` रिडिम।

छुटेको कोटा डेटाले कहिले पनि रिडेम्पशनलाई अनलक गर्दैन: अज्ञात रिसेट समय वा साप्ताहिक उपयोग स्किप।

**Claude सत्र रिसेट:** सुविधा बन्द, वा `claudeSessionReset` बन्द भएमा, प्रति-खाता `autoLimitReset` टगलले ठीक पहिले जस्तै निर्णय गर्छ। दुबै सक्रिय हुँदा, सुविधाले प्रति-खाता टगलहरूलाई प्रतिस्थापन गर्दछ: इन-स्कोप खाताले नीतिले अनुमति दिँदा मात्र दावी गर्न सक्छ, र `dry-run` मोडमा कुनै दाबी गरिँदैन।

**सुरक्षा:** कार्यले प्रति टिकमा बढीमा एक क्रेडिट रिडिम गर्छ, क्रेडिटहरू सूचीबद्ध गर्नु अघि निर्णय गर्दछ (छोडिएको खाता कहिल्यै सूचीबद्ध हुँदैन), idempotency कुञ्जीहरू `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` प्रयोग गर्दछ, र असफल सूची वा रिडेम्पसन पछि 1 घण्टाको लागि खाता बन्द गर्दछ। प्रत्येक छुटकारा, असफलता र ड्राई-रन निर्णय `audit_log` मा लेखिएको छ (`action: "bankedReset.redeem"`, कुनै टोकन वा क्रेडिट आईडी छैन); क्यापहरू ती पङ्क्तिहरूबाट गनिन्छन्, त्यसैले तिनीहरू पुन: सुरु गर्न बाँच्छन्। सफल छुटकाराले `provider.reset_redeemed` वेबहुकलाई पनि फायर गर्छ।

रिग्रेसन गार्डहरू: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`।

### सत्र आत्मीयता (#7274)

**दायरा:** एउटा ग्राहक सत्र (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` हेडर) एक जडानमा पिन गरियो, को लागी** कुनै पनि** प्रदायक।

**उद्देश्य:** अनुरोधहरूमा एउटै खातामा बहु-टर्न एजेन्ट (Claude Code, aider, कस्टम एजेन्टहरू) राख्नुहोस्, क्रस-खाता सन्दर्भ हानि कम गर्दै र प्रति-खाता सत्र अवस्था भएका प्रदायकहरूमा बारम्बार कोल्ड-स्टार्ट 429 हरू।

**कार्यान्वयन:**

- TTL संकल्प: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- पिन selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- नयाँ पिनहरू: `fill-first`, `priority` र `cost-optimized` ले प्राथमिकताको क्रममा पहिलो योग्य खातामा नयाँ सत्र पिन गर्दछ (उनीहरूको समवर्ती क्यापमा खाताहरू छोड्दै), त्यसैले तल्लो प्राथमिकताहरू फेलओभर मात्र रहन्छन्। `expiry-first` सँग `expiryFirstOrder: "deadline"` ले खातामा पिन गर्छ जसको कोटा पहिले रिसेट हुन्छ। अन्य खाता रणनीतिहरू, र `expiry-first` यसको पूर्वनिर्धारित `rate` क्रममा, यसलाई हालसालै प्रयोग गरिएको खातामा पिन गर्नुहोस् (`startsNewSessionsOnLru()`)।
- हेडर निकासी (सामान्य, कुनै पनि प्रदायक): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- निरन्तर पिन तालिका: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- सेटिङ: `sessionAffinityTtlMs` (ms मा ग्लोबल TTL, `0` असक्षम पार्छ) — `src/lib/db/settings.ts`। माइग्रेसन `124_generic_session_affinity_ttl.sql` द्वारा कोडेक्स-मात्र `codexSessionAffinityTtlMs` बाट पुन: नामाकरण गरिएको छ, जसले कुनै पनि पहिले कन्फिगर गरिएको Codex TTL नयाँ पूर्वनिर्धारित रूपमा लिन्छ।

#7274 अघि, `codex` बाहेक प्रत्येक प्रदायकको लागि `resolveSessionAffinityTtlMs()` लाई `0` मा कडा जमानत गरिएको थियो, त्यसैले TTL सेटिङ (र सत्र हेडरहरू) ले अन्य कतै पनि प्रभाव पारेन तापनि पिनिङ मेकानिजम र हेडर निकासी पहिले नै प्रदायक-अज्ञेयवादी थिए। फिक्सले त्यो प्रारम्भिक रिटर्न हटायो; TTL अब एक पटक विश्वव्यापी रूपमा `0` माथि सेट गरेपछि प्रत्येक प्रदायकमा समान रूपमा लागू हुन्छ।

तीन सत्र-सम्बन्ध हेडरहरू कहिल्यै फर्वार्ड गरिँदैन अपस्ट्रीम — कार्यकारीहरूले ग्राहक हेडरहरू पास गर्नुको सट्टा स्क्र्याचबाट आफ्नै अपस्ट्रीम हेडरहरू निर्माण गर्छन्, त्यसैले यो आन्तरिक सहसंबंध आईडी मात्र रहन्छ।

### रद्द गरिएको प्रमाण (`revokedCredentialFailover`) पछि असफलता

**दायरा:** एउटा ग्राहक अनुरोध (कम्बो अनुरोधको प्रत्येक लक्ष्यले यसलाई साझा गर्दछ)। अप्ट-इन; अनुपस्थित वा `any-account` ले पूर्वनिर्धारित फेलओभर राख्छ।

**उद्देश्य:** जब खाताले रिभोकेसन-क्लास 401 (`token_invalidated`, `token_revoked`, अस्वीकृत रिफ्रेस टोकन, एक निष्क्रिय खाता) को साथ जवाफ दिन्छ, पूर्वनिर्धारित राउटरले अर्को खातामा अनुरोध पुन: प्ले गर्दछ। OAuth सिटहरूका लागि जुन एक अपस्ट्रिम कार्यस्थान साझा गर्दछ (उदाहरणका लागि धेरै ChatGPT Business/Team सिटहरू), जसले उही कार्यस्थानको भाइबहिनी सिटमा रद्द गरिएको सिटमा सुरु भएको कुराकानीलाई पुन: प्ले गर्दछ। 401 लाई सतहमा राख्ने अपरेटरहरूले त्यो फेलओभरलाई सीमित वा बन्द गर्न सक्छन्।

- सेटिङ: `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (पूर्वनिर्धारित), `other-workspace` (उही `providerSpecificData.workspaceId` सँग खाताहरू छोड्नुहोस्, Codex ले `chatgpt-account-id` को रूपमा पठाउँछ) वा `none` (प्रदायकको कुनै अन्य खाता छैन; ग्राहकले 401 पाउँछ)। `providers` `mode` प्रति प्रदायक आईडी ओभरराइड गर्छ। योजना: `src/shared/validation/settingsSchemas.ts`; संकल्प: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`।
- प्रवर्तन: `src/sse/handlers/chat/revokedCredentialFailover.ts` (वर्गीकरणकर्ता र अनुरोध-स्कोप गार्ड), `src/sse/handlers/chat.ts` मा `handleSingleModelChat` मा तार। गार्ड ब्लकहरूको कम्बो लक्ष्यलाई स्थानीय रूपमा `revoked_credential_failover_blocked`, अनुरोध-स्कोप गरिएको कोडको साथ जवाफ दिइन्छ, त्यसैले यसले कहिल्यै डायल नगरेको खातालाई कूल डाउन हुँदैन।
- केवल अनुरोधमा फेलओभर परिवर्तन हुन्छ। रद्द गरिएको खाता अझै पनि `markAccountUnavailable` द्वारा चिन्ह लगाइएको छ र पहिले जस्तै रिफ्रेस मार्ग, र पछिको अनुरोध सामान्य रूपमा रूट गरिन्छ। वर्कस्पेस आईडी बिनाका खाताहरूलाई कहिल्यै साझेदारीको रूपमा मानिने छैन; `none` प्रयोग गर्नुहोस् जब त्यो धेरै अनुमति छ।

प्रतिगमन गार्ड: `tests/unit/revoked-credential-failover.test.ts`।

### विशेष व्यवस्थित सत्र जडान पट्टाहरू

**दायरा:** एउटा सक्रिय व्यवस्थित HTTP client/session सँग एउटा योग्य OmniRoute जडान छ।

**उद्देश्य:** अनुरोधहरूमा कडा राउटिंग फेंस चाहिने ग्राहकहरूको लागि टिकाऊ अनन्य जडान स्वामित्व प्रदान गर्नुहोस्। यो सत्र सम्बद्धता भन्दा फरक छ, जुन एक नरम निरन्तरता प्राथमिकता हो: एक विशेष पट्टा SQLite मा जीवनचक्र अवस्था कायम रहन्छ, विश्वव्यापी सक्रिय-मालिक र सक्रिय-जडान विशिष्टता लागू गर्दछ, र प्रदायक प्रेषण अघि बासी पुस्तालाई अस्वीकार गर्दछ।

सुविधा अप्ट-इन प्रति API कुञ्जी हो। व्यवस्थित कुञ्जीमा `lease:exclusive` स्कोप र स्पष्ट गैर-खाली `allowedConnections` सूची हुनुपर्छ। कुनै पनि HTTP ग्राहकले जीवनचक्र अन्त्य बिन्दु प्रयोग गर्न सक्छ; कुनै ग्राहक नाम, प्रयोगकर्ता-एजेन्ट, प्रदायक, OAuth विधि, वा मोडेल आवश्यक छैन। पट्टामा जडानको स्वामित्व हुन्छ, मोडेल होइन, त्यसैले जडान सामान्यतया योग्य रहँदा मोडेल परिवर्तनले बाइन्डिङ कायम राख्छ। सामान्य मोडेल, कोटा, स्वास्थ्य, कूलडाउन, र अनुमति सूची नियमहरू आधिकारिक रहन्छन् र उही पुस्तालाई अर्को निःशुल्क योग्य जडानमा ट्रान्जिसन गर्न सक्छन्।

जीवनचक्र `POST /api/v1/session-leases` हो JSON कार्यहरू `acquire`, `renew`, र `release` सँग। व्यवस्थित अनुमान अनुरोधहरूले अपारदर्शी `X-OmniRoute-Lease-Owner` मान र सटीक `X-OmniRoute-Lease-Generation` प्रस्तुत गर्दछ। मालिकले 43 base64url वर्णहरू पछि `vlo_` प्रयोग गर्दछ; यसको SHA-256 ह्यास मात्र भण्डारण गरिएको छ। प्रत्येक अन्तिम प्रेषण बारले प्रमाणिकरण गरिएको API कुञ्जी ID र सक्रिय जडान ID पनि बाँध्छ। पट्टा नियन्त्रण हेडरहरू लगहरू, राखिएको अनुरोध स्न्यापसटहरू, र अपस्ट्रीम कार्यकारी हेडरहरूबाट हटाइन्छ।

यदि सामान्य राउटिङमा योग्य व्यवस्थित उम्मेद्वारहरू छन् तर प्रत्येक स्वतन्त्र उम्मेद्वार विदेशी सक्रिय पट्टाले कब्जा गरेको छ भने, OmniRoute HTTP `429`, लीज-क्षमता-अनुपलब्ध कोड, क्षमताको लागि पर्खने अवस्था, र प्रारम्भिक सान्दर्भिक समयावधिबाट व्युत्पन्न एक बाउन्ड गरिएको `Retry-After` फिर्ता गर्दछ। साधारण खाली योग्यता पट्टा विवाद होइन र यसको अवस्थित राउटिंग त्रुटि सिमान्टिक्स राख्छ।

सम्बन्धित संयन्त्रहरू अलग रहन्छन्:

- OAuth सत्र कब्जा OAuth खाताहरूको लागि प्रक्रिया-स्थानीय सफ्ट वितरण हो।
- खाता सेमाफोरहरूले अनुरोध-समस्या अनुमतिहरू प्रदान गर्दछ र अनुरोध पूरा भएपछि समाप्त हुन्छ।
- विशेष व्यवस्थित सत्र पट्टाहरू एक पुस्ता बार संग टिकाऊ जीवन चक्र स्वामित्व हो।

---

## 3. मोडेल लकआउट

**दायरा:** प्रदायक + जडान + मोडेल ट्रिपल।

**स्थिति द्वारा कुञ्जी दायरा:** असफल स्थितिले तालाबन्दीले कुन कुञ्जीलाई (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`) लेख्छ भन्ने निर्णय गर्छ।

- `429` / `403` / `402` — कोटा वा हकदार संकेत — लक गर्नुहोस्** कोटा परिवार** : कोडेक्सको लागि सम्पूर्ण `codex` / `spark` स्कोप (कनेक्सनको प्रत्येक `gpt-5*` मोडेल), अन्य प्रदायकहरूको लागि `getQuotaScopedModelForProvider()`।
- `404` बेयर मोडेललाई लक गर्दछ (`getModelLockKey()` `not_found` लाई संकुचित गर्दछ)।
- कुनै पनि अन्य स्थिति — `5xx` transport/server विफलताहरू र OmniRoute को आफ्नै संश्लेषित `502` गुणस्तर प्रमाणीकरणबाट — लक गर्दछ।** सटीक** provider/connection/model tuple मात्र। एउटा मोडेलमा खराब स्ट्रिम खाताको कोटा बारे प्रमाण होइन; यो नियम अघि `codex/gpt-5.6-luna` मा एउटा खाली प्रतिक्रियाले त्यस जडानको प्रत्येक `gpt-5*` मोडेललाई 2-30 मिनेट (एस्केलेटिंग) को लागि रूटिङबाट हटायो जबकि यसको कोटा अछूत थियो।
- कलरको स्पष्ट `scope` विकल्प सधैं जित्छ (Antigravity पास `"exact"`)।

**उद्देश्य:** केवल एक मोडेल अनुपलब्ध वा कोटा-सीमित हुँदा सम्पूर्ण जडान असक्षम गर्नबाट बच्न।

**उदाहरणहरू:**

- प्रति मोडेल कोटा प्रदायकहरू 429 फिर्ता गर्दै
- एक हराएको मोडेलको लागि 404 फिर्ता गर्दै स्थानीय प्रदायकहरू
- प्रदायक-विशिष्ट mode/model अनुमति विफलता (जस्तै, Grok मोडहरू)

**कार्यान्वयन:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`।

### मोडेल कूलडाउन ड्यासबोर्ड (v3.8.0)

UI: सेटिङहरू → मोडेल Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

यससँग सक्रिय लकआउटहरू सूचीबद्ध गर्दछ: प्रदायक, जडान, मोडेल, कारण, expiresAt। अपरेटरहरूले म्यानुअल रूपमा कार्डबाट मोडेल पुन: सक्षम गर्न सक्छन्।

**REST API:**

- `GET /api/resilience/model-cooldowns` — सूची सक्रिय लकआउटहरू
- `DELETE /api/resilience/model-cooldowns` — म्यानुअल पुन: सक्षम गर्नुहोस्। शरीर: `{provider, connection, model}`। प्रमाण: व्यवस्थापन।

### कूलडाउन प्रबन्धक

UI: निगरानी → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)।

प्रत्येक जडानको लागि एक पृष्ठ जुन प्रत्येक प्रदायक पृष्ठ खोल्नुको सट्टा क्षणिक कारणले राउटिङ बाहिर छ। यसले जडान कूलडाउनहरू, मोडेल लकआउटहरू र टर्मिनल अवस्थाहरू सूचीबद्ध गर्दछ, तिनीहरूलाई प्रति जडान, चयनको लागि, वा प्रदायकको सबै जडानहरूको लागि खाली गर्दछ, र सबैभन्दा-ट्युन गरिएको कूलडाउन नियमहरू सम्पादन गर्दछ: `streamStallCooldown.enabled` र OAuth / API-key `connectionCooldown` आधार कूलडाउन र अधिकतम ब्याकअफ चरणहरू ( `PATCH /api/resilience` मार्फत बचत गरिएको)। टर्मिनल राज्यहरू (`banned`, `expired`, `credits_exhausted`) सूचीबद्ध छन् तर यहाँ कहिल्यै खाली गरिएको छैन।

द** त्रुटि कूलडाउन नियमहरू** एउटै पृष्ठमा रहेको कार्डले `PATCH /api/settings` — मार्फत अपरेटर त्रुटि नियमहरू (`settings.providerErrorRules`) र प्रति-प्रदायक क्याच-all पूर्वनिर्धारितहरू (`settings.providerErrorDefaults`) सम्पादन गर्दछ §7 अन्तर्गत "अपरेटर-घोषित नियमहरू" हेर्नुहोस् तिनीहरू कसरी मेल खान्छ। अवधिहरू पूर्वनिर्धारित छन् (कुनै स्पष्ट कूलडाउन छैन), 30 मिनेट, 1 घन्टा, 5 घन्टा, 24 घन्टा, वा अनुकूलन 1 देखि 43,200 मिनेट (30 दिन)।

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: व्यवस्थापन):

- स्थितिसँग `GET /api/resilience/cooldowns[?provider=]` — जडानहरू, बाँकी कूलडाउन, ब्याकअफ स्तर, अन्तिम त्रुटि प्रकार र मोडेल लकआउटहरू (कुनै प्रमाणहरू छैनन्)
- `POST /api/resilience/cooldowns` — शरीर `{connectionIds: string[]}` वा `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` फर्काउँछ

### लकआउट सेटिङहरू UI + सफलता-क्षय रिकभरी (v3.8.23)

मोडेल लकआउट सँधै-अन हार्डकोड व्यवहारबाट एक पूर्ण कन्फिगर योग्य, अप्ट-इन सुविधाको आफ्नै सेटिङ कार्ड र एक आत्म-उपचार रिकभरी मार्गमा गयो।

**सेटिङ कार्ड:** सेटिङहरू → मोडेल लकआउट (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)। यो हो** फरक** माथिको पढ्ने-मात्र `ModelCooldownsCard` बाट (जसले मात्र _lists_ सक्रिय लकआउटहरू) — नयाँ कार्डले प्यारामिटरहरू_ कन्फिगर गर्दछ। पूर्वनिर्धारितहरू `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) मा रहन्छन् :

| सेटिङ                    | पूर्वनिर्धारित                      | अर्थ                                                      |
| ----------------------- | -------------------------------- | -------------------------------------------------------- |
| `enabled`               | `false`                          | मास्टर टगल — मोडेल लकआउट छ** पूर्वनिर्धारित रूपमा बन्द** ।      |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | मोडेल-स्कोप गरिएको असफलताको रूपमा गणना गर्ने अपस्ट्रीम स्थितिहरू। |
| `baseCooldownMs`        | `120_000` (120 s)                | पहिलो असफलताको लागि प्रारम्भिक लकआउट अवधि।                 |
| `maxCooldownMs`         | `1_800_000` (३० मिनेट)            | बढेको कूलडाउनमा टोपी।                                      |
| `maxBackoffSteps`       | `10`                             | अधिकतम घातीय-ब्याकअफ एस्केलेसन चरणहरू।                        |
| `useExponentialBackoff` | `true`                           | बारम्बार असफलताहरूले कूलडाउनलाई तीव्र रूपमा बढाउँछ।             |

सेटिङ्हरू सामान्य सेटिङहरू भण्डार मार्फत रहिरहन्छ र लचिलोपन सेटिङ स्किमा मार्फत मान्य हुन्छ; कार्डले `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` सँग) र `maxBackoffSteps` क्ल्याम्प गर्दछ।

**सफलता-क्षय रिकभरी:** रिकभरी छ** होइन** विशुद्ध टाइमर समाप्ति। एक स्वस्थ प्रतिक्रियाले मोडेलको असफलताको गणना फिर्ता लिन्छ त्यसैले मध्य-सञ्झ्याल पुन: प्राप्ति भएको मोडेलले यसको टाइमर अघि बढ्न रोक्छ (र खाली हुन्छ)। सफल कम्बो लक्ष्यमा, `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) लाई कल गर्छ** आधा** भण्डारण गरिएको `failureCount` (`Math.floor(failureCount / 2)`); जब यो `0` पुग्छ लकआउट प्रविष्टि पूर्ण रूपमा मेटाइन्छ। काउन्टरपार्ट `recordModelLockoutFailure()` ले एस्केलेसन सञ्झ्याल भित्र विफलताहरूमा गणना बढाउँछ (र कूलडाउनलाई बढाउँछ)। यो सफलता-क्षय सादा टाइमर समाप्ति — को अतिरिक्त हो कि बाटोले मोडेल पुन: सक्षम गर्न सक्छ।

### क्रस-की मोडेल कूलडाउन (अप्ट-इन, पूर्वनिर्धारित रूपमा बन्द)

**दायरा:** प्रदायक + मोडेल, त्यो प्रदायकको हरेक connection/key मा।

**उद्देश्य:** एकल क्षणिक अपस्ट्रिम आउटेजलाई कुञ्जी पूलको साइजले गुणा गर्नबाट रोक्नुहोस्। जब एक प्रदायकका धेरै फरक कुञ्जीहरूले एक क्षणिक सर्भर त्रुटिको साथ एउटै मोडेलको जवाफ दिन्छ, बाँकी कुञ्जीहरू मार्फत घुमाउँदा उही असफलतामा प्रत्येक प्रयासलाई जलाउँछ। एकपटक गार्डले यात्रा गरेपछि यसले छोटो अवधिको लागि ALL कुञ्जीहरूमा मोडेललाई चिसो पार्छ त्यसैले एक भाइबहिनी मोडेल वा लक्ष्यमा तुरुन्तै अगाडि बढ्छ; उही प्रदायकमा अन्य मोडेलहरू योग्य रहन्छन्।

**कार्यान्वयन:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` मा `markAccountUnavailable()` बाट रेकर्ड गरिएको, `open-sse/services/accountFallback.ts` मा `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` द्वारा परामर्श गरिएको, र `clearModelLock()`, `decayModelFailureCount()` (स्वस्थ प्रतिक्रिया) र `clearAllModelLockouts()` द्वारा सफा गरिएको। `scanTransientModelLock()` र कम्बो कूलडाउन हेल्परले छोटो कम्बो पुन: प्रयास प्रतीक्षाको लागि `cross_key_model_cooldown` क्षणिक रूपमा वर्गीकृत गर्दछ।

**अपरिवर्तनीय:**

- बन्द नभएसम्म `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (पूर्वनिर्धारित `false`)।
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (पूर्वनिर्धारित `2`) पछि मात्र यात्राहरू** फरक** `connectionId` s `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (पूर्वनिर्धारित `120000`) भित्र योग्यता स्थितिको साथ उही `(provider, model)` असफल हुन्छ।
- एउटै कुञ्जी बारम्बार असफल हुनुले यसलाई कहिल्यै ट्रिप गर्दैन। कूलडाउन ट्रिप हुँदा असफलता विन्डो रिसेट हुन्छ।
- `429` कहिले पनि गणना हुँदैन, यदि सूचीबद्ध भए पनि; केवल क्षणिक 5xx कोडहरू स्वीकार गरिन्छ (पूर्वनिर्धारित `502,503,504`)।
- कूलडाउन अवधि `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` हो (पूर्वनिर्धारित `45000`); एक्सपायरी अल्छी छ र बासी failures/entries पढ्न र लेख्नमा काटिएको छ, बाउन्ड गरिएको नक्साको साथ ताकि राज्यले मेमोरी लीक गर्न सक्दैन।
- वैकल्पिक प्रदायक फिल्टर: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (अल्पविराम-विभाजित क्यानोनिकल आईडी, अनसेट = सबै प्रदायकहरू)।

प्रतिगमन गार्ड: `tests/unit/cross-key-model-cooldown.test.ts`।

**राज्य:** तालाबन्दी राखिएको छ** इन-मेमोरी** ( `provider:connectionId:model` द्वारा कुञ्जी गरिएको `ModelLockoutEntry` को प्रति-प्रक्रिया `Map` s, `provider:connectionId:exact:model` द्वारा सटीक-स्कोप लकहरू), DB — मा रहँदैन तिनीहरू पुन: सुरु गर्दा हराउँछन्। _settings_ कायम छन्; सक्रिय तालाबन्दी _state_ अल्पकालीन छ।

---

## 4. कोटा-साझेदारी सहमति नियन्त्रण (v3.8.36)

सदस्यता खाताहरू (GLM, MiniMax, आदि) प्रायः ~ 1-3 समवर्ती अनुरोधहरू मात्र स्वीकार गर्छन्; त्यो भन्दा बढिले 429 र कूलडाउन ट्रिगर गर्दछ। यो अन्तर्गत तीव्र छ** कोटा-सेयर** (`qtSd/…`) कम्बोज, जहाँ धेरै API कुञ्जीहरूले एउटा अपस्ट्रिम खाता साझा गर्दछ। तीन तहले साझा खातालाई बाढी हुनबाट जोगाउँछ।

### प्रति-कनेक्सन कन्करन्सी क्याप (`max_concurrent`)

प्रत्येक प्रदायक जडानले `max_concurrent` छत घोषणा गर्न सक्छ (`provider_connections.max_concurrent`, जडान मोडल / API / DB मा सेट गरिएको)। कुनै सीमा को लागी खाली छोड्नुहोस्। यो एकल घुँडा हो जसले — तलको क्रमिक तहलाई ड्राइभ गर्छ यसलाई खाताको वास्तविक समरूपतामा सेट गर्दछ (जस्तै GLM ~ 1, MiniMax ~ 2)।

एक अर्डर गरिएको रणनीतिको साथ कम्बोमा, एक लक्ष्य जसको जडानहरू सबै तिनीहरूको क्यापमा छन् जब अर्को लक्ष्यले अनुरोध गर्न सक्छ। जब एक चरणमा कुनै जडानको नाम छैन, प्रदायकको खाता रणनीतिले अझै पनि स्लट भएका जडानहरू मध्येबाट छनोट गर्छ। जब कसैले सक्दैन, वा जब कम्बोमा एकल लक्ष्य हुन्छ, कुनै जडान नाम नदिने चरणले स्लटको लागि पर्खन्छ। एउटा चरण जसले यसको जडानलाई नाम दिन्छ, वा रणनीति प्रति जडान एउटा लक्ष्यमा विस्तार हुन्छ, यसको प्रदायकको आफ्नै खाता लाम नभएसम्म पर्खदैन: जब प्रत्येक चरणलाई यसरी छोडिन्छ, जवाफ हुन्छ `429 concurrency_limited`। कम्बोमा `0` माथिको `queueDepth` संग, कम्बो अगाडि बढ्नु अघि दुवै प्रकारका चरणहरूले स्लटको लागि `queueTimeoutMs` सम्म पर्खन्छन्।

### प्रति-मोडेल कन्करन्सी क्याप्स (`modelConcurrency`)

एक जडानले यसको `rateLimitOverrides` नक्सा भित्र सटीक प्रति-मोडेल concurrency छत थप रूपमा घोषणा गर्न सक्छ:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

यसलाई जडान मोडलमा सेट गर्नुहोस् (** दर सीमाले → प्रति मोडेल कन्करन्सी क्याप्सलाई ओभरराइड गर्छ** , प्रति रेखा एक `model=cap` ) वा समान JSON आकारको साथ `PATCH /api/providers/[id]` मार्फत। कुञ्जी अर्थशास्त्र:

- **जडान-वाइड बनाम मोडेल-विशिष्ट:** `maxConcurrent` साझा जडान-चौडा छत रहन्छ। जब दुबै लागू हुन्छन्, दुबै गेटहरू एउटै कम्पोजिट गेटमा परमाणु रूपमा प्राप्त हुन्छन् (`global → provider → account → model`); प्रभावकारी व्यवहार कडा लागू सीमा हो।
- **सटीक मोडेल-कुञ्जी मिलान:** कुञ्जी भनेको रिजोल्युसन — सामान्यतया बेयर अपस्ट्रिम मोडेल आईडी (`glm-5`) लाई राउट गरेपछि एक्जिक्यूटरलाई पास गरिएको मोडेल स्ट्रिङ हो, क्लाइन्ट-साइड `provider/model` उपनाम (`zai/glm-5` `glm-5` सँग मेल खाँदैन)। मानहरू सकारात्मक-पूर्णांक समवर्ती-अनुरोध छतहरू हुन्।
- **स्थानीय कतार, कुनै खोज छैन:** अवस्थित queue/timeout सिमान्टिक्स (टाइप गरिएको `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` भर्ना त्रुटिहरू) सँग स्थानीय रूपमा अतिरिक्त अनुरोधहरू लामबद्ध हुन्छन्। OmniRoute अपस्ट्रिम नीति — पत्ता लगाउन वा अनुमान गर्दैन यसले अपरेटरले कन्फिगर गरेको सही छतलाई लागू गर्दछ। एक संतृप्त मोडेल गेटले प्रदायकलाई कहिल्यै असक्षम गर्दैन र स्थायी मोडेल लकआउट कहिल्यै सिर्जना गर्दैन; अपस्ट्रीम 429/cooldown/fallback व्यवहार त्रुटि ब्याकस्टप रहन्छ।
- **प्रति-जडान, प्रति-प्रक्रिया दायरा:** क्याप्सहरू प्रति डाटाबेस जडान हुन्छन् र मेमोरीमा राखिएको हुन्छ, त्यसैले एउटै अपस्ट्रिम API कुञ्जी पुन: प्रयोग गर्ने दुई जडानहरू एकअर्कासँग समन्वय गर्दैनन्।
- **कन्फिगर नगरिएको मतलब अपरिवर्तित:** नक्सा हटाउँदा (वा ड्यासबोर्ड फिल्ड खाली छोडेर) कुनै मोडेल गेट थप्दैन। कुनै पनि सार्वभौमिक प्रदायक सीमा दाबी नगरी उदाहरण कन्फिगरेसन:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### प्रति-जडान दैनिक अनुरोध क्याप (`rpd`)

`rateLimitOverrides.rpd` ले कनेक्सनले प्रति दिन कति च्याट अनुरोधहरू पठाउँछ भनेर निर्धारण गर्छ। यसलाई जडान मोडलमा सेट गर्नुहोस् (** दर सीमाले → RPD लाई ओभरराइड गर्छ** ) वा API मार्फत; `0` वा खाली क्षेत्रको अर्थ कुनै क्याप छैन:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **रिसेट गर्नुहोस्:** `rolling` (पूर्वनिर्धारित) ले पछिल्लो 24 घण्टा गणना गर्दछ; `fixed` `rpdResetTime` (UTC, पूर्वनिर्धारित `00:00`) मा नयाँ दिन सुरु गर्छ।
- **विन्डो:** `rpdWindowHours` (1–24, पूर्वनिर्धारित 24) ले क्यापले कभर गरेको अवधि छोटो बनाउँछ। रोलिङले धेरै घण्टा पछाडि गणना गर्छ। `rpdResetTime` बाट त्यो लम्बाइको विन्डोहरूको निश्चित गणना हुन्छ र त्यहाँ हरेक दिन सुरु हुन्छ: `00:00` बाट `5` 05, 10, 15, 20 र 00 h मा रिसेट हुन्छ।
- **के गणना गर्छ:** प्रत्येक च्याट प्रयास प्रदायकलाई हस्तान्तरण गरियो, असफल भएकाहरू र ड्यासबोर्ड मोडेल परीक्षणहरू समावेश छन्। स्थानीय लाम अस्वीकार गरेको अनुरोधले यसको स्लट फिर्ता दिन्छ।
- **टोपी मा:** जडानले `rate_limited_until` = यसको अर्को रिसेट हुन्छ, र अनुरोध अर्को खाता वा कम्बो लक्ष्यमा जान्छ। कुनै पनि बाँकी छैन, ग्राहकले दर-सीमा त्रुटि प्राप्त गर्दछ। यो एक स्थानीय इन्कार हो: कुनै ब्रेकर विफलता, कुनै मोडेल लकआउट।
- **टोपी परिवर्तन गर्दै** पुरानोले लेखेको पज उठाउँछ र गणना राख्छ। प्रदायक द्वारा सेट गरिएको लामो कूलडाउन कहिल्यै छोटो वा उठाइएको छैन।
- **पुन: सुरु गर्नुहोस्:** गणनाहरू `key_value` (नेमस्पेस `rpdCounters`) मा राखिएको छ, 15 सेकेन्ड भित्र र बन्दमा लेखिएको छ।

### कोटा-साझेदारी अनुरोध क्रमबद्ध

जब कोटा-सेयर प्रेषणले सकारात्मक `max_concurrent` घोषणा गर्ने जडानलाई लक्षित गर्दछ, त्यसमा समवर्ती अनुरोधहरू** खाता** प्रति-जडान सेमाफोर (कुञ्जी `qsconn:<connectionId>`) मार्फत क्रमबद्ध गरिन्छ: अतिरिक्त अनुरोधहरू** लाइनमा पर्खनुहोस्** खाता खोल्नुको सट्टा। यो छ** असफल-खुला** — एक संतृप्त लाम वा टाइमआउट एक स्लट बिना अगाडि बढ्छ बरु पठाउन मिल्ने अनुरोधलाई अस्वीकार गर्नुको सट्टा। टगल इन गर्नुहोस्** सेटिङहरू → लचिलोपन → कोटा-सेयर प्रति-कनेक्सन कन्करन्सी** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, पूर्वनिर्धारितमा)। `max_concurrent` क्याप बिना व्यवहार अपरिवर्तित छ।

> कोटा-सेयर राउटिङ गेट (`selectQuotaShareTarget`, DRR + P2C) आफैं असफल-खुला छ र केवल _deprioritizes_ एकल-जडान पूलको साथमा-क्याप जडान — कडा-सीमा गर्न सक्दैन, त्यसैले यो सेमाफोरले वास्तवमा बाढी समावेश गर्दछ।

### कम्बो कूलडाउन-सचेत पुन: प्रयास

राउन्ड-रोबिन, फ्युजन र पाइपलाइन (सक्षम हुँदा) बाहेक प्रत्येक कम्बो रणनीतिको लागि, SHORT ट्रान्जियन्ट कूलडाउनको लागि 429 क्रिस्टलाइज गर्ने अनुरोधले यसलाई पर्खन्छ र 429 — फिर्ता गर्नुको सट्टा पुन: डिस्प्याच गर्दछ यसले जेमिनी-वर्ग TPM/RPM विन्डोहरू कभर गर्दछ (~ 60s) टारगेट combo-delmo- को दुबैमा। 2-मोडेल कम्बो प्रति-मोडेल दर सीमा हिट गर्दै। `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) द्वारा बाँधिएको** सेटिङहरू → लचिलोपन** ; `COMBO_COOLDOWN_WAIT_*` env vars ले पूर्वनिर्धारित सेट गर्छ जबसम्म त्यहाँ मान बचत हुँदैन। यो `quota_exhausted` (आधा रात सम्म लक) वा auth/not-found कारणहरूमा पर्खदैन। `comboTimeoutMs` सेटको साथ, त्यो समयसीमा अघि समाप्त हुन नसक्ने प्रतीक्षा सुरु हुँदैन (#18998): कम्बोले `COMBO_TIMEOUT` 504 को सट्टा यसको टर्मिनल प्रतिक्रियाको साथ एकै पटक जवाफ दिन्छ।

एउटा लक्ष्य जसको लक सकियो जबकि एक ढिलो लक्ष्य अझै अस्वीकार गरिरहेको थियो पहिले नै नि:शुल्क छ, त्यसैले कम्बोले ढिलोको लागि पर्खनुको सट्टा एकै पटक अतिरिक्त राउन्ड सुरु गर्दछ। अतिरिक्त राउन्ड `maxAttempts` तिर गणना गर्दैन, तर यसको कलहरू `maxGlobalAttempts` तिर गणना हुन्छ। यदि यो असफल भयो भने, अर्को पर्खाइ लक्ष्यहरूको लागि हो जुन यो सुरु हुँदा अझै लक गरिएको थियो, र त्यो प्रतीक्षा गणना हुन्छ। त्यहाँ कुनै अतिरिक्त राउन्ड छैन जब कुनै पर्खाइ अनुमति छैन, वा जब `comboTimeoutMs` ले अन्तिम राउन्ड भन्दा कम समय छोड्छ।

राउन्ड-रोबिनले अझै पनि एक जडानमा पिन गरिएको नेटिभ-कोडेक्स पालोको लागि यो पर्खाइ प्रयोग गर्दछ।

कम्बोले `config.comboCooldownWaitEnabled: false` सँग अप्ट आउट गर्न सक्छ। केवल शाब्दिक `false` यी साझा कम्बो प्रतीक्षाहरू (पोस्ट-डिस्प्याच कूलडाउन र पूर्व-प्रेषण circuit-open/model-lock प्रतीक्षाहरू) र तिनीहरूको प्रतीक्षा-बजेट टाइमआउट-फ्लोर विस्तारलाई असक्षम गर्दछ। हराइरहेको वा `true` विश्वव्यापी नीतिलाई सुरक्षित गर्दछ; `true` विश्वव्यापी रूपमा असक्षम प्रतिक्षा सक्षम गर्न सक्दैन। एक स्पष्ट `targetTimeoutMs` अझै जित्छ। यो अप्ट-आउटले छुट्टै नेटिभ-कोडेक्स टर्न-पिन पूर्व-प्रेषण प्रतीक्षालाई परिवर्तन गर्दैन।

एउटै गेटले प्रि-डिस्प्याच केस (#16319) लाई कभर गर्दछ: जब कुनै प्रयास गर्नु अघि कम्बोको प्रत्येक लक्ष्य छोडिन्छ किनभने यसको मोडेल छोटो क्षणिक लकआउटमा बस्छ, शून्य-प्रयास मार्गले संकेत-रहित `503 ALL_TARGETS_SKIPPED` जवाफ दिनुको सट्टा उही छत मुनि लक आउट पर्खन्छ र पुन: प्रेषण गर्दछ। जब कुनै पर्खाइ अनुमति छैन (छत, प्रयास वा बजेट समाप्त, वा सुविधा बन्द), टर्मिनल प्रतिक्रिया प्रारम्भिक क्षणिक लक समाप्तिबाट `retry_after` / `reset_at` बोक्ने `429 rate_limit_error` मा अपग्रेड हुन्छ; कोटा, प्रमाणीकरण र नभेटिएका तालाहरूले सङ्केत कम ५०३ राख्छन्।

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

## 5. अनुरोध क्यू एडमिसन नियन्त्रण (v3.8.49 · issue #6593)

**दायरा**: स्थानीय प्रति-प्रदायक+जडान रेट-लिमिट क्यू (`open-sse/services/rateLimitManager.ts`, Bottleneck द्वारा समर्थित), माथि उल्लेखित तीनवटा संयन्त्रहरूभन्दा एक तह तल।

**`maxWaitMs` ले क्यू प्रतीक्षा सीमाबद्ध गर्छ; `executionMaxWaitMs` ले कार्यान्वयन सीमाबद्ध गर्छ।**
यी दुवै जानाजान अलग राखिएका छन्, र कुनै पनि ले अर्कोलाई फिड गर्दैन।

`resilienceSettings.requestQueue.maxWaitMs` भनेको **क्यू-प्रतीक्षा बजेट** हो: यसले प्रदायक स्लटको लागि प्रतीक्षा गर्ने र त्यसपछि QUEUED मा बसिरहने समयलाई समेट्छ, र जबले QUEUED छोडेर कार्यान्वयन सुरु गर्छ, त्यही क्षण यसको टाइमर खारेज हुन्छ (`rateLimitManager.ts`, `wrappedFn`)। यो सीमा नाघेको अनुरोध कहिल्यै अपस्ट्रिमसम्म पुग्दैन। पूर्वनिर्धारित 30000ms, `src/lib/resilience/settings.ts` मा `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` द्वारा आपूर्ति गरिएको र `tests/unit/ratelimit-admission-control-6593.test.ts` द्वारा पिन गरिएको, त्यसैले यसमा भएको परिवर्तनले त्यो परीक्षणलाई रातो बनाउँछ, यो अनुच्छेदलाई चुपचाप पुरानो भएर बस्न दिँदैन।

`resilienceSettings.requestQueue.executionMaxWaitMs` भनेको Bottleneck ले जब `expiration` को रूपमा प्राप्त गर्ने मान हो, जसको टाइमर डिस्प्याचपछि मात्र सुरु हुन्छ। यो आफ्नै अपस्ट्रिम टाइमआउट नभएका एक्जिक्युटरहरूका लागि ब्याकस्टप हो, र जब एक्जिक्युटरको आफ्नै fetch-start टाइमआउट लामो हुन्छ, यसलाई त्यही बराबर बढाइन्छ, त्यसैले यसले स्वस्थ इन-फ्लाइट प्रतिक्रियालाई काट्न सक्दैन। पूर्वनिर्धारित 600000ms (10 मिनेट)।

क्यू बजेटलाई `expiration` मा फिड गर्नु नै पहिले non-incremental गेटवेहरूलाई मध्य-फ्लाइटमै मार्ने कुरा थियो — तिनीहरू पहिलो बाइट्सअघि वैध रूपमा मिनेटौंसम्म चल्छन् — र यही कारणले expiration लाई `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) को रूपमा देखाइन्छ, जबकि क्यू बजेटले क्यू-टाइमआउट कोड बोक्छ। जुनसुकैलाई `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) वा ड्यासबोर्ड (**सेटिङहरू → रिजिलियन्स**) मार्फत ओभरराइड गर्नुहोस्। सामान्यीकरण गर्दा दुवै 1ms–24h मा क्ल्याम्प गरिन्छन्।

**दुवैका लागि प्राथमिकता:** env var ले _पूर्वनिर्धारित_ मात्र आपूर्ति गर्छ। `resilienceSettings.requestQueue` मा पर्सिस्ट गरिएको मान (ड्यासबोर्ड / API patch, `key_value` मा भण्डारित) ले त्यसलाई जित्छ, र प्रति-जडान `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ले अझ त्यसलाई जित्छ। त्यसैले, पहिल्यै पर्सिस्ट गरिएको मान भएको डिप्लयमेन्टमा env var सेट गर्नुले केही पनि फर्कंदैन — त्यसको सट्टा पर्सिस्ट गरिएको सेटिङ हटाउनुहोस् वा अद्यावधिक गर्नुहोस्।

क्यूमा बसोबास `maxWaitMs` द्वारा सीमाबद्ध छ; तलको `maxQueueDepth` ले एकैपटक कति कलरहरू क्यूमा रहन पाउँछन् भनी सीमाबद्ध गर्छ।

**बडी-वर्णित पुनःप्रयासहरू: पेसिङ बनाम लकआउट।** 429 बडीले आफ्नै प्रतीक्षा समय तोक्न सक्छ (Gemini `RetryInfo.retryDelay`, "retry after Ns" पाठ), जुन `updateFromResponseBody` ले पढ्छ। जडानको `maxWaitMs` भित्र फिट हुने प्रतीक्षा भनेको पेसिङ हो: लिमिटरले त्यति अवधिभर आफ्नो रिजर्भोइर खाली गर्छ र रिफिल हुँदा क्यू गरिएका कलहरू डिस्प्याच हुन्छन्। `maxWaitMs` भन्दा लामो प्रतीक्षा भनेको क्यूले बसेर सक्ने कुरा होइन — Gemini ले सकिएको दैनिक कोटाको जवाफ `retryDelay: "86399s"` ले दिन्छ। पुनःनिर्मित 429 (#16528) मा रिले गरिएको `Retry-After` ले फलब्याक इन्जिनलाई त्यो विन्डोभरि मोडेल लक गराइसक्छ, तर त्यसका लागि लिमिटर पनि रोक्नुले कुञ्जीमा चाँडै पुग्ने कुनै पनि कललाई (उदाहरणतः रिजिलियन्स रिसेटपछि) सम्पूर्ण `maxWaitMs` भरि अल्झाउनेछ। जब त्यस्तो प्रतीक्षा टाइप गरिएको Google `RetryInfo` विवरणबाट (`google_rpc_retry_info` प्रोभेनन्स) आउँछ र कुञ्जीको लिमिटर पहिल्यै मोडेलमा स्कोप गरिएको हुन्छ (`getLimiterKey` हेर्नुहोस्), त्यसबेला 429 त्यो जडानमा मोडेल लकआउटमा बदलिन्छ (`open-sse/services/rateLimitManager/bodyRetryPause.ts` मा `lockModelForLongBodyRetry`, 24h मा क्याप गरिएको), र लिमिटर नरोकिएकै छोडिन्छ। एकाउन्ट चयनले त्यो लकमा `isModelLocked()` मार्फत स्किप गर्छ, र त्यो जडानमा पिन गरिएका लक्ष्यहरूका लागि कम्बो प्रि-डिस्प्याच गेटले पनि त्यस्तै गर्छ। antigravity मा, जहाँ लिमिटर प्रति कोटा परिवार हुन्छ, लक ठ्याक्कै मोडेलमै हुन्छ, यसका अन्य कोटा लकहरूजस्तै। एलियासले क्लाइन्टले मागेको नामलाई त्यो मोडेलमा रिजल्भ गरेको छ भने त्यो नाम पनि लक हुन्छ, किनकि ती जाँचहरूले मागिएको नाम प्रयोग गर्छन्; यो ठ्याक्कै लक गरिन्छ (`lockExactModel`), त्यसैले antigravity कोटा परिवार वा codex स्कोप क्रस गर्ने एलियासले आफ्नैलाई कहिल्यै लक गर्दैन। प्रोज संकेत, अनटाइप गरिएको `retryDelay`, वा सम्पूर्ण जडानद्वारा साझा गरिएको लिमिटरले भने पज नै कायम राख्छ। जब 429 पाथले भर्खरै पुनःनिर्मित गरेको लिमिटर पज हुन्छ, जस कलरको बाँकी क्यू समय पज सकिनुअघि नै सकिन्छ, त्यसलाई त्यो समय पर्खिएर होइन, तुरुन्तै क्यू-टाइमआउट कोडसहित (`checkLimiterPause`) फर्काइन्छ; रेकर्ड गरिएको अन्त्य लिमिटर बन्नुअघि नै एन्कर गरिएको हुन्छ, जहाँ Bottleneck ले आफ्नो रिफ्रेस घडी सुरु गर्छ, र रिजर्भोइरमा पछि भएको कुनै पनि परिवर्तनले त्यसलाई बिर्सन्छ। `tests/unit/rate-limit-long-body-retry-lockout.test.ts` र `tests/unit/rate-limit-body-retry-pause.test.ts` द्वारा कभर गरिएको।

**`maxQueueDepth` — अप्ट-इन एडमिसन क्याप (नयाँ)।** `resilienceSettings.requestQueue.maxQueueDepth` ले एक प्रदायक+जडानका लागि एकैपटक कति अनुरोधहरू क्यूमा (अझै डिस्प्याच नभएका) रहन सक्छन् भनी सीमाबद्ध गर्छ। क्यूमा पहिल्यै `maxQueueDepth` अनुरोधहरू भएको बेला, नयाँ अनुरोध `limiter.schedule()` सम्म पुग्नु **अघि** नै टाइप गरिएको `code: "RATE_LIMIT_QUEUE_FULL"` त्रुटिसहित छिटो-अस्वीकृत हुन्छ — त्यसैले अस्वीकार सस्तो हुन्छ र त्यो अनुरोधका लागि कुनै पनि डाउनस्ट्रिम प्रम्प्ट-कम्प्रेसन / अनुवाद कार्यभन्दा अघि हुन्छ। पूर्वनिर्धारित `0` = अक्षम, हालको अप्रतिबन्धित-क्यू व्यवहार कायम राख्दै; 0–100000 मा सीमित। `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) वा `resilienceSettings.requestQueue.maxQueueDepth` (ड्यासबोर्ड/API patch) मार्फत ओभरराइड गर्नुहोस्।

एडमिसन जाँच आफैमा शुद्ध फंक्सन हो (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), त्यसैले यो वास्तविक Bottleneck लिमिटर बिना नै युनिट-परीक्षणयोग्य छ।

> #6593 खोल्ने RFC ले `bypassCompressionOnRateLimit` फ्ल्याग पनि प्रस्ताव गरेको थियो। यस रिपोको `open-sse/services/compression/` पाइपलाइन आउटबाउन्ड LLM अनुरोधमा प्रम्प्ट/सन्दर्भ कम्प्रेसन हो (`chatCore.ts`, `resolveCompressionSettings`/`selectCompressionStrategy` ब्लक वरिपरि), synthesized 429 बडीहरूमा HTTP रेस्पोन्स कम्प्रेसन होइन — शाब्दिक bypass फ्ल्यागका लागि मेल खाने कुनै कोड पाथ छैन। त्यो प्रम्प्ट-कम्प्रेसन चरण हाल अनुरोध पाइपलाइनमा `withRateLimit()` भन्दा _अघि_ चल्छ, त्यसैले queue-full अस्वीकृतिमा यसलाई छोड्न पुनःक्रमण गर्नु यस इस्यूको दायराभन्दा फरक, ठूलो परिवर्तन हो; यसलाई जानाजानी यहाँ कार्यान्वयन गरिएको **छैन** र CPU-बचत लाभ पुनःक्रमण जोखिमभन्दा सार्थक छ कि भनेर follow-up को रूपमा छोडिएको छ।

### दर-सीमा स्वतः-सक्षम सुरक्षा जाल र जडान सुरक्षा (`rateLimitProtection`)

**स्वतः-सक्षम सुरक्षा जाल** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, डिफल्ट `true`):
डिफल्ट रूपमा, OmniRoute ले सबै सक्रिय API-key प्रोभाइडर जडानहरूका लागि दर-सीमा queue सुरक्षा स्वतः सक्षम गर्छ (`getProviderCategory(provider) === "apikey"`)। यसले दर-संवेदनशील अपस्ट्रिम API key हरूतर्फ आउने अनुरोधहरू अपस्ट्रिम 429 त्रुटिहरूमा burst हुनुको सट्टा Bottleneck मार्फत queue र throttle हुन्छन् भनी सुनिश्चित गर्छ। सुरक्षा जाललाई `RATE_LIMIT_AUTO_ENABLE` वातावरण चर मार्फत ओभरराइड गर्न सकिन्छ (`false`/`0`/`off` ले असक्षम गर्छ, `true`/`1`/`on` ले बलपूर्वक सक्षम गर्छ), जसले निरन्तर ड्यासबोर्ड सेटिङभन्दा प्राथमिकता लिन्छ (**सेटिङ → Resilience** / `PATCH /api/resilience`)।

**प्रति-जडान `rateLimitProtection` को शब्दार्थ:**
प्रति-जडान दर-सीमा सुरक्षा प्रोभाइडर जडानहरूमा `rateLimitProtection` बुलियन फिल्ड मार्फत ट्र्याक गरिन्छ (SQLite मा `rate_limit_protection` को रूपमा निरन्तर):

- **स्पष्ट सक्षम (`rateLimitProtection === true`)**: प्रोभाइडर कोटि वा स्वतः-सक्षम सुरक्षा जाल सक्रिय छ कि छैन भन्ने कुराबाहेक, यस जडानका लागि दर-सीमा सुरक्षा स्पष्ट रूपमा सक्षम गरिएको छ।
- **स्पष्ट असक्षम (`rateLimitProtection === false`)**: स्पष्ट सुरक्षा असक्षम गर्छ, तर सक्रिय API-key जडानलाई विश्वव्यापी स्वतः-सक्षम सुरक्षा जालबाट **बाहिर निकाल्दैन**। `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) मा, `false` र `undefined` समान हुन्: केवल `rateLimitProtection === true` लाई मात्र स्पष्ट ओभरराइडको रूपमा लिइन्छ। यदि `rateLimitProtection` `false` छ (वा सेट गरिएको छैन), सक्रिय API-key जडानले अझै स्वतः-सक्षम सर्त मेल खान्छ र दर-सीमा सुरक्षित नै रहन्छ।
- **कुनै प्रति-जडान opt-out छैन**: अपरेटरले हाल अरूका लागि स्वतः-सक्षम सक्रिय राख्दै "यो एकल सक्रिय API-key जडान दर-सीमा queue सुरक्षाबिना चल्नुपर्छ" भनी व्यक्त गर्न सक्दैन। API-key जडानहरूलाई दर-सीमा queue बिना पूर्ण रूपमा चलाउन, सुरक्षा जाल विश्वव्यापी रूपमा बन्द गर्नुपर्छ (`RATE_LIMIT_AUTO_ENABLE=false` वा `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)।

**समर्थित लेखन पाथहरू:**

- **`POST /api/rate-limits`**: कुनै जडानका लागि `rateLimitProtection` टगल गर्ने समर्थित व्यवस्थापन लेखन पाथ (`{ connectionId: string, enabled: boolean }`)। यसलाई `enabled: true` सँग कल गर्दा स्पष्ट सुरक्षा सक्षम हुन्छ; `enabled: false` सँग कल गर्दा स्पष्ट सुरक्षा हटाइन्छ (यद्यपि स्वतः-सक्षम सक्रिय भएमा सक्रिय API-key जडानहरू विश्वव्यापी सुरक्षा जालअन्तर्गत नै रहन्छन्)।
- **`PUT /api/providers/[id]`**: जानाजानी `rateLimitProtection` स्वीकार वा फ्लिप गर्दैन (#11278)। `PUT /api/providers/[id]` मार्फत प्रोभाइडर जडान मेटाडेटा अद्यावधिक गर्दा निरन्तर दर-सीमा सुरक्षा स्थिति कहिल्यै परिवर्तन हुँदैन।

---

## 6. ढिलो-स्ट्रिम थ्रुपुट वाचडग (#9709)

वैकल्पिक `resilienceSettings.streamRecovery.throughputWatchdog` गार्डले अपस्ट्रिम पत्ता लगाउँदछ जसले अझै पनि भागहरू पठाउँदैछ तर कन्फिगर गरिएको उपयोगी-आउटपुट दर तल सहायक उत्पादन उत्पादन गर्दैछ। यो जानाजानी निष्क्रिय टाइमआउटबाट अलग छ: हृदयघात र मेटाडेटा रिसेट न त टाइमर र प्रगतिको रूपमा गणना गर्दैन। यो कडा प्रयासको अन्तिम मिति (#9153) बाट पनि फरक छ, जुन आउटपुट गुणस्तरको पर्वाह नगरी पूर्ण सुरक्षा छत रहन्छ।

वाचडगले गर्भपतन गर्न सक्नु अघि पूर्ण रोलिङ विन्डो पछि वार्म-अप अवधि चाहिन्छ। यसले च्याट पूर्णता र प्रतिक्रियाहरू API आउटपुट घटनाहरू (एक रूढ़िवादी UTF-8 बाइट प्रोक्सी) बाट पाठ डेल्टा गणना गर्दछ, प्रयोग-मात्र र खाली घटनाहरूलाई बेवास्ता गर्छ, र उपकरण-कल वा तर्क घटनाहरू उडानमा हुँदा निर्णय निलम्बन गर्दछ। यो पूर्वनिर्धारित रूपमा असक्षम गरिएको छ र `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` सँग सक्षम गर्न सकिन्छ (त्यो env मानले पूर्वनिर्धारित — बचत गरिएको `resilienceSettings.streamRecovery.throughputWatchdog.enabled` बुलियन जीतहरू मात्र दिन्छ; यस गाइडको शीर्षमा env-vs-ड्यासबोर्ड प्राथमिकता नोट हेर्नुहोस्); सञ्झ्याल, वार्म-अप, न्यूनतम दर, र न्यूनतम मापनयोग्य आउटपुट सामान्य लचिलोपन-सेटिङहरू सामान्यीकरण तहद्वारा बाँधिएका छन्।

सक्षम हुँदा, एक वाचडग रद्द गर्ने सक्रिय अपस्ट्रीम प्रयासमा मात्र लागू हुन्छ। कुनै पनि क्लाइन्ट-दृश्य बाइट्स अघि, अवस्थित समान खाता प्रारम्भिक-रिकभरी मार्गले प्रयास पुन: खोल्न सक्छ। प्रतिबद्धता पछि, स्ट्रिम कहिल्यै अन्धाधुन्ध पुन: प्ले हुँदैन; अवस्थित सुरक्षित मध्य-स्ट्रिम निरन्तरता सम्झौताले मात्र प्रत्यय स्टिच गर्न सक्छ। फाइनलाइजेशन एकल-शट रहन्छ, त्यसैले उपयोग लेखा र सेमाफोर रिलीज दोहोरिएको छैन।

---

## 7. अपस्ट्रीम स्थिति पुन: स्टेटमेन्ट (गलत कोटा त्रुटिहरू)

**दायरा:** एउटा अपस्ट्रीम गेटवे जसले गलत HTTP स्थितिको साथ अस्थायी कोटा थकान रिपोर्ट गर्दछ।

**उद्देश्य:** भ्रामक स्थिति BEFORE वर्गीकरण सच्याउनुहोस्, त्यसैले डाउनस्ट्रीम उपभोक्ताहरू (फलब्याक इन्जिन, कम्बो एग्रीगेसन, क्लाइन्ट-फेसिङ प्रतिक्रिया) असफलताको वास्तविक पुन: प्रयास योग्य प्रकृति देख्छन्।

केही गेटवेहरूले पुन: प्रयास गर्न नसकिने HTTP स्थितिको साथ TEMPORARY कोटा थकान संकेत गर्दछ। `agentrouter.org` मानक `429` को सट्टा चिनियाँ शरीर (`用户额度不足` / `额度不足`) सँग `403` (कहिलेकाहीँ `400`) फर्काउँछ। Claude कोड जस्ता ग्राहकहरूले `403` स्थायी रूपमा मान्छन् र सत्र रद्द गर्छन्, र सुधार नगरी फलब्याक इन्जिनले यसलाई कोटा घटनाको सट्टा `AUTH_ERROR` को रूपमा वर्गीकृत गर्नेछ।

**कार्यान्वयन:**

- रजिस्ट्री + matcher: `open-sse/config/upstreamStatusRestatement.ts` — नियमहरूको प्रति-प्रदायक सूची (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` मार्फत मेल खान्छ।
- कल साइट: `open-sse/handlers/chatCore.ts` मा `providerFailure:` ब्लक (रेखा 3654 वरपर), `parseUpstreamError()` त्रुटि HTTP स्थिति (`!providerResponse.ok`) को साथ अपस्ट्रिम प्रतिक्रिया पार्स गरेपछि, र कुनै पनि वर्गीकरण चल्नु अघि, त्यसैले प्रत्येक डाउनस्ट्रीम उपभोक्ताले सही स्थिति देख्छ। `200` SSE स्ट्रिम भित्र इम्बेड गरिएका त्रुटिहरू छुट्टै, पछि स्ट्रिम-पार्सिङ मार्ग पछ्याउँछन् र** होइन** यो हुकले कभर गरेको आज — एक ज्ञात सीमा हो, अझै एजेन्ट्रोउटरको गलत स्थिति (जुन त्रुटि HTTP स्थितिको रूपमा सतह) को लागि आवश्यक छैन।
- योग्यता पुन: प्रयास गर्नुहोस्: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) मा छ, त्यसैले पुन: गरिएको त्रुटिले मृत `403` को रूपमा सरफेस गर्नुको सट्टा वास्तविक पुन: प्रयास सञ्झ्याल बोक्छ।
- सिंथेटिक `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) मात्र पुन: प्राप्त प्रतिक्रियाले बताउँछ।** ग्राहक** ; यो आफैमा जडानको आन्तरिक cooldown/lockout अवधि — होइन जुन जुनसुकै संयन्त्रले वास्तवमा पुन: स्थापित त्रुटिलाई ह्यान्डल गर्दछ (कनेक्शन कूलडाउनको एस्केलेटिंग ब्याकअफ, §2, API-कुञ्जी प्रदायकहरूको लागि आधार `3s` ; वा मोडेल लकआउट, §3, प्रति-मोडल-कोटा प्रदायकहरू जस्तै agentrouter)। राउटरले 60s विन्डो भन्दा चाँडै आन्तरिक रूपमा पुन: प्रयास गर्न योग्य हुन सक्छ यसले क्लाइन्ट — जानबूझेर हेडरूममा विज्ञापन गर्दछ, बग होइन।

Permanent errors (agentrouter's `无权访问模型` — no access to this model) are NEVER restated: `excludeMarkers` vetoes the rule even when `textMarkers` hit, so the error keeps its original status and nothing retries it forever. The matching provider classification rule (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) is consulted by `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ the generic apikey-category `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — currently agentrouter-exclusive via the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in `providerErrorRules.ts`). The rule's declared 6h cooldown flows through as `fallbackResult.baseCooldownMs`, but it still feeds the pre-existing per-model-quota lockout path (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, unchanged by #10334 except for the cooldown source): it is clamped down to the operator's `mlSettings.maxCooldownMs` (default `1_800_000ms` / 30min), like every other model lockout, and the _persisted lockout reason_ stays the pre-existing hardcoded `"forbidden"`, not the rule's `"auth_error"` — only the cooldown duration is honored end-to-end, not the reason string. The connection itself stays active; sibling models on the same connection are unaffected.

पुन: स्थापित कोटा त्रुटिहरू (`额度不足`) उत्पादनमा प्रदायक नियममा पुग्छन् (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, यसको आफ्नै — को कुनै घोषित कूलडाउन छैन दृढता तहको मापन गरिएको ब्याकअफ पूर्वनिर्धारित लागू हुन्छ)। #10334 देखि, `scope` `ProviderErrorRuleMatch` मा IS अन्त-देखि-अन्त खपत गर्यो, तर** मात्र** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` अनुमति सूचीमा प्रदायकहरूका लागि (`providerErrorRules.ts` — आज मात्र `"agentrouter"`, `honorsRuleLockScope()` मार्फत गेट गरिएको)। प्रत्येक अन्य प्रदायकको लागि `scope` जानकारीमूलक रहन्छ, ठीक #10334 पहिले जस्तै। `checkFallbackError` ले मिल्दो नियमको दायरालाई `fallbackResult.ruleScope` को रूपमा देखाउँछ; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) साझा गार्ड हो जसले `ruleScope` लाई जडान-चौडा, स्व-रिकभरी सिग्नल (स्कोप `"connection"`, कारण `quota_exhausted`, कहिल्यै `permanent`, कहिल्यै `creditsExhausted` — स्थायी खाता राज्यको साथ भविष्यको नियम जोडा स्कोप `"connection"` विरुद्ध रक्षा गर्दैन) को रूपमा सम्मान गर्न वास्तवमै सुरक्षित छ भनेर पुष्टि गर्दछ। दुई उपभोक्ताहरूले यसलाई कल:

- **दृढता** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): पासथ्रु-प्रदायकमा पर्नुको सट्टा** प्रति मोडेल** तालाबन्दी शाखा (एजेन्टरूटर `passthroughModels: true` → `hasPerModelQuota()` रिटर्न `true` हो), यो लागू हुन्छ** अस्थायी जडान कूलडाउन** — `testStatus: "unavailable"` + `rateLimitedUntil`, कहिले पनि टर्मिनल स्थिति (`credits_exhausted`/`banned`/`expired`) — त्यसैले म्यानुअल प्रमाण रिसेटको आवश्यकताको सट्टा कूलडाउन ल्याप्स भएपछि जडान स्व-रिकभर हुन्छ। `disableCooling: true` (#2997) सँग जडानहरूको लागि छोडियो: त्यो अप्ट-आउटले प्रति-मोडेल लकआउट पनि छोड्छ, त्यसैले जडान राउटेबल रहन्छ (तल "प्रति-जडान कूलिङ अप्ट-आउट" हेर्नुहोस्)।
- **समान-अनुरोध कम्बो रूटिङ** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): एउटै गार्डले इन-मेमोरी `exhaustedConnections` सेट, कुञ्जी `${provider}:${connectionId}` मा जडान चिन्ह लगाउँछ। यो केवल एक बाँकी SAME-REQUEST लक्ष्य छोड्छ जुन आफैले पहिले नै आफ्नो लक्षित वस्तु (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` लुकअप अघि) — एक सादा मोडेल-सूची कम्बोमा बोक्छ, जहाँ भाइबहिनी लक्ष्यहरूले कुनै पिन गरिएको `connectionId` बोक्दैन र तिनीहरूको आफ्नै प्रतिकृयाको एक मात्र `connectionId` समाधान हुन्छ। `X-OmniRoute-Selected-Connection-Id` हेडर, त्यो कुञ्जी मिलान कहिल्यै हिट गर्दैन। त्यो सामान्य मामलाको लागि, भर्खरै समाप्त भएको खाता पुन: प्रयोग गर्ने बाँकी खुट्टा विरुद्धको वास्तविक सुरक्षा NOT यो सेट — हो यो माथिको दृढता तह हो (जोडनको `rateLimitedUntil` अब भविष्यमा छ) असफलताको लागि `transientRateLimitedProviders` दमन गर्ने यही गार्डसँग जोडिएको छ (हेर्नुहोस् "दुई-चरणको डिजाइन" र `targetExhaustion.ts` `isAgentrouterConnectionQuotaScope` z q टिप्पणी छोड्नुहोस्): अचिह्नित, `combo.ts` को `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) ले NOT प्रदायकको बाँकी खुट्टाहरूका लागि किक इन गर्छ, त्यसैले प्रमाण चयनको `rateLimitedUntil` फिल्टर (`src/sse/services/auth.ts:1238`) लाई सामान्य रूपमा सम्मान गरिन्छ र बाँकी खुट्टाले फरक, स्थिर-योग्य जडान वा कुनै पनि उपलब्ध जडान हुन सक्दैन — यो शाखा भर्खरै चिसो भएको जडानमा आफ्नो बाटो बलियो नगर्नुहोस्।

### दुई-चरण डिजाइन: स्थिति पुन: बयान, त्यसपछि वर्गीकरण

स्थिति रिस्टेटमेन्ट (`upstreamStatusRestatement.ts`) र प्रदायक वर्गीकरण नियमहरू (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) छुट्टाछुट्टै रजिस्ट्रीहरू हुन् जुन दुवै प्रदायक आईडी र टेक्स्ट मार्करहरूमा कुञ्जी हुन्छन्, तर तिनीहरू फरक ठाउँहरूमा चल्छन् र विभिन्न उद्देश्यहरू पूरा गर्छन्: पुन: बयानले `chatCore.ts` मा सुरुमा HTTP स्थिति पुन: लेख्छ; वर्गीकरण नियमहरूले फलब्याक `reason` छान्नुहोस् र `scope` (`model` / `provider` / `connection`) लाई `checkFallbackError()` (`open-sse/services/accountFallback.ts`) भित्र लक गर्नुहोस्।

वर्गीकरण नियमहरू मात्र पूर्ण त्रुटि देख्छन्** पाठ** ( `额度不足` जस्तै बडी मार्करहरू मिलाउन आवश्यक छ) `providerErrorRules.ts` — मा `FULL_TEXT_RULE_PROVIDERS` अनुमति सूचीमा सूचीबद्ध प्रदायकहरूको लागि हाल `"agentrouter"` मात्र। हरेक अर्काको लागि** निर्मित सूची** प्रदायक, `checkFallbackError` ह्यान्ड्स `getProviderErrorRuleMatch` मात्र संरचित त्रुटि (`{code, type}`), जुन header/status/code-based नियमहरूको लागि पर्याप्त छ तर शरीर-पाठ मार्करहरूमा अन्धो छ। सहायक `resolveRuleMatchBody()` यो चयन गर्दछ: अनुमति दिइएको प्रदायकहरूको लागि पूर्ण त्रुटि पाठ, अन्यथा संरचित त्रुटि। थप्दै a** बिल्ट-इन** `FULL_TEXT_RULE_PROVIDERS` लाई प्रदायक एक स्पष्ट प्रति-प्रदायक अप्ट-इन — हो यो अवस्थित छ ताकि सूचीमा नभएको प्रत्येक प्रदायकको लागि पूर्वनिर्धारित मार्ग बाइट-फर-बाइट अपरिवर्तित रहन्छ।

नियमको `scope` (`model` / `provider` / `connection`) `FULL_TEXT_RULE_PROVIDERS` बाट छुट्टै अप्ट-इन हो: `checkFallbackError` यसलाई `fallbackResult.ruleScope` को रूपमा मात्र देखाउँछ, र डाउनस्ट्रीम उपभोक्ताहरूले यसलाई `HONORS_RULE_LOCK_SCOPE_PROVIDERS` अनुमति सूचीमा एउटै फाइलमा ( `honorsRuleLockScope()` — मार्फत `"agentrouter"`) मा प्रदायकहरूका लागि जानकारीमूलक लेबल बाहेक अरू कुराको रूपमा सम्मान गर्छन्। माथिको "पुनर्स्थापित कोटा त्रुटिहरू" हेर्नुहोस् `scope: "connection"` मेलले वास्तवमा के गर्छ एक पटक प्रदायक त्यो अनुमति सूचीमा छ।

**#11104 — अपरेटर-घोषित नियमहरू दुवै अनुमति सूचीहरू बाइपास।** एक अपरेटरले यो फाइल सम्पादन नगरी `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) मार्फत रनटाइममा प्रति-प्रदायक नियम घोषणा गर्न सक्छ। `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — लाई सुरक्षित गर्नको लागि अनुमति दिने सूचीहरू पछि अपरेटर नियम गेट गर्दै** पूर्वनिर्धारित** बिल्ट-इन क्याटलग नियमहरू — को व्यवहारले त्यहाँ पहिले नै सूचीबद्ध गरिएका बाहेक प्रत्येक प्रदायकको लागि सेटिङ मेकानिजमलाई निष्क्रिय बनाउँछ, किनकि नियम घोषणा गर्नु पहिले नै अपरेटरको स्पष्ट अप्ट-इन हो। `resolveRuleMatchBody()` र `honorsRuleLockScope()` दुबैले `hasOperatorRuleForProvider()` पहिले जाँच गर्नुहोस्: अपरेटर नियम भएको प्रदायकले कच्चा त्रुटि पाठ प्राप्त गर्दछ र यसको घोषणा गरिएको `scope` सम्मानित हुन्छ, चाहे त्यो अनुमति सूचीमा पनि देखा पर्दैन।

**अपरेटर-घोषित नियमहरू** (`OperatorProviderErrorRule`): प्रत्येक नियममा एक वैकल्पिक `status` र एक वैकल्पिक `match` (त्रुटि पाठको सादा, केस-संवेदनशील सबस्ट्रिङ, RegExp कहिल्यै हुँदैन, त्यसैले यसले ReDoS हुन सक्दैन), र कम्तिमा दुई मध्ये एउटा सेट गर्नुपर्छ। जब दुवै सेट हुन्छन् तिनीहरू AND-ed हुन्छन्; मेटाइएको क्षेत्र कुनै पनि कुरासँग मेल खान्छ, त्यसैले `{match: "insufficient_quota"}` त्यो कोड बोक्ने कुनै पनि स्थितिसँग मेल खान्छ। पहिलो मिल्ने नियमले जित्छ। `cooldownMs` 30 दिन सम्म स्वीकार गर्दछ; कुलमा अधिकतम 50 नियमहरू।

**क्याच-सबै पूर्वनिर्धारितहरू** (`settings.providerErrorDefaults`, अप्ट-इन, `setOperatorProviderErrorDefaults` मार्फत सेट): 1 मिनेट देखि 30 दिन सम्म `cooldownMs` सँग `{[provider]: {cooldownMs, scope?, reason?}}` । कुनै अपरेटर नियम र कुनै बिल्ट-इन क्याटलग नियम मिलेन र 402, 403, 408, 429 र 5xx त्रुटिहरूमा मात्र पूर्वनिर्धारित लागू हुन्छ। अनुरोध-आकार त्रुटिहरू (400, 404, 409, 413, 422) र बेयर 401 हरू आफ्नै ह्यान्डलिंग राख्छन्। कुनै स्पष्ट `reason` बिना, कारण स्थितिबाट आउँछ, जसरी `classifyError` ले गर्छ। पूर्वनिर्धारित गणनालाई `hasOperatorRuleForProvider()` को लागि अपरेटर नियमको रूपमा गणना गरिन्छ, त्यसैले यसको `scope` (पूर्वनिर्धारित `"connection"`) लाई सम्मान गरिन्छ। पूर्वनिर्धारितको प्रभावकारी कूलडाउन यसको `cooldownMs` लामो हुन्छ र प्रदायकको आफ्नै पुन: प्रयास सङ्केत (`Retry-After`, `x-ratelimit-reset` वा शरीरमा रिसेट सङ्केत, जडान-कूलडाउन सेटिङ "अपस्ट्रीम पुन: प्रयास संकेतहरू प्रयोग गर्नुहोस्" सक्रिय हुँदा इन्जिनलाई समान सङ्केत दिन्छ), त्यसैले पूर्वनिर्धारितले छोटो अपस्ट्रिम पुन: प्रयास सङ्केतलाई छोटो स्ट्रेच गर्न सक्छ तर वास्तविक कटौती कहिल्यै गर्न सक्दैन। एक स्पष्ट अपरेटर नियमले यसको सटीक `cooldownMs` राख्छ। न कुनै नियम वा पूर्वनिर्धारितले `markAccountUnavailable` मा जडान-कूलडाउन गार्डहरूलाई बाइपास गर्दैन: सक्रिय, लामो कूलडाउन कहिल्यै छोटो हुँदैन र टर्मिनल स्थिति कहिल्यै ओभरराइट हुँदैन। `checkFallbackError` मा पहिले चल्ने बिल्ट-इन टेक्स्ट डिटेक्टरहरू (क्रेडिटहरू समाप्त, दैनिक कोटा, खाता निष्क्रिय) अझै पनि आफ्नै वाक्यांशहरूको लागि प्राथमिकता लिन्छन्।

**ज्ञात अंतर — `providerRuleRegistry` HTTP 400 को लागी कहिल्यै सल्लाह दिइदैन।** `checkFallbackError` को `BAD_REQUEST` शाखाले स्थिति 400 लाई पूर्ण रूपमा यसको आफ्नै ढाँचा arrays ( `accountFallback.ts` मा`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, आदि) मार्फत वर्गीकृत गर्दछ र यो माथिको `configuredRule`/`getProviderErrorRuleMatch` शाखामा पुग्नु अघि फर्कन्छ। `status: 400` सँग निर्मित क्याटलग नियम (वा अपरेटर नियम) सिन्ट्याक्टिक रूपमा मान्य छ तर कहिले पनि फायर हुँदैन। कुनै पनि अवस्थित नियमले आज 400 लाई लक्ष्य गर्दैन, त्यसैले उत्पादनमा कुनै पनि कुराले — असर गर्दैन तर भविष्यको 400 नियमले यो शाखालाई पहिले छुनु आवश्यक छ, जुन नियम थप्नु भन्दा ठूलो परिवर्तन हो (यसले ढाँचा-एरे व्यवहारमा भर परेका प्रत्येक प्रदायकको लागि 400 लाई पुन: वर्गीकृत गर्दछ) र एकल-प्रदायक नियम थपको दायरा बाहिर छ।

### नयाँ कोटा-गलत गेटवे थप्दै

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) मा एउटा नियम एरे दर्ता गर्नुहोस्। `textMarkers` प्रदायक-विशिष्ट राख्नुहोस्; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) सँग टक्कर हुने सामान्य अंग्रेजी वाक्यांशहरू कहिल्यै पुन: प्रयोग नगर्नुहोस्।
2. वैकल्पिक रूपमा दायाँ लक स्कोप छनोट गर्न `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) मा वर्गीकरण नियमहरू दर्ता गर्नुहोस् (खाता-व्यापी कोटाको लागि`connection`, प्रति मोडेल त्रुटिहरूको लागि `model` )। यो चरण केवल प्रदायकहरूका लागि उत्पादनमा प्रभावकारी हुन्छ जसका नियमहरूलाई पूर्ण त्रुटि पाठ (बडी मार्करहरू) चाहिन्छ: एउटै फाइलमा `FULL_TEXT_RULE_PROVIDERS` मा प्रदायक — थप्नुहोस् अन्यथा `checkFallbackError` संरचित `{code, type}` त्रुटिलाई नियम दिन्छ र शरीर-पाठ नियमले लाइभ ट्राफिकसँग कहिल्यै मेल खाँदैन। `status`/`headers` (जस्तै Opencode's वा Minimax's) मा विशुद्ध रूपमा मेल खाने नियमहरूलाई यो अप्ट-इन आवश्यक पर्दैन। अलग रूपमा, यदि नियमले `scope: "connection"` घोषणा गर्छ र अभिप्राय वास्तविक जडान-वाइड कूलडाउन प्लस समान-अनुरोध कम्बो स्किप हो भने (केवल एक सूचनात्मक लेबल होइन), एउटै फाइल — मा `HONORS_RULE_LOCK_SCOPE_PROVIDERS` मा प्रदायक आईडी थप्नुहोस् यो `markAccountUnavailable()` (र `src/sse/services/auth.ts`) मा `isAgentrouterConnectionQuotaScope()` -style `open-sse/services/combo/targetExhaustion.ts` गेट्स `applyComboTargetExhaustion()` ; यो बिना, `scope` अझै `fallbackResult.ruleScope` मार्फत बग्छ तर यसमा केहि पनि कार्य गर्दैन।
3. `tests/unit/upstream-status-restatement.test.ts` र `tests/unit/agentrouter-error-rules.test.ts` लाई प्रतिबिम्बित गर्ने एकाइ परीक्षणहरू थप्नुहोस् (अस्थायी / गैर-क्रेडिटहरू एक्स्टाउस्टेड गार्डहरू सहित, र — यदि प्रदायकलाई अनुमति सूची — आवश्यक छ भने `resolveRuleMatchBody()` त्यो प्रदायकको लागि मात्र पूर्ण पाठ फर्काउँछ)।

`chatCore.ts`, `classifyError`, वा कम्बोमा कुनै परिवर्तन आवश्यक छैन।

#### इग्रेस-बकेट गरिएको ताला (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (ओपनकोड परिवार) मा प्रदायकहरूलाई IP-बकेट गरिएको अपस्ट्रीमको रूपमा व्यवहार गरिन्छ (ओपनकोड फ्री टियर आईपी-बकेट गरिएको छ, खाता-बकेट गरिएको छैन — हेर्नुहोस् #9611): a status-429 वर्गीकृत `quota_exhausted`** वा** `rate_limit_exceeded` प्रत्येक अनुमोदित-पारिवारिक जडानलाई चिसो बनाउँछ जसको पछिल्लो ज्ञात निकास IP असफल जडानसँग मेल खान्छ, रोटेशनले N-1 ग्यारेन्टी-असफल अपस्ट्रिम कलहरू ( #10460/#10525 को रूपमा समान आकार) लाई बेवास्ता गर्न — प्रयास गर्न सक्नु अघि। `rate_limit_exceeded` जानाजानी समावेश गरिएको छ: `markAccountUnavailable` मार्गमा ओपनकोड-विशिष्ट नियमहरू कहिल्यै मिल्दैन ( `checkFallbackError` लाई कुनै headers/body हस्तान्तरण गरिएको छैन, `FULL_TEXT_RULE_PROVIDERS` मा छैन), त्यसैले 429 जसको शरीरमा सदस्यता-कोटा पाठ हुन्छ ("मासिक उपयोग सीमा पुग्यो") `quota_exhausted` लाई वर्गीकृत गरिएको छ (`buildSubscriptionQuotaFallback`; कोटा-टेक्स्ट-फ्री 429 ( `accountFallback.ts` दर सीमित) लाई `status_429` नियम `rate_limit_exceeded` को रूपमा वर्गीकृत गर्ने र अझै पनि IP परिवारलाई कूल डाउन गर्ने क्रममा `status_429` नियम — पुग्नु अघि cooldown)। अनुमति दिइएको प्रदायकको लागि IP-बकेट गरिएको दर सीमा समाप्त भएको कोटा जस्तै संकेत हो। इमानदार सीमाहरू:

- **उत्तम प्रयास** : तालाले `proxy_logs` बाट जडानको अन्तिम ज्ञात `egress_ip` समाधान गर्छ (24h विन्डो, सिंक्रोनस, कुनै क्यास छैन)। चिसो क्यास (egress IP कहिल्यै प्रोब गरिएको छैन) वा कुनै पङ्क्ति → असफल जडान अझै पनि शाखा द्वारा चिसो छ (आज जस्तै रेकर्ड गरिएको छ), केवल कुनै पनि भाइबहिनी लक गरिएको छैन।
- **कहिल्यै टर्मिनल छैन** : कूलडाउन एक नवीकरण कोटा विन्डो हो (`testStatus: "unavailable"`); स्थायी अवस्था कहिल्यै IP-स्तर संकेतबाट व्युत्पन्न हुँदैन। `disableCooling` जडानहरू शाखालाई पूर्ण रूपमा छोड्नुहोस्।
- **अनुमोदित परिवारका लागि लक ग्रेन्युलेरिटी परिवर्तनहरू** : यो स्कोप परिवर्तन हो, भाइबहिनी अनुकूलन मात्र होइन। ओपनकोड एक `passthroughModels` प्रदायक हो, त्यसैले यस शाखा अघि 429 ले प्रति-MODEL लकआउट उत्पादन गर्यो; यसले अब कुनै पनि भाइबहिनी बिना एकल जडान चलाउने अपरेटरको लागि जडान कूलडाउन — उत्पादन गर्दछ। ओपनकोड नियम तालिकाले पहिले नै सही (`scope: "connection"`, `providerErrorRules.ts`) घोषणा गरेको ग्रेन्युलारिटी हो , अहिलेसम्म कहिल्यै सम्मान गरिएको छैन किनभने ओपनकोड `HONORS_RULE_LOCK_SCOPE_PROVIDERS` मा छैन। शाखाले असफल जडानको कूलडाउन + `backoffLevel` आफै लेख्छ, जडान-स्कोप गरिएको एजेन्ट्रोउटर शाखालाई मिरर गर्दै, र — प्रति-मोडेल ब्लक फर्काउँछ र तलको जेनेरिक मार्ग कहिल्यै पुग्दैन।
- **कम्बो समावेश छ** : agentrouter शाखा जस्तै, स्कोपले जानाजानी `persistUnavailableState`/`isCombo` डाउनग्रेडलाई बेवास्ता गर्दछ एक कम्बो कलर 429 मा लागू हुन्छ। प्रति-मोडेल लकआउट यस स्कोपको कमजोर रूप होइन, यो गलत एकाई हो: यसले थकित IP बारे केही बोल्दैन, त्यसैले कम्बो रोटेशन एक बर्निङ कललाई ग्यारेन्टी राख्छ।
- **दाजुभाइ सुरक्षा** : एक भाइ पहिले नै टर्मिनल (banned/credits_exhausted) वा पहिले नै लामो कूलडाउनमा कहिल्यै ओभरराइट हुँदैन।
- **विशेष अनुमति सूची** : `EGRESS_BUCKETED_LOCK_PROVIDERS` फराकिलो हुनु भनेको मालिकको स्पष्ट निर्णय हो; कुनै जेनेरिक तारिङ छैन (ढाँचा #10334/#10419)। भाइबहिनी क्वेरीले SQL शाब्दिकको रूपमा दोहोर्याउनुको सट्टा उही अनुमतिसूचीलाई बाँध्छ, त्यसैले यसलाई फराकिलो बनाउँदा एक-लाइन परिवर्तन रहन्छ।
- **Egress IP रोटेशन, दुबै दिशाहरू** : लुकअप विन्डो (24 घन्टा) egress-IP क्यास TTL (5 मिनेट) भन्दा धेरै फराकिलो छ, त्यसैले "अन्तिम ज्ञात IP" इतिहास हो, हालको अवस्था होइन। यदि जडानको प्रोक्सी सञ्झ्याल भित्र घुमाइयो भने लक हुन सक्छ** मिस** एक वास्तविक रूपमा साझा गरिएको IP (रेकर्ड गरिएको IP नयाँ, अविच्छिन्न एक हो) — र सममित रूपमा यो हुन सक्छ** एक भाइबहिनीलाई शान्त गर्नुहोस् जुन पछि घुमाइएको छ** थकित IP बाट। दोस्रो केसको लागत त्यो भाइ एक कूलडाउन विन्डो; दुबैलाई इतिहासमा आधारित लुकअपको उत्कृष्ट प्रयास सीमाहरू स्वीकार गरिन्छ।
- **लागत** : `proxy_logs` को दुई बाउन्डेड स्क्यानहरू ( `idx_pl_timestamp` मार्फत विन्डो-फिल्टर गरिएको), केवल 429 फ्रिक्वेन्सीमा। कुनै नयाँ अनुक्रमणिका छैन (माइग्रेसन 134 YAGNI)। मध्यम आकारको वास्तविक-ट्राफिक DB प्रतिलिपिमा मापन गरिएको; उच्च-थ्रुपुट उदाहरणले समान सञ्झ्यालमा समानुपातिक रूपमा धेरै पङ्क्तिहरू राख्छ।

---

## अन्य लचिलोपन सुविधाहरू

- **22 मार्ग रणनीतिहरू** (प्राथमिकता, भारित, राउन्ड-रोबिन, सन्दर्भ-रिले, फिल-फर्स्ट, p2c, अनियमित, कम से कम प्रयोग गरिएको, लागत-अनुकूलित, रिसेट-अवेयर, रिसेट-सञ्झ्याल, म्याद-पहिलो, हेडरूम, कोटा-भारित, कडा-यादृच्छिक, स्वत:, lkgp, सन्दर्भ-अनुकूलित, पाइपलाइन अप्टिमाइज्ड, पाइपलाइन अप्टिमाइज गरिएको) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) हेर्नुहोस्।
- **रिसेट-सचेत मार्ग** (v3.8.0) — ले कोटा रिसेट समयद्वारा जडानहरूलाई प्राथमिकता दिन्छ।
- **पृष्ठभूमि मोड गिरावट** — a Responses API अनुरोध जुन च्याट पूराहरू मार्फत जान्छ `background: true` हराउँछ र लगमा चेतावनीको साथ सिंक्रोनस रूपमा पूरा हुन्छ। Responses API लाई प्रत्यक्ष रूपमा प्रयोग गर्ने प्रदायकहरूले यसलाई अझै समर्थन गर्दैनन्: [समस्या निवारण](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) हेर्नुहोस्।
- **गतिशील उपकरण सीमा पत्ता लगाउने** — ले प्रदायकहरूलाई बन्द गर्छ जब उपकरण गणना सीमा हिट हुन्छ।
- **आपतकालीन गिरावट** — `OMNIROUTE_EMERGENCY_FALLBACK` द्वारा नियन्त्रित; अपरेटरहरूले यसलाई पुन: सुरु नगरी फिचर फ्ल्याग पृष्ठबाट ओभरराइड गर्न सक्छन्। कम्बो लक्ष्यहरू र स्वचालित प्रोबहरू (ड्यासबोर्ड खाता परीक्षण, कम्बो प्रत्यक्ष परीक्षण, मूल्याङ्कनहरू) यसलाई कहिल्यै लिँदैनन्, त्यसैले परीक्षणले परीक्षण गरिएको खाताको आफ्नै त्रुटि रिपोर्ट गर्दछ।

---

## जब OmniRoute आफैमा पहुँचयोग्य छैन

प्रदायक सर्किट ब्रेकर, जडान कूलडाउन, र मोडेल लकआउट सबै गेटवे भित्र चल्छन्। यदि ग्राहक गेटवेमा पुग्न सक्दैन भने, यसले जडान त्रुटि प्राप्त गर्दछ। OmniRoute त्यो असफलतालाई रोक्न सक्दैन। ग्राहकले पुन: प्रयास गर्ने वा के सन्देश देखाउने निर्णय गर्दछ।

OmniRoute छिटो असफल हुन्छ र कुनै स्वचालित ग्राहक-साइड फलब्याक पठाउँदैन। गेटवे डाउन हुँदा सिधै प्रदायकलाई अनुरोधहरू पठाउँदा बजेट, मुख्य नीतिहरू, गार्डरेलहरू र अनुरोध लगहरू छोडिनेछ, र प्रयोगकर्ताको आफ्नै प्रदायक खातामा सूचना बिना बिल हुनेछ। OmniRoute बिना क्लाइन्ट प्रयोग गर्न, यसलाई स्पष्ट रूपमा स्विच गर्नुहोस्:

- `omniroute config disconnect claude` (वा `codex`) ले ग्राहकलाई आफ्नै प्रदायकमा फर्काउँछ। यसले गेटवे रोकिएकोसँग काम गर्दछ: यसले ग्राहकको कन्फिगरेसन फाइल मात्र सम्पादन गर्दछ र `<DATA_DIR>/backups/<tool>/` मा ब्याकअपहरू पुन: प्रयोग गर्दछ।
- `omniroute config reconnect claude` (वा `codex`) ले क्लाइन्टलाई OmniRoute मा फिर्ता इंगित गर्दछ सेटिङहरू बचत गर्दा यो जडान भएको बेला।

- `GET /api/health` प्रमाणीकरण बिना जीवन्तता जाँच गर्दछ।
- `GET /api/health/ping` तत्परता जाँच गर्दछ, डाटाबेसले प्रतिक्रिया दिन्छ कि गर्दैन।
- `GET /api/monitoring/health` ले प्रमाणीकृत कलरहरूलाई गहिरो स्वास्थ्य सिंहावलोकन दिन्छ।
- `omniroute launch <tool>` ग्राहक सुरु गर्नु अघि `/api/monitoring/health` जाँच गर्छ। यसले स्वचालित रूपमा स्थानीय गेटवे सुरु गर्न सक्छ। `--no-start` साथ, पहुँच गर्न नसकिने गेटवेले `GatewayUnreachable` र एक्जिट कोड `69` मा परिणाम दिन्छ।

OmniRoute बाट ग्राहक विच्छेद गर्न, [ग्राहक कन्फिगरेसन रिभर्ट गर्नुहोस्](../guides/UNINSTALL.md#revert-client-configuration) ।

---

## डिबगिङ

- Weighted कम्बोले `503 all_targets_cooling_down` जवाफ दिन्छ (`Retry-After` सेट गरिएको, `diagnostics.excluded` ले प्रत्येक टार्गेटलाई `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` सहित सूचीबद्ध गर्छ) → पुल कन्फिगर र जडान भएकै छ, प्रत्येक टार्गेट रिजिलियन्स टाइमरले बहिष्कृत गरिएको मात्र हो; `[COMBO] Weighted selection: every target excluded before dispatch — …` चेतावनीले कारणहरू र बाँकी सेकेन्डहरू उल्लेख गर्छ। उही कम्बोबाट आएको `404 no_executable_targets` भनेको कुनै रिजिलियन्स टाइमर संलग्न थिएन (चलाउन केही छैन, वा प्रत्येक खाता उपलब्धता प्रोबमा असफल भयो)। `targetResolution.ts` मा संकलन गरिएका बहिष्करणहरूबाट `open-sse/services/combo/pinRecovery.ts` मा निर्मित।
- कुनै प्रोभाइडरका सबै कुञ्जीहरू छोडियो → सर्किट ब्रेकर स्थिति र प्रत्येक कनेक्सनको `rateLimitedUntil`/`testStatus` दुवै जाँच्नुहोस्।
- रिसेट विन्डोपछि प्रोभाइडर स्थायी रूपमा बहिष्कृत → `getStatus()`/`canExecute()` को सट्टा कच्चा `state` पढिरहेको कोड।
- एउटा कुञ्जी असफल भयो, अरूले काम गर्नुपर्ने → सर्किट ब्रेकरभन्दा कनेक्सन कुलडाउनलाई प्राथमिकता दिनुहोस्।
- एउटा मात्र मोडेल असफल भयो → कनेक्सन कुलडाउनभन्दा मोडेल लकआउटलाई प्राथमिकता दिनुहोस्।
- स्थिति आफैं रिकभर हुनुपर्ने तर हुँदैन → भविष्यको टाइमस्ट्याम्प + समाप्त भएको स्थिति रिफ्रेस गर्ने रिड पाथ जाँच्नुहोस्। स्थायी स्थितिहरूमा म्यानुअल परिवर्तन आवश्यक हुन्छ।

---

## मोडेल अनुपलब्धता पुष्टि भयो

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` पूर्वनिर्धारित रूपमा बन्द छ र पुन: सुरु नगरी सक्षम गर्न सकिन्छ। यो स्थिर, एकल-कुञ्जी OpenAI जडानहरू र प्रमाणित अपस्ट्रीम च्याट-समाप्तिहरू वा प्रतिक्रिया अन्त्य बिन्दुसँग मिल्दो जडानहरूमा लागू हुन्छ। एक स्पष्ट HTTP 404 ले अपस्ट्रीममा पठाइएको सही मोडेल पहिचान गर्नुपर्छ। 24 घण्टा भित्र दुई स्वतन्त्र अनुरोधहरूले त्यो जडान, संशोधन, अन्त्य बिन्दु र मोडेलको लागि अनुपस्थिति पुष्टि गर्दछ। पुष्टि दोस्रो अवलोकन पछि 30 दिन समाप्त हुन्छ। समान दायराको लागि स्वीकार गरिएको सफल प्रतिक्रियाले यसलाई खाली गर्दछ, र प्रमाण वा अन्तिम बिन्दु परिवर्तनहरूले अद्यावधिक गरिएको जडानलाई नयाँ संशोधन दिन्छ। प्रोबहरूले अझै पनि मोडेल जाँच गर्न सक्छन्, र तिनीहरूको विफलताले पुष्टिकरणमा योगदान गर्दैन।

राउटिङले निश्चित लक्ष्यहरू छोड्छ र अझै अर्को जडान वा कम्बो लक्ष्य चयन गर्न सक्छ। यदि निश्चित अनुपस्थितिको कारणले कुनै पनि लक्ष्य योग्य रहँदैन भने, प्रत्यक्ष कुराकानीले `404 model_not_found` फर्काउँछ। म्याद समाप्तिले कहिले पनि ग्राहक-फेसिङ `Retry-After` आपूर्ति गर्दैन। क्याटलग दृश्यता र साधारण कूलडाउनहरू अलग-अलग व्यवस्थित छन्।

<a id="runtime-state--agent-quick-reference"></a>

## रनटाइम राज्य — एजेन्ट द्रुत सन्दर्भ

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) बाट शब्दशः सारियो त्यसैले एजेन्ट गाइड 40k सन्दर्भ बजेट अन्तर्गत रहन्छ। यो माथिका खण्डहरूको सघन, एजेन्ट-फेसिङ दृश्य हो; संख्यात्मक खण्डहरू पूर्ण सन्दर्भ रहन्छन्।

OmniRoute सँग तीन सम्बन्धित तर छुट्टै अस्थायी विफलता संयन्त्रहरू छन्। राउटिङ व्यवहार डिबग गर्दा तिनीहरूको दायरा अलग राख्नुहोस्। एक नजर नक्साको लागि [3-तह लचिलोपन रेखाचित्र](../diagrams/exported/resilience-3layers.svg) (स्रोत: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) हेर्नुहोस्।

### प्रदायक सर्किट ब्रेकर

**स्कोप** : सम्पूर्ण प्रदायक, जस्तै `glm`, `openai`, `anthropic`।

**उद्देश्य** : upstream/service स्तरमा बारम्बार असफल हुने प्रदायकलाई ट्राफिक पठाउन रोक्नुहोस्, त्यसैले एक अस्वस्थ प्रदायकले प्रत्येक अनुरोधलाई ढिलो गर्दैन।

**कार्यान्वयन** :

- कोर कक्षा: `src/shared/utils/circuitBreaker.ts`
- च्याट gate/execution तारिङ: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- रनटाइम स्थिति API: `src/app/api/monitoring/health/route.ts`
- साझा र्यापरहरू: `open-sse/services/accountFallback.ts`
- स्थायी राज्य तालिका: `domain_circuit_breakers`

**राज्यहरू** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: सामान्य यातायात अनुमति छ।
- `DEGRADED`: प्रारम्भिक-चेतावनी ब्यान्ड — विफलताहरूले गिरावटको थ्रेसहोल्ड पार गर्यो तर अझै ब्रेकर थ्रेसहोल्ड छैन; ट्राफिक अझै चल्छ, ड्यासबोर्डहरूले चेतावनी देखाउँछन्। वैध जडान परीक्षण वा कुनै नयाँ विफलता बिना शान्त विन्डोले यसलाई `CLOSED` मा फर्काउँछ (`docs/architecture/RESILIENCE_GUIDE.md` सँग विन्डो छ)।
- `OPEN`: प्रदायक अस्थायी रूपमा अवरुद्ध छ; कल गर्नेहरूले प्रदायक-सर्किट-ओपन प्रतिक्रिया वा कम्बो राउटिङ छोडेर अर्को लक्ष्य प्राप्त गर्छन्।
- `HALF_OPEN`: रिसेट टाइमआउट बितिसकेको छ; एक छानबिन अनुरोध अनुमति दिनुहोस्। सफलताले ब्रेकर बन्द गर्छ, असफलताले फेरि खोल्छ।

**पूर्वनिर्धारितहरू** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` मा `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` मा `src/sse/handlers/chatHelpers.ts` मार्फत खपत हुन्छ)। सम्पूर्ण-प्रदायक ब्रेकर `circuitBreakerThreshold` / `circuitBreakerReset` मा चल्छ:

| प्रोफाइल  | मा पतन हुन्छ | (`circuitBreakerThreshold`) मा खुल्छ | रिसेट (`circuitBreakerReset`) |
| -------- | ---------: | ---------------------------------: | ---------------------------: |
| OAuth    |        `5` |                                `8` |                        `60s` |
| API कुञ्जी |        `7` |                               `12` |                        `30s` |

एक `local` प्रोफाइल (`2` विफलताहरू / `15s`) `PROVIDER_PROFILES` मा पनि अवस्थित छ, तर यो ब्रेकरमा तार गरिएको छैन: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) ले `oauth` वा `apikey` मात्र स्वीकार गर्दछ, र `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ले ती दुई मध्ये एउटा फिर्ता गर्छ ( दर्ता नगरिएका प्रदायकहरूले `apikey` प्राप्त गर्छन्)।

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) र `providerCooldownMs` (5/10/1 min) — OAuth/API key/local लाई पनि परिभाषित गर्दछ, जहाँ स्थानीय मानहरू माथिको जस्तै कारणले निष्क्रिय छन्: यी शक्तिहरू** अप्ट-इन ग्लोबल प्रदायक कूलडाउनको विन्डो गेट** (`PROVIDER_COOLDOWN_ENABLED`, पूर्वनिर्धारित बन्द) `open-sse/services/providerCooldownTracker.ts` मा — एक प्रदायक-स्तर प्रविष्टिले `providerFailureWindowMs` भित्र `providerFailureThreshold` विफलता पछि कूलिंगको रूपमा गणना गर्छ, र त्यसपछि `providerCooldownMs` को लागि चिसो हुन्छ। तिनीहरू NOT छन् लाइभ ब्रेकरको थ्रेसहोल्डहरू — तिनीहरूलाई ब्रेकर व्यवहारको अपेक्षा गर्दै ट्युन नगर्नुहोस्। प्रत्येक पूर्वनिर्धारित `OMNIROUTE_PROVIDER_BREAKER_*` र `OMNIROUTE_CIRCUIT_BREAKER_*` env vars मार्फत ओभरराइड योग्य छ; रनटाइम-सही सन्दर्भ तालिका `docs/architecture/RESILIENCE_GUIDE.md` मा रहन्छ।

केवल प्रदायक-स्तर विफलता स्थितिहरूले प्रदायक ब्रेकर ट्रिप गर्नुपर्छ:

```ts
(408, 500, 502, 503, 504);
```

धेरैजसो `401`, `403`, वा `429` मामिलाहरू जस्तै सामान्य account/key/model त्रुटिहरूको लागि सम्पूर्ण-प्रदायक ब्रेकरलाई ट्रिप नगर्नुहोस्। ती सामान्यतया जडान कूलडाउन वा मोडेल लकआउटसँग सम्बन्धित छन्। एक सामान्य API-कुञ्जी प्रदायक `403` टर्मिनल provider/account त्रुटिको रूपमा वर्गीकृत नगरेसम्म पुन: प्राप्ति योग्य हुनुपर्छ।

ब्रेकरले अल्छी रिकभरी प्रयोग गर्दछ, पृष्ठभूमि टाइमर होइन। जब `OPEN` म्याद सकिन्छ, `getStatus()`, `canExecute()`, र `getRetryAfterMs()` जस्ता पढाइहरूले राज्यलाई `HALF_OPEN` मा रिफ्रेस गर्छ, त्यसैले ड्यासबोर्डहरू र कम्बो उम्मेद्वार निर्माणकर्ताहरूले म्याद सकिएको प्रदायकलाई सदाका लागि छोड्दैनन्।

### जडान कूलडाउन

**स्कोप** : एक प्रदायक connection/account/key.

**उद्देश्य** : उही प्रदायकलाई अनुरोधहरू जारी राख्नको लागि अन्य जडानहरूलाई अनुमति दिँदा अस्थायी रूपमा एउटा खराब key/account छोड्नुहोस्।

**कार्यान्वयन** :

- Write/update मार्ग: `src/sse/services/auth.ts::markAccountUnavailable()`
- खाता selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- कूलडाउन गणना: `open-sse/services/accountFallback.ts::checkFallbackError()`
- सेटिङहरू: `src/lib/resilience/settings.ts`

प्रदायक जडानहरूमा महत्त्वपूर्ण क्षेत्रहरू:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

खाता चयन गर्दा, जडान छोडिएको छ जब:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

कूलडाउनहरू पनि अल्छी हुन्छन्: जब `rateLimitedUntil` विगतमा हुन्छ, जडान फेरि योग्य हुन्छ। सफल प्रयोगमा, `clearAccountError()` `testStatus`, `rateLimitedUntil`, त्रुटि क्षेत्रहरू, र `backoffLevel` खाली गर्दछ।

पूर्वनिर्धारित जडान कूलडाउन व्यवहार:

- OAuth आधार कूलडाउन: `5s`।
- API-कुञ्जी आधार कूलडाउन: `3s`।
- API-कुञ्जी `429` अपस्ट्रीम पुन: प्रयास संकेतहरू (`Retry-After`, रिसेट हेडरहरू, वा पार्स गर्न मिल्ने रिसेट पाठ) उपलब्ध हुँदा रुचाउनु पर्छ।
- दोहोरिने रिकभरी विफलताहरूले घातीय ब्याकअफ प्रयोग गर्दछ:

```ts
baseCooldownMs * 2 ** failureIndex;
```

एन्टी-थन्डरिङ-हर्ड गार्डले एउटै जडानमा समवर्ती विफलताहरूलाई बारम्बार कूलडाउन विस्तार गर्न वा `backoffLevel` डबल-वृद्धि गर्नबाट रोक्छ।

टर्मिनल राज्यहरू कूलडाउनहरू होइनन्। `banned`, `expired` (जुन `EXPIRED_RETRY_MAX` मार्फत N बाउन्ड गरिएको पुन: प्रयास पछि मात्र टर्मिनल बन्छ), र `credits_exhausted` credentials/settings परिवर्तन वा अपरेटरले रिसेट नगरेसम्म अनुपलब्ध रहने उद्देश्य हो। क्षणिक कूलडाउन अवस्थाको साथ टर्मिनल अवस्थाहरू अधिलेखन नगर्नुहोस्।

### मोडेल तालाबन्दी

**स्कोप** : प्रदायक + जडान + मोडेल।

**उद्देश्य** : केवल एउटा मोडेल उपलब्ध नभएको वा त्यो जडानको लागि कोटा-सीमित हुँदा सम्पूर्ण जडान असक्षम गर्नबाट जोगिनुहोस्।

उदाहरणहरू:

- प्रति मोडेल कोटा प्रदायकहरू `429` फिर्ता गर्दै।
- एक हराएको मोडेलको लागि `404` फिर्ता गर्दै स्थानीय प्रदायकहरू।
- प्रदायक-विशिष्ट mode/model अनुमति विफलताहरू जस्तै चयन गरिएका Grok मोडहरू।

मोडेल लकआउट `open-sse/services/accountFallback.ts` मा रहन्छ र उही जडानलाई अन्य मोडेलहरू सेवा जारी राख्न दिन्छ।

### डिबगिङ मार्गदर्शन

- यदि प्रदायकका लागि सबै कुञ्जीहरू छोडिएका छन् भने, दुवै प्रदायक ब्रेकर अवस्था र प्रत्येक जडानको `rateLimitedUntil`/`testStatus` निरीक्षण गर्नुहोस्।
- यदि रिसेट विन्डो पछि प्रदायक स्थायी रूपमा बहिष्कृत देखिन्छ भने, कोडले `getStatus()`/`canExecute()` प्रयोग गर्नुको सट्टा raw `state` पढिरहेको छ कि छैन जाँच गर्नुहोस्।
- यदि एउटा प्रदायक कुञ्जी असफल भयो तर अरूले काम गर्नुपर्छ, प्रदायक ब्रेकरमा जडान कूलडाउनलाई प्राथमिकता दिनुहोस्।
- यदि एउटा मोडेल मात्र असफल भयो भने, जडान कूलडाउनमा मोडेल लकआउटलाई प्राथमिकता दिनुहोस्।
- यदि राज्यले स्व-पुन:प्राप्ति गर्नुपर्छ भने, यसमा भविष्यको timestamp/reset टाइमआउट र म्याद सकिएको अवस्थालाई रिफ्रेस गर्ने पढ्ने मार्ग हुनुपर्छ। स्थायी स्थितिहरूलाई म्यानुअल प्रमाण वा कन्फिगरेसन परिवर्तनहरू आवश्यक पर्दछ।

---

## TLS फिंगरप्रिन्टिङ र स्टेल्थ

प्रोभाइडर-विशिष्ट स्टेल्थ (JA3/JA4, CCH, अस्पष्टीकरण) अलग्गै दस्तावेजीकरण गरिएको छ — `docs/security/STEALTH_GUIDE.md` हेर्नुहोस् (git; `/docs` मा कम्पाइल गरिएको छैन)।

---

## लचीलोपन परीक्षण (चरण 8 · ब्लक C)

लचीलोपन तर्कका लागि एकाइ परीक्षणहरूभन्दा बाहिर, तीनवटा परीक्षणहरूले वास्तविक
तनाव/विफलता अवस्थाहरूमा रनटाइमलाई परीक्षण गर्छन् (सबै integration/nightly — कुनै पनि
ले PR लाई ब्लक गर्दैनन्):

| परीक्षण      | के                                                                                                                                                                               | चलाउने तरिका                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | नक्कली-अपस्ट्रिम नोडले वास्तविक latency/reset/timeout/503 इन्जेक्ट गर्छ; सर्किट ब्रेकर खुल्ने/रिकभर हुने र `checkFallbackError` ले 503 लाई रिकभर हुन सक्ने फलब्याकको रूपमा वर्गीकृत गर्छ भनी प्रमाणित गर्छ। | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` अन्तर्गत प्रत्येक `createSSEStream` मा ~५०० स्ट्रिमहरू; हिप सीमा भन्दा माथि बढ्यो भने असफल हुन्छ (OOM गार्ड #3069)।                                                             | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` विरुद्ध निरन्तर लोड; p95/त्रुटि थ्रेसहोल्डहरू।                                                                                                                  | `k6 run tests/load/k6-soak.js` (nightly) |

यसलाई `.github/workflows/nightly-resilience.yml` (cron + dispatch) ले अर्केस्ट्रेट गर्छ।
डिफल्ट `test:integration` मा, chaos र heap आफैं स्किप हुन्छन् (`RUN_CHAOS_INT`/`--expose-gc` बिना)।

---

## यह पनि हेर्नुहोस्

- [आर्किटेक्चर गाइड](./ARCHITECTURE.md) — प्रणाली आर्किटेक्चर र आन्तरिक विवरणहरू
- [प्रयोगकर्ता गाइड](../guides/USER_GUIDE.md) — प्रोभाइडरहरू, कम्बोहरू, CLI एकीकरण
- [अटो-कम्बो इन्जिन](../routing/AUTO-COMBO.md) — १६-कारक स्कोरिङ, मोड प्याकहरू
