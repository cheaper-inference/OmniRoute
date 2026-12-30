# Skills Framework (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **सत्यको स्रोत:** `src/lib/skills/` र `src/app/api/skills/`

OmniRoute ले एक्स्टेन्सिबल स्किल फ्रेमवर्कलाई उजागर गर्दछ जसले भाषा मोडेलहरू (र अपरेटरहरू) लाई फाइल प्रणालीबाट पुन: प्रयोगयोग्य क्षमताहरू — रचना गर्न दिन्छ र स्यान्डबक्स गरिएको कोड कार्यान्वयन र क्युरेट गरिएको मार्केटप्लेस सीपहरूमा HTTP अनुरोधहरू।

कौशल भनेको कामको संस्करण, योजना-परिभाषित एकाइ हो। OmniRoute आउटबाउन्ड अनुरोधहरूमा उपकरण परिभाषाको रूपमा सीपहरू इन्जेक्ट गर्न सक्छ, मोडेलबाट फिर्ता आउने उपकरण कलहरू अवरोध गर्न सक्छ, मिल्दो ह्यान्डलर चलाउन सक्छ, र, सर्भर-स्वामित्वको उपकरण लुप खोलिएको गैर-स्ट्रिमिङ अनुरोधहरूमा, परिणामलाई मोडेलमा फिर्ता फिड गर्न सक्छ ताकि कुराकानी जारी राख्न सकोस् ( [स्ट्रिमिङ र सर्भर-स्वामित्व भएको उपकरण लुप](#streaming-and-the-server-owned-tool-loop) हेर्नुहोस्)। मोडेलले कार्यान्वयन — उपकरण इन्टरफेस मात्र देख्दैन।

---

## एजेन्ट कौशल बनाम ओम्नी कौशल

OmniRoute सँग दुई फरक तर पूरक कौशल प्रणालीहरू छन्:

| आयाम             | **ओम्नी कौशल** (यो कागजात)                                                  | **एजेन्ट कौशल**                                                                                |
| :--------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| उद्देश्य         | LLM उपकरण इंजेक्शन + स्यान्डबक्स गरिएको कार्यान्वयन                         | पत्ता लगाउन र उपभोग गर्न बाह्य एजेन्टहरूको लागिSKILL.md सूची                                   |
| सत्यको स्रोत     | `src/lib/skills/` + बजार                                                    | `src/lib/agentSkills/` + `skills/` निर्देशिका                                                  |
| रनटाइम मोड       | आउटबाउन्ड अनुरोधहरूमा इन्जेक्सन गरियो, उपकरण-कल घटनाहरूमा कार्यान्वयन गरियो | स्थिर मार्कडाउन सूची + REST/MCP/A2A खोज अन्त्य बिन्दुहरू                                       |
| कसले प्रयोग गर्छ | OmniRoute आफै (कम्बो रूटिङ, इनबाउन्ड LLM कलहरू)                             | बाह्य एजेन्टहरू, MCP ग्राहकहरू, A2A अर्केस्ट्रेटरहरू                                           |
| गणना गर्नुहोस्   | चर (बजार-संचालित)                                                           | 45 क्याटलग प्रविष्टिहरू (23 API + 21 CLI + 1 कन्फिगरेसन)                                       |
| ढाँचा            | उपकरण स्कीमा + ह्यान्डलरको साथ `SkillDefinition`                            | `SKILL.md` frontmatter + मार्कडाउन शरीर                                                        |
| आविष्कार         | `/api/skills/*` REST + `omniroute_skills_*` MCP उपकरणहरू                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP उपकरणहरू + A2A `list-capabilities` |

**ओम्नी कौशल** कार्यान्वयन इन्जिन — हो तिनीहरूले OmniRoute के गर्न सक्छ भनेर परिभाषित गर्दछ जब LLM ले उपकरण बोलाउँछ।

**एजेन्ट कौशल** दस्तावेजीकरण क्याटलग — हो उनीहरूले बाह्य एजेन्टहरूलाई OmniRoute को REST API र CLI कसरी प्रयोग गर्ने भनेर व्याख्या गर्छन्, स्ट्रक्चर्ड SKILL.md फाइलहरू जुन प्रत्यक्ष रूपमा एजेन्ट प्रम्प्टहरूमा फिड गर्न सकिन्छ।

एजेन्ट कौशल सूची, जेनेरेटर, MCP उपकरण, र A2A कौशल को लागी, [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) हेर्नुहोस्।

---

## अवधारणाहरू

### सीप स्रोतहरू

एउटै रजिस्ट्रीमा सीपका तीन स्रोतहरू सहअस्तित्वमा छन्:

1. **बिल्ट-इन कौशल** (`src/lib/skills/builtins.ts`) — OmniRoute सँग पठाइयो। सामान्य केसहरू कभर गर्नुहोस्:
   - `file_read`, `file_write` — प्रति-API-कुञ्जी स्यान्डबक्स कार्यस्थान `<DATA_DIR>/skills/workspaces/<hashed-key>/` अन्तर्गत
   - `http_request` — आउटबाउन्ड HTTP मार्फत `safeOutboundFetch` सँग `guard: "public-only"`
   - क्यासिङको साथ `web_search` — प्लगेबल खोज प्रदायक (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` वा `python` कार्यान्वयन
   - `execute_command` — डकर-स्यान्डबक्स गरिएको शेल आदेश
2. **SkillsMP** ( OmniRoute मार्केटप्लेस) — `https://skillsmp.com/api/v1/skills/search` बाट ल्याइयो। सेटिङहरूमा `skillsmpApiKey` आवश्यक छ।
3. **SkillsSH** (`skills.sh` सामुदायिक क्याटलग) — `https://skills.sh/api/search` बाट ल्याइयो। कुनै प्रमाणीकरण आवश्यक छैन; SKILL.md सामग्री GitHub कच्चा बाट खिचिएको।

एकल "सक्रिय प्रदायक" ले (`src/lib/skills/providerSettings.ts`) बाट ड्यासबोर्ड स्थापना गर्ने क्याटलग नियन्त्रण गर्दछ। यसलाई तल स्विच गर्नुहोस्** सेटिङ्हरू → मेमोरी र सीपहरू** । पूर्वनिर्धारित: `skillsmp`।

### सीप पहिचान

इन-मेमोरी रजिस्ट्री (`src/lib/skills/registry.ts`) मा `name@version` द्वारा सीपहरू कुञ्जी छन्। संस्करण semver (`^\d+\.\d+\.\d+$`) हुनुपर्छ। `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, र सटीक-मिलान अवरोधहरू बुझ्दछ।

### कौशल मोड

प्रत्येक सीपमा रनटाइम मोड हुन्छ जसले इन्जेक्सन गर्दा नियन्त्रण गर्छ:

| मोड    | व्यवहार                                                                    |
| ------ | -------------------------------------------------------------------------- |
| `on`   | सँधै एक उपकरण परिभाषा को रूप मा इंजेक्शन                                   |
| `off`  | कहिल्यै इन्जेक्सन गरिएको छैन, कहिल्यै कार्यान्वयनयोग्य छैन                 |
| `auto` | आगमन अनुरोध विरुद्ध स्कोर; यदि स्कोर ≥ `AUTO_MIN_SCORE` (पूर्वनिर्धारित 3) |

`auto` बजार-स्थापित सीपहरूको लागि पूर्वनिर्धारित हो। `enabled=true` र `mode="off"` सँगसँगै "दर्ता गरिएको तर निष्क्रिय" — लेगेसी स्तम्भ मार्फत `enabled` टगल गर्नुले `mode` पनि बम्प गर्दछ त्यसैले पुराना कोडपाथहरू एकरूप रहन्छन् (`src/app/api/skills/[id]/route.ts`)।

सीपहरू OmniRoute नन-स्ट्रिमिङ चल्ने अनुरोधहरूमा मात्र इन्जेक्ट गरिन्छ, त्यसैले `"stream": true` सँगको अनुरोधले सामान्यतया कुनै पनि मोड प्राप्त गर्दैन। हेर्नुहोस् [स्ट्रिमिङ र सर्भर-स्वामित्वको उपकरण लूप](#streaming-and-the-server-owned-tool-loop) ।

### स्थिति (कार्यान्वयन)

सीप कार्यान्वयनहरू `skill_executions` तालिकामा निम्न स्थितिहरू (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### रजिस्ट्री क्यास

`SkillRegistry` 60-सेकेन्ड TTL क्यास (`registry.ts:14`) भएको सिंगलटन हो। `loadFromDatabase()` idempotent हो र `pendingLoad` मार्फत समवर्ती कलहरू डिड्युप गर्छ। कुनै पनि लेख (`register`/`unregister`/`unregisterById`) ले क्यास अमान्य बनाउँछ। `getSkillVersions(name)` र `resolveVersion(name, constraint)` मार्फत संस्करणहरू हेर्नुहोस्।

### प्रदायक-सचेत इंजेक्शन

`injectSkills()` in `src/lib/skills/injection.ts` प्रविष्टि बिन्दु हो जसले दर्ता गरिएका सीपहरूलाई प्रदायक-विशिष्ट उपकरण परिभाषाहरूमा परिणत गर्दछ:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

उपकरणको नाम `name@version` को रूपमा एन्कोड गरिएको छ त्यसैले ह्यान्डलरले सही संस्करण छान्न सक्छ जब मोडेलले यसलाई फिर्ता बोलाउँछ।

### AUTO स्कोरिङ

जब `mode="auto"`, प्रत्येक उम्मेद्वार कौशल अनुरोध सन्दर्भ विरुद्ध स्कोर गरिन्छ ( `injection.ts` मा`scoreAutoSkill()` ):

| संकेत                                                 | अंक            |
| ----------------------------------------------------- | -------------- |
| कौशल नाम सन्दर्भमा शब्दशः देखिन्छ                     | +6             |
| प्रत्येक नाम टोकन एक सन्दर्भ टोकनसँग मेल खान्छ        | +2             |
| प्रत्येक ट्याग सबस्ट्रिङले सन्दर्भसँग मेल खान्छ       | +3             |
| प्रत्येक विवरण टोकन सन्दर्भसँग मेल खान्छ              | +1             |
| पृष्ठभूमि कारण नाम टोकनसँग मेल खान्छ                  | + 2 प्रति टोकन |
| पृष्ठभूमि कारण ट्यागसँग मेल खान्छ                     | + 2 प्रति टोकन |
| ट्यागहरूमा प्रदायक सङ्केत अनुरोध प्रदायकसँग मेल खान्छ | +2 / −2        |

`score >= AUTO_MIN_SCORE = 3` को साथ शीर्ष `AUTO_MAX_SKILLS = 5` सीपहरू इंजेक्शन गरिन्छ। सम्बन्धहरू `installCount` (desc), त्यसपछि वर्णमाला नाम (`injection.ts:225-235`) द्वारा तोडिएका छन्।

### उपकरण कल अवरोध

`src/lib/skills/interception.ts` मा`handleToolCallExecution()` लाई च्याट ह्यान्डलरले अपस्ट्रीमले उपकरण-कलिङ प्रतिक्रिया फर्काएपछि बोलाएको छ:

1. `extractToolCalls()` ले प्रदायक-विशेष आकारहरू पढ्छ (OpenAI `tool_calls` / प्रतिक्रियाहरू `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)।
2. बिल्ट-इन उपकरण उपनामहरू (जस्तै `omniroute_web_search` → `web_search`) पहिले समाधान गरिन्छ। बिल्ट-इन ह्यान्डलरहरू इनलाइन चल्छन्।
3. अन्य कुनै पनि कुरा `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` मार्फत जान्छ।
4. नतिजाहरूलाई प्रतिक्रियामा विभाजित गरिन्छ: च्याट पूराहरूमा `tool_results` एरे, प्रतिक्रियाहरू API मा `function_call_output` वस्तुहरू, र Anthropic सन्देशहरूमा सादा सहायक पाठ ब्लकहरू, किनकि Anthropic प्रयोगकर्ता सन्देशहरूमा मात्र `tool_result` ब्लकहरू स्वीकार गर्दछ। अपवाद `omniroute_web_search` हो, जुन `server_tool_use` + `web_search_tool_result` जोडी हुन्छ।

कार्यान्वयन सन्दर्भमा`customSkillExecutionEnabled` लाई `false` मा सेट गर्न सकिन्छ केवल निर्मित इन्टरसेप्शन (प्रयोगकर्ता-परिभाषित ह्यान्डलरहरूलाई स्पष्ट रूपमा असक्षम गर्ने अनुरोध मार्गहरूद्वारा प्रयोग गरिन्छ)।

### स्ट्रिमिङ र सर्भर-स्वामित्व उपकरण लूप

सीप र बिल्ट-इन मेमोरी उपकरणहरू OmniRoute गैर-स्ट्रिमिङ (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) चलाउने अनुरोधहरूमा मात्र इन्जेक्ट गरिन्छ। OmniRoute अवरोधक उपकरणले गैर-स्ट्रिमिङ मार्गमा मात्र कल गर्दछ, र स्ट्रिमिङ क्लाइन्टले यसको उपकरणहरू आफैं चलाउँछ, त्यसैले `"stream": true` सँगको अनुरोधले कुनै इन्जेक्टेड उपकरणहरू प्राप्त गर्दैन र कहिल्यै घोषणा नगरेको उपकरण हस्तान्तरण गरिन्छ। अपवाद एक स्ट्रिमिङ प्रतिक्रिया API क्लाइन्ट हो, वा Cursor मा रूट गरिएको Claude क्लाइन्ट हो, जसले `web_search` उपकरण OmniRoute यसको आफ्नै फलब्याकको साथ प्रतिस्थापन गर्दछ: OmniRoute गैर-स्ट्रिमिङ अनुरोध गर्दछ र अन्तिम जवाफलाई SSE (`open-sse/handlers/chatCore.ts`) को रूपमा पुन: प्ले गर्छ, त्यसैले यसले तलको गैर-स्ट्रिमिङ नियमहरू पालना गर्दछ। सीप वा मेमोरी चाहिने स्ट्रिमिङ एजेन्टले `omniroute_skills_*` उपकरणहरू ( [MCP उपकरणहरू](#mcp-tools) हेर्नुहोस्) र `omniroute_memory_*` उपकरणहरूको साथमा MCP मा कल गर्न सक्छ।

गैर-स्ट्रिमिङ अनुरोधमा, मोडेलले इन्जेक्टेड सीपलाई कल गरेपछि के हुन्छ `SERVER_OWNED_TOOL_LOOP_ENABLED` फिचर फ्ल्याग ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) मा निर्भर हुन्छ, जुन पूर्वनिर्धारित रूपमा बन्द हुन्छ:

- **फ्ल्याग अफ (पूर्वनिर्धारित)।** OmniRoute कौशल चलाउँछ र प्रतिक्रियामा परिणाम थप्छ, जस्तै [Tool Call Interception](#tool-call-interception) मा वर्णन गरिएको छ, तर यसले मोडेललाई फेरि कल गर्दैन, त्यसैले मोडेलले कहिल्यै नतिजा देख्दैन। च्याट पूर्णतामा प्रतिक्रिया अझै पनि मोडेलको उपकरण कल (`finish_reason: "tool_calls"`) सँग समाप्त हुन्छ र `tool_results` मा आउटपुट बोक्छ। जारी राख्न, ग्राहकले परिणाम आफैं फिर्ता पठाउनु पर्छ।
- **झण्डा अन गर्नुहोस्।** च्याट कम्प्लीसनहरू (`/v1/chat/completions`) र Anthropic सन्देशहरू (`/v1/messages`), OmniRoute सीप परिणामहरू मोडेलमा फिर्ता पठाउँछ र मोडेलको अर्को जवाफ (`src/lib/skills/serverOwnedToolLoop.ts`) फर्काउँछ। यसले १२०-सेकेन्ड बजेट (`LOOP_BUDGET_MS`) भित्र बढीमा ३ फलो-अप कलहरू (`MAX_FOLLOW_UPS`) गर्छ। लूप चाँडै रोकिन्छ, र प्रतिक्रियाले अहिले सम्म जम्मा भएका सीप परिणामहरू बोक्छ, जब मोडेलले क्लाइन्टले घोषणा गरेको उपकरणलाई पनि कल गर्छ, जब उपकरणको आउटपुट यसको साइज सीमामा पुग्छ, वा जब फलो-अप गणना वा समय बजेट समाप्त हुन्छ।

लुप ती दुई APIs को लागि मात्र चल्छ। यो कहिले पनि स्ट्रिमिङ अनुरोधहरूको लागि वा प्रतिक्रियाहरू API (`/v1/responses`) को लागि चल्दैन, झण्डाले जे भन्छ (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)। यसलाई स्ट्रिमिङ अनुरोधहरूमा चलाउँदै [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) मा ट्र्याक गरिएको छ।

---

## Docker स्यान्डबक्स

अन्तर्निर्मित नभएका कोड पाथहरू (`eval_code`, `execute_command`) `SandboxRunner` (`src/lib/skills/sandbox.ts`) मार्फत Docker भित्र चल्छन्। प्रत्येक कन्टेनर निम्न विकल्पहरूसहित सुरु गरिन्छ:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true हुँदा)
```

पूर्वनिर्धारित मानहरू (`SandboxRunner.DEFAULT_CONFIG`):

| फिल्ड            | पूर्वनिर्धारित  | टिप्पणीहरू                                          |
| ---------------- | --------------- | --------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` मा पठाउनुअघि 1000 ले भाग गरिन्छ            |
| `memoryLimit`    | 256 MB          | कठोर सीमा                                           |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` मार्फत सफ्ट किल           |
| `networkEnabled` | `false`         | `--network none` बन्छ                               |
| `readOnly`       | `true`          | रुट FS पढ्न-मात्र; `/tmp` र `/workspace` tmpfs हुन् |

बन्द गर्नका लागि `SandboxRunner.kill(id)` र `killAll()` उपलब्ध गराइएका छन्; चलिरहेका कन्टेनरहरू `runningContainers: Map<string, ChildProcess>` मा ट्र्याक गरिन्छन्।

### स्यान्डबक्स वातावरण चरहरू

`src/lib/skills/builtins.ts` मा `process.env` मार्फत कन्फिगर गरिएका छन्:

| वातावरण चर                        | पूर्वनिर्धारित   | उद्देश्य                                                                    |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` र `file_write` का लागि सीमा                                     |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` को प्रतिक्रिया बडीका लागि सीमा                               |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | कलरलाई फर्काइने stdout/stderr का लागि सीमा                                  |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | स्यान्डबक्स गरिएका कमान्डहरूको पूर्वनिर्धारित टाइमआउट; अधिकतम 60 s          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | इग्रेसको मुख्य गेट। प्रति-कल अप्ट-इन अनुमति दिन `1` वा `true` सेट गर्नुहोस् |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (तल हेर्नुहोस्)  | Docker इमेजहरूको अल्पविरामद्वारा छुट्याइएको अनुमति-सूची                     |

पूर्वनिर्धारित रूपमा अनुमति दिइएका इमेजहरू: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`। `SKILLS_ALLOWED_SANDBOX_IMAGES` मार्फत गरिएका कुनै पनि थपहरू पूर्वनिर्धारित सूचीसँग मर्ज गरिन्छन्; अज्ञात इमेजहरू `normalizeImage()` द्वारा अस्वीकार गरिन्छन्।

> टिप्पणी: छुट्टै `SKILLS_EXECUTION_TIMEOUT_MS` वातावरण चर छैन। गैर-स्यान्डबक्स ह्यान्डलरको टाइमआउट `SkillExecutor` (`executor.ts:13`) मा 30 s मा हार्ड-कोड गरिएको छ, तर रनटाइममा `skillExecutor.setTimeout(ms)` मार्फत ओभरराइड गर्न सकिन्छ।

### कार्यस्थान पृथकीकरण

`file_read` र `file_write` ले प्रत्येक पाथलाई `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` मा रहेको प्रति-API-key कार्यस्थानको सापेक्ष समाधान गर्छन्। कुनै पनि डिस्क I/O अघि पाथ ट्राभर्सल (`..`) र निषेधित खण्डहरू (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) अस्वीकार गरिन्छन्।

### HTTP सुदृढीकरण

`http_request` (`builtins.ts:257`):

- मेथड अनुमति-सूची: `GET, HEAD, POST, PUT, PATCH, DELETE`
- रोकिएका आउटबाउन्ड हेडरहरू: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- रिडाइरेक्टहरू निष्क्रिय (`allowRedirect: false`)
- `guard: "public-only"` सहित `safeOutboundFetch` मार्फत रुट गरिन्छ (निजी/लुपब्याक दायराहरू रोकिएका छन्)
- प्रतिक्रिया `SKILLS_MAX_HTTP_RESPONSE_BYTES` मा काटिन्छ; क्लाइन्टले `truncated: true` देख्छ

---

## भण्डारण

स्किमा दुईवटा माइग्रेसनमा अवस्थित छ:

- `src/lib/db/migrations/016_create_skills.sql` — आधारभूत `skills` र `skill_executions` तालिकाहरू, जसमा `(api_key_id, name)` र `(skill_id, status, created_at)` मा इन्डेक्सहरू छन्।
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` मा `mode`, `source_provider`, `tags` (JSON), `install_count` थप्छ।

`skill_executions.status` लाई डेटाबेस स्तरमा सीमित गरिएको छ: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`।

---

## REST API

सबै अन्तिम बिन्दुहरू `src/app/api/skills/` अन्तर्गत बस्छन्। व्यवस्थापन अन्त्य बिन्दुहरू (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) आवश्यक छ** व्यवस्थापन प्रमाणीकरण** `requireManagementAuth()` मार्फत। marketplace/install प्रवाहहरूले हल्का `isAuthenticated()` (सत्र वा API कुञ्जी) प्रयोग गर्दछ।

| अन्तिम बिन्दु | विधि | उद्देश्य |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | दर्ता गरिएका सीपहरू सूचीबद्ध गर्नुहोस्। `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, पृष्ठांकन समर्थन गर्दछ |
| `/api/skills/[id]` | PUT | `enabled` वा `mode` अपडेट गर्नुहोस् |
| `/api/skills/[id]` | DELETE | आईडी द्वारा दर्ता रद्द गर्नुहोस् |
| `/api/skills/install` | POST | अनुकूलन कौशल स्थापना गर्नुहोस् (ह्यान्डलर कोड + स्कीमा) |
| `/api/skills/marketplace` | GET | SkillsMP क्याटलग खोज्नुहोस् (जब `q` खाली हुन्छ लोकप्रिय पूर्वनिर्धारितहरू फर्काउँछ) |
| `/api/skills/marketplace/install` | POST | SkillsMP कौशल स्थापना गर्नुहोस् (सक्रिय प्रदायक = `skillsmp` आवश्यक छ) |
| `/api/skills/skillssh` | GET | skills.sh क्याटलग खोज्नुहोस् (`?q=&limit=`, 100 मा क्याप गरिएको) |
| `/api/skills/skillssh/install` | POST | skills.sh कौशल स्थापना गर्नुहोस् (सक्रिय प्रदायक = `skillssh` आवश्यक छ) |
| `/api/skills/executions` | GET | पृष्ठांकन गरिएको कार्यान्वयन इतिहास (`?apiKeyId=`) |
| `/api/skills/executions` | POST | एक दर्ता कौशल तदर्थ कार्यान्वयन गर्नुहोस् |

`POST /api/skills/executions` अन्तिम बिन्दुले `settings.skillsEnabled === false` (`executor.ts:42-45`) को साथ `{ error: "Skills execution is disabled..." }` HTTP `503` फर्काउँछ। अपरेटरहरूले मास्टर स्विच बाट फ्लिप गर्न सक्छन्** सेटिङहरू → AI** ।

### उदाहरण: अनुकूलन कौशल स्थापना गर्नुहोस्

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

`handlerCode` स्ट्रिङ a हो** ह्यान्डलर नाम खोज** — कार्यान्वयन योग्य कोड छैन। कार्यकारीले यसलाई `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) मार्फत नक्सा गर्छ। मार्केटप्लेसले `SKILL.md` पाठलाई यस फिल्डमा भण्डारण गर्दछ: मोडेलले यस्तो उपकरणलाई कल गर्दा, OmniRoute उक्त पाठलाई उपकरणको परिणामको रूपमा 32,000 क्यारेक्टरहरू सम्म र यसलाई काटिएको बेला सूचनाको साथ फर्काउँछ। स्वेच्छाचारी प्रयोगकर्ता-आपूर्ति स्रोत eval'd छैन, र बजार बाट कुनै कोड कार्यान्वयन गरिएको छैन।

---

## MCP उपकरणहरू

चारवटा MCP उपकरणले कौशल सतहलाई र्याप गर्छन् (`open-sse/mcp-server/tools/skillTools.ts`)। MCP सर्भर सुरु हुँदा तिनीहरू स्वतः दर्ता हुन्छन्।

| उपकरण                         | विवरण                                                             |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | कौशलहरूको सूची; वैकल्पिक फिल्टरहरू: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | `skillId` द्वारा कुनै कौशल सक्षम/अक्षम गर्नुहोस्                  |
| `omniroute_skills_execute`    | इनपुट पेलोडसहित कुनै कौशल कार्यान्वयन गर्नुहोस्                   |
| `omniroute_skills_executions` | हालैको कार्यान्वयन इतिहास (पूर्वनिर्धारित 50, अधिकतम 100)         |

ट्रान्सपोर्ट सेटअप र स्कोप निर्धारणहरूका लागि [MCP-SERVER.md](./MCP-SERVER.md) हेर्नुहोस्।

---

## नयाँ निर्मित कौशल थप्दै

1. **ह्यान्डलर परिभाषित गर्नुहोस्** `src/lib/skills/builtins.ts` मा। हस्ताक्षर: `(input, { apiKeyId, sessionId }) => Promise<output>`।
2. **Sandboxed कोड पथ?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` कल गर्नुहोस्। अनुमति सूची विरुद्ध `normalizeImage()` प्रयोग गर्नुहोस्।
3. **फाइल प्रणाली मार्ग?** डिस्क छुनु अघि सधैं `resolveWorkspacePath(input, context)` मार्फत जानुहोस्।
4. **नेटवर्क कल?** `guard: "public-only"` सँग `safeOutboundFetch` प्रयोग गर्नुहोस्; `sanitizeHeaders()` मार्फत हेडरहरू सेनिटाइज गर्नुहोस्।
5. **दर्ता गर्नुहोस्** `builtinSkills` मा प्रविष्टि थपेर।
6. **तार निर्मित उपकरण उपनाम** (वैकल्पिक) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) मा यदि अपस्ट्रिम मोडेलले फरक नाम निकाल्छ भने।
7. **परीक्षणहरू** `src/lib/skills/__tests__/` (Vitest) मा।

---

## अनुकूलन (अन्तर्निर्मित नभएको) कौशल थप्ने

1. प्रक्रिया सुरु हुँदा ह्यान्डलर दर्ता गर्नुहोस्:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install` मार्फत कौशल घुसाउनुहोस् (`handlerCode` फिल्ड दर्ता गरिएको ह्यान्डलर नामसँग मिल्नुपर्छ)।
3. `PUT /api/skills/[id]` मार्फत `mode` लाई `on` वा `auto` मा बदल्नुहोस्।

---

## सञ्चालनसम्बन्धी सुझावहरू

- **मुख्य स्विच:** `settings.skillsEnabled = false` ले सबै कार्यान्वयन रोक्छ र `/api/skills/executions` मा HTTP `503` फर्काउँछ। रजिस्ट्री लोड हुन जारी रहन्छ।
- **बाह्य निर्गमन बन्द गर्नुहोस्:** पूर्ण रूपमा एयर-ग्याप गरिएको स्यान्डबक्सिङका लागि `SKILLS_SANDBOX_NETWORK_ENABLED` सेट नगरी राख्नुहोस् (पूर्वनिर्धारित)। प्रत्येक कलको `networkEnabled: true` लाई अझै पनि मुख्य गेट आवश्यक पर्छ।
- **विशिष्ट इमेजहरूलाई अनुमति दिनुहोस्:** अनुमति सूची विस्तार गर्न `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` सेट गर्नुहोस्।
- **कार्यान्वयनहरूको अडिट गर्नुहोस्:** `/dashboard/skills/executions` र `omniroute_skills_executions` दुवैले `skill_executions` क्वेरी गर्छन्। सफल रनहरूमा `durationMs` समावेश हुन्छ; असफलताहरूमा `errorMessage` समावेश हुन्छ।
- **क्यास अमान्यकरण:** म्यानुअल DB सम्पादनपछि `skillRegistry.invalidateCache()` कल गर्नुहोस्; अन्यथा 60 s पर्खनुहोस्।
- **बेनामी कार्यस्थान:** `apiKeyId` खाली हुँदा, सबै कलहरू एउटै `"anonymous"` कार्यस्थानमा ह्यास हुन्छन् — साझेदारी-सचेत कोडले सधैँ वास्तविक कुञ्जी पठाउनुपर्छ।

---

## कार्यान्वयन जीवनचक्र (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) a हो** सिंगलटन** जसले हरेक सीप आह्वान व्यवस्थापन गर्दछ। डिबगिङ टाइमआउट, पुन: प्रयास, र कार्यान्वयन अवस्थाको लागि यसको जीवनचक्र बुझ्न महत्त्वपूर्ण छ।

### 5-चरण जीवनचक्र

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

### पूर्वनिर्धारित कन्फिगरेसन

| सेटिङ     | पूर्वनिर्धारित | मार्फत कन्फिगर योग्य           |
| --------- | -------------- | ------------------------------ |
| `timeout` | `30000` (30s)  | `skillExecutor.setTimeout(ms)` |

> **महत्त्वपूर्ण** : निर्वाहक एक सिंगलटन — कलिङ `setTimeout()` हो जसले विश्वव्यापी रूपमा सबै पछिका आह्वानहरूलाई असर गर्छ। प्रति कौशल टाइमआउटहरू हाल समर्थित छैनन्; यदि तपाईंलाई प्रति कौशल फरक टाइमआउटहरू चाहिन्छ भने, अलग प्रक्रियाहरू पेश गर्नुहोस् वा कार्यकारीलाई फोर्क गर्नुहोस्।

### स्थिति मानहरू

`src/lib/skills/types.ts` बाट:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **नोट** : `TIMEOUT` स्थिति enum मा परिभाषित गरिएको छ तर छ** वास्तवमा DB लाई लेखिएको छैन** हालको कार्यकारी कार्यान्वयन द्वारा — टाइमआउट सतह `ERROR` को रूपमा सन्देश `"Skill execution timed out"` सँग। स्थिति enum भविष्य प्रयोगको लागि आरक्षित छ।

### कार्यान्वयन निरीक्षण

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

### व्यवहार पुन: प्रयास गर्नुहोस्

कार्यकारीले पुन: प्रयास गर्दैन। यसको `execute()` विधिले एकल प्रयास गर्छ। `maxRetries` अझै पनि कौशल कन्फिगरेसनको क्षेत्र हो ( `src/lib/skills/schemas.ts` मा`SkillConfigSchema`, पूर्वनिर्धारित `3`), तर कार्यकारीले यसलाई पढ्दैन।

अहिलेको लागि, पुन: प्रयासहरू कौशल ह्यान्डलर भित्र लागू गरिनु पर्छ। बिल्ट-इन सीपहरू कार्यान्वयनकर्ता विरुद्ध दर्ता गरिन्छ (जस्तै `registerBuiltinSkills(executor)`); तपाईले दर्ता गर्नुहुने जुनसुकै ह्यान्डलरले आफ्नै पुन: प्रयास लुप र्‍याप गर्न सक्छ:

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

## SkillMode को विस्तृत विवरण

`SkillMode` enum (`src/lib/skills/types.ts`) ले सीपहरू **कहिले र कसरी** आह्वान गरिन्छन् भन्ने नियन्त्रण गर्छ:

```ts
enum SkillMode {
  AUTO = "auto", // सीप कहिले कल गर्ने भन्ने निर्णय LLM ले गर्छ
  MANUAL = "manual", // प्रयोगकर्ताको स्पष्ट अनुरोधद्वारा मात्र आह्वान गरिन्छ
  HYBRID = "hybrid", // AUTO स्कोरिङ + म्यानुअल ओभरराइड
}
```

> **टिप्पणी**: कोडबेसले `SkillMode` (AUTO/MANUAL/HYBRID) परिभाषित गर्छ, जबकि `Skill.mode` फिल्डले फरक संरचना (`"on" | "off" | "auto"`) प्रयोग गर्छ। यी सम्बन्धित छन् तर समान होइनन् — `SkillMode` एक्जिक्युटर नीतिका लागि हो भने `Skill.mode` प्रत्येक सीपको सक्रियताका लागि हो।

### प्रत्येक मोड कहिले प्रयोग गर्ने

| मोड      | LLM को व्यवहार                                                                    | प्रयोगको अवस्था                                       |
| -------- | --------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `AUTO`   | LLM ले आवश्यक ठानेमा सीप कल गर्न सक्छ                                             | सामान्य प्रयोजनका सीपहरू (फाइल पढ्ने, HTTP अनुरोधहरू) |
| `MANUAL` | LLM ले सीप कल गर्न सक्दैन; स्पष्ट `executeSkill` API कलले मात्र यसलाई आह्वान गर्छ | संवेदनशील कार्यहरू (डेटाबेस लेखन, भुक्तानीहरू)        |
| `HYBRID` | LLM ले सीप सुझाव दिन सक्छ; प्रयोगकर्ताले पुष्टि गर्नुपर्छ                         | साइड इफेक्ट भएका तर खतरनाक नभएका सीपहरू               |

### AUTO स्कोरिङ

`AUTO` मोड सक्रिय हुँदा, प्रत्येक सम्भावित सीपलाई अनुरोधको सन्दर्भसँग तुलना गरी
`src/lib/skills/injection.ts` मा रहेको `scoreAutoSkill()` द्वारा स्कोर गरिन्छ — यो एक योगात्मक,
पूर्णाङ्क अङ्क प्रणाली हो (सीपको नाम मिलान, नाम/ट्याग/विवरण टोकन ओभरल्याप,
पृष्ठभूमि-कारण सङ्केतहरू, प्रदायक-सङ्केत बोनस/दण्ड)। `score >= AUTO_MIN_SCORE = 3` भएका शीर्ष
`AUTO_MAX_SKILLS = 5` सीपहरूलाई कल गर्न मिल्ने उपकरणका रूपमा इन्जेक्ट गरिन्छ,
बराबरी हुँदा पहिले `installCount` र त्यसपछि नामका आधारमा क्रम निर्धारण गरिन्छ। पूर्ण अङ्क तालिका यस
कागजातमा पहिले रहेको [**उपकरण स्किमा उत्पादन → AUTO स्कोरिङ**](#auto-scoring) मा
हेर्नुहोस्; यहाँ फ्लोट `0.6`-शैलीको थ्रेसहोल्ड र `registry.ts` स्कोरिङ छैन।

---

## बिल्ट-इन कौशल सूची

OmniRoute बिल्ट-इन सीपहरू (`src/lib/skills/builtins.ts`) को क्युरेट गरिएको सेटको साथ जहाजहरू। सबै भन्दा साधारण:

### अन्य बिल्ट-इन कोटीहरू

| श्रेणी     | सीपहरू                                             | मोड    |
| ---------- | -------------------------------------------------- | ------ |
| फाइल I/O   | `file_read`, `file_write`                          | AUTO   |
| HTTP       | `http_request`                                     | AUTO   |
| खोज्नुहोस् | `web_search`                                       | AUTO   |
| कोड Exec   | `eval_code` (स्यान्डबक्स गरिएको JavaScript/Python) | HYBRID |
| प्रणाली    | `execute_command` (sandboxed CLI कार्यान्वयन)      | MANUAL |

### अनुकूलन कौशल थप्दै

प्लगइन प्रणाली मार्फत आफू अनुकूल कौशल कसरी थप्ने भनेर [प्लगइन SDK र कौशल एकीकरण](./PLUGIN_SDK.md) हेर्नुहोस्।

---

## यो पनि हेर्नुहोस्

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP उपकरण दर्ता र ट्रान्सपोर्टहरू
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A कार्य जीवनचक्र र सीप प्रेषण
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — प्रयोगकर्ता-केन्द्रित परिचय
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — अनुरोध पाइपलाइन र कम्पोनेन्ट नक्सा
- स्रोत: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- परीक्षणहरू: `src/lib/skills/__tests__/integration.test.ts`
