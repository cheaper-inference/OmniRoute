# ACP registry and registered CLI launchers (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute **CLI खोज**, **मूल Agent Client Protocol**, और
**लीगेसी stdio अडैप्टरों** को अलग रखता है। किसी इंस्टॉल किए गए बाइनरी का मिलना उसके
प्रमाणीकरण, मॉडल संगतता, या किसी प्रॉम्प्ट को संभालने की तत्परता को सिद्ध नहीं करता।

डैशबोर्ड इन्वेंटरी और कस्टम-एजेंट पंजीकरण के लिए `GET /api/acp/agents` और
`POST /api/acp/agents` का उपयोग करता है। ये केवल-स्थानीय प्रबंधन रूट हैं, प्रक्रियाएँ
आरंभ करने या प्रॉम्प्ट सबमिट करने के लिए कोई सार्वजनिक API नहीं। आंतरिक
`AcpManager` स्वचालित रूप से HTTP प्रदाता फ़ॉलबैक नहीं बनता।

## पंजीकृत अनुबंध

`config/cli-tools-manifest.json` अंतर्निहित लॉन्च बायनेरिज़, तर्क और बैकएंड मोड के लिए सत्य का स्रोत है। रजिस्ट्री अपनी परिभाषाएँ उस मैनिफ़ेस्ट से प्राप्त करती है। डिटेक्शन को 60 सेकंड के लिए कैश किया जाता है।

- `acp`: Gemini अनुबंध ने `gemini --acp` लॉन्च किया। अलग Antigravity CLI प्रविष्टि (`agy`) `agy --version` जांच करती है और `agy acp` लॉन्च करती है। दोनों आधिकारिक TypeScript SDK के माध्यम से न्यूलाइन-डीलीमिटेड ACP JSON-RPC का उपयोग करते हैं।
- `stdio-adapter`: अन्य पंजीकृत अनुबंध विरासत न्यूलाइन-इनपुट, स्टडआउट-आउटपुट एडाप्टर को बरकरार रखते हैं। दो सेकंड की आउटपुट निष्क्रिय अवधि इसकी प्रतिक्रिया समाप्त कर देती है। यह एडाप्टर करता है** नहीं** उन CLIs के लिए मूल ACP समर्थन प्रमाणित करें।

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) और [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) के लिए आधिकारिक लॉन्च दस्तावेज़ देखें। क्लाइंट आरंभीकरण, सत्र निर्माण, शीघ्र अनुरोध, सूचनाएं और रद्दीकरण के लिए [आधिकारिक ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) उपयोग करता है।

कस्टम-एजेंट परिभाषाएँ प्रशासक-नियंत्रित लॉन्च अनुबंध बनी रहती हैं। बाइनरी और तर्क अनुदान पंजीकृत करना जो सर्वर उपयोगकर्ता के स्थानीय निष्पादन विशेषाधिकारों को संसाधित करता है; पंजीकरण कोई सैंडबॉक्स नहीं है. संस्करण जांच केवल पंजीकृत निष्पादन योग्य और मान्यता प्राप्त संस्करण ध्वज को स्वीकार करती है।

## आंतरिक लॉन्च API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` पंजीकृत परिभाषा से निष्पादन योग्य और तर्कों को हल करता है और `cwd` और `env` इसके लॉन्च विकल्प के रूप में स्वीकार करता है। विश्वसनीय एप्लिकेशन कोड `httpMcpServers` के साथ एक अलग तीसरा तर्क और मूल सत्र के लिए टूल अपडेट कॉलबैक पास कर सकता है। डिफ़ॉल्ट अनुदान रिक्त है. एजेंट को `session/new` में कोई भी सर्वर डिस्क्रिप्टर प्राप्त करने से पहले HTTP MCP समर्थन का विज्ञापन करना होगा। प्रबंधक लॉन्च के समय अनुदान प्राप्त करता है और सत्र निर्माण के लिए समान मानों का उपयोग करता है। Antigravity का लॉन्च ऐसे अनुदान के लिए `--process-per-session` उपयोग करता है।

बच्चे को CLI लॉन्चर्स के समान ही ऑपरेटिंग सिस्टम, टर्मिनल, लोकेल और प्रमाणपत्र अनुमति सूची विरासत में मिलती है। Server/provider रहस्यों को मूल वातावरण से कॉपी नहीं किया गया है। चुने गए CLI के लिए आवश्यक क्रेडेंशियल को स्पष्ट रूप से पारित किया जाना चाहिए या उस CLI के स्वयं के स्थानीय प्रमाणीकरण के माध्यम से प्रदान किया जाना चाहिए। बच्चे के पास अभी भी स्थानीय उपयोगकर्ता की फ़ाइल सिस्टम अनुमतियाँ हैं और वह अपनी स्वयं की कॉन्फ़िगरेशन पढ़ सकता है।

## मूल जीवनचक्र और सीमाएँ

1. पंजीकृत बाइनरी को स्पॉन करें, ACP प्रारंभ करें, और चयनित कार्यशील निर्देशिका में रूट किया गया एक सत्र बनाएं। आरंभीकरण की सीमा दस सेकंड है।
2. एक संकेत सबमिट करें और केवल उस सत्र के लिए पाठ सूचनाएं एकत्र करें। `sendPromptResult` कैप्चर किया गया टेक्स्ट और मूल प्रॉम्प्ट RPC प्रतिक्रिया में रिपोर्ट किया गया कारण लौटाता है। `sendPrompt` किसी भी बैकएंड के लिए टेक्स्ट लौटाता है।
3. किसी भी अपूर्ण आरंभीकरण सहित, एक शीघ्र समय सीमा का उपयोग करें; डिफ़ॉल्ट 120 सेकंड है. समान प्रक्रिया में समवर्ती संकेत अस्वीकार कर दिए जाते हैं।
4. मूल टाइमआउट पर, `session/cancel` प्रयास करें और प्रक्रिया को समाप्त करें। एक बाउंडेड 100 एमएस विंडो समाप्ति से पहले अधिसूचना को फ्लश करने देती है।
5. ट्रांसपोर्ट स्थिति बंद करें और आरंभीकरण विफल होने पर सत्र हटा दें, कनेक्शन बंद हो जाए, प्रक्रिया समाप्त हो जाए, या कॉल करने वाला इसे समाप्त कर दे।

टूल अनुमति अनुरोध अस्वीकार कर दिए गए हैं. किसी फ़ाइल सिस्टम या टर्मिनल क्लाइंट क्षमताओं का विज्ञापन नहीं किया जाता है। ये प्रतिबंध चाइल्ड बाइनरी को स्वयं सैंडबॉक्स नहीं करते हैं या CLI की स्वयं की प्राधिकरण सेटिंग्स को प्रतिस्थापित नहीं करते हैं।

मूल पाठ और लीगेसी stdout/stderr दोनों अधिकतम 1 MiB वर्णों को बरकरार रखते हैं, नवीनतम आउटपुट को काट-छाँट नोटिस के साथ रखते हैं। एक व्यक्तिगत देशी तार फ्रेम SDK पार्सिंग से पहले 2 MiB बाइट्स तक सीमित है। बफ़र्स प्रति प्रॉम्प्ट रीसेट होते हैं।

यदि प्रक्रिया समाप्त नहीं हुई है तो`kill(sessionId)` पांच सेकंड के बाद SIGTERM और फिर SIGKILL भेजता है। लीगेसी प्रॉम्प्ट टाइमआउट श्रोताओं और टाइमर को रिलीज़ करता है लेकिन सत्र को दूसरे प्रॉम्प्ट के लिए उपलब्ध छोड़ देता है; समाप्त होने पर कॉल करने वाले `kill()` या `killAll()` के लिए जिम्मेदार रहते हैं।

## घटनाक्रम और निरीक्षण

प्रबंधक `stdout`, `stderr`, और `exit` उत्सर्जित करता है, प्रत्येक `sessionId` के साथ। `sessionError` एक स्वच्छता परिवहन त्रुटि की रिपोर्ट करता है। अनुकूलता `error` घटना केवल तभी उत्सर्जित होती है जब उसके पास कोई ग्राहक होता है, इसलिए एक लापता बाइनरी एक अनचाहे EventEmitter त्रुटि का कारण नहीं बन सकती है।

वैकल्पिक टूल अपडेट कॉलबैक प्रारंभिक सत्र के वर्तमान मोड़ के लिए `tool_call` और `tool_call_update` सूचनाओं का अवलोकन करता है। प्रत्येक अपडेट में टूल कॉल ID होता है और इसमें परिणाम या त्रुटि डेटा शामिल हो सकता है। कार्यकर्ता टूल कॉल करता है और सीधे उसका परिणाम प्राप्त करता है। सभी देखे गए पेलोड को अविश्वसनीय डेटा मानें।

- `getSession(sessionId)` एक प्रबंधित सत्र या `undefined` लौटाता है।
- `getActiveSessions()` रुके हुए या रोके गए सत्रों को शामिल नहीं करता है।
- `sendInput(sessionId, input)` केवल लाइव लीगेसी एडाप्टर के लिए उपलब्ध है; मूल ACP अपने JSON-RPC स्ट्रीम की सुरक्षा के लिए कच्चे इनपुट को अस्वीकार कर देता है।
- `killAll()` उस उदाहरण द्वारा प्रबंधित प्रत्येक सत्र को समाप्त कर देता है।

## सत्यापन सीमाएँ

नियतात्मक फ़िक्स्चर मूल हैंडशेक, टेक्स्ट आउटपुट, अस्वीकृत अनुमतियों,
रद्दीकरण, समवर्ती प्रॉम्प्ट, विफल इनिशियलाइज़ेशन, प्रक्रिया निकास, आउटपुट सीमाओं
और सीक्रेट अलगाव को कवर करते हैं। मौजूदा लीगेसी बफ़र/लिसनर रिग्रेशन भी कवर
रहते हैं। ये परीक्षण सक्रिय Gemini लॉगिन या सफल प्रदाता इन्फ़रेंस प्रदर्शित नहीं
करते; इनके लिए लक्ष्य एनवायरनमेंट में अलग से अधिकृत स्मोक टेस्ट आवश्यक है।

## संबंधित दस्तावेज़

- [एजेंट प्रोटोकॉल](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI लॉन्च अनुबंध](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI टूल](../reference/CLI-TOOLS.md)
- [A2A सर्वर](./A2A-SERVER.md)
- [क्लाउड एजेंट](./CLOUD_AGENT.md)
