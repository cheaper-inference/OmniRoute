# Tunnels Guide (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **सत्य का स्रोत:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute अपने स्थानीय सर्वर (`http://localhost:20128`) को तीन टनल बैकएंड के माध्यम से सार्वजनिक इंटरनेट पर प्रदर्शित कर सकता है। यह इसके लिए उपयोगी है:

- क्लाउड प्रदाताओं (Antigravity, Gemini, Cursor) सेOAuth कॉलबैक जिन्हें सार्वजनिक रूप से पहुंच योग्य रीडायरेक्ट URL आवश्यकता होती है।
- VM तैनात किए बिना अपने स्थानीय उदाहरण को टीम के साथियों के साथ साझा करना।
- मोबाइल, रिमोट या क्रॉस-नेटवर्क परीक्षण।

सभी तीन बैकएंड को डैशबोर्ड या REST API से अंतर्निहित बाइनरी या SDK इन-प्रोसेस — OmniRoute starts/stops किया जाता है। किसी रिवर्स-प्रॉक्सी या सिस्टमडी सेटअप की आवश्यकता नहीं है।

## बैकएंड का संक्षिप्त अवलोकन

| बैकएंड                        | स्थायित्व                                      | लागत                       | सेटअप                                       |
| --------------------------- | -------------------------------------------- | -------------------------- | ------------------------------------------ |
| **Cloudflare Quick Tunnel** | अस्थायी (प्रत्येक रीस्टार्ट पर URL बदलता है)        | निःशुल्क                     | शून्य — `cloudflared` स्वतः इंस्टॉल होता है      |
| **ngrok**                   | सशुल्क प्लान या निश्चित डोमेन कॉन्फ़िगर होने तक स्थिर | निःशुल्क टियर + सशुल्क         | ngrok अकाउंट + authtoken आवश्यक              |
| **Tailscale Funnel**        | आपके tailnet के भीतर प्रत्येक नोड के लिए स्थिर      | व्यक्तिगत उपयोग के लिए निःशुल्क | Tailscale इंस्टॉल + लॉगिन + Funnel ACL आवश्यक |

इनके कार्यान्वयन `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, और `src/lib/tailscaleTunnel.ts` में मौजूद हैं। तीनों
`phase`, `running`, `publicUrl`, `apiUrl`, `targetUrl`, और `lastError` फ़ील्ड वाला
समान संरचना का `status` ऑब्जेक्ट लौटाते हैं, ताकि डैशबोर्ड उन्हें एक समान रूप से
रेंडर कर सके।

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared` को चाइल्ड प्रोसेस के रूप में चलाता है।
यह दो मोड का समर्थन करता है, जिनका चयन इस आधार पर होता है कि named-tunnel कॉन्फ़िग
दिया गया है या नहीं:

- **क्विक टनल (डिफ़ॉल्ट)।** `cloudflared tunnel --url
http://localhost:<apiPort>` चलाता है और stdout से आवंटित `*.trycloudflare.com` URL
  को पार्स करता है। URL अस्थायी होते हैं और प्रत्येक रीस्टार्ट पर बदल जाते हैं।
- **नेम्ड टनल (वैकल्पिक)।** जब `CLOUDFLARED_CONFIG` स्थानीय रूप से प्रबंधित
  cloudflared `config.yml` की ओर संकेत करता है, तब OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run` चलाता है, जिससे आपको एक **स्थिर, नामित होस्टनेम** मिलता है। कॉन्फ़िग
  टनल UUID, `credentials-file`, और `ingress` रूटिंग प्रदान करता है, इसलिए कोई
  `--url` पास नहीं किया जाता और किसी Zero Trust डैशबोर्ड टोकन की आवश्यकता नहीं होती। `run`,
  कॉन्फ़िग के निरपेक्ष `credentials-file` पथ से क्रेडेंशियल पढ़ता है — `cert.pem`
  की आवश्यकता नहीं होती (इसका उपयोग केवल टनल लाइफ़साइकल प्रबंधन के लिए किया जाता है)।

मुख्य व्यवहार:

- **स्वतः इंस्टॉल।** पहली बार उपयोग करने पर, OmniRoute आधिकारिक GitHub रिलीज़ से नवीनतम
  `cloudflared` बाइनरी डाउनलोड करता है (प्रबंधित इंस्टॉलेशन
  `DATA_DIR/cloudflared/` के अंतर्गत रहता है)। निष्पादन से पहले डाउनलोड की गई एसेट के SHA256 को
  रिलीज़ मैनिफ़ेस्ट से सत्यापित किया जाता है।
- **प्रोसेस पर्यवेक्षण।** cloudflared PID और निर्धारित URL को
  `quick-tunnel-state.json` में स्थायी रूप से सहेजा जाता है, ताकि डैशबोर्ड रीलोड के बाद स्थिति पुनः प्राप्त कर सके।

### नेम्ड टनल सेटअप (स्थिर होस्टनेम)

1. cloudflared CLI से स्थानीय रूप से प्रबंधित टनल बनाएँ (एक बार):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. एक `~/.cloudflared/config.yml` लिखें, जो आपके होस्टनेम को OmniRoute के स्थानीय
   API पोर्ट (डिफ़ॉल्ट 20128) पर रूट करे:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute को कॉन्फ़िग की ओर इंगित करें और टनल को (पुनः) शुरू करें:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # वैकल्पिक — OmniRoute द्वारा रिपोर्ट किए जाने वाले होस्टनेम को ओवरराइड करता है; अन्यथा इसे
   # कॉन्फ़िग के पहले ingress नियम से पढ़ा जाता है:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   टनल को क्विक टनल की तरह ही सक्षम करें (नीचे REST / डैशबोर्ड / CLI)।
   नेम्ड टनल स्क्रैप करने के लिए कोई सार्वजनिक URL उत्सर्जित नहीं करता, इसलिए तत्परता का पता
   cloudflared के पंजीकृत एज कनेक्शन से लगाया जाता है, और `publicUrl`/`apiUrl` को
   `CLOUDFLARED_HOSTNAME` (या कॉन्फ़िग के पहले ingress होस्टनेम) से रिपोर्ट किया जाता है।

### REST के माध्यम से सक्षम / अक्षम करें

एंडपॉइंट अलग-अलग `start`/`stop` पथों के बजाय
`{action: "enable" | "disable"}` बॉडी का उपयोग करता है। प्रबंधन प्रमाणीकरण
(एडमिन सेशन या एडमिन API कुंजी) आवश्यक है।

```bash
# सक्षम करें
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# स्थिति
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# अक्षम करें
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

या डैशबोर्ड के माध्यम से: **Settings → Tunnels → Cloudflare**।

### वैकल्पिक env vars

| वेरिएबल                                               | उद्देश्य                                                                                                                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | बाइनरी पाथ को ओवरराइड करता है। यदि यह सेट और मान्य है, तो OmniRoute इसे डाउनलोड करने के बजाय उपयोग करता है।                                                      |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | ट्रांसपोर्ट प्रोटोकॉल (डिफ़ॉल्ट `http2`; `quic`, `auto` भी)।                                                                                                   |
| `CLOUDFLARED_CONFIG`                                 | स्थानीय रूप से प्रबंधित cloudflared `config.yml` का पाथ। सेट होने पर, OmniRoute त्वरित टनल के बजाय एक **नामित/स्थायी** टनल (`tunnel --config <path> run`) चलाता है। |
| `CLOUDFLARED_HOSTNAME`                               | नामित टनल द्वारा रिपोर्ट किए गए सार्वजनिक होस्टनेम को ओवरराइड करता है (उदा. `ai.example.com`)। सेट न होने पर, इसे कॉन्फ़िगरेशन के पहले `ingress` होस्टनेम से पढ़ा जाता है।  |

## 2. ngrok

`src/lib/ngrokTunnel.ts` का उपयोग करता है**`@ngrok/ngrok` SDK** (प्रक्रिया में, कोई CLI उपप्रक्रिया नहीं)। मूल मॉड्यूल को पहली शुरुआत में आसानी से आयात किया जाता है ताकि प्रीबिल्ट बायनेरिज़ के बिना प्लेटफ़ॉर्म बूट पर ऐप को न तोड़ें।

### आवश्यक शर्तें

1. <https://ngrok.com> पर साइन अप करें।
2. ngrok डैशबोर्ड से अपना ऑथटोकन कॉपी करें।
3. इसे या तो इसके माध्यम से प्रदान करें:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, या
   - डैशबोर्ड:** सेटिंग्स → सुरंगें → ngrok** , या
   - REST बॉडी (वन-शॉट): `{"action":"enable","authToken":"<token>"}`, केवल इस मशीन या इसके स्थानीय नेटवर्क (लूपबैक या निजी LAN, रिवर्स प्रॉक्सी के माध्यम से कभी नहीं) से स्वीकार किया जाता है। एक रिमोट डैशबोर्ड सर्वर के `NGROK_AUTHTOKEN` के साथ सुरंग को सक्षम बनाता है।

यदि इनमें से कोई भी कॉन्फ़िगर नहीं किया गया है, तो स्थिति `phase: "needs_auth"` लौटाती है।

### REST के माध्यम से सक्षम/अक्षम करें

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

प्रतिक्रिया में निर्दिष्ट `publicUrl` (जैसे `https://abcd-1234.ngrok-free.app`) शामिल है। कस्टम डोमेन, क्षेत्र और नीति नियमों को ngrok डैशबोर्ड में कॉन्फ़िगर किया जाना चाहिए — OmniRoute स्वयं केवल स्थानीय लक्ष्य URL को SDK पर अग्रेषित करता है।

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` स्थानीय API पोर्ट को उजागर करने के लिए सिस्टम `tailscale` CLI को व्यवस्थित करता है** फ़नल** (सेवा के लिए Tailscale का सार्वजनिक-इंटरनेट निकास)। यह पूर्ण जीवनचक्र का समर्थन करता है: इंस्टॉल करें, लॉगिन करें, डेमॉन प्रारंभ करें, सक्षम करें, अक्षम करें।

कार्यान्वयन `tailscale funnel --bg <port>` (पृष्ठभूमि मोड) को आमंत्रित करता है। सार्वजनिक URL आकार `https://<machine>.<tailnet>.ts.net/` है।

### आवश्यक शर्तें

1. Tailscale स्थापित करें (या OmniRoute यह करने दें — नीचे `install` समापन बिंदु देखें)।
2. साइन इन करें (`tailscale login` या OmniRoute के `login` समापन बिंदु के माध्यम से)।
3. Tailscale एडमिन कंसोल में अपने टेलनेट के लिए फ़नल सक्षम करें:
   <https://login.tailscale.com/admin/settings/features>.

Linux और macOS पर डेमॉन (`tailscaled`) को नियंत्रित करने के लिए `sudo` आवश्यकता होती है। POST एंडपॉइंट एक वैकल्पिक `sudoPassword` फ़ील्ड स्वीकार करते हैं जिसे कॉल की अवधि के लिए OmniRoute के MITM पासवर्ड कैश (`getCachedPassword` / `setCachedPassword`) पर अग्रेषित किया जाता है। Windows `C:\Program Files\Tailscale\tailscale.exe` पर डिफ़ॉल्ट सेवा इंस्टॉल का उपयोग करता है।

### क्या सक्षम करें और क्या रोकें परिवर्तन

OmniRoute पोर्ट 443 पर Tailscale: `/` में एक प्रविष्टि का प्रबंधन करता है, जो अपने स्वयं के API पोर्ट की ओर इशारा करता है।

**सक्षम** उस प्रविष्टि को खोलता है. जब पोर्ट 443 पहले से ही किसी अन्य Tailscale प्रविष्टि द्वारा उपयोग में है, या जब वर्तमान प्रविष्टियाँ पढ़ी नहीं जा सकती हैं, तो यह `409` कारण के साथ उत्तर देता है और कुछ भी नहीं बदलता है।

**रुकना** उस प्रविष्टि को बंद कर देता है, फिर उसकी पुष्टि करने के लिए प्रविष्टियों को दोबारा पढ़ता है। यदि इसकी पुष्टि नहीं की जा सकती है, तो यह `500` उत्तर देता है, सुरंग सक्षम के रूप में चिह्नित रहती है, और आप `tailscale funnel status` के साथ स्थिति की जांच कर सकते हैं। उत्तर में दो और क्षेत्र हैं:

| मैदान     | कीमत             | अर्थ                                                                         |
| -------- | ---------------- | --------------------------------------------------------------------------- |
| `funnel` | `closed`         | फ़नल बंद है                                                                    |
| `funnel` | `closed_port`    | फ़नल बंद है, और फ़नल अब पूरे पोर्ट 443 के लिए बंद है                                  |
| `funnel` | `open_elsewhere` | OmniRoute की प्रविष्टि बंद है, लेकिन दूसरा पोर्ट 443 खुला रखता है                    |
| `daemon` | `stopped`        | OmniRoute `tailscaled` शुरू किया था, और यह समाप्त हो गया                       |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` प्रारंभ नहीं किया, इसलिए यह चलता रहता है                 |
| `daemon` | `needs_password` | OmniRoute `tailscaled` शुरू किया, लेकिन इसे रोकने के लिए `sudoPassword` आवश्यकता है |
| `daemon` | `unverified`     | यह निश्चित नहीं है कि OmniRoute ने `tailscaled` शुरू किया, या कि यह समाप्त हो गया  |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` शुरू किया, लेकिन इसके माध्यम से कुछ और ही परोसा जाता है      |

Windows पर, Tailscale पूरी मशीन की एक सेवा है और OmniRoute इसे कभी बंद नहीं करता है।

### REST समापनबिंदु

Tailscale सतह अन्य बैकएंड की तुलना में अधिक समृद्ध है क्योंकि इंस्टॉलेशन, लॉगिन, डेमॉन और टनल अलग-अलग चिंताएं हैं।

| endpoint                              | तरीका  | उद्देश्य                                                          |
| ------------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | एकत्रित सुरंग स्थिति (`phase`, `tunnelUrl`, `apiUrl`, आदि)         |
| `/api/tunnels/tailscale/check`        | `GET`  | निचले स्तर की जाँच: स्थापित? में लॉग इन? डेमन चल रहा है?               |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (SSE-स्ट्रीम किए गए प्रगति इवेंट) — Linux/macOS स्थापित करें |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS पर `tailscaled` प्रारंभ करें                           |
| `/api/tunnels/tailscale/login`        | `POST` | लॉगिन प्रवाह प्रारंभ करें; ब्राउज़र में खोलने के लिए `authUrl` लौटाता है   |
| `/api/tunnels/tailscale/enable`       | `POST` | API पोर्ट के लिए फ़नल प्रारंभ करें                                    |
| `/api/tunnels/tailscale/disable`      | `POST` | फ़नल बंद करो                                                     |

सभी Tailscale समापन बिंदुओं को प्रबंधन प्रमाणीकरण की आवश्यकता होती है ( `routeUtils.ts :: requireTailscaleAuth` देखें)।

उदाहरण सक्षम करें:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

यदि व्यवस्थापक कंसोल में फ़नल सक्षम नहीं है, तो प्रतिक्रिया में ब्राउज़र में खोलने के लिए `funnelNotEnabled: true` प्लस एक `enableUrl` शामिल है।

### वैकल्पिक पर्यावरण संस्करण

| चर              | उद्देश्य                               |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | `tailscale` बाइनरी पथ को ओवरराइड करें |

## समापन बिंदु सारांश

| endpoint                              | तरीका  | शरीर                                | प्रमाणीकरण |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | प्रबंध      |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | प्रबंध      |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | प्रबंध      |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | प्रबंध      |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | प्रबंध      |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | प्रबंध      |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | प्रबंध      |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | प्रबंध      |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | प्रबंध      |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | प्रबंध      |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | प्रबंध      |

कोई केंद्रीय `/api/settings/tunnels` समापन बिंदु नहीं है — प्रत्येक बैकएंड स्वतंत्र है।

ngrok `POST` केवल लूपबैक या निजी LAN से शरीर में `authToken` स्वीकार करता है; एक दूरस्थ कॉलर को `403` मिलता है और सर्वर के `NGROK_AUTHTOKEN` के साथ सुरंग को सक्षम करता है।

## OAuth कॉलबैक संबंधी विचार

जब आप OmniRoute को किसी टनल के माध्यम से उपलब्ध कराते हैं, तो डैशबोर्ड और OAuth प्रवाहों को
कॉलबैक URL को `localhost` के बजाय **सार्वजनिक** होस्टनेम के आधार पर बनाना चाहिए। अन्यथा
OAuth प्रदाता उपयोगकर्ता को ऐसे URL पर वापस रीडायरेक्ट करता है जिस तक उसके सर्वर नहीं पहुँच सकते,
और हैंडशेक विफल हो जाता है।

डैशबोर्ड में किए गए संपादनों और सेटिंग्स को सहेजने के लिए टनल होस्टनेम को
`NEXT_PUBLIC_BASE_URL` में स्थायी रूप से सेट करने की आवश्यकता नहीं होती। प्रमाणित डैशबोर्ड समान-मूल के असुरक्षित
अनुरोधों को सत्र-बद्ध CSRF टोकन के साथ भेजता है, इसलिए लॉग इन करने के बाद सामान्य UI प्रबंधन के लिए
अस्थायी Cloudflare Quick Tunnel होस्ट का उपयोग किया जा सकता है।

इसे सेट करें:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

और OAuth आरंभ करने से पहले OmniRoute को पुनः चालू करें। अस्थायी Cloudflare Quick
Tunnels के लिए प्रत्येक पुनः आरंभ के बाद URL बदल जाता है, इसलिए उत्पादन में OAuth के उपयोग हेतु आरक्षित
डोमेन वाले ngrok या Tailscale Funnel को प्राथमिकता दें।

## स्वास्थ्य और निगरानी

डैशबोर्ड टनल की स्थिति को **Settings → Tunnels** के अंतर्गत प्रदर्शित करता है:

- सक्रिय बैकएंड और वर्तमान `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`)।
- वर्तमान सार्वजनिक URL और उससे प्राप्त API URL (`<publicUrl>/v1`)।
- वह स्थानीय लक्ष्य URL जिस पर टनल ट्रैफ़िक अग्रेषित कर रही है।
- अंतिम त्रुटि संदेश, यदि कोई हो।

प्रोग्रामेटिक निगरानी के लिए प्रत्येक बैकएंड के `GET` एंडपॉइंट को पोल करें। एक से अधिक
बैकएंड को एक साथ चलाने की अनुमति है; OmniRoute प्रत्येक को
स्वतंत्र रूप से ट्रैक करेगा।

## समस्या निवारण

### "क्लाउडफ्लेयर बाइनरी नहीं मिली"

OmniRoute पहले उपयोग पर स्वतः-इंस्टॉल करने का प्रयास करता है। यदि इंस्टॉल अवरुद्ध है (प्रतिबंधित नेटवर्क, कोई GitHub पहुंच नहीं), तो मैन्युअल रूप से `cloudflared` डाउनलोड करें
<https://github.com/cloudflare/cloudflared/releases> और सेट
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: प्रमाणीकरण आवश्यक"

`phase: "needs_auth"` का मतलब है कि कोई ऑथटोकन नहीं मिला। `NGROK_AUTHTOKEN` `.env` में सेट करें, इसे डैशबोर्ड के माध्यम से कॉन्फ़िगर करें, या, इस मशीन या इसके स्थानीय नेटवर्क से, सक्षम POST बॉडी में `authToken` पास करें।

### "टेलस्केल: फ़नल सक्षम नहीं है"

जब सक्षम प्रतिक्रिया में `funnelNotEnabled: true` शामिल होता है, तो फ़नल आपके टेलनेट के लिए अक्षम हो जाता है। लौटाए गए `enableUrl` (या एडमिन कंसोल फीचर पेज) को खोलें और फ़नल को चालू करें।

### "पोर्ट 443 पहले से ही एक अन्य Tailscale प्रविष्टि द्वारा उपयोग में है"

पोर्ट 443 का उपयोग क्या करता है यह देखने के लिए `tailscale serve status` चलाएँ। उस प्रविष्टि को किसी अन्य पोर्ट पर ले जाएँ या उसे बंद कर दें, फिर फ़नल को फिर से सक्षम करें।

### सुरंग URL परिवर्तन OAuth तोड़ता है

आरक्षित डोमेन या Tailscale Funnel (दोनों स्थिर प्रति-नोड) के साथ ngrok उपयोग करें। Cloudflare क्विक टनल डिजाइन की दृष्टि से अल्पकालिक हैं और लंबे समय तक चलने वाले OAuth कॉलबैक के लिए अनुशंसित नहीं हैं।

### Tailscale के लिए Linux/macOS पर अनुमति अस्वीकृत

`tailscaled` रूट की आवश्यकता है। प्रासंगिक POST समापन बिंदु पर `sudoPassword` प्रदान करें, या स्वयं डेमॉन चलाएँ (`sudo systemctl start tailscaled`)।

## यह भी देखें

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — निकास ट्रैफ़िक के लिए आउटबाउंड प्रॉक्सी (1proxy, SOCKS5, HTTP)।
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` सहित env vars की पूरी सूची।
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — स्थिर सार्वजनिक होस्टिंग के लिए टनलिंग के विकल्प।
- स्रोत: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`।
