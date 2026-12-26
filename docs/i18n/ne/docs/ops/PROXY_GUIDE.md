# 🌐 OmniRoute Proxy Guide (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **भौगोलिक अवरोधहरू बाइपास गर्नुहोस्, आफ्नो पहिचान सुरक्षित गर्नुहोस्, र कुनै पनि proxy मार्फत AI ट्राफिक रुट गर्नुहोस् — त्यो पनि कन्फिगरेसनको कुनै जटिलताबिना।**

OmniRoute मा पूर्ण सुविधायुक्त proxy व्यवस्थापन प्रणाली समावेश छ, जसले तपाईंलाई upstream AI प्रदायकको ट्राफिक HTTP, HTTPS, वा SOCKS5 proxy मार्फत रुट गर्न दिन्छ। तपाईं अवरुद्ध क्षेत्रमा हुनुहुन्छ, IP rotation आवश्यक छ, वा गोप्य fingerprinting चाहनुहुन्छ — यस निर्देशिकाले सबै कुरा समेट्छ।

---

## विषयसूची

- [Proxy किन प्रयोग गर्ने?](#why-use-proxies)
- [आर्किटेक्चरको अवलोकन](#architecture-overview)
- [४-स्तरीय Proxy प्रणाली](#4-level-proxy-system)
- [Proxy Registry (CRUD)](#proxy-registry-crud)
- [1proxy निःशुल्क Marketplace](#1proxy-free-proxy-marketplace)
- [Proxy Rotation](#proxy-rotation)
- [पहिचान-विरोधी सुरक्षा र गोपनीयता](#anti-detection--stealth)
- [Upstream Proxy मोडहरू](#upstream-proxy-modes)
- [Dashboard UI](#dashboard-ui)
- [API सन्दर्भ](#api-reference)
- [Environment Variables](#environment-variables)
- [समस्या समाधान](#troubleshooting)

---

## Proxy किन प्रयोग गर्ने?

धेरै AI प्रदायकहरूले भौगोलिक क्षेत्रका आधारमा पहुँच प्रतिबन्धित गर्छन्। **रुस, चीन, इरान, क्युबा, टर्की**, र अन्य देशका विकासकर्ताहरूले यस्ता त्रुटिहरू सामना गर्छन्:

```
unsupported_country_region_territory
```

अवरुद्ध क्षेत्रहरूबाहिर पनि proxy हरू निम्न प्रयोजनका लागि उपयोगी हुन्छन्:

| प्रयोगको अवस्था    | विवरण                                                                      |
| ------------------ | -------------------------------------------------------------------------- |
| **भौगोलिक बाइपास** | अवरुद्ध देशहरूबाट OpenAI, Anthropic, Codex, Copilot मा पहुँच प्राप्त गर्ने |
| **IP rotation**    | दर सीमित हुनबाट बच्न अनुरोधहरूलाई धेरै IP हरूमा वितरण गर्ने                |
| **गोपनीयता**       | Upstream प्रदायकहरूबाट आफ्नो वास्तविक IP लुकाउने                           |
| **अनुपालन**        | निश्चित क्षेत्राधिकारमार्फत ट्राफिक रुट गर्ने                              |
| **परीक्षण**        | विभिन्न क्षेत्रहरूबाट आउने अनुरोधहरूको नक्कल गर्ने                         |

---

## आर्किटेक्चरको अवलोकन

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute सर्भर                         │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ Proxy       │    │ Proxy        │    │ Proxy            │  │
│  │ Registry    │───▶│ Dispatcher   │───▶│ Fetch (undici)   │  │
│  │ (SQLite)    │    │ (cached)     │    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ 1proxy Sync │                        │ Upstream         │  │
│  │ (निःशुल्क पूल) │                        │ प्रदायक API     │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### मुख्य कम्पोनेन्टहरू

| कम्पोनेन्ट           | फाइल                                         | भूमिका                                                             |
| -------------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| **Proxy Registry**   | `src/lib/db/proxies.ts`                      | Proxy प्रविष्टिहरू र scope assignment हरूका लागि CRUD              |
| **Proxy Dispatcher** | `open-sse/utils/proxyDispatcher.ts`          | Caching सहित `undici` ProxyAgent/SOCKS dispatcher हरू सिर्जना गर्छ |
| **Proxy Fetch**      | `open-sse/utils/proxyFetch.ts`               | Proxy dispatcher injection सहित `fetch()` लाई wrap गर्छ            |
| **Settings Route**   | `src/app/api/settings/proxy/route.ts`        | पुरानो proxy config API (GET/PUT/DELETE)                           |
| **Management Route** | `src/app/api/v1/management/proxies/route.ts` | Registry CRUD API (GET/POST/PATCH/DELETE)                          |
| **1proxy DB**        | `src/lib/db/oneproxy.ts`                     | निःशुल्क proxy marketplace को स्थायी भण्डारण                       |

---

## नयाँ खाताहरूको लागि पूर्वनिर्धारित प्रोक्सी अवस्था

मा** सेटिङहरू → प्रोक्सी → ग्लोबल कन्फिगरेसन** , प्रयोग गर्नुहोस्** नयाँ जडानहरूको लागि पूर्वनिर्धारित रूपमा प्रोक्सी सक्षम गर्नुहोस्** नयाँ थपिएका प्रदायक खाताहरूको प्रारम्भिक प्रोक्सी अवस्था छनोट गर्न।

नयाँ सेटिङले नयाँ थपिएका प्रदायक खाताहरूको प्रारम्भिक प्रोक्सी अवस्था नियन्त्रण गर्छ। यसले अवस्थित खाताहरू परिवर्तन गर्दैन वा ग्लोबल प्रोक्सी स्विचलाई प्रतिस्थापन गर्दैन। यसको प्रारम्भिक मूल्यले अघिल्लो व्यवहारलाई सुरक्षित गर्दछ। पूर्वनिर्धारित रूपमा असक्षम पारिएको प्रोक्सीको साथ भविष्यका खाताहरू सिर्जना गर्न यसलाई एक पटक बन्द गर्नुहोस्।

प्राथमिकता `defaultNewConnectionProxyEnabled` को रूपमा अवस्थित सेटिङहरू API मार्फत भण्डारण गरिएको छ। यो `true` मा पूर्वनिर्धारित हुन्छ जब कहिल्यै बचत हुँदैन। `false` बचत गर्दा पुन: सुरु नगरी पछिल्ला नयाँ खाताहरूको लागि प्रभाव पार्छ। `POST /api/providers` वैकल्पिक सख्त बुलियन `proxyEnabled` स्वीकार गर्दछ; एक स्पष्ट `true` वा `false` सिर्जना पूर्वनिर्धारितमा प्राथमिकता लिन्छ। डुप्लिकेट खाता वा OAuth पुन: जडानमा छुटकाराले त्यो खाताको भण्डारण अवस्था सुरक्षित गर्दछ। व्यक्तिगत खाताहरू अझै पनि सक्षम वा पछि अक्षम गर्न सकिन्छ।

छनौट प्रदायक स्थानान्तरणहरूले नयाँ खाताहरूको लागि गन्तव्य स्थापनाको पूर्वनिर्धारित प्रयोग गर्दछ र अवस्थित खाताहरू प्रतिस्थापन गर्दा गन्तव्य नीति सुरक्षित गर्दछ। प्रोक्सी टगलहरू पोर्टेबल स्थानान्तरण क्षेत्रहरू होइनन्। पूर्ण जगेडा पुनर्स्थापना र ऐतिहासिक JSON/SQL माइग्रेसनले सुरक्षित खाता मानहरू र लिगेसी स्किमा पूर्वनिर्धारितहरू सहित तिनीहरूको अवस्थित पुनर्स्थापना अर्थशास्त्रलाई कायम राख्छ; पूर्ण सेटिङहरू पुनर्स्थापनाले पनि यो प्राथमिकतालाई पुनर्स्थापित गर्न सक्छ।

यो प्राथमिकताले प्रोक्सी नियुक्त गर्दैन वा स्थापित गर्दैन कि एक स्वस्थ वा प्रयोगमा छ। वास्तविक राउटिङ अझै पनि ग्लोबल प्रोक्सी स्विच र लागू प्रोक्सी कन्फिगरेसनमा निर्भर गर्दछ। स्थिर खाता बिना सिंथेटिक प्रदायकहरू, खाता सिर्जना गर्नु अघि OAuth ट्राफिक, environment/system प्रोक्सीहरू, र बाह्य ब्याकएन्ड्स नेटवर्किङ यसको दायरा बाहिर छन्।

## ४-स्तरीय प्रोक्सी प्रणाली

OmniRoute ले **चार स्वतन्त्र कार्यक्षेत्रमा** प्रोक्सी कन्फिगरेसनलाई समर्थन गर्छ, जसलाई प्राथमिकताको क्रममा निर्धारण गरिन्छ:

```
प्राथमिकता निर्धारण क्रम (उच्चतम → न्यूनतम):

  1. 🔵 खाता/कनेक्सन प्रोक्सी  →  प्रत्येक API key / OAuth कनेक्सनका लागि
  2. 🟡 प्रदायक प्रोक्सी         →  प्रत्येक प्रदायकका लागि (जस्तै, सबै OpenAI ट्राफिक)
  3. 🟠 कम्बो प्रोक्सी           →  प्रत्येक कम्बो/राउटिङ कन्फिगरेसनका लागि
  4. 🟢 ग्लोबल प्रोक्सी          →  सबै ट्राफिक, सबै प्रदायक
```

### निर्धारणले कसरी काम गर्छ

जब OmniRoute ले अपस्ट्रिम प्रदायकलाई अनुरोध पठाउँछ, यसले `resolveProxyForConnectionFromRegistry()` कल गर्छ, जसले प्रत्येक स्तरलाई क्रमअनुसार जाँच गर्छ:

1. **खाता-स्तर** — के यो विशेष कनेक्सन ID मा कुनै प्रोक्सी तोकिएको छ?
2. **प्रदायक-स्तर** — के यो प्रदायकमा कुनै प्रोक्सी तोकिएको छ (जस्तै, `openai`)?
3. **ग्लोबल-स्तर** — के ग्लोबल प्रोक्सी कन्फिगर गरिएको छ?
4. **प्रोक्सी छैन** — प्रदायकसँग प्रत्यक्ष कनेक्सन।

पहिलो मिलान लागू हुन्छ। यसको अर्थ तपाईंले ग्लोबल प्रोक्सीलाई फल्ब्याकका रूपमा सेट गर्न सक्नुहुन्छ तर विशेष प्रदायक वा कनेक्सनका लागि त्यसलाई ओभरराइड गर्न सक्नुहुन्छ।

### के-के प्रोक्सीमार्फत पठाइन्छ

| ट्राफिकको प्रकार      | प्रोक्सीमार्फत? | टिप्पणी                                                |
| --------------------- | --------------- | ------------------------------------------------------ |
| च्याट कम्प्लिसन       | ✅              | सबै `/v1/chat/completions` अनुरोधहरू                   |
| एम्बेडिङहरू           | ✅              | `/v1/embeddings`                                       |
| छवि उत्पादन           | ✅              | `/v1/images/generations`                               |
| अडियो (TTS/STT)       | ✅              | `/v1/audio/*`                                          |
| OAuth टोकन आदानप्रदान | ✅              | `unsupported_country_region_territory` समाधान गर्छ     |
| कनेक्सन परीक्षणहरू    | ✅              | "कनेक्सन परीक्षण गर्नुहोस्" बटनले प्रोक्सी प्रयोग गर्छ |
| टोकन रिफ्रेस          | ✅              | पृष्ठभूमिमा OAuth नवीकरण                               |
| मोडेल सिंक            | ✅              | मोडेल सूचीकरण र खोज                                    |

---

## प्रोक्सी रजिस्ट्री (CRUD)

प्रोक्सी रजिस्ट्री एक SQLite तालिका (`proxy_registry`) हो जसले तपाइँका सबै प्रोक्सीहरू भण्डार गर्दछ। प्रत्येक प्रोक्सी छ:

| क्षेत्र    | टाइप गर्नुहोस् | विवरण                                                  |
| ---------- | -------------- | ------------------------------------------------------ |
| `id`       | UUID           | अद्वितीय पहिचानकर्ता                                   |
| `name`     | स्ट्रिङ        | मानव-पठनीय लेबल                                        |
| `type`     | स्ट्रिङ        | प्रोटोकल: `http`, `https`, `socks5`                    |
| `host`     | स्ट्रिङ        | प्रोक्सी होस्टनाम वा IP                                |
| `port`     | पूर्णांक       | पोर्ट नम्बर                                            |
| `username` | स्ट्रिङ        | प्रमाणिकरण प्रयोगकर्ता नाम (बाँकीमा इन्क्रिप्ट गरिएको) |
| `password` | स्ट्रिङ        | प्रमाणीकरण पासवर्ड (बाकीमा इन्क्रिप्ट गरिएको)          |
| `region`   | स्ट्रिङ        | भौगोलिक क्षेत्र लेबल                                   |
| `notes`    | स्ट्रिङ        | फ्री-टेक्स्ट नोटहरू                                    |
| `status`   | स्ट्रिङ        | `active` वा `inactive`                                 |
| `source`   | स्ट्रिङ        | `manual` वा `oneproxy`                                 |

### प्रोक्सी सिर्जना गर्दै

**ड्यासबोर्ड मार्फत:**

1. मा जानुहोस्** सेटिङहरू → प्रोक्सी**
2. क्लिक गर्नुहोस्** प्रोक्सी थप्नुहोस्**
3. प्रकार, होस्ट, पोर्ट, र वैकल्पिक प्रमाणीकरण प्रमाणहरू भर्नुहोस्
4. बचत गर्नुहोस्

**API मार्फत:**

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

### प्रोक्सी अद्यावधिक गर्दै

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

HTTP, HTTPS र SOCKS5 को लागि, भण्डारण प्रमाणहरू राख्न `username` र `password` छोड्नुहोस्। स्पष्ट खाली स्ट्रिङले त्यो क्षेत्र खाली गर्छ।

### रिले सम्पादन गर्दै

Cloudflare, Vercel र Deno को लागि, एउटै रिलेको लागि विश्वसनीय अन्त बिन्दुमा मात्र होस्ट परिवर्तन गर्नुहोस्। OmniRoute कन्फिगर गरिएको होस्टमा रिलेको प्रमाण पठाउँछ। सामान्य सम्पादनहरूले यसलाई सुरक्षित गर्दछ, यसको एन्क्रिप्टेड प्रतिनिधित्व सहित। ड्यासबोर्डले अलग-अलग अपरेटर नोटहरू सम्पादन गर्दछ। खाली वा नल नोटहरूले त्यो पाठ मात्र खाली गर्नुहोस्। 1,000-वर्णको सीमाले कुनै पनि निजी मेटाडेटा समावेश गर्दछ। ब्याकएन्डहरू स्विच गर्न, छुट्टै प्रविष्टि सिर्जना गर्नुहोस्।

### प्रोक्सी मेटाउँदै

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### सूचीकरण प्रोक्सीहरू

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### स्कोपहरूमा प्रोक्सीहरू असाइन गर्दै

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

### प्रभावकारी प्रोक्सी समाधान गर्दै

दिइएको जडानको लागि कुन प्रोक्सी प्रयोग गरिनेछ भनेर जाँच गर्नुहोस्:

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

यसको स्तर (`account`, `provider`, वा `global`) र स्रोतको साथ समाधान गरिएको प्रोक्सी फर्काउँछ।

### बल्क असाइनमेन्ट

एकै पटकमा धेरै प्रदायक वा जडानहरूलाई एउटा प्रोक्सी तोक्नुहोस्:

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

प्रोक्सीहरू समावेश छन्**Backup/Restore** प्रणाली। जब तपाइँ तपाइँको OmniRoute कन्फिगरेसन निर्यात गर्नुहुन्छ:

1. मा जानुहोस्** ड्यासबोर्ड → सेटिङहरू → ब्याकअप**
2. क्लिक गर्नुहोस्** निर्यात गर्नुहोस्** — प्रोक्सी रजिस्ट्री र असाइनमेन्टहरू समावेश छन्
3. पुनर्स्थापना गर्न, क्लिक गर्नुहोस्** आयात गर्नुहोस्** र ब्याकअप फाइल अपलोड गर्नुहोस्

प्रोक्सी रजिस्ट्री पनि समर्थन गर्दछ** होस्ट + पोर्ट द्वारा upsert** — यदि तपाइँ पहिले नै अवस्थित प्रोक्सी आयात गर्नुहुन्छ (एउटै होस्ट र पोर्ट), यो नक्कल सिर्जना गर्नुको सट्टा अद्यावधिक हुन्छ।

### लिगेसी माइग्रेसन

यदि तपाईंले प्रोक्सीहरू पुरानो संस्करण (पूर्व-रेजिस्ट्री) मा कन्फिगर गर्नुभयो भने, OmniRoute तिनीहरूलाई स्वचालित रूपमा स्थानान्तरण गर्दछ:

```
Legacy key_value store → proxy_registry + proxy_assignments
```

यो अपग्रेड पछि पहिलो स्टार्टअपमा एक पटक हुन्छ। पुन: चलाउन `migrateLegacyProxyConfigToRegistry({ force: true })` प्रयोग गर्नुहोस्।

---

## १ प्रोक्सी फ्री प्रोक्सी मार्केटप्लेस

> 🆕** [@oyi77](https://github.com/oyi77) द्वारा योगदान गरिएको तस्वीर** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847) (अंक [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788) )

OmniRoute सँग एकीकृत हुन्छ** [१ प्रोक्सी](https://1proxy-api.aitradepulse.com)** पहुँच प्रदान गर्न सामुदायिक प्लेटफर्म** सयौं नि:शुल्क, मान्य प्रोक्सीहरू** संसारभरबाट। यो प्रयोगकर्ताहरूको लागि उपयुक्त छ जसको आफ्नै प्रोक्सी पूर्वाधार छैन।

### यो कसरी काम गर्दछ

```
┌─────────────┐     Sync      ┌─────────────────┐    Rotate     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ Provider │
│  (external) │   up to 500   │  source=oneproxy │  by quality   │   API    │
└─────────────┘    proxies    └─────────────────┘               └──────────┘
```

1. **सिंक** — OmniRoute 1proxy API बाट मान्य प्रोक्सीहरू ल्याउँछ
2. **स्टोर** — प्रोक्सीहरू `source = 'oneproxy'` सँग एउटै `proxy_registry` तालिकामा बचत गरिएका छन्
3. **फिल्टर गर्नुहोस्** प्रोटोकल, देश, गुणस्तर स्कोर द्वारा — फिल्टर
4. **घुमाउनुहोस्** — गुणस्तर, अनियमित, वा क्रमिक रणनीतिहरू प्रयोग गरेर उत्तम प्रोक्सी छान्नुहोस्
5. **स्वतः घटाउनुहोस्** — असफल प्रोक्सीहरूले तिनीहरूको गुणस्तर स्कोर घटाउँछन्; तलको थ्रेसहोल्ड → निष्क्रिय चिन्ह लगाइयो

### प्रोक्सीहरू सिङ्क गर्दै

**ड्यासबोर्ड मार्फत:**

1. मा जानुहोस्** सेटिङहरू → 1proxy** ट्याब
2. क्लिक गर्नुहोस्** "अब सिंक गर्नुहोस्"**
3. तथ्याङ्कहरू हेर्नुहोस्: कुल प्रोक्सीहरू, सक्रिय गणना, औसत गुणस्तर, देशद्वारा विभाजन

**API मार्फत:**

```bash
# Trigger sync
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# Response:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### प्रोक्सीहरू फिल्टर गर्दै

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

### प्रोक्सी गुणस्तर स्कोर

प्रत्येक 1 प्रोक्सी प्रोक्सी मेटाडेटा संग आउँछ:

| क्षेत्र         | विवरण                                     |
| --------------- | ----------------------------------------- |
| `qualityScore`  | १ प्रोक्सी प्रमाणीकरणबाट ०-१०० मूल्याङ्कन |
| `latencyMs`     | नेटवर्क विलम्बता मापन                     |
| `anonymity`     | `transparent`, `anonymous`, वा `elite`    |
| `googleAccess`  | प्रोक्सीले Google सेवाहरू पहुँच गर्न सक्छ |
| `countryCode`   | दुई-अक्षर ISO देश कोड                     |
| `lastValidated` | पछिल्लो प्रमाणीकरणको टाइमस्ट्याम्प        |

गुणस्तर स्कोरहरू गतिशील रूपमा समायोजित हुन्छन्:

- **असफल अनुरोधहरू** 10 अंकले स्कोर घटाउनुहोस्
- **स्कोर ≤ 10 मा घट्यो** → प्रोक्सी `inactive` चिन्ह लगाइएको छ
- निष्क्रिय प्रोक्सीहरू रोटेशनबाट बहिष्कृत छन्

### घुमाउने रणनीतिहरू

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

### सर्किट ब्रेकर

1 प्रोक्सी सिंकमा निर्मित सर्किट ब्रेकर छ:

- पछि** 5 लगातार सिंक विफलता** , थप सिंक प्रयासहरू अवरुद्ध छन्
- रिसेट गर्नुहोस्: `resetOneproxyCircuitBreaker()` वा सर्भर पुन: सुरु गर्नुहोस्
- सिंक स्थिति `GET /api/settings/oneproxy?action=status` मा उपलब्ध छ

### १ प्रोक्सी प्रोक्सीहरू खाली गर्दै

```bash
# Delete a single 1proxy proxy
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# Clear ALL 1proxy proxies (manual proxies are untouched)
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## एन्टी-डिटेक्सन र स्टेल्थ

OmniRoute ले ट्राफिकलाई प्रोक्सीमार्फत रुट मात्र गर्दैन — यसले ट्राफिकलाई वैधजस्तो पनि देखाउँछ:

### TLS फिङ्गरप्रिन्ट स्पुफिङ

ब्राउजरजस्तै TLS फिङ्गरप्रिन्टहरू उत्पन्न गर्न `wreq-js` प्रयोग गर्छ, जसले गैर-ब्राउजर TLS ह्यान्डशेकहरूलाई चिन्ह लगाउने बट पत्ता लगाउने प्रणालीहरूलाई बाइपास गर्छ।

### CLI फिङ्गरप्रिन्ट मिलान

**CLI फिङ्गरप्रिन्ट टगल** (`Settings → Security`) ले नेटिभ CLI बाइनरीहरू (Claude Code, Codex, आदि) को ठ्याक्कै सिग्नेचरसँग मिलाउन HTTP हेडरहरू र JSON बडी फिल्डहरूलाई पुनःक्रमबद्ध गर्छ। यसले प्रोक्सीको **माथि थप तहका रूपमा** काम गर्छ:

```
तपाईंको IP (अवरुद्ध) → प्रोक्सी IP (US) → प्रदायक API
                        + TLS स्पुफ
                        + CLI फिङ्गरप्रिन्ट
```

तपाईंले एकैसाथ **IP मास्किङ** र **अनुरोधको प्रामाणिकता** दुवै प्राप्त गर्नुहुन्छ।

### प्रोक्सी IP संरक्षण

ड्यासबोर्डमा रङद्वारा सङ्केत गरिएका ब्याजहरूले कुन प्रोक्सी स्तर सक्रिय छ भन्ने देखाउँछन्:

| ब्याज | स्तर    | अर्थ                                            |
| ----- | ------- | ----------------------------------------------- |
| 🟢    | ग्लोबल  | सबै ट्राफिक यो प्रोक्सीमार्फत जान्छ             |
| 🟡    | प्रदायक | यो प्रदायकको ट्राफिक मात्र प्रोक्सीमार्फत जान्छ |
| 🔵    | जडान    | यो विशिष्ट की/खाताले यो प्रोक्सी प्रयोग गर्छ    |

ब्याजले प्रमाणीकरणका लागि रिजोल्भ गरिएको प्रोक्सी IP पनि देखाउँछ।

---

## अपस्ट्रिम प्रोक्सी मोडहरू

CLIProxyAPI ढाँचा प्रयोग गर्ने प्रदायकहरूका लागि, OmniRoute ले तीनवटा अपस्ट्रिम प्रोक्सी मोडहरू समर्थन गर्छ:

| मोड           | विवरण                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| `native`      | OmniRoute ले प्रोक्सी राउटिङ प्रत्यक्ष रूपमा सम्हाल्छ (पूर्वनिर्धारित) |
| `cliproxyapi` | बाह्य CLIProxyAPI इन्स्ट्यान्सलाई जिम्मा दिन्छ                         |
| `fallback`    | पहिले नेटिभ प्रयास गर्छ, असफल भए CLIProxyAPI प्रयोग गर्छ               |

प्रत्येक प्रदायकका लागि कन्फिगर गर्नुहोस्:

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## ड्यासबोर्ड UI

### Settings → Proxy ट्याब

- सबै ट्राफिकका लागि एकपटक सेट गरिने **ग्लोबल प्रोक्सी** कन्फिगरेसन
- **प्रत्येक प्रदायकका लागि प्रोक्सी** ओभरराइडहरू
- **प्रत्येक जडानका लागि प्रोक्सी** असाइनमेन्टहरू
- कन्फिगर गरिएको प्रोक्सीमार्फत **जडान परीक्षण**
- सक्रिय प्रोक्सी स्तर देखाउने **रङद्वारा सङ्केत गरिएका ब्याजहरू**

### Settings → 1proxy ट्याब

- निःशुल्क प्रोक्सीहरू प्राप्त गर्न **अहिले सिङ्क गर्नुहोस्** बटन
- **तथ्याङ्क कार्डहरू**: कुल, सक्रिय, औसत गुणस्तर, पछिल्लो सिङ्क
- **फिल्टरहरू**: प्रोटोकल, देश कोड, न्यूनतम गुणस्तर
- होस्ट, प्रोटोकल, देश, गुणस्तर स्कोर, विलम्बता, अज्ञातता र Google पहुँचसहितको **प्रोक्सी तालिका**
- सफलता/असफलताको ट्र्याकिङ र लगातार असफलताको सङ्ख्यासहितको **सिङ्क स्थिति** प्यानल
- सबै 1proxy प्रविष्टिहरू हटाउन **सबै खाली गर्नुहोस्**

---

## API सन्दर्भ

### प्रोक्सी सेटिङ्स API

| विधि     | एन्डपोइन्ट                                     | विवरण                                   |
| -------- | ---------------------------------------------- | --------------------------------------- |
| `GET`    | `/api/settings/proxy`                          | पूर्ण प्रोक्सी कन्फिग प्राप्त गर्नुहोस् |
| `GET`    | `/api/settings/proxy?level=global`             | ग्लोबल प्रोक्सी प्राप्त गर्नुहोस्       |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | प्रदायक प्रोक्सी प्राप्त गर्नुहोस्      |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | प्रभावकारी प्रोक्सी रिजोल्भ गर्नुहोस्   |
| `PUT`    | `/api/settings/proxy`                          | प्रोक्सी कन्फिग अद्यावधिक गर्नुहोस्     |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | उक्त स्तरको प्रोक्सी हटाउनुहोस्         |

### प्रोक्सी रजिस्ट्री API

| विधि     | एन्डपोइन्ट                                        | विवरण                                    |
| -------- | ------------------------------------------------- | ---------------------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | सबै प्रोक्सीहरू सूचीबद्ध गर्नुहोस्       |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | ID द्वारा प्रोक्सी प्राप्त गर्नुहोस्     |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | प्रोक्सी असाइनमेन्टहरू प्राप्त गर्नुहोस् |
| `POST`   | `/api/v1/management/proxies`                      | प्रोक्सी सिर्जना गर्नुहोस्               |
| `PATCH`  | `/api/v1/management/proxies`                      | प्रोक्सी अद्यावधिक गर्नुहोस्             |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | प्रोक्सी मेटाउनुहोस्                     |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | जबरजस्ती मेटाउनुहोस्                     |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | सामूहिक रूपमा असाइन गर्नुहोस्            |
| `GET`    | `/api/v1/management/proxies/assignments`          | असाइनमेन्टहरू सूचीबद्ध गर्नुहोस्         |
| `GET`    | `/api/v1/management/proxies/health`               | प्रोक्सी स्वास्थ्य तथ्याङ्क              |

### टनेलहरू API

प्रोक्सीमार्फत आउटबाउन्ड रुट गर्नुको सट्टा आफ्नो OmniRoute इन्स्ट्यान्सलाई सार्वजनिक इन्टरनेटमा (Cloudflare/ngrok/Tailscale) उपलब्ध गराउन, [TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md) हेर्नुहोस्। टनेल REST API `/api/tunnels/{cloudflared,ngrok,tailscale}/*` अन्तर्गत उपलब्ध छ र माथि दस्तावेजीकृत आउटबाउन्ड प्रोक्सी शृङ्खलाबाट स्वतन्त्र छ।

### 1proxy API

| विधि     | एन्डपोइन्ट                             | विवरण                                     |
| -------- | -------------------------------------- | ----------------------------------------- |
| `GET`    | `/api/settings/oneproxy`               | 1proxy प्रोक्सीहरू सूचीबद्ध गर्नुहोस्     |
| `GET`    | `/api/settings/oneproxy?action=stats`  | तथ्याङ्क + सिङ्क स्थिति प्राप्त गर्नुहोस् |
| `GET`    | `/api/settings/oneproxy?action=status` | सिङ्क स्थिति मात्र प्राप्त गर्नुहोस्      |
| `POST`   | `/api/settings/oneproxy`               | सिङ्क सुरु गर्नुहोस्                      |
| `POST`   | `/api/settings/oneproxy/rotate`        | अर्को प्रोक्सीमा रोटेट गर्नुहोस्          |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | एउटा मेटाउनुहोस्                          |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | सबै खाली गर्नुहोस्                        |

### अपस्ट्रिम प्रोक्सी API

| विधि     | एन्डपोइन्ट                        | विवरण                                       |
| -------- | --------------------------------- | ------------------------------------------- |
| `GET`    | `/api/upstream-proxy/:providerId` | अपस्ट्रिम प्रोक्सी कन्फिग प्राप्त गर्नुहोस् |
| `PUT`    | `/api/upstream-proxy/:providerId` | अपस्ट्रिम प्रोक्सी मोड सेट गर्नुहोस्        |
| `DELETE` | `/api/upstream-proxy/:providerId` | अपस्ट्रिम प्रोक्सी कन्फिग हटाउनुहोस्        |

---

## वातावरणीय चरहरू

| चर                    | पूर्वनिर्धारित | विवरण                                                                            |
| --------------------- | -------------- | -------------------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`         | SOCKS5 प्रोक्सी समर्थन सक्षम गर्नुहोस् (`.env.example` मा पूर्वनिर्धारित `true`) |

---

## समस्या निवारण

### "SOCKS5 प्रोक्सी असक्षम छ"

आफ्नो `.env` फाइलमा `ENABLE_SOCKS5_PROXY=true` सेट गर्नुहोस् र पुनः सुरु गर्नुहोस्।

### प्रोक्सीमार्फत "socket hang up" त्रुटिहरू

निष्क्रिय कनेक्सनहरू विच्छेद गर्ने सस्ता प्रोक्सीहरूमा यो सामान्य हो। OmniRoute ले यसलाई पहिले नै निम्न तरिकाले सम्हाल्छ:

- प्रोक्सी कनेक्सनहरूमा keep-alive असक्षम गरेर (`keepAliveTimeout: 1`)
- पाइपलाइनिङ असक्षम गरेर (`pipelining: 0`)
- दोहोरिने ह्यान्डसेकहरूबाट बच्न डिस्प्याचरहरू क्यास गरेर

यदि समस्या कायमै रह्यो भने, फरक प्रोक्सी प्रयास गर्नुहोस् वा 1proxy रोटेसन सुविधा प्रयोग गर्नुहोस्।

### OAuth का क्रममा "unsupported_country_region_territory"

OAuth प्रवाह सुरु गर्नुअघि नै प्रोक्सी कन्फिगर गरिएको सुनिश्चित गर्नुहोस्। OmniRoute ले OAuth टोकन एक्सचेन्जलाई कन्फिगर गरिएको प्रोक्सीमार्फत रुट गर्छ। पहिले ग्लोबल वा प्रदायक-स्तरीय प्रोक्सी सेट गर्नुहोस्, त्यसपछि कनेक्ट गर्नुहोस्।

### प्रोक्सी प्रयोग भइरहेको छैन

रिजोल्युसन क्रम जाँच गर्नुहोस्:

1. `GET /api/settings/proxy?resolve=your-connection-id` मार्फत पुष्टि गर्नुहोस्
2. प्रोक्सीको `status` `active` छ (`inactive` होइन) कि जाँच गर्नुहोस्
3. प्रोक्सी असाइनमेन्टको स्कोप तपाईंको कनेक्सनसँग मेल खान्छ भन्ने सुनिश्चित गर्नुहोस्

### 1proxy सिंक असफल हुँदैछ

सिंक स्थिति जाँच गर्नुहोस्:

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

यदि `consecutiveFailures >= 5` छ भने, सर्किट ब्रेकर ट्रिप भएको छ। रिसेट गर्न सर्भर पुनः सुरु गर्नुहोस्, वा म्यानुअल रिसेटका लागि पर्खनुहोस्।

---

## डाटाबेस स्किमा

### `proxy_registry` तालिका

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
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual' वा 'oneproxy'
  quality_score INTEGER,                     -- 0-100 (1proxy मात्र)
  latency_ms INTEGER,                        -- मिलिसेकेन्ड (1proxy मात्र)
  anonymity TEXT,                            -- पारदर्शी/अज्ञात/एलिट
  google_access INTEGER DEFAULT 0,           -- Google पहुँच गर्न सक्छ? (1proxy)
  last_validated TEXT,                       -- ISO टाइमस्ट्याम्प (1proxy)
  country_code TEXT,                         -- ISO 2-अक्षर कोड (1proxy)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### `proxy_assignments` तालिका

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global', 'provider', 'account', 'combo'
  scope_id TEXT,              -- प्रदायक ID, कनेक्सन ID, वा कम्बो ID
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## प्रोक्सी स्वास्थ्य जाँच (v3.8.16+)

OmniRoute को **प्रोक्सी फास्ट-फेल** संयन्त्र (`src/lib/proxyHealth.ts`) ले द्रुत TCP कनेक्सन जाँचमार्फत <2s भित्र काम नगर्ने प्रोक्सीहरू पत्ता लगाउँछ, त्यसपछि प्रत्येक अनुरोधमा हुने अतिरिक्त भारबाट बच्न **नतिजा क्यास गर्छ**।

### यसले कसरी काम गर्छ

```
अनुरोध ──▶ ProxyHealthCache.get(url)
             │
             ├─ क्यास हिट + ताजा?  ──▶ क्यास गरिएको स्थिति फर्काउनुहोस्
             │
             └─ क्यास मिस / पुरानो?  ──▶ host:port मा TCP कनेक्ट गर्नुहोस्
                                          (टाइमआउट: FAST_FAIL_TIMEOUT_MS)
                                          ──▶ HEALTH_CACHE_TTL_MS सम्म क्यास गर्नुहोस्
                                          ──▶ नतिजा फर्काउनुहोस्
```

यसबिना, काम नगर्ने प्रोक्सीले असफल हुनुअघि प्रत्येक अनुरोधलाई पूर्ण `PROXY_TIMEOUT_MS` (पूर्वनिर्धारित 30s) सम्म रोक्ने थियो।

### समायोजन गर्न मिल्ने वातावरणीय चरहरू

| चर                           | पूर्वनिर्धारित | उद्देश्य                                      |
| ---------------------------- | -------------- | --------------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`         | प्रत्येक स्वास्थ्य जाँचको TCP कनेक्सन टाइमआउट |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000`        | स्वास्थ्य नतिजा क्यास रहने अवधि               |

**सिफारिस गरिएका मानहरू:**

| परिदृश्य                    | फास्ट-फेल टाइमआउट | क्यास TTL | तर्क                                                               |
| --------------------------- | ----------------- | --------- | ------------------------------------------------------------------ |
| उच्च-थ्रुपुट API गेटवे      | 1500ms            | 60000ms   | आक्रामक फेल-फास्ट, जाँचहरू घटाउन लामो क्यास                        |
| भौगोलिक रूपमा वितरित नोडहरू | 3000ms            | 15000ms   | ढिला नेटवर्कहरूलाई बढी समय चाहिन्छ; द्रुत फेलओभरका लागि छोटो क्यास |
| विकास / परीक्षण             | 1000ms            | 10000ms   | स्थानीय प्रोक्सीहरूमा द्रुत पुनरावृत्ति                            |
| स्टेल्थ / एन्टी-डिटेक्सन    | 2500ms            | 45000ms   | दर सीमाहरू ट्रिगर गर्न सक्ने तीव्र प्रोबिङबाट बच्ने                |

### प्रोक्सी स्वास्थ्य निरीक्षण

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// कुनै विशिष्ट प्रोक्सीलाई जबरजस्ती पुनः जाँच गर्नुहोस्
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

क्यास प्रविष्टिले `HEALTH_CACHE_TTL_MS` नाघेपछि `stale` फ्ल्याग `true` हुन्छ र अर्को अनुरोधले नयाँ जाँच ट्रिगर गर्नेछ।

### प्रत्येक प्रोक्सी प्रकारका पूर्वनिर्धारित मानहरू

स्वास्थ्य जाँचले URL स्किमका आधारमा उपयुक्त पूर्वनिर्धारित मानहरू प्रयोग गर्छ:

| स्किम                      | पूर्वनिर्धारित पोर्ट |
| -------------------------- | -------------------- |
| `http://`                  | 8080                 |
| `https://`                 | 443                  |
| `socks5://` / `socks5h://` | 1080                 |

URL मा भएका अनुकूलित पोर्टहरू (`http://host:9999`) ले सधैं स्किमको पूर्वनिर्धारित मानभन्दा प्राथमिकता पाउँछन्।

---

## प्रोक्सी विश्लेषण र अवलोकनक्षमता

सञ्चालकहरूलाई राउटिङ ढाँचा, विलम्बमा हुने अचानक वृद्धि र बारम्बार दोहोरिने विफलताहरू पहिचान गर्न मद्दत गर्न OmniRoute ले प्रत्येक प्रोक्सीको प्रयोग ट्र्याक गर्छ।

### के-के ट्र्याक गरिन्छ

कन्फिगर गरिएको प्रोक्सीमार्फत जाने प्रत्येक अनुरोधका लागि OmniRoute ले निम्न विवरणहरू रेकर्ड गर्छ:

| मेट्रिक      | विवरण                                             |
| ------------ | ------------------------------------------------- |
| `proxy_url`  | पूर्ण प्रोक्सी URL (प्रमाणीकरण विवरणहरू लुकाइएका) |
| `provider`   | अपस्ट्रिम प्रदायक ID (openai, anthropic, आदि)     |
| `latency_ms` | प्रोक्सी ह्यान्डशेकसहितको कुल राउन्ड-ट्रिप समय    |
| `connect_ms` | TCP जडान समय मात्र                                |
| `status`     | अपस्ट्रिमबाट प्राप्त HTTP स्थिति कोड              |
| `error`      | अनुरोध असफल भएमा त्रुटि वर्ग                      |
| `timestamp`  | ISO 8601 UTC                                      |

### डेटा पहुँच गर्ने

```bash
# हालैका प्रोक्सी घटनाहरू
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

वास्तविक एन्डपोइन्ट `/api/usage/proxy-logs` हो (`src/app/api/usage/proxy-logs/route.ts` हेर्नुहोस्)। यो एन्डपोइन्टले निम्न कार्यहरू समर्थन गर्छ:

- `GET /api/usage/proxy-logs` — प्रोक्सी लगहरू प्राप्त गर्ने
- `DELETE /api/usage/proxy-logs` — सबै प्रोक्सी लगहरू हटाउने

आवश्यक भएमा समग्र तथ्याङ्कहरू SQL मार्फत `proxy_logs` तालिकाबाट सिधै क्वेरी गर्न सकिन्छ। ड्यासबोर्ड UI ले समग्र दृश्यहरू प्रदान गर्न सक्छ।

### सामान्य ढाँचाहरू

**अस्थिर प्रोक्सी पत्ता लगाउने** (सफलता र विफलताबीच पालैपालो परिवर्तन हुने):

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

**ढिला प्रोक्सीहरू पत्ता लगाउने** (p95 विलम्ब > 2s):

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

## रोटेसन रणनीति निर्णय वृक्ष

एउटा कार्यक्षेत्रमा धेरै प्रोक्सीहरू तोकिएका बेला, OmniRoute ले प्रत्येक अनुरोधका लागि कुन प्रोक्सी प्रयोग गर्ने भन्ने चयन गर्न **रोटेसन रणनीति** प्रयोग गर्छ। रणनीति कार्यक्षेत्रको तहमा कन्फिगर गरिन्छ (विश्वव्यापी, प्रत्येक प्रदायकका लागि, प्रत्येक खाताका लागि, प्रत्येक संयोजनका लागि)।

### उपलब्ध रणनीतिहरू

| रणनीति                     | कहिले प्रयोग गर्ने                                 | सम्झौता                                                                                   |
| -------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `quality` (पूर्वनिर्धारित) | मिश्रित गुणस्तरका प्रोक्सीहरू भएको उत्पादन वातावरण | उच्च मूल्याङ्कन भएका प्रोक्सीलाई प्राथमिकता दिन्छ; कम मूल्याङ्कन भएकाले अवसर नपाउन सक्छन् |
| `random`                   | लोड वितरण, गोपनीयता                                | समान वितरण; गुणस्तर सङ्केतहरूलाई बेवास्ता गर्छ                                            |
| `sequential`               | डिबगिङ, निर्धार्य परीक्षण                          | क्रमअनुसार प्रोक्सीहरू पालैपालो प्रयोग गर्छ; बुझ्न सजिलो हुन्छ                            |

### निर्णय वृक्ष

```
                    के तपाईंका प्रोक्सीहरूको गुणस्तर स्कोर छ?
                    │
        ┌───────────┴───────────┐
        │                       │
       छ                      छैन
        │                       │
   के सबै प्रोक्सीहरूको          │
   गुणस्तर लगभग                  │
   समान छ?                      │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
   छ        छैन               प्रयोग गर्नुहोस्
   │         │              `random`
   │         │              (समान वितरणले
   │         │              समयसँगै गुणस्तर
   │         │              डेटा निर्माण गर्छ)
   │         │
   │    `quality` प्रयोग गर्नुहोस्
   │    (मिश्रित गुणस्तरका लागि
   │    सबैभन्दा उपयुक्त)
   │
`random` प्रयोग गर्नुहोस्
(लोड समान रूपमा
वितरण गर्नुहोस्)
```

## तपाईंको आफ्नै प्रोक्सीहरूको लागि स्वचालित विफलता बहिष्कार

1proxy मार्केटप्लेस पूलले पहिले नै असफल प्रोक्सीहरूलाई आफ्नै रूपमा स्वतः-डिग्रेड गर्छ ( [प्रोक्सी गुणस्तर स्कोर](#proxy-quality-scores) हेर्नुहोस्)। प्रोक्सीहरूको लागि** तिमी** रजिस्ट्रीमा थपिएको, पृष्ठभूमि स्वास्थ्य अनुसूचक (`src/lib/proxyHealth/scheduler.ts`) ले उही "चेनबाट मृत सदस्यलाई स्वचालित रूपमा बहिष्कार गर्नुहोस्" व्यवहार प्रदान गर्दछ, केहि पनि नमेटाईकन:

```bash
# .env — soft-disable a proxy after 3 consecutive failed probes, re-enable it
# automatically once it starts answering probes again.
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

यो कसरी बहु-प्रोक्सी श्रृंखलामा फिट हुन्छ:

1. अनुसूचकले प्रत्येक दर्ता प्रोक्सी प्रत्येक `PROXY_HEALTH_INTERVAL_MS` (पूर्वनिर्धारित 10 मिनेट; न्यूनतम 1 मिनेट) जाँच गर्दछ।
2. `PROXY_AUTO_REMOVE_AFTER` पछि लगातार** निर्णायक** विफलताहरू (एक वास्तविक जडान विफलता — एक टाइमआउट वा प्रोब लक्ष्यको आफ्नै 5xx कहिल्यै गणना गर्दैन, [प्रोक्सी स्वास्थ्य जाँच](#proxy-health-checking-v3816) हेर्नुहोस्), प्रोक्सीको `status` `dead` मा सेट गरिएको छ।
3. `dead` pool/rotation रिजोल्युसनद्वारा प्रयोग गरिएको जीवित-स्थिति फिल्टरले समावेश नगर्ने अवस्थाहरू मध्ये एक हो, त्यसैले स्कोपको रोटेशन (राउन्ड-रोबिन / अनियमित / स्टिकी / लेटन्सी / सत्र — [रोटेशन रणनीति निर्णय ट्री](#rotation-strategy-decision-tree) हेर्नुहोस्) ले तुरुन्तै नयाँ अनुरोधहरूलाई प्रोक्सी हस्तान्तरण गर्न रोक्छ। पूलमा कुनै पनि अन्य प्रोक्सीहरू प्रभावित छैनन्, र पूरै पोखरी कहिल्यै चुपचाप सीधा जडानमा फर्किने छैन — [4-स्तर प्रोक्सी प्रणाली](#4-level-proxy-system) असफल-बन्द गार्ड हेर्नुहोस्।
4. The scheduler keeps probing `dead` proxies on the same interval. The next successful probe flips `status` back to `active` and it re-enters rotation — no manual re-add required.

यो जानाजानी हो** अप्ट-इन र गैर-विनाशकारी** : पूर्वनिर्धारित रूपमा अनुसूचकले असफलताहरू मात्र गणना र लग गर्दछ (हेर्नुहोस् नीति C `decision.ts` मा), र `PROXY_AUTO_DISABLE` पङ्क्ति — मेटाउँदैन जुन अलग, बढी आक्रामक `PROXY_AUTO_REMOVE` झण्डाको लागि हो। यदि दुबै `true` मा सेट गरिएको छ भने, `PROXY_AUTO_REMOVE` जित्छ (मेटिने बारे प्रोक्सी बीचमा सफ्ट-असक्षमको लागि कुनै उपयोग छैन)। पूर्ण चर सूचीको लागि [वातावरण कन्फिग](../reference/ENVIRONMENT.md) सन्दर्भ हेर्नुहोस्।

---

> 📖** सम्बन्धित कागजात:**
>
> - [प्रयोगकर्ता गाइड](../guides/USER_GUIDE.md) — सामान्य सेटअप र कन्फिगरेसन - [API सन्दर्भ](../reference/API_REFERENCE.md) — पूर्ण API कागजात - [वातावरण कन्फिग](../reference/ENVIRONMENT.md) — सबै वातावरण चरहरू
