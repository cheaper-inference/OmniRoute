# Skills Framework (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **সত্যের উত্স:** `src/lib/skills/` এবং `src/app/api/skills/`

OmniRoute একটি এক্সটেনসিবল স্কিল ফ্রেমওয়ার্ক প্রকাশ করে যা ভাষা মডেলগুলিকে (এবং অপারেটরদের) ফাইল সিস্টেম রিডস থেকে — এবং স্যান্ডবক্সড কোড এক্সিকিউশন এবং কিউরেটেড মার্কেটপ্লেস দক্ষতার জন্য HTTP অনুরোধগুলি রচনা করতে দেয়৷

একটি দক্ষতা হল কাজের একটি সংস্করণ, স্কিমা-সংজ্ঞায়িত একক। OmniRoute আউটবাউন্ড অনুরোধগুলিতে টুলের সংজ্ঞা হিসাবে দক্ষতা ইনজেক্ট করতে পারে, মডেল থেকে ফিরে আসা টুল কলগুলিকে ইন্টারসেপ্ট করতে পারে, ম্যাচিং হ্যান্ডলার চালাতে পারে এবং সার্ভার-মালিকানাধীন টুল লুপ চালু থাকা অবস্থায় নন-স্ট্রিমিং অনুরোধে, ফলাফলটি মডেলে ফেরত দিতে পারে যাতে কথোপকথন চলতে পারে ( [স্ট্রিমিং এবং সার্ভার-মালিকানাধীন টুল লুপ](#streaming-and-the-server-owned-tool-loop) দেখুন)। মডেলটি কখনই বাস্তবায়ন — শুধুমাত্র টুল ইন্টারফেস দেখে না।

---

## এজেন্ট স্কিল বনাম ওমনি স্কিল

OmniRoute দুটি স্বতন্ত্র কিন্তু পরিপূরক দক্ষতা সিস্টেম রয়েছে:

| মাত্রা         | **ওমনি দক্ষতা** (এই ডক)                                            | **এজেন্ট দক্ষতা**                                                                     |
| :------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| উদ্দেশ্য       | LLM টুল ইনজেকশন + স্যান্ডবক্সড এক্সিকিউশন                          | SKILL.md ক্যাটালগ বহিরাগত এজেন্টদের আবিষ্কার এবং ব্যবহার করার জন্য                    |
| সত্যের উৎস     | `src/lib/skills/` + মার্কেটপ্লেস                                   | `src/lib/agentSkills/` + `skills/` ডিরেক্টরি                                          |
| রানটাইম মোড    | আউটবাউন্ড অনুরোধে ইনজেক্ট করা, টুল-কল ইভেন্টগুলিতে কার্যকর করা হয় | স্ট্যাটিক মার্কডাউন ক্যাটালগ + REST/MCP/A2A আবিষ্কারের শেষ পয়েন্ট                    |
| কে ব্যবহার করে | OmniRoute নিজেই (কম্বো রাউটিং, অন্তর্মুখী LLM কল)                  | বহিরাগত এজেন্ট, MCP ক্লায়েন্ট, A2A অর্কেস্ট্রেটর                                     |
| গণনা           | পরিবর্তনশীল (বাজার-চালিত)                                          | 45টি ক্যাটালগ এন্ট্রি (23 API + 21 CLI + 1 কনফিগারেশন)                                |
| বিন্যাস        | টুল স্কিমা + হ্যান্ডলার সহ `SkillDefinition`                       | `SKILL.md` ফ্রন্টম্যাটার + মার্কডাউন বডি                                              |
| আবিষ্কার       | `/api/skills/*` REST + `omniroute_skills_*` MCP                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**ওমনি দক্ষতা** এক্সিকিউশন ইঞ্জিন — তারা সংজ্ঞায়িত করে যে OmniRoute _can করতে_ যখন একটি LLM একটি টুল আনে।

**এজেন্ট দক্ষতা** ডকুমেন্টেশন ক্যাটালগ — তারা বহিরাগত এজেন্টদের ব্যাখ্যা করে _কিভাবে ব্যবহার করতে হয়_ OmniRoute এর REST API এবং CLI, কাঠামোবদ্ধ SKILL.md ফাইল সহ যা সরাসরি এজেন্ট প্রম্পটে খাওয়ানো যেতে পারে।

এজেন্ট দক্ষতা ক্যাটালগ, জেনারেটর, MCP টুলস এবং A2A দক্ষতার জন্য, [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) দেখুন।

---

## ধারণা

### দক্ষতার উৎস

দক্ষতার তিনটি উৎস একই রেজিস্ট্রিতে সহাবস্থান করে:

1. **অন্তর্নির্মিত দক্ষতা** (`src/lib/skills/builtins.ts`) — OmniRoute দিয়ে পাঠানো হয়েছে। সাধারণ ক্ষেত্রে কভার করুন:
   - `file_read`, `file_write` — প্রতি-API-কী স্যান্ডবক্স ওয়ার্কস্পেস `<DATA_DIR>/skills/workspaces/<hashed-key>/` এর অধীনে
   - `guard: "public-only"` দিয়ে `safeOutboundFetch` এর মাধ্যমে`http_request` — আউটবাউন্ড HTTP
   - ক্যাশিং সহ `web_search` — প্লাগযোগ্য অনুসন্ধান প্রদানকারী (`executeWebSearch`)
   - `eval_code` — ডকার-স্যান্ডবক্সড `node` বা `python` সম্পাদন
   - `execute_command` — ডকার-স্যান্ডবক্সড শেল কমান্ড
2. **SkillsMP** ( OmniRoute মার্কেটপ্লেস) — `https://skillsmp.com/api/v1/skills/search` থেকে আনা হয়েছে। সেটিংসে `skillsmpApiKey` প্রয়োজন।
3. **SkillsSH** (`skills.sh` কমিউনিটি ক্যাটালগ) `https://skills.sh/api/search` থেকে — আনা হয়েছে। কোন প্রমাণের প্রয়োজন নেই; SKILL.md বিষয়বস্তু GitHub কাঁচা থেকে টানা।

একটি একক "সক্রিয় প্রদানকারী" নিয়ন্ত্রণ করে কোন ক্যাটালগটি ড্যাশবোর্ড (`src/lib/skills/providerSettings.ts`) থেকে ইনস্টল করবে। এটি অধীনে সুইচ** সেটিংস → মেমরি এবং দক্ষতা** . ডিফল্ট: `skillsmp`।

### দক্ষতার পরিচয়

ইন-মেমরি রেজিস্ট্রিতে (`src/lib/skills/registry.ts`) দক্ষতা `name@version` দ্বারা চাবিকাঠি করা হয়। সংস্করণ অবশ্যই সেমভার (`^\d+\.\d+\.\d+$`) হতে হবে। `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, এবং সঠিক মিলের সীমাবদ্ধতা বোঝে৷

### দক্ষতা মোড

প্রতিটি দক্ষতার একটি রানটাইম মোড থাকে যা নিয়ন্ত্রণ করে যখন এটি ইনজেকশন করা হয়:

| মোড    | আচরণ                                                                                             |
| ------ | ------------------------------------------------------------------------------------------------ |
| `on`   | সর্বদা একটি টুল সংজ্ঞা হিসাবে ইনজেকশনের                                                          |
| `off`  | কখনও ইনজেকশন দেওয়া হয় না, কখনও কার্যকর করা যায় না                                             |
| `auto` | ইনকামিং অনুরোধের বিরুদ্ধে স্কোর করা; স্কোর ≥ `AUTO_MIN_SCORE` হলেই ইনজেকশন দেওয়া হয় (ডিফল্ট 3) |

`auto` হল মার্কেটপ্লেস-ইনস্টল করা দক্ষতার জন্য ডিফল্ট। `enabled=true` এবং `mode="off"` একসাথে মানে "নিবন্ধিত কিন্তু নিষ্ক্রিয়" — টগল করা `enabled` লিগ্যাসি কলামের মাধ্যমেও `mode` বাধা দেয় যাতে পুরানো কোডপাথগুলি সামঞ্জস্যপূর্ণ থাকে (`src/app/api/skills/[id]/route.ts`)।

দক্ষতাগুলি শুধুমাত্র সেই অনুরোধে ইনজেক্ট করা হয় যেগুলি OmniRoute নন-স্ট্রিমিং চালায়, তাই `"stream": true` সাথে একটি অনুরোধ সাধারণত কিছুই পায় না, মোড যাই হোক না কেন। [স্ট্রিমিং এবং সার্ভার-মালিকানাধীন টুল লুপ](#streaming-and-the-server-owned-tool-loop) দেখুন।

### অবস্থা (মৃত্যুদণ্ড)

স্কিল এক্সিকিউশনগুলি `skill_executions` টেবিলে নিম্নলিখিত স্ট্যাটাস সহ ট্র্যাক করা হয় (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### রেজিস্ট্রি ক্যাশে

`SkillRegistry` হল একটি সিঙ্গলটন যার একটি 60-সেকেন্ডের TTL ক্যাশে (`registry.ts:14`)। `loadFromDatabase()` হল idempotent এবং `pendingLoad` এর মাধ্যমে সমসাময়িক কল ডিডুপ করে। যে কোনো লেখা (`register`/`unregister`/`unregisterById`) ক্যাশে অকার্যকর করে। `getSkillVersions(name)` এবং `resolveVersion(name, constraint)` এর মাধ্যমে সংস্করণগুলি দেখুন।

### প্রদানকারী-সচেতন ইনজেকশন

`src/lib/skills/injection.ts` এ `injectSkills()` হল একটি এন্ট্রি পয়েন্ট যা নিবন্ধিত দক্ষতাকে প্রদানকারী-নির্দিষ্ট টুল সংজ্ঞায় পরিণত করে:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

টুলের নামটি `name@version` হিসাবে এনকোড করা হয়েছে যাতে মডেলটি এটিকে কল করলে হ্যান্ডলার সঠিক সংস্করণটি বেছে নিতে পারে।

### AUTO স্কোরিং

যখন `mode="auto"`, প্রতিটি প্রার্থীর দক্ষতা অনুরোধের প্রেক্ষাপটের বিপরীতে স্কোর করা হয় (`scoreAutoSkill()` তে `injection.ts`):

| সংকেত                                                       | পয়েন্ট        |
| ----------------------------------------------------------- | -------------- |
| দক্ষতার নামটি প্রেক্ষাপটে মৌখিকভাবে উপস্থিত হয়             | +6             |
| প্রতিটি নামের টোকেন একটি প্রসঙ্গ টোকেনের সাথে মেলে          | +2             |
| প্রতিটি ট্যাগ সাবস্ট্রিং প্রসঙ্গের সাথে মেলে                | +3             |
| প্রতিটি বর্ণনা টোকেন প্রসঙ্গের সাথে মেলে                    | +1             |
| পটভূমির কারণ একটি নামের টোকেনের সাথে মেলে                   | টোকেন প্রতি+ 2 |
| পটভূমির কারণ একটি ট্যাগের সাথে মেলে                         | টোকেন প্রতি+ 2 |
| ট্যাগগুলিতে প্রদানকারীর ইঙ্গিত অনুরোধ প্রদানকারীর সাথে মেলে | +2 / −2        |

`score >= AUTO_MIN_SCORE = 3` এর সাথে শীর্ষ `AUTO_MAX_SKILLS = 5` দক্ষতা ইনজেকশন করা হয়। বন্ধন `installCount` (desc), তারপর বর্ণানুক্রমিক নাম (`injection.ts:225-235`) দ্বারা ভাঙ্গা হয়।

### টুল কল ইন্টারসেপশন

আপস্ট্রিম একটি টুল-কলিং প্রতিক্রিয়া প্রদান করার পরে `src/lib/skills/interception.ts` এ `handleToolCallExecution()` চ্যাট হ্যান্ডলার দ্বারা আহ্বান করা হয়:

1. `extractToolCalls()` প্রদানকারী-নির্দিষ্ট আকারগুলি পড়ে (OpenAI `tool_calls` / প্রতিক্রিয়া `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)।
2. অন্তর্নির্মিত টুল উপনাম (যেমন `omniroute_web_search` → `web_search`) প্রথমে সমাধান করা হয়। অন্তর্নির্মিত হ্যান্ডলারগুলি ইনলাইনে চলে।
3. অন্য কিছু `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` মাধ্যমে রুট.
4. ফলাফলগুলি আবার প্রতিক্রিয়াতে বিভক্ত করা হয়েছে: চ্যাট সমাপ্তিতে একটি `tool_results` অ্যারে, প্রতিক্রিয়া API এ `function_call_output` আইটেম এবং Anthropic বার্তাগুলিতে প্লেইন সহকারী পাঠ্য ব্লক, কারণ Anthropic শুধুমাত্র ব্যবহারকারীর বার্তাগুলিতে `tool_result` ব্লকগুলি গ্রহণ করে৷ ব্যতিক্রম হল `omniroute_web_search`, যা একটি `server_tool_use` + `web_search_tool_result` পেয়ারে পরিণত হয়।

এক্সিকিউশন প্রেক্ষাপটে`customSkillExecutionEnabled` শুধুমাত্র বিল্ট-ইন ইন্টারসেপশনের অনুমতি দেওয়ার জন্য `false` তে সেট করা যেতে পারে (অনুরোধ পাথ দ্বারা ব্যবহৃত হয় যা স্পষ্টভাবে ব্যবহারকারী-সংজ্ঞায়িত হ্যান্ডলারদের অক্ষম করে)।

### স্ট্রিমিং এবং সার্ভার-মালিকানাধীন টুল লুপ

দক্ষতা এবং অন্তর্নির্মিত মেমরি টুল শুধুমাত্র অনুরোধে ইনজেকশন করা হয় যে OmniRoute নন-স্ট্রিমিং চালায় (`open-sse/handlers/chatCore/memorySkillsInjection.ts`)। OmniRoute শুধুমাত্র নন-স্ট্রিমিং পাথে কল ইন্টারসেপ্ট করে, এবং একটি স্ট্রিমিং ক্লায়েন্ট নিজেই তার টুলগুলি চালায়, তাই `"stream": true` সাথে একটি অনুরোধ কোনও ইনজেকশন করা টুল পায় না এবং কখনও এমন কোনও টুল হস্তান্তর করা হয় না যা এটি ঘোষণা করেনি। ব্যতিক্রম হল একটি স্ট্রিমিং রেসপন্স API ক্লায়েন্ট, অথবা একটি Claude ক্লায়েন্ট যা Cursor এ রুট করা হয়েছে, যেটি ঘোষণা করে একটি `web_search` টুল OmniRoute তার নিজস্ব ফলব্যাক দিয়ে প্রতিস্থাপন করে: OmniRoute সেই অনুরোধটি নন-স্ট্রিমিং চালায় এবং চূড়ান্ত উত্তরটিকে SSE (`open-sse/handlers/chatCore.ts`) হিসাবে পুনরায় প্লে করে, তাই এটি নীচের নন-স্ট্রিমিং নিয়মগুলি অনুসরণ করে। একটি স্ট্রিমিং এজেন্ট যার দক্ষতা বা মেমরির প্রয়োজন তারা `omniroute_skills_*` টুলস ( [MCP টুলস](#mcp-tools) দেখুন) এবং `omniroute_memory_*` টুলের সাহায্যে তাদের MCP এ কল করতে পারে।

একটি নন-স্ট্রিমিং অনুরোধে, মডেলটি একটি ইনজেক্টেড স্কিল কল করার পরে কী হবে তা নির্ভর করে `SERVER_OWNED_TOOL_LOOP_ENABLED` বৈশিষ্ট্য পতাকা ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), যা ডিফল্টরূপে বন্ধ থাকে:

- **ফ্ল্যাগ অফ (ডিফল্ট)।** OmniRoute দক্ষতা চালায় এবং প্রতিক্রিয়াতে ফলাফল যোগ করে, যেমন [টুল কল ইন্টারসেপশনে](#tool-call-interception) বর্ণিত হয়েছে, কিন্তু এটি আবার মডেলটিকে কল করে না, তাই মডেলটি কখনই ফলাফল দেখতে পায় না। চ্যাট সমাপ্তিতে প্রতিক্রিয়া এখনও মডেলের টুল কল (`finish_reason: "tool_calls"`) দিয়ে শেষ হয় এবং `tool_results` এ আউটপুট বহন করে। চালিয়ে যাওয়ার জন্য, ক্লায়েন্টকে নিজেই ফলাফলটি ফেরত পাঠাতে হবে।
- **পতাকা চালু করুন।** চ্যাট সমাপ্তির জন্য (`/v1/chat/completions`) এবং Anthropic বার্তা (`/v1/messages`), OmniRoute দক্ষতার ফলাফলগুলিকে মডেলে ফেরত পাঠায় এবং মডেলের পরবর্তী উত্তর (`src/lib/skills/serverOwnedToolLoop.ts`) ফেরত দেয়। এটি 120-সেকেন্ডের বাজেটের মধ্যে (`LOOP_BUDGET_MS`) সর্বাধিক 3টি ফলো-আপ কল (`MAX_FOLLOW_UPS`) করে। লুপ তাড়াতাড়ি বন্ধ হয়ে যায়, এবং প্রতিক্রিয়াটি এখন পর্যন্ত সংগৃহীত দক্ষতার ফলাফল বহন করে, যখন মডেলটি ক্লায়েন্ট ঘোষিত একটি টুলকেও কল করে, যখন টুলের আউটপুট তার আকারের সীমায় পৌঁছে যায়, অথবা যখন ফলো-আপ গণনা বা সময় বাজেট ফুরিয়ে যায়।

লুপ শুধুমাত্র ঐ দুই APIs এর জন্য চলে। এটি কখনই স্ট্রিমিং রিকোয়েস্টের জন্য বা রেসপন্স API (`/v1/responses`) এর জন্য চলে না, পতাকা (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`) যাই বলুক না কেন। স্ট্রিমিং অনুরোধে এটি চালানো [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) এ ট্র্যাক করা হয়।

---

## Docker স্যান্ডবক্স

নন-বিল্টইন কোড পাথগুলো (`eval_code`, `execute_command`) `SandboxRunner` (`src/lib/skills/sandbox.ts`)-এর মাধ্যমে Docker-এর ভেতরে চলে। প্রতিটি কন্টেইনার নিম্নলিখিত অপশনসহ চালু করা হয়:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (যখন readOnly=true)
```

ডিফল্ট মান (`SandboxRunner.DEFAULT_CONFIG`):

| ফিল্ড            | ডিফল্ট          | নোট                                                |
| ---------------- | --------------- | -------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus`-এ পাঠানোর আগে 1000 দিয়ে ভাগ করা হয়      |
| `memoryLimit`    | 256 MB          | হার্ড লিমিট                                        |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill`-এর মাধ্যমে সফট কিল       |
| `networkEnabled` | `false`         | `--network none`-এ রূপান্তরিত হয়                  |
| `readOnly`       | `true`          | রুট FS রিড-অনলি; `/tmp` এবং `/workspace` হলো tmpfs |

শাটডাউনের জন্য `SandboxRunner.kill(id)` এবং `killAll()` উন্মুক্ত রাখা হয়েছে; চলমান কন্টেইনারগুলো `runningContainers: Map<string, ChildProcess>`-এ ট্র্যাক করা হয়।

### স্যান্ডবক্স এনভায়রনমেন্ট ভেরিয়েবল

`src/lib/skills/builtins.ts`-এ `process.env`-এর মাধ্যমে কনফিগার করা হয়:

| এনভায়রনমেন্ট ভেরিয়েবল           | ডিফল্ট           | উদ্দেশ্য                                                                    |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` এবং `file_write`-এর সীমা                                        |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` রেসপন্স বডির সীমা                                            |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | কলারের কাছে ফেরত দেওয়া stdout/stderr-এর সীমা                               |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | স্যান্ডবক্সড কমান্ডের ডিফল্ট টাইমআউট; সর্বোচ্চ 60 s                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | ইগ্রেসের মাস্টার গেট। প্রতি-কলে অপ্ট-ইন অনুমোদন করতে `1` বা `true` সেট করুন |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (নিচে দেখুন)     | কমা দিয়ে পৃথক করা Docker ইমেজের অ্যালাওলিস্ট                               |

ডিফল্ট অনুমোদিত ইমেজ: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`। `SKILLS_ALLOWED_SANDBOX_IMAGES`-এর মাধ্যমে যোগ করা যেকোনো ইমেজ ডিফল্টগুলোর সঙ্গে মার্জ করা হয়; অজানা ইমেজ `normalizeImage()` দ্বারা প্রত্যাখ্যান করা হয়।

> নোট: আলাদা কোনো `SKILLS_EXECUTION_TIMEOUT_MS` এনভায়রনমেন্ট ভেরিয়েবল নেই। নন-স্যান্ডবক্স হ্যান্ডলারের টাইমআউট `SkillExecutor` (`executor.ts:13`)-এ 30 s হিসেবে হার্ড-কোড করা, তবে রানটাইমে `skillExecutor.setTimeout(ms)`-এর মাধ্যমে এটি ওভাররাইড করা যায়।

### ওয়ার্কস্পেস আইসোলেশন

`file_read` এবং `file_write` প্রতিটি পাথকে `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`-এ থাকা প্রতি-API-কির জন্য নির্ধারিত ওয়ার্কস্পেসের সাপেক্ষে রিজলভ করে। যেকোনো ডিস্ক I/O-এর আগে পাথ ট্রাভার্সাল (`..`) এবং নিষিদ্ধ সেগমেন্ট (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) প্রত্যাখ্যান করা হয়।

### HTTP হার্ডেনিং

`http_request` (`builtins.ts:257`):

- মেথড অ্যালাওলিস্ট: `GET, HEAD, POST, PUT, PATCH, DELETE`
- ব্লক করা আউটবাউন্ড হেডার: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- রিডাইরেক্ট নিষ্ক্রিয় (`allowRedirect: false`)
- `guard: "public-only"` সহ `safeOutboundFetch`-এর মাধ্যমে রাউট করা হয় (প্রাইভেট/লুপব্যাক রেঞ্জ ব্লক করা)
- রেসপন্স `SKILLS_MAX_HTTP_RESPONSE_BYTES`-এ ট্রাঙ্কেট করা হয়; ক্লায়েন্ট `truncated: true` দেখতে পায়

---

## স্টোরেজ

স্কিমা দুটি মাইগ্রেশনে রয়েছে:

- `src/lib/db/migrations/016_create_skills.sql` — মূল `skills` ও `skill_executions` টেবিল, যেখানে `(api_key_id, name)` এবং `(skill_id, status, created_at)`-এর ওপর ইনডেক্স রয়েছে।
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills`-এ `mode`, `source_provider`, `tags` (JSON), `install_count` যোগ করে।

`skill_executions.status` ডেটাবেস স্তরে সীমাবদ্ধ: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`।

---

## REST API

সমস্ত শেষ পয়েন্ট `src/app/api/skills/` অধীনে থাকে। ম্যানেজমেন্ট এন্ডপয়েন্ট (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) প্রয়োজন** ব্যবস্থাপনা প্রমাণীকরণ** `requireManagementAuth()` এর মাধ্যমে। marketplace/install প্রবাহ লাইটার `isAuthenticated()` (সেশন বা API কী) ব্যবহার করে।

| শেষবিন্দু | পদ্ধতি | উদ্দেশ্য |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | নিবন্ধিত দক্ষতা তালিকা. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, পেজিনেশন সমর্থন করে |
| `/api/skills/[id]` | PUT | `enabled` বা `mode` আপডেট করুন |
| `/api/skills/[id]` | DELETE | আইডি দ্বারা নিবন্ধনমুক্ত করুন |
| `/api/skills/install` | POST | একটি কাস্টম দক্ষতা ইনস্টল করুন (হ্যান্ডলার কোড + স্কিমা) |
| `/api/skills/marketplace` | GET | SkillsMP ক্যাটালগ অনুসন্ধান করুন (যখন `q` খালি থাকে তখন জনপ্রিয় ডিফল্ট ফেরত দেয়) |
| `/api/skills/marketplace/install` | POST | একটি SkillsMP দক্ষতা ইনস্টল করুন (সক্রিয় প্রদানকারী = `skillsmp` প্রয়োজন) |
| `/api/skills/skillssh` | GET | skills.sh ক্যাটালগ অনুসন্ধান করুন (`?q=&limit=`, 100 এ ক্যাপড) |
| `/api/skills/skillssh/install` | POST | একটি skills.sh দক্ষতা ইনস্টল করুন (সক্রিয় প্রদানকারী = `skillssh` প্রয়োজন) |
| `/api/skills/executions` | GET | পেজিনেটেড মৃত্যুদন্ডের ইতিহাস (`?apiKeyId=`) |
| `/api/skills/executions` | POST | একটি নিবন্ধিত দক্ষতা অ্যাড-হক সম্পাদন করুন |

`POST /api/skills/executions` এন্ডপয়েন্ট `{ error: "Skills execution is disabled..." }` এর সাথে HTTP `503` প্রদান করে যখন `settings.skillsEnabled === false` (`executor.ts:42-45`)। অপারেটর থেকে মাস্টার সুইচ ফ্লিপ করতে পারেন** সেটিংস → AI** .

### উদাহরণ: একটি কাস্টম দক্ষতা ইনস্টল করুন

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

`handlerCode` স্ট্রিং হল a** হ্যান্ডলারের নাম সন্ধান করুন** — এক্সিকিউটেবল কোড নয়। নির্বাহক এটি `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) এর মাধ্যমে ম্যাপ করে। মার্কেটপ্লেস ইন্সটল `SKILL.md` টেক্সটকে এই ফিল্ডে সঞ্চয় করে: মডেলটি যখন এই ধরনের টুলকে কল করে, তখন OmniRoute সেই টেক্সটটিকে টুলের ফলাফল হিসেবে ফেরত দেয়, 32,000 অক্ষর পর্যন্ত এবং একটি নোটিশ সহ যখন এটি কেটে ফেলা হয়। নির্বিচারে ব্যবহারকারী দ্বারা সরবরাহকৃত উত্সটি মূল্যায়ন করা হয় না এবং একটি মার্কেটপ্লেস থেকে কোন কোড কার্যকর করা হয় না।

---

## MCP টুলসমূহ

চারটি MCP টুল স্কিল সারফেসকে র্যাপ করে (`open-sse/mcp-server/tools/skillTools.ts`)। MCP সার্ভার চালু হলে এগুলো স্বয়ংক্রিয়ভাবে নিবন্ধিত হয়।

| টুল                           | বিবরণ                                                                |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | স্কিলের তালিকা দেখায়; ঐচ্ছিক ফিল্টার: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | `skillId` ব্যবহার করে কোনো স্কিল সক্রিয়/নিষ্ক্রিয় করে              |
| `omniroute_skills_execute`    | একটি ইনপুট পেলোড দিয়ে কোনো স্কিল নির্বাহ করে                        |
| `omniroute_skills_executions` | সাম্প্রতিক নির্বাহের ইতিহাস (ডিফল্ট 50, সর্বোচ্চ 100)                |

ট্রান্সপোর্ট সেটআপ এবং স্কোপ অ্যাসাইনমেন্টের জন্য [MCP-SERVER.md](./MCP-SERVER.md) দেখুন।

---

## একটি নতুন অন্তর্নির্মিত দক্ষতা যোগ করা হচ্ছে

1. **হ্যান্ডলার সংজ্ঞায়িত করুন** `src/lib/skills/builtins.ts` স্বাক্ষর: `(input, { apiKeyId, sessionId }) => Promise<output>`।
2. **স্যান্ডবক্সড কোড পাথ?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` কল করুন। অনুমোদিত তালিকার বিরুদ্ধে `normalizeImage()` ব্যবহার করুন।
3. **ফাইল সিস্টেম পাথ?** ডিস্ক স্পর্শ করার আগে সর্বদা `resolveWorkspacePath(input, context)` মধ্য দিয়ে যান।
4. **নেটওয়ার্ক কল?** `guard: "public-only"` এর সাথে `safeOutboundFetch` ব্যবহার করুন; `sanitizeHeaders()` এর মাধ্যমে হেডার স্যানিটাইজ করুন।
5. **নিবন্ধন করুন** `builtinSkills` তে এন্ট্রি যোগ করে।
6. **তারের অন্তর্নির্মিত টুল উপনাম** (ঐচ্ছিক) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) তে যদি আপস্ট্রিম মডেল একটি ভিন্ন নাম নির্গত করে।
7. **টেস্ট** `src/lib/skills/__tests__/` (Vitest) তে।

---

## একটি কাস্টম (নন-বিল্ট-ইন) স্কিল যোগ করা

1. প্রসেস চালু হওয়ার সময় হ্যান্ডলারটি নিবন্ধন করুন:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install`-এর মাধ্যমে স্কিলটি ইনসার্ট করুন (`handlerCode` ফিল্ডটি অবশ্যই নিবন্ধিত হ্যান্ডলারের নামের সঙ্গে মিলতে হবে)।
3. `PUT /api/skills/[id]`-এর মাধ্যমে `mode`-কে `on` বা `auto`-তে টগল করুন।

---

## পরিচালনামূলক পরামর্শ

- **মাস্টার সুইচ:** `settings.skillsEnabled = false` সব নির্বাহ ব্লক করে এবং `/api/skills/executions`-এ HTTP `503` ফেরত দেয়। রেজিস্ট্রি লোড হওয়া অব্যাহত রাখে।
- **ইগ্রেস লক ডাউন করুন:** সম্পূর্ণ এয়ার-গ্যাপড স্যান্ডবক্সিংয়ের জন্য `SKILLS_SANDBOX_NETWORK_ENABLED` আনসেট রাখুন (ডিফল্ট)। প্রতি-কলে `networkEnabled: true` থাকলেও মাস্টার গেট প্রয়োজন।
- **নির্দিষ্ট ইমেজ অনুমোদন করুন:** অ্যালাউলিস্ট সম্প্রসারণ করতে `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` সেট করুন।
- **নির্বাহ অডিট করুন:** `/dashboard/skills/executions` এবং `omniroute_skills_executions` উভয়ই `skill_executions` কোয়েরি করে। সফল রানে `durationMs` অন্তর্ভুক্ত থাকে; ব্যর্থতায় `errorMessage` অন্তর্ভুক্ত থাকে।
- **ক্যাশ ইনভ্যালিডেশন:** ম্যানুয়াল DB সম্পাদনার পরে `skillRegistry.invalidateCache()` কল করুন; অন্যথায় 60 s অপেক্ষা করুন।
- **বেনামী ওয়ার্কস্পেস:** `apiKeyId` খালি থাকলে সব কল একই `"anonymous"` ওয়ার্কস্পেসে হ্যাশ হয় — শেয়ার-সচেতন কোডে সর্বদা একটি প্রকৃত কী পাঠানো উচিত।

---

## এক্সিকিউশন লাইফসাইকেল (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) হল a** এককটন** যে প্রতিটি দক্ষতা আহবান পরিচালনা করে. ডিবাগিং টাইমআউট, পুনঃপ্রচার এবং কার্যকর করার অবস্থার জন্য এর জীবনচক্র বোঝা গুরুত্বপূর্ণ।

### 5-পর্যায়ের জীবনচক্র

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

### ডিফল্ট কনফিগারেশন

| সেটিং     | ডিফল্ট        | এর মাধ্যমে কনফিগারযোগ্য        |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **গুরুত্বপূর্ণ** : নির্বাহক হল একটি সিঙ্গলটন — কলিং `setTimeout()` বিশ্বব্যাপী পরবর্তী সমস্ত আহ্বানকে প্রভাবিত করে৷ প্রতি-দক্ষ টাইমআউট বর্তমানে সমর্থিত নয়; আপনার যদি প্রতি দক্ষতার জন্য আলাদা টাইমআউটের প্রয়োজন হয়, আলাদা প্রক্রিয়া জমা দিন বা নির্বাহককে কাঁটাচামচ করুন।

### স্থিতি মান

`src/lib/skills/types.ts` থেকে:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **দ্রষ্টব্য** : `TIMEOUT` স্থিতি enum এ সংজ্ঞায়িত করা হয় কিন্তু হয়** আসলে DB এ লেখা নয়** বর্তমান নির্বাহক বাস্তবায়ন দ্বারা — বার্তা `"Skill execution timed out"` সঙ্গে `ERROR` হিসাবে টাইমআউট পৃষ্ঠ। স্থিতি enum ভবিষ্যতে ব্যবহারের জন্য সংরক্ষিত.

### মৃত্যুদন্ড পরিদর্শন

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

### আচরণ পুনরায় চেষ্টা করুন

নির্বাহক পুনরায় চেষ্টা করে না। এর `execute()` পদ্ধতি একটি একক প্রচেষ্টা করে। `maxRetries` এখনও দক্ষতা কনফিগারের একটি ক্ষেত্র (`SkillConfigSchema` তে `src/lib/skills/schemas.ts`, ডিফল্ট `3`), কিন্তু নির্বাহক এটি পড়ে না।

আপাতত, স্কিল হ্যান্ডলারের মধ্যেই পুনঃপ্রয়াস প্রয়োগ করতে হবে। অন্তর্নির্মিত দক্ষতা নির্বাহকের বিরুদ্ধে নিবন্ধিত হয় (যেমন `registerBuiltinSkills(executor)`); আপনি যে হ্যান্ডলার নিবন্ধন করুন তার নিজস্ব পুনঃপ্রচার লুপ মোড়ানো করতে পারেন:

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

## SkillMode-এর বিস্তারিত বিবরণ

`SkillMode` enum (`src/lib/skills/types.ts`) নিয়ন্ত্রণ করে স্কিলগুলো **কখন এবং কীভাবে** চালু করা হবে:

```ts
enum SkillMode {
  AUTO = "auto", // কখন স্কিলটি কল করতে হবে, তা LLM নির্ধারণ করে
  MANUAL = "manual", // শুধু ব্যবহারকারীর স্পষ্ট অনুরোধে চালু হয়
  HYBRID = "hybrid", // AUTO স্কোরিং + ম্যানুয়াল ওভাররাইড
}
```

> **দ্রষ্টব্য**: কোডবেসে `SkillMode` (AUTO/MANUAL/HYBRID) সংজ্ঞায়িত রয়েছে, অন্যদিকে `Skill.mode` ফিল্ডটি একটি ভিন্ন কাঠামো (`"on" | "off" | "auto"`) ব্যবহার করে। এগুলো সম্পর্কিত হলেও অভিন্ন নয় — `SkillMode` এক্সিকিউটর নীতির জন্য এবং `Skill.mode` প্রতিটি স্কিল আলাদাভাবে সক্রিয় করার জন্য ব্যবহৃত হয়।

### কোন মোড কখন ব্যবহার করবেন

| মোড      | LLM-এর আচরণ                                                                        | ব্যবহারের ক্ষেত্র                                     |
| -------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `AUTO`   | প্রয়োজনীয় মনে করলে LLM স্কিলটি কল করতে পারে                                      | সাধারণ-উদ্দেশ্যের স্কিল (ফাইল পড়া, HTTP অনুরোধ)      |
| `MANUAL` | LLM স্কিলটি কল করতে পারে না; শুধু একটি স্পষ্ট `executeSkill` API কল এটিকে চালু করে | সংবেদনশীল কার্যক্রম (ডেটাবেসে লেখা, পেমেন্ট)          |
| `HYBRID` | LLM স্কিলটির পরামর্শ দিতে পারে; ব্যবহারকারীকে নিশ্চিত করতে হবে                     | পার্শ্বপ্রতিক্রিয়া আছে কিন্তু বিপজ্জনক নয়—এমন স্কিল |

### AUTO স্কোরিং

`AUTO` মোড সক্রিয় থাকলে, `src/lib/skills/injection.ts`-এর `scoreAutoSkill()` প্রতিটি সম্ভাব্য স্কিলকে অনুরোধের
প্রসঙ্গের বিপরীতে স্কোর করে — এটি একটি যোগভিত্তিক পূর্ণসংখ্যা
পয়েন্ট ব্যবস্থা (স্কিলের নামের মিল, নাম/ট্যাগ/বিবরণের টোকেনের মিল,
পটভূমি-কারণের ইঙ্গিত, প্রোভাইডার-ইঙ্গিতের বোনাস/পেনাল্টি)। সর্বোচ্চ
`AUTO_MAX_SKILLS = 5`টি স্কিল, যেগুলোর `score >= AUTO_MIN_SCORE = 3`, কলযোগ্য
টুল হিসেবে ইনজেক্ট করা হয়; সমান স্কোর হলে প্রথমে `installCount`, তারপর নামের ভিত্তিতে ক্রম নির্ধারিত হয়। সম্পূর্ণ পয়েন্ট টেবিলটি এই
ডকুমেন্টের আগের অংশে [**টুল স্কিমা জেনারেশন → AUTO স্কোরিং**](#auto-scoring)-এ
দেখুন; এখানে ফ্লোট `0.6`-ধাঁচের কোনো থ্রেশহোল্ড এবং `registry.ts`-এ কোনো স্কোরিং নেই।

---

## অন্তর্নির্মিত দক্ষতা ক্যাটালগ

অন্তর্নির্মিত দক্ষতার একটি কিউরেটেড সেট সহ OmniRoute জাহাজ (`src/lib/skills/builtins.ts`)। সবচেয়ে সাধারণ:

### অন্যান্য অন্তর্নির্মিত বিভাগ

| শ্রেণী         | দক্ষতা                                              | মোড    |
| -------------- | --------------------------------------------------- | ------ |
| ফাইল I/O       | `file_read`, `file_write`                           | AUTO   |
| HTTP           | `http_request`                                      | AUTO   |
| অনুসন্ধান করুন | `web_search`                                        | AUTO   |
| কোড এক্সেক     | `eval_code` (স্যান্ডবক্সযুক্ত JavaScript/Python)    | HYBRID |
| সিস্টেম        | `execute_command` (স্যান্ডবক্সযুক্ত CLI মৃত্যুদন্ড) | MANUAL |

### একটি কাস্টম দক্ষতা যোগ করা

কিভাবে প্লাগইন সিস্টেমের মাধ্যমে একটি কাস্টম দক্ষতা যোগ করতে হয় তার জন্য [প্লাগইন SDK এবং দক্ষতা ইন্টিগ্রেশন](./PLUGIN_SDK.md) দেখুন।

---

## আরও দেখুন

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP টুল নিবন্ধন ও ট্রান্সপোর্টসমূহ
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A টাস্কের জীবনচক্র ও স্কিল ডিসপ্যাচ
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — ব্যবহারকারীমুখী পরিচিতি
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — রিকোয়েস্ট পাইপলাইন ও কম্পোনেন্ট ম্যাপ
- সোর্স: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- টেস্ট: `src/lib/skills/__tests__/integration.test.ts`
