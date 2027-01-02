# ACP registry and registered CLI launchers (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute **CLI ፍለጋን**፣ **የመነሻ Agent Client Protocolን** እና
**የቆዩ stdio አስማሚዎችን** ለይቶ ይይዛል። የተጫነ binary ማግኘት የእሱን
ማረጋገጫ፣ ከሞዴል ጋር ተኳኋኝነት ወይም prompt ለማስተናገድ ዝግጁነት አያረጋግጥም።

ዳሽቦርዱ ለዝርዝር አያያዝ እና ለብጁ agent ምዝገባ `GET /api/acp/agents`ን እና
`POST /api/acp/agents`ን ይጠቀማል። እነዚህ በአካባቢው ብቻ የሚሰሩ የአስተዳደር መንገዶች ናቸው፤
processዎችን ለማስጀመር ወይም promptዎችን ለማስገባት የታሰበ ይፋዊ API አይደሉም። ውስጣዊው
`AcpManager` በራስ-ሰር የHTTP provider fallback አይሆንም።

## የተመዘገቡ ኮንትራቶች

`config/cli-tools-manifest.json` አብሮገነብ የማስጀመሪያ ሁለትዮሾች፣ ክርክሮች እና የኋለኛ ሁነታዎች የእውነት ምንጭ ነው። መዝገቡ ፍቺዎቹን ያገኘው ከዚያ አንጸባራቂ ነው። ማወቂያው ለ60 ሰከንድ ተሸፍኗል።

- `acp`: የ Gemini ውል `gemini --acp` ይጀምራል። የተለየው Antigravity CLI ግቤት (`agy`) `agy --version` ይፈትሻል እና `agy acp` ያስነሳል። ሁለቱም በአዲስ መስመር የተወሰነ ACP JSON-RPC በኦፊሴላዊው TypeScript SDK ይጠቀማሉ።
- `stdio-adapter`: ሌሎች የተመዘገቡ ኮንትራቶች የአዲሱ መስመር ግቤት ፣ stdout-ውፅዓት አስማሚን ያቆያሉ። የሁለት ሰከንድ ውፅዓት የስራ ፈት ጊዜ ምላሹን ያበቃል። ይህ አስማሚ ያደርገዋል** አይደለም** ለእነዚያ CLIs የቤተኛ ACP ድጋፍ አረጋግጥ።

ለ [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) እና [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) ኦፊሴላዊውን የማስጀመሪያ ሰነድ ይመልከቱ። ደንበኛው ለማስጀመር፣ ለክፍለ-ጊዜ መፍጠር፣ ለፈጣን ጥያቄዎች፣ ማሳወቂያዎች እና ስረዛ [ኦፊሴላዊውን ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) ይጠቀማል።

ብጁ-ወኪል ትርጓሜዎች በአስተዳዳሪ ቁጥጥር ስር ያሉ የማስጀመሪያ ኮንትራቶች ይቀራሉ። ሁለትዮሽ እና ነጋሪ እሴቶችን መመዝገብ የአገልጋዩን ተጠቃሚ አካባቢያዊ የማስፈጸሚያ መብቶችን የሚያስኬድ ይሰጣል። ምዝገባ ማጠሪያ አይደለም. የስሪት መመርመሪያዎች የተመዘገበውን ተፈፃሚ እና እውቅና ያለው የስሪት ባንዲራ ብቻ ይቀበላሉ።

## የውስጥ ማስጀመሪያ API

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

`spawn(agentId, options)` ተፈፃሚውን እና ክርክሮችን ከተመዘገበው ትርጉም ይፈታል እና `cwd` እና `env` እንደ የማስጀመሪያ አማራጮች ይቀበላል። የታመነ የመተግበሪያ ኮድ የተለየ ሶስተኛ ነጋሪ እሴት ከ `httpMcpServers` እና ከመሳሪያ ማዘመን ጋር ለቤተኛ ክፍለ ጊዜ መልሶ መደወልን ማለፍ ይችላል። ነባሪው ስጦታ ባዶ ነው። በ `session/new` ውስጥ የአገልጋይ ገላጭዎችን ከማግኘቱ በፊት ወኪሉ HTTP MCP ድጋፍን ማስተዋወቅ አለበት። ሥራ አስኪያጁ በሚነሳበት ጊዜ ስጦታውን ይይዛል እና ለክፍለ-ጊዜ ፈጠራ ተመሳሳይ እሴቶችን ይጠቀማል። Antigravity's launch `--process-per-session` ለእንደዚህ አይነት ስጦታ ይጠቀማል።

ልጁ እንደ CLI ማስጀመሪያዎች ተመሳሳይ ስርዓተ ክወና፣ ተርሚናል፣ አካባቢ እና የምስክር ወረቀት ይወርሳል። Server/provider ሚስጥሮች ከወላጅ አካባቢ አልተገለበጡም። በተመረጠው CLI የሚያስፈልጉ ምስክርነቶች በግልፅ ማለፍ አለባቸው ወይም በዚያ CLI በራሱ አካባቢያዊ ማረጋገጫ መቅረብ አለባቸው። ልጁ አሁንም የአካባቢው ተጠቃሚ የፋይል ስርዓት ፈቃዶች አሉት እና የራሱን ውቅረት ማንበብ ይችላል።

## ቤተኛ የሕይወት ዑደት እና ገደቦች

1. የተመዘገበውን ሁለትዮሽ ያፈላልጉ፣ ACP ያስጀምሩ እና በተመረጠው የስራ ማውጫ ላይ ስር የሰደደ ክፍለ ጊዜ ይፍጠሩ። ማስጀመር የአስር ሰከንድ ገደብ አለው።
2. ጥያቄ አስገባ እና ለዚያ ክፍለ ጊዜ ብቻ የጽሁፍ ማሳወቂያዎችን ሰብስብ። `sendPromptResult` የተቀረጸውን ጽሑፍ እና ምክንያቱን በቤተኛ ፈጣን RPC ምላሽ ይመልሳል። `sendPrompt` ለማንኛውም የኋላ ክፍል ጽሑፍ ይመልሳል።
3. ማንኛውንም ያልተጠናቀቀ ጅምርን ጨምሮ አንድ ፈጣን የጊዜ ገደብ ይጠቀሙ; ነባሪው 120 ሰከንድ ነው. በተመሳሳይ ሂደት ውስጥ ያሉ ተመሳሳይ ጥያቄዎች ውድቅ ይደረጋሉ።
4. በቤተኛ ጊዜ ማብቂያ ላይ፣ `session/cancel` ይሞክሩ እና ሂደቱን ያቋርጡ። የታሰረ 100 ms መስኮት ከማቋረጡ በፊት ማሳወቂያው እንዲፈስ ያስችለዋል።
5. የማጓጓዣ ሁኔታን ዝጋ እና ጅምር ሳይሳካ ሲቀር፣ ግንኙነቱ ሲዘጋ፣ ሂደቱ ሲወጣ ወይም ደዋዩ ሲገድለው ክፍለ-ጊዜውን ያስወግዱት።

የመሳሪያ ፍቃድ ጥያቄዎች ተከልክለዋል። ምንም የፋይል ሲስተም ወይም የተርሚናል ደንበኛ ችሎታዎች አይተዋወቁም። እነዚህ ገደቦች የልጁን ሁለትዮሽ በራሱ አያጠምዱም ወይም የ CLI ን የራሱን የፍቃድ ቅንብሮች አይተኩም።

ሁለቱም ቤተኛ ፅሁፎች እና ትሩፋት stdout/stderr ቢበዛ 1 MiB ቁምፊዎችን ያቆያሉ፣ ይህም አዲሱን ውፅዓት በመቁረጥ ማስታወቂያ ይጠብቃል። SDK ከመተንተኑ በፊት የግለሰብ ቤተኛ ሽቦ ፍሬም በ2 MiB ባይት የተገደበ ነው። ቋቶች በአንድ ጥያቄ ዳግም ይጀመራሉ።

`kill(sessionId)` ይልካል SIGTERM, ከዚያም SIGKILL ከአምስት ሰከንድ በኋላ ሂደቱ ካልወጣ. የቆዩ ፈጣን ጊዜዎች አድማጮችን እና የሰዓት ቆጣሪዎችን ይለቀቃሉ ነገር ግን ክፍለ-ጊዜውን ለሌላ ጥያቄ ይተዉት ፤ ደዋዮች ሲጨርሱ ለ `kill()` ወይም `killAll()` ተጠያቂ ይሆናሉ።

## ክስተቶች እና ምርመራ

ሥራ አስኪያጁ `stdout`፣ `stderr` እና `exit` ያወጣል እያንዳንዳቸው `sessionId` አላቸው። `sessionError` የጸዳ የትራንስፖርት ስህተት ሪፖርት አድርጓል። የተኳኋኝነት `error` ክስተት የሚለቀቀው ተመዝጋቢ ሲኖረው ብቻ ነው፣ ስለዚህ የጠፋ ሁለትዮሽ ያልተያዘ EventEmitter ስህተት ሊያስከትል አይችልም።

የአማራጭ መሣሪያ መልሶ መደወልን ያዘምናል `tool_call` እና `tool_call_update` ማሳወቂያዎችን የመነሻ ክፍለ ጊዜውን የአሁኑን መታጠፊያ ይመለከታል። እያንዳንዱ ማሻሻያ የመሳሪያ ጥሪ ID ይይዛል እና የውጤት ወይም የስህተት ውሂብን ሊያካትት ይችላል። ሰራተኛው የመሳሪያውን ጥሪ ያከናውናል እና ውጤቱን በቀጥታ ይቀበላል. ሁሉንም የተስተዋሉ የደመወዝ ጭነቶች እንደ የማይታመን ውሂብ አድርገው ይያዙ።

- `getSession(sessionId)` የሚተዳደር ክፍለ ጊዜ ወይም `undefined` ይመልሳል።
- `getActiveSessions()` የሚቆሙ ወይም የሚቆሙ ክፍለ ጊዜዎችን አያካትትም።
- `sendInput(sessionId, input)` የሚገኘው ለቀጥታ ውርስ አስማሚ ብቻ ነው። ቤተኛ ACP የJSON-RPC ዥረቱን ለመጠበቅ ጥሬ ግብአትን አይቀበልም።
- `killAll()` በዚያ ምሳሌ የሚተዳደር እያንዳንዱን ክፍለ ጊዜ ያቋርጣል።

## የማረጋገጫ ወሰኖች

የተወሰኑ fixtures የመነሻ handshakeን፣ text outputን፣ ውድቅ የተደረጉ
ፈቃዶችን፣ ስረዛን፣ concurrent promptsን፣ ያልተሳካ initializationን፣ process
exitን፣ output limitsን እና secret isolationን ይሸፍናሉ። ነባሮቹ የቆዩ buffer/listener
regressions እንደተሸፈኑ ይቆያሉ። እነዚህ tests ቀጥታ የGemini loginን
ወይም የተሳካ provider inferenceን አያሳዩም፤ እነዚህ በታለመው environment ውስጥ
ለየብቻ ፈቃድ ያገኘ smoke test ያስፈልጋቸዋል።

## ተዛማጅ ሰነዶች

- [የAgent protocols](./AGENT_PROTOCOLS_GUIDE.md)
- [የCLI ማስጀመሪያ ውሎች](../guides/CLI-LAUNCH-CONTRACTS.md)
- [የCLI tools](../reference/CLI-TOOLS.md)
- [የA2A server](./A2A-SERVER.md)
- [የCloud agents](./CLOUD_AGENT.md)
