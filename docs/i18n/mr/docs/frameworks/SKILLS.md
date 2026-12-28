# Skills Framework (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **सत्याचा स्रोत:** `src/lib/skills/` आणि `src/app/api/skills/`

OmniRoute एक एक्स्टेंसिबल स्किल्स फ्रेमवर्क उघड करते जे भाषा मॉडेल्स (आणि ऑपरेटर) फाइल सिस्टम रीड्समधून पुन्हा वापरण्यायोग्य क्षमता — तयार करू देते आणि सँडबॉक्स कोड अंमलबजावणी आणि क्युरेटेड मार्केटप्लेस कौशल्यांसाठी HTTP विनंत्या करू देते.

कौशल्य हे कामाचे एक आवृत्तीबद्ध, स्कीमा-परिभाषित एकक आहे. OmniRoute आउटबाउंड विनंत्यांमध्ये टूल डेफिनिशन म्हणून कौशल्ये इंजेक्ट करू शकते, मॉडेलमधून परत येणारे टूल कॉल इंटरसेप्ट करू शकते, मॅचिंग हँडलर चालवू शकते आणि सर्व्हर-मालकीच्या टूल लूप चालू असलेल्या नॉन-स्ट्रीमिंग विनंत्यांवर, परिणाम मॉडेलला परत फीड करू शकते जेणेकरून संभाषण सुरू ठेवता येईल ( [स्ट्रीमिंग आणि सर्व्हर-मालकीचे टूल लूप](#streaming-and-the-server-owned-tool-loop) पहा). मॉडेल कधीही अंमलबजावणी — फक्त टूल इंटरफेस पाहत नाही.

---

## एजंट स्किल्स वि ओम्नी स्किल्स

OmniRoute मध्ये दोन वेगळ्या परंतु पूरक कौशल्य प्रणाली आहेत:

| परिमाण        | **ओम्नी स्किल्स** (हा डॉक)                                          | **एजंट कौशल्ये**                                                                      |
| :------------ | :------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| उद्देश        | LLM टूल इंजेक्शन + सँडबॉक्स्ड अंमलबजावणी                            | शोधण्यासाठी आणि वापरण्यासाठी बाह्य एजंटसाठीSKILL.md कॅटलॉग                            |
| सत्याचा स्रोत | `src/lib/skills/` + मार्केटप्लेस                                    | `src/lib/agentSkills/` + `skills/` निर्देशिका                                         |
| रनटाइम मोड    | आउटबाउंड विनंत्यांमध्ये इंजेक्ट केले, टूल-कॉल इव्हेंटवर अंमलात आणले | स्टॅटिक मार्कडाउन कॅटलॉग + REST/MCP/A2A डिस्कवरी एंडपॉइंट्स                           |
| कोण वापरतो    | OmniRoute स्वतः (कॉम्बो राउटिंग, इनबाउंड LLM कॉल)                   | बाह्य एजंट, MCP क्लायंट, A2A ऑर्केस्ट्रेटर                                            |
| मोजा          | चल (बाजार-चालित)                                                    | 45 कॅटलॉग नोंदी (23 API + 21 CLI + 1 कॉन्फिगरेशन)                                     |
| स्वरूप        | टूल स्कीमा + हँडलरसह `SkillDefinition`                              | `SKILL.md` फ्रंटमॅटर + मार्कडाउन बॉडी                                                 |
| शोध           | `/api/skills/*` REST + `omniroute_skills_*` MCP                     | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**ओम्नी स्किल्स** एक्झिक्युशन इंजिन — आहेत ते OmniRoute _can काय करू_ हे परिभाषित करतात जेव्हा LLM एखादे साधन वापरते.

**एजंट कौशल्ये** हे डॉक्युमेंटेशन कॅटलॉग — आहेत ते बाह्य एजंटना OmniRoute चे REST API आणि CLI कसे वापरायचे ते स्पष्ट करतात, संरचित SKILL.md फायली ज्या थेट एजंट प्रॉम्प्टमध्ये दिल्या जाऊ शकतात.

एजंट स्किल्स कॅटलॉग, जनरेटर, MCP टूल्स आणि A2A स्किलसाठी, [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) पहा.

---

## संकल्पना

### कौशल्य स्रोत

कौशल्याचे तीन स्त्रोत एकाच नोंदणीमध्ये एकत्र आहेत:

1. **अंगभूत कौशल्ये** (`src/lib/skills/builtins.ts`) — OmniRoute सह पाठवले. सामान्य प्रकरणे कव्हर करा:
   - `file_read`, `file_write` — प्रति-API-की सँडबॉक्स वर्कस्पेस `<DATA_DIR>/skills/workspaces/<hashed-key>/` अंतर्गत
   - `http_request` — outbound HTTP through `safeOutboundFetch` with `guard: "public-only"`
   - कॅशिंगसह `web_search` — प्लग करण्यायोग्य शोध प्रदाता (`executeWebSearch`)
   - `eval_code` — डॉकर-सँडबॉक्स्ड `node` किंवा `python` अंमलबजावणी
   - `execute_command` — डॉकर-सँडबॉक्स्ड शेल कमांड
2. **SkillsMP** ( OmniRoute मार्केटप्लेस) `https://skillsmp.com/api/v1/skills/search` वरून — आणले. सेटिंग्जमध्ये `skillsmpApiKey` आवश्यक आहे.
3. **SkillsSH** (`skills.sh` समुदाय कॅटलॉग) `https://skills.sh/api/search` वरून — आणले. कोणतेही प्रमाणीकरण आवश्यक नाही; SKILL.md सामग्री GitHub रॉ मधून काढली.

एकच "सक्रिय प्रदाता" (`src/lib/skills/providerSettings.ts`) वरून कोणता कॅटलॉग डॅशबोर्ड स्थापित करतो हे नियंत्रित करतो. ते खाली स्विच करा** सेटिंग्ज → मेमरी आणि कौशल्ये** . डीफॉल्ट: `skillsmp`.

### कौशल्य ओळख

इन-मेमरी रेजिस्ट्री (`src/lib/skills/registry.ts`) मध्ये `name@version` द्वारे कौशल्ये जोडली जातात. आवृत्ती semver (`^\d+\.\d+\.\d+$`) असणे आवश्यक आहे. `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, आणि अचूक जुळणी मर्यादा समजतात.

### कौशल्य मोड

प्रत्येक कौशल्याचा रनटाइम मोड असतो जो तो इंजेक्ट केव्हा नियंत्रित करतो:

| मोड    | वागणूक                                                                                                |
| ------ | ----------------------------------------------------------------------------------------------------- |
| `on`   | साधन व्याख्या म्हणून नेहमी इंजेक्शन                                                                   |
| `off`  | कधीही इंजेक्ट केलेले नाही, कधीही चालवता येणार नाही                                                    |
| `auto` | येणाऱ्या विनंतीविरूद्ध स्कोअर केले; स्कोअर ≥ `AUTO_MIN_SCORE` (डिफॉल्ट 3) असल्यासच इंजेक्शन दिले जाते |

मार्केटप्लेस-स्थापित कौशल्यांसाठी`auto` डीफॉल्ट आहे. `enabled=true` आणि `mode="off"` एकत्र म्हणजे "नोंदणीकृत परंतु निष्क्रिय" — `enabled` लेगसी कॉलमद्वारे टॉगल करणे देखील `mode` अडथळे आणते त्यामुळे जुने कोडपाथ सुसंगत राहतात (`src/app/api/skills/[id]/route.ts`).

OmniRoute नॉन-स्ट्रीमिंग चालवणाऱ्या विनंत्यांमध्येच कौशल्ये इंजेक्ट केली जातात, त्यामुळे `"stream": true` सोबतची विनंती साधारणपणे काहीही मिळत नाही, मोड काहीही असो. [स्ट्रीमिंग आणि सर्व्हर-मालकीचे टूल लूप](#streaming-and-the-server-owned-tool-loop) पहा.

### स्थिती (फाशी)

`skill_executions` टेबलमध्ये खालील स्थितींसह कौशल्य अंमलबजावणीचा मागोवा घेतला जातो (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### नोंदणी कॅशे

`SkillRegistry` 60-सेकंद TTL कॅशे (`registry.ts:14`) सह सिंगलटन आहे. `loadFromDatabase()` हे अदम्य आहे आणि `pendingLoad` द्वारे समवर्ती कॉल डिड्युप करते. कोणतेही लेखन (`register`/`unregister`/`unregisterById`) कॅशे अवैध करते. `getSkillVersions(name)` आणि `resolveVersion(name, constraint)` द्वारे आवृत्त्या पहा.

### प्रदाता-जागरूक इंजेक्शन

`src/lib/skills/injection.ts` मधील `injectSkills()` हा एंट्री पॉइंट आहे जो नोंदणीकृत कौशल्ये प्रदाता-विशिष्ट साधन व्याख्यांमध्ये बदलतो:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

टूलचे नाव `name@version` म्हणून एन्कोड केलेले आहे जेणेकरून मॉडेलने परत कॉल केल्यावर हँडलर योग्य आवृत्ती निवडू शकेल.

### AUTO स्कोअरिंग

जेव्हा `mode="auto"`, प्रत्येक उमेदवाराचे कौशल्य विनंती संदर्भाविरुद्ध गुणांकित केले जाते ( `injection.ts` मध्ये`scoreAutoSkill()` ):

| सिग्नल                                         | गुण            |
| ---------------------------------------------- | -------------- |
| कौशल्याचे नाव संदर्भात शब्दशः दिसते            | +6             |
| प्रत्येक नाव टोकन संदर्भ टोकनशी जुळते          | +2             |
| प्रत्येक टॅग सबस्ट्रिंग संदर्भाशी जुळते        | +3             |
| प्रत्येक वर्णन टोकन संदर्भाशी जुळते            | +1             |
| पार्श्वभूमीचे कारण नाव टोकनशी जुळते            | + 2 प्रति टोकन |
| पार्श्वभूमीचे कारण टॅगशी जुळते                 | + 2 प्रति टोकन |
| टॅगमधील प्रदाता इशारा विनंती प्रदात्याशी जुळतो | +2 / −2        |

`score >= AUTO_MIN_SCORE = 3` सह शीर्ष `AUTO_MAX_SKILLS = 5` कौशल्ये इंजेक्ट केली जातात. `installCount` (desc), नंतर वर्णमाला नाव (`injection.ts:225-235`) द्वारे संबंध तोडले जातात.

### टूल कॉल इंटरसेप्शन

अपस्ट्रीमने टूल-कॉलिंग प्रतिसाद परत केल्यानंतर `src/lib/skills/interception.ts` मधील `handleToolCallExecution()` चॅट हँडलरद्वारे मागवले जाते:

1. `extractToolCalls()` प्रदाता-विशिष्ट आकार वाचतो (OpenAI `tool_calls` / प्रतिसाद `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. अंगभूत टूल उपनाम (उदा. `omniroute_web_search` → `web_search`) प्रथम निराकरण केले जातात. अंगभूत हँडलर इनलाइन चालतात.
3. इतर काहीही `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` द्वारे मार्गस्थ होते.
4. परिणाम परत प्रतिसादात विभाजित केले जातात: चॅट पूर्णतेवर `tool_results` ॲरे, प्रतिसाद API वर `function_call_output` आयटम आणि Anthropic संदेशांवर साधा सहाय्यक मजकूर ब्लॉक्स, कारण Anthropic केवळ वापरकर्ता संदेशांमध्ये `tool_result` ब्लॉक्स स्वीकारतो. अपवाद `omniroute_web_search` आहे, जो `server_tool_use` + `web_search_tool_result` जोडी बनतो.

अंमलबजावणी संदर्भातील `customSkillExecutionEnabled` केवळ अंगभूत व्यत्यय (वापरकर्ता-परिभाषित हँडलर्स स्पष्टपणे अक्षम करणाऱ्या विनंती मार्गांद्वारे वापरला जातो) परवानगी देण्यासाठी `false` वर सेट केला जाऊ शकतो.

### स्ट्रीमिंग आणि सर्व्हर-मालकीचे टूल लूप

कौशल्ये आणि अंगभूत मेमरी टूल्स केवळ OmniRoute नॉन-स्ट्रीमिंग (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) चालवणाऱ्या विनंत्यांमध्ये इंजेक्ट केले जातात. OmniRoute इंटरसेप्ट टूल कॉल्स केवळ नॉन-स्ट्रीमिंग मार्गावर करतो, आणि स्ट्रीमिंग क्लायंट स्वतःची टूल्स चालवतो, त्यामुळे `"stream": true` सोबत केलेल्या विनंतीला कोणतेही इंजेक्टेड टूल्स मिळत नाहीत आणि त्याने घोषित न केलेले टूल कधीही दिले जात नाही. अपवाद म्हणजे स्ट्रीमिंग प्रतिसाद API क्लायंट, किंवा Cursor कडे राउट केलेले Claude क्लायंट, जे घोषित करते की `web_search` टूल OmniRoute त्याच्या स्वतःच्या फॉलबॅकसह बदलते: OmniRoute नॉन-स्ट्रीमिंग विनंती करते आणि अंतिम उत्तर SSE (`open-sse/handlers/chatCore.ts`) म्हणून पुन्हा प्ले करते, त्यामुळे ते खालील नॉन-स्ट्रीमिंग नियमांचे पालन करते. एक स्ट्रीमिंग एजंट ज्याला कौशल्ये किंवा स्मरणशक्तीची आवश्यकता आहे त्यांना `omniroute_skills_*` टूल्स ( [MCP टूल्स](#mcp-tools) पहा) आणि `omniroute_memory_*` टूल्ससह MCP वर कॉल करू शकतात.

नॉन-स्ट्रीमिंग विनंतीवर, मॉडेलने इंजेक्टेड स्किल कॉल केल्यानंतर काय होते ते `SERVER_OWNED_TOOL_LOOP_ENABLED` वैशिष्ट्य ध्वज ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) वर अवलंबून असते, जे डीफॉल्टनुसार बंद असते:

- **फ्लॅग ऑफ (डिफॉल्ट).** OmniRoute कौशल्य चालवते आणि प्रतिसादात परिणाम जोडते, [टूल कॉल इंटरसेप्शन](#tool-call-interception) मध्ये वर्णन केल्याप्रमाणे, परंतु ते मॉडेलला पुन्हा कॉल करत नाही, त्यामुळे मॉडेल कधीही परिणाम पाहत नाही. चॅट कम्प्लिशन्सवर प्रतिसाद अजूनही मॉडेलच्या टूल कॉलने (`finish_reason: "tool_calls"`) संपतो आणि `tool_results` मध्ये आउटपुट घेऊन जातो. सुरू ठेवण्यासाठी, क्लायंटला निकाल स्वतःच परत पाठवावा लागेल.
- **ध्वजांकित करा.** चॅट कम्प्लिशन्स (`/v1/chat/completions`) आणि Anthropic मेसेजेस (`/v1/messages`) साठी, OmniRoute कौशल्य परिणाम मॉडेलला परत पाठवते आणि मॉडेलचे पुढील उत्तर (`src/lib/skills/serverOwnedToolLoop.ts`) परत करते. हे 120-सेकंद बजेटमध्ये (`LOOP_BUDGET_MS`) जास्तीत जास्त 3 फॉलो-अप कॉल (`MAX_FOLLOW_UPS`) करते. लूप लवकर थांबतो, आणि प्रतिसादात आतापर्यंत गोळा केलेले कौशल्य परिणाम असतात, जेव्हा मॉडेल क्लायंटने घोषित केलेल्या टूलला कॉल करते, जेव्हा टूल आउटपुट त्याच्या आकाराच्या मर्यादेपर्यंत पोहोचते, किंवा फॉलो-अप संख्या किंवा वेळ बजेट संपते तेव्हा.

लूप फक्त त्या दोन APIs साठी चालते. हे प्रवाह विनंत्यांसाठी किंवा प्रतिसादांसाठी कधीही चालत नाही API (`/v1/responses`), ध्वज जे काही म्हणतो (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). स्ट्रीमिंग विनंत्यावर ते चालवणे [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) मध्ये ट्रॅक केले जाते.

---

## Docker सँडबॉक्स

अंतर्निर्मित नसलेले कोड पाथ (`eval_code`, `execute_command`) `SandboxRunner` (`src/lib/skills/sandbox.ts`) द्वारे Docker मध्ये चालतात. प्रत्येक कंटेनर पुढील पर्यायांसह सुरू केला जातो:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (जेव्हा readOnly=true असते)
```

डीफॉल्ट मूल्ये (`SandboxRunner.DEFAULT_CONFIG`):

| फील्ड            | डीफॉल्ट         | नोंदी                                                     |
| ---------------- | --------------- | --------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` कडे पाठवण्यापूर्वी 1000 ने भागले जाते            |
| `memoryLimit`    | 256 MB          | कठोर मर्यादा                                              |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` द्वारे सॉफ्ट किल                |
| `networkEnabled` | `false`         | `--network none` होते                                     |
| `readOnly`       | `true`          | रूट FS केवळ-वाचनीय; `/tmp` आणि `/workspace` हे tmpfs आहेत |

शटडाउनसाठी `SandboxRunner.kill(id)` आणि `killAll()` उपलब्ध करून दिले आहेत; चालू कंटेनरचा मागोवा `runningContainers: Map<string, ChildProcess>` मध्ये घेतला जातो.

### सँडबॉक्स पर्यावरण चल

`src/lib/skills/builtins.ts` मधील `process.env` द्वारे कॉन्फिगर केलेले:

| पर्यावरण चल                       | डीफॉल्ट          | उद्देश                                                                                           |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` आणि `file_write` साठी मर्यादा                                                        |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` प्रतिसादाच्या मुख्य भागासाठी मर्यादा                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | कॉलरला परत केल्या जाणाऱ्या stdout/stderr साठी मर्यादा                                            |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | सँडबॉक्समधील कमांडसाठी डीफॉल्ट टाइमआउट; कमाल मर्यादा 60 s                                        |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | बाह्य नेटवर्क प्रवेशासाठी मुख्य गेट. प्रत्येक कॉलनुसार संमती देण्यासाठी `1` किंवा `true` सेट करा |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (खाली पाहा)      | Docker इमेजची स्वल्पविरामाने विभक्त केलेली अनुमतीसूची                                            |

डीफॉल्टनुसार अनुमत इमेज: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. `SKILLS_ALLOWED_SANDBOX_IMAGES` द्वारे केलेली कोणतीही भर डीफॉल्ट इमेजसोबत विलीन केली जाते; अज्ञात इमेज `normalizeImage()` द्वारे नाकारल्या जातात.

> नोंद: स्वतंत्र `SKILLS_EXECUTION_TIMEOUT_MS` पर्यावरण चल नाही. सँडबॉक्सबाहेरील हँडलरचा टाइमआउट `SkillExecutor` (`executor.ts:13`) मध्ये 30 s असा हार्ड-कोड केलेला आहे, परंतु रनटाइममध्ये `skillExecutor.setTimeout(ms)` द्वारे तो बदलता येतो.

### वर्कस्पेस विलगीकरण

`file_read` आणि `file_write` प्रत्येक पाथचे निराकरण `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` येथील प्रत्येक API कीसाठी स्वतंत्र असलेल्या वर्कस्पेसच्या सापेक्ष करतात. कोणतेही डिस्क I/O होण्यापूर्वी पाथ ट्रॅव्हर्सल (`..`) आणि प्रतिबंधित सेगमेंट (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) नाकारले जातात.

### HTTP सुदृढीकरण

`http_request` (`builtins.ts:257`):

- मेथड अनुमतीसूची: `GET, HEAD, POST, PUT, PATCH, DELETE`
- ब्लॉक केलेले आउटबाउंड हेडर: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- रीडायरेक्ट अक्षम (`allowRedirect: false`)
- `guard: "public-only"` सह `safeOutboundFetch` द्वारे रूट केले जाते (खाजगी/लूपबॅक रेंज ब्लॉक केल्या जातात)
- प्रतिसाद `SKILLS_MAX_HTTP_RESPONSE_BYTES` येथे छाटला जातो; क्लायंटला `truncated: true` दिसते

---

## स्टोरेज

स्कीमा दोन मायग्रेशन्समध्ये आहे:

- `src/lib/db/migrations/016_create_skills.sql` — मूलभूत `skills` आणि `skill_executions` टेबल्स, ज्यांवर `(api_key_id, name)` आणि `(skill_id, status, created_at)` साठी इंडेक्स आहेत.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` मध्ये `mode`, `source_provider`, `tags` (JSON), `install_count` जोडते.

`skill_executions.status` वर डेटाबेस स्तरावर मर्यादा आहे: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

सर्व अंत्यबिंदू `src/app/api/skills/` अंतर्गत राहतात. व्यवस्थापन एंडपॉइंट्स (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) आवश्यक आहेत** व्यवस्थापन प्रमाणीकरण** `requireManagementAuth()` द्वारे marketplace/install प्रवाह फिकट `isAuthenticated()` (सत्र किंवा API की) वापरतात.

| अंत्यबिंदू | पद्धत | उद्देश |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | नोंदणीकृत कौशल्ये सूचीबद्ध करा. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, पृष्ठांकनास समर्थन देते |
| `/api/skills/[id]` | PUT | `enabled` किंवा `mode` अपडेट करा |
| `/api/skills/[id]` | DELETE | आयडीद्वारे नोंदणी रद्द करा |
| `/api/skills/install` | POST | सानुकूल कौशल्य स्थापित करा (हँडलर कोड + स्कीमा) |
| `/api/skills/marketplace` | GET | SkillsMP कॅटलॉग शोधा (जेव्हा `q` रिक्त असेल तेव्हा लोकप्रिय डीफॉल्ट परत करा) |
| `/api/skills/marketplace/install` | POST | SkillsMP कौशल्य स्थापित करा (सक्रिय प्रदाता = `skillsmp` आवश्यक आहे) |
| `/api/skills/skillssh` | GET | skills.sh कॅटलॉग शोधा (`?q=&limit=`, 100 वर कॅप्ड) |
| `/api/skills/skillssh/install` | POST | skills.sh कौशल्य स्थापित करा (सक्रिय प्रदाता = `skillssh` आवश्यक आहे) |
| `/api/skills/executions` | GET | पृष्ठांकित अंमलबजावणी इतिहास (`?apiKeyId=`) |
| `/api/skills/executions` | POST | नोंदणीकृत कौशल्य तदर्थ कार्यान्वित करा |

`settings.skillsEnabled === false` (`executor.ts:42-45`) असताना `POST /api/skills/executions` एंडपॉइंट `503` सह `{ error: "Skills execution is disabled..." }` HTTP परत करतो. ऑपरेटर वरून मास्टर स्विच फ्लिप करू शकतात** सेटिंग्ज → AI** .

### उदाहरण: सानुकूल कौशल्य स्थापित करा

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

`handlerCode` स्ट्रिंग a आहे** हँडलरचे नाव शोधणे** — एक्झिक्युटेबल कोड नाही. एक्झिक्युटर ते `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) द्वारे मॅप करतो. मार्केटप्लेस इन्स्टॉल `SKILL.md` मजकूर या फील्डमध्ये साठवून ठेवते: जेव्हा मॉडेल अशा टूलला कॉल करते, तेव्हा OmniRoute तो मजकूर टूल परिणाम म्हणून, 32,000 वर्णांपर्यंत आणि जेव्हा तो कापला गेला तेव्हा नोटीससह परत करतो. अनियंत्रित वापरकर्त्याने पुरवलेल्या स्त्रोताचे मूल्यांकन केले जात नाही आणि मार्केटप्लेसमधील कोणताही कोड कार्यान्वित केला जात नाही.

---

## MCP साधने

चार MCP साधने कौशल्य पृष्ठभागाला रॅप करतात (`open-sse/mcp-server/tools/skillTools.ts`). MCP सर्व्हर सुरू झाल्यावर त्यांची स्वयंचलितपणे नोंदणी होते.

| साधन                          | वर्णन                                                            |
| ----------------------------- | ---------------------------------------------------------------- |
| `omniroute_skills_list`       | कौशल्यांची सूची; पर्यायी फिल्टर्स: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | `skillId` द्वारे कौशल्य सक्षम/अक्षम करा                          |
| `omniroute_skills_execute`    | इनपुट पेलोडसह कौशल्य कार्यान्वित करा                             |
| `omniroute_skills_executions` | अलीकडील कार्यान्वयन इतिहास (डीफॉल्ट 50, कमाल 100)                |

ट्रान्सपोर्ट सेटअप आणि स्कोप असाइनमेंटसाठी [MCP-SERVER.md](./MCP-SERVER.md) पहा.

---

## नवीन अंगभूत कौशल्य जोडणे

1. **हँडलर परिभाषित करा** `src/lib/skills/builtins.ts` स्वाक्षरी: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **सँडबॉक्स केलेला कोड मार्ग?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` ला कॉल करा. परवानगी दिलेल्या विरुद्ध `normalizeImage()` वापरा.
3. **फाइलसिस्टम मार्ग?** डिस्कला स्पर्श करण्यापूर्वी नेहमी `resolveWorkspacePath(input, context)` मधून जा.
4. **नेटवर्क कॉल?** `guard: "public-only"` सह `safeOutboundFetch` वापरा; `sanitizeHeaders()` द्वारे हेडर निर्जंतुक करा.
5. **नोंदणी करा** `builtinSkills` मध्ये एंट्री जोडून
6. **वायर अंगभूत साधन उपनाम** (पर्यायी) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) मध्ये जर अपस्ट्रीम मॉडेल वेगळे नाव काढत असेल.
7. **चाचण्या** `src/lib/skills/__tests__/` (Vitest) मध्ये.

---

## कस्टम (अंगभूत नसलेले) कौशल्य जोडणे

1. प्रक्रिया सुरू होताना हँडलरची नोंदणी करा:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install` द्वारे कौशल्य समाविष्ट करा (`handlerCode` फील्ड नोंदणीकृत हँडलरच्या नावाशी जुळले पाहिजे).
3. `PUT /api/skills/[id]` द्वारे `mode` ला `on` किंवा `auto` वर टॉगल करा.

---

## कार्यान्वयनविषयक सूचना

- **मुख्य स्विच:** `settings.skillsEnabled = false` सर्व कार्यान्वयने अवरोधित करते आणि `/api/skills/executions` वर HTTP `503` परत करते. रजिस्ट्री लोड होत राहते.
- **निर्गामी प्रवेश प्रतिबंधित करा:** पूर्णपणे एअर-गॅप्ड सँडबॉक्सिंगसाठी `SKILLS_SANDBOX_NETWORK_ENABLED` सेट न करता ठेवा (डीफॉल्ट). प्रत्येक कॉलवरील `networkEnabled: true` साठी तरीही मुख्य गेटची आवश्यकता असते.
- **विशिष्ट इमेजेसना अनुमती द्या:** अनुमत सूची विस्तारित करण्यासाठी `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` सेट करा.
- **कार्यान्वयनांचे ऑडिट करा:** `/dashboard/skills/executions` आणि `omniroute_skills_executions` हे दोन्ही `skill_executions` क्वेरी करतात. यशस्वी रनमध्ये `durationMs` समाविष्ट असते; अपयशांमध्ये `errorMessage` समाविष्ट असते.
- **कॅशे अमान्यीकरण:** मॅन्युअल DB संपादनानंतर `skillRegistry.invalidateCache()` कॉल करा; अन्यथा 60 s प्रतीक्षा करा.
- **अनामिक वर्कस्पेस:** `apiKeyId` रिकामे असताना, सर्व कॉल एकाच `"anonymous"` वर्कस्पेसवर हॅश होतात — शेअर-जागरूक कोडने नेहमी वास्तविक की पास केली पाहिजे.

---

## एक्झिक्युशन लाइफसायकल (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) a आहे** सिंगलटन** जे प्रत्येक कौशल्याचे आवाहन व्यवस्थापित करते. डीबगिंग टाइमआउट, पुन्हा प्रयत्न आणि अंमलबजावणी स्थितीसाठी त्याचे जीवनचक्र समजून घेणे महत्त्वाचे आहे.

### 5-स्टेज लाइफसायकल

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

### डीफॉल्ट कॉन्फिगरेशन

| सेटिंग    | डीफॉल्ट       | द्वारे कॉन्फिगर करण्यायोग्य    |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **महत्वाचे** : एक्झिक्युटर सिंगलटन — कॉलिंग `setTimeout()` जागतिक स्तरावर त्यानंतरच्या सर्व आवाहनांना प्रभावित करते. प्रति-कौशल्य कालबाह्यता सध्या समर्थित नाही; तुम्हाला प्रति कौशल्य भिन्न कालबाह्य हवे असल्यास, स्वतंत्र प्रक्रिया सबमिट करा किंवा एक्झिक्युटरला फोर्क करा.

### स्थिती मूल्ये

`src/lib/skills/types.ts` कडून:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **नोंद** : `TIMEOUT` स्थिती enum मध्ये परिभाषित केली आहे परंतु आहे** प्रत्यक्षात DB ला लिहिलेले नाही** वर्तमान एक्झिक्युटर अंमलबजावणीद्वारे — `"Skill execution timed out"` संदेशासह `ERROR` म्हणून कालबाह्य पृष्ठभाग. स्थिती enum भविष्यातील वापरासाठी राखीव आहे.

### अंमलबजावणीची तपासणी करणे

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

### वर्तनाचा पुन्हा प्रयत्न करा

एक्झिक्युटर पुन्हा प्रयत्न करत नाही. त्याची `execute()` पद्धत एकच प्रयत्न करते. `maxRetries` हे अजूनही कौशल्य कॉन्फिगरेशनचे फील्ड आहे ( `src/lib/skills/schemas.ts` मध्ये`SkillConfigSchema`, डीफॉल्ट `3`), परंतु एक्झिक्युटर ते वाचत नाही.

आत्तासाठी, कौशल्य हँडलरमध्येच पुन्हा प्रयत्न लागू करणे आवश्यक आहे. अंगभूत कौशल्ये एक्झिक्युटर विरुद्ध नोंदवली जातात (उदा. `registerBuiltinSkills(executor)`); तुम्ही नोंदणीकृत कोणताही हँडलर स्वतःचा पुन्हा प्रयत्न लूप गुंडाळू शकतो:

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

## SkillMode सविस्तर

`SkillMode` enum (`src/lib/skills/types.ts`) कौशल्ये **केव्हा आणि कशी** वापरली जातात हे नियंत्रित करतो:

```ts
enum SkillMode {
  AUTO = "auto", // कौशल्य कधी कॉल करायचे हे LLM ठरवतो
  MANUAL = "manual", // केवळ वापरकर्त्याच्या स्पष्ट विनंतीवरून वापरले जाते
  HYBRID = "hybrid", // AUTO स्कोअरिंग + मॅन्युअल ओव्हरराइड
}
```

> **टीप**: कोडबेसमध्ये `SkillMode` (AUTO/MANUAL/HYBRID) परिभाषित केलेले आहे, तर `Skill.mode` फील्ड वेगळी रचना (`"on" | "off" | "auto"`) वापरते. ते संबंधित आहेत, परंतु एकसारखे नाहीत — `SkillMode` हे एक्झिक्युटर धोरणासाठी आहे, तर `Skill.mode` हे प्रत्येक कौशल्य स्वतंत्रपणे सक्षम करण्यासाठी आहे.

### प्रत्येक मोड कधी वापरावा

| मोड      | LLM चे वर्तन                                                              | वापराचे प्रकरण                                        |
| -------- | ------------------------------------------------------------------------- | ----------------------------------------------------- |
| `AUTO`   | LLM ला आवश्यक वाटल्यास तो कौशल्य कॉल करू शकतो                             | सर्वसाधारण वापराची कौशल्ये (फाइल वाचन, HTTP विनंत्या) |
| `MANUAL` | LLM कौशल्य कॉल करू शकत नाही; केवळ स्पष्ट `executeSkill` API कॉल ते वापरतो | संवेदनशील ऑपरेशन्स (डेटाबेस लेखन, पेमेंट्स)           |
| `HYBRID` | LLM कौशल्य सुचवू शकतो; वापरकर्त्याने पुष्टी करणे आवश्यक आहे               | दुष्परिणाम असलेली, परंतु धोकादायक नसलेली कौशल्ये      |

### AUTO स्कोअरिंग

`AUTO` मोड सक्रिय असताना, प्रत्येक संभाव्य कौशल्याला विनंतीच्या संदर्भाच्या तुलनेत
`src/lib/skills/injection.ts` मधील `scoreAutoSkill()` द्वारे गुण दिले जातात — ही एक बेरीज-आधारित,
पूर्णांक गुण-प्रणाली आहे (कौशल्याच्या नावाची जुळवणी, नाव/टॅग/वर्णनातील टोकनचे साम्य,
पार्श्वभूमी-कारणाचे संकेत, प्रोव्हायडर-संकेत बोनस/दंड). सर्वाधिक गुण असलेली
`AUTO_MAX_SKILLS = 5` कौशल्ये, ज्यांचा `score >= AUTO_MIN_SCORE = 3` आहे, कॉल करता येणारी
साधने म्हणून अंतःक्षेपित केली जातात; समान गुण असल्यास प्रथम `installCount` आणि नंतर नावानुसार क्रम ठरवला जातो. संपूर्ण गुण-तक्ता
या दस्तऐवजात आधी दिलेल्या [**टूल स्कीमा निर्मिती → AUTO स्कोअरिंग**](#auto-scoring) मध्ये
पाहा; येथे फ्लोट `0.6`-सारखी कोणतीही थ्रेशोल्ड नाही आणि `registry.ts` स्कोअरिंगही नाही.

---

## अंगभूत कौशल्य कॅटलॉग

OmniRoute अंगभूत कौशल्ये (`src/lib/skills/builtins.ts`) च्या क्युरेटेड सेटसह जहाजे. सर्वात सामान्य:

### इतर अंगभूत श्रेणी

| श्रेणी     | कौशल्य                                        | मोड    |
| ---------- | --------------------------------------------- | ------ |
| फाइल I/O   | `file_read`, `file_write`                     | AUTO   |
| HTTP       | `http_request`                                | AUTO   |
| शोधा       | `web_search`                                  | AUTO   |
| कोड एक्झीक | `eval_code` (सँडबॉक्स्ड JavaScript/Python)    | HYBRID |
| प्रणाली    | `execute_command` (सँडबॉक्स्ड CLI अंमलबजावणी) | MANUAL |

### सानुकूल कौशल्य जोडणे

प्लगइन प्रणालीद्वारे सानुकूल कौशल्य कसे जोडावे यासाठी [प्लगइन SDK आणि कौशल्य एकत्रीकरण](./PLUGIN_SDK.md) पहा.

---

## हे देखील पहा

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP साधन नोंदणी आणि ट्रान्सपोर्ट्स
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A कार्य जीवनचक्र आणि कौशल्य प्रेषण
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — वापरकर्त्यांसाठी परिचय
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — विनंती पाइपलाइन आणि घटक नकाशा
- स्रोत: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- चाचण्या: `src/lib/skills/__tests__/integration.test.ts`
