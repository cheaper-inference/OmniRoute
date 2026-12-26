# Skills Framework (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **सत्य का स्रोत:** `src/lib/skills/` और `src/app/api/skills/`

OmniRoute एक एक्स्टेंसिबल स्किल फ्रेमवर्क को उजागर करता है जो भाषा मॉडल (और ऑपरेटरों) को फ़ाइल सिस्टम रीड्स और HTTP अनुरोधों से सैंडबॉक्स कोड निष्पादन और क्यूरेटेड मार्केटप्लेस कौशल के लिए पुन: प्रयोज्य क्षमताओं — की रचना करने देता है।

कौशल कार्य की एक संस्करणबद्ध, स्कीमा-परिभाषित इकाई है। OmniRoute आउटबाउंड अनुरोधों में टूल परिभाषाओं के रूप में कौशल को इंजेक्ट कर सकता है, मॉडल से वापस आने वाले टूल कॉल को रोक सकता है, मिलान करने वाले हैंडलर को चला सकता है, और, सर्वर-स्वामित्व वाले टूल लूप चालू होने पर गैर-स्ट्रीमिंग अनुरोधों पर, परिणाम को मॉडल में वापस फ़ीड कर सकता है ताकि बातचीत जारी रह सके ( [स्ट्रीमिंग और सर्वर-स्वामित्व वाले टूल लूप](#streaming-and-the-server-owned-tool-loop) देखें)। मॉडल कभी भी कार्यान्वयन — केवल टूल इंटरफ़ेस नहीं देखता है।

---

## एजेंट कौशल बनाम ओमनी कौशल

OmniRoute में दो विशिष्ट लेकिन पूरक कौशल प्रणालियाँ हैं:

| आयाम                   | **ओमनी कौशल** (यह दस्तावेज़)                                                | **एजेंट कौशल**                                                                              |
| :--------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| उद्देश्य               | LLM टूल इंजेक्शन + सैंडबॉक्स्ड निष्पादन                                     | बाहरी एजेंटों की खोज और उपभोग के लिए SKILL.md कैटलॉग                                        |
| सत्य का स्रोत          | `src/lib/skills/` + बाज़ार                                                  | `src/lib/agentSkills/` + `skills/` निर्देशिका                                               |
| रनटाइम मोड             | आउटबाउंड अनुरोधों में इंजेक्ट किया गया, टूल-कॉल इवेंट पर निष्पादित किया गया | स्टेटिक मार्कडाउन कैटलॉग + REST/MCP/A2A डिस्कवरी एंडपॉइंट                                   |
| इसका उपयोग कौन करता है | OmniRoute स्वयं (कॉम्बो रूटिंग, इनबाउंड LLM कॉल)                            | बाहरी एजेंट, MCP ग्राहक, A2A ऑर्केस्ट्रेटर                                                  |
| गिनती करना             | परिवर्तनीय (बाज़ार-चालित)                                                   | 45 कैटलॉग प्रविष्टियाँ (23 API + 21 CLI + 1 कॉन्फ़िगरेशन)                                   |
| प्रारूप                | टूल स्कीमा + हैंडलर के साथ `SkillDefinition`                                | `SKILL.md` फ्रंटमैटर + मार्कडाउन बॉडी                                                       |
| खोज                    | `/api/skills/*` REST + `omniroute_skills_*` MCP उपकरण                       | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP उपकरण + A2A `list-capabilities` |

**ओमनी कौशल** निष्पादन इंजन — हैं, वे परिभाषित करते हैं कि OmniRoute क्या कर सकता है जब LLM किसी उपकरण को लागू करता है।

**एजेंट कौशल** दस्तावेज़ीकरण कैटलॉग — हैं, वे बाहरी एजेंटों को समझाते हैं कि OmniRoute के REST API और CLI का उपयोग कैसे करें, संरचित SKILL.md फ़ाइलों के साथ जिन्हें सीधे एजेंट संकेतों में फीड किया जा सकता है।

एजेंट कौशल कैटलॉग, जनरेटर, MCP उपकरण और A2A कौशल के लिए, [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) देखें।

---

## अवधारणाओं

### कौशल स्रोत

कौशल के तीन स्रोत एक ही रजिस्ट्री में सह-अस्तित्व में हैं:

1. **अंतर्निहित कौशल** (`src/lib/skills/builtins.ts`) — OmniRoute के साथ भेजा गया। सामान्य मामलों को कवर करें:
   - `file_read`, `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/` के अंतर्गत प्रति-एपीआई-कुंजी सैंडबॉक्स कार्यक्षेत्र
   - `http_request` — आउटबाउंड HTTP `safeOutboundFetch` के माध्यम से `guard: "public-only"` के साथ
   - कैशिंग के साथ `web_search` — प्लग करने योग्य खोज प्रदाता (`executeWebSearch`)
   - `eval_code` — डॉकर-सैंडबॉक्स्ड `node` या `python` निष्पादन
   - `execute_command` — डॉकर-सैंडबॉक्स्ड शेल कमांड
2. **SkillsMP** ( OmniRoute मार्केटप्लेस) — `https://skillsmp.com/api/v1/skills/search` से प्राप्त किया गया। सेटिंग्स में `skillsmpApiKey` आवश्यकता है।
3. **SkillsSH** (`skills.sh` समुदाय कैटलॉग) — `https://skills.sh/api/search` से प्राप्त किया गया। किसी प्रमाणीकरण की आवश्यकता नहीं; SKILL.md सामग्री GitHub कच्चे से खींची गई।

एक एकल "सक्रिय प्रदाता" नियंत्रित करता है कि डैशबोर्ड किस कैटलॉग से इंस्टॉल होता है (`src/lib/skills/providerSettings.ts`)। इसे नीचे स्विच करें** सेटिंग्स → मेमोरी और कौशल** . डिफ़ॉल्ट: `skillsmp`।

### कौशल की पहचान

कौशल को इन-मेमोरी रजिस्ट्री (`src/lib/skills/registry.ts`) में `name@version` द्वारा कुंजीबद्ध किया जाता है। संस्करण सेम्वर (`^\d+\.\d+\.\d+$`) होना चाहिए। `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==` और सटीक-मिलान बाधाओं को समझता है।

### कौशल मोड

प्रत्येक कौशल में एक रनटाइम मोड होता है जो इसे इंजेक्ट किए जाने पर नियंत्रित करता है:

| तरीका  | व्यवहार                                                                                                           |
| ------ | ----------------------------------------------------------------------------------------------------------------- |
| `on`   | हमेशा एक उपकरण परिभाषा के रूप में इंजेक्ट किया जाता है                                                            |
| `off`  | कभी इंजेक्ट नहीं किया गया, कभी निष्पादन योग्य नहीं                                                                |
| `auto` | आने वाले अनुरोध के विरुद्ध स्कोर किया गया; केवल तभी इंजेक्ट किया जाता है जब स्कोर ≥ `AUTO_MIN_SCORE` (डिफ़ॉल्ट 3) |

बाज़ार-स्थापित कौशल के लिए `auto` डिफ़ॉल्ट है। `enabled=true` और `mode="off"` एक साथ मतलब है "पंजीकृत लेकिन निष्क्रिय" — लीगेसी कॉलम के माध्यम से `enabled` टॉगल करना भी `mode` बढ़ाता है ताकि पुराने कोडपथ सुसंगत रहें (`src/app/api/skills/[id]/route.ts`)।

कौशल केवल उन अनुरोधों में इंजेक्ट किए जाते हैं जो OmniRoute गैर-स्ट्रीमिंग चलाता है, इसलिए `"stream": true` के साथ एक अनुरोध को आम तौर पर कुछ भी नहीं मिलता है, चाहे कोई भी मोड हो। [स्ट्रीमिंग और सर्वर-स्वामित्व वाला टूल लूप](#streaming-and-the-server-owned-tool-loop) देखें।

### स्थिति (निष्पादन)

कौशल निष्पादन को `skill_executions` तालिका में निम्नलिखित स्थितियों (`src/lib/skills/types.ts`) के साथ ट्रैक किया जाता है:

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### रजिस्ट्री कैश

`SkillRegistry` 60-सेकंड TTL कैश (`registry.ts:14`) वाला एक सिंगलटन है। `loadFromDatabase()` निष्क्रिय है और `pendingLoad` के माध्यम से समवर्ती कॉल को कम करता है। कोई भी लेखन (`register`/`unregister`/`unregisterById`) कैश को अमान्य कर देता है। `getSkillVersions(name)` और `resolveVersion(name, constraint)` के माध्यम से संस्करण देखें।

### प्रदाता-जागरूक इंजेक्शन

`src/lib/skills/injection.ts` में`injectSkills()` वह प्रवेश बिंदु है जो पंजीकृत कौशल को प्रदाता-विशिष्ट टूल परिभाषाओं में बदल देता है:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

टूल का नाम `name@version` के रूप में एन्कोड किया गया है ताकि जब मॉडल इसे वापस कॉल करे तो हैंडलर सही संस्करण चुन सके।

### AUTO स्कोरिंग

जब `mode="auto"`, प्रत्येक उम्मीदवार के कौशल को अनुरोध संदर्भ के विरुद्ध स्कोर किया जाता है ( `injection.ts` में`scoreAutoSkill()` ):

| संकेत                                               | अंक            |
| --------------------------------------------------- | -------------- |
| संदर्भ में कौशल का नाम शब्दशः प्रकट होता है         | +6             |
| प्रत्येक नाम टोकन एक संदर्भ टोकन से मेल खाता है     | +2             |
| प्रत्येक टैग सबस्ट्रिंग संदर्भ से मेल खाता है       | +3             |
| प्रत्येक विवरण टोकन संदर्भ से मेल खाता है           | +1             |
| पृष्ठभूमि कारण नाम टोकन से मेल खाता है              | + 2 प्रति टोकन |
| पृष्ठभूमि कारण एक टैग से मेल खाता है                | + 2 प्रति टोकन |
| टैग में प्रदाता संकेत अनुरोध प्रदाता से मेल खाता है | +2 / −2        |

शीर्ष `AUTO_MAX_SKILLS = 5` कौशल को `score >= AUTO_MIN_SCORE = 3` के साथ इंजेक्ट किया जाता है। संबंधों को `installCount` (desc), फिर वर्णानुक्रमिक नाम (`injection.ts:225-235`) से तोड़ा जाता है।

### टूल कॉल इंटरसेप्शन

अपस्ट्रीम द्वारा टूल-कॉलिंग प्रतिक्रिया लौटाने के बाद चैट हैंडलर द्वारा `src/lib/skills/interception.ts` में`handleToolCallExecution()` लागू किया जाता है:

1. `extractToolCalls()` प्रदाता-विशिष्ट आकार पढ़ता है (OpenAI `tool_calls` / प्रतिक्रियाएं `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)।
2. अंतर्निहित टूल उपनाम (जैसे `omniroute_web_search` → `web_search`) को पहले हल किया जाता है। अंतर्निर्मित हैंडलर इनलाइन चलते हैं।
3. और कुछ भी `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` के माध्यम से रूट होता है।
4. परिणामों को प्रतिक्रिया में वापस जोड़ दिया जाता है: चैट पूर्णताओं पर एक `tool_results` सरणी, प्रतिक्रियाओं API पर `function_call_output` आइटम, और Anthropic संदेशों पर सादा सहायक पाठ ब्लॉक, क्योंकि Anthropic केवल उपयोगकर्ता संदेशों में `tool_result` ब्लॉक स्वीकार करता है। अपवाद `omniroute_web_search` है, जो एक `server_tool_use` + `web_search_tool_result` जोड़ी बन जाता है।

निष्पादन संदर्भ में`customSkillExecutionEnabled` केवल अंतर्निहित अवरोधन की अनुमति देने के लिए `false` पर सेट किया जा सकता है (अनुरोध पथों द्वारा उपयोग किया जाता है जो स्पष्ट रूप से उपयोगकर्ता-परिभाषित हैंडलर को अक्षम करते हैं)।

### स्ट्रीमिंग और सर्वर-स्वामित्व वाला टूल लूप

कौशल और अंतर्निहित मेमोरी टूल केवल उन अनुरोधों में इंजेक्ट किए जाते हैं जो OmniRoute गैर-स्ट्रीमिंग (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) चलाता है। OmniRoute केवल गैर-स्ट्रीमिंग पथ पर टूल कॉल को इंटरसेप्ट करता है, और एक स्ट्रीमिंग क्लाइंट अपने टूल को स्वयं चलाता है, इसलिए `"stream": true` के साथ एक अनुरोध को कोई इंजेक्टेड टूल नहीं मिलता है और उसे कभी भी ऐसा टूल नहीं सौंपा जाता है जिसे उसने घोषित नहीं किया है। अपवाद एक स्ट्रीमिंग रिस्पॉन्स API क्लाइंट है, या Cursor पर रूट किया गया Claude क्लाइंट है, जो घोषित करता है कि `web_search` टूल OmniRoute अपने स्वयं के फ़ॉलबैक के साथ बदलता है: OmniRoute गैर-स्ट्रीमिंग के अनुरोध को चलाता है और अंतिम उत्तर को SSE (`open-sse/handlers/chatCore.ts`) के रूप में दोबारा चलाता है, इसलिए यह नीचे दिए गए गैर-स्ट्रीमिंग नियमों का पालन करता है। एक स्ट्रीमिंग एजेंट जिसे कौशल या मेमोरी की आवश्यकता होती है, वह उन्हें `omniroute_skills_*` टूल्स ( [MCP टूल्स](#mcp-tools) देखें) और `omniroute_memory_*` टूल्स के साथ MCP पर कॉल कर सकता है।

गैर-स्ट्रीमिंग अनुरोध पर, मॉडल द्वारा इंजेक्ट किए गए कौशल को कॉल करने के बाद क्या होता है, यह `SERVER_OWNED_TOOL_LOOP_ENABLED` फीचर फ्लैग ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) पर निर्भर करता है, जो डिफ़ॉल्ट रूप से बंद है:

- **हरी झंडी दिखाएँ (डिफ़ॉल्ट)।** OmniRoute कौशल चलाता है और परिणाम को प्रतिक्रिया में जोड़ता है, जैसा कि [टूल कॉल इंटरसेप्शन](#tool-call-interception) में वर्णित है, लेकिन यह मॉडल को दोबारा कॉल नहीं करता है, इसलिए मॉडल कभी भी परिणाम नहीं देखता है। चैट पूर्ण होने पर प्रतिक्रिया अभी भी मॉडल के टूल कॉल (`finish_reason: "tool_calls"`) के साथ समाप्त होती है और आउटपुट को `tool_results` में ले जाती है। जारी रखने के लिए, ग्राहक को परिणाम स्वयं वापस भेजना होगा।
- **ध्वजारोहण करें.** चैट पूर्णता (`/v1/chat/completions`) और Anthropic संदेश (`/v1/messages`) के लिए, OmniRoute कौशल परिणाम को मॉडल पर वापस भेजता है और मॉडल का अगला उत्तर (`src/lib/skills/serverOwnedToolLoop.ts`) लौटाता है। यह 120-सेकंड के बजट (`LOOP_BUDGET_MS`) के भीतर अधिकतम 3 अनुवर्ती कॉल (`MAX_FOLLOW_UPS`) करता है। लूप जल्दी बंद हो जाता है, और प्रतिक्रिया अब तक एकत्र किए गए कौशल परिणामों को ले जाती है, जब मॉडल क्लाइंट द्वारा घोषित टूल को भी कॉल करता है, जब टूल आउटपुट अपनी आकार सीमा तक पहुंचता है, या जब फॉलो-अप गिनती या समय बजट समाप्त हो जाता है।

लूप केवल उन दो APIs के लिए चलता है। यह कभी भी स्ट्रीमिंग अनुरोधों या प्रतिक्रियाओं API (`/v1/responses`) के लिए नहीं चलता है, चाहे ध्वज कुछ भी कहे (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)। स्ट्रीमिंग अनुरोधों पर इसे चलाने को [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) में ट्रैक किया जाता है।

---

## Docker सैंडबॉक्स

गैर-बिल्टइन कोड पाथ (`eval_code`, `execute_command`) `SandboxRunner` (`src/lib/skills/sandbox.ts`) के माध्यम से Docker के अंदर चलते हैं। प्रत्येक कंटेनर निम्नलिखित के साथ लॉन्च किया जाता है:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (जब readOnly=true हो)
```

डिफ़ॉल्ट (`SandboxRunner.DEFAULT_CONFIG`):

| फ़ील्ड           | डिफ़ॉल्ट        | टिप्पणियाँ                                                |
| ---------------- | --------------- | --------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` को पास करने से पहले 1000 से विभाजित किया जाता है |
| `memoryLimit`    | 256 MB          | हार्ड सीमा                                                |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` के माध्यम से सॉफ्ट किल          |
| `networkEnabled` | `false`         | `--network none` बन जाता है                               |
| `readOnly`       | `true`          | रूट FS केवल-पढ़ने योग्य; `/tmp` और `/workspace` tmpfs हैं |

शटडाउन के लिए `SandboxRunner.kill(id)` और `killAll()` उपलब्ध कराए गए हैं; चल रहे कंटेनरों को `runningContainers: Map<string, ChildProcess>` में ट्रैक किया जाता है।

### सैंडबॉक्स एनवायरनमेंट वेरिएबल

`src/lib/skills/builtins.ts` में `process.env` के माध्यम से कॉन्फ़िगर किए गए हैं:

| एनवायरनमेंट वेरिएबल               | डिफ़ॉल्ट         | उद्देश्य                                                                              |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` और `file_write` के लिए सीमा                                               |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` के रिस्पॉन्स बॉडी के लिए सीमा                                          |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | कॉलर को लौटाए गए stdout/stderr के लिए सीमा                                            |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | सैंडबॉक्स किए गए कमांड के लिए डिफ़ॉल्ट टाइमआउट; अधिकतम 60 s                           |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | इग्रेस के लिए मुख्य गेट। प्रति-कॉल ऑप्ट-इन की अनुमति देने हेतु `1` या `true` सेट करें |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (नीचे देखें)     | Docker इमेज की कॉमा-विभाजित अनुमतिसूची                                                |

डिफ़ॉल्ट रूप से अनुमत इमेज: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`। `SKILLS_ALLOWED_SANDBOX_IMAGES` के माध्यम से किए गए किसी भी अतिरिक्त को डिफ़ॉल्ट के साथ मर्ज किया जाता है; अज्ञात इमेज को `normalizeImage()` द्वारा अस्वीकार कर दिया जाता है।

> नोट: कोई अलग `SKILLS_EXECUTION_TIMEOUT_MS` एनवायरनमेंट वेरिएबल नहीं है। गैर-सैंडबॉक्स हैंडलर टाइमआउट `SkillExecutor` (`executor.ts:13`) में 30 s पर हार्ड-कोडेड है, लेकिन इसे रनटाइम पर `skillExecutor.setTimeout(ms)` के माध्यम से ओवरराइड किया जा सकता है।

### वर्कस्पेस आइसोलेशन

`file_read` और `file_write` प्रत्येक पाथ को `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` पर मौजूद प्रति-API-कुंजी वर्कस्पेस के सापेक्ष रिज़ॉल्व करते हैं। किसी भी डिस्क I/O से पहले पाथ ट्रैवर्सल (`..`) और निषिद्ध सेगमेंट (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) अस्वीकार कर दिए जाते हैं।

### HTTP हार्डनिंग

`http_request` (`builtins.ts:257`):

- अनुमत विधियों की सूची: `GET, HEAD, POST, PUT, PATCH, DELETE`
- ब्लॉक किए गए आउटबाउंड हेडर: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- रीडायरेक्ट अक्षम (`allowRedirect: false`)
- `guard: "public-only"` के साथ `safeOutboundFetch` के माध्यम से रूट किया गया (निजी/लूपबैक रेंज ब्लॉक की गई हैं)
- रिस्पॉन्स को `SKILLS_MAX_HTTP_RESPONSE_BYTES` पर ट्रंकेट किया जाता है; क्लाइंट को `truncated: true` दिखाई देता है

---

## स्टोरेज

स्कीमा दो माइग्रेशन में मौजूद है:

- `src/lib/db/migrations/016_create_skills.sql` — मूल `skills` और `skill_executions` टेबल, जिनमें `(api_key_id, name)` और `(skill_id, status, created_at)` पर इंडेक्स हैं।
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` में `mode`, `source_provider`, `tags` (JSON), `install_count` जोड़ता है।

`skill_executions.status` डेटाबेस स्तर पर सीमित है: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`।

---

## REST API

सभी समापन बिंदु `src/app/api/skills/` के अंतर्गत रहते हैं। प्रबंधन समापन बिंदु (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) की आवश्यकता है** प्रबंधन प्राधिकरण** `requireManagementAuth()` के माध्यम से। marketplace/install प्रवाह हल्के `isAuthenticated()` (सत्र या API कुंजी) का उपयोग करते हैं।

| endpoint | तरीका | उद्देश्य |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | पंजीकृत कौशलों की सूची बनाएं. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, पेजिनेशन का समर्थन करता है |
| `/api/skills/[id]` | PUT | `enabled` या `mode` को अद्यतन करें |
| `/api/skills/[id]` | DELETE | आईडी द्वारा पंजीकरण रद्द करें |
| `/api/skills/install` | POST | एक कस्टम कौशल स्थापित करें (हैंडलर कोड + स्कीमा) |
| `/api/skills/marketplace` | GET | SkillsMP कैटलॉग खोजें ( `q` खाली होने पर लोकप्रिय डिफ़ॉल्ट लौटाता है) |
| `/api/skills/marketplace/install` | POST | एक SkillsMP कौशल स्थापित करें (सक्रिय प्रदाता = `skillsmp` आवश्यकता है) |
| `/api/skills/skillssh` | GET | skills.sh कैटलॉग खोजें (`?q=&limit=`, 100 पर सीमित) |
| `/api/skills/skillssh/install` | POST | एक skills.sh कौशल स्थापित करें (सक्रिय प्रदाता = `skillssh` आवश्यकता है) |
| `/api/skills/executions` | GET | पृष्ठांकित निष्पादन इतिहास (`?apiKeyId=`) |
| `/api/skills/executions` | POST | एक पंजीकृत कौशल तदर्थ निष्पादित करें |

`POST /api/skills/executions` समापन बिंदु `settings.skillsEnabled === false` (`executor.ts:42-45`) होने पर `{ error: "Skills execution is disabled..." }` के साथ HTTP `503` लौटाता है। ऑपरेटर मास्टर स्विच को फ्लिप कर सकते हैं** सेटिंग्स → AI** .

### उदाहरण: एक कस्टम कौशल स्थापित करें

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode` स्ट्रिंग एक है** हैंडलर नाम लुकअप** — निष्पादन योग्य कोड नहीं है। निष्पादक इसे `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) के माध्यम से मैप करता है। मार्केटप्लेस इंस्टॉल इस फ़ील्ड में `SKILL.md` टेक्स्ट को स्टोर करता है: जब मॉडल ऐसे टूल को कॉल करता है, OmniRoute उस टेक्स्ट को टूल परिणाम के रूप में 32,000 अक्षरों तक और एक नोटिस के साथ लौटाता है जब इसे छोटा किया गया था। उपयोगकर्ता द्वारा प्रदत्त मनमाना स्रोत का मूल्यांकन नहीं किया जाता है, और बाज़ार से कोई कोड निष्पादित नहीं किया जाता है।

---

## MCP टूल्स

चार MCP टूल्स स्किल्स सरफ़ेस (`open-sse/mcp-server/tools/skillTools.ts`) को रैप करते हैं। MCP सर्वर बूट होने पर वे स्वतः पंजीकृत हो जाते हैं।

| टूल                           | विवरण                                                                  |
| ----------------------------- | ---------------------------------------------------------------------- |
| `omniroute_skills_list`       | स्किल्स सूचीबद्ध करें, वैकल्पिक फ़िल्टर: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | `skillId` द्वारा किसी स्किल को सक्षम/अक्षम करें                        |
| `omniroute_skills_execute`    | इनपुट पेलोड के साथ किसी स्किल को निष्पादित करें                        |
| `omniroute_skills_executions` | हालिया निष्पादन इतिहास (डिफ़ॉल्ट 50, अधिकतम 100)                       |

ट्रांसपोर्ट सेटअप और स्कोप असाइनमेंट के लिए [MCP-SERVER.md](./MCP-SERVER.md) देखें।

---

## एक नया अंतर्निहित कौशल जोड़ना

1. **हैंडलर को परिभाषित करें** `src/lib/skills/builtins.ts` में. हस्ताक्षर: `(input, { apiKeyId, sessionId }) => Promise<output>`।
2. **सैंडबॉक्स्ड कोड पथ?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` कॉल करें। अनुमति सूची के विरुद्ध `normalizeImage()` का उपयोग करें।
3. **फ़ाइल सिस्टम पथ?** डिस्क को छूने से पहले हमेशा `resolveWorkspacePath(input, context)` से गुजरें।
4. **नेटवर्क कॉल?** `guard: "public-only"` के साथ `safeOutboundFetch` प्रयोग करें; `sanitizeHeaders()` के माध्यम से हेडर को स्वच्छ करें।
5. **पंजीकरण करवाना** `builtinSkills` में प्रविष्टि जोड़कर।
6. **वायर अंतर्निर्मित टूल उपनाम** (वैकल्पिक) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) में यदि अपस्ट्रीम मॉडल एक अलग नाम उत्सर्जित करता है।
7. **परीक्षण** `src/lib/skills/__tests__/` (Vitest) में।

---

## कस्टम (नॉन-बिल्ट-इन) स्किल जोड़ना

1. प्रोसेस स्टार्टअप पर हैंडलर पंजीकृत करें:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install` के माध्यम से स्किल इंसर्ट करें (`handlerCode` फ़ील्ड पंजीकृत हैंडलर नाम से मेल खाना चाहिए)।
3. `PUT /api/skills/[id]` के माध्यम से `mode` को `on` या `auto` पर टॉगल करें।

---

## संचालन संबंधी सुझाव

- **मास्टर स्विच:** `settings.skillsEnabled = false` सभी निष्पादन अवरुद्ध करता है और `/api/skills/executions` पर HTTP `503` लौटाता है। रजिस्ट्री लोड होती रहती है।
- **आउटबाउंड ट्रैफ़िक लॉक डाउन करें:** पूरी तरह एयर-गैप्ड सैंडबॉक्सिंग के लिए `SKILLS_SANDBOX_NETWORK_ENABLED` को अनसेट (डिफ़ॉल्ट) रखें। प्रति-कॉल `networkEnabled: true` के लिए भी मास्टर गेट आवश्यक है।
- **विशिष्ट इमेज की अनुमति दें:** अनुमति-सूची का विस्तार करने के लिए `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` सेट करें।
- **निष्पादनों का ऑडिट करें:** `/dashboard/skills/executions` और `omniroute_skills_executions` दोनों `skill_executions` को क्वेरी करते हैं। सफल रन में `durationMs` शामिल होता है; विफलताओं में `errorMessage` शामिल होता है।
- **कैश अमान्यकरण:** मैन्युअल DB संपादनों के बाद `skillRegistry.invalidateCache()` कॉल करें; अन्यथा 60 सेकंड प्रतीक्षा करें।
- **अनाम वर्कस्पेस:** जब `apiKeyId` खाली होता है, तो सभी कॉल एक ही `"anonymous"` वर्कस्पेस में हैश होते हैं — शेयर-जागरूक कोड को हमेशा वास्तविक कुंजी पास करनी चाहिए।

---

## निष्पादन जीवनचक्र (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) एक है** एकाकी वस्तु** जो हर कौशल आह्वान का प्रबंधन करता है। डिबगिंग टाइमआउट, पुनः प्रयास और निष्पादन स्थिति के लिए इसके जीवनचक्र को समझना महत्वपूर्ण है।

### 5-चरणीय जीवनचक्र

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### डिफ़ॉल्ट कॉन्फ़िगरेशन

| सेटिंग    | गलती करना     | के माध्यम से कॉन्फ़िगर करने योग्य |
| --------- | ------------- | --------------------------------- |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)`    |

> **महत्वपूर्ण** : निष्पादक एक सिंगलटन — कॉलिंग `setTimeout()` है जो वैश्विक स्तर पर बाद के सभी आह्वानों को प्रभावित करता है। प्रति-कौशल टाइमआउट वर्तमान में समर्थित नहीं हैं; यदि आपको प्रत्येक कौशल के लिए अलग-अलग टाइमआउट की आवश्यकता है, तो अलग-अलग प्रक्रियाएं सबमिट करें या निष्पादक को फोर्क करें।

### स्थिति मान

`src/lib/skills/types.ts` से:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **टिप्पणी** : `TIMEOUT` स्थिति को एनम में परिभाषित किया गया है लेकिन है** वास्तव में DB को नहीं लिखा गया** वर्तमान निष्पादक कार्यान्वयन द्वारा — टाइमआउट संदेश `"Skill execution timed out"` के साथ `ERROR` के रूप में सामने आता है। स्थिति गणना भविष्य में उपयोग के लिए आरक्षित है।

### निष्पादनों का निरीक्षण करना

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### व्यवहार पुनः प्रयास करें

निष्पादक पुनः प्रयास नहीं करता. इसकी `execute()` विधि एक ही प्रयास करती है। `maxRetries` अभी भी कौशल कॉन्फ़िगरेशन का एक क्षेत्र है (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, default `3`), लेकिन निष्पादक इसे नहीं पढ़ता है।

अभी के लिए, पुन: प्रयास को कौशल हैंडलर के अंदर ही लागू किया जाना चाहिए। अंतर्निहित कौशल निष्पादक के विरुद्ध पंजीकृत होते हैं (जैसे `registerBuiltinSkills(executor)`); जो भी हैंडलर आप पंजीकृत करते हैं वह अपना पुनः प्रयास लूप लपेट सकता है:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode का विस्तृत विवरण

`SkillMode` enum (`src/lib/skills/types.ts`) यह नियंत्रित करता है कि कौशलों को **कब और कैसे** लागू किया जाता है:

```ts
enum SkillMode {
  AUTO = "auto", // LLM तय करता है कि कौशल को कब कॉल करना है
  MANUAL = "manual", // केवल उपयोगकर्ता के स्पष्ट अनुरोध पर लागू किया जाता है
  HYBRID = "hybrid", // AUTO स्कोरिंग + मैन्युअल ओवरराइड
}
```

> **नोट**: कोडबेस `SkillMode` (AUTO/MANUAL/HYBRID) को परिभाषित करता है, जबकि `Skill.mode` फ़ील्ड एक अलग स्वरूप (`"on" | "off" | "auto"`) का उपयोग करता है। वे संबंधित हैं, लेकिन एक-समान नहीं हैं — `SkillMode` निष्पादक नीति के लिए है, जबकि `Skill.mode` प्रत्येक कौशल को सक्षम करने के लिए है।

### प्रत्येक मोड का उपयोग कब करें

| मोड      | LLM का व्यवहार                                                                       | उपयोग का मामला                                               |
| -------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| `AUTO`   | आवश्यकता होने पर LLM कौशल को कॉल कर सकता है                                          | सामान्य-प्रयोजन कौशल (फ़ाइल पढ़ना, HTTP अनुरोध)              |
| `MANUAL` | LLM कौशल को कॉल नहीं कर सकता; केवल स्पष्ट `executeSkill` API कॉल ही इसे लागू करती है | संवेदनशील ऑपरेशन (डेटाबेस में लिखना, भुगतान)                 |
| `HYBRID` | LLM कौशल का सुझाव दे सकता है; उपयोगकर्ता को पुष्टि करनी होगी                         | ऐसे कौशल जिनके दुष्प्रभाव होते हैं, लेकिन वे खतरनाक नहीं हैं |

### AUTO स्कोरिंग

जब `AUTO` मोड सक्रिय होता है, तब प्रत्येक संभावित कौशल को अनुरोध के संदर्भ के विरुद्ध
`src/lib/skills/injection.ts` में मौजूद `scoreAutoSkill()` द्वारा स्कोर किया जाता है — यह एक योगात्मक,
पूर्णांक अंक प्रणाली है (कौशल-नाम मिलान, नाम/टैग/विवरण टोकन ओवरलैप,
पृष्ठभूमि-कारण संकेत, प्रदाता-संकेत बोनस/दंड)। `score >= AUTO_MIN_SCORE = 3` वाले शीर्ष
`AUTO_MAX_SKILLS = 5` कौशलों को कॉल किए जा सकने वाले टूल के रूप में इंजेक्ट किया जाता है,
और बराबर स्कोर होने पर पहले `installCount`, फिर नाम के आधार पर क्रम तय किया जाता है। संपूर्ण अंक तालिका के लिए इस
दस्तावेज़ में पहले दिए गए [**टूल स्कीमा जनरेशन → AUTO स्कोरिंग**](#auto-scoring) को देखें;
कोई फ़्लोट `0.6`-शैली की थ्रेशोल्ड नहीं है और `registry.ts` में कोई स्कोरिंग नहीं होती।

---

## अंतर्निहित कौशल सूची

OmniRoute अंतर्निर्मित कौशल (`src/lib/skills/builtins.ts`) के एक क्यूरेटेड सेट के साथ जहाज करता है। सबसे आम:

### अन्य अंतर्निर्मित श्रेणियाँ

| वर्ग         | कौशल                                         | तरीका  |
| ------------ | -------------------------------------------- | ------ |
| फ़ाइल I/O    | `file_read`, `file_write`                    | AUTO   |
| HTTP         | `http_request`                               | AUTO   |
| खोज          | `web_search`                                 | AUTO   |
| कोड निष्पादन | `eval_code` (सैंडबॉक्स्ड JavaScript/Python)  | HYBRID |
| प्रणाली      | `execute_command` (सैंडबॉक्स्ड CLI निष्पादन) | MANUAL |

### एक कस्टम कौशल जोड़ना

प्लगइन सिस्टम के माध्यम से कस्टम कौशल कैसे जोड़ें, इसके लिए [प्लगइन SDK और कौशल एकीकरण](./PLUGIN_SDK.md) देखें।

---

## यह भी देखें

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP टूल पंजीकरण और ट्रांसपोर्ट
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A कार्य जीवनचक्र और कौशल प्रेषण
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — उपयोगकर्ताओं के लिए परिचय
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — अनुरोध पाइपलाइन और घटक मानचित्र
- स्रोत: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- परीक्षण: `src/lib/skills/__tests__/integration.test.ts`
