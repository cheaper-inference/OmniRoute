# Remote Mode (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

अपने लैपटॉप पर `omniroute` CLI चलाएँ जबकि OmniRoute स्वयं कहीं और चलता है (एक VPS, एक होम सर्वर, आपके टेलनेट पर एक अन्य मशीन)। आप `omniroute connect` के साथ एक बार लॉग इन करते हैं, और तब से CLI कमांड उस रिमोट सर्वर — समान कमांड, समान आउटपुट, बस रिमोट के विरुद्ध निष्पादित करते हैं। कुछ लोग केवल उसी मशीन पर कार्य कर सकते हैं जिस पर वे चलते हैं: [कमांड देखें जो आपकी मशीन पर रहते हैं](#commands-that-stay-on-your-machine)।

इंस्टॉल करने के लिए कोई दूसरा टूल नहीं है: रिमोट मोड नियमित `omniroute` CLI प्लस स्कोप्ड है** पहुँच टोकन** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## यह कैसे काम करता है

```
आपका लैपटॉप                             रिमोट OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (पासवर्ड → टोकन)           │
│  संदर्भ: vps       │ ───────────────►  │ सीमित दायरे वाला एक्सेस टोकन बनाता है │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ प्रत्येक प्रबंधन रूट, टोकन के │
│ कॉन्फ़िगरेशन       │ ◄───────────────  │ दायरे के अनुसार जाँचा जाता है │
│ स्थानीय रूप से लिखता है │                   └───────────────────────────────┘
└────────────────────┘
```

- **संदर्भ** प्रत्येक सर्वर की जानकारी संग्रहीत करते हैं (`~/.omniroute/config.json`, `chmod 600`)।
  `omniroute contexts use <name>` सक्रिय सर्वर बदलता है; `default` स्थानीय होता है।
- **एक्सेस टोकन** (`oma_live_…`) प्रबंधन कमांड को अधिकृत करते हैं। ये
  इन्फ़रेंस API कुंजियों (`sk-…`, जिनका उपयोग `/v1/chat/completions` के लिए होता है) से अलग हैं।
- सर्वर की ओर टोकन का केवल SHA-256 हैश संग्रहीत किया जाता है। प्लेनटेक्स्ट
  निर्माण के समय **केवल एक बार** दिखाया जाता है।

---

## कनेक्ट

### प्रबंधन पासवर्ड के साथ (बूटस्ट्रैप)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

पासवर्ड प्रवाह टकसाल करता है** व्यवस्थापक** डिफ़ॉल्ट रूप से टोकन (पासवर्ड आपके पास है, इसलिए आपके पास पहले से ही पूर्ण नियंत्रण है)। `--scope` के साथ डाउनस्कोप:

```bash
omniroute connect 192.168.0.15 --scope write
```

विकल्प: `--port <p>` (जब होस्ट के पास कोई नहीं है), `--name <ctx>` (संदर्भ नाम), `--scope read|write|admin`। एक पूर्ण URL इस प्रकार सम्मानित किया जाता है: `omniroute connect https://omni.example.com`।

जब सर्वर में डैशबोर्ड दो-कारक प्रमाणीकरण सक्षम होता है (सेटिंग्स → सुरक्षा), अकेले पासवर्ड अस्वीकार कर दिया जाता है: CLI फिर प्रमाणीकरणकर्ता ऐप (या एक पुनर्प्राप्ति कोड) से कोड मांगता है। गैर-संवादात्मक उपयोग के लिए इसे `--totp <code>` के साथ आगे बढ़ाएं।

पासवर्ड प्रवाह डैशबोर्ड की साइन-इन नीति का पालन करता है। जब OIDC एकमात्र साइन-इन पथ है, या केवल पासकी लॉगिन चालू है, तो `omniroute connect` `403` के साथ उसी तरह से अस्वीकार कर दिया जाता है जैसे डैशबोर्ड पासवर्ड लॉगिन होता है; पासकी-ओनली मोड में यह अभी भी होस्ट से ही काम करता है। इसके बजाय पूर्व-निर्मित टोकन का उपयोग करें (अगला भाग)।

### पूर्व-निर्मित टोकन के साथ

डैशबोर्ड में एक स्कोप्ड टोकन बनाएं (या `omniroute tokens create` के साथ) और इसे — पेस्ट करें, पासवर्ड की आवश्यकता नहीं है:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI इसे `GET /api/cli/whoami` के माध्यम से मान्य करता है और इसे सक्रिय संदर्भ के रूप में सहेजता है।

---

## कार्यक्षेत्र

तीन स्तर, पदानुक्रमित (`admin ⊃ write ⊃ read`):

| दायरा   | कर सकता है                                                                 |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | पढ़ना**+** configure/apply — `setup-codex`, `config set`, कॉम्बो            |
| `admin` | लिखना**+** — `tokens` CRUD प्रबंधित करें, प्रदाताओं, सेवाओं, नीति, OAuth को जोड़ें   |

सर्वर HTTP विधि (`GET` → रीड, म्यूटेशन → राइट) और संवेदनशील सतहों (`/api/cli/tokens`, `/api/providers` और `/api/provider-nodes` म्यूटेशन, `/api/oauth`, `/api/services`,…) के लिए एक व्यवस्थापक अनुमति सूची से प्रत्येक रूट के लिए आवश्यक दायरे का अनुमान लगाता है। [प्रबंधन प्रमाणीकरण](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_) देखें. अपर्याप्त दायरे वाले टोकन को स्पष्ट संदेश के साथ `403` मिलता है।

> वे रूट जो प्रक्रियाओं को जन्म देते हैं (`/api/services/*`, `/api/mcp/*`,…) रहते हैं** केवल लूपबैक** — एक दूरस्थ टोकन कभी भी उन तक नहीं पहुंच सकता, चाहे उसका दायरा कुछ भी हो।

---

## कमांड जो आपकी मशीन पर रहते हैं

ये कमांड डेटाबेस, फ़ाइलों या मशीन की प्रक्रियाओं पर काम करते हैं जिन पर वे चलते हैं:

| आज्ञा                                                                                                                                                               | दूरस्थ सर्वर के लिए, उपयोग करें                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` संगत नोड के लिए उस तक पहुंचता है) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                  |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                     |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                    |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                         |
| `status`                                                                                                                                                           | `health`                                                            |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | उस मशीन पर वही आदेश                                                  |

जब आप किसी दूरस्थ सर्वर को `--context` या `--base-url` नाम देते हैं, तो वे रुक जाते हैं, कुछ भी नहीं बदलते हैं और इसके बजाय उपयोग करने के लिए कमांड प्रिंट करते हैं। जब यह केवल सक्रिय संदर्भ या पर्यावरण से आता है, तो `keys add`, `keys list`, `keys remove` और `providers rotate` भी रुक जाते हैं; दूसरे आपकी मशीन पर कार्य करते हैं और ऐसा कहते हैं।

`keys add`, `keys list`, `keys remove`, `providers rotate` और `combo` कमांड आपके मशीन के डेटाबेस पर तभी मुड़ते हैं जब लक्ष्य आपकी मशीन का अपना सर्वर होता है और वह सर्वर बंद होता है। तीन `keys` कमांड तब भी ऐसा करते हैं जब उस सर्वर के पास वह रूट नहीं होता जिसकी उन्हें आवश्यकता होती है। आपकी मशीन का अपना सर्वर `PORT` (डिफ़ॉल्ट `20128`), `DASHBOARD_PORT` या `API_PORT` पर एक लूपबैक पता है। कोई भी अन्य लूपबैक पोर्ट रिमोट सर्वर के लिए एक सुरंग हो सकता है, इसलिए इसे एक के रूप में गिना जाता है। आपकी मशीन के किसी भी पोर्ट पर एक सुरंग को अलग नहीं बताया जा सकता है: इन आदेशों को चलाने से पहले इसे बंद कर दें।

यदि आप किसी संदर्भ को सहेजने के बाद `PORT` बदलते हैं, तो `default` संदर्भ पुराने पोर्ट को रखता है और रिमोट सर्वर के रूप में भी गिना जाता है। नए पोर्ट के साथ एक संदर्भ सहेजें और उस पर स्विच करें:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## रिमोट इंस्टॉल पर Antigravity को कनेक्ट करना

Antigravity, Google की firstparty/nativeapp सहमति स्क्रीन का उपयोग करता है। Google
प्राधिकरण कोड केवल तभी जारी करता है, जब **loopback redirect**
(`http://127.0.0.1:<port>/callback`) **साइन-इन को स्वीकृति देने वाले ब्राउज़र से
पहुंच योग्य हो**। रिमोट VPS इंस्टॉल पर वह loopback आपके कंप्यूटर पर नहीं, बल्कि
सर्वर पर होता है, इसलिए सहमति स्क्रीन **हमेशा के लिए अटक जाती है और कभी कोई
कोड जारी नहीं करती** — सामान्य "कॉलबैक URL पेस्ट करें" फ़ॉलबैक में पेस्ट करने के
लिए कुछ होता ही नहीं। (यह Google की ओर से लगाई गई बाधा है: यही रुकावट ऐसे किसी
भी प्रॉक्सी में होती है जो बंडल किए गए Antigravity डेस्कटॉप क्लाइंट का उपयोग करता
है, केवल OmniRoute में नहीं।)

डैशबोर्ड आपके अटकने से पहले इसका पता लगा लेता है: किसी गैर-localhost पते से
**Providers → Antigravity → Connect** खोलने पर सामान्य "कॉलबैक URL कॉपी करें"
सूचना के स्थान पर नीचे दिए गए दो उपाय दिखाई देते हैं, जिनमें आपका होस्ट और पोर्ट
पहले से भरे होते हैं। (LAN पता भी इसमें शामिल है — इस कॉलबैक के संदर्भ में
`192.168.x.x`, localhost नहीं है।)

Antigravity को रिमोट OmniRoute से कनेक्ट करने के दो समर्थित तरीके हैं।

### विकल्प A — स्थानीय लॉगिन सहायक (अनुशंसित)

OAuth को **अपने कंप्यूटर पर** चलाएं, जहां `127.0.0.1` पहुंच योग्य हो। सहायक
सीधे Google से संचार करता है, इसलिए सहमति प्रक्रिया वहां पूरी हो जाती है, जहां
डैशबोर्ड का संस्करण ऐसा नहीं कर सकता।

**यदि आप पहले से कनेक्ट हैं** (`omniroute connect <host>`), तो कुछ भी कॉपी करने
की आवश्यकता नहीं है — सहायक आपके लिए क्रेडेंशियल उस इंस्टॉल तक पहुंचा देता है:

```bash
# आपकी LOCAL मशीन पर (Node.js + ब्राउज़र आवश्यक है):
omniroute connect 192.168.0.15        # एक बार — admin-scoped context token बनाता है
npx omniroute login antigravity
#   ↳ Google सहमति खोलता है, स्थानीय loopback पोर्ट पर कॉलबैक कैप्चर करता है,
#     उसका आदान-प्रदान करता है और क्रेडेंशियल को सक्रिय context पर POST करता है:
#
#   Antigravity, http://192.168.0.15:20128 पर कनेक्ट हो गया (कनेक्शन abc123)।
#   कुछ भी पेस्ट करने की आवश्यकता नहीं है — आप इस टर्मिनल को बंद कर सकते हैं।
```

जब भी सक्रिय context किसी दूसरी मशीन की ओर इंगित करता है, push स्वचालित रूप से
होता है। `--push` / `--no-push` से इसे किसी भी दिशा में बाध्य करें, या
`--context <name>` से किसी विशिष्ट context को लक्षित करें।

**यदि आपकी मशीन VPS तक नहीं पहुंच सकती** (फ़ायरवॉल लगा हो, SSH न हो, या डेस्क
air-gapped हो), तब भी सहायक काम करता है — उसे केवल Google की ही _आवश्यकता_ होती
है। `--no-push` का उपयोग करें, या push को विफल होने दें: आपके द्वारा पहले ही पूरा
किए गए प्राधिकरण को हटाने के बजाय, यह फ़ॉलबैक के रूप में blob प्रिंट करता है।

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

फिर **रिमोट** डैशबोर्ड में: **Providers → Antigravity → Connect** पर जाएं और
`omniroute-cred-v1.…` blob को **Step 2** फ़ील्ड में पेस्ट करें (यह कॉलबैक URL या
क्रेडेंशियल blob, दोनों स्वीकार करता है)। OmniRoute इसे डिकोड करता है, सर्वर की
ओर से Cloud Code ऑनबोर्डिंग चलाता है और कनेक्शन को स्थायी रूप से सहेजता है।

> blob में refresh token होता है — इसे पासवर्ड की तरह सुरक्षित रखें। push पथ पर
> इसे आपके context के प्रमाणीकृत कनेक्शन के माध्यम से एक बार भेजा जाता है; पेस्ट
> पथ पर, आपके डैशबोर्ड कनेक्शन के माध्यम से। दोनों ही स्थितियों में इसे संग्रहित
> अवस्था में एन्क्रिप्ट किया जाता है और सफल push इसे कभी आपके टर्मिनल पर प्रिंट
> नहीं करता।

फ़्लैग: `--no-browser` (स्वचालित रूप से खोलने के बजाय URL प्रिंट करें),
`--port <n>` (loopback पोर्ट तय करें), `--timeout <ms>`, `--push` /
`--no-push` (स्वचालित डिलीवरी को ओवरराइड करें), `--context <name>` (किसी विशिष्ट
context को लक्षित करें)।

### विकल्प B — SSH local-forward टनल

यदि आपके पास VPS का SSH एक्सेस है, तो डैशबोर्ड पोर्ट को फ़ॉरवर्ड करें, ताकि
loopback कॉलबैक टनल के माध्यम से वापस सर्वर तक पहुंचे:

```bash
# आपकी LOCAL मशीन पर:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# फिर अपने LOCAL ब्राउज़र में http://localhost:20128 खोलें और Antigravity को
# सामान्य रूप से कनेक्ट करें — 127.0.0.1:20128/callback रीडायरेक्ट अब SSH के माध्यम से VPS तक पहुंचता है।
```

चूंकि आप डैशबोर्ड तक `localhost:20128` के रूप में पहुंचते हैं, इसलिए Google
सहमति पूरी हो जाती है और कॉलबैक उसी टनल के माध्यम से सर्वर तक पहुंच जाता है —
किसी blob की आवश्यकता नहीं होती। कनेक्शन के सक्रिय दिखाई देने तक टनल को खुला
रखें।

नीचे दिए गए fixed-loopback providers के विपरीत, यहां **एक forward पर्याप्त है**:
Antigravity कॉलबैक स्वयं डैशबोर्ड पोर्ट का उपयोग करता है, इसलिए टनल करने के लिए
किसी दूसरे provider-specific पोर्ट की आवश्यकता नहीं होती।

> पूरी तरह headless विकल्प (न सहायक, न टनल) के लिए अपने **स्वयं के** Google OAuth
> वेब क्रेडेंशियल + सार्वजनिक base URL कॉन्फ़िगर करें; provider के OAuth
> environment variables देखें। ऊपर दिए गए दोनों विकल्पों के लिए किसी अतिरिक्त
> Google सेटअप की आवश्यकता नहीं है।

---

## रिमोट इंस्टाल पर Codex / Grok कनेक्ट करना (फिक्स्ड-लूपबैक प्रदाता)

Codex, xAI (`xai-oauth`) और Grok CLI (`grok-cli`) रजिस्टर करें** तय** उनके अपस्ट्रीम OAuth ऐप के साथ लूपबैक `redirect_uri`। OmniRoute इसे बदल नहीं सकता — प्रदाता हमेशा ब्राउज़र को उसी हार्डकोडेड पते पर वापस भेजता है:

| प्रदाता      | प्रदाता द्वारा रीडायरेक्ट किया गया फिक्स्ड कॉलबैक |
| ----------- | ------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`      |
| `xai-oauth` | `http://127.0.0.1:56121/callback`          |
| `grok-cli`  | `http://127.0.0.1:56122/callback`          |

वहां`localhost` मतलब है** ब्राउज़र चलाने वाली मशीन** , जबकि OmniRoute का PKCE कॉलबैक सर्वर सुनता है** सर्वर का** लूपबैक. डैशबोर्ड को `http://192.168.0.15:20128` जैसे LAN पते पर खोलें और दोनों कभी नहीं मिलते: प्राधिकरण कोड आपके अपने लैपटॉप के `localhost:1455` पर वितरित किया जाता है, जहां कुछ भी नहीं सुन रहा है, और प्रदाता बिना किसी त्रुटि के साइन-इन को विफल कर देता है।

डैशबोर्ड पॉपअप खोलने से पहले इसका पता लगाता है और लॉगिन को चुपचाप विफल होने देने के बजाय टनल कमांड दिखाता है (#8046)।

### — आगे ठीक करें** दोनों** बंदरगाहों

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

दो फ़ॉरवर्ड की आवश्यकता है, और केवल एक फ़ॉरवर्ड करना अभी भी विफल रहता है:

- **`20128`** (डैशबोर्ड पोर्ट) मूल को सच्चा-लोकलहोस्ट बनाता है, जो कि OmniRoute PKCE कॉलबैक सर्वर को प्रारंभ करने में सक्षम बनाता है, — पर LAN मूल कभी भी उस शाखा तक नहीं पहुंचता है।
- **`1455`** (प्रदाता का निश्चित कॉलबैक पोर्ट) वह जगह है जहां ब्राउज़र को वापस भेजा जाता है; इसे सर्वर के लूपबैक के माध्यम से सुरंग बनाना होगा।

xAI या Grok CLI कनेक्ट करते समय `1455` को `56121`/`56122` और अपने वास्तविक डैशबोर्ड पोर्ट के लिए `20128` स्वैप करें। जब तक कनेक्शन सक्रिय न दिखे तब तक सुरंग को खुला रखें।

> **कोई SSH पहुँच नहीं?** Codex और Grok CLI भी चिपकाए गए टोकन — को स्वीकार करते हैं** API कुंजी चिपकाएँ** /** आयात auth.json** कनेक्ट डायलॉग पर टैब करें। उस पथ में कोई लूपबैक कॉलबैक नहीं है, इसलिए यह किसी भी मूल से काम करता है। Codex अतिरिक्त रूप से बेयर एक्सेस टोकन या `~/.codex/auth.json` सत्र ब्लॉब स्वीकार करता है। एक अपारदर्शी Codex पर्सनल एक्सेस टोकन (`at-...`) अंदर जाता है** एक्सेस टोकन** टैब. टोकन सहेजने से पहले खाते की जाँच की जाती है। टोकन का एक सीमित जीवनकाल होता है और इसे घुमाया जाना चाहिए, तब भी जब जारीकर्ता कोई समाप्ति तिथि प्रदान नहीं करता है। स्थानीय कनेक्शन हटाने से अपस्ट्रीम टोकन रद्द नहीं होता है। इसे <https://chatgpt.com/admin/access-tokens> पर निरस्त करें। यह किसी विश्वसनीय निजी परिनियोजन के लिए आधिकारिक क्रेडेंशियल के साथ संगतता है, समर्थन नहीं। समर्पित एक्सेस-टोकन पृष्ठ वर्तमान में व्यवसाय और एंटरप्राइज़ कार्यस्थानों का वर्णन करता है; सामान्य Codex प्रमाणीकरण दस्तावेज़ अभी भी एंटरप्राइज़ का वर्णन करते हैं।

---

## टोकन प्रबंधित करना

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ गुप्त कुंजी केवल एक बार दिखाई जाती है — अभी कॉपी करें
omniroute tokens list                 # मास्क्ड: id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # तुरंत रद्द करें
omniroute tokens scopes               # तीनों स्कोप समझाएँ
```

`tokens` कमांड को **admin** क्रेडेंशियल चाहिए। आप डैशबोर्ड में **Settings → Access Tokens** के अंतर्गत भी टोकन प्रबंधित कर सकते हैं (बनाएँ, रद्द करें, एक-बार-कॉपी)।

किसी टोकन को उसके निर्माता के पास मौजूद विशेषाधिकार से अधिक के साथ कभी नहीं बनाया जा सकता। `admin` टोकन केवल ऑपरेटर बना सकता है — डैशबोर्ड सेशन, सर्वर पर स्थानीय CLI, या पासवर्ड के साथ `omniroute connect`। मशीन क्रेडेंशियल्स (`admin` एक्सेस टोकन, या `manage`/`admin` स्कोप वाली API कुंजी) केवल `write` और `read` टोकन बना सकते हैं; उनसे `--scope admin` माँगने पर `403` मिलता है। लॉगिन अक्षम करने से टोकन बनाना नहीं खुलता: किसी भी स्कोप का एक्सेस टोकन वह क्रेडेंशियल है जिसे हमेशा-प्रमाणित रूट स्वीकार करते हैं, इसलिए गुमनाम कॉल को किसी भी स्कोप पर `401` मिलता है।

---

## दूरस्थ कैटलॉग से कोडिंग CLI कॉन्फ़िगर करना

`omniroute configure` पढ़ता है** सक्रिय सर्वर** लाइव मॉडल कैटलॉग और एक कॉन्फ़िगरेशन लिखता है** आपका** मशीन।

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

पिकर स्थानीय `model-preferences.json` फ़ाइल में केवल मॉडल IDs (कभी URLs या क्रेडेंशियल नहीं) रखता है, संदर्भ और CLI लक्ष्य के दायरे में। पसंदीदा हाल के चयनों से पहले दिखाए जाते हैं; उस context/target सूची से किसी चयनित मॉडल को हटाने के लिए `--unfavorite` उपयोग करें।

लिखित प्रोफ़ाइल env var (`OMNIROUTE_API_KEY`) — द्वारा अनुमान कुंजी को संदर्भित करती है, रहस्य कभी भी डिस्क पर नहीं लिखा जाता है। एक बार के आधार Codex सेटअप ( `[model_providers.omniroute]` ब्लॉक) के लिए, [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md) देखें।

### रिमोट के विरुद्ध CLI लॉन्च करना (कोई कॉन्फ़िगरेशन नहीं लिखा गया)

`omniroute run <target>` सक्रिय संदर्भ का भी सम्मान करता है: दूरस्थ आधार URL और संदर्भ क्रेडेंशियल केवल उत्पन्न प्रक्रिया में इंजेक्ट किए जाते हैं।

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

लक्ष्य: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (एकल स्रोत: `bin/cli/cli-manifest.mjs`)। Qwen और Gemini एक अस्थायी पृथक घर के साथ चलते हैं जिसे बाहर निकलने पर हटा दिया जाता है, इसलिए लॉन्च कभी भी — नहीं छूता है या — में आपके व्यक्तिगत टूल कॉन्फ़िगरेशन को लीक नहीं करता है।

### प्रति-सीएलआई सेटअप आदेश

प्रत्येक समर्थित CLI में एक रिमोट-अवेयर सेटअप कमांड होता है (सभी सक्रिय संदर्भ, या `--remote <url> --api-key <key>` सम्मान करते हैं)। एक उपकरण को API कुंजी की आवश्यकता होती है, क्योंकि एक्सेस टोकन मॉडल के लिए नहीं है। उपकरण की सेटिंग्स में एक कुंजी को सहेजने वाले कमांड इनमें से पहला लेते हैं जो मौजूद है: `--api-key`, संदर्भ में सहेजी गई API कुंजी, `OMNIROUTE_API_KEY`।

| CLI         | आज्ञा                       | यह क्या लिखता है                                                                                                                                                        |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` प्रोफाइल (प्रति मॉडल)                                                                                                                     |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (प्रति मॉडल)                                                                                                                 |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — प्रत्येक कैटलॉग मॉडल के साथ `omniroute` openai-संगत प्रदाता ( `opencode -m omniroute/<model>` चलाएँ)                                     |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI मोड) + पेस्ट करने के लिए VS कोड एक्सटेंशन सेटिंग्स प्रिंट करता है (OpenAI-संगत, बेस URL** बिना** `/v1`)                              |
| किलो कोड    | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS कोड `kilocode.*` सेटिंग्स — OpenAI-संगत, बेस URL** साथ** `/v1`                                                                  |
| जारी रखना   | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** साथ** `/v1`, `${{ secrets.OMNIROUTE_API_KEY }}` के माध्यम से कुंजी              |
| Cursor      | `omniroute setup-cursor`   | इन-ऐप चरणों को प्रिंट करता है (सेटिंग्स → मॉडल → ओवरराइड OpenAI बेस URL** साथ** `/v1` + कुंजी + मॉडल)। Cursor कॉन्फ़िगरेशन केवल अपारदर्शी SQLite — चैट पैनल है                          |
| रू कोड       | `omniroute setup-roo`      | एक Roo आयात JSON (`~/.omniroute/roo-settings.json`) लिखता है + सेट `roo-cline.autoImportSettingsPath` + प्रिंट UI चरण (OpenAI-संगत, बेस URL** साथ** `/v1`)                  |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` प्रदाता, `base_url`** साथ** `/v1`, `$OMNIROUTE_API_KEY` के माध्यम से कुंजी                                                   |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** साथ** `/v1`, `$OMNIROUTE_API_KEY` से Zed द्वारा पढ़ी गई कुंजी (कभी नहीं लिखी गई) |
| बत्तख        | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** बिना** `/v1` + `GOOSE_MODEL`) + env रेसिपी                                                    |
| सहायक       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** बिना** `/v1` + `model: openai/<id>`) + env रेसिपी (`aider --message --yes`)                                                   |
| Qwen कोड    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` प्रविष्टि + `OMNIROUTE_API_KEY` `~/.qwen/.env` में                                                                     |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode के पास एक अमीर भी है** लगाना** एकीकरण: `omniroute setup opencode` (अब `--remote` के माध्यम से रिमोट-अवेयर) `@omniroute/opencode-plugin` स्थापित करता है। `setup-opencode` हल्का ओपनएआई-संगत विकल्प है। API कुंजी को `{env:OMNIROUTE_API_KEY}` — के माध्यम से संदर्भित किया जाता है जिसे डिस्क पर कभी नहीं लिखा जाता है।
>
> OpenCode v2 पर, इसके बजाय `@omniroute/opencode-plugin-v2` का उपयोग करें: समान कैटलॉग, अलग लोडर अनुबंध। एकीकरण कनेक्ट होने पर यह OpenCode के स्वयं के क्रेडेंशियल स्टोर से कुंजी पढ़ता है, इसलिए रिमोट गेटवे को `opencode.json` में किसी कुंजी की आवश्यकता नहीं होती है।

---

## संदर्भ प्रबंधित करना (सर्वर के बीच स्विच करना)

ए** प्रसंग** एक सहेजा गया सर्वर है (baseUrl + क्रेडेंशियल + स्कोप)। `omniroute connect` एक बनाता है और इसे सक्रिय बनाता है; तब से कमांड इसे लक्षित करते हैं। `omniroute contexts` के साथ उनके बीच प्रबंधन और स्विच करें:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**सर्वर स्विच करें** — कमांड सक्रिय संदर्भ का पालन करते हैं, सिवाय उन [लोगों को छोड़कर जो आपकी मशीन पर रहते हैं](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**एक कमांड का सर्वर चुनें** बिना स्विच किये. `--context` एक सहेजे गए सर्वर को नाम देता है, `--base-url` कोई भी पता लेता है, और `--api-key` भेजने की कुंजी है। वे कमांड से पहले और बाद में काम करते हैं:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- क्रम है: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, सक्रिय संदर्भ। `launch`, `launch-codex`, `fcc-claude` और `setup-*` कमांड `OMNIROUTE_BASE_URL` नहीं पढ़ते हैं। एक कमांड में जिसमें `--port`, `--base-url` और `--context` भी है, उस पर जीत हासिल करें।
- किसी संदर्भ का क्रेडेंशियल केवल उस संदर्भ के सर्वर तक जाता है।
- एक खाली मान और एक संदर्भ जो सहेजा नहीं गया है त्रुटियां हैं, और कोई अनुरोध नहीं भेजा गया है।
- एक कमांड जो किसी अन्य सर्वर पर परिवर्तन भेजता है, या आपसे इसकी पुष्टि करने के लिए कहता है, पहले stderr: `Server: https://staging.example.com:20128` पर पता प्रिंट करता है। `--quiet` इसे छुपाता है।
- कुछ कमांड इनमें से किसी एक नाम का उपयोग किसी और चीज़ के लिए करते हैं। `nodes add` के बाद, `--base-url` नोड का पता है; `cost` के बाद, `--api-key` केवल उस नाम या आईडी वाली कुंजी दिखाता है। कमांड से पहले, दोनों अभी भी सर्वर और कुंजी चुनते हैं।

**मैन्युअल रूप से एक संदर्भ जोड़ें** ( `connect` के बजाय), निरीक्षण करें, या नाम बदलें:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**एक प्रसंग हटाएँ** — पुष्टि के लिए संकेत देता है; इसे छोड़ने के लिए `--yes` पास करें (स्क्रिप्ट/गैर-इंटरैक्टिव शेल के लिए आवश्यक, जो अन्यथा सुरक्षित रूप से अस्वीकार हो जाते हैं):

```bash
omniroute contexts remove stg --yes
```

> `default` (लोकलहोस्ट) को हटाया नहीं जा सकता। सक्रिय संदर्भ को हटाने से `default` वापस आ जाता है। युक्ति: किसी संदर्भ को हटाने से केवल संदर्भ हटता है** स्थानीय** सहेजे गए क्रेडेंशियल — वास्तव में पहुंच को समाप्त करने के लिए `omniroute tokens revoke <id>` के साथ सर्वर पर टोकन को रद्द कर देते हैं।

**निर्यात/आयात** संदर्भ (उदाहरण के लिए उन्हें मशीनों के बीच ले जाना)। निर्यात डिफ़ॉल्ट रूप से क्रेडेंशियल्स को छोड़ देता है, जिसमें फ़ाइल फ़ॉलबैक द्वारा संग्रहीत क्रेडेंशियल्स भी शामिल हैं। पोर्टेबल क्रेडेंशियल-असर बैकअप की आवश्यकता होने पर स्पष्ट रूप से `--include-secrets` उपयोग करें:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` निर्यात करने से पहले किचेन संदर्भों को हल करता है और यदि कोई संदर्भित क्रेडेंशियल पढ़ा नहीं जा सकता है तो विफल हो जाता है। `--no-secrets` हमेशा प्राथमिकता दी जाती है। निर्यात फ़ाइलें परमाणु रूप से मोड `0600` के साथ लिखी जाती हैं। किसी स्पष्ट गुप्त-असर वाले निर्यात को गुप्त सामग्री के रूप में मानें। प्रयोग करने योग्य OS कीचेन के बिना हेडलेस सिस्टम पर, CLI मोड `0600` के साथ `config.json` पर वापस आ जाता है और एक बार की चेतावनी प्रिंट करता है; इस मोड में एक डिफ़ॉल्ट निर्यात पुनः संपादित रहता है।

---

## त्वरित एंड-टू-एंड जाँच

किसी रिमोट सेटअप को शुरुआत से सत्यापित करने के लिए कॉपी-पेस्ट योग्य जीवनचक्र — कनेक्ट करें, सीमित
स्कोप वाला टोकन बनाएँ, कमांड रूट करें, वापस स्विच करें और सेटअप हटाएँ।
`192.168.0.15` को अपने सर्वर के होस्ट/IP (Tailscale, LAN या किसी सार्वजनिक
`https://…` URL) से बदलें।

```bash
# 1. कनेक्ट करें (पासवर्ड → admin टोकन, ऐसे कॉन्टेक्स्ट के रूप में सहेजा जाता है जो सक्रिय हो जाता है)
omniroute connect 192.168.0.15                 # या: --key oma_live_xxxx  (पासवर्ड नहीं)
omniroute contexts current                     # रिमोट सर्वर + स्कोप दिखाता है

# 2. इसका उपयोग करें — अब प्रबंधन कमांड रिमोट सर्वर पर चलती हैं
omniroute tokens create --name laptop --scope read   # अधिक सीमित स्कोप वाला टोकन बनाएँ
omniroute tokens list                                 # रिमोट सर्वर से मास्क की गई सूची

# 3. आगे-पीछे स्विच करें
omniroute contexts use default                 # → स्थानीय
omniroute contexts use 192-168-0-15            # → फिर से रिमोट (`contexts list` से प्राप्त नाम)

# 4. सेटअप हटाएँ। ध्यान दें: `contexts remove` केवल स्थानीय क्रेडेंशियल हटाता है —
#    यह सर्वर पर टोकन निरस्त नहीं करता। यदि आप वास्तव में पहुँच समाप्त करना
#    चाहते हैं, तो पहले सर्वर की ओर से टोकन निरस्त करें।
omniroute tokens revoke <id|prefix>            # सर्वर पर पहुँच समाप्त करता है
omniroute contexts remove 192-168-0-15 --yes   # स्थानीय कॉन्टेक्स्ट हटाएँ (सक्रिय होने पर भी → default पर वापस जाता है), कोई संकेत नहीं
```

> `--yes`, `contexts remove` को गैर-इंटरैक्टिव बनाता है (स्क्रिप्ट/CI में आवश्यक; इसके बिना
> गैर-इंटरैक्टिव शेल अटकने के बजाय सुरक्षित रूप से अस्वीकार कर देता है)। **सक्रिय**
> कॉन्टेक्स्ट हटाने पर स्वचालित रूप से `default` पर वापस स्विच हो जाता है।

---

## सुरक्षा संबंधी टिप्पणियाँ

- टोकन का प्लेनटेक्स्ट केवल एक बार दिखाया जाता है; केवल SHA-256 हैश को स्थायी रूप से संग्रहीत किया जाता है (API कुंजियों की तरह)।
- `omniroute connect`, लॉगिन ब्रूट-फोर्स लॉकआउट और ऑडिट लॉगिंग का पुनः उपयोग करता है।
- ट्रांसपोर्ट के लिए HTTPS या Tailnet को प्राथमिकता दें; केवल होस्ट देने पर LAN/Tailscale की सुविधा के लिए डिफ़ॉल्ट रूप से `http://` का उपयोग होता है — TLS के लिए पूरा `https://…` URL दें।
- पसंदीदा स्थानीय कॉन्टेक्स्ट फ़ाइल `~/.omniroute/config.json` (`chmod 600`) है, जिसमें केवल एक `credentialRef` होता है; टोकन स्वयं OS कीचेन (`keytar`) में संग्रहीत होता है और लॉग में कभी प्रिंट नहीं किया जाता। कार्यशील नेटिव कीचेन के बिना हेडलेस इंस्टॉलेशन स्पष्ट फ़ॉलबैक के रूप में उसी `0600` फ़ाइल का उपयोग करते हैं और एक बार चेतावनी जारी करते हैं। कीचेन बैकएंड इंस्टॉल करने के बाद `omniroute contexts migrate --yes` का उपयोग करें।

---

## API एंडपॉइंट (संदर्भ)

| विधि   | मार्ग                  | प्रमाणीकरण              | दायरा                       |
| ------ | --------------------- | ---------------------- | --------------------------- |
| POST   | `/api/cli/connect`    | पासवर्ड; चालू होने पर 2FA | — (सार्वजनिक, पासवर्ड-संरक्षित) |
| GET    | `/api/cli/whoami`     | एक्सेस टोकन              | read                        |
| GET    | `/api/cli/tokens`     | एक्सेस टोकन              | admin                       |
| POST   | `/api/cli/tokens`     | एक्सेस टोकन              | admin                       |
| DELETE | `/api/cli/tokens/:id` | एक्सेस टोकन              | admin                       |

पूर्ण स्कीमा के लिए [openapi.yaml](../openapi.yaml) देखें।
