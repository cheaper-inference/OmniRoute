# ACP registry and registered CLI launchers (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute ले **CLI खोज**, **नेटिभ Agent Client Protocol**, र
**लिगेसी stdio एडेप्टरहरू** अलग गर्छ। इन्स्टल गरिएको बाइनरी फेला पर्दैमा त्यसको
प्रमाणीकरण, मोडेल अनुकूलता, वा प्रम्प्ट सम्हाल्ने तत्परता प्रमाणित हुँदैन।

ड्यासबोर्डले इन्भेन्टरी र कस्टम-एजेन्ट दर्ताका लागि `GET /api/acp/agents` र
`POST /api/acp/agents` प्रयोग गर्छ। यी स्थानीय-मात्र व्यवस्थापन रुटहरू हुन्,
प्रोसेस सुरु गर्ने वा प्रम्प्ट पेस गर्ने सार्वजनिक API होइनन्। आन्तरिक
`AcpManager` स्वतः HTTP प्रदायकको फल्ब्याक बन्दैन।

## दर्ता गरिएका सम्झौताहरू

`config/cli-tools-manifest.json` बिल्ट-इन लन्च बाइनरीहरू, तर्कहरू, र ब्याकएन्ड मोडहरूको लागि सत्यको स्रोत हो। रजिस्ट्रीले त्यस प्रकटीकरणबाट यसको परिभाषाहरू प्राप्त गर्दछ। पत्ता लगाउने ६० सेकेन्डको लागि क्यास गरिएको छ।

- `acp`: Gemini अनुबंधले `gemini --acp` सुरु गर्छ। छुट्टै Antigravity CLI प्रविष्टि (`agy`) ले `agy --version` जाँच गर्छ र `agy acp` सुरु गर्छ। दुबैले आधिकारिक TypeScript SDK मार्फत नयाँ-रेखा-डिलिमिटेड ACP JSON-RPC प्रयोग गर्छन्।
- `stdio-adapter`: अन्य दर्ता गरिएका सम्झौताहरूले लिगेसी न्यूलाइन-इनपुट, stdout-आउटपुट एडाप्टर राख्छन्। दुई-सेकेन्ड आउटपुट निष्क्रिय अवधि यसको प्रतिक्रिया समाप्त हुन्छ। यो एडाप्टर गर्छ** होइन** ती CLIs को लागि नेटिभ ACP समर्थन प्रमाणित गर्नुहोस्।

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) र [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) को लागि आधिकारिक सुरुवात दस्तावेज हेर्नुहोस्। ग्राहकले प्रारम्भिकता, सत्र सिर्जना, शीघ्र अनुरोधहरू, सूचनाहरू, र रद्द गर्न [आधिकारिक ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) प्रयोग गर्दछ।

कस्टम-एजेन्ट परिभाषाहरू प्रशासक-नियन्त्रित लन्च अनुबंधहरू रहन्छन्। बाइनरी र तर्कहरू दर्ता गर्दा सर्भर प्रयोगकर्ताको स्थानीय कार्यान्वयन विशेषाधिकारहरू प्रक्रिया गर्ने अनुदानहरू; दर्ता एउटा स्यान्डबक्स होइन। संस्करण प्रोबले दर्ता गरिएको कार्यान्वयनयोग्य र मान्यता प्राप्त संस्करण झण्डा मात्र स्वीकार गर्दछ।

## आन्तरिक प्रक्षेपण API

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

`spawn(agentId, options)` दर्ता गरिएको परिभाषाबाट कार्यान्वयनयोग्य र तर्कहरू समाधान गर्छ र `cwd` र `env` यसको सुरुवात विकल्पहरूको रूपमा स्वीकार गर्दछ। विश्वसनीय एप्लिकेसन कोडले `httpMcpServers` सँग छुट्टै तेस्रो तर्क र नेटिभ सत्रको लागि उपकरण अद्यावधिक कलब्याक पास गर्न सक्छ। पूर्वनिर्धारित अनुदान खाली छ। एजेन्टले `session/new` मा कुनै पनि सर्भर वर्णनकर्ताहरू प्राप्त गर्नु अघि HTTP MCP समर्थनको विज्ञापन गर्नुपर्छ। प्रबन्धकले सुरुवातमा अनुदान क्याप्चर गर्दछ र सत्र सिर्जनाको लागि समान मानहरू प्रयोग गर्दछ। Antigravity को प्रक्षेपणले यस्तो अनुदानको लागि `--process-per-session` प्रयोग गर्दछ।

बच्चाले CLI लन्चरहरूको रूपमा समान अपरेटिङ सिस्टम, टर्मिनल, लोकेल, र प्रमाणपत्र अनुमति लिन्छ। Server/provider रहस्यहरू अभिभावक वातावरणबाट प्रतिलिपि गरिएको छैन। छनोट गरिएको CLI द्वारा आवश्यक प्रमाणहरू स्पष्ट रूपमा पास गरिनु पर्छ वा त्यो CLI को आफ्नै स्थानीय प्रमाणीकरण मार्फत आपूर्ति गरिनु पर्छ। बच्चासँग अझै पनि स्थानीय प्रयोगकर्ताको फाइल प्रणाली अनुमतिहरू छन् र यसको आफ्नै कन्फिगरेसन पढ्न सक्छ।

## मूल जीवनचक्र र सीमाहरू

1. दर्ता बाइनरी स्पोन गर्नुहोस्, ACP प्रारम्भ गर्नुहोस्, र चयन गरिएको कार्य डाइरेक्टरीमा रूट गरिएको सत्र सिर्जना गर्नुहोस्। प्रारम्भिकरणको दस-सेकेन्ड सीमा छ।
2. एक प्रम्प्ट पेश गर्नुहोस् र त्यो सत्रको लागि मात्र पाठ सूचनाहरू सङ्कलन गर्नुहोस्। `sendPromptResult` क्याप्चर गरिएको पाठ र नेटिभ प्रम्प्ट RPC प्रतिक्रियामा रिपोर्ट गरिएको कारण फर्काउँछ। `sendPrompt` कुनै पनि ब्याकइन्डको लागि पाठ फर्काउँछ।
3. कुनै पनि अधूरो प्रारम्भिकरण सहित, एक द्रुत समय सीमा प्रयोग गर्नुहोस्; पूर्वनिर्धारित 120 सेकेन्ड हो। समान प्रक्रियामा समवर्ती प्रम्प्टहरू अस्वीकार गरिएका छन्।
4. नेटिभ टाइमआउटमा, `session/cancel` प्रयास गर्नुहोस् र प्रक्रिया समाप्त गर्नुहोस्। एक बाउन्ड गरिएको 100 ms विन्डोले समाप्ति अघि सूचना फ्लश गर्न दिन्छ।
5. यातायात अवस्था बन्द गर्नुहोस् र सत्र हटाउनुहोस् जब प्रारम्भिकता असफल हुन्छ, जडान बन्द हुन्छ, प्रक्रिया बाहिर निस्कन्छ, वा कलरले यसलाई मार्छ।

उपकरण अनुमति अनुरोधहरू अस्वीकार गरियो। कुनै फाइल प्रणाली वा टर्मिनल क्लाइन्ट क्षमताहरू विज्ञापन गरिएको छैन। यी प्रतिबन्धहरूले बाल बाइनरीलाई स्यान्डबक्स गर्दैन वा CLI को आफ्नै प्राधिकरण सेटिङहरू प्रतिस्थापन गर्दैन।

दुबै नेटिभ टेक्स्ट र लिगेसी stdout/stderr सबैभन्दा धेरै 1 MiB क्यारेक्टरहरू राख्छ, नयाँ आउटपुटलाई काट्ने सूचना सहित राख्छ। एक व्यक्तिगत नेटिभ तार फ्रेम SDK पार्सिङ अघि 2 MiB बाइटहरूमा सीमित छ। प्रति प्रम्प्ट बफर रिसेट।

`kill(sessionId)` SIGTERM पठाउँछ, त्यसपछि SIGKILL पाँच सेकेन्ड पछि यदि प्रक्रिया बाहिर निस्किएको छैन। लिगेसी प्रम्प्ट टाइमआउटले श्रोताहरू र टाइमरहरू रिलिज गर्छ तर अर्को प्रम्प्टको लागि सत्र उपलब्ध छोड्छ; समाप्त भएपछि कलरहरू `kill()` वा `killAll()` का लागि जिम्मेवार रहन्छन्।

## घटनाक्रम र निरीक्षण

प्रबन्धकले `stdout`, `stderr`, र `exit`, प्रत्येक `sessionId` सँग उत्सर्जन गर्दछ। `sessionError` सेनिटाइज्ड यातायात त्रुटि रिपोर्ट गर्दछ। कम्प्याटिबिलिटी `error` घटना तब उत्सर्जित हुन्छ जब यसको सदस्य हुन्छ, त्यसैले हराइरहेको बाइनरीले ह्यान्डल नगरिएको EventEmitter त्रुटि हुन सक्दैन।

वैकल्पिक उपकरण अद्यावधिक कलब्याकले सुरु सत्रको हालको पालोको लागि `tool_call` र `tool_call_update` सूचनाहरू अवलोकन गर्दछ। प्रत्येक अपडेटले उपकरण कल ID बोक्छ र परिणाम वा त्रुटि डेटा समावेश हुन सक्छ। कार्यकर्ताले उपकरण कल प्रदर्शन गर्दछ र यसको परिणाम सीधा प्राप्त गर्दछ। सबै अवलोकन गरिएका पेलोडहरूलाई अविश्वसनीय डेटाको रूपमा व्यवहार गर्नुहोस्।

- `getSession(sessionId)` व्यवस्थित सत्र वा `undefined` फर्काउँछ।
- `getActiveSessions()` रोकिएको वा रोकिने सत्रहरू समावेश गर्दैन।
- `sendInput(sessionId, input)` प्रत्यक्ष लिगेसी एडाप्टरको लागि मात्र उपलब्ध छ; नेटिभ ACP यसको JSON-RPC स्ट्रिमको सुरक्षा गर्न कच्चा इनपुट अस्वीकार गर्दछ।
- `killAll()` त्यो उदाहरण द्वारा व्यवस्थित प्रत्येक सत्र समाप्त गर्दछ।

## प्रमाणीकरणका सीमाहरू

निश्चित नतिजा दिने फिक्स्चरहरूले नेटिभ ह्यान्डशेक, टेक्स्ट आउटपुट, अस्वीकार
गरिएका अनुमतिहरू, रद्दीकरण, समवर्ती प्रम्प्टहरू, असफल प्रारम्भीकरण, प्रोसेस
बहिर्गमन, आउटपुट सीमाहरू, र गोप्य मानहरूको पृथकीकरण समेट्छन्। विद्यमान लिगेसी
बफर/लिस्नर रिग्रेसनहरू पनि समेटिएका छन्। यी परीक्षणहरूले प्रत्यक्ष Gemini लगइन
वा सफल प्रदायक इन्फरेन्स प्रमाणित गर्दैनन्; तिनका लागि लक्षित वातावरणमा छुट्टै
प्राधिकृत स्मोक टेस्ट आवश्यक हुन्छ।

## सम्बन्धित दस्तावेज

- [एजेन्ट प्रोटोकलहरू](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI लन्च सम्झौताहरू](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI उपकरणहरू](../reference/CLI-TOOLS.md)
- [A2A सर्भर](./A2A-SERVER.md)
- [क्लाउड एजेन्टहरू](./CLOUD_AGENT.md)
