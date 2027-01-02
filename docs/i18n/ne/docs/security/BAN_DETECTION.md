# Account-Ban / Banned-Keyword Detection (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute प्रदायकलाई संकेत गर्ने संकेतहरूको लागि अपस्ट्रीम त्रुटि प्रतिक्रियाहरू स्क्यान गर्दछ** खाता स्थायी रूपमा मरेको छ** (निलम्बित / निष्क्रिय / ToS-प्रतिबन्धित) र, जब मेल खान्छ, त्यो जडान एक मा सार्छ** टर्मिनल `banned` राज्य** त्यसैले यो अब अनुरोधहरूको लागि चयन गरिएको छैन। यो के हो** सेटिङहरू → लचिलोपन → प्रतिबन्धित कीवर्डहरू** सेटिङ्हरू कार्ड कन्फिगरहरू ("अतिरिक्त कुञ्जी शब्दहरू जसले स्थायी खाता प्रतिबन्ध पत्ता लगाउन ट्रिगर गर्दछ। बिल्ट-इन कुञ्जी शब्दहरू सधैं लागू हुन्छन्।")।

यस पृष्ठले बिल्ट-इन सूची, पत्ता लगाउने प्रवाह, यसको दायरा, कसरी सुरक्षित रूपमा अनुकूलन कुञ्जी शब्दहरू थप्ने, र फ्ल्याग गरिएको जडान कसरी पुन: प्राप्त गर्ने भन्ने कागजातहरू समावेश गर्दछ। टर्मिनल अवस्था आफैं लचिलोपन मोडेलको अंश हो — हेर्नुहोस् [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("टर्मिनल राज्यहरू")।

**सत्यको स्रोत:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), प्लस `open-sse/services/errorClassifier.ts` गैर-टर्मिनल प्रमाणिकरण वर्ग (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) को लागि र यसलाई खपत गर्ने 403 शाखाको लागि।

## बिल्ट-इन किवर्डहरू

यी 7 सबस्ट्रिङहरू सधैं लागू हुन्छन् (केस-संवेदनशील), कुनै पनि अनुकूलन सूचीको पर्वाह नगरी:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> प्रदायकहरूले उनीहरूको प्रतिबन्ध शब्दहरू परिवर्तन गर्दा यो सूची विकसित हुन्छ। आधिकारिक प्रतिलिपि `open-sse/services/accountFallback.ts` मा `ACCOUNT_DEACTIVATED_SIGNALS` छ; माथिको ब्लकलाई स्न्यापसटको रूपमा व्यवहार गर्नुहोस्।

### प्रतिबन्ध होइन: अपरेटर-कार्ययोग्य प्रमाणीकरण प्रम्प्ट

`verify your account to continue`** हुन्थ्यो** माथिको सूचीमा। यो प्रतिबन्ध संकेत होइन र अब `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` मा रहन्छ, जसले जडानलाई समाप्त गर्नुको सट्टा पुन:प्राप्ति योग्य `PROJECT_ROUTE_ERROR` को रूपमा वर्गीकृत गर्दछ।

Google क्लाउड कोड / Antigravity यसलाई `403 VALIDATION_REQUIRED` को रूपमा फर्काउनुहोस्। यो छ** स्वस्थ, पूर्ण-कोटा खाताहरूमा क्षणिक र फायरहरू** लाइभ डिप्लोइमेन्टमा — मापन गरियो (2026-09-25, `proxy_logs`): एउटा Antigravity जडानले 10 मिनेट भित्र यी 403 हरू मध्ये 33 फिर्ता गर्यो र `active` रह्यो, जबकि सबै 17 विन्डोहरूमा यसको कोटाको 100% समात्ने भाइबहिनी जडानलाई स्थायी रूपमा प्रतिबन्ध लगाइएको थियो।** एकल** एउटा। फरक यति मात्र थियो कि कुन प्रयासलाई सेवा दिइयो।

भिन्नता महत्त्वपूर्ण छ किनभने टर्मिनल म्याच `permanent: true` (1-वर्ष कूलडाउन, कहिल्यै स्वत: रिकभर हुँदैन), जबकि अपरेटरले ब्राउजरमा प्रमाणीकरण प्रम्प्ट खाली गर्दछ। प्रतिबन्ध सूचीमा वाक्यांश राख्नाले `classifyProviderError` मा रिकभरी क्लाउड-कोड 403 शाखालाई पनि यो शब्दको लागि पहुँचयोग्य बनाइयो, किनकि `accountDeactivated` पहिले — मूल्याङ्कन गरिएको छ त्यसैले [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) र [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) मा Gemini कोड असिस्टको लागि थपिएको प्रोजेक्ट-रूट रिकभरी कहिल्यै चल्न सक्दैन।

तीन छेउछाउ,** अलग** संकेत तालिकाहरू प्रतिबन्धित-कीवर्ड पत्ता लगाउने भाग हुन्:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota समाप्त भयो (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → टर्मिनल `credits_exhausted`
- `OAUTH_INVALID_TOKEN_SIGNALS` —** गैर टर्मिनल** ; टोकन रिफ्रेस रिकभर गर्न सकिन्छ।
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** गैर टर्मिनल** ; अपरेटरले खाता अपस्ट्रीम पुन: प्रमाणीकरण गर्नुपर्छ। `open-sse/services/errorClassifier.ts` मा बस्छ (अन्य दुई `accountFallback.ts` मा बस्छन्)। माथिको खण्ड हेर्नुहोस्।

नोट: सामान्य क्षणिक वाक्यांशहरू जस्तै**`rate limit`** / `429` दर-सीमा / जडान-कूलडाउन मार्ग द्वारा ह्यान्डल गरिन्छ र हो** होइन** प्रतिबन्ध संकेतहरू।

## पत्ता लगाउने प्रवाह

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- उक्त खेल ए** केस-संवेदनशील सबस्ट्रिंग** प्रतिक्रिया खोज्नुहोस्** शरीर** (`isAccountDeactivated`, `accountFallback.ts`)।
- ए** बिल्ट-इन** कुञ्जी शब्दहरू प्रदायकको आफ्नै शब्दहरूमा मात्र गणना हुन्छन्। एक HTML पृष्ठ प्रोक्सी वा CDN बाट प्रदायकको अगाडि आउँछ, त्यसैले यो निर्णय होइन। एउटा कुञ्जी शब्द जुन त्रुटि केवल उद्धरणहरू (`Unknown value: '...'`) बीचमा दोहोरिन्छ त्यो पनि होइन।** अनुकूलन** कुञ्जी शब्दहरूमा कुनै अपवाद छैन।
- स्थायी `banned` टर्मिनल कुनै पनि HTTP स्थितिमा प्रतिबन्धित-सिग्नल निकायमा आगो लगाउँछ** 408, 429 र 5xx बाहेक** (एक क्षणिक स्थिति जसले केवल प्रतिबन्ध वाक्यांश उद्धरण गर्दछ प्रतिबन्ध होइन), `markAccountUnavailable` → `checkFallbackError` मार्फत। साँघुरो**`deactivated`** लेबल इनलाइन `chatCore.ts` मार्ग द्वारा लेखिएको छ**HTTP 401 / 403** ( `classifyProviderError` → `ACCOUNT_DEACTIVATED` मार्फत वर्गीकृत) जब जडानमा कुनै अतिरिक्त API कुञ्जीहरू छैनन् र माथिको सेटिङले यसलाई बन्द गर्छ। सेटिङ अफ हुँदा, वा यसको दायरा बाहिर, त्यो पथले `banned` लेख्छ र `isActive` लाई जस्तै छोड्छ। नोट गर्नुहोस् `markAccountUnavailable()` पथले _different_ टर्मिनल स्थिति — लेख्छ**`expired`** — उही `ACCOUNT_DEACTIVATED` सङ्केतका लागि ( `resolveTerminalConnectionStatus` मार्फत), त्यसैले उही प्रतिबन्ध `deactivated` वा `expired` को रूपमा देखा पर्न सक्छ जुन प्रतिक्रियालाई ह्यान्डल गरेको बाटोमा निर्भर गर्दछ। (पुरानो कोड टिप्पणीले "जब 401 बडीमा यी स्ट्रिङहरू समावेश गर्दछ" — जसले हालको व्यवहारलाई बुझाउँछ।)
- टर्मिनल स्थितिहरू फिल्टर गरिएका सबै ठाउँमा `banned` जडान चयनबाट बहिष्कृत गरिएको छ (`isTerminalConnectionStatus`, कम्बो `QUOTA_BLOCKING_CONNECTION_STATUSES`)।

## स्कोप — जुन प्रदायकहरू स्क्यान गरिएका छन्

**सबै प्रदायकहरू।** चेक जेनेरिक त्रुटि-ह्यान्डलिंग पाइपलाइनमा चल्छ जुन प्रत्येक असफल अपस्ट्रीम अनुरोध — मार्फत प्रवाह हुन्छ।** होइन** OAuth/subscription स्क्र्यापरहरूमा गेट गरिएको। परिणामस्वरूप टर्मिनल अवस्था प्रति हो** जडान** , प्रति प्रदायक होइन।

त्यसले भन्यो, बिल्ट-इन _strings_ वास्तविक प्रतिबन्ध जोखिम (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity) को साथ subscription/OAuth प्रदायकहरू तर्फ उन्मुख छन्। एपीआई-कुञ्जी प्रदायकले डिटेक्टरलाई मात्र ट्रिप गर्नेछ यदि यसको त्रुटिको मुख्य भागले शाब्दिक रूपमा सबस्ट्रिङहरू समावेश गर्दछ।

`autoDisableBannedScope` (`all` | `subscription`, पूर्वनिर्धारित `all`) ले मिलान पनि `isActive=false` फ्लिप गर्छ कि गर्दैन भनेर नियन्त्रण गर्दछ। `subscription` भनेको लगइन-शैली सीटहरू (भुक्तानी सदस्यता र नि: शुल्क खाताहरू, वेब-कुकी सत्रहरू सहित)। यसले अझै पनि प्रिपेड API कुञ्जीहरूको लागि `testStatus=banned` रेकर्ड गर्छ तर तिनीहरूलाई रूटिङ पूलमा छोड्छ। टिकाऊ डिजाइन प्रति-प्रदायक र प्रति-खाता ओभरराइड हो; ग्लोबल एनम पहिलो कट हो।

`autoDisableBannedAccounts` बन्द (पूर्वनिर्धारित), वा दायरा बाहिर, अस्वीकार गरिएको खाताले `isActive=true` राख्छ। यसले अझै पनि कुनै ट्राफिक प्राप्त गर्दैन, किनकि `banned` स्थितिले मात्र यसलाई चयनबाट बहिष्कृत गर्दछ, र आवधिक प्रमाण-स्वास्थ्य परीक्षणले यसलाई छोड्छ: एक उत्तीर्ण प्रमाण परीक्षणले अपस्ट्रीमले अस्वीकार उठाएको प्रमाणित गर्दैन। ब्याकग्राउन्ड कार्यहरू जसले अपस्ट्रीमलाई आफ्नै रूपमा कल गर्दछ (मोडेल सिंक, मोडेल स्वास्थ्य जाँच, कोटा पिंगहरू र वेकअपहरू, रिसेट क्रेडिटहरू, दैनिक चेक-इन) `banned` खाता पनि छोड्छन्। टोकन रिफ्रेस, असफल जडान परीक्षण वा नयाँ कूलडाउनले बाँकी रहेको खाताको `banned` स्थितिलाई प्रतिस्थापन गर्दैन।

## अनुकूलन प्रतिबन्धित किवर्डहरू

मा कुञ्जी शब्दहरू थप्नुहोस् वा हटाउनुहोस्** सेटिङहरू → लचिलोपन → प्रतिबन्धित कीवर्डहरू** ( `PATCH /api/settings` मार्फत विश्वव्यापी `customBannedSignals` सेटिङको रूपमा कायम छ)। तिनीहरू हुन्** मा थपियो** बिल्ट-इन सूची — कहिल्यै प्रतिस्थापन — र `setCustomBannedSignals()` मार्फत बचतमा (र स्टार्टअपमा) हट-रिलोड गर्नुहोस्। प्रत्येक कुञ्जी शब्द 200 क्यारेक्टरहरूमा क्याप गरिएको छ; त्यहाँ कुनै array-लम्बाइ सीमा छैन।

**⚠ गलत-सकारात्मक जोखिम — विशिष्ट वाक्यांशहरू छान्नुहोस्।** पत्ता लगाउने सम्पूर्ण प्रतिक्रिया शरीरमा कच्चा सबस्ट्रिङ मिल्दो हो, र एक मिल्दो हो** स्थायी** (१-वर्ष कूलडाउन, म्यानुअल रिकभरी)। एक व्यापक कुञ्जी शब्दले पूर्ण रूपमा स्वस्थ जडानलाई प्रतिबन्ध लगाउन सक्छ:

- **खराब:** `quota`, `limit`, `error`, `denied` — धेरै क्षणिक त्रुटिहरूमा देखा पर्दछ।
- **राम्रो:** पूर्ण प्रतिबन्ध वाक्यहरू, जस्तै `your account has been suspended for`, `account permanently banned`, `violation of our terms`।

प्रदायकले वास्तविक प्रतिबन्धमा फर्काउने सबैभन्दा लामो अस्पष्ट वाक्यांशलाई प्राथमिकता दिनुहोस्। शंकामा, पहिले जडानको `lastError` हेर्नुहोस्, त्यसपछि सही शब्द थप्नुहोस्।

## फ्ल्याग गरिएको जडान पुन: प्राप्ति गर्दै

टर्मिनल `banned` / `deactivated` राज्यहरू** कहिल्यै स्वत: पुन: प्राप्ति** (तिनीहरूलाई प्रोएक्टिभ-रिकभरी टिक — बाट बहिष्कृत गरिएको छ केवल `unavailable` कूलडाउनहरू आफैं रिकभर हुन्छन्)। एक अपरेटरले तिनीहरूलाई स्पष्ट रूपमा खाली गर्नुपर्छ:

1. **जडान पुन: परीक्षण गर्नुहोस्** ड्यासबोर्ड —** परीक्षण** कार्य (`POST /api/providers/{id}/test`); सफल जाँचले `testStatus` `active` मा रिसेट गर्छ र त्रुटि क्षेत्रहरू खाली गर्दछ।
2. **प्रमाणहरू पुन: प्रमाणीकरण / सम्पादन गर्नुहोस्** — OAuth प्रदायकहरूको लागि, फेरि साइन इन गर्नुहोस्; API-कुञ्जी प्रदायकहरूको लागि, नयाँ कुञ्जी बचत गर्नुहोस्। प्रदायक create/import मार्गहरू सेट `isActive = true`। टोकन रिफ्रेसले मात्र छोडिएको खाता खाली गर्दैन।
3. **जडान पुन: सक्षम गर्नुहोस्** — यदि `isActive = false` सेट गर्नुहोस् (स्कोप `all`, वा OAuth/cookie/session जडानको लागि `subscription` ), खाता फिक्स गरेपछि यसलाई फेरि टगल गर्नुहोस्। यदि खाता खोलिएको थियो भने, यसलाई बन्द र फेरि टगल गर्नुहोस्। कुनै पनि तरिकाले अर्को आवधिक प्रमाण परीक्षणले स्थिति खाली गर्न सक्छ, Kimi कोडिङ खाताहरू बाहेक, जसको अस्वीकार कुनै जडान परीक्षण स्पष्ट हुँदैन।

त्यहाँ कुनै छुट्टै "स्पष्ट प्रतिबन्ध झण्डा" बटन छैन — रिकभरी [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) मा सामान्य टर्मिनल-स्टेट नियमसँग मिल्ने, पुन: परीक्षण, पुन: प्रमाणीकरण, वा पुन: सक्षम छ।

## प्रोब पृथकीकरण (मोडेल test-all)

`runAsProbe` भित्र कार्यान्वयन गरिएका मोडेल test-all / स्वास्थ्य-जाँच
डिस्प्याचहरूबाट आएको **प्रोब-मूल असफलता** ले जडानलाई पुलबाट कहिल्यै हटाउँदैन
(#9817): यसलाई **दृश्यताका लागि रेकर्ड गरिन्छ** (`last_error`,
`last_error_type`, `error_code`, `last_error_at`), तर यसले राउटिङका
**प्रत्येक** परिवर्तनलाई छोड्छ — कूलडाउनहरू, टर्मिनल स्थिति (`banned` /
`deactivated` / `credits_exhausted`), प्रति-मोडेल लकआउटहरू, प्रदायक
सर्किट ब्रेकर, 5-मिनेटको कोटा क्यास, OAuth टोकन रिफ्रेस र स्वतः-असक्षमीकरण।
केवल वास्तविक अनुरोध-पथको असफलताले निष्क्रिय पार्छ। रेकर्ड गरिएको त्रुटिले
फ्ल्याग गरिएको खातालाई ट्राफिक सेवा गरिरहेकै अवस्थामा ड्यासबोर्डमा देखिने
बनाउँछ।

एकल निर्णय बिन्दु `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`) हो, जसलाई प्रोब-मूल असफलताबाट राउटिङ
अवस्था परिवर्तन गर्न सक्ने **प्रत्येक** स्थानले परामर्श गर्छ:

- `markAccountUnavailable` (`auth.ts`) — रेकर्ड-मात्र (`lastError` कच्चा टेक्स्ट,
  `lastErrorType`, `errorCode`, `lastErrorAt`; जानाजान **कुनै**
  `backoffLevel` छैन, किनकि त्यसले छनोट-समयको स्वतः-क्षय ट्रिगर गरी
  रेकर्ड मेटाउने थियो)
- `maybeAutoDisableBannedAccount` — कुनै स्वतः-असक्षमीकरण हुँदैन
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (रेकर्ड-मात्र,
  कुनै टर्मिनल `credits_exhausted` छैन), GEO_BLOCKED (24h बहिष्करण छैन),
  MODEL_NOT_FOUND (कुनै `lockModel` छैन), codex 429 खाता-रोटेसन फेलओभर
  (कुनै `markCodexScopeRateLimited` छैन, स्थायी रूपमा भण्डारित
  `rate_limited_until` छैन, सत्र-अफिनिटी क्लियर हुँदैन),
  `persistCodexQuotaState` (कोटा-अवस्था लेखिँदैन, क्यास अमान्य गरिँदैन),
  `recordKeyHealthStatus` (कुञ्जी-स्वास्थ्य रोटेटरमा कुनै परिवर्तन हुँदैन)
- OAuth रिफ्रेस — एक्जिक्युटर बेसको सक्रिय रिफ्रेस
  (`base.ts` `execute()`, कुनै रिफ्रेस-टोकन रोटेसन खपत हुँदैन) र
  `chatCore` को प्रतिक्रियात्मक 401/403 पथ (कुनै `expired` निष्क्रियता हुँदैन)
- `chat.ts` — प्रदायक सर्किट ब्रेकर र 5-मिनेटको कोटा क्यास
  (`markAccountExhaustedFrom429`) कहिल्यै अवनत हुँदैनन्

रेकर्ड गरिएको त्रुटिले फ्ल्याग गरिएको खातालाई ट्राफिक सेवा गरिरहेकै अवस्थामा
ड्यासबोर्डमा देखिने बनाउँछ। नोट: वास्तविक पथको `slice(0,100)` काटछाँटभन्दा
भिन्न रूपमा, प्रोब रेकर्डले **कच्चा** (नकाटिएको) त्रुटि टेक्स्ट भण्डारण गर्छ।

test-all लाई मर्मतसम्भार उपकरणका रूपमा प्रयोग गर्ने अपरेटरहरूले निम्नमध्ये
कुनै एकमार्फत ऐतिहासिक व्यवहार (प्रोबलाई वास्तविक जेनेरेसनका रूपमा गणना
गरिने) पुनर्स्थापित गर्न सक्छन्:

- `probeCanDisable` सेटिङ (`{"probeCanDisable": true}` सहित
  `POST /api/settings`, वा प्रत्यक्ष `key_value` DB सम्पादन), वा
- फिचर फ्ल्याग **`PROBE_CAN_DISABLE=true`** (env वा DB ओभरराइड; सेटिङमाथि
  प्राथमिकता पाउँछ)।

फेल-सेफ: फ्ल्याग वा सेटिङ लुकअपले अपवाद फ्याँकेमा, पृथकीकरण ON नै रहन्छ।

## स्रोत फाइलहरू

| सरोकार                         | फाइल                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| सिग्नल तालिकाहरू + मिलान         | `open-sse/services/accountFallback.ts`                                                                        |
| टर्मिनलाइजेसन / स्थायित्व          | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| स्वतः-अक्षम गर्ने दायरा            | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| इनलाइन वर्गीकरण                 | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| टर्मिनल-अवस्था पुनःप्राप्ति बहिष्करण | `src/lib/quota/connectionRecovery.ts`                                                                         |
| अनुकूलित-किवर्ड रनटाइम लोड        | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| सेटिङ्स UI                       | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
