# Release Checklist (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> सुव्यवस्थित रिलीज़ प्रवाह जो स्वचालन के लिए Claude कोड कौशल का लाभ उठाता है।
>
> **रिलीज़ के बीच queue/branch हरा रखें:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` परिवार + `npm run check:release-green` + `/babysit` + रात्रिकालीन) देखें। इसे समय-समय पर — और विशेष रूप से चलाना** पहले** यह चेकलिस्ट — रिलीज़ PR हरा प्रारंभ करती है।

## संक्षेप में

```bash
# 1. वर्ज़न बढ़ाएँ + CHANGELOG जनरेट करें (कौशल)
/version-bump-cc patch    # या minor/major

# 2. स्थानीय रूप से गुणवत्ता गेट चलाएँ
npm run check              # लिंट + परीक्षण
npm run test:coverage      # पूर्ण कवरेज गेट (60/60/60/60)

# 3. बिल्ड और स्मोक परीक्षण
npm run build
npm run test:e2e           # वैकल्पिक, लेकिन अनुशंसित

# 4. रिलीज़ जनरेट करें (कौशल)
/generate-release-cc

# 5. डिप्लॉय करें (कौशल)
/deploy-vps-both-cc        # या akamai-cc / local-cc

# 6. रिलीज़ साक्ष्य कैप्चर करें (कौशल)
/capture-release-evidences-cc
```

## npm विश्वसनीय प्रकाशन (v3.8.51 से डिफ़ॉल्ट) — अनुरोध पर मंचित, फ़ॉलबैक के रूप में प्रत्यक्ष

`npm-publish.yml` के माध्यम से प्रकाशित करता है** एनपीएम विश्वसनीय प्रकाशन (OIDC)** डिफ़ॉल्ट रूप से: `stage-npm` जॉब (github-होस्टेड) उस रन के लिए अल्पकालिक npm क्रेडेंशियल के लिए GitHub के आईडी-टोकन का आदान-प्रदान करता है, रिपॉजिटरी सीक्रेट्स में कोई लंबे समय तक चलने वाला npm टोकन नहीं —, कोई 2FA प्रॉम्प्ट नहीं है, उद्गम संलग्न है। यह अब बायपास एनपीएम प्रतिबंधों का मामला है, जो टोकन 2एफए को छोड़ देते हैं उन्हें हटा दिया जा रहा है; यह WS1.3 गारंटी को बनाए रखते हुए परियोजना के v3.8.48 तक के पूर्ण स्वचालित प्रवाह को पुनर्स्थापित करता है (एक लीक हुआ टोकन अकेले प्रकाशित नहीं हो सकता है — कोई टोकन नहीं है)।

**एक बार का सेटअप (मालिक):** npmjs.com → पैकेज `omniroute` → सेटिंग्स → _विश्वसनीय प्रकाशक_ → GitHub: मालिक `diegosouzapw`, रेपो `OmniRoute`, वर्कफ़्लो `npm-publish.yml` (पर्यावरण: कोई नहीं)। जब तक वह मौजूद नहीं होता, स्वचालित चरण `ENEEDAUTH` के साथ विफल हो जाता है: `publish_mode=staged` (नीचे) या `direct` के साथ पुनः प्रेषण।

**प्रत्येक टैग से पहले आवश्यक:** अंतिम प्रतिबद्धता पर `dry_run=true` के साथ `npm-publish.yml` भेजें। यह टारबॉल को प्रकाशन के तरीके से बनाता है, पैक करता है, बूट करता है और स्थापित करता है, बिना प्रकाशन के; रन सारांश SHA-256 को रिकॉर्ड करता है।

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **हरा** इसका मतलब है कि `publish` और प्रत्येक `validate-npm-install` चरण सफल हो गया और प्रकाशन कार्य छोड़ दिए गए।
- **लाल** मतलब कोई टैग नहीं: रिलीज शाखा को ठीक करें और नए प्रमुख का पूर्वाभ्यास करें।
- जब भेजी गई फ़ाइल रिहर्सल के बाद से बदल जाती है, या जब यह 24 घंटे से अधिक पुरानी हो जाती है, तो दोबारा रिहर्सल करें: `npm install` जिस दिन यह चलता है उस दिन निर्भरता सीमा को हल करता है।
- टैग `main` की प्रतिबद्धता पर जाता है। `git fetch origin main` चलाएँ। यदि `git diff --name-only <rehearsed commit> origin/main` किसी फ़ाइल को सूचीबद्ध करता है जो शिप करती है, `main` भी पूर्वाभ्यास करें (`--ref main`)।

### चरणबद्ध प्रकाशन (अनुरोध पर — `publish_mode=staged`)

एनपीएम-प्रकाशन वर्कफ़्लो अब सीधे प्रकाशित नहीं होता है: यह पैक किए गए टारबॉल (`check:pack-boot`) को बूट करता है और फिर `npm stage publish` — चलाता है, सटीक बाइट्स रजिस्ट्री पर पार्क किए जाते हैं,** इंस्टॉल करने योग्य नहीं** जब तक मालिक मंजूरी न दे दे. मानव 2FA गेट सबूत को AFTER के लिए ले जाया गया, उससे पहले नहीं।

**वर्कफ़्लो के हरा होने के बाद स्वामी प्रवाह:**

1. `npm stage list omniroute` — स्टेज आईडी ढूंढें (वर्कफ़्लो सारांश में भी मुद्रित)।
2. चरणबद्ध बाइट्स सत्यापित करें (अनुशंसित): `npm stage download <id>`, फिर डाउनलोड किए गए टारबॉल को एक अस्थायी उपसर्ग में स्थापित करें और इसे बूट करें (`npm run check:pack-boot` उसी पैक को स्वचालित करता है→ install → बूट निर्णय CI में)।
3. `npm stage approve <id>` — 2FA प्रॉम्प्ट IS प्रकाशित करें। `npm stage reject <id>` त्याग देता है।
4. पोस्ट-पब्लिश नेट: पोस्ट-पब्लिश सत्यापनकर्ता (v3.8.49 योजना काWS1.4) सार्वजनिक रजिस्ट्री से प्रकाशित संस्करण को एक साफ कंटेनर में स्थापित करता है और इसे बूट करता है।

**आपातकालीन फ़ॉलबैक:** `publish_mode=direct` के साथ `workflow_dispatch` विरासत को तत्काल `npm publish` पुनर्स्थापित करता है (केवल तभी उपयोग करें यदि स्टेजिंग स्वयं गलत व्यवहार करती है; रिकॉर्ड क्यों करें)।

**एक बार का सख्तीकरण (मालिक, npmjs.com):** `omniroute` के लिए विश्वसनीय प्रकाशक को स्टेज-ओनली मोड में कॉन्फ़िगर करें ताकि एक लीक हुआ लंबे समय तक चलने वाला टोकन कहीं से भी सीधे `npm publish` न कर सके — CI केवल स्टेज कर सके; केवल स्वामी की 2FA रिलीज़ होती है।

**टूटी-पुरानी कलाकृति प्लेबुक (अपरिवर्तित):** डिफ़ॉल्ट रिफ्लेक्स के रूप में `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (मिनट, प्रतिवर्ती); `npm unpublish` केवल 72h/no-dependents विंडो के अंदर और पहली चाल के रूप में कभी नहीं। Docker: किसी संस्करण टैग को कभी भी दोबारा न लिखें — रोलबैक `latest` को अंतिम अच्छे डाइजेस्ट की ओर पुनः निर्देशित कर रहा है।

**Docker हब `latest` (प्रत्येक स्थिर SemVer प्रकाशन पर आवश्यक):** `docker-publish` वर्कफ़्लो को टैग करना होगा** दोनों** `X.Y.Z` और, जब `should-promote-latest.sh` सहमत होता है तो यह उच्चतम स्थिर SemVer है, `:latest` इसके साथ** वही डाइजेस्ट** . कार्य के बाद: हब `latest` डाइजेस्ट नए SemVer डाइजेस्ट के बराबर है और `last_updated` स्थानांतरित हो गया है। `:latest` पुराने बिल्ड पर न छोड़ें जबकि रिलीज़ नोट्स उन सुधारों के बारे में बात करते हैं जो केवल git पर मौजूद हैं। क्विकस्टार्ट लिखें `:latest` उपयोग करें; GitOps `X.Y.Z` पिन करते रहना चाहिए। [Docker रिलीज़ चैनल](../guides/DOCKER_GUIDE.md#release-channels) और #10317 देखें।

**Docker हब संगठन रिपॉजिटरी (`cheaperinference/omniroute`):** Docker हब नामस्थानों के बीच एक रिपॉजिटरी को स्थानांतरित नहीं कर सकता है, इसलिए `diegosouzapw/omniroute` अपना पुल इतिहास और प्रत्येक रिलीज़ रखता है, और `docker-publish` का `mirror-org-dockerhub` कार्य प्रत्येक रिलीज़ किए गए संस्करण (और प्रचारित होने पर `:latest` ) को `ghcr.io/cheaper-inference/omniroute` से संगठन रिपॉजिटरी में कॉपी करता है। इसे `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` रहस्यों की आवश्यकता है; उनके बिना कार्य "Docker हब ऑर्ग मिरर स्किप्ड" चेतावनी के साथ हरा रहता है और अन्य रजिस्ट्रियां सामान्य रूप से प्रकाशित होती हैं। वहां जारी संस्करण को बाद में प्रकाशित करने के लिए, चलाएँ** क्रियाएँ → मिरर Docker छवि को Docker हब org → पर वर्कफ़्लो चलाएँ** `version=X.Y.Z` के साथ (और उच्चतम स्थिर संस्करण के लिए `promote_latest` ): यह मौजूदा छवियों की प्रतिलिपि बनाता है, कोई पुनर्निर्माण नहीं। उस रिपॉजिटरी का Docker हब अवलोकन हाथ से सेट किया गया है: जो API इसे संपादित करता है वह संगठन एक्सेस टोकन को अस्वीकार कर देता है। `deploy/dockerhub/README.md` की सामग्री चिपकाएँ, वही फ़ाइल जो प्रकाशन वर्कफ़्लो `diegosouzapw/omniroute` को भेजता है।

वही वर्कफ़्लो 2027-06-30 तक प्रत्येक रिलीज़ को लीगेसी GHCR पैकेज `ghcr.io/diegosouzapw/omniroute` में कॉपी करता है, इसलिए इसमें पिन किए गए इंस्टॉल अभी भी अपडेट होते रहते हैं; इसके सूचकांक में " `ghcr.io/cheaper-inference/omniroute` में स्थानांतरित" विवरण दिया गया है। इसे `GHCR_LEGACY_TOKEN` रहस्य ( `write:packages` के साथ `diegosouzapw` का एक क्लासिक व्यक्तिगत एक्सेस टोकन) की आवश्यकता है; इसके बिना वह कार्य "लीगेसी GHCR मिरर स्किप्ड" चेतावनी के साथ छूट जाता है।

### जमे हुए रिलीज़ के लिए उम्मीदवार की छवि

एक बार जब यह डिफ़ॉल्ट शाखा बनना बंद कर देता है तो`docker-publish` स्किप्स रिलीज़ शाखा में चला जाता है। टैग करने से पहले मैन्युअल रूप से चलाएं**Docker उम्मीदवार छवि** `ref` के साथ फ्रोज़न रिलीज़ शाखा या पूर्ण प्रतिबद्ध SHA पर सेट करें। वर्कफ़्लो छवि बनाता है, लॉगिन और पासकीज़ का स्मोक-परीक्षण करता है, और डिफ़ॉल्ट रूप से छवि को प्रकाशित किए बिना 3-दिवसीय रन आर्टिफ़ैक्ट के रूप में रखता है।

### DigitalOcean मार्केटप्लेस छवि

एक बार जब वर्कफ़्लो डिफ़ॉल्ट शाखा तक पहुँच जाता है, [तोDigitalOcean मार्केटप्लेस इमेज वर्कफ़्लो](../../.github/workflows/digitalocean-marketplace.yml) सफल हो सकता है** Docker हब पर प्रकाशित करें** एक स्थिर टैग के लिए दौड़ें। रिपॉजिटरी वेरिएबल `DO_MARKETPLACE_AUTO` केवल अनसेट या `off` होने पर मैन्युअल प्रेषण के लिए डिफ़ॉल्ट होता है। स्नैपशॉट के लिए `build` का उपयोग करें और परीक्षण किए गए स्नैपशॉट को समीक्षा के लिए भेजने के लिए HTTPS स्मोक टेस्ट या `submit` उपयोग करें। मौजूदा स्नैपशॉट के साथ स्वचालित रन स्किप संस्करण।

पुनर्निर्माण के लिए रिलीज़ संस्करण के साथ मैन्युअल रूप से भेजें। डिफ़ॉल्ट `submit=false` बनाता है और धूम्रपान-परीक्षण करता है; `submit=true` भी प्रस्तुत करता है। दोनों ट्रिगर्स को रिलीज़ टैग और `cheaperinference/omniroute:latest` के लिए मिलान डाइजेस्ट की आवश्यकता होती है। क्रेडेंशियल्स और लिस्टिंग सत्यापन के लिए [छवि किट](../../deploy/digitalocean/README.md) देखें।

## हॉटफिक्स फ़ास्ट-लेन (लेबल `hotfix`)

`hotfix` लेबल वाला PR भारी CI मैट्रिक्स (9-शार्ड E2E, कवरेज रैचेट,
क्वालिटी-गेट, क्वालिटी-एक्सटेंडेड) को छोड़ देता है और तेज़, उच्च-संकेत वाले गेट बनाए रखता है: बिल्ड,
यूनिट शार्ड, इंटीग्रेशन, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
और टारबॉल बूट-स्मोक (`check:pack-boot`)। लक्ष्य: ~33 मिनट के बजाय ≤15 मिनट में सफल परिणाम।

**प्रवेश नीति — चारों आवश्यक (Chromium/VS Code/Node की आपातकालीन लेन के अनुरूप):**

1. **गंभीरता**: प्रोडक्शन बाधित है — प्रकाशित आर्टिफ़ैक्ट बूट होते समय क्रैश होता है /
   कोई सुरक्षा सुधार / रिलीज़ का प्रत्येक उपयोगकर्ता प्रभावित है। "महत्वपूर्ण" का अर्थ "बाधित" नहीं है।
2. **प्राधिकार**: केवल रिपॉज़िटरी स्वामी ही `hotfix` लेबल लगाता है। लेबल ही
   स्वीकृति है — किसी कैंपेन PR पर इसे स्वयं लागू न करें।
3. **साक्ष्य**: PR बॉडी में पिछली पूरी तरह सफल भारी रन (वह सुइट जिसे
   छोड़े गए जॉब फिर से सत्यापित करते) के साथ-साथ सुधार के अपने पहले विफल और फिर सफल हुए टेस्ट का लिंक होता है।
4. **दायरा**: केवल चेरी-पिक — न्यूनतम सुधार, कोई रीफ़ैक्टर नहीं, कोई असंबंधित बदलाव नहीं।

छोड़ी गई कवरेज/रैचेट सतह को रिलीज़ ब्रांच पर अगली पूर्ण रन
(निरंतर रिलीज़-सफलता) द्वारा फिर से सत्यापित किया जाता है — यह लेन केवल प्रतीक्षा छोड़ती है, सत्यापन कभी नहीं।
केवल टेस्ट वाले अंतर (`tests/` के अंतर्गत सभी फ़ाइलें, `tests/e2e/` के अंतर्गत कोई नहीं) बिना किसी लेबल के
E2E मैट्रिक्स को स्वचालित रूप से छोड़ देते हैं।

## विस्तृत जांच सूची

### पूर्व-रिलीज़

- [ ] इस रिलीज़ के लिए लक्षित सभी PRs `release/vX.Y.0` में विलय कर दिया गया है
- [ ] इस संस्करण के लिए सभी खुले Linear/issue आइटम बंद कर दिए गए हैं या अगले मील के पत्थर पर धकेल दिए गए हैं
- [ ] `release/vX.Y.0` शाखा पर CI हरा
- [ ] कोड में कोई `TODO(release)` मार्कर नहीं: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` आधार छवि अद्यतन (वर्तमान में `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### संस्करण एवं चेंजलॉग

- [ ] `/version-bump-cc <patch|minor|major>` चलाएँ (Claude Code कौशल)
  - धक्कों `package.json`, `electron/package.json`
  - अंतिम टैग के बाद से git कमिट से `CHANGELOG.md` पुन: उत्पन्न करता है
  - README.md बैज अपडेट करता है
- [ ] यदि आवश्यक हो तो मैन्युअल रूप से CHANGELOG.md समीक्षा करें और प्रतिबद्ध संदेशों को साफ़ करें
- [ ] सुनिश्चित करें कि `CHANGELOG.md` में नवीनतम सेमेस्टर अनुभाग `package.json` संस्करण के बराबर है
- [ ] आगामी कार्य के लिए `## [Unreleased]` पहले चेंजलॉग अनुभाग के रूप में रखें
- [ ] अद्यतन `docs/openapi.yaml` → `info.version` `package.json` संस्करण के बराबर होना चाहिए

### कोड गुणवत्ता

- [ ] `npm run lint` — 0 त्रुटियाँ (चेतावनियाँ पहले से मौजूद हैं)
- [ ] `npm run typecheck:core` — साफ
- [ ] `npm run typecheck:noimplicit:core` — साफ़ (सख्त)
- [ ] `npm run check:cycles:ratchet` — जमे हुए `metrics.cycles` छत के भीतर (नंगे `check:cycles` किसी भी चक्र पर 1 निकास, #15281)
- [ ] बजट के भीतर `npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — साफ
- [ ] `npm run check:node-runtime` — समर्थित रनटाइम फ़्लोर मेट (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` में प्रति `SUPPORTED_NODE_RANGE` ; `package.json` `engines` के साथ संरेखित)

### परीक्षण

- [ ] `npm run test:unit` — पास
- [ ] `npm run test:vitest` — पास (MCP सर्वर, autoCombo, कैश)
- [ ] `npm run test:coverage` — गेट 60/60/60/60 संतुष्ट (statements/lines/functions/branches)
- [ ] `npm run test:integration` — पास (यदि परिवर्तन DB /हैंडलर को स्पर्श करता है)
- [ ] `npm run test:combo:matrix` — पास (कॉम्बो रणनीति मैट्रिक्स: सभी 22 सार्वजनिक रूटिंग रणनीतियों के चयन निर्णयों को नियतात्मक रूप से साबित करता है; कॉम्बो रूटिंग, रणनीति रिज़ॉल्यूशन, या फ़ॉलबैक तर्क को छूने पर चलाएं)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (गेटेड रियल-अपस्ट्रीम धुआं; VPS `root@192.168.0.15` से केवल पढ़ने योग्य DB स्नैपशॉट प्राप्त करता है; वास्तविक प्रदाताओं को हिट करता है, क्रेडिट खर्च करता है; CI में कभी नहीं चलता है; गेट के बिना सफाई से स्किप हो जाता है)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS लाइव स्मोक: सादे नोड ESM के माध्यम से लाइव `.15` सर्वर के विरुद्ध 7 HTTP परिदृश्य; `ssh root@192.168.0.15` की आवश्यकता है; creates/deletes केवल `__live_test__*` कॉम्बो; वास्तविक प्रदाताओं को हिट करता है; CI में कभी नहीं चलता है)
- [ ] `npm run test:e2e` — पास (UI परिवर्तन)
- [ ] `npm run test:protocols:e2e` — पास (MCP/A2A परिवर्तन)
- [ ] `npm run test:ecosystem` — पास

### हुक्स (हस्की मान्य)

हस्की हुक `.husky/` में रहते हैं और git ऑपरेशंस पर स्वचालित रूप से चलते हैं।

- **पूर्व-प्रतिबद्ध:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **पूर्व-पुश:** तेज़ नियतात्मक गेट्स — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (सक्रिय 2026-06-13)। जानबूझकर `test:unit` बाहर रखा गया है (धीमा; CI `test-unit` कार्य द्वारा कवर किया गया)।
  - रिलीज़ शाखाओं को आगे बढ़ाने से पहले मैन्युअल रूप से `npm run test:unit` चलाएँ।

यदि कोई हुक विफल हो जाता है: अंतर्निहित समस्या को ठीक करें, `--no-verify` को बायपास न करें।

### पारंपरिक प्रतिबद्धताएँ

सभी रिलीज़-बाउंड कमिट को `type(scope): subject` प्रारूप का पालन करना होगा।

**मान्य प्रकार:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**वैध दायरे:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

ब्रेकिंग परिवर्तन: स्कोप के बाद `BREAKING CHANGE:` पाद लेख या `!` जोड़ें (जैसे `feat(api)!: drop /v0`)।

### प्रलेखन

- [ ] `npm run check:docs-sync` पास (प्री-कमिट द्वारा ऑटो-रन)
- [ ] `npm run check:docs-all` पास हो जाता है। इसके सलाहकार `check:deprecated-versions` फ़्लैग संस्करणों को स्पष्ट रूप से OmniRoute (3.6.x और इससे पहले) के लिए जिम्मेदार ठहराया गया है और तारीखों को अनदेखा किया गया है।
- [ ] `npm run check:env-doc-sync` 0 — कोड से बाहर निकलता है ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env अनुबंध बरकरार है
- [ ] `npm run check:doc-links` 0 — से बाहर निकलता है, पुनर्गठन के बाद कोई टूटा हुआ आंतरिक मार्कडाउन संदर्भ नहीं है
- [ ] storage/runtime ड्रिफ्ट के लिए `docs/architecture/ARCHITECTURE.md` की समीक्षा की गई
- [ ] env var और परिचालन बहाव के लिए `docs/guides/TROUBLESHOOTING.md` समीक्षा की गई
- [ ] यदि `.env.example` बदल गया: `docs/reference/ENVIRONMENT.md` अद्यतन किया गया
- [ ] यदि नई सुविधा में UI है: `docs/guides/USER_GUIDE.md` इसका उल्लेख करता है
- [ ] यदि नई सुविधा में API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` अपडेट किया गया है
- [ ] यदि नई सुविधा एक मॉड्यूल है: समर्पित `docs/<MODULE>.md` मौजूद है
- [ ] यदि परिवर्तन तोड़ रहा है: `docs/guides/TROUBLESHOOTING.md` के पास माइग्रेशन नोट है

### i18n

- [ ] `npm run i18n:check` स्रोत डॉक्स के साथ सिंक में 0 — अनुवाद स्थिति (`.i18n-state.json`) से बाहर निकलता है (सख्त मोड में कोई भटका हुआ स्रोत नहीं; चेतावनी-मोड सलाह अंतिम मिनट के डॉक टच-अप के लिए स्वीकार्य है, लेकिन टैगिंग से पहले 0 होनी चाहिए)
- [ ] `npm run i18n:check-ui-coverage` 80% कवरेज फ़्लोर पर या उससे ऊपर प्रत्येक UI लोकेल पर 0 — बाहर निकलता है
- [ ] `npm run i18n:sync-ui:dry` सभी 66 लक्ष्य स्थानों में 0 गुम कुंजियाँ रिपोर्ट करता है ( `en` स्रोत को छोड़कर प्रत्येक स्थान)
- [ ] यदि स्रोत अंग्रेजी दस्तावेज़ बदल गए हैं, तो टैग करने से पहले `npm run i18n:run` ( `.env` में `OMNIROUTE_TRANSLATION_API_KEY` आवश्यकता है) चलाएँ
- [ ] अनुवाद योगदान को मामूली होने पर अगली रिलीज़ के लिए स्थगित किया जा सकता है ( CHANGELOG में ट्रैक)

### डेटाबेस माइग्रेशन

- [ ] यदि `src/lib/db/migrations/` में नई फ़ाइलें हैं:
  - [ ] प्रत्येक प्रवासन निष्क्रिय है (`CREATE TABLE IF NOT EXISTS`, आदि)
  - [ ] लेन-देन में लिपटा हुआ प्रवासन
  - [ ] सही ढंग से क्रमांकित (क्रम में कोई अंतराल नहीं)
- [ ] ताज़ा इंस्टाल पर परीक्षण करें: `~/.omniroute/omniroute.db` हटाएँ और `npm run dev` चलाएँ
- [ ] मौजूदा इंस्टाल पर परीक्षण करें: बैकअप DB, माइग्रेशन चलाएँ, स्कीमा सत्यापित करें
- [ ] यदि माइग्रेशन तालिकाओं को फिर से लिखता है तोWAL फ़ाइलें (`-wal`, `-shm`) सही ढंग से प्रबंधित की जाती हैं

### प्रदाता सूची (ज़ोड-मान्य)

- [ ] `src/shared/constants/providers.ts` Zod स्कीमा लोड समय पर मान्य है
  - [ ] सभी प्रदाताओं के पास आवश्यक फ़ील्ड (`id`, `label`, `kind`, आदि) हैं।
  - [ ] `freeNote` ने नए मुफ़्त प्रदाताओं के लिए प्रदान किया
  - [ ] OAuth प्रदाताओं के पास `oauthConfig` `src/lib/oauth/constants/oauth.ts` में पंजीकृत है
- [ ] यदि नया प्रदाता जोड़ा गया है: `open-sse/executors/` में संबंधित निष्पादक
- [ ] यदि गैर-OpenAI प्रारूप: `open-sse/translator/` में अनुवादक
- [ ] `open-sse/config/providerRegistry.ts` में पंजीकृत मॉडल
- [ ] `tests/unit/` कवर प्रदाता वर्गीकरण और रूटिंग में यूनिट परीक्षण

### डेस्कटॉप (Electron)

यदि `electron/` बदल गया:

- [ ] `npm run electron:smoke:packaged` पास हो जाता है
- [ ] बिल्ड का `:win`, `:mac`, `:linux` में से कम से कम एक के लिए परीक्षण किया गया
- [ ] कोड हस्ताक्षर प्रमाणपत्र समाप्त नहीं हुए हैं (यदि हस्ताक्षर कर रहे हैं)
- [ ] `electron/package.json` संस्करण रूट `package.json` से मेल खाता है
- [ ] यदि `stable` पर जारी किया जाता है तो ऑटो-अपडेट चैनल पॉइंटर अपडेट किया जाता है

### लेआउट बनाएँ

रिपॉजिटरी तीन अलग-अलग आउटपुट निर्देशिकाओं का उपयोग करती है — उन्हें कभी भी मिश्रित नहीं करता है:

| निर्देशिका  | उद्देश्य                                                              | ट्रैक किया गया?   |
| --------- | ------------------------------------------------------------------ | --------------- |
| `src/`    | एप्लिकेशन स्रोत (TypeScript / TSX)                                    | हाँ              |
| `.build/` | मध्यवर्ती — `next build` आउटपुट बनाएं (`distDir`)                      | नहीं (gitignore) |
| `dist/`   | शिप करने योग्य एनपीएम बंडल — `assembleStandalone` द्वारा असेंबल किया गया | नहीं (gitignore) |

> **ऑपरेटर नोट:** दूरस्थ VPS छवि निर्देशिका `/usr/lib/node_modules/omniroute/app/` बनी हुई है। केवल** इन-रेपो** बिल्ड आउटपुट स्थानांतरित (`app/` → `dist/`)। दूरस्थ `app/` dir — में तैनाती कौशल rsync `dist/` सामग्री के लिए कोई VPS पथ परिवर्तन की आवश्यकता नहीं है।

**एकल-निर्माण प्रवाह:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

क्या NOT `npm run build` चलाता है, इसके बाद — को तैनात करने के लिए एक अलग `npm run build:cli` चलाता है `npm run build:release` उपयोग करता है जो एक कमांड में + प्रहरी का एक साफ पुनर्निर्माण करता है।

### विरूपण साक्ष्य सत्यापन

- [ ] `npm run build:release` सफल होता है और `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` स्वच्छ — कोई `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, या अन्य स्थानीय अवशेष नहीं
- [ ] `dist/server.js` निर्माण के बाद मौजूद है
- [ ] वैकल्पिक स्थानीय पैकेज्ड-रनटाइम धुआं: `npm run dev:candidate -- validate` के बाद `npm run dev:candidate -- build` एक पृथक `DATA_DIR` पर पैक किए गए टारबॉल को बूट करता है और `/api/health` + `/v1/models` जाँच करता है ( [योगदान गोल्डन पाथ](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) देखें)

<a id="tagging--release"></a>

### टैग करना एवं जारी करना

- [ ] रिलीज़ PR मर्ज करने से पहले: प्रत्येक चरण**Docker इंस्टॉल सत्यापन** अपने सिर पर सफल हुआ. PR को बंद करने से वे रन रद्द हो जाते हैं जो अभी भी कतार में हैं या प्रगति पर हैं
- [ ] टैग से पहले: टैग ( [विवरण](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) ) के लिए प्रतिबद्धता के लिए `npm-publish.yml` रिहर्सल (`dry_run=true`) हरा है
- [ ] PR के प्रमुख के रिलीज़ होने पर, `Lint`, `Build` और `Unit Tests` कार्य `success` के रूप में समाप्त हो गए। जब उन्हें छोड़ दिया गया तो `Gate / CI` भी पास हो जाता है
- [ ] मर्ज के बाद, `git fetch origin main` चलाएँ और फ़ाइलों की तुलना करें: `git diff --name-only <release PR head> origin/main`। किसी भी आउटपुट का मतलब यह नहीं है कि `main` में PR जैसी ही फ़ाइलें हैं। टैग से पहले, `main` के प्रत्येक कार्य के चलने की प्रतीक्षा करें, क्योंकि कुछ केवल वहीं चलते हैं, जैसे `Ecosystem E2E` और `Electron Package Smoke`। अपवाद `Unit Tests` हैं, जो पहले से ही PR पर पारित हो चुके हैं, और जिन नौकरियों की उन्हें आवश्यकता है: `Coverage`, `SonarQube`, `Gate / CI` और `CI Dashboard`। दौड़ समाप्त होने पर उन्हें पढ़ें। एक लाल जॉब टैग को तब तक रोकती है जब तक कोई उसे पढ़ नहीं लेता। किसी भी आउटपुट का अर्थ है पूरे रन की प्रतीक्षा करना। किसी भी तरह से, npm रिहर्सल और Docker ऊपर स्थापित होना आवश्यक है
- [ ] `/generate-release-cc` चलाएँ (Claude Code कौशल):
  - टैग `vX.Y.Z` बनाता है
  - टैग और शाखा को धक्का देता है
  - चेंजलॉग बॉडी के साथ GitHub रिलीज़ खोलता है
  - Electron इंस्टालर संलग्न करता है (यदि निर्मित हो)

रिलीज़ आँकड़े टैग के `CHANGELOG.md` से आते हैं, इसलिए टैग करने से पहले इसके कुल योग की जाँच करें। अंतिम सुलह से पहले तैयार किए गए निकाय में अन्य मायने भी हो सकते हैं। दोनों फ़ाइलों को एक साथ प्रस्तुत करें** टैग करने के बाद** , और यदि रेंडरिंग विफल हो तो रुकें। पूर्ण बहीखाता GitHub की 125,000-वर्ण की बॉडी सीमा को पार कर सकता है, इसलिए यह अनुलग्नक में चला जाता है और बॉडी टैग किए गए आँकड़ों के साथ क्यूरेटेड ड्राफ्ट रखता है।

- [ ] या मैन्युअल रूप से:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

तीसरा तर्क क्यूरेटेड मार्कडाउन ड्राफ्ट है: अपग्रेड नोट्स, हाइलाइट्स और क्रेडिट। इसके बिना, शरीर में केवल टैग किए गए आँकड़े और अनुलग्नक के लिए एक संकेतक होता है।

एक ताज़ा आउटपुट निर्देशिका का उपयोग करें. ड्राफ्ट में दोनों योगदानकर्ता पंक्तियों के साथ एक `Release by the numbers` अनुभाग शामिल होना चाहिए। यदि इसका निकटवर्ती `Entries by type` लेबल मौजूद है, तो इसका अनुसरण इसकी तालिका द्वारा किया जाना चाहिए। रेंडरर जेनरेट की गई तालिकाओं को टैग किए गए संस्करण से बदल देता है और आसपास के हाइलाइट्स को बनाए रखता है; यह वर्किंग-ट्री चेंजलॉग को कभी नहीं पढ़ता है या योगदानकर्ता के योग की पुन: गणना नहीं करता है। GitHub रिलीज़ को प्रकाशित या अपडेट करने से पहले रेंडर की गई बॉडी और संपत्ति का निरीक्षण करें। पहले का ड्राफ्ट प्रकाशित न करें.

### तैनात करना

कौशल तैनात करने के लिए प्रकाश rsync प्रवाह — no `npm pack`, no `npm i -g` उपयोग करें:

- [ ] लक्ष्य से मेल खाने वाले तैनाती कौशल का उपयोग करें:
  - `/deploy-vps-local-cc` — स्थानीय VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — अकामाई VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — दोनों
- [ ] तैनात करने से पहले, `dist/BUILD_SHA` == `git rev-parse --short HEAD` पुष्टि करें
- [ ] बिल्ड को वहां चलना चाहिए जहां `node_modules` वास्तविक है (मुख्य चेकआउट या `npm ci`'d वर्कट्री — NOT एक सिम्लिंक्ड वर्कट्री)
- [ ] धुआं परीक्षण तैनात उदाहरण:
  - `/dashboard/health` → खोलें चेक संस्करण स्ट्रिंग मिलान रिलीज़
  - किसी ज्ञात प्रदाता के विरुद्ध `/v1/chat/completions` अनुरोध चलाएँ
  - `/api/monitoring/health` रिटर्न `CLOSED` सर्किट ब्रेकर सत्यापित करें
  - MCP ट्रांसपोर्ट्स प्रतिक्रिया की पुष्टि करें (`/mcp` HTTP, `/mcp-sse` SSE)

### जारी करने के बाद

- [ ] PR खोलने से पहले जो `main` अगली रिलीज़ शाखा में वापस लाता है, कैटलॉग नियम चलाएँ जिसका PR सामना करना पड़ेगा। इसे PR की अपनी शाखा पर चलाएँ (रिलीज़ शाखा पर यह `SKIP` प्रिंट करता है), `BASE_SHA` रिलीज़ शाखा की नोक पर सेट करें: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, फिर `--catalog=cli` के साथ। समीक्षा के लिए तैयार PR खोलें, ड्राफ्ट के रूप में नहीं
- [ ] `/capture-release-evidences-cc` चलाएँ (Claude Code कौशल)
  - नई सुविधाओं का WebP screenshots/recordings कैप्चर करता है
  - रिलीज़ नोट्स/ब्लॉग पोस्ट के साथ संलग्न है
- [ ] रिलीज़ घोषणा के साथ GitHub चर्चाएँ / Discord अपडेट करें
- [ ] अगले संस्करण के लिए मील का पत्थर खोलें
- [ ] यदि महत्वपूर्ण हो: इन-ऐप बैनर के लिए `news.json` में चर्चा या पोस्ट को पिन करें

### रडार सार्वजनिक-प्रक्षेपण द्वार

रडार घोषणा जानबूझकर `active: false` के साथ प्रतिबद्ध है। नीचे दिए गए प्रत्येक आइटम के प्रमाणित होने के बाद सक्रियण एक अलग परिवर्तन है:

- [ ] सभी स्टैक्ड रडार PRs मर्ज कर दिया गया है और रिलीज़-टिप CI हरा है
- [ ] तैनात करें और पुष्टि करें कि रडार स्क्रीन डिफ़ॉल्ट रूप से दिखाई देती हैं और ऑप्ट-इन होने तक फ़ीड सिंक निष्क्रिय रहता है
- [ ] नामित राडार होस्ट पर `GET /planos`, `/termos`, `/privacidade`, और `/reembolso` धुआं करें
- [ ] निजी सेवा में रिकॉर्ड ऑपरेटर identity/contact/address और मालिक द्वारा अनुमोदित कानूनी समीक्षा
- [ ] स्ट्राइप चेकआउट और हस्ताक्षरित वेबहुक का अभ्यास केवल परीक्षण मोड में करें
- [ ] स्वीकृत sender/domain के साथ एक एन्क्रिप्टेड ट्रांजेक्शनल-ईमेल डिलीवरी का अभ्यास करें
- [ ] बैकअप पुनर्स्थापना और एक पर्यवेक्षित, बजट-कैप्ड रिसर्च रन साबित करें
- [ ] दान साक्ष्य स्वीकार करने से पहले BRL/PIX समीक्षा नीति को मंजूरी दें
- [ ] पूर्ववर्ती गेटों के बाद ही सार्वजनिक चेकआउट सक्षम करें, फिर नया `news.json` ID सक्रिय करें
- [ ] सत्यापित करें कि होम बैनर स्थानीयकृत प्रतिलिपि का उपयोग करता है और पुराने ID खारिज करने के बाद एक नया ID फिर से प्रकट होता है

## एम्बेडेड सेवाओं का स्मोक परीक्षण (v3.8.4+)

एम्बेडेड सेवाओं में बदलाव शामिल करने वाली किसी भी रिलीज़ को शिप करने से पहले, सत्यापित करें:

### नए DB से बूट (माइग्रेशन टकराव पकड़ता है — v3.8.4 हॉटफ़िक्स के बाद जोड़ा गया)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — बूट होने के लिए 10 सेकंड प्रतीक्षा करें
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` से `"9router"` वापस मिलता है (404 नहीं, 500 नहीं)। यह पुष्टि करता है कि माइग्रेशन `071_services.sql` लागू हुआ और पंक्ति सीड की गई।
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` से 3 पंक्तियाँ वापस मिलती हैं।
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` से 2 पंक्तियाँ वापस मिलती हैं (पुष्टि करता है कि `070_webhooks_kind_metadata.sql` लागू हुआ)।
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` सफल होता है — भविष्य के टकरावों से सुरक्षा करता है।

### 9Router

- [ ] `POST /api/services/9router/install` 2 मिनट से कम समय में `installedVersion` के साथ 200 वापस करता है
- [ ] `POST /api/services/9router/start` 30 सेकंड से कम समय में 200 और `state: "running"` वापस करता है
- [ ] `GET /api/services/9router/status` से `health: "healthy"` रिपोर्ट होता है
- [ ] `"model": "9router/auto/..."` के साथ `POST /v1/chat/completions` से 200 वापस मिलता है (9Router के माध्यम से एंड-टू-एंड रूटिंग)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` प्रॉक्सी के भीतर 9Router का नेटिव UI रेंडर करता है (कोई प्रत्यक्ष `127.0.0.1:port` iframe नहीं)
- [ ] `POST /api/services/9router/rotate-key` से `{ keyRotated: true }` वापस मिलता है और सेवा बिना किसी समस्या के पुनः आरंभ होती है
- [ ] `POST /api/services/9router/stop` 200 और `state: "stopped"` वापस करता है
- [ ] `GET /api/services/9router/logs?tail=50` हाल की पंक्तियों वाले `snapshot` इवेंट के साथ SSE स्ट्रीम वापस करता है
- [ ] PATH में `npm` के बिना परिवेश में इंस्टॉल करने पर उपयोगकर्ता-अनुकूल (नॉन-स्टैक-ट्रेस) त्रुटि संदेश के साथ 500 वापस मिलता है

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 मिनट से कम समय में 200 वापस करता है
- [ ] `POST /api/services/cliproxy/start` 30 सेकंड से कम समय में 200 और `state: "running"` वापस करता है
- [ ] `GET /api/services/cliproxy/status` से `health: "healthy"` रिपोर्ट होता है
- [ ] `POST /api/services/cliproxy/stop` 200 और `state: "stopped"` वापस करता है
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE स्ट्रीम वापस करता है

### सुरक्षा रिग्रेशन

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` से `403 LOCAL_ONLY` वापस मिलता है
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` से `403 LOCAL_ONLY` वापस मिलता है
- [ ] `/api/services/*` से मिलने वाली त्रुटि प्रतिक्रियाओं में `err.stack` या निरपेक्ष फ़ाइल पथ शामिल नहीं होते

## v3.8.0 + जाँच करता है

किसी भी v3.8.x रिलीज़ को शिपिंग करने से पहले, इन अतिरिक्त वस्तुओं को सत्यापित करें:

- [ ] `omniroute --tray` macOS पर बूट होता है (systray2 `~/.omniroute/runtime/` में स्थापित होता है)
- [ ] `omniroute --tray` Linux पर बूट होता है ( DISPLAY की आवश्यकता है; सेट नहीं होने पर ग्रेसफुल त्रुटि)
- [ ] `omniroute --tray` Windows पर बूट करता है (PowerShell NotifyIcon, कोई अतिरिक्त बायनेरिज़ नहीं)
- [ ] `omniroute config tray enable` ऑटोस्टार्ट प्रविष्टि बनाता है; अक्षम इसे हटा देता है
- [ ] `npm install -g omniroute@<this-version>` घातक निकास के बिना पोस्टइंस्टॉल चलाता है
- [ ] अपडेट पथ वैकल्पिक डिप्स रखता है: `omniroute update --apply` और ऑटो-अपडेटर `npm install -g … --include=optional` चलाता है ताकि `optionalDependencies` (better-sqlite3, keytar, और llmlingua SLM स्टैक: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) अपडेट से बच सके। अल्ट्रा `modelPath` SLM टियर को टिनिबर्ट मॉडल की भी आवश्यकता होती है, जो पहले उपयोग पर `${DATA_DIR}/models/llmlingua` में स्वतः डाउनलोड हो जाता है। पोस्टइंस्टॉल (`scripts/build/colocateOptionals.mjs`) फिर SLM वैकल्पिक क्लोजर को `dist/node_modules` में सह-पता लगाता है ताकि कार्यकर्ता एक SINGLE `@huggingface/transformers` ^4.3.2 उदाहरण — को हल कर सके, स्टैंडअलोन ट्रेस केवल ट्रांसफार्मर बंडल करता है, गतिशील रूप से आयातित वैकल्पिक नहीं, इसलिए इसके बिना कार्यकर्ता रूट के ट्रांसफार्मर के खिलाफ llmlingua-2 लोड करेगा और SLM टियर चुपचाप विफल हो जाएगा।
- [ ] `omniroute status` बिना `.env` काम करता है (CLI टोकन पथ, केवल लूपबैक)
- [ ] `curl http://localhost:20128/api/shutdown` रिटर्न 401 (हमेशा संरक्षित मार्ग)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` रिटर्न 401 (लूपबैक गार्ड)
- [ ] SQLite रनटाइम पहले रन पर `bundled` को हल करता है (बंडल बाइनरी प्लेटफ़ॉर्म के लिए मान्य है)
- [ ] जब `node_modules/better-sqlite3` हटा दिया जाता है तोSQLite रनटाइम वापस `runtime` पर आ जाता है
- [ ] स्मार्ट MCP फ़िल्टर वास्तविक `playwright-mcp browser_snapshot` आउटपुट को संपीड़ित करता है (≥ 50% कमी)
- [ ] सभी 10 `skills/omniroute*/SKILL.md` फ़ाइलें कच्चे GitHub URL के माध्यम से सार्वजनिक रूप से प्राप्त करने योग्य हैं
- [ ] ऑनबोर्डिंग विज़ार्ड ताज़ा सेटअप पर "यह कैसे काम करता है" स्तरीय टूर चरण दिखाता है
- [ ] होम डैशबोर्ड टियर कवरेज विजेट configured/active गिनती दिखाता है

---

## 3.9.0 LTS कट (3.8.58 में पूर्वाभ्यास)

v3.8.59 के बाद अगला संस्करण 3.9.0 है, और इसकी नोक दो लंबे समय तक रहने वाली शाखाएं बन जाती है: `stable/v3` (v3 LTS लाइन, npm `latest`) और `develop` (v4, 4.0.0, npm `nightly` पर पहुंच गया)। branch/channel मॉडल, फॉरवर्ड-पोर्ट और लेबल [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) में हैं; योजना [ROADMAP](../../ROADMAP.md) (चरण 3) में है। कट एक बार चलता है; 3.8.58 एक कांटे पर शुरू से अंत तक इसका पूर्वाभ्यास करता है, और 3.8.59 [GO/NO-GO चेकलिस्ट](./LTS_GO_NO_GO.md) के साथ बंद होता है।

### ड्राई-रन (केवल पढ़ने के लिए, किसी भी समय सुरक्षित)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` कुछ भी निष्पादित नहीं करता है: यह git और `gh` पढ़ता है और पूरे अनुक्रम — पूर्व शर्त को प्रिंट करता है (स्रोत हल करता है, स्रोत रिपॉजिटरी में — पूरा इतिहास है, एक उथला क्लोन `stable/v3` धक्का नहीं दे सकता है, प्राप्त करने वाला पक्ष पहले ग्राफ्टेड पैरेंट पर पैक को अस्वीकार कर देता है, इसलिए पहले पूर्ण क्लोन या `git fetch --unshallow origin` से काटें — पिछला टैग मौजूद है, `package.json` लक्ष्य संस्करण है, एक `release-freeze` मुद्दा खुला है, कोई खुला नहीं है मौजूदा रिलीज शाखा पर `Release branch not green` मुद्दा — एक ऐसी शाखा है जो अस्तित्व में नहीं है रिपोर्ट `?` अज्ञात है, कभी भी हरी — ओमनी-क्यू रिलीज PRs लैंड नहीं करती है (G11: `config/merge-queue/config.json` वैध है, इसका `bases` रिलीज शाखा का प्रबंधन करता है, `mode` `live`, इसका लेबल मौजूद है), `release/*` नियम सेट अभी भी विलोपन और बल-पुश को रोकता है, और `stable/v3` और `develop` अभी तक मौजूद नहीं है), दो शाखा चरण, कौन से निष्क्रिय-वर्कफ़्लो ट्रिगर और `if:` स्थितियाँ सत्य हो जाती हैं (और जो एक रिपॉजिटरी वेरिएबल द्वारा गेटेड रहती हैं या कैनोनिकल रिपॉजिटरी पर पिन की जाती हैं), अपेक्षित डिस्ट-टैग (`latest` → 3.9.0, `next` और `nightly` खाली) और रोलबैक। `0` = `RESULT: READY` बाहर निकलें, `1` = एक अवरुद्ध पूर्व शर्त विफल (`✗`), `2` = उपयोग त्रुटि। `--advisory <id,...>` किसी चेक को छुपाए बिना उसे चेतावनी (`!`) में डाउनग्रेड कर देता है।

वास्तविक कट का ड्राई-रन चलाएँ जबकि 3.9.0 रिलीज़ फ़्रीज़ अभी भी खुला है — टैग के बाद शाखाएँ बनाई जाती हैं और चरण 12सी फ़्रीज़ हटाने से पहले।

### 3.8.58 रिहर्सल (केवल कांटा)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

डेवलप बम्प कमिट गिट प्लंबिंग (किसी भी काम करने वाले पेड़ को नहीं छुआ गया है) के साथ बनाया गया है और चक्र-ओपन कमिट के समान पांच फाइलों को बम्प करता है: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` और `docs/openapi.yaml`। `[4.0.0]` CHANGELOG अनुभाग और इसके i18n दर्पण `develop` पर बाद में खोले जाते हैं, इसके पहले PR से पहले। स्क्रिप्ट कभी नहीं बदलती npm dist-tags — उन्हें स्क्रैच पैकेज पर रिहर्सल करती है।

### PR पूर्वावलोकन आर्टिफैक्ट (एक बार बनाएं, समान बाइट्स को बढ़ावा दें)

`.github/workflows/preview-artifact.yml` एक PR हेड से एक उत्पादन टारबॉल बनाता है और उस सटीक निर्माण (#8084 स्लाइस (ए)) को मान्य करता है। केवल समान-भंडार PRs ; कुछ भी प्रकाशित नहीं है.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

रन `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact` करता है, टारबॉल पैक करता है, `npm run check:pack-boot` (नकली रहस्य, अल्पकालिक डेटा dir) चलाता है, फिर से पैक करता है और तब तक विफल रहता है जब तक कि डाइजेस्ट समान न हो, फिर `artifact-identity.json` (हेड SHA, बेस SHA, लॉकफाइल हैश, प्लेटफ़ॉर्म, आर्क, नोड ABI, बंडलर, बिल्ड पॉलिसी — `scripts/release/artifact-identity.mjs`) रिकॉर्ड करता है। और टारबॉल को एक अलग कार्य में प्रमाणित करता है। पूर्वावलोकन को बढ़ावा देने का अर्थ है उस टारबॉल को स्थापित करना: कभी भी स्रोत से पुनर्निर्माण न करें।

### कट (3.9.0, GO के बाद)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) में रिकॉर्ड किया गया।
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` प्रिंट करता है।
3. ड्राई-रन प्रिंट — कमांड के साथ हाथ से `origin` पर शाखाएं बनाएं, स्क्रिप्ट `origin` पर पुश करने से इंकार कर देती है। समीक्षित विकास प्रतिबद्धता का पुन: उपयोग करने के लिए, पहले अपने फोर्क के विरुद्ध 3.9.0 टिप पर `--execute` रिहर्सल चलाएँ; यह SHAs दोनों को प्रिंट करता है, और समान कमिट को पुश किया जा सकता है:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. पहली PR भूमि से पहले `stable/v3` और `develop` (नियम सेट + मर्ज कतार) को सुरक्षित रखें।
5. निष्क्रिय वर्कफ़्लो शाखा अस्तित्व द्वारा चालू होते हैं: `forward-port.yml` ( `stable/v3` पर पुश करें), `validate-stable-pr.yml` (PRs से `stable/v3`) और `nightly-v4-build.yml` ( `develop` बनाता है)। गो-लाइव से पहले, `secrets.FORWARD_PORT_TOKEN` रिपॉजिटरी सीक्रेट सेट करें (ताकि CI फॉरवर्ड-पोर्ट PRs पर चले); रात्रिकालीन प्रकाशन तब तक बंद रहता है जब तक स्वामी रिपॉजिटरी वेरिएबल `vars.NIGHTLY_PUBLISH` को `true` पर सेट नहीं कर देता और npm विश्वसनीय प्रकाशन `nightly-v4-build.yml` स्वीकार नहीं कर लेता। चैनल रिज़ॉल्यूशन `scripts/release/dist-tag.mjs` है, वही रिज़ॉल्वर `npm-publish.yml` उपयोग करता है।
6. चैनल सत्यापित करें: `npm view omniroute dist-tags --json` `latest` = 3.9.0 दिखाता है और v4 प्रकाशित होने तक कोई `next` / `nightly` नहीं दिखाता है।
7. यदि आवश्यक हो तो रोलबैक करें: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` और `npm dist-tag add omniroute@3.8.59 latest`।

---

## रोलबैक

यदि रिलीज़ में कोई गंभीर समस्या हो:

1. `gh release edit vX.Y.Z --prerelease` (इसे नवीनतम नहीं के रूप में चिह्नित करता है)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (केवल तभी, जब उपयोगकर्ताओं ने इसे अभी तक अपनाया न हो)
3. या: `release/vX.Y.0` पर हॉटफ़िक्स → पैच रिलीज़ `vX.Y.(Z+1)`
4. GitHub Discussions और Discord में तुरंत सूचना दें

## सख्त नियम

- `main` में कभी भी सीधे कमिट न करें
- `main` या `release/*` ब्रांचों पर कभी भी `git push --force` का उपयोग न करें
- Husky हुक्स (`--no-verify`) को कभी भी न छोड़ें
- सीक्रेट्स, क्रेडेंशियल्स या `.env` फ़ाइलों को कभी भी कमिट न करें
- कवरेज ≥60/60/60/60 (स्टेटमेंट्स/लाइन्स/फ़ंक्शन्स/ब्रांचेस) रहना चाहिए
- `src/`, `open-sse/`, `electron/` या `bin/` में प्रोडक्शन कोड बदलते समय हमेशा टेस्ट शामिल करें या अपडेट करें

## स्वचालित सिंक जाँच

PR खोलने से पहले डॉक्स सिंक गार्ड को स्थानीय रूप से चलाएँ:

```bash
npm run check:docs-sync
```

CI भी इस जाँच को `.github/workflows/ci.yml` (लिंट जॉब) में चलाता है।
