# Compression Engines (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute compression ကို engine contract များအပေါ် အခြေခံ၍ တည်ဆောက်ထားသည်။ mode တစ်ခုသည် engine တစ်ခုကို တိုက်ရိုက်
(`caveman` သို့မဟုတ် `rtk`) အသုံးပြုနိုင်သကဲ့သို့ engine အများအပြားကို သတ်မှတ်ထားသောအစီအစဉ်အတိုင်း လုပ်ဆောင်သည့် အဆုံးအဖြတ်တိကျသော stacked pipeline ကိုလည်း အသုံးပြုနိုင်သည်။

## မုဒ်များ

| မုဒ်         | အင်ဂျင်လမ်းကြောင်း                                                                                             | ရည်ရွယ်ထည့်သွင်းခြင်း။                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `off`        | မရှိ                                                                                                           | တိကျသေချာစွာ ထိန်းသိမ်းခြင်း။                                        |
| `lite`       | Caveman ပေါ့ပေါ့ပါးပါး ကူညီသူများ                                                                              | အမြဲတမ်း သန့်ရှင်းရေးလုပ်ရန် အန္တရာယ်နည်းပါးသည်။                     |
| `standard`   | ဂူသမား                                                                                                         | သဘာဝဘာသာစကားမျာ ငွေ့ရည်ဖွဲ့မှု                                       |
| `aggressive` | Caveman + history/tool အကျဉ်းချုပ်များ                                                                         | ရှည်လျားသော chat sessions များ                                       |
| `ultra`      | Caveman + တံစဉ်များကိုကူညီသူများ                                                                               | ဆက်စပ်-ကန့်သတ် ပြန်လည်ရယူခြင်း။                                      |
| `rtk`        | RTK                                                                                                            | Terminal၊ shell၊ build၊ test နှင့် git output တို့                   |
| `omniglyph`  | OmniGlyph                                                                                                      | မူရင်းပံ့ပိုးပေးသူဝါယာကြိုးပေါ်ရှိ အကြောင်းအရာ-အဖြစ်-ပုံ             |
| `stacked`    | ပိုက်လိုင်း။ တောင်းဆိုချက်မူရင်းမှာ `session-dedup -> lite` ဖြစ်သည်။ `rtk -> caveman` သည် ရွေးချယ်ဝင်ရောက်သည်။ | ကိရိယာမှတ်တမ်းများနှင့် စကားပြေများ ရောနှောကာ အများဆုံး စုဆောင်းသည်။ |

### OmniGlyph ချုံ့ထားသော ပရိုဖိုင်များ

`omniglyph` အင်ဂျင် (ပက်ကေ့ဂျ် `omniglyph`၊ 1.4.0 +) သည် ဖိသိပ်မှုဆက်တင်များတွင် `omniglyph.profile` မှတဆင့် ကမ္ဘာအနှံ့သတ်မှတ်ခြင်း သို့မဟုတ် တန်းစီထားသော ပိုက်လိုင်း၏ အဆင့်သတ်မှတ်မှုမှတဆင့် အဆင့်သတ်မှတ်ခြင်း-

| ကိုယ်ရေးအကျဉ်း | နယ်နိမိတ်                                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `aggressive`   | ပုံသေ။ ထုတ်ဝေထားသော ပြေစာများတွင် — ပုံများစနစ်၊ ကိရိယာစာရွက်စာတမ်းများနှင့် သိပ်သည်းသောမှတ်တမ်းတို့ကို တိုင်းတာသည့် မူဝါဒ           |
| `balanced`     | တိုက်ရိုက်ပြည်နယ်ဇာတိကို ထိန်းသိမ်းထားပြီး နောက်ဆုံး 8 အလှည့်ကို ကာကွယ်ပေးသည်၊ အဟောင်းများကို ပိတ်ထားသော မှတ်တမ်းကို ပြိုကျစေသည်။    |
| `coding-safe`  | အခွင့်အာဏာ၊ ကိရိယာအစီအစဉ်များနှင့် တိုက်ရိုက်တူးလ်ထွက်ရှိမှုကို မူရင်းအတိုင်း ထိန်းသိမ်းထားပြီး နောက်ဆုံး 12 အလှည့်ကို ကာကွယ်ပေးသည်။ |
| `passthrough`  | ပြောင်းလဲခြင်းမရှိဘဲလမ်းကြောင်းများ; အင်ဂျင်က ခုန်နေတယ်။                                                                             |

ကိုယ်ရေးအကျဉ်းက တစ်ခုပါ။** မျက်နှာကျက်၊ ကြမ်းပြင်မဟုတ်ပါ။** : ပက်ကေ့ဂျ်ရှိ `mergeCompressionProfileOptions` ခေါ်ဆိုသူတစ်ဦးအား ပရိုဖိုင်ပိတ်ထားသော ဆုံးရှုံးမှုလမ်းကြောကို ပြန်ဖွင့်ရန် ငြင်းဆိုထားသောကြောင့် `preserveSystemPrompt: false` `coding-safe` အောက်တွင် စနစ်ချုံ့မှုကို ပြန်ဖွင့်၍မရပါ။

ဤကုဒ်ဘေ့စ်ပေါ်တွင် တိုင်းတာသည်- `coding-safe` နှင့် `balanced` `minCompressChars` ၎င်း၏အမြင့်ဆုံးအထိ မြှင့်တင်ပြီး စနစ်၊ ကိရိယာ အစီအစဉ်များနှင့် တူးလ်ရလဒ်များကို မူရင်းအတိုင်း ထားရှိသည်၊ ထို့ကြောင့် စုဆောင်းမှတ်တမ်းမရသေးသော စက်ရှင်သည် `below_min_chars` တွင် ရပ်သွားပြီး အင်ဂျင်သည် ဘာမှမပြောင်းလဲပါ။ ထို့ကြောင့် ပုံသေသည် အလုံခြုံဆုံးပရိုဖိုင်ထက် `aggressive` ဖြစ်သည်။

ပက်ကေ့ဂျ်သည် ၎င်း၏ ပတ်၀န်းကျင်ဖွဲ့စည်းပုံမှ ၎င်း၏ကိုယ်ပိုင်မော်ဒယ်နယ်ပယ်နှင့် ပရိုဖိုင်ကို ဖြေရှင်းပေးသည်။ OmniRoute ဆုံးဖြတ်ချက်ကို ဘယ်သောအခါမှ လွှဲအပ်မည်မဟုတ်ပါ- ဒက်ဒီသည် ပက်ကေ့ဂျ်၏ အချုပ်ချယ်ဆုံးနယ်ပယ်တွင် မော်ဒယ်တံခါးကို ပင်ထိုးထားသောကြောင့် လက်ခံသူပတ်ဝန်းကျင်ဆက်တင်များက ခွင့်ပြုစာရင်းကိုသာ ကျဉ်းစေပြီး OmniRoute၏ တိုင်းတာဖြတ်ပိုင်းများကို ဘယ်သောအခါမှ မချဲ့ပါ။

## အင်ဂျင်မှတ်ပုံတင်

မှတ်ပုံတင်သည် `open-sse/services/compression/engines/registry.ts` တွင်နေထိုင်သည်။ အင်ဂျင်များသည် မျှဝေထားသော စာချုပ်ကို ထုတ်ဖော်သည်-

- `id`: `caveman` သို့မဟုတ် `rtk` ကဲ့သို့သော တည်ငြိမ်သောအင်ဂျင်အိုင်ဒီ
- `apply(text, config)`: stacked ပိုက်လိုင်းများဖြင့် အသုံးပြုသည့် အမွေဆက်ခံမှု လမ်းကြောင်း
- `compress(input, config)`: စာသား + ကိန်းဂဏာန်းများကို ပြန်ပို့သည့် ပင်မလုပ်ဆောင်မှုလမ်းကြောင်း
- `getConfigSchema()`: မှန်ကန်သော config ၏ JSON-Schema-like ပုံသဏ္ဍာန်ကို ပြန်ပေးသည်။
- `validateConfig(config)`: `{ valid, errors[] }` ပြန်ပေးသည်။

မှတ်ပုံတင်ခြင်းသည် လက်ခံခြင်းမပြုမီ `assertValidEngine()` နှင့် `validateConfig(defaultConfig)` ခေါ်ဆိုသော အဆင့်မြင့်ကိစ္စများအတွက် `registerCompressionEngine(engine)` (သို့မဟုတ် `registerEngine` ) ကိုအသုံးပြုသည်။ runtime တွင်အင်ဂျင်ကိုဖယ်ရှားရန် `unregisterCompressionEngine(id)` သုံးပါ။

`strategySelector.ts` compression မလုပ်ဆောင်မီတွင် built-in အင်ဂျင်များကိုမှတ်ပုံတင်သည်။ ၎င်းသည် အစမ်းကြည့်ရှုခြင်း၊ runtime compression၊ stacked mode၊ tests နှင့် အနာဂတ် engines များကို တူညီသော execute လမ်းကြောင်းကို အသုံးပြုခွင့်ပေးပါသည်။

### MCP ဖော်ပြချက် ချုံ့ခြင်း (ဆက်စပ်)

သီးခြား registry သည် MCP tool ဖော်ပြချက် metadata ကို registry-level — တွင် `open-sse/mcp-server/descriptionCompressor.ts` နှင့် [MCP-SERVER.md](../frameworks/MCP-SERVER.md) ကြည့်ပါ ။ ၎င်းသည် Caveman စည်းမျဉ်းများကို ပြန်လည်အသုံးပြုသော်လည်း payloads မတောင်းဆိုဘဲ tool metadata တွင် လုပ်ဆောင်သည်။

### အပိုတပ်ဆင်ထားသောအင်ဂျင်များ

Caveman၊ RTK နှင့် LLMLingua-2 တို့ကိုကျော်လွန်၍ registry သည် ဆုံးရှုံးမှုမရှိသော အထူးပြု/ဖွဲ့စည်းပုံဆိုင်ရာအင်ဂျင်အများအပြားကို သင်္ဘောများ ( stacked ပိုက်လိုင်းများ၊ ကစားကွင်းနှင့် စမ်းသပ်မှုများဖြင့် အသုံးပြုသည်) ။

| အင်ဂျင်            | အိုင်ဒီ          | အဲဒါက ဘာလဲ။                                                                                                                                                                                                                     |
| ------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                | `ccr`            | Content-Compress-Retrieve (H4)- ကြီးမားသော ဆက်စပ်နေသော စာသားဘလောက်များကို အကြောင်းအရာ-ဖြေရှင်းထားသော အကိုးအကားများဖြင့် အစားထိုးသည်၊ ထို့ကြောင့် repeated/large ဘလောက်များကို တစ်ကြိမ်ပို့ပြီး ယင်းနောက် ကိုးကားပါသည်။          |
| ခေါင်းခန်း         | `headroom`       | SmartCrusher (H3 + N5): တစ်သားတည်းဖြစ်နေသော JSON-array payloads ၏ဆုံးရှုံးမှုမရှိသောဇယားကွက်များကို ကော်လံမာ `[N rows]` ပုံစံသို့ ပေါင်းစပ်ခြင်း။                                                                               |
| ionizer            | `ionizer`        | CCR အကြောင်းအရာ-လိပ်စာကိုးကားမှုအဖြစ် elided အလယ်ကို သိမ်းဆည်းကာ အလွန်ကြီးမားသော တစ်သားတည်းဖြစ်တည်နေသော လုပ်ကွက်များအတွက်Head/middle/tail အတန်းနမူနာ။                                                                           |
| session-dedup      | `session-dedup`  | အကြောင်းအရာ-လိပ်မူထားသော အလှည့်အပြောင်းတစ်ခုထပ်ပွားခြင်း (TokenMizer-မှုတ်သွင်းထားသော-- တူညီသောစက်ရှင်၏အစောပိုင်းအလှည့်များတွင် မြင်တွေ့ခဲ့ရသည့်စာသားကို ဖယ်ရှားသည်။                                                            |
| စာဖတ်ခြင်း-ဘဝသံသရာ | `read-lifecycle` | ဝင်ပါ၊ မူရင်းပိတ်ပါ။ တင်းကြပ်စွာ နောက်ပိုင်း Read/Write တူညီသောလမ်းကြောင်းကိုထိသည်နှင့် Read tool-ရလဒ်ကို တိုတိုပင်တိုင်သို့ ခေါက်သိမ်းသည်။ Lossy နှင့် semantic- ၎င်းသည် စောစောက ပေးပို့ပြီးသော မက်ဆေ့ဂျ်ကို ပြန်လည်ရေးသားသည်။ |

**CCR retrieve-protocol ညွှန်ကြားချက် (#8033):** တောင်းဆိုချက်တစ်ခုတွင် CCR ≥ 1 ဘလောက်ကို ပထမဆုံးအကြိမ် အစားထိုးသည့်အခါ အင်ဂျင်သည် ခေါ်ဆိုသူကို အမှတ်အသားပြု → `[CCR protocol]` ဆိုင်ရာ စာချုပ်ကို သင်ကြားပြသပေးသည့် တစ်ခုတည်းသော၊ အစွမ်းထက် — `system` မက်ဆေ့ဂျ်ကို အင်ဂျင် `[dedup:ref sha=...]` `[CCR retrieve hash=<24hex> chars=N]` သည် "သမိုင်းကိုပြန်ကြည့်ပါ" ဆိုသည်မှာ "ကိရိယာကိုခေါ်ဆိုခြင်း" မဟုတ်ပါ။ မှတ်စုကို ထိုးသွင်းသည်။** ခေါ်ဆိုသူ၏ကြော်ငြာထားသော `tools[]` သည် အမှန်တကယ် `omniroute_ccr_retrieve` သို့ရောက်ရှိနိုင်ကြောင်း သက်သေပြသောအခါမှသာ** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — ရိုးရှင်းသော OpenAI-သဟဇာတရှိသော ခေါ်ဆိုသူသည် ၎င်းကိရိယာမပါဘဲ လက်လှမ်းမမီနိုင်သော အရာတစ်ခုကို ခေါ်ရန် ညွှန်ကြားချက်ကို ဘယ်သောအခါမှ မရရှိပါ။ မထိုးမီ စစ်သူကြီးအတွက် မက်ဆေ့ခ်ျမှတ်တမ်းကို စကင်န်ဖတ်ခြင်းဖြင့် Ideempotency ကို ပြဋ္ဌာန်းထားသောကြောင့် အလှည့်ပေါင်းများစွာ တောင်းဆိုမှုများ (ယခင်မက်ဆေ့ချ်များကို ပြန်လည်ဖွင့်ခြင်း) သည် အလှည့်တွင် တစ်ကြိမ် မှတ်စုကို စည်းမထားပါ။

### ဆက်စပ်မှု

`compressToolResults` အဆင့်ဆက်တင်ကို မူရင်းအတိုင်း ပိတ်ထားသည်။ ဤဆုံးရှုံးမှုရွေးချယ်မှုတွင် စာသားသီးသန့် OpenAI ချတ်နှင့် Anthropic ကိရိယာသည် နောက်ဆုံးအသုံးပြုသူအလှည့်ကို စာသားဖြင့် နောက်ဆုံးအသုံးပြုသူအလှည့်တွင် အနည်းဆုံး စာလုံးရေ 1,000 ရလဒ်ကို အမှတ်ပေးသည်။ ၎င်းသည် အရင်းအမြစ်ကုဒ်နှင့်တူသော ရလဒ်များကို အမှားအယွင်းများအဖြစ် အမှတ်အသားပြုပြီး အထွက်ကို ထိန်းသိမ်းထားသည်။ အလွတ်လိုင်းများ၊ Markdown ခေါင်းစီးများ၊ လိုင်းကုဒ်များ၊ ခြံခတ်ထားသော ကုဒ်တုံးများနှင့် နံပါတ်များ၊ လမ်းကြောင်းများ၊ URLs၊ အမှားအယွင်းများ ရှေ့နောက်ဆက်တွဲများ၊ stack frames သို့မဟုတ် `key=value` အတွဲများကို စာလုံးဘတ်ဂျက်ပြင်ပတွင် ထိန်းသိမ်းထားပါသည်။

## ဂူသမား

Caveman မုဒ်သည် သာမန်စကားပြေ၏ semantic condensation ကို အာရုံစိုက်သည်-

- ခြံစည်းရိုးခတ်ထားသော ကုဒ်တုံးများ၊ URLs၊ JSON၊ လမ်းကြောင်းများ၊ နှင့် ဖွဲ့စည်းတည်ဆောက်ထားသော အချက်အလက်များကို ထိန်းသိမ်းသည်။ ၎င်း၏လိုင်းအများစုသည် ကုဒ် (`caveman.ts:241`) ကဲ့သို့ အားကောင်းနေမှသာ ကာရံထားသော လိုင်းပေါင်းစုံကုဒ်ကို အကာအကွယ်ပေးသည်
- အဖြည့်ခံ၊ အကာအရံများ၊ ထပ်ခါတလဲလဲ အကြောင်းအရာနှင့် စကားအသုံးအနှုန်းများကို ဖယ်ရှားသည်။
- `open-sse/services/compression/rules/` တွင် ဘာသာစကား-သိရှိနိုင်သော ဖိုင်စည်းမျဉ်း packs များကို ပံ့ပိုးပေးသည်။
- အမွေအနှစ် `standard`၊ `aggressive` နှင့် `ultra` မုဒ်များမှတဆင့် ရရှိနိုင်ပါသည်။

ဒက်ရှ်ဘုတ်မျက်နှာပြင်သည် `Dashboard -> Context & Cache -> Caveman` ဖြစ်သည်။

Caveman အထက်စီးကြောင်းတွင် `~75%` အထွက်တိုကင်များ နည်းပါးလာခြင်း၊ `22-87%` အကွာအဝေးရှိ စံသတ်မှတ်ချက်များတွင် `65%` ပျမ်းမျှထွက်ရှိမှု ချွေတာရေး နှင့် `~46%` ထည့်သွင်းမှု-ချုံ့ခြင်းတူးလ်တစ်ခုတို့ကို အစီရင်ခံသည်။ OmniRoute သည် stacked prompt/context စုဆောင်းမှုများကိုမှတ်တမ်းတင်သောအခါ Caveman input-side နံပါတ်ကိုအသုံးပြုသည်; Caveman အထွက်မုဒ်သည် သီးခြားတုံ့ပြန်မှု-အပြုအမူအင်္ဂါရပ်အဖြစ် ကျန်ရှိနေပါသည်။

## RTK

RTK mode သည် command နှင့် tool output ကိုအာရုံစိုက်သည်-

- `git status`၊ `git branch`၊ `git diff`၊ Vitest/Jest/Pytest၊ Cargo/Go စမ်းသပ်မှုများ၊ TypeScript/Vite/Webpack တည်ဆောက်မှုများ၊ ESLint၊ npm audit/installs၊ Docker မှတ်တမ်းများ၊ shell `find`/`grep`၊ stack traces နှင့် ယေဘုယျမှတ်တမ်းများကဲ့သို့သော အထွက်အတန်းများကို ရှာဖွေတွေ့ရှိသည်
- `open-sse/services/compression/engines/rtk/filters/` မှ built-in JSON စစ်ထုတ်မှုများကိုအသုံးပြုသည် (အရေအတွက်အတွက် `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` run)
- RTK ပုံစံ ကြေငြာပိုက်လိုင်းကို ပံ့ပိုးသည်- ANSI ဖယ်ထုတ်ခြင်း၊ အစားထိုးခြင်း၊ ကိုက်ညီသော အထွက်တိုတောင်းသော ဆားကစ်၊ strip/keep လိုင်းများ၊ တစ်လိုင်းဖြတ်တောက်ခြင်း၊ head/tail/max-line ဖြတ်တောက်ခြင်း နှင့် အချည်းနှီးသော နောက်ပြန်ဆွဲ
- `.rtk/filters.json` နှင့် `DATA_DIR/rtk/filters.json` ရှိ ကမ္ဘာလုံးဆိုင်ရာ စစ်ထုတ်မှုများကို ပံ့ပိုးပေးပါသည်။
- ANSI အစီအစဥ်များ၊ တိုးတက်မှုဆူညံသံ၊ ထပ်ခါတလဲလဲ လိုင်းများနှင့် အကူအညီမဖြစ်နိုင်သော ဘွိုင်လာပြားများကို ဖယ်ထုတ်သည်။
- အရေးယူနိုင်သော မအောင်မြင်မှုများ၊ သတိပေးချက်များ၊ အကျဉ်းချုပ်များ၊ ပြောင်းလဲထားသောဖိုင်များနှင့် အမြီးပိုင်းဆက်စပ်မှုကို ထိန်းသိမ်းထားသည်။
- အပြေးရလဒ်လိုင်းများ (`VET_OK`၊ `exit code 0`၊ `SUCCESS`၊ ၎င်း၏ကိုယ်ပိုင် `[rtk:...]` အမှတ်အသားများ) ကို မျဉ်းအဆင့်များမှတဆင့် ထိန်းသိမ်းထားသည်- `error`/`fail` စတိုင် အဖြေရှာခြင်းများကိုသာ ယခင်က ကာကွယ်ထားသောကြောင့် `warning:` လိုင်းတစ်ခုနှင့် ကိုက်ညီသော စာရင်းတစ်ခုသည် ပြေးပြီးသွားသည့် တစ်ခုတည်းသော အထောက်အထားကို ဖျက်လိုက်သည်
- runs a filter's line-deleting stages (`includePatterns` / `dropPatterns` / `collapsePatterns`) only when the command is confirmed (detector confidence `>= 0.5`, or the filter's own command pattern matched), because filter selection also falls back to content regexes and one content hit is confidence `0.25`: `cat README.md` was coming back as the two `* bullet` lines that matched the `git-branch` filter
- ဖိုင်တစ်ခုလျှင် ဖိုင်များစွာကို ပေါင်းစပ်ထားသည့် ကိရိယာရလဒ် (`--- path ---`, `=== path ===`, `<file path=...>`) ကိုဖယ်ထုတ်သည် ထို့ကြောင့် အလယ်ရှိဖိုင်များသည် တစ်တုံးလုံး head/tail ဖြတ်တောက်မှုတစ်ခုနောက်ကွယ်တွင် ပျောက်ကွယ်သွားမည့်အစား ၎င်းတို့၏ ခေါင်းစီးနှင့် အကြောင်းအရာကို သိမ်းဆည်းထားမည်ဖြစ်သည်။
- စစ်မှန်သောစီမံခန့်ခွဲမှုလမ်းကြောင်းများမှတဆင့် recovery/debugging အတွက် ပြန်လည်ပြင်ဆင်ထားသော ကုန်ကြမ်းအထွက်ကို စိတ်ကြိုက်ရွေးချယ်နိုင်သည်။

ဒက်ရှ်ဘုတ်မျက်နှာပြင်သည် `Dashboard -> Context & Cache -> RTK` ဖြစ်သည်။

စိတ်ကြိုက်စစ်ထုတ်မှုများ၊ ယုံကြည်ရန်၊ အတည်ပြုရန်နှင့် ကုန်ကြမ်း-ထွက်ရှိမှု ပြန်လည်ရယူခြင်းအတွက် လည်ပတ်မှုအသေးစိတ်အချက်များ [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md) တွင် နေထိုင်သည်။

RTK အထက်စီးကြောင်းတွင် အမိန့်-အထွက်ချုံ့မှုအတွက် `60-90%` သိမ်းဆည်းမှုများကို အစီရင်ခံသည်။ ၎င်း၏ README ဥပမာတွင် `~118,000` တိုကင်များမှ `~23,900` `79.7%` 30 မိနစ်ကြာ Claude ကုဒ်ဆက်ရှင်ကို ပြသထားသည်။

## LLMLingua-2 (Semantic Pruning)

LLMLingua-2 မုဒ်သည် rule-based Caveman နှင့် RTK engine များကို ဖြည့်စွက်ပေးရန်အတွက်
သေးငယ်သော ONNX token classifier ကို အသုံးပြု၍ prose အပေါ် **semantic token pruning** ကို
လုပ်ဆောင်သည်-

- system မဟုတ်သော message များအတွင်းရှိ prose ကိုသာ ချုံ့ပေးသည်။ fenced code block များနှင့်
  ထိန်းသိမ်းထားရမည့် အခြား construct များကို မည်သည့်အခါမျှ ပြောင်းလဲမည်မဟုတ်ပါ
- `@atjsh/llmlingua-2` backend ( `@huggingface/transformers` မှတစ်ဆင့် ONNX) ကို
  worker thread အတွင်း လုပ်ဆောင်သဖြင့် model inference သည် request event loop ကို
  မည်သည့်အခါမျှ ပိတ်ဆို့မည်မဟုတ်ပါ
- **stackable** (`stackPriority` 35) ဖြစ်သည်။ stacked pipeline တစ်ခုအတွင်း structural engine
  များ (CCR, session-dedup, headroom, Caveman) အပြီးတွင်၊ `ultra` မတိုင်မီ လုပ်ဆောင်သည်။
  အကြောင်းမှာ semantic pruning သည် structural အဆင့်ဖြင့် ချုံ့ပြီးသားစာသားပေါ်တွင်
  အထိရောက်ဆုံး ဖြစ်သောကြောင့်ဖြစ်သည် — ဥပမာ
  `rtk -> caveman -> llmlingua`
- **မည်သည့် error မဆို fail-open လုပ်သည်** (မရှိသော optional dependency များ၊ worker spawn၊
  model load၊ inference သို့မဟုတ် timeout) → မူရင်းစာသားကို မပြောင်းလဲဘဲ ပြန်ပေးပြီး
  error မဖြစ်စေပါ

Engine တည်နေရာမှာ `open-sse/services/compression/engines/llmlingua/` ဖြစ်သည်။ Dashboard
မျက်နှာပြင်မှာ `Dashboard -> Context & Cache -> LLMLingua` ဖြစ်သည်။

### Models

မူရင်း model သည် **TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~57 MB၊
မြန်ဆန်) ဖြစ်သည်။ ပိုမိုတိကျမှုမြင့်သော **BERT-base** model (`Arcoldd/llmlingua4j-bert-base-onnx`,
~710 MB) ကို engine config ၏ `model` field မှတစ်ဆင့် အသုံးပြုနိုင်သည်။
`@huggingface/transformers` သည် ရွေးချယ်ထားသော model ကို ပထမဆုံးခေါ်ဆိုချိန်တွင်
HuggingFace Hub မှ `${DATA_DIR}/models/llmlingua` သို့ lazy ဖြင့် download လုပ်သည်
(`modelStore.ts`)။ ထိုအစား `modelPath` config override သည် local copy တစ်ခုသို့
ညွှန်ပြနိုင်သည် (offline / air-gapped install များအတွက်)။

### Optional dependencies & on-demand install

Prunable LLMLingua runtime peer stack သည် **optional** ဖြစ်သည်။ Package နှစ်ခုကို
`package.json` တွင် `optionalDependencies` အဖြစ် ကြေညာထားပြီး production build မှ
**external** အဖြစ် ထားရှိသည် (`scripts/build/prepublish.ts` သည် ၎င်းတို့ကို bundle
မလုပ်ပါ)။

| Package              | Version (pin) | Notes                                                    |
| -------------------- | ------------- | -------------------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`       | Entry package; အခြား package များကို peer အဖြစ် ကြေညာသည် |
| `js-tiktoken`        | `^1.0.20`     | Tokenizer                                                |

`@huggingface/transformers` ကို `^4.2.0` တွင် pin လုပ်ထားသည် (local embeddings path နှင့်
မျှဝေသုံးပြီး standalone bundle ထဲသို့လည်း trace လုပ်ထားသည်)။ `@atjsh/llmlingua-2@2.0.5`
သည် ၎င်းကို `"^3.5.2 || ^4.0.0"` ဖြင့် peer အဖြစ် သတ်မှတ်ထားသောကြောင့် Transformers.js v3
နှင့် v4 နှစ်မျိုးလုံးကို support လုပ်သည်။ 2.0.4 မှစ၍ `@atjsh/llmlingua-2` သည်
`@tensorflow/tfjs` ကို မလိုအပ်တော့သဖြင့် SLM stack ထဲမှ အကြီးမားဆုံး single contributor
(TensorFlow.js) ကို ဖယ်ရှားနိုင်ခဲ့သည်။ အထက်ဖော်ပြပါ package နှစ်ခုသာ prunable SLM
peer များဖြစ်သည်။ ပုံမှန် `npm install` (dev) သည် optional dependency များကို
မချန်လှပ်ထားပါက optional stack ကို အလိုအလျောက် install လုပ်ပေးသည်။

**On-demand ဖြစ်ရသည့်အကြောင်းရင်း:** npm-published package၊ standalone bundle နှင့် Docker
image တို့တွင် size ကို သေးငယ်စွာ ထိန်းသိမ်းရန် ဤ dependency များ မပါဝင်ပါ။ ၎င်းတို့မရှိပါက
worker ၏ dependency gate (`worker.ts` ထဲရှိ `@atjsh/llmlingua-2` resolve probe) သည်
fail ဖြစ်ပြီး engine က **တိတ်တဆိတ် fail-open လုပ်သည်** — LLMLingua ကို ရွေးချယ်ခြင်းသည်
no-op ဖြစ်သွားကာ (စာသားကို မပြောင်းလဲဘဲ ပြန်ပေးပြီး error log မရေးပါ)။ Pruned environment
တစ်ခုတွင် ၎င်းကို activate လုပ်ရန် optional stack ကို install လုပ်ပါ-

```bash
# package.json optionalDependencies တွင် ကြေညာထားသော version များသို့ pin လုပ်ပါ
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

`@tensorflow/tfjs` ကို ဖယ်ရှားခြင်း (2.0.4+) ကြောင့် ယခင်က အဓိကဖြစ်ခဲ့သော ~800 MB
contributor ကို ဖယ်ရှားနိုင်ခဲ့သည် — ကျန်ရှိသော footprint မှာ transformers.js နှင့်
onnxruntime-node runtime များအပြင် ပထမဆုံးအသုံးပြုချိန်တွင် download လုပ်မည့် TinyBERT
model (~57 MB) ဖြစ်သည် (npm မှတစ်ဆင့် မဟုတ်ပါ)။

Environment အလိုက်-

- **Dev / `npm install`** — `--omit=optional` (သို့မဟုတ် `--no-optional`) ကို မသုံးထားပါက
  အလိုအလျောက် install လုပ်ပေးသည်။ လုပ်ဆောင်ရန် မလိုပါ။
- **Global npm (`npm i -g omniroute`) / standalone** — အထက်ပါ install command ကို
  install လုပ်ထားသော package directory အတွင်းတွင် လုပ်ဆောင်ပါ၊ သို့မဟုတ် optional
  dependency များကို မချန်လှပ်ဘဲ ပြန်လည် install လုပ်ပါ။
- **Docker** — derived image layer တစ်ခုအတွင်း install command ကို ထည့်ပါ။ ထုတ်ဝေထားသော
  image သည် ဒီဇိုင်းအရ slim ဖြစ်သည်။
- **VPS (PM2)** — app ၏ `node_modules` ထဲသို့ install လုပ်ပြီး worker က gate ကို
  ပြန်လည်စစ်ဆေးနိုင်ရန် process ကို restart လုပ်ပါ။
- **Next.js standalone (`npm run build` → `.build/next/standalone/server.js`)**။ Command သည်
  native dependency များကို စစ်ဆေးပြီး Next.js ကို build လုပ်ကာ build အောင်မြင်ပြီးနောက်
  `scripts/build/colocate-standalone.mjs` ကို လုပ်ဆောင်သည်။ Colocation script သည် worker ကို
  esbuild ဖြင့် bundle လုပ်ပြီး optional dependency များကို standalone tree ထဲသို့ copy
  လုပ်သည်၊ အကြောင်းမှာ Next.js trace သည် ၎င်းတို့ကို ချန်လှပ်ထားသောကြောင့်ဖြစ်သည်။
  Colocation သည် idempotent ဖြစ်ပြီး dependency များ မရှိပါက engine သည် fail-open လုပ်သည်။

**Active ဖြစ်နေကြောင်း အတည်ပြုရန်:** LLMLingua ကို ရွေးချယ်ထားစဉ် အမှန်တကယ် prose သည်
တိုသွားရမည် (ထိုအချိန်တွင် engine သည် fail-open မလုပ်တော့ပါ)။ ထို့အပြင် ပထမဆုံး request
သည် model ကို `${DATA_DIR}/models/llmlingua` သို့ download လုပ်စေမည်။ Gate သည်
`@atjsh/llmlingua-2` တစ်ခုတည်းကိုသာ ရည်ရွယ်ချက်ရှိရှိ probe လုပ်သည် — အခြား peer များသည်
ESM-only ဖြစ်ပြီး ရှိနေသည့်တိုင် `require.resolve` က ၎င်းတို့အပေါ် throw လုပ်သောကြောင့်ဖြစ်သည်။
ထို့ကြောင့် `import()` အချိန်တွင် peer တစ်ခုခု အမှန်တကယ် မရှိပါက worker သည် fail-open
ဆက်လက်လုပ်ဆောင်မည်ဖြစ်သည်။

## အဆင့်ဆင့်ချိတ်ဆက်ထားသော Pipeline များ

Stacked mode သည် pipeline အဆင့်များကို အစဉ်လိုက် လုပ်ဆောင်သည်။ မူလသတ်မှတ်ချက်မှာ-

```txt
rtk -> caveman
```

Prompt တစ်ခုတွင် command output ကို လူသား သို့မဟုတ် assistant ရေးသားသည့် စာသားနှင့် ပေါင်းစပ်ထားသော coding-agent session များအတွက် ဤ mode ကို အသုံးပြုပါ။ RTK သည် ဆူညံနေသော tool log များကို ဦးစွာ လျှော့ချပေးပြီး၊ ထို့နောက် Caveman က ကျန်ရှိသော သဘာဝဘာသာစကားကို ချုံ့ပေးသည်။

Pipeline အဆင့်များကို compression setting များရှိ `stackedPipeline` ဖြင့် သို့မဟုတ် compression combo များမှတစ်ဆင့် သတ်မှတ်နိုင်သည်။

Engine နှစ်ခုစလုံးက အကျုံးဝင်သော payload တစ်ခုတည်းကို လျှော့ချသည့်အခါ ချွေတာမှုများ ဆင့်ပွားတိုးလာသည်-

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP Accessibility Tree Filter

MCP accessibility-tree smart filter သည် prompt များ သို့မဟုတ် context ပေါ်တွင်မဟုတ်ဘဲ MCP **tool result များ** ပေါ်တွင် လုပ်ဆောင်သော execution ပြီးနောက် compression layer တစ်ခုဖြစ်သည်။ ၎င်းသည် Playwright၊ computer-use နှင့် browser-automation MCP server များကဲ့သို့သော tool များမှ ပြန်ပေးသည့် ရှည်လျားအသေးစိတ်သော accessibility-tree နှင့် browser snapshot payload များကို ပစ်မှတ်ထားသည်။

### ၎င်းလုပ်ဆောင်သည့်အရာများ

1. **ဆူညံမှုဖယ်ရှားခြင်း** — အလွတ်ဖြစ်နေသော generic/text entry များကို ဖယ်ရှားသည် (`- generic:`, `- text: ""`)
2. **အဆင့်တူ item များ ချုံ့ခြင်း** — ဆက်တိုက်ရှိသော line ≥ `collapseThreshold` (မူလတန်ဖိုး 30) သည် တည်ဆောက်ပုံဆိုင်ရာ ထပ်ကျော့မှုများဖြစ်နေပါက၊ ၎င်းတို့ကို ပထမ `collapseKeepHead` (မူလတန်ဖိုး 10) line များ + အရေအတွက်အနှစ်ချုပ် + နောက်ဆုံး `collapseKeepTail` (မူလတန်ဖိုး 5) line များအဖြစ် ချုံ့သည်
3. **Ref ထိန်းသိမ်းခြင်း** — Playwright/computer-use အတွက် လိုအပ်သော `[ref=eXX]` anchor များကို မည်သည့်အခါမျှ မပြောင်းလဲပါ
4. **အတင်းအကျပ်ဖြတ်တောက်ခြင်း** — ချုံ့ပြီးနောက် စာသားသည် `maxTextChars` (မူလတန်ဖိုး 50,000) ကို ကျော်လွန်နေသေးပါက၊ agent က ဆက်လက်လုပ်ဆောင်နိုင်စေရန် navigation အရိပ်အမြွက်တစ်ခုနှင့်အတူ ဖြတ်တောက်သည်

### Engine တည်နေရာ

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() ဝင်ပေါက်
  collapseRepeated.ts ← အဆင့်တူ item များ ချုံ့သည့် algorithm
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### ဖွဲ့စည်းသတ်မှတ်ချက်

Global setting များရှိ `compression.mcpAccessibility` (migration 056) ဖြင့် ထိန်းချုပ်သည်။ မူလ config-

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Filter ကို `type` သည် `"text"` ဖြစ်ပြီး အလျားသည် `minLengthToProcess` ထက်ကျော်သော tool-result payload များတွင်သာ အသုံးချသည်။ ၎င်းသည် prompt compression သို့မဟုတ် request payload များအပေါ် သက်ရောက်မှုမရှိပါ။

### မျှော်မှန်းထားသော ချွေတာမှု

စာမျက်နှာ၏ ရှုပ်ထွေးမှုအပေါ်မူတည်၍ browser snapshot tool result များတွင် 60–80% ချွေတာနိုင်သည်။ Collapse algorithm သည် line အရေအတွက်အလိုက် O(n) ဖြစ်ပြီး ထပ်တိုး latency မှာ မဆိုစလောက်သာ ဖြစ်သည်။

### ဤ filter နှင့် အထက်ပါ compression engine များ၏ ကွာခြားချက်

| ကဏ္ဍ              | Caveman / RTK / Stacked       | MCP accessibility filter               |
| ----------------- | ----------------------------- | -------------------------------------- |
| ပစ်မှတ်           | Request prompt များ / context | MCP tool result များ                   |
| အစပျိုးမှု        | Compression mode setting      | `compression.mcpAccessibility.enabled` |
| သက်ရောက်မှုနယ်ပယ် | SSE message အားလုံး           | Tool result များသာ                     |
| Ref anchor များ   | မသက်ဆိုင်ပါ                   | ခြွင်းချက်မရှိ ထိန်းသိမ်းထားသည်        |

---

## ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင်များ

ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင်များသည် လမ်းကြောင်းရွေးချယ်မှု ပေါင်းစပ်ပရိုဖိုင်များထံ သတ်မှတ်ပေးနိုင်သည့် အမည်ပေးထားသော ဖိသိပ်မှု ပရိုဖိုင်များဖြစ်သည်-

- `compression_combos`: မုဒ်၊ pipeline၊ RTK ဖွဲ့စည်းသတ်မှတ်မှု၊ ဘာသာစကား ဖွဲ့စည်းသတ်မှတ်မှုနှင့် မူလသတ်မှတ် အမှတ်အသားတို့ကို သိမ်းဆည်းသည်
- `compression_combo_assignments`: ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင်တစ်ခုကို လမ်းကြောင်းရွေးချယ်မှု ပေါင်းစပ်ပရိုဖိုင်တစ်ခုနှင့် ချိတ်ဆက်သတ်မှတ်သည်
- runtime ပေါင်းစည်းမှုသည် ယေဘုယျ ပေါင်းစပ်ပရိုဖိုင် override များမတိုင်မီ သတ်မှတ်ပေးထားသော ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင်တစ်ခုကို ဖြေရှင်းရွေးချယ်သည်
- analytics တွင် `compression_combo_id` နှင့် `engine` ပါဝင်သည်

Dashboard တည်နေရာ- `Dashboard -> Context & Cache -> Compression Combos`။

## လိုအပ်ချက်များ / အော်ပရေတာလမ်းညွှန် (CCR & session-dedup)

CCR (`ccr`) နှင့် `session-dedup` စာသားကို အစားထိုး သို့မဟုတ် ဖယ်ထုတ်ပြီး a ချန်ထားပါ။** အမှတ်အသား** နောက်ကွယ်။ ဤကဏ္ဍသည် သုံးစွဲသူတစ်ဦးအား ချိတ်ဆက်ရန်၊ အမှတ်အသားနှစ်ခုကို ဖတ်ရှုခြင်းနှင့် ဖယ်ထားသော အကြောင်းအရာကို ပြန်လည်ရယူခြင်း သို့မဟုတ် စစ်ဆေးခြင်းအတွက် အော်ပရေတာရည်ညွှန်းချက်ဖြစ်သည်။ အင်ဂျင်တစ်ခုစီ၏ မက္ကင်းနစ်များကို အထက်တွင် ဖုံးအုပ်ထားသည်။ ဒါက "ဘယ်လိုလုပ်ရမလဲ" အလွှာ။

### သယ်ယူပို့ဆောင်ရေးနှင့် အဆုံးမှတ်များ

CCR ကိရိယာများကို ဖော်ထုတ်သည့် MCP ဆာဗာသည် နည်းလမ်းသုံးသွယ်ဖြင့် ရောက်ရှိနိုင်သည်။ မူရင်း URL သည် `http://localhost:20128` (`OMNIROUTE_BASE_URL`) ဖြစ်သည် ။

| လမ်းပန်းဆက်သွယ်ရေး                                | URL / အမိန့်ပေးသည်။                     | မှတ်စုများ                                                                                                                                                                                          |
| ------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ထုတ်လွှင့်နိုင်သော HTTP (ဖောက်သည်၊ အကြံပြုထားသည်) | `http://localhost:20128/api/mcp/stream` | လက်ရှိ MCP ဖောက်သည်များနှင့် စကားပြောနေသော နောက်ဆုံးမှတ်။                                                                                                                                           |
| အမွေအနှစ် SSE singleton                           | `http://localhost:20128/api/mcp/sse`    | Singleton အဟောင်းသယ်ယူပို့ဆောင်ရေး။ အဲဒါ** ပိတ်သည်။** တိုက်ရိုက်ထုတ်လွှင့်နိုင်သော ဆက်ရှင်များ၊ `streamable-http` clients များကို `/api/mcp/stream` နှင့် ဆန့်ကျင်သည်၊ ဤတစ်ခုမဟုတ်ဘဲ ဤတစ်ခုဖြစ်သည်။ |
| stdio                                             | `omniroute --mcp`                       | လုပ်ငန်းစဉ်ကိုမွေးဖွားပေးသော IDE MCP config အတွက်။ `--dev` အလံ မရှိပါ။ `omniroute --mcp` သည် stdio entry point ဖြစ်သည်။                                                                             |

### သိုလှောင်မှုအဆင့်များ (ပြန်လည်စတင်ခြင်းတွင် ကျန်ရှိနေသည်)

CCR သည် a** နှစ်ဆင့်** သိုလှောင်ရုံ၊ မှတ်ဉာဏ်တွင်သာ မဟုတ်ဘဲ-

- **မှတ်ဉာဏ်ထဲမှာ ပူလောင်တယ်။** — per-block cap 2 MiB၊ per-principal 16 MiB၊ global 64 MiB။ 24 h TTL (အမြင့်ဆုံး 7 ရက်) တွင် ပုံသေထည့်သွင်းချက်များ။ မမ်မိုရီမှ MCP အပြည့်ထုတ်ယူမှုကို 256 KiB တွင် ကန့်သတ်ထားသည်။ ပိုကြီးသောအရာသည် ranged / grep modes များမှတဆင့်ရောက်ရှိနိုင်သေးသည်။
- **တာရှည်ခံ SQLite အဆင့်** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, default အနေဖြင့် on) — in-memory အဆင့်ကို ကျောခိုင်းထားသောကြောင့် ဘလောက်တစ်ခုသည် LRU နှင်ထုတ်ခြင်း၊ ပြန်လည်စတင်ခြင်း သို့မဟုတ် အခြားဥပမာတစ်ခုပေါ်တွင် ဆင်းသက်ခြင်းကို ပြန်လည်ရယူခြင်းပင်ဖြစ်သည်။ အတန်းသည် ဘလောက်၏ TTL ထိန်းသိမ်းထားသည်၊ ထို့ကြောင့် ၎င်း၏ TTL ကျော်လွန်သော ဘလောက်တစ်ခုသည် အဆင့်နှစ်ခုလုံးမှ မရှိတော့ပါ။

အစောင့်သုံးဦးသည် တာရှည်ခံအဆင့် ကန့်သတ်ထားသော — ပိတ်ဆို့ထားသည့်အခါတွင်သာ မှတ်ဉာဏ်ကျန်ရှိနေသည်-

1. block ပြီးသွားပါပြီ။** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. runtime သည် cloud runtime (ပြည်တွင်းဒစ်ခ်မဟုတ်ပါ);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

ထို့ကြောင့် "ပိတ်ပင်တားဆီးမှု ပျောက်ကွယ်သွားသည်" သည် ပြန်လည်စတင်ခြင်း ဇာတ်လမ်းမဟုတ်ပါ- ပြည်တွင်း၊ cloud မဟုတ်သော runtime ရှိ sub-512 KB ဘလောက်တစ်ခုသည် ၎င်း၏ TTL ကုန်သွားသည်အထိ တာရှည်ခံသော အဆင့်မှတစ်ဆင့် ပြန်လည်စတင်ခြင်းကို ဆက်လက်ရှင်သန်နေပါသည်။ ၎င်းရေးသားမှုသည် အကောင်းဆုံးကြိုးစားပြီး တောင်းဆိုမှုလမ်းကြောင်းမှ ပြေးသွားသည်- တာရှည်ခံရေးသားမှု 1,000 ကို ဆိုင်းငံ့ထားပြီး၊ SQLite စာရေးအမှားတစ်ခုသည် မှတ်တမ်းဝင်ထားပြီး (`[ccr] durable persist failed`) ကို ပြန်မစမ်းဘဲ၊ ရွှေ့ဆိုင်းထားသော စာရေးခြင်းမလုပ်ဆောင်မီ ပျက်ကျသွားပါသည်။ ထိုသို့သောဘလောက်သည် မန်မိုရီသီးသန့်သာဖြစ်ပြီး ပြန်လည်စတင်ပြီးနောက်တွင် မရှိတော့ပါ။ variable အတွက် [Environment ကို ကိုးကား](../reference/ENVIRONMENT.md) ကြည့်ပါ။

### အမှတ်အသားနှစ်ခု

| အမှတ်အသား                             | အဓိပ္ပါယ်                                                                                                                                                                  | မော်ဒယ် ဘာလုပ်သင့်သလဲ။                                                                                                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | ကြီးမားသော ဘလောက်တစ်ခုအား အကြောင်းအရာ-ကိုင်တွယ်ဖြေရှင်းခဲ့သည်။                                                                                                             | `omniroute_ccr_retrieve` ကို ဖုန်းခေါ်ပါ။** 24- hex hash ကို verbatim ကူးယူထားသည်။** မူရင်းစာသားပြန်ရရန်။                                                                                                                                         |
| `[dedup:ref sha=…]`                   | `session-dedup` တူညီသောစက်ရှင်၏ အစောပိုင်းအလှည့်တွင် ပေးပို့ပြီးသား စာသားကို ဖယ်ထားသည်။ ဒါက တစ်ခု** ရည်ရွယ်ချက်ရှိရှိ ပြန်ကြည့်သည်။** ဆုံးရှုံးမှု သို့မဟုတ် အမှားမဟုတ်ပါ။ | လုပ်ပါ။** မဟုတ်ဘူး** မည်သည့် tool ကိုမဆိုခေါ်ဆိုပြီးလုပ်ပါ။** မဟုတ်ဘူး** "ပြန်လည်တည်ဆောက်ရန်" ကြိုးစားပါ။ စာသား၏ပထမဆုံးပေါ်ပေါက်မှုသည် Canonical ကော်ပီဖြစ်သည်။ လက်ရှိအလှည့်ကို ဘယ်တော့မှ ပြန်မရေးပါ၊ ၎င်းကို နောက်ပိုင်းအလှည့်တွင် ပြန်ရေးပါသည်။ |

`[dedup:ref]` look-back သည် တမင်တကာ ပရိုတိုကော ဆုံးဖြတ်ချက် — ကြိုတင်ပေးပို့ခြင်း ပြန်လည်တည်ဆောက်ခြင်း မရှိပါ။ "ဤစာတိုအတိအကျကို ဤစက်ရှင်တွင် အစောပိုင်းက ဝါယာကြိုးပေါ်တွင် ရှိနှင့်နေပြီ" ဟု ၎င်းကို မှတ်ပါ။

### ဖောက်သည်များ ကြိုတင်လိုအပ်ချက်များ

- **သော့ (stdio):** stdio ခေါ်ဆိုသူသည် တောင်းဆိုချက်တစ်ခုအတွက် မည်သူမည်ဝါဖြစ်သည်ကို မဖော်ပြထားသောကြောင့် ၎င်းသည် `OMNIROUTE_API_KEY` ( MCP ဆာဗာ၏ `env` တွင် သတ်မှတ်ထားသည်) ဖြင့် စစ်မှန်ကြောင်းသက်သေပြသည်။ ၎င်းမရှိလျှင် ခေါ်ဆိုသူသည် အမည်မသိဖြစ်ပြီး ကျောင်းအုပ်တစ်ဦး လိုအပ်သောကိရိယာများ ပျက်ယွင်းသွားနိုင်သည်။
- **`tools[]` သည် ထိုးဆေး၏ ကြိုတင်သတ်မှတ်ချက်ဖြစ်သည်။** CCR retrieve-protocol ညွှန်ကြားချက် (#8033) ကို ထိုးသွင်းသည်။** သာ** တောင်းဆိုမှု၏ကြော်ငြာ `tools[]` သည် client သည် `omniroute_ccr_retrieve` အမှန်တကယ်ရောက်ရှိနိုင်ကြောင်းသက်သေပြသောအခါ။ အဆိုပါပွဲစဉ်သည် အတွဲလိုက် (`__`, `.`, `/`, `:`) — ဘယ်တော့မှ တန်းခွဲ — မပါသောကြောင့် `mcp__gateway__omniroute_ccr_retrieve` ကဲ့သို့သော namespaced name ကို ရေတွက်နေဆဲဖြစ်သည်။ ပျက်ကွက် သို့မဟုတ် ကိုက်ညီမှုမရှိသော `tools[]` ဆိုသည်မှာ ညွှန်ကြားချက်ကို _not_ ဒီဇိုင်းဖြင့် ထိုးထားသည်။
- **`codemode:false` (OpenCode clients)။** OpenCode သည် မော်ဒယ်နှင့် ၎င်း၏ မူရင်းတူးလ်များကိုသာ ကြော်ငြာသည့် Code Mode သို့ ပုံသေဖြစ်သည်။** မပါဘူး။** MCP ကိရိယာများကို မူရင်း `tools[]` စာရင်းတွင် ထည့်သွင်းပါ။ `codemode: false` ကို MCP ဆာဗာထည့်သွင်းမှုတွင် `omniroute_ccr_*` ကိရိယာများကို ကြော်ငြာရန်အတွက် သတ်မှတ်ပါ။ ဒါက တစ်ခု** ဖောက်သည်** ဆက်တင်၊ OmniRoute တစ်ခုမဟုတ်ပါ။ OpenCode သည် tool တစ်ခုကို `<server>_<tool>` ဟု အမည်ပေးသည်၊ ထို့ကြောင့် `omniroute` ဟုခေါ်သော ဆာဗာသည် `omniroute_omniroute_ccr_retrieve` ဖော်ထုတ်သည်။ `_` သည် လိုက်ဖက်သော ခြားနားချက်များထဲမှ တစ်ခုဖြစ်သောကြောင့် တောင်းဆိုချက်တစ်ခုတွင် CCR အမှတ်အသားပါလာသောအခါ ထိုအမည်အောက်တွင် CCR ညွှန်ကြားချက်ကို ထည့်သွင်းပါသည်။
- **ကျောင်းအုပ်ကြီး။** သိမ်းဆည်းခြင်းနှင့် ပြန်လည်ရယူခြင်းကို စစ်မှန်ကြောင်းသက်သေပြထားသောကျောင်းအုပ် ( API သော့တစ်ခုစီ) တွင် သီးခြားခွဲထားသည်။ သော့တစ်ခုသည် ၎င်း၏ကိုယ်ပိုင်လုပ်ကွက်များကိုသာ မြင်သည်။

### ကိရိယာတစ်ခုအတွက် နယ်ပယ်များ

နယ်ပယ်ကျဉ်းမြောင်းသော HTTP/SSE ခေါ်ဆိုသူများအတွက် နယ်ပယ်စိုးမိုးမှုကို အမြဲဖွင့်ထားသည်။ `omniroute_` CCR ကိရိယာများ လိုအပ်သည်-

| ကိရိယာ                   | အတိုင်းအတာ          |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

လွဲမှားနေသော နယ်ပယ်တစ်ခုသည် ပြန်ပေးသည်။**MCP tool အမှားရလဒ်** (`isError: true`၊ HTTP 403 — မဟုတ်ဘဲ `403 LOCAL_ONLY` သည် သီးခြား loopback route-guard auth ဖြစ်သည်) ) `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` အနည်းငယ်မျှသော အဝေးထိန်းသော့သည် `mcp:connect` ( `/api/mcp/` local-only carve-out ကို လုပ်ပိုင်ခွင့်ပေးသည်) နှင့် ၎င်းလိုအပ်သော သီးခြား read/write နယ်ပယ်။

### Client matrix

| ဖောက်သည်       | လမ်းပန်းဆက်သွယ်ရေး                        | အသုံးပြုရန် config                                                                                                                                                                                                                                               | `tools[]` ကြော်ငြာထားလား။ (→ CCR ညွှန်ကြားချက် ထိုးသွင်းသည်)                                                                                                               |
| -------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude ကုဒ်    | တိုက်ရိုက်ထုတ်လွှင့်နိုင်သော-http         | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                                | ဟုတ်ကဲ့ — MCP-capable; ထိုးသည်။                                                                                                                                            |
| Cursor / Cline | `stdio`** သို့မဟုတ်** `streamable-http`   | stdio: `omniroute --mcp` နှင့် `OMNIROUTE_API_KEY` in `env`; သို့မဟုတ် `http://localhost:20128/api/mcp/stream` တွင်ညွှန်ပြသော အဝေး MCP entry ( [တည်ဆောက်မှုလမ်းညွှန် → MCP Client Configuration ကို](../guides/SETUP_GUIDE.md#mcp-client-configuration) ကြည့်ပါ) | ဟုတ်ကဲ့ — `omniroute_ccr_*` ကိရိယာများကို ကြော်ငြာပါ။                                                                                                                      |
| OpenCode       | တိုက်ရိုက်ထုတ်လွှင့်နိုင်သော-http         | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`၊ အပေါင်း `codemode: false`                                                                                                                                                              | `codemode: false` ဖြင့်သာကြော်ငြာထားသောကိရိယာများ ထို့နောက် ထိုးသွင်းပြီး `omniroute_omniroute_ccr_retrieve` ( [Client prerequisites ကို](#client-prerequisites) ကြည့်ပါ)။ |
| OpenAI-သဟဇာတ   | OpenAI-သဟဇာတ HTTP (ချက်တင်ပြီးစီးမှုများ) | OpenAI-သဟဇာတရှိသော အဆုံးမှတ်ကိုဆန့်ကျင်သည့် standard chat-completions client                                                                                                                                                                                     | **ဘယ်တော့မှ** — သည် ရိုးရှင်းသော OpenAI-သဟဇာတရှိသော ခေါ်ဆိုသူအား ကိရိယာကိုခေါ်ဆိုရန် ဘယ်သောအခါမှ ပြောကြားခြင်းမရှိပါ၊ နှင့် ညွှန်ကြားချက်ကို ထိုးသွင်းမည်မဟုတ်ပါ။          |

### ပြန်လည်ရယူခြင်း ကန့်သတ်ချက်နှင့် စာမျက်နှာခွဲခြင်း

MCP tool မှ စာသားရလဒ်များကို `mcpAccessibility.maxTextChars` (မူလ `50000`) တွင် ညှပ်ထားသည်။ ဘလောက်တစ်ခု၏ `full` ထုတ်ယူမှုကို 256 KiB — တွင် ကန့်သတ်ထားသည်။** unbounded full retrieve မရှိပါ။** . ဘလောက်တစ်ခု၏ `chars=N` ကြီးလာသောအခါ၊ အရာတစ်ခုလုံးကို ဆွဲထုတ်မည့်အစား ၎င်းကို စာမျက်နှာပေးပါ။

- လက်မ၏စည်းမျဉ်း-**`chars > 40000` → a `mode` သုံးပါ။** ဘယ်တော့မှ ဗလာဗလာ။
- `mode:"grep"` — regex `pattern` မျဉ်းကြောင်းတစ်ကြောင်းချင်း၊ ကိုက်ညီသောလိုင်း 1,000 အထိ (`unique: true` ထပ်ခါတလဲလဲ)၊ "ငါလိုသည်တစ်ကြောင်းကိုရှာပါ။" အတွက် အသက်သာဆုံး။
- `mode:"lines"` — 1-အညွှန်းကိန်းမျဉ်းအပိုင်းအခြား။ `start` နှင့် `end` နှစ်မျိုးလုံး လိုအပ်ပါသည်။
- `mode:"head"` / `mode:"tail"` — first/last `n` လိုင်းများ။
- `mode:"stats"` — လိုင်း၊ အက္ခရာနှင့် ဘိုက်ကို ကိုယ်ထည်မပါဘဲ ရေတွက်သည်။

အားလုံးကို တစ်ပြိုင်နက် တောင်းဆိုမည့်အစား စာမျက်နှာများတွင် ရှည်လျားသော ဘလောက်တစ်ခုကို လျှောက်လှမ်းရန် `mode:"lines"` ဖြင့် `start`/`end` ကိုသုံးပါ။

### ကိရိယာအမည်ပေးခြင်း

ပြန်လည်ရယူသည့်တူးလ်ကို လက်ရှိတွင် `omniroute_ccr_retrieve` ဟုအမည်ပေးထားပြီး ( `omniroute_` ရှေ့ဆက်သည် ဆာဗာဖြတ်ကျော်ဝင်ရောက်မှုများအတွက် ရက်စွဲပါဖြေရှင်းနည်းတစ်ခုဖြစ်သည်)။ သန့်ရှင်းသော ဘောင်ခတ်ထားသော-နောက်ဆက်ကိရိယာအမည်နှင့် MCP JSON ရလဒ်များအတွက် ပြင်ဆင်ချက်တစ်ခု ဖြတ်တောက်ထားသည့် အလယ်အလတ်စာကြောင်းကို ရေစီးကြောင်းနောက်ဆက်တွဲများအဖြစ် ခြေရာခံထားသည်။ ဤစာမျက်နှာသည် လက်ရှိ၊ တင်ပို့သည့် အပြုအမူကိုသာ မှတ်တမ်းတင်ထားသည်။

### Session ဘဝသံသရာ

Streamable-HTTP ဆက်ရှင်များသည် ရပ်တန့်သွားပြီး ဆာဗာသည် ၎င်းတို့ကို ရိတ်သိမ်းသည်။ idle window ကို `OMNIROUTE_MCP_SESSION_IDLE_MS` ဖြင့် သတ်မှတ်သည် (မူလ 5 မိနစ်၊ အမည်ဖြင့် ရည်ညွှန်းထားသော၊ hardcoded တန်ဖိုးမဟုတ်ဘဲ၊ ထို့ကြောင့် ဤစာမျက်နှာသည် ပြောင်းလဲသည့်အခါ လွင့်မြောမည်မဟုတ်)။ idle-reaped session ၏ လက္ခဏာမှာ HTTP 404 `Unknown Mcp-Session-Id` — ဖြစ်ပြီး၊ ကုထုံးမှာ session ကို ပြန်လည်ချိတ်ဆက်ရန် သို့မဟုတ် ပြန်လည်စတင်ရန်ဖြစ်သည်။** မဟုတ်ဘူး** သော့ကိုလှည့်ရန်၊ နယ်ပယ်တစ်ခုပြောင်းရန် သို့မဟုတ် ကိရိယာတစ်ခုအမည်ပြောင်းရန်။

## API မျက်နှာပြင်

| Route                                  | ရည်ရွယ်ချက်                                                                            |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| `/api/settings/compression`            | ကမ္ဘာလုံးဆိုင်ရာ ဖိသိပ်မှု ဆက်တင်များ (`mcpAccessibility` ဖွဲ့စည်းသတ်မှတ်မှု ပါဝင်သည်) |
| `/api/compression/preview`             | မည်သည့် ဖိသိပ်မှုမုဒ်ကိုမဆို အစမ်းကြည့်ရှုရန်                                          |
| `/api/compression/language-packs`      | ရရှိနိုင်သော Caveman ဘာသာစကားပက်ကေ့ချ်များကို စာရင်းပြုစုရန်                           |
| `/api/context/caveman/config`          | Caveman ဆက်တင်များအတွက် alias                                                          |
| `/api/context/rtk/config`              | RTK မူလတန်ဖိုးများနှင့် ဆက်တင်များ                                                     |
| `/api/context/rtk/filters`             | RTK filter catalog                                                                     |
| `/api/context/rtk/test`                | RTK အစမ်းကြည့်ရှုခြင်း/စမ်းသပ်ခြင်း endpoint                                           |
| `/api/context/rtk/raw-output/[id]`     | စစ်မှန်ကြောင်းအတည်ပြုထားပြီး ဖုံးကွယ်ပြင်ဆင်ထားသော raw-output ပြန်လည်ရယူမှု            |
| `/api/context/combos`                  | ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင် CRUD                                                      |
| `/api/context/combos/[id]/assignments` | လမ်းကြောင်းရွေးချယ်မှု ပေါင်းစပ်ပရိုဖိုင် သတ်မှတ်ခြင်း CRUD                            |
| `/api/context/analytics`               | ဖိသိပ်မှု analytics alias                                                              |

စီမံခန့်ခွဲမှု route များတွင် စီမံခန့်ခွဲမှုဆိုင်ရာ authentication သို့မဟုတ် API-key မူဝါဒ စစ်ဆေးမှုများ လိုအပ်သည်။

## MCP ကိရိယာများ

ဖိသိပ်မှုစနစ်တွင် MCP ကိရိယာ ငါးခုကို ဖော်ထုတ်ပေးထားသည်-

| ကိရိယာ                              | Scope               | ရည်ရွယ်ချက်                                        |
| ----------------------------------- | ------------------- | -------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | ဆက်တင်များ၊ analytics နှင့် cache ကိန်းဂဏန်းများ   |
| `omniroute_compression_configure`   | `write:compression` | ကမ္ဘာလုံးဆိုင်ရာ ဆက်တင်များကို အပ်ဒိတ်လုပ်ရန်      |
| `omniroute_set_compression_engine`  | `write:compression` | မုဒ်နှင့် ရွေးချယ်နိုင်သော pipeline ကို သတ်မှတ်ရန် |
| `omniroute_list_compression_combos` | `read:compression`  | ဖိသိပ်မှု ပေါင်းစပ်ပရိုဖိုင်များကို စာရင်းပြုစုရန် |
| `omniroute_compression_combo_stats` | `read:compression`  | ပေါင်းစပ်ပရိုဖိုင်/engine analytics ကို ဖတ်ရန်     |

## အကျုံးဝင်မှုနှင့် ချန်လှပ်မှုများ

**Embeddings များကို မည်သည့်အခါမျှ ဖိသိပ်ခြင်းမပြုပါ။** `open-sse/handlers/embeddings.ts` သည် မည်သည့်
ဖိသိပ်မှု engine ကိုမျှ မခေါ်ပါ — request/response body များသည် ပြောင်းလဲမှုမရှိဘဲ executor ထံ
တိုက်ရိုက်ဖြတ်သန်းသွားသည်။ လက်ရှိတွင် ၎င်းသည် ဖွဲ့စည်းပုံအရ အာမခံထားခြင်းဖြစ်ပြီး (embeddings နှင့် chat completions တို့သည်
သီးခြား handler များဖြစ်သည်) runtime စစ်ဆေးမှုတစ်ခု မဟုတ်သော်လည်း #8034 ရှိ vector-distortion ဆိုင်ရာ စိုးရိမ်မှုသည်
embeddings လမ်းကြောင်းတွင် ထိတွေ့နိုင်သည့် မျက်နှာပြင်မရှိဟု ဆိုလိုသည်။

**မော်ဒယ်/endpoint အလိုက် ချန်လှပ်မှု filter (#8034)။** chat completions အတွက် operator တစ်ဦးသည်
မည်သည့်အခါမျှ ဖိသိပ်ခြင်းမပြုရမည့် model id များ / `provider/model` target များကို သတ်မှတ်နိုင်သည် — နောင်တွင်
ဖိသိပ်မှုကို embeddings နှင့် နီးစပ်သော လမ်းကြောင်းတစ်ခုနှင့် ပိုမိုနီးကပ်စွာ ချိတ်ဆက်မိပါက အသုံးဝင်သည့် guardrail တစ်ခုဖြစ်ပြီး၊
တိကျသော byte-for-byte prompt အရေးကြီးသည့် မည်သည့်မော်ဒယ်အတွက်မဆို ယေဘုယျအားဖြင့် အသုံးဝင်သည်
(deterministic evals၊ cache-sensitive prefixes စသည်တို့)။

- ဆက်တင် field- ကမ္ဘာလုံးဆိုင်ရာ ဖိသိပ်မှု config ပေါ်ရှိ `exclusions?: string[]`
  (`GET`/`PUT /api/settings/compression`) ကို ရှိပြီးသား `key_value` ဖိသိပ်မှု
  namespace (`src/lib/db/compression.ts`) မှတစ်ဆင့် အမြဲသိမ်းဆည်းသည် — table အသစ်မလိုပါ။
- Dashboard tab- **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`)။
- Pattern syntax- `*` သည် တစ်ခုတည်းသော wildcard ဖြစ်သည်။ pattern တစ်ခုရှိ အခြား regex metacharacter
  အားလုံးကို ကိုက်ညီမှုစစ်ဆေးခြင်းမပြုမီ escape လုပ်ထားသောကြောင့် `gpt-5.6` သည် တိကျသော literal string နှင့်သာ
  ကိုက်ညီပြီး `gpt-5x6` နှင့် မည်သည့်အခါမျှ မကိုက်ညီပါ
  (ReDoS-safe၊ အကန့်အသတ်ရှိပြီး nested quantifier များ မရှိပါ)။ Pattern များသည်
  bare model id နှင့် `provider/model` composite နှစ်ခုစလုံးကို စာလုံးအကြီးအသေး မခွဲခြားဘဲ ကိုက်ညီမှုစစ်ဆေးသည် —
  `gpt-5-6`၊ `openai/gpt-5-6` နှင့် `openai/*` အားလုံး အလုပ်လုပ်ပြီး `*` တစ်ခုတည်းသည် မော်ဒယ်အားလုံးကို ချန်လှပ်သည်။
- ကိုက်ညီမှုစစ်ဆေးခြင်း- `open-sse/services/compression/exclusions.ts` ရှိ
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`။ `chatCore.ts` သည် ဖိသိပ်မှုဆက်တင်များကို
  ဖြေရှင်းပြီးသည်နှင့် ချက်ချင်း၊ **မည်သည့် engine မလည်ပတ်မီ** ချန်လှပ်ထားသော target ကို စစ်ဆေးပြီး
  ကိုက်ညီမှုတစ်ခုကို ဖိသိပ်မှု ကမ္ဘာလုံးဆိုင်ရာပိတ်ထားသကဲ့သို့ အတိအကျ ကိုင်တွယ်သည် — request body သည်
  byte အဆင့် တစ်ထပ်တည်းဖြစ်ကြောင်း သက်သေပြနိုင်သည်။ ကျော်သွားမှုကို analytics တွင် မြင်နိုင်စေရန်
  `writeCompressionSkip(..., "excluded")` မှတစ်ဆင့် မှတ်တမ်းတင်သည်။
- မူလအခြေအနေ (စာရင်းဗလာ/မရှိခြင်း)- #8034 မတိုင်မီ အပြုအမူနှင့် တစ်ထပ်တည်းဖြစ်ပြီး မည်သည့်အရာကိုမျှ ချန်လှပ်မထားပါ။

## သိရှိထားသော ကန့်သတ်ချက်များ

- **LLMLingua-2 (SLM) သည် optional deps များကို တစ်နေရာတည်းတွင် ထားရှိရန် လိုအပ်သည်။** `@atjsh/llmlingua-2` နှင့် peer များကို
  `dist/node_modules` ထဲတွင် တစ်နေရာတည်း၌ ထားရှိထားမှသာ worker သည် production build တွင်
  အလုပ်လုပ်သည် (`scripts/build/colocateOptionals.mjs`, #4286 ကို ကြည့်ပါ)။ ၎င်းတို့မရှိပါက
  engine သည် fail-open ဖြစ်ပြီး (မူရင်းစာသားကို ပြန်ပေးသည်)။ Worker resolution သည်
  `import.meta.url` ပေါ်တွင် မူတည်တော့မည် မဟုတ်ပါ (standalone bundle တွင် ၎င်းက အလုပ်မလုပ်ပါ) — runtime
  cwd / `argv[1]` ကို အခြေပြုသည်။
- **Caveman ဘာသာစကား pack များဖြစ်သည့် `de` / `fr` / `ja` သည် မပြည့်စုံသေးပါ။** ၎င်းတို့တွင် `context` +
  `filler` + `structural` rule များ ပါဝင်သော်လည်း `dedup` / `ultra` pack များ မပါဝင်သဖြင့် ထိုဘာသာစကားများအတွက်
  `ultra` intensity သည် `full` ထက် ပိုမပြင်းပါ (၎င်းတို့၏ ကိုယ်ပိုင် rule များကိုသာ အသုံးပြုသည် — နိုင်ငံခြားဘာသာစာသားကို
  ပျက်စီးစေနိုင်သည့် အင်္ဂလိပ် `dedup`/`ultra` rule များသို့ အသံတိတ် fall-back လုပ်ခြင်း မရှိပါ)။
  `en` / `es` / `id` / `pt-BR` များမှာ ပြည့်စုံပါသည်။ မပြည့်စုံသေးသော pack များအတွက် `dedup.json` + `ultra.json`
  ပံ့ပိုးကူညီမှုများကို ကြိုဆိုပါသည်။
- **Stacked telemetry သည် ချုံ့နိုင်ခဲ့သော engine များကိုသာ စာရင်းပြုစုသည်။** Engine အလုပ်လုပ်ခဲ့သော်လည်း
  ချွေတာမှု 0 % သာ ရရှိသော stacked-pipeline အဆင့်သည် `stats:null` ကို ပြန်ပေးသောကြောင့်
  `engineBreakdown` တွင် မပေါ်ပါ — ကျော်သွားသော အဆင့်နှင့် ခွဲခြားမရပါ။ "အလုပ်လုပ်ခဲ့သော်လည်း 0 %" နှင့်
  "ကျော်သွားခဲ့သည်" ကို ခွဲခြားရန် breakdown-model ပြောင်းလဲမှု လိုအပ်သဖြင့် နောက်သို့ ရွှေ့ဆိုင်းထားသည်။

## စစ်ဆေးအတည်ပြုခြင်း

ဤဧရိယာအတွက် အဓိကထားသော gate များမှာ အောက်ပါအတိုင်းဖြစ်သည်-

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
