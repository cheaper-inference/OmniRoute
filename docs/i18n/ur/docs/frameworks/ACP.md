# ACP registry and registered CLI launchers (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute، **CLI دریافت**، **مقامی Agent Client Protocol**، اور
**قدیمی stdio adapters** کو الگ رکھتا ہے۔ کسی نصب شدہ binary کا مل جانا اس کی
authentication، model compatibility، یا prompt سنبھالنے کی تیاری کو ثابت نہیں کرتا۔

dashboard، inventory اور custom-agent registration کے لیے `GET /api/acp/agents` اور
`POST /api/acp/agents` استعمال کرتا ہے۔ یہ صرف مقامی management routes ہیں، processes
شروع کرنے یا prompts جمع کرانے کے لیے کوئی public API نہیں ہیں۔ داخلی
`AcpManager` خودکار طور پر HTTP provider fallback نہیں بن جاتا۔

## رجسٹرڈ معاہدے

`config/cli-tools-manifest.json` بلٹ ان لانچ بائنریز، آرگومینٹس، اور بیک اینڈ موڈز کے لیے سچائی کا ذریعہ ہے۔ رجسٹری اس مینی فیسٹ سے اپنی تعریفیں اخذ کرتی ہے۔ پتہ لگانے کو 60 سیکنڈ کے لیے محفوظ کیا جاتا ہے۔

- `acp`: Gemini معاہدہ `gemini --acp` کا آغاز کرتا ہے۔ علیحدہ Antigravity CLI اندراج (`agy`) `agy --version` تحقیقات کرتا ہے اور `agy acp` شروع کرتا ہے۔ دونوں آفیشل TypeScript SDK کے ذریعے نئی لائن سے حد بندی ACP JSON-RPC کا استعمال کرتے ہیں۔
- `stdio-adapter`: دوسرے رجسٹرڈ معاہدوں میں میراثی نیو لائن ان پٹ، stdout-output اڈاپٹر برقرار رہتا ہے۔ دو سیکنڈ کی آؤٹ پٹ بیکار مدت اس کے ردعمل کو ختم کرتی ہے۔ یہ اڈاپٹر کرتا ہے۔** نہیں** ان CLIs کے لیے مقامی ACP سپورٹ کی تصدیق کریں۔

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) اور [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) کے لیے سرکاری لانچ دستاویزات دیکھیں۔ کلائنٹ آغاز، سیشن تخلیق، فوری درخواستوں، اطلاعات اور منسوخی کے لیے [آفیشل ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) استعمال کرتا ہے۔

کسٹم ایجنٹ کی تعریفیں ایڈمنسٹریٹر کے زیر کنٹرول لانچ کنٹریکٹ بنی ہوئی ہیں۔ بائنری کا اندراج اور دلائل فراہم کرتا ہے جو سرور صارف کے مقامی عمل درآمد کے مراعات پر کارروائی کرتا ہے۔ رجسٹریشن سینڈ باکس نہیں ہے۔ ورژن کی تحقیقات صرف رجسٹرڈ ایگزیکیوٹیبل اور ایک تسلیم شدہ ورژن فلیگ کو قبول کرتی ہیں۔

## اندرونی لانچ API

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

`spawn(agentId, options)` رجسٹرڈ تعریف سے قابل عمل اور دلائل کو حل کرتا ہے اور `cwd` اور `env` اپنے لانچ کے اختیارات کے طور پر قبول کرتا ہے۔ ٹرسٹڈ ایپلیکیشن کوڈ `httpMcpServers` کے ساتھ ایک علیحدہ تیسری دلیل اور مقامی سیشن کے لیے ٹول اپ ڈیٹ کال بیک پاس کر سکتا ہے۔ پہلے سے طے شدہ گرانٹ خالی ہے۔ ایجنٹ کو HTTP MCP سپورٹ کی تشہیر کرنی چاہیے اس سے پہلے کہ اسے `session/new` میں کوئی بھی سرور ڈسکرپٹرز موصول ہو جائیں۔ منیجر لانچ کے وقت گرانٹ حاصل کرتا ہے اور سیشن کی تخلیق کے لیے وہی اقدار استعمال کرتا ہے۔ Antigravity کی لانچ ایسی گرانٹ کے لیے `--process-per-session` استعمال کرتی ہے۔

بچے کو وہی آپریٹنگ سسٹم، ٹرمینل، لوکیل، اور سرٹیفکیٹ کی اجازت کی فہرست CLI لانچرز کی طرح وراثت میں ملتی ہے۔ Server/provider راز کو والدین کے ماحول سے کاپی نہیں کیا جاتا ہے۔ منتخب کردہ CLI کو درکار اسناد کو واضح طور پر پاس کیا جانا چاہیے یا اس CLI کی اپنی مقامی تصدیق کے ذریعے فراہم کیا جانا چاہیے۔ بچے کے پاس اب بھی مقامی صارف کے فائل سسٹم کی اجازتیں ہیں اور وہ اس کی اپنی تشکیل پڑھ سکتا ہے۔

## آبائی زندگی اور حدود

1. رجسٹرڈ بائنری تیار کریں، ACP شروع کریں، اور منتخب ورکنگ ڈائرکٹری میں جڑ والا ایک سیشن بنائیں۔ ابتدا میں دس سیکنڈ کی حد ہوتی ہے۔
2. ایک پرامپٹ جمع کروائیں اور صرف اس سیشن کے لیے ٹیکسٹ اطلاعات جمع کریں۔ `sendPromptResult` کیپچر شدہ متن اور وجہ کو واپس کرتا ہے مقامی فوری RPC جواب میں اطلاع دی گئی ہے۔ `sendPrompt` کسی بھی بیک اینڈ کے لیے متن واپس کرتا ہے۔
3. ایک فوری ڈیڈ لائن استعمال کریں، بشمول کسی بھی نامکمل شروعات؛ پہلے سے طے شدہ 120 سیکنڈ ہے۔ ایک ہی عمل میں کنکرنٹ پرامپٹس کو مسترد کر دیا جاتا ہے۔
4. مقامی وقت ختم ہونے پر، `session/cancel` کوشش کریں اور عمل کو ختم کریں۔ ایک پابند 100 ایم ایس ونڈو نوٹیفکیشن کو ختم ہونے سے پہلے فلش کرنے دیتی ہے۔
5. نقل و حمل کی حالت کو بند کریں اور سیشن کو ہٹا دیں جب ابتداء ناکام ہو جائے، کنکشن بند ہو جائے، عمل ختم ہو جائے، یا کالر اسے ختم کر دے۔

ٹول کی اجازت کی درخواستوں کو مسترد کر دیا گیا ہے۔ کسی فائل سسٹم یا ٹرمینل کلائنٹ کی صلاحیتوں کی تشہیر نہیں کی جاتی ہے۔ یہ پابندیاں خود چائلڈ بائنری کو سینڈ باکس نہیں کرتی ہیں یا CLI کی اپنی اجازت کی ترتیبات کو تبدیل نہیں کرتی ہیں۔

مقامی متن اور میراثی stdout/stderr دونوں حروف کی زیادہ سے زیادہ 1 MiB برقرار رکھتے ہیں، تازہ ترین آؤٹ پٹ کو تراشیدہ نوٹس کے ساتھ رکھتے ہیں۔ ایک انفرادی مقامی تار کا فریم SDK پارس کرنے سے پہلے 2 MiB بائٹس تک محدود ہے۔ بفرز فی پرامپٹ ری سیٹ۔

`kill(sessionId)` SIGTERM بھیجتا ہے، پھر SIGKILL پانچ سیکنڈ کے بعد اگر عمل ختم نہیں ہوا ہے۔ لیگیسی پرامپٹ ٹائم آؤٹ سننے والوں اور ٹائمرز کو جاری کرتا ہے لیکن سیشن کو دوسرے پرامپٹ کے لیے دستیاب چھوڑ دیتا ہے۔ کال کرنے والے ختم ہونے پر `kill()` یا `killAll()` کے ذمہ دار رہتے ہیں۔

## واقعات اور معائنہ

مینیجر `stdout`، `stderr`، اور `exit`، ہر ایک `sessionId` کے ساتھ خارج کرتا ہے۔ `sessionError` سینیٹائزڈ ٹرانسپورٹ کی خرابی کی اطلاع دیتا ہے۔ مطابقت `error` ایونٹ صرف اس وقت خارج ہوتا ہے جب اس کا ایک سبسکرائبر ہوتا ہے، لہذا غائب بائنری غیر ہینڈل EventEmitter خرابی کا سبب نہیں بن سکتی۔

اختیاری ٹول اپ ڈیٹ کال بیک ابتدائی سیشن کے موجودہ موڑ کے لیے `tool_call` اور `tool_call_update` اطلاعات کا مشاہدہ کرتا ہے۔ ہر اپ ڈیٹ میں ٹول کال ID ہوتی ہے اور اس میں نتیجہ یا غلطی کا ڈیٹا شامل ہو سکتا ہے۔ کارکن ٹول کال کرتا ہے اور اس کا نتیجہ براہ راست وصول کرتا ہے۔ تمام مشاہدہ شدہ پے لوڈز کو ناقابل اعتماد ڈیٹا سمجھیں۔

- `getSession(sessionId)` ایک منظم سیشن یا `undefined` واپس کرتا ہے۔
- `getActiveSessions()` رکے ہوئے یا روکنے والے سیشنز کو شامل نہیں کرتا ہے۔
- `sendInput(sessionId, input)` صرف لائیو لیگیسی اڈاپٹر کے لیے دستیاب ہے۔ مقامی ACP اپنے JSON-RPC سٹریم کی حفاظت کے لیے خام ان پٹ کو مسترد کرتا ہے۔
- `killAll()` ہر سیشن کو ختم کرتا ہے جس کا انتظام اس مثال سے ہوتا ہے۔

## توثیق کی حدود

Deterministic fixtures، مقامی handshake، text output، مسترد شدہ permissions،
cancellation، concurrent prompts، ناکام initialization، process exit، output limits،
اور secret isolation کا احاطہ کرتے ہیں۔ موجودہ قدیمی buffer/listener regressions بھی
بدستور شامل ہیں۔ یہ tests کسی فعال Gemini login یا کامیاب provider inference کو ثابت
نہیں کرتے؛ ان کے لیے target environment میں الگ سے authorized smoke test درکار ہے۔

## متعلقہ دستاویزات

- [ایجنٹ پروٹوکول](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI لانچ کے معاہدے](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI اوزار](../reference/CLI-TOOLS.md)
- [A2A سرور](./A2A-SERVER.md)
- [کلاؤڈ ایجنٹس](./CLOUD_AGENT.md)
