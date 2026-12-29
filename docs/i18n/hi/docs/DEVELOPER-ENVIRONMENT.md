# Developer environment notes (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

यह पृष्ठ प्रोजेक्ट के स्थानीय `.env` व्यवहार और OmniRoute विकसित करते समय एनवायरनमेंट फ़ाइलों तथा सीक्रेट्स को संभालने के तरीके की व्याख्या करता है।

## चेकआउट सेटअप

इन आदेशों को अपने स्वयं के निर्भरता वृक्ष के साथ चेकआउट में चलाएँ।

```bash
npm ci --ignore-scripts
npm run setup:dev
```

सेटअप स्क्रिप्ट `root-dev` प्रोफ़ाइल तैयार करती है, स्थापित निर्भरताओं को सत्यापित करती है, `.env` `.env.example` से सिंक करती है, और हस्की स्थापित करती है। टेम्प्लेट में परिवर्तन खींचने के बाद `npm run env:sync` फिर से चलाएँ। मौजूदा मूल्य संरक्षित हैं.

CI `npm ci --ignore-scripts` के साथ इंस्टॉल होता है और उन नौकरियों के लिए [समीक्षा की गई नीति का](../config/quality/npm-install-scripts.json) उपयोग करता है जिनके लिए Bun या OpenCode आवश्यकता होती है। यह मूल रनटाइम जांच चलाता है और ताजा इंस्टॉल और पुनर्स्थापित निर्भरता कैश दोनों के लिए `.env` सिंक करता है। यह देखने के लिए कि प्रोफ़ाइल किस हुक का चयन करती है, `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` चलाएँ।

प्रमुख बिंदु:

- रिपॉजिटरी का `.gitignore` पहले से ही `.env*` फ़ाइलों को अनदेखा करता है ( `.gitignore` प्रविष्टि देखें)। उस नियम को तब तक न हटाएं या बदलें जब तक आप जानबूझकर एक विशिष्ट उदाहरण फ़ाइल करने का इरादा नहीं रखते हैं और इसके लिए आपके पास एक दस्तावेजी प्रक्रिया नहीं है।
- यदि कोई वास्तविक रहस्य गलती से रेपो को समर्पित हो जाता है, तो क्रेडेंशियल को तुरंत rotate/revoke और इसे रिपॉजिटरी इतिहास से हटा दें (उदाहरण के लिए, `git filter-repo` या समकक्ष उपचारात्मक वर्कफ़्लो का उपयोग करके)। यदि आपको सहायता की आवश्यकता हो तो security/contact स्वामी से संपर्क करें।
- CI और उत्पादन के लिए, फ़ाइलों में रहस्य डालने के बजाय CI रहस्य या एक रहस्य प्रबंधक (GitHub क्रियाएँ रहस्य, Azure कुंजी वॉल्ट, HashiCorp वॉल्ट, आदि) का उपयोग करें।

## अनुशंसित स्थानीय वर्कफ़्लो

- `.env` को केवल अपने स्थानीय वर्कस्पेस में रखें। आवश्यक वेरिएबल्स और स्वीकार्य उदाहरण मानों को दस्तावेज़ीकृत करने के लिए `.env.example` (जो पहले से ट्रैक की गई है) का उपयोग करें।
- स्थानीय रूप से ऐसे परीक्षण चलाते समय जिनमें सीक्रेट जैसे मान आवश्यक हों, वास्तविक क्रेडेंशियल्स के बजाय कृत्रिम प्लेसहोल्डर्स या रनटाइम पर जनरेट की गई अस्थायी कुंजियों को प्राथमिकता दें।
- प्लेसहोल्डर्स का उपयोग करने वाले परीक्षणों में एक संक्षिप्त टिप्पणी जोड़ें, ताकि समीक्षक समझ सकें कि फ़िक्स्चर कृत्रिम है।

## स्कैनर संबंधी टिप्पणियाँ

- कुछ कंपाइल की गई या बाइनरी एसेट्स (उदाहरण के लिए, एम्बेड किए गए base64 WASM ब्लॉब्स) में ऐसे ASCII सबस्ट्रिंग हो सकते हैं जो क्रेडेंशियल्स जैसे दिखाई देते हैं और टेक्स्ट-आधारित सीक्रेट स्कैनर्स को ट्रिगर कर सकते हैं। यदि ये एसेट्स वैध हैं, तो या तो इन्हें स्कैनर की allowlist में चिह्नित करें या स्कैनर कॉन्फ़िगरेशन में संबंधित डायरेक्टरियों को बाहर रखें।

## यदि आपको कोई लीक मिले

1. कुंजी को तुरंत रोटेट/रिवोक करें।
2. सीक्रेट को इतिहास से हटाएँ और आवश्यकता होने पर साफ़ की गई ब्रांच को फ़ोर्स-पुश करें।
3. अनुरक्षकों को सूचित करें और अपने संगठन की घटना-प्रतिक्रिया चेकलिस्ट का पालन करें।
