# 🌐 OmniRoute Proxy Guide (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **भौगोलिक अवरोधों को बायपास करें, अपनी पहचान सुरक्षित रखें, और AI ट्रैफ़िक को किसी भी प्रॉक्सी के माध्यम से रूट करें — बिना किसी जटिल कॉन्फ़िगरेशन के।**

OmniRoute में एक पूर्ण-सुविधायुक्त प्रॉक्सी प्रबंधन प्रणाली शामिल है, जो आपको अपस्ट्रीम AI प्रदाता ट्रैफ़िक को HTTP, HTTPS या SOCKS5 प्रॉक्सी के माध्यम से रूट करने देती है। चाहे आप किसी अवरुद्ध क्षेत्र में हों, आपको IP रोटेशन की आवश्यकता हो, या आप गुप्त फ़िंगरप्रिंटिंग चाहते हों — इस गाइड में सब कुछ शामिल है।

---

## विषय-सूची

- [प्रॉक्सी का उपयोग क्यों करें?](#why-use-proxies)
- [आर्किटेक्चर का अवलोकन](#architecture-overview)
- [4-स्तरीय प्रॉक्सी प्रणाली](#4-level-proxy-system)
- [प्रॉक्सी रजिस्ट्री (CRUD)](#proxy-registry-crud)
- [1proxy निःशुल्क मार्केटप्लेस](#1proxy-free-proxy-marketplace)
- [प्रॉक्सी रोटेशन](#proxy-rotation)
- [पहचान-रोधी और गुप्तता](#anti-detection--stealth)
- [अपस्ट्रीम प्रॉक्सी मोड](#upstream-proxy-modes)
- [डैशबोर्ड UI](#dashboard-ui)
- [API संदर्भ](#api-reference)
- [एनवायरनमेंट वेरिएबल](#environment-variables)
- [समस्या निवारण](#troubleshooting)

---

## प्रॉक्सी का उपयोग क्यों करें?

कई AI प्रदाता भौगोलिक क्षेत्र के आधार पर पहुँच प्रतिबंधित करते हैं। **रूस, चीन, ईरान, क्यूबा, तुर्की** और अन्य देशों के डेवलपर इस प्रकार की त्रुटियों का सामना करते हैं:

```
unsupported_country_region_territory
```

अवरुद्ध क्षेत्रों के बाहर भी प्रॉक्सी इन उद्देश्यों के लिए उपयोगी हैं:

| उपयोग का मामला     | विवरण                                                          |
| ------------------ | -------------------------------------------------------------- |
| **भौगोलिक बायपास** | अवरुद्ध देशों से OpenAI, Anthropic, Codex, Copilot तक पहुँचें  |
| **IP रोटेशन**      | दर सीमित होने से बचने के लिए अनुरोधों को कई IP में वितरित करें |
| **गोपनीयता**       | अपस्ट्रीम प्रदाताओं से अपना वास्तविक IP छिपाएँ                 |
| **अनुपालन**        | ट्रैफ़िक को विशिष्ट न्यायक्षेत्रों के माध्यम से रूट करें       |
| **परीक्षण**        | विभिन्न क्षेत्रों से आने वाले अनुरोधों का अनुकरण करें          |

---

## आर्किटेक्चर का अवलोकन

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute सर्वर                         │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ प्रॉक्सी     │    │ प्रॉक्सी      │    │ प्रॉक्सी           │  │
│  │ रजिस्ट्री    │───▶│ डिस्पैचर      │───▶│ फ़ेच (undici)     │  │
│  │ (SQLite)    │    │ (कैश किया गया)│    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ 1proxy सिंक │                        │ अपस्ट्रीम         │  │
│  │ (निःशुल्क पूल)│                        │ प्रदाता API       │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### प्रमुख घटक

| घटक                    | फ़ाइल                                        | भूमिका                                                     |
| ---------------------- | -------------------------------------------- | ---------------------------------------------------------- |
| **प्रॉक्सी रजिस्ट्री** | `src/lib/db/proxies.ts`                      | प्रॉक्सी प्रविष्टियों और स्कोप असाइनमेंट के लिए CRUD       |
| **प्रॉक्सी डिस्पैचर**  | `open-sse/utils/proxyDispatcher.ts`          | कैशिंग के साथ `undici` ProxyAgent/SOCKS डिस्पैचर बनाता है  |
| **प्रॉक्सी फ़ेच**      | `open-sse/utils/proxyFetch.ts`               | प्रॉक्सी डिस्पैचर इंजेक्शन के साथ `fetch()` को रैप करता है |
| **सेटिंग्स रूट**       | `src/app/api/settings/proxy/route.ts`        | पुराना प्रॉक्सी कॉन्फ़िगरेशन API (GET/PUT/DELETE)          |
| **प्रबंधन रूट**        | `src/app/api/v1/management/proxies/route.ts` | रजिस्ट्री CRUD API (GET/POST/PATCH/DELETE)                 |
| **1proxy DB**          | `src/lib/db/oneproxy.ts`                     | निःशुल्क प्रॉक्सी मार्केटप्लेस के डेटा का स्थायी संग्रहण   |

---

## नए खातों के लिए डिफ़ॉल्ट प्रॉक्सी स्थिति

में** सेटिंग्स → प्रॉक्सी → वैश्विक कॉन्फ़िगरेशन** , उपयोग** नए कनेक्शन के लिए डिफ़ॉल्ट रूप से प्रॉक्सी सक्षम करें** नए जोड़े गए प्रदाता खातों की प्रारंभिक प्रॉक्सी स्थिति चुनने के लिए।

नई सेटिंग नए जोड़े गए प्रदाता खातों की प्रारंभिक प्रॉक्सी स्थिति को नियंत्रित करती है। यह मौजूदा खातों को नहीं बदलता है या वैश्विक प्रॉक्सी स्विच को प्रतिस्थापित नहीं करता है। इसका प्रारंभिक मूल्य पिछले व्यवहार को बरकरार रखता है। डिफ़ॉल्ट रूप से अक्षम प्रॉक्सी के साथ भविष्य के खाते बनाने के लिए इसे एक बार बंद करें।

प्राथमिकता को मौजूदा सेटिंग्स API के माध्यम से `defaultNewConnectionProxyEnabled` के रूप में संग्रहीत किया जाता है। कभी भी सहेजा न जाने पर यह `true` पर डिफॉल्ट हो जाता है। `false` को सहेजना बाद के नए खातों के लिए बिना पुनरारंभ किए प्रभावी होता है। `POST /api/providers` एक वैकल्पिक सख्त बूलियन `proxyEnabled` स्वीकार करता है; एक स्पष्ट `true` या `false` निर्माण डिफ़ॉल्ट पर प्राथमिकता दी जाती है। डुप्लिकेट खाते पर चूक या OAuth पुनः कनेक्ट उस खाते की संग्रहीत स्थिति को सुरक्षित रखता है। व्यक्तिगत खातों को बाद में भी सक्षम या अक्षम किया जा सकता है।

चयनात्मक प्रदाता स्थानांतरण नए खातों के लिए गंतव्य स्थापना के डिफ़ॉल्ट का उपयोग करते हैं और मौजूदा खातों को प्रतिस्थापित करते समय गंतव्य नीति को संरक्षित करते हैं। प्रॉक्सी टॉगल पोर्टेबल ट्रांसफर फ़ील्ड नहीं हैं। पूर्ण बैकअप पुनर्स्थापना और ऐतिहासिक JSON/SQL माइग्रेशन अपने मौजूदा पुनर्स्थापना शब्दार्थ को बनाए रखता है, जिसमें सहेजे गए खाता मान और विरासत स्कीमा डिफ़ॉल्ट शामिल हैं; एक पूर्ण सेटिंग्स पुनर्स्थापना भी इस प्राथमिकता को पुनर्स्थापित कर सकती है।

यह प्राथमिकता किसी प्रॉक्सी को निर्दिष्ट नहीं करती है या यह स्थापित नहीं करती है कि कोई स्वस्थ है या उपयोग में है। वास्तविक रूटिंग अभी भी वैश्विक प्रॉक्सी स्विच और लागू प्रॉक्सी कॉन्फ़िगरेशन पर निर्भर करती है। बिना स्थायी खाते के सिंथेटिक प्रदाता, खाता निर्माण से पहले OAuth ट्रैफ़िक, environment/system प्रॉक्सी और बाहरी बैकएंड की नेटवर्किंग इसके दायरे से बाहर हैं।

## 4-स्तरीय प्रॉक्सी सिस्टम

OmniRoute **चार स्वतंत्र स्कोप** पर प्रॉक्सी कॉन्फ़िगरेशन का समर्थन करता है, जिन्हें प्राथमिकता क्रम में रिज़ॉल्व किया जाता है:

```
प्राथमिकता रिज़ॉल्यूशन क्रम (उच्चतम → निम्नतम):

  1. 🔵 अकाउंट/कनेक्शन प्रॉक्सी  →  प्रति API कुंजी / OAuth कनेक्शन
  2. 🟡 प्रोवाइडर प्रॉक्सी        →  प्रति प्रोवाइडर (उदा., पूरा OpenAI ट्रैफ़िक)
  3. 🟠 कॉम्बो प्रॉक्सी           →  प्रति कॉम्बो/रूटिंग कॉन्फ़िगरेशन
  4. 🟢 ग्लोबल प्रॉक्सी           →  पूरा ट्रैफ़िक, सभी प्रोवाइडर
```

### रिज़ॉल्यूशन कैसे काम करता है

जब OmniRoute किसी अपस्ट्रीम प्रोवाइडर को अनुरोध भेजता है, तो यह `resolveProxyForConnectionFromRegistry()` को कॉल करता है, जो प्रत्येक स्तर की क्रमवार जाँच करता है:

1. **अकाउंट-स्तर** — क्या इस विशिष्ट कनेक्शन ID को कोई प्रॉक्सी असाइन किया गया है?
2. **प्रोवाइडर-स्तर** — क्या इस प्रोवाइडर (उदा., `openai`) को कोई प्रॉक्सी असाइन किया गया है?
3. **ग्लोबल-स्तर** — क्या कोई ग्लोबल प्रॉक्सी कॉन्फ़िगर किया गया है?
4. **कोई प्रॉक्सी नहीं** — प्रोवाइडर से सीधा कनेक्शन।

पहला मिलान प्रभावी होता है। इसका अर्थ है कि आप फ़ॉलबैक के रूप में ग्लोबल प्रॉक्सी सेट कर सकते हैं, लेकिन विशिष्ट प्रोवाइडर या कनेक्शन के लिए उसे ओवरराइड कर सकते हैं।

### किन चीज़ों को प्रॉक्सी किया जाता है

| ट्रैफ़िक प्रकार     | प्रॉक्सी किया गया? | टिप्पणियाँ                                               |
| ------------------- | ------------------ | -------------------------------------------------------- |
| चैट कम्प्लीशन       | ✅                 | सभी `/v1/chat/completions` अनुरोध                        |
| एम्बेडिंग           | ✅                 | `/v1/embeddings`                                         |
| इमेज जनरेशन         | ✅                 | `/v1/images/generations`                                 |
| ऑडियो (TTS/STT)     | ✅                 | `/v1/audio/*`                                            |
| OAuth टोकन एक्सचेंज | ✅                 | `unsupported_country_region_territory` का समाधान करता है |
| कनेक्शन परीक्षण     | ✅                 | "कनेक्शन का परीक्षण करें" बटन प्रॉक्सी का उपयोग करता है  |
| टोकन रीफ़्रेश       | ✅                 | बैकग्राउंड OAuth नवीनीकरण                                |
| मॉडल सिंक           | ✅                 | मॉडल सूचीकरण और खोज                                      |

---

## प्रॉक्सी रजिस्ट्री (CRUD)

प्रॉक्सी रजिस्ट्री एक SQLite तालिका (`proxy_registry`) है जो आपके सभी प्रॉक्सी को संग्रहीत करती है। प्रत्येक प्रॉक्सी में है:

| मैदान      | प्रकार   | विवरण                                             |
| ---------- | -------- | ------------------------------------------------- |
| `id`       | UUID     | विशिष्ट पहचानकर्ता                                |
| `name`     | डोरी     | मानव-पठनीय लेबल                                   |
| `type`     | डोरी     | प्रोटोकॉल: `http`, `https`, `socks5`              |
| `host`     | डोरी     | प्रॉक्सी होस्टनाम या IP                           |
| `port`     | पूर्णांक | पोर्ट नंबर                                        |
| `username` | डोरी     | प्रामाणिक उपयोक्तानाम (बाकी समय में एन्क्रिप्टेड) |
| `password` | डोरी     | प्रामाणिक पासवर्ड (बाकी स्थिति में एन्क्रिप्टेड)  |
| `region`   | डोरी     | भौगोलिक क्षेत्र लेबल                              |
| `notes`    | डोरी     | मुफ़्त-पाठ नोट्स                                  |
| `status`   | डोरी     | `active` या `inactive`                            |
| `source`   | डोरी     | `manual` या `oneproxy`                            |

### एक प्रॉक्सी बनाना

**डैशबोर्ड के माध्यम से:**

1. जाओ** सेटिंग्स → प्रॉक्सी**
2. क्लिक** प्रॉक्सी जोड़ें**
3. प्रकार, होस्ट, पोर्ट और वैकल्पिक प्रमाणीकरण क्रेडेंशियल भरें
4. बचाना

**API के माध्यम से:**

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "name": "US Proxy",
    "type": "http",
    "host": "proxy.example.com",
    "port": 8080,
    "username": "user",
    "password": "pass",
    "region": "US"
  }'
```

### एक प्रॉक्सी अद्यतन कर रहा है

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

HTTP, HTTPS और SOCKS5 के लिए, संग्रहीत क्रेडेंशियल रखने के लिए `username` और `password` छोड़ दें। एक स्पष्ट खाली स्ट्रिंग उस फ़ील्ड को साफ़ करती है।

### रिले का संपादन

Cloudflare, Vercel और Deno के लिए, होस्ट को केवल उसी रिले के लिए एक विश्वसनीय समापन बिंदु पर बदलें। OmniRoute उस रिले के क्रेडेंशियल को कॉन्फ़िगर किए गए होस्ट को भेजता है। साधारण संपादन इसके एन्क्रिप्टेड प्रतिनिधित्व सहित इसे संरक्षित करते हैं। डैशबोर्ड ऑपरेटर नोट्स को अलग से संपादित करता है। खाली या अशक्त नोट केवल उस पाठ को स्पष्ट करते हैं। 1,000-वर्ण की सीमा में कोई भी निजी मेटाडेटा शामिल है। बैकएंड स्विच करने के लिए, एक अलग प्रविष्टि बनाएं।

### एक प्रॉक्सी हटाना

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### प्रॉक्सी सूचीबद्ध करना

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### कार्यक्षेत्रों को प्रॉक्सी निर्दिष्ट करना

```bash
# Assign to global scope
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "global", "proxy": {"type":"http","host":"proxy.example.com","port":8080}}'

# Assign to a specific provider
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "provider", "id": "openai", "proxy": {"type":"socks5","host":"socks.example.com","port":1080}}'

# Assign to a specific connection/key
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "key", "id": "connection-uuid", "proxy": {"type":"http","host":"key-proxy.com","port":3128}}'
```

### प्रभावी प्रॉक्सी का समाधान

जांचें कि किसी दिए गए कनेक्शन के लिए कौन सी प्रॉक्सी का उपयोग किया जाएगा:

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

हल की गई प्रॉक्सी को उसके स्तर (`account`, `provider`, या `global`) और स्रोत के साथ लौटाता है।

### थोक असाइनमेंट

एक ही समय में कई प्रदाताओं या कनेक्शनों को एक प्रॉक्सी असाइन करें:

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies/bulk-assign \
  -H "Content-Type: application/json" \
  -d '{
    "scope": "provider",
    "scopeIds": ["openai", "anthropic", "codex"],
    "proxyId": "proxy-uuid"
  }'
```

### Import/Export

प्रॉक्सी शामिल हैं**Backup/Restore** प्रणाली। जब आप अपना OmniRoute कॉन्फ़िगरेशन निर्यात करते हैं:

1. जाओ** डैशबोर्ड → सेटिंग्स → बैकअप**
2. क्लिक** निर्यात** — प्रॉक्सी रजिस्ट्री और असाइनमेंट शामिल हैं
3. पुनर्स्थापित करने के लिए, क्लिक करें** आयात** और बैकअप फ़ाइल अपलोड करें

प्रॉक्सी रजिस्ट्री भी सपोर्ट करती है** होस्ट + पोर्ट द्वारा upsert** — यदि आप एक प्रॉक्सी आयात करते हैं जो पहले से मौजूद है (समान होस्ट और पोर्ट), तो यह डुप्लिकेट बनाने के बजाय अपडेट हो जाता है।

### विरासत प्रवासन

यदि आपने प्रॉक्सी को पुराने संस्करण (प्री-रजिस्ट्री) में कॉन्फ़िगर किया है, तो OmniRoute स्वचालित रूप से उन्हें माइग्रेट करता है:

```
Legacy key_value store → proxy_registry + proxy_assignments
```

अपग्रेड के बाद पहली बार स्टार्टअप पर ऐसा एक बार होता है। पुनः चलाने के लिए `migrateLegacyProxyConfigToRegistry({ force: true })` उपयोग करें।

---

## 1प्रॉक्सी फ्री प्रॉक्सी मार्केटप्लेस

> 🆕** [@oyi77](https://github.com/oyi77) द्वारा योगदान दिया गया** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847) (मुद्दा [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788) )

OmniRoute के साथ एकीकृत होता है** [1प्रॉक्सी](https://1proxy-api.aitradepulse.com)** पहुंच प्रदान करने के लिए सामुदायिक मंच** सैकड़ों निःशुल्क, मान्य प्रॉक्सी** दुनिया भर से. यह उन उपयोगकर्ताओं के लिए बिल्कुल सही है जिनके पास अपना प्रॉक्सी इंफ्रास्ट्रक्चर नहीं है।

### यह काम किस प्रकार करता है

```
┌─────────────┐     Sync      ┌─────────────────┐    Rotate     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ Provider │
│  (external) │   up to 500   │  source=oneproxy │  by quality   │   API    │
└─────────────┘    proxies    └─────────────────┘               └──────────┘
```

1. **साथ-साथ करना** — OmniRoute 1proxy API से मान्य प्रॉक्सी प्राप्त करता है
2. **इकट्ठा करना** — प्रॉक्सी को `source = 'oneproxy'` के साथ उसी `proxy_registry` तालिका में सहेजा जाता है
3. **फ़िल्टर** — प्रोटोकॉल, देश, गुणवत्ता स्कोर द्वारा फ़िल्टर करें
4. **घुमाएँ** — गुणवत्ता, यादृच्छिक या अनुक्रमिक रणनीतियों का उपयोग करके सर्वोत्तम प्रॉक्सी चुनें
5. **स्वतः ख़राब होना** — विफल प्रॉक्सी का गुणवत्ता स्कोर कम हो जाता है; सीमा से नीचे → निष्क्रिय के रूप में चिह्नित किया गया है

### प्रॉक्सी सिंक करना

**डैशबोर्ड के माध्यम से:**

1. जाओ** सेटिंग्स → 1प्रॉक्सी** टैब
2. क्लिक** "अभी सिंक करें"**
3. आँकड़े देखें: कुल प्रॉक्सी, सक्रिय संख्या, औसत गुणवत्ता, देश-दर-देश विश्लेषण

**API के माध्यम से:**

```bash
# Trigger sync
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# Response:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### फ़िल्टरिंग प्रॉक्सी

```bash
# Filter by protocol
curl "http://localhost:20128/api/settings/oneproxy?protocol=socks5"

# Filter by country
curl "http://localhost:20128/api/settings/oneproxy?countryCode=US"

# Filter by minimum quality score
curl "http://localhost:20128/api/settings/oneproxy?minQuality=80"

# Combine filters
curl "http://localhost:20128/api/settings/oneproxy?protocol=http&countryCode=DE&minQuality=70"
```

### प्रॉक्सी गुणवत्ता स्कोर

प्रत्येक 1प्रॉक्सी प्रॉक्सी मेटाडेटा के साथ आती है:

| मैदान           | विवरण                                        |
| --------------- | -------------------------------------------- |
| `qualityScore`  | 1प्रॉक्सी सत्यापन से 0-100 रेटिंग            |
| `latencyMs`     | मापी गई नेटवर्क विलंबता                      |
| `anonymity`     | `transparent`, `anonymous`, या `elite`       |
| `googleAccess`  | क्या प्रॉक्सी Google सेवाओं तक पहुंच सकता है |
| `countryCode`   | दो अक्षर वाला ISO देश कोड                    |
| `lastValidated` | अंतिम सत्यापन का टाइमस्टैम्प                 |

गुणवत्ता स्कोर गतिशील रूप से समायोजित किए जाते हैं:

- **विफल अनुरोध** स्कोर को 10 अंक कम करें
- **स्कोर घटकर ≤ 10 हो गया** → प्रॉक्सी को `inactive` चिह्नित किया गया है
- निष्क्रिय प्रॉक्सी को रोटेशन से बाहर रखा गया है

### रोटेशन रणनीतियाँ

```bash
# Rotate by quality (best proxy first) — default
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -H "Content-Type: application/json" \
  -d '{"strategy": "quality"}'

# Random rotation
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "random"}'

# Sequential (least recently validated first)
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "sequential"}'
```

### परिपथ वियोजक

1प्रॉक्सी सिंक में एक अंतर्निहित सर्किट ब्रेकर है:

- बाद** लगातार 5 सिंक विफलताएँ** , आगे समन्वयन प्रयास अवरुद्ध हैं
- इसके साथ रीसेट करें: `resetOneproxyCircuitBreaker()` या सर्वर को पुनरारंभ करें
- सिंक स्थिति `GET /api/settings/oneproxy?action=status` पर उपलब्ध है

### 1प्रॉक्सी प्रॉक्सी को साफ़ करना

```bash
# Delete a single 1proxy proxy
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# Clear ALL 1proxy proxies (manual proxies are untouched)
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## एंटी-डिटेक्शन और स्टेल्थ

OmniRoute केवल ट्रैफ़िक को किसी प्रॉक्सी के माध्यम से रूट नहीं करता — यह ट्रैफ़िक को वैध भी दिखाता है:

### TLS फ़िंगरप्रिंट स्पूफ़िंग

ब्राउज़र-जैसे TLS फ़िंगरप्रिंट जनरेट करने के लिए `wreq-js` का उपयोग करता है, जिससे गैर-ब्राउज़र TLS हैंडशेक को फ़्लैग करने वाले बॉट डिटेक्शन सिस्टम को बायपास किया जा सकता है।

### CLI फ़िंगरप्रिंट मिलान

**CLI फ़िंगरप्रिंट टॉगल** (`Settings → Security`) HTTP हेडर और JSON बॉडी फ़ील्ड को फिर से क्रमबद्ध करता है, ताकि वे नेटिव CLI बाइनरी (Claude Code, Codex, आदि) के सटीक सिग्नेचर से मेल खाएँ। यह प्रॉक्सी के **ऊपर** काम करता है:

```
आपका IP (ब्लॉक किया गया) → प्रॉक्सी IP (US) → प्रोवाइडर API
                            + TLS स्पूफ़
                            + CLI फ़िंगरप्रिंट
```

आपको **IP मास्किंग** और **रिक्वेस्ट प्रामाणिकता**, दोनों एक साथ मिलते हैं।

### प्रॉक्सी IP संरक्षण

डैशबोर्ड में रंग-कोडित बैज दिखाते हैं कि कौन-सा प्रॉक्सी स्तर सक्रिय है:

| बैज | स्तर      | अर्थ                                                |
| --- | --------- | --------------------------------------------------- |
| 🟢  | ग्लोबल    | पूरा ट्रैफ़िक इस प्रॉक्सी से होकर जाता है           |
| 🟡  | प्रोवाइडर | केवल इस प्रोवाइडर का ट्रैफ़िक प्रॉक्सी किया जाता है |
| 🔵  | कनेक्शन   | यह विशिष्ट कुंजी/खाता इस प्रॉक्सी का उपयोग करता है  |

सत्यापन के लिए बैज रिज़ॉल्व किया गया प्रॉक्सी IP भी दिखाता है।

---

## अपस्ट्रीम प्रॉक्सी मोड

CLIProxyAPI पैटर्न का उपयोग करने वाले प्रोवाइडर के लिए, OmniRoute तीन अपस्ट्रीम प्रॉक्सी मोड का समर्थन करता है:

| मोड           | विवरण                                                    |
| ------------- | -------------------------------------------------------- |
| `native`      | OmniRoute सीधे प्रॉक्सी रूटिंग संभालता है (डिफ़ॉल्ट)     |
| `cliproxyapi` | किसी बाहरी CLIProxyAPI इंस्टेंस को सौंपता है             |
| `fallback`    | पहले नेटिव का प्रयास करता है, फिर CLIProxyAPI पर जाता है |

प्रति-प्रोवाइडर कॉन्फ़िगर करें:

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## डैशबोर्ड UI

### Settings → Proxy टैब

- **ग्लोबल प्रॉक्सी** कॉन्फ़िगरेशन (पूरे ट्रैफ़िक के लिए एक बार सेट करें)
- **प्रति-प्रोवाइडर प्रॉक्सी** ओवरराइड
- **प्रति-कनेक्शन प्रॉक्सी** असाइनमेंट
- कॉन्फ़िगर किए गए प्रॉक्सी के माध्यम से **कनेक्शन परीक्षण**
- सक्रिय प्रॉक्सी स्तर दिखाने वाले **रंग-कोडित बैज**

### Settings → 1proxy टैब

- मुफ़्त प्रॉक्सी प्राप्त करने के लिए **अभी सिंक करें** बटन
- **आँकड़े कार्ड**: कुल, सक्रिय, औसत गुणवत्ता, अंतिम सिंक
- **फ़िल्टर**: प्रोटोकॉल, देश कोड, न्यूनतम गुणवत्ता
- होस्ट, प्रोटोकॉल, देश, गुणवत्ता स्कोर, लेटेंसी, गुमनामी और Google एक्सेस वाली **प्रॉक्सी तालिका**
- सफलता/विफलता ट्रैकिंग और लगातार विफलताओं की संख्या वाला **सिंक स्थिति** पैनल
- सभी 1proxy प्रविष्टियाँ हटाने के लिए **सभी साफ़ करें**

---

## API संदर्भ

### प्रॉक्सी सेटिंग्स API

| विधि     | एंडपॉइंट                                       | विवरण                            |
| -------- | ---------------------------------------------- | -------------------------------- |
| `GET`    | `/api/settings/proxy`                          | पूरा प्रॉक्सी कॉन्फ़िगरेशन पाएँ  |
| `GET`    | `/api/settings/proxy?level=global`             | ग्लोबल प्रॉक्सी पाएँ             |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | प्रोवाइडर प्रॉक्सी पाएँ          |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | प्रभावी प्रॉक्सी रिज़ॉल्व करें   |
| `PUT`    | `/api/settings/proxy`                          | प्रॉक्सी कॉन्फ़िगरेशन अपडेट करें |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | स्तर पर प्रॉक्सी हटाएँ           |

### प्रॉक्सी रजिस्ट्री API

| विधि     | एंडपॉइंट                                          | विवरण                      |
| -------- | ------------------------------------------------- | -------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | सभी प्रॉक्सी सूचीबद्ध करें |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | ID द्वारा प्रॉक्सी पाएँ    |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | प्रॉक्सी असाइनमेंट पाएँ    |
| `POST`   | `/api/v1/management/proxies`                      | प्रॉक्सी बनाएँ             |
| `PATCH`  | `/api/v1/management/proxies`                      | प्रॉक्सी अपडेट करें        |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | प्रॉक्सी हटाएँ             |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | बलपूर्वक हटाएँ             |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | सामूहिक रूप से असाइन करें  |
| `GET`    | `/api/v1/management/proxies/assignments`          | असाइनमेंट सूचीबद्ध करें    |
| `GET`    | `/api/v1/management/proxies/health`               | प्रॉक्सी स्वास्थ्य आँकड़े  |

### टनल API

किसी प्रॉक्सी के माध्यम से आउटबाउंड ट्रैफ़िक रूट करने के बजाय अपने OmniRoute इंस्टेंस को सार्वजनिक इंटरनेट (Cloudflare/ngrok/Tailscale) पर एक्सपोज़ करने के लिए, [TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md) देखें। टनल REST API `/api/tunnels/{cloudflared,ngrok,tailscale}/*` के अंतर्गत उपलब्ध है और ऊपर प्रलेखित आउटबाउंड प्रॉक्सी चेन से स्वतंत्र है।

### 1proxy API

| विधि     | एंडपॉइंट                               | विवरण                         |
| -------- | -------------------------------------- | ----------------------------- |
| `GET`    | `/api/settings/oneproxy`               | 1proxy प्रॉक्सी सूचीबद्ध करें |
| `GET`    | `/api/settings/oneproxy?action=stats`  | आँकड़े + सिंक स्थिति पाएँ     |
| `GET`    | `/api/settings/oneproxy?action=status` | केवल सिंक स्थिति पाएँ         |
| `POST`   | `/api/settings/oneproxy`               | सिंक ट्रिगर करें              |
| `POST`   | `/api/settings/oneproxy/rotate`        | अगले प्रॉक्सी पर रोटेट करें   |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | एक हटाएँ                      |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | सभी साफ़ करें                 |

### अपस्ट्रीम प्रॉक्सी API

| विधि     | एंडपॉइंट                          | विवरण                                 |
| -------- | --------------------------------- | ------------------------------------- |
| `GET`    | `/api/upstream-proxy/:providerId` | अपस्ट्रीम प्रॉक्सी कॉन्फ़िगरेशन पाएँ  |
| `PUT`    | `/api/upstream-proxy/:providerId` | अपस्ट्रीम प्रॉक्सी मोड सेट करें       |
| `DELETE` | `/api/upstream-proxy/:providerId` | अपस्ट्रीम प्रॉक्सी कॉन्फ़िगरेशन हटाएँ |

---

## एनवायरनमेंट वेरिएबल्स

| वेरिएबल               | डिफ़ॉल्ट | विवरण                                                                  |
| --------------------- | -------- | ---------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`   | SOCKS5 प्रॉक्सी समर्थन सक्षम करें (`.env.example` में डिफ़ॉल्ट `true`) |

---

## समस्या निवारण

### "SOCKS5 प्रॉक्सी अक्षम है"

अपनी `.env` फ़ाइल में `ENABLE_SOCKS5_PROXY=true` सेट करें और पुनः आरंभ करें।

### प्रॉक्सी के माध्यम से "socket hang up" त्रुटियाँ

निष्क्रिय कनेक्शन समाप्त करने वाले सस्ते प्रॉक्सी के साथ यह सामान्य है। OmniRoute इसे पहले से इन तरीकों से संभालता है:

- प्रॉक्सी कनेक्शन पर keep-alive अक्षम करके (`keepAliveTimeout: 1`)
- पाइपलाइनिंग अक्षम करके (`pipelining: 0`)
- बार-बार होने वाले हैंडशेक से बचने के लिए डिस्पैचर कैश करके

यदि समस्या बनी रहती है, तो कोई दूसरा प्रॉक्सी आज़माएँ या 1proxy रोटेशन सुविधा का उपयोग करें।

### OAuth के दौरान "unsupported_country_region_territory"

सुनिश्चित करें कि OAuth प्रवाह शुरू करने से **पहले** प्रॉक्सी कॉन्फ़िगर किया गया है। OmniRoute, OAuth टोकन एक्सचेंज को कॉन्फ़िगर किए गए प्रॉक्सी के माध्यम से रूट करता है। पहले कोई ग्लोबल या प्रोवाइडर-स्तरीय प्रॉक्सी सेट करें, फिर कनेक्ट करें।

### प्रॉक्सी का उपयोग नहीं हो रहा है

रिज़ॉल्यूशन क्रम जाँचें:

1. `GET /api/settings/proxy?resolve=your-connection-id` से सत्यापित करें
2. जाँचें कि प्रॉक्सी का `status`, `active` है (`inactive` नहीं)
3. सुनिश्चित करें कि प्रॉक्सी असाइनमेंट का स्कोप आपके कनेक्शन से मेल खाता है

### 1proxy सिंक विफल हो रहा है

सिंक स्थिति जाँचें:

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

यदि `consecutiveFailures >= 5` है, तो सर्किट ब्रेकर ट्रिप हो चुका है। रीसेट करने के लिए सर्वर पुनः आरंभ करें या मैन्युअल रीसेट की प्रतीक्षा करें।

---

## डेटाबेस स्कीमा

### `proxy_registry` टेबल

```sql
CREATE TABLE proxy_registry (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'http',
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  username TEXT DEFAULT '',
  password TEXT DEFAULT '',
  region TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active',
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual' या 'oneproxy'
  quality_score INTEGER,                     -- 0-100 (केवल 1proxy)
  latency_ms INTEGER,                        -- मिलीसेकंड (केवल 1proxy)
  anonymity TEXT,                            -- पारदर्शी/अनाम/एलीट
  google_access INTEGER DEFAULT 0,           -- क्या Google एक्सेस कर सकता है? (1proxy)
  last_validated TEXT,                       -- ISO टाइमस्टैम्प (1proxy)
  country_code TEXT,                         -- ISO 2-अक्षरीय कोड (1proxy)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### `proxy_assignments` टेबल

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global', 'provider', 'account', 'combo'
  scope_id TEXT,              -- प्रोवाइडर ID, कनेक्शन ID या कॉम्बो ID
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## प्रॉक्सी हेल्थ जाँच (v3.8.16+)

OmniRoute का **प्रॉक्सी फ़ास्ट-फ़ेल** तंत्र (`src/lib/proxyHealth.ts`) एक त्वरित TCP कनेक्शन जाँच के माध्यम से <2s में निष्क्रिय प्रॉक्सी का पता लगाता है और फिर प्रत्येक अनुरोध पर होने वाले अतिरिक्त भार से बचने के लिए **परिणाम को कैश करता है**।

### यह कैसे काम करता है

```
अनुरोध ──▶ ProxyHealthCache.get(url)
             │
             ├─ कैश हिट + ताज़ा?  ──▶ कैश की गई स्थिति लौटाएँ
             │
             └─ कैश मिस / पुराना?  ──▶ host:port से TCP कनेक्ट करें
                                          (टाइमआउट: FAST_FAIL_TIMEOUT_MS)
                                          ──▶ HEALTH_CACHE_TTL_MS तक कैश करें
                                          ──▶ परिणाम लौटाएँ
```

इसके बिना, कोई निष्क्रिय प्रॉक्सी विफल होने से पहले प्रत्येक अनुरोध को पूरे `PROXY_TIMEOUT_MS` (डिफ़ॉल्ट 30s) तक अवरुद्ध कर देता।

### समायोज्य एनवायरनमेंट वेरिएबल्स

| वेरिएबल                      | डिफ़ॉल्ट | उद्देश्य                                       |
| ---------------------------- | -------- | ---------------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`   | प्रत्येक हेल्थ जाँच के लिए TCP कनेक्शन टाइमआउट |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000`  | हेल्थ परिणाम को कितनी देर तक कैश किया जाए      |

**अनुशंसित मान:**

| परिदृश्य                    | फ़ास्ट-फ़ेल टाइमआउट | कैश TTL | तर्क                                                         |
| --------------------------- | ------------------- | ------- | ------------------------------------------------------------ |
| उच्च-थ्रूपुट API गेटवे      | 1500ms              | 60000ms | आक्रामक फ़ेल-फ़ास्ट, जाँचें कम करने के लिए अधिक लंबा कैश     |
| भौगोलिक रूप से वितरित नोड्स | 3000ms              | 15000ms | धीमे नेटवर्क को अधिक समय चाहिए; तेज़ फ़ेलओवर के लिए छोटा कैश |
| डेवलपमेंट / परीक्षण         | 1000ms              | 10000ms | स्थानीय प्रॉक्सी पर त्वरित पुनरावृत्ति                       |
| स्टेल्थ / एंटी-डिटेक्शन     | 2500ms              | 45000ms | ऐसी तेज़ प्रॉबिंग से बचें जो रेट लिमिट सक्रिय कर सकती है     |

### प्रॉक्सी हेल्थ का निरीक्षण

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// किसी विशिष्ट प्रॉक्सी की पुनः जाँच बाध्य करें
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

जब कैश एंट्री `HEALTH_CACHE_TTL_MS` से अधिक पुरानी हो जाती है, तो `stale` फ़्लैग `true` होता है और अगला अनुरोध नई जाँच शुरू करेगा।

### प्रत्येक प्रॉक्सी प्रकार के डिफ़ॉल्ट

हेल्थ जाँच URL स्कीम के आधार पर उपयुक्त डिफ़ॉल्ट का उपयोग करती है:

| स्कीम                      | डिफ़ॉल्ट पोर्ट |
| -------------------------- | -------------- |
| `http://`                  | 8080           |
| `https://`                 | 443            |
| `socks5://` / `socks5h://` | 1080           |

URL में दिए गए कस्टम पोर्ट (`http://host:9999`) को हमेशा स्कीम के डिफ़ॉल्ट से प्राथमिकता मिलती है।

---

## प्रॉक्सी एनालिटिक्स और ऑब्ज़र्वेबिलिटी

OmniRoute प्रत्येक प्रॉक्सी के उपयोग को ट्रैक करता है, ताकि ऑपरेटर रूटिंग पैटर्न, लेटेंसी में अचानक वृद्धि और बार-बार होने वाली विफलताओं का निदान कर सकें।

### क्या ट्रैक किया जाता है

कॉन्फ़िगर किए गए प्रॉक्सी से होकर जाने वाले प्रत्येक अनुरोध के लिए, OmniRoute निम्न जानकारी रिकॉर्ड करता है:

| मेट्रिक      | विवरण                                                   |
| ------------ | ------------------------------------------------------- |
| `proxy_url`  | पूरा प्रॉक्सी URL (प्रमाणीकरण क्रेडेंशियल छिपाए गए हैं) |
| `provider`   | अपस्ट्रीम प्रदाता ID (openai, anthropic आदि)            |
| `latency_ms` | प्रॉक्सी हैंडशेक सहित कुल राउंड-ट्रिप समय               |
| `connect_ms` | केवल TCP कनेक्ट होने में लगा समय                        |
| `status`     | अपस्ट्रीम से प्राप्त HTTP स्टेटस कोड                    |
| `error`      | अनुरोध विफल होने पर त्रुटि वर्ग                         |
| `timestamp`  | ISO 8601 UTC                                            |

### डेटा एक्सेस करना

```bash
# हाल की प्रॉक्सी घटनाएँ
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

वास्तविक एंडपॉइंट `/api/usage/proxy-logs` है (`src/app/api/usage/proxy-logs/route.ts` देखें)। यह एंडपॉइंट निम्न का समर्थन करता है:

- `GET /api/usage/proxy-logs` — प्रॉक्सी लॉग प्राप्त करें
- `DELETE /api/usage/proxy-logs` — सभी प्रॉक्सी लॉग साफ़ करें

यदि आवश्यक हो, तो समेकित आँकड़ों के लिए SQL के माध्यम से सीधे `proxy_logs` तालिका को क्वेरी किया जा सकता है। डैशबोर्ड UI समेकित दृश्य प्रदान कर सकता है।

### सामान्य पैटर्न

**अस्थिर प्रॉक्सी का पता लगाएँ** (जो सफलता और विफलता के बीच बदलता रहता है):

```sql
SELECT proxy_url,
       COUNT(*) AS total,
       SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) AS errors,
       ROUND(100.0 * SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) / COUNT(*), 1) AS error_pct
FROM proxy_logs
WHERE timestamp > datetime('now', '-1 hour')
GROUP BY proxy_url
HAVING error_pct > 5
ORDER BY error_pct DESC;
```

**धीमे प्रॉक्सी खोजें** (p95 लेटेंसी > 2s):

```sql
WITH ranked AS (
  SELECT proxy_url, latency_ms,
         PERCENT_RANK() OVER (PARTITION BY proxy_url ORDER BY latency_ms) AS pct
  FROM proxy_logs
  WHERE timestamp > datetime('now', '-24 hour')
)
SELECT proxy_url, latency_ms
FROM ranked
WHERE pct >= 0.95
ORDER BY latency_ms DESC;
```

---

## रोटेशन रणनीति निर्णय वृक्ष

जब किसी स्कोप को कई प्रॉक्सी असाइन किए जाते हैं, तो OmniRoute प्रत्येक अनुरोध के लिए उपयोग किए जाने वाले प्रॉक्सी को चुनने हेतु एक **रोटेशन रणनीति** का उपयोग करता है। रणनीति को स्कोप स्तर पर कॉन्फ़िगर किया जाता है (वैश्विक, प्रति-प्रदाता, प्रति-अकाउंट, प्रति-कॉम्बो)।

### उपलब्ध रणनीतियाँ

| रणनीति               | कब उपयोग करें                                   | समझौता                                                                                              |
| -------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `quality` (डिफ़ॉल्ट) | मिश्रित-गुणवत्ता वाले प्रॉक्सी के साथ प्रोडक्शन | उच्च रेटिंग वाले प्रॉक्सी को प्राथमिकता देता है; कम रेटिंग वाले प्रॉक्सी उपयोग से वंचित रह सकते हैं |
| `random`             | लोड वितरण, गोपनीयता                             | समान वितरण; गुणवत्ता संकेतों की अनदेखी करता है                                                      |
| `sequential`         | डीबगिंग, निर्धारक परीक्षण                       | क्रम से प्रॉक्सी के बीच चक्रित होता है; इसे समझना आसान है                                           |

### निर्णय वृक्ष

```
                    क्या आपके प्रॉक्सी के गुणवत्ता स्कोर उपलब्ध हैं?
                    │
        ┌───────────┴───────────┐
        │                       │
       हाँ                     नहीं
        │                       │
   क्या सभी प्रॉक्सी            │
   गुणवत्ता में लगभग             │
   समान हैं?                    │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
  हाँ       नहीं             उपयोग करें
   │         │              `random`
   │         │              (समान वितरण
   │         │              समय के साथ गुणवत्ता
   │         │              डेटा बनाता है)
   │         │
   │    `quality` का उपयोग करें
   │    (मिश्रित गुणवत्ता के
   │    लिए सर्वोत्तम)
   │
`random` का उपयोग करें
(लोड को समान रूप से
वितरित करें)
```

## आपकी अपनी प्रॉक्सी के लिए स्वचालित विफलता बहिष्करण

1प्रॉक्सी मार्केटप्लेस पूल पहले से ही विफल प्रॉक्सी को अपने आप ऑटो-डिग्रेड कर देता है ( [प्रॉक्सी क्वालिटी स्कोर](#proxy-quality-scores) देखें)। प्रॉक्सी के लिए** आप** रजिस्ट्री में जोड़ा गया, पृष्ठभूमि स्वास्थ्य अनुसूचक (`src/lib/proxyHealth/scheduler.ts`) कुछ भी हटाए बिना, समान "श्रृंखला से एक मृत सदस्य को स्वचालित रूप से बाहर निकालें" व्यवहार प्रदान करता है:

```bash
# .env — soft-disable a proxy after 3 consecutive failed probes, re-enable it
# automatically once it starts answering probes again.
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

यह मल्टी-प्रॉक्सी श्रृंखला में कैसे फिट बैठता है:

1. शेड्यूलर प्रत्येक पंजीकृत प्रॉक्सी की हर `PROXY_HEALTH_INTERVAL_MS` (डिफ़ॉल्ट 10 मिनट; न्यूनतम 1 मिनट) जांच करता है।
2. `PROXY_AUTO_REMOVE_AFTER` के बाद लगातार** निर्णयात्मक** विफलताएं (एक वास्तविक कनेक्शन विफलता — एक टाइमआउट या जांच लक्ष्य का अपना 5xx कभी भी गिना नहीं जाता है, [प्रॉक्सी स्वास्थ्य जांच](#proxy-health-checking-v3816) देखें), प्रॉक्सी का `status` `dead` पर सेट है।
3. `dead` उन स्थितियों में से एक है जिसे pool/rotation रिज़ॉल्यूशन द्वारा उपयोग किए जाने वाले जीवित-स्थिति फ़िल्टर में शामिल नहीं किया गया है, इसलिए एक स्कोप का रोटेशन (राउंड-रॉबिन / यादृच्छिक / चिपचिपा / विलंबता / सत्र — देखें [रोटेशन रणनीति निर्णय वृक्ष](#rotation-strategy-decision-tree) ) तुरंत उस प्रॉक्सी को नए अनुरोधों को सौंपना बंद कर देता है। पूल में कोई भी अन्य प्रॉक्सी प्रभावित नहीं होती है, और पूरा पूल कभी भी चुपचाप सीधे कनेक्शन पर वापस नहीं आता है — [4-लेवल प्रॉक्सी सिस्टम](#4-level-proxy-system) फेल-क्लोज्ड गार्ड देखें।
4. शेड्यूलर समान अंतराल पर `dead` प्रॉक्सी की जांच करता रहता है। अगली सफल जांच `status` वापस `active` पर फ़्लिप कर देती है और यह रोटेशन — में फिर से प्रवेश कर जाती है, किसी मैन्युअल पुनः जोड़ने की आवश्यकता नहीं होती है।

ये जानबूझकर किया गया है** ऑप्ट-इन और गैर-विनाशकारी** : डिफ़ॉल्ट रूप से शेड्यूलर केवल विफलताओं को गिनता है और लॉग करता है ( `decision.ts` में नीति C देखें), और `PROXY_AUTO_DISABLE` कभी भी — पंक्ति को नहीं हटाता है, यही अलग, अधिक आक्रामक `PROXY_AUTO_REMOVE` ध्वज है। यदि दोनों को `true` पर सेट किया जाता है, `PROXY_AUTO_REMOVE` जीतता है (एक प्रॉक्सी जिसे हटाया जाना है, उसके बीच में सॉफ्ट-डिसेबल का कोई उपयोग नहीं है)। संपूर्ण चर सूची के लिए [पर्यावरण कॉन्फ़िगरेशन](../reference/ENVIRONMENT.md) संदर्भ देखें।

---

> 📖** संबंधित दस्तावेज़:**
>
> - [उपयोगकर्ता गाइड](../guides/USER_GUIDE.md) — सामान्य सेटअप और कॉन्फ़िगरेशन - [API संदर्भ](../reference/API_REFERENCE.md) — पूर्ण API दस्तावेज़ीकरण - [पर्यावरण कॉन्फ़िगरेशन](../reference/ENVIRONMENT.md) — सभी पर्यावरण चर
