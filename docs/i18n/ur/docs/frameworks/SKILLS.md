# Skills Framework (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **سچائی کا ماخذ:** `src/lib/skills/` اور `src/app/api/skills/`

OmniRoute ایک قابل توسیع ہنر کے فریم ورک کو بے نقاب کرتا ہے جو زبان کے ماڈلز (اور آپریٹرز) کو فائل سسٹم ریڈز سے دوبارہ قابل استعمال صلاحیتوں — تحریر کرنے دیتا ہے اور سینڈ باکسڈ کوڈ پر عمل درآمد اور کیوریٹڈ مارکیٹ پلیس اسکلز کے لیے HTTP کی درخواست کرتا ہے۔

ہنر کام کی ایک ورژن شدہ، اسکیما سے متعین اکائی ہے۔ OmniRoute آؤٹ باؤنڈ درخواستوں میں ٹول کی تعریف کے طور پر مہارتوں کو انجیکشن کر سکتا ہے، ماڈل سے واپس آنے والی ٹول کالز کو روک سکتا ہے، مماثل ہینڈلر چلا سکتا ہے، اور سرور کی ملکیت والے ٹول لوپ کے آن ہونے کے ساتھ نان اسٹریمنگ کی درخواستوں پر، نتیجہ واپس ماڈل کو فیڈ کر سکتا ہے تاکہ بات چیت جاری رہ سکے (دیکھیں [سٹریمنگ اور سرور کی ملکیت والا ٹول لوپ](#streaming-and-the-server-owned-tool-loop) )۔ ماڈل کبھی بھی نفاذ — صرف ٹول انٹرفیس نہیں دیکھتا ہے۔

---

## ایجنٹ سکلز بمقابلہ اومنی سکلز

OmniRoute دو الگ لیکن تکمیلی مہارت کے نظام ہیں:

| طول و عرض            | **اومنی سکلز** (یہ ڈاکٹر)                                                     | **ایجنٹ کی مہارت**                                                                    |
| :------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| مقصد                 | LLM ٹول انجیکشن + سینڈ باکسڈ ایگزیکیوشن                                       | دریافت کرنے اور استعمال کرنے کے لیے بیرونی ایجنٹوں کے لیے SKILL.md کیٹلاگ             |
| سچائی کا ماخذ        | `src/lib/skills/` + بازار                                                     | `src/lib/agentSkills/` + `skills/` ڈائریکٹری                                          |
| رن ٹائم موڈ          | آؤٹ باؤنڈ درخواستوں میں انجکشن لگایا گیا، ٹول کال ایونٹس پر عمل میں لایا گیا۔ | جامد مارک ڈاؤن کیٹلاگ + REST/MCP/A2A دریافت اختتامی پوائنٹس                           |
| کون استعمال کرتا ہے۔ | خود OmniRoute (کومبو روٹنگ، ان باؤنڈ LLM کالز)                                | بیرونی ایجنٹ، MCP کلائنٹس، A2A آرکیسٹریٹرز                                            |
| شمار                 | متغیر (مارکیٹ پلیس پر مبنی)                                                   | 45 کیٹلاگ اندراجات (23 API + 21 CLI + 1 تشکیل)                                        |
| فارمیٹ               | ٹول اسکیما + ہینڈلر کے ساتھ `SkillDefinition`                                 | `SKILL.md` frontmatter + مارک ڈاون باڈی                                               |
| دریافت               | `/api/skills/*` REST + `omniroute_skills_*` MCP ٹولز                          | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**اومنی سکلز** ایگزیکیوشن انجن — ہیں وہ اس بات کی وضاحت کرتے ہیں کہ OmniRoute _can do_ جب LLM کسی ٹول کو استعمال کرتا ہے۔

**ایجنٹ کی مہارت** دستاویزی کیٹلاگ — ہیں جو وہ بیرونی ایجنٹوں کو بتاتے ہیں کہ OmniRoute کے REST API اور CLI کو کس طرح استعمال کیا جائے، سٹرکچرڈ SKILL.md فائلوں کے ساتھ جنہیں براہ راست ایجنٹ پرامپٹ میں فیڈ کیا جاسکتا ہے۔

ایجنٹ سکلز کیٹلاگ، جنریٹر، MCP ٹولز، اور A2A سکل کے لیے، [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) دیکھیں۔

---

## تصورات

### مہارت کے ذرائع

مہارت کے تین ذرائع ایک ہی رجسٹری میں ایک ساتھ رہتے ہیں:

1. **بلٹ ان ہنر** (`src/lib/skills/builtins.ts`) — OmniRoute کے ساتھ بھیج دیا گیا۔ عام معاملات کا احاطہ کریں:
   - `file_read`، `file_write` — فی API-کی سینڈ باکس ورک اسپیس `<DATA_DIR>/skills/workspaces/<hashed-key>/` کے تحت
   - `http_request` — آؤٹ باؤنڈ HTTP کے ذریعے `safeOutboundFetch` کے ساتھ `guard: "public-only"`
   - کیشنگ کے ساتھ `web_search` — پلگ ایبل سرچ فراہم کنندہ (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` یا `python` پر عمل درآمد
   - `execute_command` — ڈوکر سینڈ باکسڈ شیل کمانڈ
2. **SkillsMP** ( OmniRoute مارکیٹ پلیس) — `https://skillsmp.com/api/v1/skills/search` سے حاصل کیا گیا۔ ترتیبات میں `skillsmpApiKey` کی ضرورت ہے۔
3. **SkillsSH** (`skills.sh` کمیونٹی کیٹلاگ) — `https://skills.sh/api/search` سے حاصل کیا گیا۔ کسی سند کی ضرورت نہیں؛ SKILL.md مواد GitHub خام سے نکالا گیا۔

ایک واحد "فعال فراہم کنندہ" کنٹرول کرتا ہے کہ ڈیش بورڈ کون سا کیٹلاگ (`src/lib/skills/providerSettings.ts`) سے انسٹال کرتا ہے۔ اسے نیچے سوئچ کریں۔** سیٹنگز → میموری اور ہنر** . پہلے سے طے شدہ: `skillsmp`۔

### ہنر کی شناخت

ان میموری رجسٹری (`src/lib/skills/registry.ts`) میں مہارتوں کو `name@version` کے ذریعے کلید کیا جاتا ہے۔ ورژن semver (`^\d+\.\d+\.\d+$`) ہونا چاہیے۔ `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, اور عین مطابق مماثل رکاوٹوں کو سمجھتا ہے۔

### مہارت کا موڈ

ہر ہنر میں ایک رن ٹائم موڈ ہوتا ہے جو کنٹرول کرتا ہے جب اسے انجکشن لگایا جاتا ہے:

| موڈ    | رویہ                                                                                                                         |
| ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `on`   | ہمیشہ ٹول کی تعریف کے طور پر انجیکشن لگایا جاتا ہے۔                                                                          |
| `off`  | کبھی انجکشن نہیں لگایا گیا، کبھی قابل عمل نہیں۔                                                                              |
| `auto` | آنے والی درخواست کے خلاف اسکور کیا گیا؛ صرف اس صورت میں انجیکشن لگایا جاتا ہے جب اسکور ≥ `AUTO_MIN_SCORE` (پہلے سے طے شدہ 3) |

`auto` مارکیٹ پلیس میں نصب مہارتوں کے لیے ڈیفالٹ ہے۔ `enabled=true` اور `mode="off"` ایک ساتھ مطلب ہے "رجسٹرڈ لیکن غیر فعال" — `enabled` لیگیسی کالم کے ذریعے ٹوگل کرنے سے `mode` بھی ٹکرایا جاتا ہے تاکہ پرانے کوڈ پاتھ مستقل رہیں (`src/app/api/skills/[id]/route.ts`)۔

ہنر صرف ان درخواستوں میں ڈالا جاتا ہے جو OmniRoute نان اسٹریمنگ چلاتی ہے، لہذا عام طور پر `"stream": true` کے ساتھ کوئی بھی درخواست نہیں ملتی، خواہ کوئی بھی موڈ ہو۔ [سٹریمنگ اور سرور کی ملکیت والا ٹول لوپ](#streaming-and-the-server-owned-tool-loop) دیکھیں۔

### حیثیت (پھانسی)

`skill_executions` جدول میں درج ذیل سٹیٹس (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### رجسٹری کیش

`SkillRegistry` ایک سنگلٹن ہے جس میں 60 سیکنڈ کے TTL کیشے (`registry.ts:14`) ہے۔ `loadFromDatabase()` idempotent ہے اور `pendingLoad` کے ذریعے کنکرنٹ کالوں کو ڈیڈیپ کرتا ہے۔ کوئی بھی تحریر (`register`/`unregister`/`unregisterById`) کیشے کو باطل کردیتی ہے۔ `getSkillVersions(name)` اور `resolveVersion(name, constraint)` کے ذریعے ورژن دیکھیں۔

### فراہم کنندہ آگاہ انجیکشن

`injectSkills()` in `src/lib/skills/injection.ts` وہ داخلی نقطہ ہے جو رجسٹرڈ مہارتوں کو فراہم کنندہ کے مخصوص ٹول کی تعریفوں میں بدل دیتا ہے:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

ٹول کا نام `name@version` کے بطور انکوڈ کیا گیا ہے تاکہ ہینڈلر صحیح ورژن منتخب کر سکے جب ماڈل اسے واپس کال کرے۔

### AUTO سکورنگ

جب `mode="auto"`، ہر امیدوار کی مہارت کو درخواست کے سیاق و سباق کے خلاف اسکور کیا جاتا ہے ( `injection.ts` میں `scoreAutoSkill()` ):

| سگنل                                                          | پوائنٹس     |
| ------------------------------------------------------------- | ----------- |
| سیاق و سباق میں مہارت کا نام لفظی طور پر ظاہر ہوتا ہے۔        | +6          |
| ہر نام کا ٹوکن سیاق و سباق کے ٹوکن سے ملتا ہے۔                | +2          |
| ہر ٹیگ سبسٹرنگ سیاق و سباق سے میل کھاتا ہے۔                   | +3          |
| ہر تفصیل ٹوکن سیاق و سباق سے مماثل ہے۔                        | +1          |
| پس منظر کی وجہ نام کے ٹوکن سے مماثل ہے۔                       | + 2 فی ٹوکن |
| پس منظر کی وجہ ٹیگ سے ملتی ہے۔                                | + 2 فی ٹوکن |
| ٹیگز میں فراہم کنندہ کا اشارہ درخواست فراہم کنندہ سے ملتا ہے۔ | +2 / −2     |

`score >= AUTO_MIN_SCORE = 3` کے ساتھ ٹاپ `AUTO_MAX_SKILLS = 5` مہارتیں انجیکشن کی جاتی ہیں۔ تعلقات `installCount` (desc) سے ٹوٹ جاتے ہیں، پھر حروف تہجی کے نام (`injection.ts:225-235`) سے۔

### ٹول کال انٹرسیپشن

`src/lib/skills/interception.ts` میں `handleToolCallExecution()` چیٹ ہینڈلر کے ذریعہ اپ اسٹریم کی طرف سے ٹول کالنگ جواب دینے کے بعد طلب کیا جاتا ہے:

1. `extractToolCalls()` فراہم کنندہ کی مخصوص شکلیں پڑھتا ہے (OpenAI `tool_calls` / جوابات `function_call`, Anthropic `tool_use`, Gemini `functionCalls`)۔
2. بلٹ ان ٹول عرفی نام (جیسے `omniroute_web_search` → `web_search`) پہلے حل کیے جاتے ہیں۔ بلٹ ان ہینڈلرز ان لائن چلتے ہیں۔
3. کوئی بھی چیز `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` کے ذریعے جاتی ہے۔
4. نتائج کو جواب میں دوبارہ تقسیم کیا جاتا ہے: چیٹ کی تکمیل پر ایک `tool_results` صف، جوابات پر `function_call_output` آئٹمز API، اور Anthropic پیغامات پر سادہ اسسٹنٹ ٹیکسٹ بلاکس، کیونکہ Anthropic صرف صارف کے پیغامات میں `tool_result` بلاکس کو قبول کرتا ہے۔ استثناء `omniroute_web_search` ہے، جو `server_tool_use` + `web_search_tool_result` جوڑا بن جاتا ہے۔

ایگزیکیوشن سیاق و سباق میں `customSkillExecutionEnabled` صرف بلٹ ان انٹرسیپشن کی اجازت دینے کے لیے `false` پر سیٹ کیا جا سکتا ہے (درخواست کے راستوں کے ذریعے استعمال کیا جاتا ہے جو صارف کے بیان کردہ ہینڈلرز کو واضح طور پر غیر فعال کرتے ہیں)۔

### سٹریمنگ اور سرور کی ملکیت والا ٹول لوپ

ہنر اور بلٹ ان میموری ٹولز صرف ان درخواستوں میں لگائے جاتے ہیں جو OmniRoute نان اسٹریمنگ (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) چلاتی ہیں۔ OmniRoute انٹرسیپٹس ٹول کالز کو صرف نان سٹریمنگ پاتھ پر کرتا ہے، اور ایک سٹریمنگ کلائنٹ اپنے ٹولز کو خود چلاتا ہے، اس لیے `"stream": true` کے ساتھ درخواست کو کوئی انجیکشن ٹولز نہیں ملتا ہے اور اسے کبھی بھی ایسا ٹول نہیں دیا جاتا ہے جس کا اس نے اعلان نہیں کیا ہو۔ استثنیٰ ایک سٹریمنگ رسپانسز API کلائنٹ ہے، یا Cursor کو روٹ کیا گیا ایک Claude کلائنٹ ہے، جو کہ `web_search` ٹول OmniRoute اس کے اپنے فال بیک سے بدل دیتا ہے: OmniRoute نان سٹریمنگ کی درخواست کو چلاتا ہے اور حتمی جواب کو SSE (`open-sse/handlers/chatCore.ts`) کے طور پر دوبارہ چلاتا ہے، اس لیے یہ ذیل میں غیر سٹریمنگ کے اصولوں کی پیروی کرتا ہے۔ ایک اسٹریمنگ ایجنٹ جس کو مہارت یا میموری کی ضرورت ہے وہ `omniroute_skills_*` ٹولز (دیکھیں [MCP ٹولز](#mcp-tools) ) اور `omniroute_memory_*` ٹولز کے ساتھ MCP پر کال کر سکتا ہے۔

نان اسٹریمنگ کی درخواست پر، ماڈل کے انجیکشن اسکل کو کال کرنے کے بعد کیا ہوتا ہے اس کا انحصار `SERVER_OWNED_TOOL_LOOP_ENABLED` فیچر فلیگ ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) پر ہوتا ہے، جو بطور ڈیفالٹ آف ہوتا ہے:

- **فلیگ آف (پہلے سے طے شدہ)۔** OmniRoute مہارت چلاتا ہے اور جواب میں نتیجہ شامل کرتا ہے، جیسا کہ [Tool Call Interception](#tool-call-interception) میں بیان کیا گیا ہے، لیکن یہ ماڈل کو دوبارہ کال نہیں کرتا ہے، اس لیے ماڈل کبھی نتیجہ نہیں دیکھتا ہے۔ چیٹ کی تکمیل پر جواب اب بھی ماڈل کی ٹول کال (`finish_reason: "tool_calls"`) کے ساتھ ختم ہوتا ہے اور آؤٹ پٹ کو `tool_results` میں لے جاتا ہے۔ جاری رکھنے کے لیے، کلائنٹ کو خود ہی نتیجہ واپس بھیجنا ہوگا۔
- **جھنڈا لگانا۔** چیٹ کی تکمیل (`/v1/chat/completions`) اور Anthropic پیغامات (`/v1/messages`) کے لیے، OmniRoute مہارت کے نتائج ماڈل کو واپس بھیجتا ہے اور ماڈل کا اگلا جواب (`src/lib/skills/serverOwnedToolLoop.ts`) واپس کرتا ہے۔ یہ 120 سیکنڈ بجٹ (`LOOP_BUDGET_MS`) کے اندر زیادہ سے زیادہ 3 فالو اپ کالز (`MAX_FOLLOW_UPS`) کرتا ہے۔ لوپ جلد رک جاتا ہے، اور جواب اب تک جمع کیے گئے ہنر کے نتائج کو لے کر جاتا ہے، جب ماڈل کلائنٹ کے اعلان کردہ ٹول کو بھی کال کرتا ہے، جب ٹول آؤٹ پٹ اپنی سائز کی حد تک پہنچ جاتا ہے، یا جب فالو اپ گنتی یا وقت کا بجٹ ختم ہوجاتا ہے۔

لوپ صرف ان دو APIs کے لیے چلتا ہے۔ یہ کبھی بھی سلسلہ بندی کی درخواستوں یا جوابات API (`/v1/responses`) کے لیے نہیں چلتا، جو بھی پرچم کہتا ہے (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`)۔ اسے سٹریمنگ کی درخواستوں پر چلانا [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) میں ٹریک کیا جاتا ہے۔

---

## Docker سینڈ باکس

غیر بلٹ اِن کوڈ پاتھز (`eval_code`, `execute_command`) کو `SandboxRunner` (`src/lib/skills/sandbox.ts`) کے ذریعے Docker کے اندر چلایا جاتا ہے۔ ہر کنٹینر درج ذیل کے ساتھ لانچ کیا جاتا ہے:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (جب readOnly=true ہو)
```

ڈیفالٹس (`SandboxRunner.DEFAULT_CONFIG`):

| فیلڈ             | ڈیفالٹ          | نوٹس                                                        |
| ---------------- | --------------- | ----------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` کو پاس کرنے سے پہلے 1000 سے تقسیم کیا جاتا ہے      |
| `memoryLimit`    | 256 MB          | قطعی حد                                                     |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` کے ذریعے سافٹ کِل                 |
| `networkEnabled` | `false`         | `--network none` بن جاتا ہے                                 |
| `readOnly`       | `true`          | روٹ FS صرف پڑھنے کے لیے؛ `/tmp` اور `/workspace`، tmpfs ہیں |

شٹ ڈاؤن کے لیے `SandboxRunner.kill(id)` اور `killAll()` دستیاب ہیں؛ چلتے ہوئے کنٹینرز کو `runningContainers: Map<string, ChildProcess>` میں ٹریک کیا جاتا ہے۔

### سینڈ باکس ماحولیاتی متغیرات

`src/lib/skills/builtins.ts` میں `process.env` کے ذریعے کنفیگر کیے گئے ہیں:

| ماحولیاتی متغیر                   | ڈیفالٹ           | مقصد                                                                                |
| --------------------------------- | ---------------- | ----------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` اور `file_write` کے لیے حد                                              |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` کے رسپانس باڈی کے لیے حد                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | کالر کو واپس کیے جانے والے stdout/stderr کے لیے حد                                  |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | سینڈ باکس کمانڈز کے لیے ڈیفالٹ ٹائم آؤٹ؛ زیادہ سے زیادہ 60 s                        |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | ایگریس کے لیے ماسٹر گیٹ۔ فی کال آپٹ اِن کی اجازت دینے کے لیے `1` یا `true` سیٹ کریں |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (ذیل میں دیکھیں) | Docker امیجز کی کوما سے علیحدہ کردہ اجازت فہرست                                     |

ڈیفالٹ مجاز امیجز: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`۔ `SKILLS_ALLOWED_SANDBOX_IMAGES` کے ذریعے کیے گئے اضافے ڈیفالٹس کے ساتھ ضم کر دیے جاتے ہیں؛ نامعلوم امیجز کو `normalizeImage()` مسترد کر دیتا ہے۔

> نوٹ: کوئی علیحدہ `SKILLS_EXECUTION_TIMEOUT_MS` ماحولیاتی متغیر موجود نہیں ہے۔ غیر سینڈ باکس ہینڈلر کا ٹائم آؤٹ `SkillExecutor` (`executor.ts:13`) میں 30 s پر ہارڈ کوڈڈ ہے، لیکن رن ٹائم کے دوران `skillExecutor.setTimeout(ms)` کے ذریعے اسے اوور رائیڈ کیا جا سکتا ہے۔

### ورک اسپیس کی علیحدگی

`file_read` اور `file_write` ہر پاتھ کو `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` میں موجود فی API کلید ورک اسپیس کے لحاظ سے ریزولو کرتے ہیں۔ کسی بھی ڈسک I/O سے پہلے پاتھ ٹریورسل (`..`) اور ممنوعہ سیگمنٹس (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) مسترد کر دیے جاتے ہیں۔

### HTTP کی مضبوط سیکیورٹی

`http_request` (`builtins.ts:257`):

- طریقوں کی اجازت فہرست: `GET, HEAD, POST, PUT, PATCH, DELETE`
- بلاک شدہ آؤٹ باؤنڈ ہیڈرز: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- ری ڈائریکٹس غیر فعال (`allowRedirect: false`)
- `guard: "public-only"` کے ساتھ `safeOutboundFetch` کے ذریعے روٹ کیا جاتا ہے (نجی/لوپ بیک رینجز بلاک ہیں)
- رسپانس کو `SKILLS_MAX_HTTP_RESPONSE_BYTES` پر مختصر کر دیا جاتا ہے؛ کلائنٹ کو `truncated: true` نظر آتا ہے

---

## اسٹوریج

اسکیما دو مائیگریشنز میں موجود ہے:

- `src/lib/db/migrations/016_create_skills.sql` — بنیادی `skills` اور `skill_executions` ٹیبلز، جن میں `(api_key_id, name)` اور `(skill_id, status, created_at)` پر انڈیکسز ہیں۔
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` میں `mode`، `source_provider`، `tags` (JSON)، `install_count` شامل کرتا ہے۔

`skill_executions.status` پر ڈیٹابیس کی سطح پر پابندی عائد ہے: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`۔

---

## REST API

تمام اختتامی مقامات `src/app/api/skills/` کے تحت رہتے ہیں۔ مینجمنٹ اینڈ پوائنٹس (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) کی ضرورت ہے۔** انتظامیہ کی تصدیق** `requireManagementAuth()` کے ذریعے marketplace/install بہاؤ ہلکے `isAuthenticated()` (سیشن یا API کلید) کا استعمال کرتے ہیں۔

| اختتامی نقطہ | طریقہ | مقصد |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | رجسٹرڈ ہنر کی فہرست بنائیں۔ `?q=`، `?mode=on                        | off | auto`، `?source=skillsmp | skillssh | local`، صفحہ بندی کی حمایت کرتا ہے۔ |
| `/api/skills/[id]` | PUT | `enabled` یا `mode` کو اپ ڈیٹ کریں۔ |
| `/api/skills/[id]` | DELETE | آئی ڈی کے ذریعے رجسٹریشن ختم کریں۔ |
| `/api/skills/install` | POST | اپنی مرضی کے مطابق مہارت انسٹال کریں (ہینڈلر کوڈ + سکیما) |
| `/api/skills/marketplace` | GET | SkillsMP کیٹلاگ میں تلاش کریں ( `q` خالی ہونے پر مقبول ڈیفالٹس واپس کرتا ہے) |
| `/api/skills/marketplace/install` | POST | ایک SkillsMP مہارت انسٹال کریں (فعال فراہم کنندہ = `skillsmp` کی ضرورت ہے) |
| `/api/skills/skillssh` | GET | skills.sh کیٹلاگ تلاش کریں (`?q=&limit=`، 100 پر کیپڈ) |
| `/api/skills/skillssh/install` | POST | ایک skills.sh مہارت انسٹال کریں (فعال فراہم کنندہ = `skillssh` کی ضرورت ہے) |
| `/api/skills/executions` | GET | صفحہ بندی پر عملدرآمد کی تاریخ (`?apiKeyId=`) |
| `/api/skills/executions` | POST | رجسٹرڈ اسکل ایڈہاک پر عمل کریں۔ |

`POST /api/skills/executions` اختتامی نقطہ `{ error: "Skills execution is disabled..." }` کے ساتھ HTTP `503` واپس کرتا ہے جب `settings.skillsEnabled === false` (`executor.ts:42-45`)۔ آپریٹرز ماسٹر سوئچ کو اس سے پلٹ سکتے ہیں۔** ترتیبات → AI** .

### مثال: اپنی مرضی کے مطابق مہارت انسٹال کریں۔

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

`handlerCode` تار a ہے۔** ہینڈلر کا نام تلاش کریں۔** — قابل عمل کوڈ نہیں ہے۔ ایگزیکیوٹر اسے `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) کے ذریعے نقشہ بناتا ہے۔ مارکیٹ پلیس انسٹال `SKILL.md` ٹیکسٹ کو اس فیلڈ میں اسٹور کرتا ہے: جب ماڈل ایسے ٹول کو کال کرتا ہے، OmniRoute اس ٹیکسٹ کو ٹول کے نتیجے کے طور پر، 32,000 حروف تک اور ایک نوٹس کے ساتھ واپس کرتا ہے جب اسے چھوٹا کیا گیا تھا۔ صوابدیدی صارف کی طرف سے فراہم کردہ ذریعہ کی تشخیص نہیں کی جاتی ہے، اور بازار سے کسی کوڈ پر عمل درآمد نہیں کیا جاتا ہے۔

---

## MCP ٹولز

چار MCP ٹولز اسکلز سرفیس (`open-sse/mcp-server/tools/skillTools.ts`) کو ریپ کرتے ہیں۔ MCP سرور بوٹ ہونے پر یہ خودکار طور پر رجسٹر ہو جاتے ہیں۔

| ٹول                           | تفصیل                                                        |
| ----------------------------- | ------------------------------------------------------------ |
| `omniroute_skills_list`       | اسکلز کی فہرست، اختیاری فلٹرز: `apiKeyId`، `name`، `enabled` |
| `omniroute_skills_enable`     | `skillId` کے ذریعے کسی اسکل کو فعال/غیر فعال کریں            |
| `omniroute_skills_execute`    | ان پٹ پے لوڈ کے ساتھ کسی اسکل کو چلائیں                      |
| `omniroute_skills_executions` | حالیہ ایگزیکیوشن ہسٹری (ڈیفالٹ 50، زیادہ سے زیادہ 100)       |

ٹرانسپورٹ سیٹ اپ اور اسکوپ اسائنمنٹس کے لیے [MCP-SERVER.md](./MCP-SERVER.md) دیکھیں۔

---

## ایک نیا بلٹ ان اسکل شامل کرنا

1. **ہینڈلر کی وضاحت کریں۔** `src/lib/skills/builtins.ts` میں دستخط: `(input, { apiKeyId, sessionId }) => Promise<output>`۔
2. **سینڈ باکسڈ کوڈ کا راستہ؟** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` کو کال کریں۔ اجازت دینے والی فہرست کے خلاف `normalizeImage()` استعمال کریں۔
3. **فائل سسٹم کا راستہ؟** ڈسک کو چھونے سے پہلے ہمیشہ `resolveWorkspacePath(input, context)` سے گزریں۔
4. **نیٹ ورک کال؟** `safeOutboundFetch` `guard: "public-only"` کے ساتھ استعمال کریں۔ `sanitizeHeaders()` کے ذریعے ہیڈر کو سینیٹائز کریں۔
5. **رجسٹر کریں۔** `builtinSkills` میں اندراج شامل کرکے
6. **وائر بلٹ ان ٹول عرفی نام** (اختیاری) `BUILTIN_TOOL_ALIASES` میں (`interception.ts:23`) اگر اپ اسٹریم ماڈل کوئی مختلف نام خارج کرتا ہے۔
7. **ٹیسٹ** `src/lib/skills/__tests__/` (Vitest) میں۔

---

## کسٹم (نان بلٹ اِن) اسکل شامل کرنا

1. پراسیس اسٹارٹ اپ کے وقت ہینڈلر رجسٹر کریں:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install` کے ذریعے اسکل داخل کریں (`handlerCode` فیلڈ رجسٹرڈ ہینڈلر کے نام سے مماثل ہونا چاہیے)۔
3. `PUT /api/skills/[id]` کے ذریعے `mode` کو `on` یا `auto` پر ٹوگل کریں۔

---

## آپریشنل تجاویز

- **ماسٹر سوئچ:** `settings.skillsEnabled = false` تمام ایگزیکیوشن کو بلاک کرتا ہے اور `/api/skills/executions` پر HTTP `503` واپس کرتا ہے۔ رجسٹری لوڈ ہوتی رہتی ہے۔
- **ایگریس کو لاک ڈاؤن کریں:** مکمل طور پر ایئر گیپڈ سینڈ باکسنگ کے لیے `SKILLS_SANDBOX_NETWORK_ENABLED` کو غیر سیٹ رکھیں (ڈیفالٹ)۔ فی کال `networkEnabled: true` کے لیے بھی ماسٹر گیٹ درکار ہوتا ہے۔
- **مخصوص امیجز کی اجازت دیں:** الاو لسٹ کو وسیع کرنے کے لیے `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` سیٹ کریں۔
- **ایگزیکیوشنز کا آڈٹ کریں:** `/dashboard/skills/executions` اور `omniroute_skills_executions` دونوں `skill_executions` کو کوئری کرتے ہیں۔ کامیاب رنز میں `durationMs` شامل ہوتا ہے؛ ناکامیوں میں `errorMessage` شامل ہوتا ہے۔
- **کیش اِن ویلیڈیشن:** دستی DB ترامیم کے بعد `skillRegistry.invalidateCache()` کال کریں؛ بصورت دیگر 60 s انتظار کریں۔
- **گمنام ورک اسپیس:** جب `apiKeyId` خالی ہو، تو تمام کالز ایک ہی `"anonymous"` ورک اسپیس پر ہیش ہوتی ہیں — شیئر سے آگاہ کوڈ کو ہمیشہ حقیقی کلید پاس کرنی چاہیے۔

---

## ایگزیکیوشن لائف سائیکل (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) a ہے۔** سنگلٹن** جو ہر مہارت کی درخواست کا انتظام کرتا ہے۔ اس کے لائف سائیکل کو سمجھنا ٹائم آؤٹ، دوبارہ کوششوں اور عمل درآمد کی حالت کو ڈیبگ کرنے کے لیے اہم ہے۔

### 5-اسٹیج لائف سائیکل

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

### ڈیفالٹ کنفیگریشن

| ترتیب     | طے شدہ        | کے ذریعے قابل ترتیب            |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **اہم** : ایگزیکیوٹر ایک سنگلٹن — کالنگ `setTimeout()` ہے جو عالمی سطح پر بعد کی تمام درخواستوں کو متاثر کرتا ہے۔ فی ہنر ٹائم آؤٹ فی الحال تعاون یافتہ نہیں ہے۔ اگر آپ کو فی ہنر مختلف ٹائم آؤٹ کی ضرورت ہے تو، علیحدہ عمل جمع کروائیں یا ایگزیکیوٹر کو فورک کریں۔

### سٹیٹس ویلیوز

`src/lib/skills/types.ts` سے:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **نوٹ** : `TIMEOUT` حیثیت enum میں بیان کی گئی ہے لیکن ہے۔** اصل میں DB کو نہیں لکھا گیا۔** موجودہ ایگزیکیوٹر کے نفاذ کے ذریعے — ٹائم آؤٹ سطح `ERROR` کے ساتھ پیغام `"Skill execution timed out"` کے ساتھ۔ اسٹیٹس enum مستقبل کے استعمال کے لیے محفوظ ہے۔

### پھانسیوں کا معائنہ کرنا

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

### رویے کی دوبارہ کوشش کریں۔

ایگزیکیوٹر دوبارہ کوشش نہیں کرتا ہے۔ اس کا `execute()` طریقہ ایک ہی کوشش کرتا ہے۔ `maxRetries` اب بھی مہارت کی تشکیل کا ایک فیلڈ ہے ( `src/lib/skills/schemas.ts` میں `SkillConfigSchema`, default `3`)، لیکن عمل کرنے والا اسے نہیں پڑھتا ہے۔

ابھی کے لیے، دوبارہ کوششوں کو اسکل ہینڈلر کے اندر ہی لاگو کیا جانا چاہیے۔ بلٹ ان سکلز ایگزیکیوٹر کے خلاف رجسٹرڈ ہیں (جیسے `registerBuiltinSkills(executor)`)؛ آپ جو بھی ہینڈلر رجسٹر کرتے ہیں وہ اپنا دوبارہ کوشش کرنے کا لوپ لپیٹ سکتا ہے:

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

## SkillMode کی تفصیل

`SkillMode` enum (`src/lib/skills/types.ts`) کنٹرول کرتا ہے کہ skills کو **کب اور کیسے** invoke کیا جاتا ہے:

```ts
enum SkillMode {
  AUTO = "auto", // LLM فیصلہ کرتا ہے کہ skill کو کب call کرنا ہے
  MANUAL = "manual", // صرف صارف کی واضح درخواست پر invoke کیا جاتا ہے
  HYBRID = "hybrid", // AUTO اسکورنگ + manual override
}
```

> **نوٹ**: codebase میں `SkillMode` (AUTO/MANUAL/HYBRID) کی تعریف موجود ہے، جبکہ `Skill.mode` فیلڈ ایک مختلف ساخت (`"on" | "off" | "auto"`) استعمال کرتی ہے۔ یہ ایک دوسرے سے متعلق ہیں لیکن یکساں نہیں — `SkillMode` executor policy کے لیے ہے، جبکہ `Skill.mode` ہر skill کو فعال کرنے کے لیے ہے۔

### ہر Mode کب استعمال کریں

| Mode     | LLM کا طرزِ عمل                                                                     | استعمال کی صورت                                       |
| -------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `AUTO`   | جب LLM ضروری سمجھے تو skill کو call کر سکتا ہے                                      | عمومی مقاصد کی skills (فائل پڑھنا، HTTP درخواستیں)    |
| `MANUAL` | LLM skill کو call نہیں کر سکتا؛ صرف واضح `executeSkill` API call اسے invoke کرتی ہے | حساس کارروائیاں (database writes، payments)           |
| `HYBRID` | LLM skill تجویز کر سکتا ہے؛ صارف کی تصدیق ضروری ہے                                  | ایسی skills جن کے ضمنی اثرات ہوں مگر وہ خطرناک نہ ہوں |

### AUTO اسکورنگ

جب `AUTO` mode فعال ہو تو ہر امیدوار skill کو درخواست کے context کے مقابل
`src/lib/skills/injection.ts` میں موجود `scoreAutoSkill()` کے ذریعے اسکور کیا جاتا ہے — یہ ایک اضافی،
صحیح عددی پوائنٹ سسٹم ہے (skill کے نام کی مماثلت، نام/tag/description کے tokens کا overlap،
background-reason کے اشارے، provider-hint bonus/penalty)۔ سب سے زیادہ اسکور والی
`AUTO_MAX_SKILLS = 5` skills جن کا `score >= AUTO_MIN_SCORE = 3` ہو، قابلِ call tools کے طور پر
inject کی جاتی ہیں، جبکہ برابر اسکور کی صورت میں پہلے `installCount` اور پھر نام کے ذریعے فیصلہ کیا جاتا ہے۔ مکمل پوائنٹ ٹیبل
اس دستاویز میں پہلے موجود [**Tool Schema Generation → AUTO اسکورنگ**](#auto-scoring) میں دیکھیں؛
یہاں float `0.6` طرز کی کوئی threshold اور `registry.ts` میں کوئی scoring موجود نہیں ہے۔

---

## بلٹ ان سکلز کیٹلاگ

OmniRoute بحری جہاز بلٹ ان اسکلز (`src/lib/skills/builtins.ts`) کے کیوریٹڈ سیٹ کے ساتھ۔ سب سے زیادہ عام:

### دیگر بلٹ ان زمرہ جات

| زمرہ       | ہنر                                             | موڈ    |
| ---------- | ----------------------------------------------- | ------ |
| فائل I/O   | `file_read`, `file_write`                       | AUTO   |
| HTTP       | `http_request`                                  | AUTO   |
| تلاش کریں۔ | `web_search`                                    | AUTO   |
| کوڈ Exec   | `eval_code` (سینڈ باکسڈ JavaScript/Python)      | HYBRID |
| سسٹم       | `execute_command` (سینڈ باکسڈ CLI پر عمل درآمد) | MANUAL |

### اپنی مرضی کی مہارت کو شامل کرنا

پلگ ان سسٹم کے ذریعے اپنی مرضی کے مطابق مہارت کو کیسے شامل کیا جائے اس کے لیے [پلگ ان SDK اور اسکلز انٹیگریشن](./PLUGIN_SDK.md) دیکھیں۔

---

## مزید دیکھیں

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP ٹول کی رجسٹریشن اور ٹرانسپورٹس
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A ٹاسک کا لائف سائیکل اور اسکل ڈسپیچ
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — صارفین کے لیے تعارف
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — ریکویسٹ پائپ لائن اور کمپوننٹ میپ
- ماخذ: `src/lib/skills/`، `src/app/api/skills/`، `open-sse/mcp-server/tools/skillTools.ts`
- ٹیسٹس: `src/lib/skills/__tests__/integration.test.ts`
