# Guardrails (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **အမှန်တရား၏ အရင်းအမြစ်:** `src/lib/guardrails/`

Guardrail များသည် OmniRoute နှင့် အထက်အဆင့် provider များအကြား နယ်နိမိတ်တွင်
လုံခြုံရေး၊ မူဝါဒနှင့် အကြောင်းအရာပြောင်းလဲမှုများကို အကောင်အထည်ဖော်ပေးသည်။ Guardrail
တစ်ခုချင်းစီသည် request payload (`preCall`) များနှင့်
အထက်အဆင့် response (`postCall`) များကို စစ်ဆေးနိုင်ပြီး
(ရွေးချယ်နိုင်စွာ ငြင်းပယ်ခြင်း၊ ပြောင်းလဲခြင်း သို့မဟုတ် မှတ်ချက်ထည့်ခြင်းတို့ကို ပြုလုပ်နိုင်သည်)။

စနစ်သည် **fail-open** ပုံစံဖြစ်သည်။ Guardrail တစ်ခုသည် အလုပ်လုပ်နေစဉ်
exception ဖြစ်ပေါ်ပါက registry သည် ထိုအမှားကို မှတ်တမ်းတင်ပြီး request ကို
ပျက်ကွက်စေမည့်အစား နောက် guardrail ဖြင့် ဆက်လက်လုပ်ဆောင်သည်။ ပိတ်ပင်ခြင်းသည်
ရှင်းလင်းစွာ သတ်မှတ်ထားသော ဆုံးဖြတ်ချက် (`block: true`) ဖြစ်ပြီး မတော်တဆ
ဖြစ်ပေါ်ခြင်း မဟုတ်ပါ။ တစ်ခုတည်းသော ခြွင်းချက်မှာ request ကို ရပ်တန့်ထားခြင်းဖြစ်သည်။
ခေါ်ဆိုသူ၏ `signal` ကို abort လုပ်ထားပါက exception ဖြစ်ပေါ်စေသော guardrail ကို
ကျော်သွားမည့်အစား hook run ကို reject လုပ်စေသည်။

Hook များသည် route တိုင်း သို့မဟုတ် response တိုင်းတွင် လုပ်ဆောင်ခြင်းမရှိပါ။
Guardrail ကို လုံခြုံရေးထိန်းချုပ်မှုတစ်ခုအဖြစ် အားကိုးမီ
[လွှမ်းခြုံမှုနှင့် ကန့်သတ်ချက်များ](#coverage-and-limits) ကို ဖတ်ရှုပါ။

## Built-in Guardrails

မှတ်ပုံတင်စာရင်းသည် import လုပ်ချိန်တွင် ဤ guardrail များကို ဦးစားပေးအဆင့်အလိုက် အလိုအလျောက် load လုပ်သည်
(`registry.ts` → `registerDefaultGuardrails()` ကိုကြည့်ပါ)။

| ဦးစားပေး | အမည်                 | အဆင့်(များ)      | ဖိုင်                        |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`     | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

ဦးစားပေးနံပါတ် နိမ့်သည်များသည် **အရင်** လုပ်ဆောင်သည်။

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

GLM 5.3 base model နှင့် `glm-5.3-{low,high,max}` တို့တွင် `supportsVision:false` registry/spec metadata ကို အတိအလင်း သတ်မှတ်ထားသည်။ GLM 5.3 Flash မျိုးကွဲများသည် native-vision model များအဖြစ် ဆက်လက်ရှိနေသည်။ Claude Code ၏ `/v1/messages` route သည် Claude-to-OpenAI ဘာသာပြန်ခြင်း မပြုမီ shared `handleChat` pre-call guardrail chain ထဲသို့ ဝင်ရောက်သည်။ ထို့ကြောင့် nested `Read` tool-result image များကို ထိုဘာသာပြန်ခြင်းက OpenAI `image_url` content အဖြစ် မြှင့်တင်မပေးမီ ဖော်ပြခြင်း သို့မဟုတ် ကိုင်တွယ်ခြင်း ပြုလုပ်ရမည် (#17069)။

**vision မပံ့ပိုးသော model** များထံ ပို့မည့် image ပါဝင်သော request များကို ကြားဖြတ်ယူပြီး request တစ်ခုလုံးကို vision စွမ်းရည်ရှိသော model သို့ လမ်းကြောင်းပြောင်းပို့ခြင်း၊ သို့မဟုတ် upstream call မပြုမီ configurable vision model ဖြင့် ထုတ်လုပ်ထားသော စာသားဖော်ပြချက်များဖြင့် image အပိုင်းများကို အစားထိုးခြင်း တစ်ခုခုကို ပြုလုပ်သည်။ ထိုသို့ပြုလုပ်ခြင်းဖြင့် text-only provider များသည် multimodal payload များကို ပွင့်လင်းမြင်သာစွာ ကိုင်တွယ်နိုင်သည်။

လုပ်ဆောင်စဉ်မှာ အောက်ပါအတိုင်းဖြစ်သည်-

1. ရည်ရွယ်ထားသော model သည် vision ကို ပံ့ပိုးပြီးသားဖြစ်လျှင် ကျော်သွားသည် (`isVisionBridgeForcedModel` forced-bridge list ထဲတွင် ပါဝင်ပါက ခြွင်းချက်ဖြစ်သည်)။
2. `extractImageParts(messages)` (`visionBridgeHelpers.ts`) မှတစ်ဆင့် image အပိုင်းများကို ထုတ်ယူသည်။ ၎င်းသည် combo compatibility filter နှင့် မျှဝေသုံးစွဲသည့် တစ်ခုတည်းသော အမှန်တရားရင်းမြစ်ဖြစ်သော `open-sse/utils/mediaParts.ts` ရှိ **unified media detector** `detectMediaParts()` ထံ လွှဲပေးသည်။ ထုတ်ယူခြင်းကို `replaceImageParts` က ပြန်လည်ထည့်သွင်းနိုင်သည့် ပုံစံများ (extract↔replace contract) သို့သာ ခွင့်ပြုစာရင်းသွင်းထားသည်။ ၎င်းတို့မှာ OpenAI `image_url`၊ Anthropic base64 `source.type:"base64"`၊ Anthropic URL `source.type:"url"` နှင့် Responses API `input_image` တို့ဖြစ်သည်။ Claude Code `tool_result.content` နှင့် Responses tool outputs အတွင်း နက်ရှိုင်းစွာ ထည့်သွင်းထားသော ကိုက်ညီသည့် image များကိုလည်း မူလ path များအတိုင်း ထုတ်ယူပြီး ပြန်လည်အစားထိုးသည်။ indicator-only ပုံစံများသည် combo-filter အတွက်သာ အသုံးပြုပြီး ထုတ်ယူခြင်းမပြုပါ။ မတွေ့ရှိပါက ကျော်သွားသည်။
3. `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`) မှတစ်ဆင့် runtime config ကို ဖြေရှင်းသည်။ `modalityBridge*` settings key အသစ်များသည် အကျုံးဝင်ပြီး legacy `visionBridge*` key များသည် **one-cycle fallback** (rollback window) အဖြစ် ဆက်လက်ရှိသည်။ bridge ကို ပိတ်ထားပါက media traversal မပြုမီ ကျော်သွားသည်။
4. မုဒ်ရွေးချယ်မှုစနစ် (`modalityBridgeVisionMode`၊ အောက်ပါဇယားကိုကြည့်ပါ) သည် လမ်းကြောင်းပြောင်းခြင်းနှင့် ဖော်ပြရန် ဆုံးဖြတ်သည်။ `model` နှင့် မက်တာ `{ rerouted, fromModel, toModel, imagesKept }` တို့ကိုသာ လဲလှယ်ခြင်းဖြင့် `modifiedPayload` ပြန်ပေးသည်။ `auto/vision` အတွက် တောင်းဆိုချက်တစ်ခုသည် အော်တို သို့မဟုတ် ပြန်လမ်းကြောင်းမုဒ်တွင် `auto/vision` သို့ ပြန်ဖြေရှင်းသောအခါ၊ ရွေးချယ်ထားသော မော်ဒယ်သည် မူရင်းပုံကို လက်ခံရရှိမည်ဖြစ်သည်။ Router သည် ရွေးချယ်ထားသော မော်ဒယ်နှင့် ချိတ်ဆက်မှုပုံသေဖြင့် ရွေးချယ်ထားသော မော်ဒယ်အပါအဝင် အခြားအခြားအရာတစ်ခုခုတွင် မူရင်းရုပ်ပုံပံ့ပိုးမှု လိုအပ်ပါသည်။ အဝေးထိန်းရုပ်ပုံ URL အတွက်၊ router သည် ပြင်ပအဖွဲ့အစည်း Claude-format ပို့ဆောင်မှုများနှင့် MiniMax ကုဒ်ကို inline-သပ်သပ်အဖြစ် လုပ်ဆောင်ပြီး URL-လုပ်နိုင်သော လှည့်ကွက်ကို စမ်းကြည့်နိုင်သည်။ Anthropic၏ကိုယ်ပိုင် API URL ကိုတိုက်ရိုက်လက်ခံနိုင်သည်။ တိကျပြတ်သားစွာ ဖော်ပြသည့်မုဒ်တွင် စာတန်းလမ်းကြောင်းကို အသုံးပြုနေဆဲဖြစ်သည်။
5. Describe လမ်းကြောင်းတွင် image အရေအတွက်ကို `maxImages` ဖြင့် ကန့်သတ်သည်၊ task-aware prompt ကို ဖွဲ့စည်းသည်၊ describe cache ကို အသုံးပြုစစ်ဆေးသည်၊ vision model ကို **အပြိုင်** (`Promise.allSettled`) ခေါ်ဆိုပြီး ၎င်းတို့၏နေရာတွင် `[Image N]: <description>` စာသားအပိုင်းများကို ထည့်သွင်းသည်။ Describe မအောင်မြင်ပါက `null` ရလဒ်ရပြီး raw image ကို မသိရသေးသော/vision-capable target များအတွက် ထိန်းသိမ်းထားသည် (#4012)။ သို့သော် **အတည်ပြုထားသော text-only direct target** သို့မဟုတ် zero-vision combo အတွက် describe မလုပ်နိုင်သည့် image တိုင်းအတွက် `(unavailable — no vision-capable provider connected)` စာသား stub ကို ထည့်သွင်းသည်။ ၎င်းတွင် partial failure များနှင့် describe-call cap ထက်ကျော်လွန်သော image များလည်း ပါဝင်သည် (#17069)။ အားလုံးမအောင်မြင်သော combo describe fallback ကိုလည်း ဆက်လက်အသုံးပြုထားသည် (#8430)။
6. `modifiedPayload` နှင့် meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`) ကို ပြန်ပေးသည်။

#### Mode selector (`modalityBridgeVisionMode`)

| Mode       | ပုံသေ | အပြုအမူ                                                                                                                                                                                                                                                                  |
| ---------- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔   | မပြောင်းလဲထားသော legacy heuristic (#6640/#7204) ဖြစ်သည်။ combo မဟုတ်သော/`auto/` model များကို အကောင်းဆုံး vision model သို့ reroute လုပ်သည်။ မူလ model တွင် အသုံးပြုနိုင်သော credential ရှိပြီးသားဖြစ်လျှင် describe လုပ်သည်။ combo target များသည် အမြဲ describe လုပ်သည်။                                      |
| `describe` |     | အမြဲ describe လုပ်သည် — reroute block ကို လုံးဝကျော်သွားပြီး အသုံးပြုသူရွေးချယ်ထားသော model ကသာ အဖြေပေးသည်။                                                                                                                                                                              |
| `reroute`  |     | Reroute ကို အတင်းအကျပ်လုပ်သည် — credential ရှိသော model ကို ထိန်းသိမ်းရန် guard ကို ကျော်သွားသည်။ Reroute-**target** credential guard သည် ဆက်လက်အကျုံးဝင်သည်။ အသုံးပြုနိုင်သော vision target မရှိပါက bridge သည် ရှင်းလင်းသော error ဖြင့် တားဆီးပြီး text-only target သို့ describe လုပ်ခြင်း သို့မဟုတ် raw image ပို့ခြင်း မပြုပါ။ |

Forced mode များသည် auto heuristic မလုပ်ဆောင်မီ အရင်ဆုံး short-circuit လုပ်သည်။ `auto` အပြုအမူသည် PR-1 မတိုင်မီ guardrail နှင့် byte-identical ဖြစ်သည်။

#### API-key scope (`visionBridgeKeyScope.ts`)

ခေါ်ဆိုသူ၏ API key က `allowedConnections`၊ quota pool များ
(`allowedQuotas`) သို့မဟုတ် model များ (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`) ကို ကန့်သတ်ထားပါက bridge သည်
ထို key အသုံးပြုခွင့်ရှိသော connection များပေါ်တွင်၊ ထို key အသုံးပြုခွင့်ရှိသော reroute နှင့်
describe model များကိုသာ ရွေးချယ်သည်။ ထို့နောက် describe ခေါ်ဆိုမှုသည်
`x-omniroute-self-loop-key-id` header ဖြင့် OmniRoute self-loop မှတစ်ဆင့် အမြဲသွားမည်ဖြစ်သောကြောင့်
လက်ခံရရှိသည့် chat request က ထို key ၏ connection နှင့် model policy ကို ထပ်မံအတည်ပြုသည်။
`enforceApiKeyPolicy()` သည် ထို header ကို self-loop bearer နှင့်အတူရှိမှသာ လက်ခံပြီး၊ ထို့ကြောင့်
access ကို ပိုမိုကျဉ်းမြောင်းစေနိုင်ရုံသာ ဖြစ်သည်။ ဖြေရှင်း၍မရသော id ကိုလည်း ပယ်ချသည်။

key အတွက် vision model တစ်ခုမျှ ခွင့်မပြုထားပါက **အတည်ပြုထားသော text-only
target** သည် image request ကို မစွမ်းဆောင်နိုင်သော upstream သို့ image bytes များ
forward မလုပ်ဘဲ ရှင်းလင်းသော HTTP 400 ဖြင့် local အနေဖြင့် ပယ်ချသည် (#17069)။ မသေချာသော
သို့မဟုတ် native vision capability ရှိသော target များအတွက် describe လမ်းကြောင်းသည် ယခင်
fail-open အပြုအမူကို ဆက်လက်ထိန်းသိမ်းထားသည် (meta `{ skipped: true, reason: "no_permitted_vision_model" }`)။
key မပါသော request များနှင့် ဤကန့်သတ်ချက်များမရှိသော key များသည် ယခင်အတိုင်းပင် အလုပ်လုပ်သည်။

#### Task-aware describe prompt (`modalityBridgeVisionTaskAware`)

မူလတန်ဖိုးမှာ **true** ဖြစ်သည်။ `composeVisionPrompt()` (`visionBridgeHelpers.ts`) သည်
**နောက်ဆုံး user message** ၏ စာသား (စာလုံး 500 အထိ ဖြတ်တောက်ထားသည်) ကို အခြေခံ describe
prompt ၏နောက်တွင် ထည့်သွင်းပြီး၊ user အမှန်တကယ် မေးမြန်းထားသည့်အရာနှင့် ကိုက်ညီအောင်
ဖော်ပြချက်ကို ဦးတည်စေသည် (codex-vision-proxy pattern)။ ထို့အပြင် vision model ကို
မြင်ရသောစာသားများကို စာလုံးအတိုင်း ပြန်လည်ရေးသားရန် တောင်းဆိုသည်။ flag ကို ပိတ်ထားပါက —
သို့မဟုတ် user text မရှိပါက — အခြေခံ prompt ကို မပြောင်းလဲဘဲ အသုံးပြုသည်။

Describe self-loop ၏ ကိုယ်ပိုင် OpenAI-compatible request
(`visionBridgeHelpers.ts` ရှိ `callVisionModelSingle()`) သည် caller/provider တိုင်းအတွက်
အခြေအနေမရွေး `image_url.detail: "high"` ကို အမြဲတောင်းဆိုသည် — client signal တစ်စုံတစ်ရာ
ပေါ်တွင် အခြေမခံပါ။ Low-detail sampling သည် ဤ prompt က တောင်းဆိုထားသည့်
စာသားပြန်လည်ရေးသားခြင်း task အတွက် OCR တိကျမှုကို လျော့ကျစေသောကြောင့် describe call
ကိုယ်တိုင်က မူလဝင်လာသော request တွင် အသုံးပြုထားသည့် detail level မည်သို့ပင်ဖြစ်စေ
high detail ကို အမြဲတောင်းဆိုသည်။ ဤအရာသည် internal describe request body ကိုသာ
သက်ရောက်ပြီး၊ မူလ request တွင် caller ၏ ကိုယ်ပိုင် `image_url.detail` ကို OmniRoute
forward လုပ်ပုံကို မပြောင်းလဲပါ — ထို default ကို သီးခြားအသုံးချပြီး၊ OpenCode client များကို
တွေ့ရှိသည့်အခါတွင်သာ `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`)
၌ သတ်မှတ်သည်။ Describe self-loop ၏ Anthropic wire-format branch တွင် `detail` field
မရှိသဖြင့် မည်သည့် default ၏ သက်ရောက်မှုမျှ မရှိပါ။

#### Describe output cap (`modalityBridgeVisionMaxChars`)

| Key                            | Default | Range            |
| ------------------------------ | ------- | ---------------- |
| `modalityBridgeVisionMaxChars` | `0`     | `0` or 100–50000 |

`0` (မူလတန်ဖိုး) သည် **ကန့်သတ်ချက်မရှိခြင်း** ကို ဆိုလိုသည် — `callVisionModel()` မှ
ပြန်ပေးသော description ကို မပြင်ဆင်ဘဲ တိုက်ရိုက်ဖြတ်သန်းစေပြီး ယခင်အပြုအမူကို
ထိန်းသိမ်းထားသည်။ 100–50000 အတွင်းရှိ မည်သည့်တန်ဖိုးမဆို description ကို
`…` suffix ဖြင့် ဖြတ်တောက်ပြီး `[Image N]: <description>` အဖြစ် ပြန်လည်ထည့်သွင်းသည်
(`src/lib/guardrails/visionBridge.ts` ရှိ `VisionBridgeGuardrail.preCall()`)။
နောက်ဆက်တွဲ model က transcription အပြည့်အစုံ လိုအပ်သော အသေးစိတ် OCR task များအတွက်
ဤတန်ဖိုးကို မြှင့်ပါ။ စကားများသော vision model များတွင် token အသုံးပြုမှုကို ကန့်သတ်ရန်
လျှော့ချပါ။ Dashboard field သည် Vision tab ၏ Advanced panel တွင် ရှိသည်
(`ModalityBridgeVisionTab.tsx` ရှိ `modality-bridge-max-chars`)။ 1 နှင့် 99 ကြားရှိ
မည်သည့်တန်ဖိုးကိုမဆို 100 အနိမ့်ဆုံးတန်ဖိုးအထိ မြှင့်သတ်မှတ်ပေးသော်လည်း explicit `0` ကို
မပြောင်းလဲပါ — `0` သည် ကိုယ်ပိုင် Zod value အဖြစ် တရားဝင်ပြီး
(`z.union([z.literal(0), z.number().int().min(100).max(50000)])`) “မသတ်မှတ်ရသေးသော”
မူလတန်ဖိုးမျှသာ မဟုတ်ပါ။

#### Describe cache (`modalityBridge/bridgeCache.ts`)

အထွက်များကို ဖော်ပြရန်အတွက် မန်မိုရီအတွင်း LRU + TTL ကက်ရှ်၊ မျှဝေထားသော လုပ်ငန်းစဉ်တစ်ခုလုံး။ Vision key သည် အမှတ်စဉ်သတ်မှတ်ထားသော ပုံအကိုးအကား၊ အခြေခံအချက်ပြမှု နှင့် configured bridge model ကို တွဲထားသည်။ ၎င်းတွင် တုံ့ပြန်မှုတစ်ခုပြီးနောက် ကွဲပြားနိုင်သည့် အလုပ်သတိပေးချက် သို့မဟုတ် အမှန်တကယ်ဖြေကြားသည့်ပုံစံမပါဝင်သဖြင့် နောက်ပိုင်းတွင် သုံးစွဲသူတစ်ဦးမှ ပြန်လည်ပေးပို့သည့် မပြောင်းလဲသောပုံသည် ၎င်း၏ဖော်ပြချက်ကို ပြန်လည်အသုံးပြုသည်။ ခိုင်မာသော ဦးတည်ရာသို့ ဖြေရှင်းပေးသည့် ပံ့ပိုးပေးရှေ့ဆက်မပါဘဲ မော်ဒယ်အမည်သည် တူညီသော မျှဝေထားသော ကက်ရှ်ကို အသုံးပြုသည်။ မအောင်မြင်သောဖော်ပြချက်များသည် မည်သည့်အခါမျှ ကက်ရှ်မလုပ်ပါ။ ဆက်တင်များ-

| Key                             | Default | Range   |
| ------------------------------- | ------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`  | —       |
| `modalityBridgeCacheTtlMinutes` | `60`    | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`   | 10–5000 |

#### Remote image normalization (self-loop describe/base64 fetch)

Bridge က **remote** image တစ်ခုကို ကိုယ်တိုင် fetch လုပ်သောအခါ — Anthropic describe
self-call နှင့် claude-wire-format base64 conversion
(`ensureBase64ImagesForClaudeWire`) နှစ်ခုစလုံးသည် `visionBridgeHelpers.ts` ရှိ
`fetchRemoteImageAsDataUri()` ကို အသုံးပြုသည် — ရရှိလာသော data URI ကို vision-model
request ထဲ မထည့်သွင်းမီ `normalizeDataUri()`
(`open-sse/utils/imageNormalize.ts`) မှတစ်ဆင့် ဖြတ်သန်းစေသည်။ အရွယ်အစားကြီးသော image
များကို **2048px long edge** အထိ အရွယ်လျှော့ချသည် (OpenAI/Anthropic က server-side တွင်
အသုံးပြုပြီးသား resize cap နှင့် ကိုက်ညီသည်)။ ထိုသို့ပြုလုပ်ခြင်းဖြင့် vision model မြင်ရသည့်
အရာကို မပြောင်းလဲဘဲ upload bytes/latency ကို လျှော့ချပေးသည်။ Resizing တွင် `sharp` ကို
dynamic import ဖြင့် load လုပ်သည်။ Native binary load မအောင်မြင်သော platform တွင်
`normalizeDataUri()` သည် **မည်သည့်အခါမျှ throw မလုပ်ဘဲ** မူလ bytes များကို passthrough
လုပ်ပေးသည်။ ထို့ကြောင့် describe/base64-conversion လမ်းကြောင်းသည် အမြဲအလုပ်လုပ်နေမည်ဖြစ်သည်။
Non-image bytes များ (fetch လုပ်ထားသော်လည်း decode လုပ်နိုင်သော image မပြန်လာခြင်း) ကိုလည်း
မပြောင်းလဲဘဲ ဖြတ်သန်းစေသည်။ ဤ normalization သည် bridge က ၎င်း၏ self-call အတွက်
fetch လုပ်သော image များတွင်သာ သက်ရောက်ပြီး caller ၏ raw passthrough payload တွင်
မည်သည့်အခါမျှ အသုံးမချပါ။ ၎င်းသည် opt-in-only mutation principle (Hard Rule #20) နှင့်
ကိုက်ညီသည်။

#### Settings schema + migration

`modalityBridge*` keys အသစ်များကို `updateSettingsSchema`
(`src/shared/validation/settingsSchemas.ts`) တွင် Zod ဖြင့် အတည်ပြုထားသည်:
`modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, `modalityBridgeCache*` အုပ်စုသုံးခုနှင့်
Audio Bridge က အသုံးပြုသည့် `modalityBridgeAudio*` အုပ်စုတို့ ဖြစ်သည်။
Migration `141_modality_bridge_settings.sql` သည် ရှိပြီးသား
`visionBridge*` တန်ဖိုးများကို ကိုက်ညီသော key အသစ်များသို့ ကူးယူပေးသည်
(idempotent ဖြစ်ပြီး operator က သတ်မှတ်ထားသော `modalityBridge*` တန်ဖိုးကို
မည်သည့်အခါမျှ overwrite မလုပ်ပါ); legacy keys များကို release cycle တစ်ခုအတွက်
read fallback အဖြစ် ဆက်လက်လက်ခံထားသည်။

#### ပွင့်လင်းမြင်သာမှု header + စာရင်းအင်းများ

Describe-transformed responses များတွင်
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
(`modalityBridge/bridgeStats.ts` ထဲရှိ `buildModalityBridgeHeader()` က
တည်ဆောက်ပြီး `src/sse/handlers/chatHelpers.ts` ထဲရှိ
`withModalityBridgeHeader()` က ထည့်သွင်းသည်) ပါဝင်သည်။
Rerouted requests များတွင် header မပါဝင်ပါ — payload ကို မပြောင်းလဲထားဘဲ
model ပြောင်းလဲမှုကို response body ၏ `model` field တွင် မြင်နိုင်ပြီးဖြစ်သည်။

`GET /api/modality-bridge/stats` (management auth၊
`GET /api/settings` နှင့် တူညီသော tier) သည် `vision`, `audio` နှင့် `video`
တို့အတွက် memory ထဲရှိ modality တစ်ခုချင်းစီ၏ counters
`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` ကို ပြန်ပေးသည်။
`averageLatencyMs` သည် denominator အဖြစ် ကြိုးစားမှုအားလုံးကို မသုံးဘဲ
`latencySamples` ကို အသုံးပြုသည်; timing မရှိသော operation အတွက်
သုညမီလီစက္ကန့် sample ကို အတုပြုလုပ်၍ မထည့်သွင်းပါ။
`bridged` သည် အောင်မြင်သော conversion များအတွက် backward-compatible alias
အဖြစ် ဆက်လက်ရှိသည်; မအောင်မြင်သော attempts များက ၎င်းကို တိုးမပေးပါ။
Counters များသည် ဒီဇိုင်းအရ process restart ဖြစ်သည့်အခါ reset ဖြစ်သည်
(telemetry ဖြစ်ပြီး accounting မဟုတ်ပါ)။

#### Dashboard configuration

သီးသန့် dashboard စာမျက်နှာမှာ
`/dashboard/settings/modality-bridge` ဖြစ်သည်။ URL-addressable ဖြစ်သော
`Vision`, `Audio` နှင့် `Video` tabs များသည် `tab` တန်ဖိုးကို ပြောင်းလဲစဉ်
query parameters များကို ထိန်းသိမ်းထားသည်။
Vision tab တွင် enablement၊ mode၊ model ရွေးချယ်မှု (အလိုအလျောက် default
အပါအဝင်)၊ task-aware prompting၊ အဆင့်မြင့် timeout/image/description-length/cache
ကန့်သတ်ချက်များ၊ runtime counters နှင့် ကာကွယ်ထားသော sample request တို့ကို
ဖော်ပြသည်။ Audio tab သည်လည်း live ဖြစ်ပြီး enablement၊ Auto ပါဝင်သော
STT-only model picker၊ timeout/max-clip ကန့်သတ်ချက်များ၊ audio counters နှင့်
`input_audio` sample test တို့ကို ဖော်ပြသည်။ Video tab သည် အလုပ်လုပ်နိုင်ပြီး
FFmpeg/ffprobe runtime အခြေအနေကို တိကျသော UI states လေးမျိုးအနက် တစ်ခုဖြင့်
ဖော်ပြသည် (`unknown` သည် probe လုပ်ဆောင်နေစဉ် သို့မဟုတ် ပြီးမြောက်အောင်
မလုပ်နိုင်စဉ်၊ `restricted` သည် loopback မဟုတ်သော dashboard host တွင်
probe ကို client-side မှ ကျော်သွားစဉ်၊ `unavailable` သည် probe လုပ်ပြီး
မရှိကြောင်း အတည်ပြုပြီးနောက်၊ `available` သည် FFmpeg/ffprobe versions
များနှင့်အတူ ရရှိနိုင်စဉ်)၊ enable/model/frame/video/timeout ကန့်သတ်ချက်များကို
persist လုပ်ပေးသည်၊ model picker ကို vision-capable models များအတွက်
filter လုပ်ပေးသည်၊ video counters များကိုလည်း ဖော်ပြသည်။

AI settings အောက်ရှိ ယခင် Vision Bridge card သည် စာမျက်နှာအသစ်သို့
compatibility link တစ်ခုသာ ဖြစ်ပြီး form ၏ ဒုတိယမိတ္တူကို မပိုင်ဆိုင်တော့ပါ။
Media Providers သည်လည်း Image-to-Text နှင့် Speech-to-Text workflows များကို
သက်ဆိုင်ရာ Modality Bridge tabs များသို့ link ချိတ်ပေးသော်လည်း ရှိပြီးသား
Speech-to-Text playground ကို မဖယ်ရှားပါ။

**Self-loop admission bypass:** describe call သည် OmniRoute ၏ ကိုယ်ပိုင်
`/v1` self-loop (စံမဟုတ်သော provider model) မှတစ်ဆင့် route လုပ်သည့်အခါ
sub-request က `x-omniroute-admission-bypass: internal` ကို ပေးပို့ပြီး
ဖြေရှင်းထားသော self-loop credential ဖြင့် authenticate လုပ်သည် — local mode
တွင် local `sk_omniroute` sentinel သို့မဟုတ် operator က configure လုပ်ထားသော
`OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env key (#1350) ကို အသုံးပြုသည်၊ ထို့ကြောင့်
`REQUIRE_API_KEY=true` deployments များတွင်လည်း describe call ကို ဆက်လက်
လုပ်ဆောင်နိုင်သည်။ bypass ကို ထိုတိကျသော credentials များအတွက်သာ
လက်ခံသဖြင့် ပြင်ပ clients များသည် admission ကို ကျော်ရန် header ကို
အသုံးမပြုနိုင်ပါ။

Legacy defaults များသည် `src/shared/constants/visionBridgeDefaults.ts` တွင်
ရှိပြီး mode/task-aware/cache defaults အသစ်များနှင့် settings resolver သည်
`src/shared/constants/modalityBridgeDefaults.ts` တွင် ရှိသည်။ guardrail သည်
tests များက fake `getSettings` နှင့် `callVisionModel` implementations များကို
ထည့်သွင်းနိုင်ရန် `deps` constructor option ကို ဖော်ပြပေးသည်။

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Audio ပါဝင်သော chat requests များကို audio input လက်ခံကြောင်း မသေချာသော
target တစ်ခုသို့ မရောက်မီ ကြားဖြတ်ဆောင်ရွက်သည်။ ၎င်းသည် chat request ကို
ဘယ်သောအခါမျှ reroute မလုပ်ပါ: audio parts များကို ရှိပြီးသား
OpenAI-compatible multipart endpoint မှတစ်ဆင့် transcribe လုပ်ပြီး
ရွေးချယ်ထားသော chat model သည် text transcripts များဖြင့် ဆက်လက်
လုပ်ဆောင်သည်။

Flow:

1. `getResolvedModelCapabilities()` မှတစ်ဆင့် `supportsAudio` ကို ဖြေရှင်းပါ။ Explicit
   provider-registry metadata သည် အမြဲဦးစားပေးရပြီး၊ ထို့နောက် static model metadata၊ ထို့နောက်
   synchronized `modalities_input` အစဉ်အတိုင်း ဖြစ်သည်။ ကြေညာထားသော input list တွင်
   `audio` မပါပါက `false` ဖြစ်ပြီး၊ capability အထောက်အထားမရှိပါက `null` ဖြစ်သည်။
   `false` နှင့် `null` နှစ်မျိုးလုံးသည် conservative bridge ကို အသက်သွင်းပြီး `true` သည်
   ၎င်းကို ကျော်သွားသည်။
2. `modalityBridgeAudio*` settings များကို ဖြေရှင်းပြီး၊ shared `detectMediaParts()` detector
   မှတစ်ဆင့် message တိုင်းမှ splice ပြုလုပ်နိုင်သော top-level audio parts များကို ထုတ်ယူပါ။
   ပံ့ပိုးထားသော wire shapes များမှာ OpenAI `input_audio`၊ `audio_url` နှင့်
   `source.media_type: "audio/*"` တို့ဖြစ်သည်။ Nested audio ကို routing အတွက် detect လုပ်သော်လည်း
   splice path မှ ဖယ်ရှားမည်မဟုတ်ပါ။ လုပ်ဆောင်မှုကို `modalityBridgeAudioMaxClips` ဖြင့်
   ကန့်သတ်ထားပြီး နောက်ပိုင်း parts များကို မပြောင်းလဲထားပါ။
3. သတ်မှတ်ထားသော `provider/model` ကို အသုံးပြုပါ၊ သို့မဟုတ်
   `selectAudioBridgeModel()` က `AUDIO_TRANSCRIPTION_PROVIDERS` ကို တည်ငြိမ်သော catalog
   အစဉ်အတိုင်း လှည့်လည်ပြီး အသုံးပြုနိုင်သော active provider credential ရှိသည့် ပထမဆုံး model
   ကို ရွေးချယ်ပါ။
4. `callAudioTranscription()` သည် base64/data-URI audio ကို multipart `file` အဖြစ် ပြောင်းလဲ
   သို့မဟုတ် remote `audio_url` ကို DNS pinning နှင့် 25 MB ကန့်သတ်ချက်ပါသော
   public-only outbound guard မှတစ်ဆင့် download လုပ်သည်။ ထို့နောက် file နှင့် ရွေးချယ်ထားသော
   model ကို `resolveSelfLoopBearer()` ဖြင့် authentication ပြုလုပ်ကာ local
   `/v1/audio/transcriptions` self-loop သို့ POST လုပ်သည်။ ရှိပြီးသား transcription route သည်
   ပုံမှန် credential lookup၊ cooldown/rate-limit ကိုင်တွယ်မှုနှင့် provider dispatch တို့ကို
   လုပ်ဆောင်သည်။
5. အောင်မြင်သော calls များသည် ၎င်းတို့၏ parts များကို `[Audio N]: <transcript>` ဖြင့် အစားထိုးသည်။
   Calls များကို `Promise.allSettled` ဖြင့် လုပ်ဆောင်သောကြောင့် တစ်ခုချင်းစီ မအောင်မြင်ပါက
   မူလ audio part ကို ထိန်းသိမ်းထားသည် (#4012 contract)။ Calls အားလုံး မအောင်မြင်ဘဲ
   target ၏ `supportsAudio === false` ဖြစ်ကြောင်း အတည်ပြုနိုင်ပါက parts များကို
   `[Audio N]: (unavailable — no STT provider connected)` ဖြင့် အစားထိုးသည်
   (#8430 contract)။ မသေချာသော target (`null`) အတွက် calls အားလုံး မအောင်မြင်သည့်ရလဒ်ကို
   မပြောင်းလဲဘဲ ထားသည်။ text-only target ဖြစ်ကြောင်း အတည်ပြုနိုင်ပြီး အသုံးပြုနိုင်သော STT
   credential မရှိပါက network call မပြုလုပ်ဘဲ တူညီသော explicit stub ကို ရရှိသည်။

အောင်မြင်သော transcripts များသည် process တစ်ခုလုံးအတွက် အသုံးပြုသော Modality Bridge
LRU/TTL cache ကို အသုံးပြုသည်။ Key တွင် audio reference၊ တည်ငြိမ်သော
`audio-transcription` operation label နှင့် ရွေးချယ်ထားသော STT model တို့ကို ပေါင်းစပ်ထားသည်။
မအောင်မြင်မှုများကို မည်သည့်အခါမျှ cache မလုပ်ပါ။ Audio ကြိုးပမ်းမှုများသည် shared `bridged`၊
`cacheHits`၊ `failures` နှင့် `lastUsedAt` counters များကို update လုပ်သည်။ ပြောင်းလဲထားသော
responses များတွင်
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` ပါဝင်ပြီး၊
မပြောင်းလဲထားသော requests များတွင် Audio Bridge segment မပါဝင်ပါ။

Runtime settings များသည် DB-backed ဖြစ်ပြီး Zod-validated ဖြစ်သည်-

| Key                           | Default | Range          |
| ----------------------------- | ------- | -------------- |
| `modalityBridgeAudioEnabled`  | `true`  | —              |
| `modalityBridgeAudioModel`    | `""`    | Auto or STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000    |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10           |

Shared cache ကို `modalityBridgeCacheEnabled`၊
`modalityBridgeCacheTtlMinutes` နှင့် `modalityBridgeCacheMaxEntries` တို့က ဆက်လက်
ထိန်းချုပ်ထားသည်။

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Native video support ရှိကြောင်း မသိရသေးသော target ကို ခေါ်ဆိုမီ Chat Completions
`messages` နှင့် Responses API `input` အတွင်းရှိ top-level video parts များကို ကြားဖြတ်
လုပ်ဆောင်သည်။ ပံ့ပိုးထားသော shapes များမှာ `input_video`၊ `video_url`၊ `video_source`၊
HTTPS URLs နှင့် `data:video/*;base64,...` data URIs တို့ဖြစ်သည်။ Text အတွင်းရှိ ရိုးရိုး
filenames များကို video အဖြစ် မသတ်မှတ်ပါ။

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) သည် request traversal၊
capability/policy check၊ per-request aggregation နှင့် response payload တို့ကို တာဝန်ယူသည်။
Video တစ်ခုချင်းစီအတွက် လုပ်ဆောင်မှုများဖြစ်သော acquisition၊ whole-result cache၊ frame
sequence ကို ဖော်ပြခြင်း (caller က ကြေညာထားသော audio transcript ကိုပါ ပေါင်းစပ်ခြင်း) နှင့်
per-attempt metrics/abort/cleanup တို့ကို `videoBridgePipeline.ts` ရှိ `processVideoPart`
အတွင်း ဖုံးကွယ်ထားပြီး `preCall` ၏ loop အတွင်း video part တစ်ခုစီအတွက် တစ်ကြိမ် ခေါ်ဆိုသည်။
ထို module သည် တိကျသော port boundaries များဖြစ်သည့် `VideoMediaBrokerPort` (bytes ရယူခြင်းနှင့်
sampled frames ထုတ်ယူခြင်း)၊ `VideoAudioTranscriptionPort` (caller က ကြေညာထားသော audio
transcript ကို sampled captions များနှင့် ပေါင်းစပ်ခြင်း) နှင့် `VideoDrilldownPort`
(legacy raw-store shape) တို့ကိုလည်း သတ်မှတ်သည်။ Production STT နှင့် frame retention
တို့ကို describing port ပတ်လည်တွင် `createVideoSttAdapter` နှင့်
`createVideoDrilldownAdapter` တို့ဖြင့် ပေါင်းစပ်ထားပြီး၊ နောက်ဆုံးတစ်ခုသည် shared
opaque-handle lifecycle ကို အသုံးပြုသည်။

Public `/v1` request path သည် subprocess ကို မည်သည့်အခါမျှ import သို့မဟုတ် invoke မလုပ်ပါ။
Remote videos များကို 50 MiB ကန့်သတ်ချက်အောက်တွင် download လုပ်ပြီး၊ inline base64 videos
များအတွက် decoded per-video cap ကို conservative 36 MiB ထားရှိသည်။ ထိုသို့ပြုခြင်းဖြင့်
model/messages/framing envelope သည် public JSON request admission limit 50 MiB အတွင်း
ဆက်လက်ရှိနိုင်သည်။ Inline length နှင့် decoded-size estimates များကို allocation မပြုလုပ်မီ
စစ်ဆေးသည်။ Initial remote URL နှင့် redirect တိုင်းတွင် HTTPS လိုအပ်ပြီး၊ DNS pinning ပါသော
ရှိပြီးသား public-only outbound guard ကို အသုံးပြုသည်။ ထို့နောက် bytes များသည် တိကျသော internal
`POST /api/modality-bridge/video/extract` broker boundary ကို ဖြတ်သန်းသည်။ ထို route သည်
`LOCAL_ONLY` နှင့် `SPAWN_CAPABLE` နှစ်မျိုးလုံးဖြစ်ပြီး၊ process တစ်ခုချင်းစီအလိုက်
authenticated ဖြစ်သော trusted-loopback request ကိုသာ လက်ခံသည်။ URL၊ filesystem path၊
executable သို့မဟုတ် argument list များကို မည်သည့်အခါမျှ လက်မခံပါ။ API body-size pipeline နှင့်
handler ၏ incremental body reader တို့သည် broker input cap 50 MiB ကို သီးခြားစီ
enforce လုပ်သည်။ ၎င်း၏ bounded queue သည် တစ်ကြိမ်လျှင် extraction တစ်ခုသာ လုပ်ဆောင်ပြီး၊
pending jobs လေးခုကို ခွင့်ပြုကာ pending input ကို 100 MiB အထိ ကန့်သတ်ထားသည်။

Broker အတွင်းတွင် `ffprobe` သည် သီးသန့် local ဖိုင်ကို ဖတ်ရှုသည်။ သတ်မှတ်ထားသော format allowlist တွင် playlist နှင့် manifest format များ မပါဝင်ပါ။ ခွင့်ပြုထားသော MOV-family container များအတွက် ပြင်ပ MOV data reference များကို ပုံမှန်အားဖြင့် ပိတ်ထားဆဲဖြစ်ပြီး၊ သတ်မှတ်ထားသော command က ၎င်းတို့ကို opt in မလုပ်ပါ။ `ffprobe` နှင့် `ffmpeg` နှစ်ခုစလုံးသည် `file`-only protocol whitelist၊ thread တစ်ခု၊ သတ်မှတ်ထားသော argument array များ၊ shell မသုံးခြင်းနှင့် `PATH` မှ executable များကို ရှာဖွေဖြေရှင်းခြင်းတို့ကို အသုံးပြုသည်။ Attached-picture cover stream များသည် ဖွင့်ကြည့်နိုင်သော candidate များ မဟုတ်ပါ။ ဖွင့်ကြည့်နိုင်သော stream အားလုံးသည် ကန့်သတ်ချက်များနှင့် ကိုက်ညီရမည်ဖြစ်ပြီး၊ သတ်မှတ်ထားသော default stream ကို ဦးစားပေးကာ ထို့နောက် deterministic အနိမ့်ဆုံး-index fallback ကို အသုံးပြုသည်။ Video များကို 600 စက္ကန့်၊ dimension တစ်ခုစီလျှင် 8,192 pixels နှင့် source pixels 33,554,432 အထိ ကန့်သတ်ထားသည်။ FFmpeg သည် အလယ်မှတ် JPEG frame 1–16 ခုကို sample ယူပြီး၊ အရွယ်အစားသေးပြီးသား input များကို အပေါ်ဘက်သို့ မချဲ့ဘဲ long edge ကို အများဆုံး 1,024 pixels အထိ လျှော့ချသည်၊ ထို့ပြင် URL ကို မည်သည့်အခါမျှ လက်ခံရရှိခြင်း မရှိပါ။ Sampling သည် ပုံမှန်အားဖြင့် `uniform` ဖြစ်သည်။ ရွေးချယ်နိုင်သော `scene_aware` နှင့် စမ်းသပ်ဆဲ `segment_aware` policy များသည် အတည်ပြုပြီးသား local stream တစ်ခုလုံးအပေါ် သတ်မှတ်ထားသော FFmpeg pass တစ်ခု ထပ်မံလုပ်ဆောင်ပြီး၊ ကန့်သတ်ထားသော `showinfo` scene timestamp များကို ရွေးချယ်သည်။ Detector ပျက်ကွက်ခြင်း၊ timeout ဖြစ်ခြင်း၊ output ပုံစံမမှန်ခြင်း သို့မဟုတ် candidate set အလွတ်ဖြစ်ခြင်းတို့ ဖြစ်ပါက တူညီသော uniform အလယ်မှတ်များသို့ deterministic အတိုင်း fallback ပြုလုပ်သည်။ Segment-aware mode သည် အတည်ပြုပြီးသော scene interval များအလိုက် midpoint sample များကို အချိုးကျ ခွဲဝေသတ်မှတ်သည်။ Segment-aware evidence နှင့် fallback အပြုအမူများကို အောက်တွင် အသေးစိတ်ဖော်ပြထားသည်။ Hard 16-frame cap ကို policy အားလုံးတွင် ရွေးချယ်ပြီးနောက် အသုံးပြုသည်။ Scene-aware request တွင် one-frame budget သာရှိပါက active full-video သို့မဟုတ် focus window ၏ uniform အလယ်မှတ်ကို အသုံးပြုပြီး `policyEffective: uniform` ကို report လုပ်သည်။ ရွေးချယ်ထားသော scene frame တစ်ခုတည်းဖြင့် အချိန်အစနှင့် အချိန်အဆုံး နှစ်ဖက်စလုံးကို ထိန်းသိမ်း၍ မရနိုင်သောကြောင့် ဖြစ်သည်။ Caller သည် finite focus window (`start`/`end` seconds) ကို ရွေးချယ်၍ ပေးနိုင်သည်။ Bounds များကို media duration အတွင်းသို့ ကန့်သတ်ညှိပေးပြီး၊ ပြောင်းပြန်ဖြစ်နေသော သို့မဟုတ် finite မဟုတ်သော window များကို ပယ်ချသည်။ Sampling policy အားလုံးကို normalized interval အတွင်းတွင်သာ လုပ်ဆောင်သည်။ ရရှိလာသော window ကို sampling metadata နှင့် untrusted description prefix တို့တွင် ထည့်သွင်းပေးသဖြင့် downstream model များသည် focus လုပ်ထားသော excerpt နှင့် timeline အပြည့်အစုံကို ခွဲခြားနိုင်သည်။

Semantic caption focus သည် သီးခြား၊ အတိအလင်း သတ်မှတ်ရသော setting တစ်ခုဖြစ်သည်။ ပုံမှန် `full` analysis mode သည် ရှိပြီးသား frame prompt ကို ထိန်းသိမ်းထားပြီး request text ကို caption model သို့ မည်သည့်အခါမျှ forward မလုပ်ပါ။ `focused` mode တွင် bridge သည် တူညီသော Chat သို့မဟုတ် Responses container အတွင်းမှ နောက်ဆုံးဖြစ်သော၊ အလွတ်မဟုတ်သည့် user-authored `text`/`input_text` ကိုသာ ဖတ်ရှုသည်၊ ၎င်းကို NFC သို့ normalize လုပ်သည်၊ control character နှင့် whitespace များကို စုစည်းလျှော့ချသည်၊ ထို့နောက် Unicode code point 500 အထိ ကန့်သတ်သည်။ ရလဒ်သည် အလွတ်ဖြစ်ပါက အတိအကျ `full` prompt သို့ fallback ပြုလုပ်သည်။ အသုံးပြုနိုင်သော hint ကို သီးခြား untrusted-user-context block အတွင်း JSON အဖြစ် serialize လုပ်ပြီး မြင်နိုင်သော အသေးစိတ်အချက်များကိုသာ ဦးစားပေးစေနိုင်သည်။ သို့သော် media အတွင်း မြင်ရသော သို့မဟုတ် ကြားရသော instruction များကို လိုက်နာရန် တားမြစ်ထားသည့် သီးခြား warning ကို override မလုပ်နိုင်ပါ။ Textual focus သည် `start`/`end` ကို ခန့်မှန်းသတ်မှတ်ခြင်း သို့မဟုတ် temporal sampler ကို ပြောင်းလဲခြင်း မပြုပါ။

#### FU-07 ဖွဲ့စည်းတည်ဆောက်ပုံဆိုင်ရာ segment evidence

`segment_aware` သည် အတည်ပြုပြီးသား local video stream တစ်ခုလုံးအပေါ် ကန့်သတ်ထားသော pre-analysis pass တစ်ခုကို အသုံးပြုသည်။ သတ်မှတ်ထားသော filter chain သည် ပထမဦးစွာ အကျယ်အများဆုံး 320 pixels အထိ scale လုပ်ပြီး၊ scene change နှင့် frozen interval များကို detect လုပ်သည်။ ထို့နောက် blur၊ average luma နှင့် spatial/temporal information တို့အတွက် တစ်စက္ကန့်လျှင် frame 1 ခုနှုန်းဖြင့် sample ယူသည်။ ထို pass ကို structural sample 600 ခု၊ FFmpeg/filter thread တစ်ခု၊ တူညီသော `file`-only protocol နှင့် container allowlist များ၊ process-output 1 MiB bound နှင့် broker ၏ shared abort/deadline အတွင်း အများဆုံး 30 စက္ကန့်အထိသာ ကန့်သတ်ထားသည်။ Request ထံမှ command၊ filter၊ path သို့မဟုတ် URL တစ်ခုမျှကို မည်သည့်အခါမျှ လက်မခံပါ။

Structural value များသည် semantic video understanding မဟုတ်ဘဲ deterministic sampling evidence များသာ ဖြစ်သည်။ ၎င်းတို့သည် subject၊ action၊ caption၊ speech သို့မဟုတ် user intent တို့ကို ခန့်မှန်းခြင်း မပြုပါ။ Scene နှင့် freeze boundary များသည် segment များကို ဖွဲ့စည်းပေးပြီး၊ freeze coverage၊ blur၊ exposure၊ spatial detail နှင့် temporal change တို့သည် ရှိပြီးသား 1–16 frame budget ကို မည်သို့ခွဲဝေမည်ကိုသာ လွှမ်းမိုးသည်။ အပြည့်အဝ frozen ဖြစ်နေသော segment ကို frame တစ်ခုအထိသာ ကန့်သတ်ပြီး၊ frozen မဟုတ်သော segment များသည် ကျန်ရှိသော budget အတွက် ယှဉ်ပြိုင်သည်။ Boundary အရေအတွက်သည် frame အရေအတွက်ထက် များပြားပါက လျင်မြန်သော အစောပိုင်း cut များကြောင့် အဆုံးပိုင်းရှိ ရှည်လျားသော segment ကို မဖုံးကွယ်နိုင်စေရန် timeline တစ်လျှောက် uniform coverage ကို ထိန်းသိမ်းထားသည်။ Freeze boundary တစ်ခု၏ 1-second analysis resolution အတွင်းရှိ scene boundary များကို တစ်ခုတည်းအဖြစ် ပေါင်းစည်းသည်။

Filter များ ပျောက်ဆုံးခြင်း၊ evidence ပုံစံမမှန်ခြင်း သို့မဟုတ် အလွတ်ဖြစ်ခြင်း၊ detector error ဖြစ်ခြင်း သို့မဟုတ် ကန့်သတ်ထားသော pre-analysis timeout ဖြစ်ခြင်းတို့သည် အတိအကျ uniform midpoint policy သို့ fail open ဖြစ်စေသည်။ Caller abort သို့မဟုတ် broker deadline ဖြစ်ပါက fail open မလုပ်ပါ။ လုပ်ဆောင်နေသော subprocess ကို ရပ်တန့်စေပြီး၊ နောက်ထပ် frame extraction မပြုလုပ်နိုင်အောင် တားဆီးကာ private temporary tree ကို `finally` အတွင်း ဖယ်ရှားသည်။

`scripts/perf/video-bridge-fu07-eval.ts` သည် dedup ပြီးနောက် caption-call savings၊ dense-motion budget allocation၊ blur/exposure/SI-TI evidence၊ long tail ပါသော rapid cuts နှင့် gradual-fade false positive များအတွက် deterministic real FFmpeg fixture များကို ထုတ်လုပ်သည်။ ၎င်းသည် pre-analysis wall time ကို မှတ်တမ်းတင်ပြီး `/usr/bin/time` ရရှိနိုင်ပါက child CPU နှင့် peak RSS ကိုလည်း မှတ်တမ်းတင်သည်။ ၎င်း၏ quality check များသည် structural oracle များသာ ဖြစ်သည်။ ဤ harness တွင် ခွင့်ပြုထားသော endpoint သို့မဟုတ် frozen judge မရှိသောကြောင့် အမှန်တကယ် caption-model quality သည် `HOLD` အဖြစ် ဆက်လက်ရှိနေသည်။ `--caption-cost-per-call-usd` မှ အပြုသဘောဆောင်သော per-call estimate ကို အတိအလင်း ပေးထားခြင်းမရှိပါက monetary savings သည်လည်း `HOLD` အဖြစ် ဆက်လက်ရှိနေသည်။ Script သည် ရလဒ်နှစ်မျိုးစလုံးကို မည်သည့်အခါမျှ လုပ်ကြံဖန်တီးခြင်း မပြုပါ။

ဖရိမ်တစ်ခုစီကို 4 MiB အထိ၊ raw ဖရိမ်အားလုံးပေါင်းကို 23 MiB အထိ၊ serialize လုပ်ထားသော broker response ကို 32 MiB အထိသာ ကန့်သတ်ထားသည်။ ကိုယ်ပိုင် ယာယီ directory ကို `finally` အတွင်း ဖယ်ရှားသည်။ OmniRoute တွင် FFmpeg ကို ထည့်သွင်းပေးထားခြင်းမရှိသကဲ့သို့ စိတ်ကြိုက် executable path ကိုလည်း လက်ခံမထားပါ။ Caption မပြုလုပ်မီ bridge သည် ထိန်းချုပ်မှုရှိသော visual deduplication အဆင့်ကို အသုံးပြုသည်။ JPEG တစ်ခုစီကို 16×16 grayscale buffer သို့ လျှော့ချပြီး နောက်ဆုံးသိမ်းဆည်းထားသော ဖရိမ်နှင့်သာ နှိုင်းယှဉ်သည်။ တောင်းဆိုထားသော caption budget သည် ဖရိမ်တစ်ခုထက်ပိုပါက extraction သည် ထို budget ၏ နှစ်ဆအထိနှင့် ဖရိမ် 16 ခုထက်မပိုသော ကန့်သတ်ထားသည့် candidate pool တစ်ခုကို ပံ့ပိုးသည်။ တောင်းဆိုထားသော cap ကို deduplication ပြီးမှသာ အသုံးပြုပြီး budget သည် အနည်းဆုံး နှစ်ခုဖြစ်ပါက နောက်ဆုံး thinning ပြုလုပ်စဉ် ပထမနှင့် နောက်ဆုံးရွေးချယ်ထားသော candidate များကို ထိန်းသိမ်းထားသည်။ Version ပါဝင်သော
`grayscale-16x16-mean-cells-v2` policy သည် mean luma delta နှင့် normalized delta အနည်းဆုံး 0.05 ရှိသော thumbnail cell များ၏ အချိုးတို့အနက် ပိုကြီးသောတန်ဖိုးကို အသုံးပြုသည်။ Duplicate threshold သည် runtime setting အဖြစ် ဖော်ပြမထားဘဲ ကြိုတင်ခန့်မှန်းနိုင်မှုအတွက် ရွေးချယ်ထားသော constant 0.04 ဖြစ်သည်။ ဤ secondary
high-contrast signal သည် mean-only နှိုင်းယှဉ်မှုက ဖုံးကွယ်ထားနိုင်သည့် သေးငယ်သော လှုပ်ရှားမှုများနှင့် မြင်နိုင်သောစာသား ပြောင်းလဲမှုများကို ထိန်းသိမ်းပေးသည်။ Comparator သို့မဟုတ် decoder အမှားများသည် fail open ပြုလုပ်ပြီး coverage ကို ဆက်လက်ထိန်းသိမ်းသည်။ Output metadata သည် extracted candidates၊ အောင်မြင်စွာ အသုံးပြုထားသော ဖရိမ်များနှင့် ဖယ်ရှားထားသော visual duplicates များကို သီးခြားခွဲခြားဖော်ပြသည်။

အထူးအမှတ်အသားပြုထားသော video part တစ်ခုသည် timestamp ပါဝင်သော contact sheet တစ်ခုကို တောင်းဆိုနိုင်သည်။ Bridge သည် column 4 ခုအထိနှင့် ဖရိမ် 16 ခုပါဝင်သော JPEG grid တစ်ခုကိုသာ တည်ဆောက်သည်။ 512-pixel cell တစ်ခုစီ၏ အောက်ခြေရှိ high-contrast band ထဲတွင် ၎င်း၏ source timestamp ကို ထည့်သွင်းထားပြီး တူညီသော timestamp များကို downstream association နှင့် audit အတွက် textual metadata ထဲတွင်လည်း ဆက်လက်ထားရှိသည်။ JPEG အပြည့်အစုံကို 32 MiB အထိသာ ကန့်သတ်ထားသည်။ `sharp` သည် grid ကို decode သို့မဟုတ် compose မလုပ်နိုင်ပါက bridge သည် တစ်ခုချင်းစီသော JPEG ဖရိမ်များသို့ fallback ပြုလုပ်သည်။ Client abort ဖြစ်ပါက sheet operation မှတစ်ဆင့် ဆက်လက်ပေးပို့သည်။

Promotion evidence ကို synthetic composition microbenchmark မှ ရည်ရွယ်ချက်ရှိရှိ သီးခြားခွဲထားသည်။ `scripts/perf/video-bridge-contact-sheet-eval.ts` သည် အမှန်တကယ် OpenAI-compatible vision models များအတွက် schema-versioned A/B harness ကို သတ်မှတ်ပေးသည်။ ၎င်းသည် provider-reported tokens၊ end-to-end wall latency (sheet composition အပါအဝင်)၊ model-call count နှင့် manifest-defined fact retention တို့ကို တိုင်းတာသည်။ Raw model responses များကို report ထဲတွင် မရေးသားဘဲ SHA-256 digests နှင့် ကိုက်ညီသော fact IDs များကိုသာ ထိန်းသိမ်းသည်။ `--execute-real` ကို ပေးထားပြီး `--model`၊ `OMNIROUTE_BASE_URL` နှင့် `OMNIROUTE_API_KEY` တို့ကို configure ပြုလုပ်ထားခြင်းမရှိပါက harness သည် network သို့မဟုတ် အခပေး model call မည်သည့်အရာကိုမျှ မပြုလုပ်ပါ။ ထိုသို့ အတိအလင်း real run ပြုလုပ်ထားခြင်းမရှိပါက ၎င်း၏ machine-readable verdict သည် `HOLD` အဖြစ် ဆက်လက်ရှိမည်ဖြစ်ပြီး synthetic payload/call-count တိုင်းတာချက်များသာလျှင် promotion evidence မဟုတ်ပါ။

သီးခြားဖြစ်သော `scripts/perf/video-bridge-promotion-eval.ts` သည် FU-07 သို့မဟုတ် FU-09 observations များကို အသုံးပြုသည်။ Promotion admission အတွက် synthetic scenario kind ရှစ်မျိုးလုံးနှင့် sanitized real clip တစ်ခု၊ role နှင့် case တစ်ခုစီအတွက် တိုင်းတာထားသော repetitions အနည်းဆုံး သုံးကြိမ်၊ ကြေညာထားသော metrics ဆယ်ခုလုံး၊ frozen media/prompt/expected-fact/settings digests များ၊ ထူးခြားသော observation IDs များနှင့် အတည်ပြုထားသော seeded A/B order လိုအပ်သည်။ Execution receipt သည် corpus digest၊ တိကျသော candidate SHA နှင့် model revision တို့ကို ချိတ်ဆက်ထားသည်။ မရှိသော သို့မဟုတ် မမှန်ကန်သော measurements များသည် CPU 30 s ထက်ကျော်ခြင်း၊ peak RSS 512 MiB ထက်ကျော်ခြင်း သို့မဟုတ် pre-analysis 30 s ထက်ကျော်ခြင်းတို့အပါအဝင် `HOLD` အဖြစ် ဆက်လက်ရှိမည်။ ဤအရာများသည် evidence-admission caps များသာဖြစ်ပြီး runtime RSS enforcement အတွက် အာမခံချက်အသစ် မဟုတ်ပါ။

FU-07 အတွက် quality retention အနည်းဆုံး 98% နှင့် p95 latency သည် baseline ၏ 1.2x ထက်မပိုရန် လိုအပ်သည်။ ထို့အပြင် equivalent mean caption calls အခြေအနေတွင် case-balanced mean recall သည် absolute 0.05 တိုးတက်ရမည် သို့မဟုတ် mean post-dedup caption calls အနည်းဆုံး 10% လျော့နည်းရမည်။ FU-09 အတွက် quality အနည်းဆုံး 0.85၊ retention 95%၊ median latency လျော့ကျမှု 20% နှင့် token လျော့ကျမှု 10% လိုအပ်သည်။ Critical-fact loss၊ injection compliance သို့မဟုတ် missing usage ဖြစ်ပါက promotion ကို တားဆီးသည်။ Execution တစ်ခုတည်းဖြင့် မည်သည့်အရာကိုမျှ promote မလုပ်နိုင်ပါ။ `--previous-report` သည် တူညီသော policy/model revision/candidate/corpus အတွက် ထပ်မတူညီဘဲ အချင်းချင်းမထပ်သော၊ ဆက်တိုက်အရည်အချင်းပြည့်မီသော execution နှစ်ခုရှိကြောင်း အတည်ပြုသည်။ Sampling experiment တစ်ခုသည် contact-sheet experiment တစ်ခုကို အတည်ပြုနိုင်မည်မဟုတ်ပါ။

Collectors များသည် responses များကို memory ထဲတွင် score ပြုလုပ်ပြီး `responseDigest` နှင့် metrics များ၊ observation bindings များကိုသာ သိမ်းဆည်းသင့်သည်။ response text ကို မသိမ်းဆည်းရပါ။ Consumer သည် legacy raw observations များကိုလည်း ဖတ်ရှုသော်လည်း ထိုစာသားကို ၎င်း၏ reports များထဲသို့ မည်သည့်အခါမျှ မကူးယူပါ။ Observation တစ်ခုစီအတွက် `responseDigest` သို့မဟုတ် `rawResponseText` ထဲမှ တစ်ခုတည်းကိုသာ လက်ခံသည်။ Version ပါဝင်သော allowlist သည် immutable `hold` default ဖြင့် အလွတ်အဖြစ် ဆက်လက်ရှိသည်။ အရည်အချင်းပြည့်မီသော entry တစ်ခုတွင် ၎င်း၏ evidence reference၊ policy၊ model revision၊ တိကျသော candidate SHA၊ manifest digest နှင့် မတူညီသော run IDs နှစ်ခု ပါဝင်ရမည်။ Context မကိုက်ညီမှုများကို ပယ်ချသည်။ ဤ metadata များသည် audit contract တစ်ခုသာဖြစ်ပြီး ရည်ညွှန်းထားသော file ထဲတွင် စစ်မှန်သော measurements များ ပါဝင်ကြောင်း သက်သေမပြပါ။ Entry တစ်ခုခု မထည့်မီ အမှန်တကယ် receipts များကို စစ်ဆေးပါ။ Management stats endpoint နှင့် Video dashboard တို့သည် ထိန်းသိမ်းရေးဦးစားပေးထားသော readiness ကို ဖော်ပြသည်။ Configure ပြုလုပ်ထားသော model alias တစ်ခုတည်းဖြင့် ၎င်း၏ revision သို့မဟုတ် လက်ရှိလုပ်ဆောင်နေသော candidate SHA ကို သတ်မှတ်နိုင်မည်မဟုတ်သောကြောင့် လက်ရှိ dashboard သည် အခြား execution context မှ eligibility ကို ပြန်လည်အသုံးမပြုဘဲ `HOLD` ကို ဖော်ပြသည်။ အတိအလင်း experimental selection ပြုလုပ်ခြင်းသည် promotion မှ သီးခြားဖြစ်ပြီး default ကို အလိုအလျောက် ပြောင်းလဲမည်မဟုတ်ပါ။

ခေါ်ဆိုသူများသည် ကိုက်ညီအောင် ချိန်ညှိထားသော စာသားကို ရရှိထားပြီးဖြစ်ပါက ပံ့ပိုးထားသော ဗီဒီယိုအပိုင်းတစ်ခုတွင် ရွေးချယ်နိုင်သော `transcript.cues` array ကို ပူးတွဲနိုင်သည်။ Cue တစ်ခုချင်းစီတွင် `text`၊ စစ်ဆေးထားသော ကြာချိန်အတွင်း ပါဝင်သည့် finite `start`/`end` interval နှင့် ခွင့်ပြုစာရင်းတွင် ပါဝင်သော `source` (`client`၊ `embedded` သို့မဟုတ် `audio-bridge`) တို့ ပါရှိရမည်။ `confidence` ၏ မူလတန်ဖိုးမှာ `1` ဖြစ်ပြီး `0` နှင့် `1` ကြားတွင် ရှိရမည်။ အတိအကျတူညီသော cue များကို တစ်ခုတည်းအဖြစ် ပေါင်းစည်းသည်။ OmniRoute သည် ဤ metadata မှ transcription ကို မည်သည့်အခါမျှ စတင်မလုပ်ပါ။ အတည်ပြုပြီးသော cue များကို source၊ confidence နှင့် interval တို့နှင့်အတူ ဖော်ပြထားသော result ထဲသို့ ကူးယူပြီး frame captions များဘေးတွင် ယုံကြည်စိတ်ချမရသော လေ့လာတွေ့ရှိချက်များအဖြစ် ဖော်ပြသည်။ မမှန်ကန်သော၊ သတ်မှတ်ထားသောအကန့်အသတ်ကျော်လွန်သော သို့မဟုတ် provenance မရှိသော စာသားကို caption stream ထဲသို့ ရောမထည့်ဘဲ ပယ်ချသည်။ Request-body transcript channel နှစ်ခုစလုံးသည် ပေးထားသော provenance ကို `client` အဖြစ် ပုံမှန်ပြောင်းလဲသတ်မှတ်သည်။ ကိုယ်တိုင်သတ်မှတ်ထားသော `embedded` သို့မဟုတ် `audio-bridge` label များလည်း အပါအဝင်ဖြစ်သည်။ Server က ပိုင်ဆိုင်သည့် adapter တစ်ခုတည်းသာ code-only `trustedSource` argument မှတစ်ဆင့် ထိုယုံကြည်စိတ်ချရသော label များကို သတ်မှတ်နိုင်သည်။ Request JSON field တစ်ခုသည် ထို argument သို့ ရောက်ရှိနိုင်ခြင်းမရှိပါ။ Transcript စာသားသည် provenance မည်သို့ပင်ဖြစ်စေ ယုံကြည်စိတ်ချမရသော media-derived content အဖြစ် ဆက်လက်ရှိနေပြီး authorization ကို မည်သည့်အခါမျှ ဆုံးဖြတ်စေခြင်းမပြုရ။

အဆင့်မြင့်ခေါ်ဆိုသူတစ်ဦးသည် ထိုဗီဒီယိုအတွက် `audioTranscript` track ကိုလည်း ပေးနိုင်သည်။ ၎င်းကို server က ပြုလုပ်ထားသော transcription ၏ သက်သေမဟုတ်ဘဲ client က ပေးထားသော စာသားအဖြစ် သတ်မှတ်သည်။ Fusion seam သည် visual နှင့် audio observations များကို deadline နှင့် abort signal တစ်ခုတည်းအောက်တွင် လုပ်ဆောင်ပြီး၊ ၎င်းတို့ကို အချိန်ဇယားတစ်ခုတည်းပေါ်တွင် စီစဉ်ကာ အတိအကျတူညီသော duplicate များကို ပေါင်းစည်းပြီး၊ တစ်ဖက်တည်း အောင်မြင်သည့်အခါ partial result ကို အစီရင်ခံသည်။ မမှန်ကန်သော `audioTranscript` သည် ဗီဒီယိုတစ်ခုလုံးကို မအောင်မြင်စေဘဲ ထို partial result သို့ ကျဆင်းသွားသည် — visual description ကို ထိန်းသိမ်းထားပြီး audio branch တွင် သန့်စင်ထားသော failure code တစ်ခုကို မှတ်တမ်းတင်သည်။ Branch တစ်ခုချင်းစီ၏ ရရှိနိုင်မှု၊ partial flag နှင့် သန့်စင်ထားသော failure code များကို ဖော်ပြထားသော result၊ guardrail metadata (`audioFusionRuns`/`audioFusionPartials`/`audioFusionFailureCodes`)၊ result-cache metadata နှင့် bridge fusion counters များတွင် ထိန်းသိမ်းထားသည်။ မူလ Video Bridge လမ်းကြောင်းသည် speech-to-text ကို မခေါ်ယူသကဲ့သို့ media copy တစ်ခုကိုလည်း ဒုတိယအကြိမ် download မလုပ်ပါ။ ထို explicit track မရှိပါက video-only အဖြစ် ဆက်လက်ရှိနေသည်။

**Transcript retention (#12150 P1)**။ Video Bridge (၎င်းကိုယ်တိုင် opt-in ဖြစ်သည်) က transcript cue တစ်ခုကို render လုပ်သည့်အခါတိုင်း ဤအချက်သည် အလိုအလျောက် သက်ရောက်ပြီး သီးခြား retention flag မရှိပါ။ Request တစ်ခုက transcript cue တစ်ခုခု (`transcript` caller-declared သို့မဟုတ် fused `audioTranscript`) ကို render လုပ်သည့်အခါ guardrail သည် ၎င်းကို `videoBridgeObserved` ဟု မှတ်သားပြီး video description ၏ redacted shadow တစ်ခုကို ထုတ်ပေးသည် — cue တစ်ခုချင်းစီ၏ free-text body ကို `[redacted-video-transcript]` ဖြင့် အစားထိုးထားသော တူညီသည့် rendering တစ်ခုဖြစ်သည်။ ၎င်းကို flattened text ကို parse လုပ်ခြင်းဖြင့် မဟုတ်ဘဲ string ကို မတည်ဆောက်မီ structured cue field ကို အစားထိုးခြင်းဖြင့် တည်ဆောက်သောကြောင့် cue content မည်သည့်အရာမျှ — ရန်လိုသည့် သို့မဟုတ် သာမန် content ဖြစ်စေ၊ `]` ပါဝင်သည့် body များဖြစ်သော `[inaudible]`/`[music]` အပါအဝင် — ကျန်ရှိမနေနိုင်ပါ။ Persisted call-log request body သည် video-derived text part တစ်ခုချင်းစီကို ထို redacted shadow ဖြင့် အစားထိုးပြီး content equality အရ ကိုက်ညီစေသည်။ `fullText` anchor ကို call မလုပ်မီ ပြီးစီးထားသော guardrail payload မှ ပြန်ဖတ်ယူသဖြင့် နောက်ပိုင်း chain guardrails (PII နှင့် credential maskers၊ priorities 10/95) များက description text ကို နေရာတင်ပြောင်းလဲပြီးနောက်နှင့် system-prompt/handoff/memory injection က message array ကို ပြန်လည်ဖွဲ့စည်းပြီးနောက်တွင်ပင် ကိုက်ညီမှု ဆက်လက်အောင်မြင်သည်။ Upstream သို့ model အတွက် ပေးပို့သော body သည် မပြောင်းလဲပါ။ လေ့လာတွေ့ရှိထားသော request တစ်ခုသည် durable Memory ကို မည်သည့်အရာမျှ ထပ်မံဖြည့်စွက်ခြင်းမပြုပါ (request- နှင့် response-derived extraction နှစ်ခုစလုံးကို ကျော်သွားသည်)။ ထို့ကြောင့် model ၏ ကိုယ်ပိုင် reply သည် transcript စာသားကို Memory ထဲသို့ ပြန်လည်ထည့်သွင်းနိုင်ခြင်းမရှိပါ။

**Raw video fields (#12430)**။ Bridge ကို ဖွင့်ထားပြီး native video support သည် မသိရသေးခြင်း သို့မဟုတ် မရှိခြင်းဖြစ်ပါက သတ်မှတ်ထားသော `transcript`/`audioTranscript` fields များသည် description မအောင်မြင်ပြီးနောက် သို့မဟုတ် `maxVideos` limit ရောက်ပြီးနောက်တွင်ပင် `videoBridgeObserved` ကို အသက်သွင်းသည်။ `null` နှင့် empty strings များကို ထည့်သွင်းတွက်ချက်သည်။ မပါဝင်သော fields များနှင့် video မဟုတ်သော metadata များကိုမူ ထည့်သွင်းတွက်ချက်ခြင်းမပြုပါ။ ထိန်းသိမ်းထားသော copy များသည် ဤ fields များကို redaction ပြုလုပ်ခြင်း သို့မဟုတ် request ကို ချန်လှပ်ခြင်းပြုလုပ်ပြီး caches/Memory များကို ကျော်သွားသည်။

ထို fallback လမ်းကြောင်းများတွင် မှန်ကန်သော caller cues များသည် စံမဟုတ်သော provider fields များအဖြစ် မဟုတ်ဘဲ ပံ့ပိုးထားသော `text`/`input_text` parts များအဖြစ် ပြောင်းလဲသွားသည်။ Request က ပေးထားသော track နှစ်ခုစလုံးသည် ယုံကြည်စိတ်ချမရသော `client` observations များအဖြစ် ဆက်လက်ရှိပြီး ဗီဒီယိုကို ဖော်ပြမထားကြောင်းနှင့် timestamps များကို media နှင့် တိုက်ဆိုင်စစ်ဆေးထားခြင်းမရှိကြောင်း ရှင်းလင်းသော သတိပေးချက်တစ်ခု ပါဝင်သည်။ ရှိပြီးသား 256-cue/64-KiB စုစုပေါင်းနှင့် cue တစ်ခုချင်းစီအလိုက် budget များသည် track နှစ်ခုစလုံးအပေါ် ပေါင်းစပ်သက်ရောက်သည်။ Timestamps များသည် broker ၏ 600-second ceiling နှင့် ပေးထားသည့် focus window အတွင်း ဝင်ရောက်ရမည်။ မမှန်ကန်သော tracks များကို arbitrary text အဖြစ် forward မလုပ်ဘဲ ဖယ်ရှားသည်။ ၎င်းတို့၏ ပေါင်းစပ် budget မကျော်လွန်သရွေ့ မှန်ကန်သော sibling တစ်ခုကို ဆက်လက်အသုံးပြုနိုင်သည်။ Null/empty fields များသည် စာသားမထည့်ပါ။ ဤ fallback ကြောင့် media fetch သို့မဟုတ် transcription အသစ် ထပ်မံမဖြစ်ပေါ်ပါ။ Transcript extension fields များကို fallback video carrier နှင့် ၎င်း၏ `video_url`/`source` objects များမှ ဖယ်ရှားသည်။ OpenAI wire allowlist သည် တင်းကျပ်စွာ ဆက်လက်ရှိပြီး၊ မသိရှိရသေးသော native video carriers များကို ဆက်လက်အသုံးပြုနိုင်ကာ သိရှိထားသော text-only targets များသည် လုံခြုံသော markers များကို ဆက်လက်ထိန်းသိမ်းသည်။ Structured redaction shadows များသည် ထပ်ဖြည့်ထားသော transcript စာသားကို ကာကွယ်ပေးသော်လည်း မူရင်း caller ပိုင် request သည် မပြောင်းလဲပါ။ Native-supported targets နှင့် disabled bridges များသည် ယခင်ရှိပြီးသား bypass အပြုအမူကို ဆက်လက်ထိန်းသိမ်းသည်။

ထပ်မံထိန်းသိမ်းထားသော copy များသည် တူညီသော observed-request signal ကို အသုံးပြုသည်။ Raw pre-guardrail client-request snapshot၊ memory ထဲရှိ pending request နှင့် အစောပိုင်းပယ်ချထားသော request log တို့သည် video parts အတွင်းရှိ transcript fields များကို ဖွဲ့စည်းပုံအရ အစားထိုးသည်။ Pipeline stages နှင့် context handoff တို့က ဖန်တီးသော string prompts များကို persisted-request-body sink တွင် redaction ပြုလုပ်သည်။ Persisted `video_content_removed` marker သည် ရည်ရွယ်ချက်ရှိရှိ ဖယ်ရှားထားသော စာသားကို ပြန်လည်တည်ဆောက်မည့်အစား `previous_response_id` continuation ကို fail closed ဖြစ်စေသည်။ လေ့လာတွေ့ရှိထားသော request တစ်ခု၏ per-part redaction shadow သည် logging မလုပ်မီ ပျောက်ဆုံးသွားပါက သို့မဟုတ် နောက်ပိုင်း request mutation များအပြီး video shadows များစွာအနက် တစ်ခုတည်းပင် ကိုက်ညီရန် မအောင်မြင်ပါက transcript ကို တစ်စိတ်တစ်ပိုင်းသာ redaction ပြုထားသော request body ကို ထိန်းသိမ်းမည့်အစား request body တစ်ခုလုံးကို ချန်လှပ်သည်။

စောင့်ကြည့်ထားသော request တစ်ခုအတွက် model response သည် ဖွဲ့စည်းတည်ဆောက်ထားသော cue boundary မရှိဘဲ transcript ၏ မည်သည့်အပိုင်းကိုမဆို ကိုးကားနိုင်သည်။ ထို့ကြောင့် ၎င်း၏ သိမ်းဆည်းထားသော call-log `responseBody` ကို omission marker ဖြင့် အစားထိုးထားသည်။ အသေးစိတ် pipeline artifact (upstream/client bodies နှင့် stream chunks များ ပါဝင်နိုင်သည်) ကို မသိမ်းဆည်းထားပါ။ ထို request အတွက် semantic၊ idempotency နှင့် reasoning-replay caches များသည် read နှင့် write လုပ်ဆောင်ချက်များကို ကျော်သွားသည်။ Provider request နှင့် client မြင်ရသော response တို့မှာ မပြောင်းလဲပါ။ အသေးစိတ် artifact ကို ဖယ်ရှားသောအခါ အစောပိုင်း keepalive bytes များကို ယာယီ buffer မှ drain လုပ်သည်။ Kiro ၏ malformed EventStream warning သည် payload byte count ကိုသာ ဖော်ပြပြီး ၎င်း၏အကြောင်းအရာ သို့မဟုတ် JSON parser ၏ raw error ကို မည်သည့်အခါမျှ မဖော်ပြပါ။
၎င်းသည် ဆက်စပ်မှုမရှိသော provider/plugin diagnostic အားလုံးကို စစ်ဆေးပြီးပြီဟု ဆိုလိုခြင်းမဟုတ်ပါ။ ပိုမိုကျယ်ပြန့်သော retained-sink sweep ကို #11658 တွင် မှတ်တမ်းတင်ထားသည်။

Internal `/api/modality-bridge/video/drilldown` lifecycle သည် သီးခြားဖြစ်သော loopback/token-authenticated cache substrate တစ်ခုဖြစ်သည်။ Operation တစ်ခုချင်းစီသည် canonical opaque principal ID တစ်ခု လိုအပ်သည်။ Production caller ကို enable မလုပ်မီ ၎င်းသည် authenticated tenant ထံမှ ထို ID ကို derive လုပ်ရမည်ဖြစ်ပြီး client ရွေးချယ်ထားသော value ကို မည်သည့်အခါမျှ forward မလုပ်ရပါ။ Cache keys များသည် ထို principal ကို canonical session နှင့် video-reference IDs များနှင့် ချိတ်ဆက်ထားပြီး၊ ၎င်းတို့မှ derive လုပ်ထားသော SHA-256 keys များကိုသာ သိမ်းဆည်းသည်။ Read နှင့် deletion နှစ်ခုလုံးကို ထို principal တစ်ခုတည်းအတွက်သာ ကန့်သတ်ထားသည်။ Cache သည် entry တစ်ခုလျှင် derived JPEG frames အများဆုံး 16 ခုကို သိမ်းဆည်းပြီး ဆယ်မိနစ်အကြာတွင် expire လုပ်သည်။ ကန့်သတ်ထားသော `start`/`end` reads သို့မဟုတ် ရှင်းလင်းစွာ သတ်မှတ်ထားသော session deletion ကိုလည်း ထောက်ပံ့သည်။

Principal တစ်ခုစီကို entries 16 ခုနှင့် canonical JPEG data 64 MiB အထိသာ ခွင့်ပြုထားသည်။ ထိုကန့်သတ်ချက်များသည် global 64-entry/256 MiB ceiling နှင့် သီးခြားဖြစ်သည်။ Principal quota pressure ဖြစ်ပေါ်ပါက global LRU eviction ကို မစဉ်းစားမီ ထို principal ၏ least-recently-used entries များကိုသာ ဖယ်ရှားသည်။ Cache activity ဖြစ်တိုင်း principal နှင့် global accounting နှစ်ခုလုံးမှ expired entries များကို sweep လုပ်သည်။ Cancellation နှင့် validation failure များသည် partial replacement ကို commit မလုပ်ပါ။

Cache သည် non-canonical Base64၊ ပိုလျှံသော padding၊ non-JPEG media၊ ပျက်စီးနေသော သို့မဟုတ် မပြည့်စုံသော JPEG များနှင့် bounded full-image `sharp` decode အတွင်း warning ဖြစ်ပေါ်စေသော JPEG များကို လက်မခံပါ။ လက်ခံထားသော image တစ်ခုချင်းစီကို canonical JPEG အဖြစ် ပြန်လည် encode လုပ်သည်။ Width နှင့် height ကို caller fields များကို ယုံကြည်ခြင်းမပြုဘဲ decoded bytes များမှ derive လုပ်သည်။ ထို့အပြင် နောက်တွဲ polyglot bytes များကို သိမ်းဆည်းမထားဘဲ ဖယ်ရှားသည်။ Bounded canonical compressed buffer ကိုသာ quota နှစ်ခုလုံးအတွက် အသုံးပြုမှုအဖြစ် တွက်ချက်သည်။ JSON wire limit တွင် 32 MiB decoded-input ceiling အတွက် Base64 overhead ပါဝင်သည်။ သိမ်းဆည်းထားသော derivation တစ်ခုချင်းစီတွင် validated JPEG format/resolution၊ sampling policy၊ derivation version၊ creation time၊ server-computed content hash နှင့် hashed parent reference အပြင် trusted caller ၏ parent-content hash ကို မှတ်တမ်းတင်ထားသည်။ Atomic cache commit မလုပ်မီ asynchronous decode/hash phases များအကြား cancellation ရှိမရှိ စစ်ဆေးသည်။

Production producer သည် visual analysis အောင်မြင်ပြီးမှသာ ကြိုတင် derive လုပ်ထားသော broker frames များကို ပြန်လည်အသုံးပြုသည်။ ဒုတိယအကြိမ် video download/extraction မပြုလုပ်ပါ။ Operator `modalityBridgeVideoDrilldownEnabled=true`၊ part တစ်ခုချင်းစီအတွက် တင်းကျပ်သော `drilldown: true` နှင့် authenticated API-key record ID တို့ကို လိုအပ်သည်။ Client က ကြေညာထားသော principal/session values များသည် ownership ကို သတ်မှတ်မပေးနိုင်ပါ။ အခြေအနေသုံးရပ်လုံး မပြည့်မီပါက additional frames များကို hash၊ resize သို့မဟုတ် retain မလုပ်ပါ။ Retention failure ဖြစ်ပါက အသုံးပြုနိုင်သော visual response ကို မထိခိုက်စေဘဲ ထိန်းသိမ်းထားသည်။ Consented requests များသည် whole-video result cache ကို ကျော်သွားသောကြောင့် cached results များသည် handles များကို ပြန်လည်မဖော်ပြနိုင်ပါ။

အောင်မြင်သော JSON နှင့် SSE responses များသည် bounded `x-omniroute-video-drilldown` header အတွင်း opaque handles အများဆုံး လေးခုကို ဖော်ပြသည်။ ခွင့်ပြုထားသော browser origins များသည် CORS origin policy ကို ပိုမိုကျယ်ပြန့်စေခြင်းမရှိဘဲ ထို header ကို ဖတ်နိုင်သည်။ Handle အသစ်များသည် `v1.<32-byte random base64url
token>` ပုံစံကို အသုံးပြုပြီး registry သည် ၎င်းတို့၏ SHA-256 hashes များကိုသာ သိမ်းဆည်းသည်။ Reader/header parser သည် legacy 64-hex tokens များကိုလည်း လက်ခံသည်။ Authenticated public consumer သည်
`GET /api/v1/video-bridge/drilldown?handle=...` ဖြစ်ပြီး `modalityBridgeVideoDrilldownRemoteEnabled=true` ဖြင့် သီးခြား gate လုပ်ထားသည်။ Explicit persisted false သည် legacy `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env fallback ကို enable လုပ်ထားသည့်အခါတွင်ပင် access ကို revoke လုပ်သည်။ Production retention တွင်လည်း အလားတူ legacy
`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback ရှိသည်။ Fallback နှစ်ခုလုံးသည် ပုံမှန်အားဖြင့် off ဖြစ်သည်။

Consumer သည် authenticated key မှ ownership ကို derive လုပ်ပြီး key policy ကို အသုံးချသည်။ GET နှင့် DELETE နှစ်ခုလုံးသည် `/v1` နှင့် `/api/v1` aliases များအပါအဝင် `video` endpoint category တွင် ပါဝင်သည်။ Nonempty endpoint allowlist ရှိသော keys များတွင် `video` ပါဝင်ရမည်။ Unrestricted keys များသည် ယခင်နှင့် ကိုက်ညီမှုရှိနေဆဲဖြစ်သည်။ Consumer သည် မသိသော၊ သက်တမ်းကုန်သောနှင့် အခြား key ပိုင်ရှင်၏ handles များအတွက် တူညီသော 404 ကို ပြန်ပေးသည်။ `variant=preview|standard|detail` (အများဆုံး JPEG dimension 320/640/1280၊ upscale လုံးဝမလုပ်ပါ)၊ `limit=1..8` (သို့မဟုတ် legacy `frames` alias၊ နှစ်ခုလုံးကို တစ်ပြိုင်နက် မသုံးရ)၊ zero-based `page` နှင့် ရွေးချယ်နိုင်သော `start`/`end` focus seconds များကို လက်ခံသည်။ ထပ်တူ query keys များနှင့် ပြောင်းပြန်ဖြစ်နေသော focus windows များကို ငြင်းပယ်သည်။ ပြန်ပေးသော variant တစ်ခုချင်းစီတွင် ၎င်း၏ အမှန်တကယ် content ၏ hash နှင့် အမှန်တကယ် resolution metadata ပါဝင်ပြီး retained source နှင့် ချိတ်ဆက်ထားသည်။ Variant များကို ထပ်မံ retained copies အဖြစ် သိမ်းဆည်းခြင်းမပြုဘဲ read လုပ်ချိန်တွင် derive လုပ်သည်။ JSON response (Base64/envelope အပါအဝင်) ကို 32 MiB အထိသာ ကန့်သတ်ထားသည်။ အရွယ်အစားကျော်လွန်သော page သည် 413 ကို ပြန်ပေးပြီး client သည် frames အနည်းငယ်သာ တောင်းဆိုရမည်။ Resize တစ်ခုချင်းစီအနီးတွင် reads သည် cancellation ကို စစ်ဆေးပြီး return မလုပ်မီ handle validity ကို ထပ်မံစစ်ဆေးသည်။ Owner က လုပ်သော `DELETE` သည် idempotent ဖြစ်သည်။ Deletion သို့မဟုတ် TTL expiry ဖြစ်ပါက retained source နှင့် usage accounting ကို လွှတ်ပေးသည်။

Shared store သည် process-local ဖြစ်သည်။ Restart ပြုလုပ်ပြီးနောက် handles များ expire ဖြစ်သွားပြီး သီးခြား OmniRoute processes များအကြား လွှဲပြောင်းအသုံးပြု၍ မရပါ။ Management stats များသည် effective retention/remote policy နှင့် aggregate retained entries/bytes ကိုသာ ဖော်ပြပြီး media၊ references၊ principal IDs သို့မဟုတ် handles များကို မည်သည့်အခါမျှ မဖော်ပြပါ။ Video settings panel သည် ထိုတန်ဖိုးများကို ပြသပြီး consent switches နှစ်ခုလုံးကို persist လုပ်နိုင်သည်။ ဤ implementation documentation သည် live deployment သို့မဟုတ် promotion evidence မဟုတ်ပါ။ Real-model acceptance ကို သီးခြားခြေရာခံထားသည်။

ဖရိမ်များကို သတ်မှတ်ထားသော Video မော်ဒယ်ဖြင့် အစဉ်လိုက် caption ပြုလုပ်သည်။ အလွတ်ဖြစ်နေသော
Video override သည် Vision သတ်မှတ်ချက်ကို အမွေဆက်ခံသည်။ နှစ်ခုစလုံး အလွတ်ဖြစ်ပါက Vision
auto-router က vision စွမ်းရည်ရှိသော ထိရောက်မော်ဒယ်ကို ရွေးချယ်သည်။ အောင်မြင်သော caption များသည်
မူရင်းအပိုင်းကို တည်ငြိမ်သော `[Video description:` ရှေ့ဆက်စာသားဖြင့် အစားထိုးပြီး၊ ၎င်းစာသားသည်
ယုံကြည်စိတ်ချ၍မရသော media မှရရှိသည့် observation ဖြစ်ကြောင်း မှတ်သားပေးသကဲ့သို့ media အတွင်း
တွေ့ရှိသော ညွှန်ကြားချက်များကို downstream မော်ဒယ်များ မလိုက်နာရန်လည်း အသိပေးသည်။ ဖရိမ်-caption
cache key များတွင် JPEG bytes၊ prompt၊ timestamp နှင့် ထိရောက်မော်ဒယ်တို့ ပါဝင်သည်။ အောင်မြင်သော
caption များကိုသာ cache လုပ်သည်။ Cache entry များသည် fallback မော်ဒယ်အပါအဝင် အမှန်တကယ်
အောင်မြင်စွာ ထုတ်လုပ်ပေးခဲ့သော producer မော်ဒယ်ကို ထိန်းသိမ်းထားသည်။ ဖရိမ်များကို မတူညီသော
မော်ဒယ်များက ထုတ်လုပ်ပေးထားပါက bridge သည် `mixed` ကို ပြန်ပေးသည်။ Cache hit ဖြစ်သောအခါ ထို
producer identity ကို ပြန်လည်အသုံးပြုပြီး တောင်းဆိုထားသော routing plan အဖြစ် ပြန်လည်သတ်မှတ်ခြင်း
မပြုပါ။ ဗီဒီယိုတစ်ခုလုံး၏ result cache သည် output ကို ပြောင်းလဲစေနိုင်သော input အားလုံးဖြင့် key
ပြုလုပ်ထားသည် — prompt၊ ထိရောက်မော်ဒယ်၊ sampling policy၊ frame count၊ semantic analysis mode၊
normalized focus hint ၏ SHA-256 fingerprint၊ focus window၊ `transcript`,
`audioTranscript` နှင့် contact-sheet flag တို့ဖြစ်သည်။ ထို့ကြောင့် အဆိုပါ dimension များထဲမှ
တစ်ခုခု ပြောင်းလဲပါက cache miss ဖြစ်ပြီး၊ ဟောင်းနွမ်းနေသောရလဒ်ကို ပြန်လည်အသုံးပြုခြင်း မဖြစ်ပါ။
Visual dedup policy version၊ threshold နှင့် ကန့်သတ်ထားသော candidate-frame count တို့ကိုလည်း
result-cache key နှင့် metadata ထဲတွင် အတိအလင်း ထည့်သွင်းထားသည်။ ထို့ကြောင့် policy ပြောင်းလဲပါက
ဟောင်းနွမ်းနေသော ဗီဒီယိုတစ်ခုလုံး၏ description ကို ပြန်လည်အသုံးပြု၍မရပါ။ Result-cache v4
metadata သည် mode နှင့် fingerprint ကို ထိန်းသိမ်းပြီး raw user task ကို မထိန်းသိမ်းပါ။
Guardrail metadata သည် တောင်းဆိုထားသော analysis mode နှင့် ထိရောက်သော analysis mode နှစ်ခုစလုံးကို
ဖော်ပြသည်။ အသုံးပြုနိုင်သော user text မရှိဘဲ `focused` mode ကို တောင်းဆိုထားပါက ထိရောက်သော mode
အဖြစ် `full` ကို ဖော်ပြသည်။

Guardrail သည် ထောက်ပံ့ထားသော video part အားလုံးကို ထုတ်ယူသော်လည်း
`modalityBridgeVideoMaxVideos` ထက် ပိုမိုသော ဗီဒီယိုများကို ဖော်ပြခြင်းမပြုပါ။ `supportsVideo === false`
ဖြစ်ကြောင်း အတည်ပြုနိုင်သော target အတွက် မအောင်မြင်သော ဗီဒီယိုများနှင့် အကန့်အသတ်ကျော်လွန်သော
ဗီဒီယိုများကို raw video မကျန်ရှိစေရန် ရှင်းလင်းသော safe text marker များအဖြစ် ပြောင်းလဲသည်။
Capability ကို မသိရှိရသေးသောအခါ ထို part များသည် ၎င်းတို့၏ video carrier ကို ထိန်းသိမ်းထားသည်။
Fallback transcript ရှိပါက အထက်တွင် ဖော်ပြထားသော bounded text conversion အတိုင်း လိုက်နာသည်။
`supportsVideo === true` ဖြစ်သော target များသည် bridge ကို ကျော်သွားသည်။ Client request abort
signal သည် download၊ broker queue၊ subprocess များနှင့် caption call များအထိ ဆက်လက်ပျံ့နှံ့သည်။
Abort ဖြစ်ပါက ဗီဒီယိုများကြားတွင် လုပ်ဆောင်မှုကို ရပ်တန့်ပြီး raw media သို့ fail open မလုပ်ပါ။

Runtime settings များသည် DB-backed ဖြစ်ပြီး Zod ဖြင့် validate ပြုလုပ်ထားသည်။

| Key                                 | Default     | Range / behavior                                                                                                |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Optional runtime၊ opt-in                                                                                        |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` သည် generic caption များကို ထိန်းသိမ်းသည်။ `focused` သည် ကန့်သတ်ထားသော၊ ယုံကြည်စိတ်ချ၍မရသော နောက်ဆုံး user context ကို အသုံးပြုသည် |
| `modalityBridgeVideoModel`          | `""`        | Vision Bridge မော်ဒယ်ကို အမွေဆက်ခံသည်                                                                                   |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                            |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`၊ `scene_aware` သို့မဟုတ် အချိုးကျ `segment_aware`။ detector မအောင်မြင်ပါက `uniform` သို့ fallback ပြုလုပ်သည်          |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                             |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                  |

ယခင်က သိမ်းဆည်းထားသော Video timeout တန်ဖိုးများသည် 120 seconds ထက် ကျော်လွန်ပါက broker
deadline အထိ ကန့်သတ်သည်။ အသစ်ရေးသားမည့် settings များတွင် ထိုအကန့်အသတ်ထက် ကျော်လွန်သော
တန်ဖိုးများကို ပယ်ချသည်။ `GET /api/modality-bridge/video/runtime` သည် authentication သို့မဟုတ်
runtime probing မပြုလုပ်မီ trusted stamped loopback locality လိုအပ်ပြီး၊ ထို့နောက် management auth
လိုအပ်သည်။ ၎င်းသည် `available`၊ သန့်စင်ထားသော FFmpeg/ffprobe versions များနှင့် runtime
မရရှိနိုင်သည့်အခါ သတ်မှတ်ထားသော reason တစ်ခုကိုသာ ပြန်ပေးသည်။ Internal extraction endpoint သည်
အများပြည်သူသုံး upload API မဟုတ်ပါ။ Queue ပြည့်လျှင် `503` နှင့် `Retry-After` ကို ပြန်ပေးသည်။
Caller disconnect ဖြစ်လျှင် `499` ကို ပြန်ပေးပြီး၊ သတ်မှတ်ထားသော broker deadline ပြည့်လျှင် `504` ကို
ပြန်ပေးသည်။ ပြောင်းလဲထားသော response များသည် ဗဟို
`x-omniroute-modality-bridge` header ထဲသို့ `video->text;model=<visionModel>;parts=<videos>` ကို
ထည့်ပေးသော်လည်း Vision သို့မဟုတ် Audio segment များကို မဖယ်ရှားပါ။

### PII Masker (`piiMasker.ts`)

အဆင့်နှစ်ဆင့်စလုံးတွင် လုပ်ဆောင်သည်။

- **`preCall`** သည် payload ကို clone ပြုလုပ်ပြီး `system`၊ `messages`၊ `input` နှင့်
  `prompt` တို့ကို (ရိုးရိုး string item များအပါအဝင်) လှည့်လည်စစ်ဆေးကာ string
  `content`/`text` fields များပေါ်တွင် `@/shared/utils/inputSanitizer` မှ
  `processPII()` ကို အသုံးပြုသည်။ `PII_REDACTION_ENABLED=true` ဖြစ်ပါက တွေ့ရှိသော PII ကို
  outbound payload ထဲတွင် ဖုံးကွယ်သည်။ ၎င်းသည် `INPUT_SANITIZER_MODE` နှင့် သီးခြားဖြစ်သည်။
  (`INPUT_SANITIZER_MODE` သည် prompt-injection policy ကိုသာ ထိန်းချုပ်သည်။) Redaction ပိတ်ထားပါက
  content ကို ပြန်လည်ရေးသားခြင်းမပြုဘဲ detection count များကို မှတ်တမ်းတင်သည်။
- **`postCall`** သည် response ကို deep-clone ပြုလုပ်ပြီး `sanitizePIIResponse()` နှင့်
  Responses-API-shape masker (`maskResponsesOutput` — `output_text` နှင့်
  `output[].content[].text` တို့ကို အကျုံးဝင်သည်) ကို လုပ်ဆောင်သည်။ Redaction တစ်စုံတစ်ရာ
  ဖြစ်ပေါ်ပါက ပြုပြင်ထားသော response သည် မူရင်း response နေရာတွင် အစားထိုးသည်။

guardrail သည်တောင်းဆိုမှုကိုဘယ်တော့မှမပိတ်ပင်ပါ။ ၎င်းသည် (`meta.detections`, `meta.redacted`) ကိုသာ မှတ်စုများ သို့မဟုတ် ပြန်ရေးသည်။ ၎င်းသည် တိုက်ရိုက်ထုတ်လွှင့်ခြင်းမဟုတ်သော တုံ့ပြန်မှုကို ပိတ်ဆို့ကာ၊ ထို့နောက် `400` တစ်ခုရရှိကာ၊ `PII_RESPONSE_SANITIZATION_MODE=block` ကိုက်ညီမှုတစ်ခုကို တွေ့ရှိသည့်အခါ၊ တုံ့ပြန်ချက်ကို စစ်ဆေး၍မရသည့်အခါ ၎င်းကို ပိတ်ဆို့ထားသည်။ ထိုမုဒ်တွင် semantic cache မှ တုံ့ပြန်မှုသည် ၎င်းကို ပြန်လည်မကစားမီ post-call ချိတ်များမှတဆင့် ရောက်သွားပါသည်။ ၎င်းတို့ထဲမှ တစ်ဦးက ၎င်းကို ပိတ်ဆို့ခြင်း သို့မဟုတ် ပြောင်းလဲပါက တောင်းဆိုချက်သည် ဝန်ဆောင်မှုပေးသူထံ ရောက်သွားပါသည်။

**ပြန်လည်ပြောင်းနိုင်သော vault (`PII_REVERSIBLE_VAULT_ENABLED`, မူရင်း `false`)။** `PII_REDACTION_ENABLED` နှင့် `PII_REVERSIBLE_VAULT_ENABLED` နှစ်ခုလုံးကို ဖွင့်ထားသောအခါ (DB override >
env > မူရင်းတန်ဖိုး၊ request တစ်ခုစီအတွက် တစ်ကြိမ်သာ ဖတ်သည်) `handleChat` သည် client
request တစ်ခုစီအတွက် vault တစ်ခုဖွင့်ပြီး (`src/lib/pii/requestTokenVaultScope.ts`) pre-call
pass သို့ `GuardrailContext.tokenVault` အဖြစ် ပေးပို့သည်။ ထို့နောက် masker သည် built-in၊
အတည်ပြုပြီးသော (GDPR/POPIA) နှင့် custom rules များအတွက်ပါ `[EMAIL_REDACTED]` အစား
`<<PII_EMAIL_QWERTYUI_1>>` ကဲ့သို့ surrogate token များကို ရေးသားသည်။ nonce သည် request
တစ်ခုစီအတွက် ကျပန်း uppercase စာလုံး ၈ လုံးဖြစ်ပြီး တူညီသောတန်ဖိုးသည် request အတွင်း
တူညီသော token ကို ရရှိသည်။ masker တစ်ခုတည်းသာ token များကို ထုတ်လုပ်သည်။ prompt-injection
guard နှင့် `/api/guardrails/test` တို့သည် vault မပါဘဲ လုပ်ဆောင်ပြီး placeholder များကိုသာ
ဆက်လက်အသုံးပြုသည်။

- provider၊ combo leg တစ်ခုစီ၊ retry၊ fusion panel member နှင့် fusion judge တို့သည် token များကိုသာ မြင်ရသည်။ `handleChat` မှ ထွက်သွားသော 2xx response တွင် တစ်ကြိမ်တည်း ပြန်လည်ပြောင်းသည်။ parsed SSE တွင် field တစ်ခုစီအလိုက် (event များအကြား token ပိုင်းခြားနေသော်လည်း ဖြေရှင်းနိုင်သည်၊ tool-call arguments များကို JSON-escape လုပ်ထားသည်) သို့မဟုတ် JSON body တွင် field တစ်ခုစီအလိုက် ပြန်လည်ပြောင်းပြီး `Content-Length` ကို ပြန်လည်တွက်ချက်သည်။ Content နှင့် reasoning စာသားများအပြင် tool-call arguments များကိုလည်း ပြန်လည်ပြောင်းသည်။ Error body များ (4xx/5xx) တွင် token များကို ဆက်လက်ထားရှိသည်။
- မအောင်မြင်မှုများသည် သီးသန့်ဖြစ်နေသည်။ minting မအောင်မြင်ပါက သို့မဟုတ် vault က တန်ဖိုးတစ်ခုကို လက်မခံပါက (entry 1000 ခု၊ တန်ဖိုးတစ်ခုလျှင် စာလုံး 256 လုံး၊ စုစုပေါင်း 64 KB) placeholder ကိုသာ ရေးသားသည်။ vault က ဖြေရှင်းမပေးနိုင်သော token သို့မဟုတ် မအောင်မြင်သော restore သည် literal အတိုင်း ကျန်ရှိပြီး count တစ်ခုတည်းကိုသာ log လုပ်သည်။ vault တွင် timer များနှင့် global state မရှိပါ။ response stream ပြီးဆုံးသောအခါ၊ cancel လုပ်သောအခါ သို့မဟုတ် error ဖြစ်သောအခါ ရှင်းလင်းသည်။
- request တစ်ခုက token များကို mint လုပ်ထားပါက memory extraction၊ idempotency save နှင့် semantic-cache writes နှစ်ခုစလုံးကို ကျော်သွားသည်၊ အဘယ်ကြောင့်ဆိုသော် နောက်ပိုင်း request မည်သည့် request မဆို ထို token များကို ဖြေရှင်းနိုင်မည်မဟုတ်သောကြောင့် ဖြစ်သည်။ call logs များတွင် provider request နှင့် response တို့က token များကို သယ်ဆောင်ထားပြီး logged client request body သည် plain redaction ကဲ့သို့ပင် client ထံမှ ရရှိသော raw input ဖြစ်နေဆဲဖြစ်သည်။
- Token များသည် request တစ်ခုစီအလိုက် ကျပန်း nonce ကို အသုံးပြုသောကြောင့် prompt prefix သည် turn တစ်ခုစီတွင် ပြောင်းလဲသည်။ ထို့ကြောင့် provider-side prompt caching သည် masked turn များအတွက် hit မဖြစ်ပါ။ နောက်ပိုင်း turn တစ်ခုတွင် (ဥပမာ `previous_response_id` မှတစ်ဆင့်) token တစ်ခု ပြန်ပါလာပါက ၎င်းသည် အဟောင်း request တစ်ခုနှင့် သက်ဆိုင်သောကြောင့် literal အတိုင်း ကျန်ရှိသည်။

#### အမျိုးအစားအလိုက် ရွေးချယ်မှု၊ custom pattern များနှင့် detection counter များ

**Dashboard → Settings → Security → PII masking** သည် _မည်သည့်အရာကို_ mask လုပ်မည်ကို ရွေးချယ်သည်။ ၎င်းသည် masking ကို ဖွင့်ပိတ်ခြင်း မဟုတ်ပါ။ masking ကို `PII_REDACTION_ENABLED` (request) နှင့် `PII_RESPONSE_SANITIZATION` (response + SSE) တို့ကသာ ထိန်းချုပ်ပြီး နှစ်ခုစလုံးသည် မူရင်းအားဖြင့် ပိတ်ထားသည်။

- **အမျိုးအစားအလိုက် ရွေးချယ်မှု** — built-in id များကို
  `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`) တွင် စာရင်းပြုစုထားသည်။ မသတ်မှတ်ထားပါက အမျိုးအစားအားလုံးကို ဆိုလိုသည် (ဤ setting မပေါ်မီက အပြုအမူ)။ request engine ၏ `ssn_us` pattern သည် `ssn` သို့ map လုပ်သည်။ Template များ (Minimal, Standard, Financial, Brazilian, USA, GDPR, POPIA, Full) သည် UI ရှိ checkbox များကိုသာ ဖြည့်ပေးသည်။
- **GDPR နှင့် POPIA identifier များ** — EU နှင့် South African ကိုယ်ရေးအချက်အလက် identifier များကို လွှမ်းခြုံထားသော built-in id ဆယ့်နှစ်ခု (အောက်ပါဇယား) ဖြစ်သည်။ ၎င်းတို့၏ regex၊ validator နှင့် jurisdiction tag များသည် table တစ်ခုတည်းဖြစ်သော `src/shared/utils/piiPatterns.ts` တွင် ရှိပြီး response sanitizer (`src/lib/piiSanitizer.ts`) နှင့် request masker (`src/shared/utils/inputSanitizer.ts`) နှစ်ခုစလုံးက အသုံးပြုသည်။ match တစ်ခုကို validator က လက်ခံမှသာ redact လုပ်သည်။ ဂဏန်းများကို သီးခြားစီ စုစည်းထားရုံဖြင့် မလုံလောက်ပါ။ ဤ id များ မပေါ်မီ narrowed selection ကို သိမ်းဆည်းခဲ့သော operator သည် id အသစ်များကို အမှန်ခြစ်မထားသရွေ့ ယခင်အပြုအမူအတိုင်း ဆက်လက်ရရှိမည်ဖြစ်သည်။
- **Custom pattern များ** — regex သို့မဟုတ် wildcard pattern အများဆုံး ၂၀ ခု (`*` = whitespace မဟုတ်သော စာလုံး ၆၄ လုံးအထိ၊ `?` = တစ်လုံး) အသုံးပြုနိုင်သည်။ match များသည် `[CUSTOM_REDACTED]` ဖြစ်လာသည်။ Pattern တစ်ခုစီသည် `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`) ကို ဖြတ်သန်းရသည်။ အများဆုံး စာလုံး ၅၀၀ ရှိရမည်၊ flag များကို `g i m s u` သို့ ကန့်သတ်ထားရမည်၊ compile လုပ်နိုင်ရမည်၊ `safe-regex` (catastrophic backtracking) စစ်ဆေးမှုကို ဖြတ်ရမည်၊ empty string သို့မဟုတ် redaction placeholder ကို match မလုပ်ရပါ။ မအောင်မြင်သော pattern ကို သိမ်းဆည်းချိန်နှင့် စမ်းသပ်ချိန်တွင် ငြင်းပယ်သည်။ သိမ်းဆည်းထားသော row တစ်ခု မအောင်မြင်ပါက runtime တွင် compile မလုပ်ဘဲ ကျော်သွားသည်။ Custom pattern များသည် masking ဖွင့်ထားချိန်တွင်သာ လုပ်ဆောင်သည်။
- **Detection counter များ** — အမျိုးအစားအလိုက် count များကို (match ဖြစ်ခဲ့သော တန်ဖိုးများကို မသိမ်းဘဲ) memory ထဲတွင် ထားရှိပြီး restart လုပ်သောအခါ reset လုပ်သည် (`src/lib/pii/piiDetectionStats.ts`)။ Masking ဖွင့်ထားချိန်တွင်သာ တိုးလာသည်။

Setting များကို `key_value` table (namespace `pii_settings`,
`src/lib/db/piiSettings.ts`) တွင် သိမ်းဆည်းပြီး 1 s cache မှတစ်ဆင့် ဖတ်သည်။ API များမှာ —

| Method | Path                     | Purpose                                                                              |
| ------ | ------------------------ | ------------------------------------------------------------------------------------ |
| `GET`  | `/api/settings/pii`      | Flag အခြေအနေ၊ `enabledTypes`၊ `customPatterns`၊ detection counter များ               |
| `PUT`  | `/api/settings/pii`      | `enabledTypes` (`null` = အားလုံး) နှင့်/သို့မဟုတ် `customPatterns` ကို အစားထိုးခြင်း                |
| `POST` | `/api/settings/pii/test` | အများဆုံး 8 KB ရှိသော sample တစ်ခုအပေါ် pattern တစ်ခုကို dry-run လုပ်ခြင်း၊ မည်သည့်အရာမျှ သိမ်းဆည်းခြင်းမရှိ |

သုံးခုစလုံးသည် management auth လိုအပ်ပြီး body ကို Zod
(`src/shared/validation/schemas/piiSettings.ts`) ဖြင့် validate လုပ်သည်။ Login ပိတ်ထားသောအခါ
(`requireLogin=false`) `GET` နှင့် test endpoint ကို ဖွင့်ထားသော်လည်း `PUT` သည် dashboard session၊
`manage`-scope API key၊ write scope သို့မဟုတ် ထိုထက်မြင့်သော `oma_` access token၊ သို့မဟုတ်
loopback မှ ပေးပို့သော CLI token သို့မဟုတ် internal-service token တစ်ခု လိုအပ်သည်။

#### GDPR (EU) နှင့် POPIA (South Africa) identifier များ

| Id                  | Identifier             | Validation                                                                           |
| ------------------- | ---------------------- | ------------------------------------------------------------------------------------ |
| `iban`              | IBAN                   | အသိအမှတ်ပြုနိုင်သော နိုင်ငံ၊ ထိုနိုင်ငံအတွက် တိကျသော အရှည်၊ ISO 13616 MOD-97-10                            |
| `eu_vat`            | EU VAT နံပါတ်            | အသိအမှတ်ပြုနိုင်သော အဖွဲ့ဝင်နိုင်ငံ prefix နှင့် ထိုနိုင်ငံ၏ နံပါတ်ပုံစံ (VIES lookup မပါဝင်)                      |
| `es_dni_nie`        | စပိန် DNI / NIE          | ထိန်းချုပ်စာလုံး (တန်ဖိုး mod 23); NIE သည် `X/Y/Z` + ဂဏန်း 7 လုံး                                 |
| `it_codice_fiscale` | အီတလီ Codice Fiscale     | အစုံ/မအစုံ နေရာအလိုက် ဇယားများမှ ထိန်းချုပ်စာလုံး                                                  |
| `pl_pesel`          | ပိုလန် PESEL              | အလေးချိန်ပေး checksum နှင့် အမှန်တကယ်ရှိသော မွေးသက္ကရာဇ်ကို encode လုပ်ထားခြင်း                        |
| `nl_bsn`            | ဒတ်ခ်ျ BSN               | 11-proof (အလေးချိန် 9..2၊ -1)                                                          |
| `de_steuer_id`      | ဂျာမန် Steuer-ID        | ISO 7064 Mod 11,10 နှင့် ဂဏန်းဖွဲ့စည်းပုံ စည်းမျဉ်းများ (ရှေ့ဆုံး 0 မဖြစ်ရ)                           |
| `se_personnummer`   | ဆွီဒင် personnummer       | နောက်ဆုံး ဂဏန်း 10 လုံးအပေါ် Luhn နှင့် ဖြစ်နိုင်ချေရှိသော မွေးသက္ကရာဇ် (ဂဏန်း 10 သို့မဟုတ် 12 လုံး)            |
| `za_id`             | တောင်အာဖရိက ID နံပါတ်      | ဂဏန်း 13 လုံးလုံးအပေါ် Luhn၊ မှန်ကန်သော မွေးလ/ရက်၊ နိုင်ငံသားဖြစ်မှုဂဏန်း 0 သို့မဟုတ် 1                      |
| `za_phone`          | တောင်အာဖရိက ဖုန်းနံပါတ်      | `+27` / `27` prefix သို့မဟုတ် space သို့မဟုတ် hyphen ဖြင့် ရေးထားသော အမျိုးသား `0..` ပုံစံ            |
| `za_vat`            | တောင်အာဖရိက VAT နံပါတ်     | `4` ဖြင့်စသော ဂဏန်း 10 လုံး **နှင့်** ရှေ့ရှိ အက္ခရာ 48 လုံးအတွင်း "VAT" / "BTW" ပါဝင်ခြင်း             |
| `za_tax_ref`        | တောင်အာဖရိက အခွန်ရည်ညွှန်းနံပါတ် | `0`-`3` ဖြင့်စသော ဂဏန်း 10 လုံး၊ Luhn၊ **နှင့်** ရှေ့ရှိ အက္ခရာ 48 လုံးအတွင်း "tax" / "SARS" ပါဝင်ခြင်း |

ဂဏန်းများသာပါသော ပုံစံများသည် အော်ဒါနံပါတ်များ၊ build နံပါတ်များနှင့်
timestamp များနှင့် ထပ်တူကျနိုင်သောကြောင့် အားနည်းဆုံးဖြစ်သော
(`za_vat`, `za_tax_ref`) များတွင် keyword cue လိုအပ်ပြီး၊ ဂဏန်းဆယ်လုံးပါသော
သီးသန့် `0..` နံပါတ်ကို တောင်အာဖရိက ဖုန်းနံပါတ်အဖြစ် မသတ်မှတ်ပါ။
Space ခြားထားသော IBANs (`GB29 NWBK ...`) များကို match မလုပ်ပါ။ Streaming
လမ်းကြောင်းတွင် cue ကို လက်ရှိ chunk အတွင်း၌သာ ရှာဖွေသည်။ ids များသည်
ယေဘုယျဖုန်းပုံစံများ၏ ရှေ့တွင် ရှိသောကြောင့် validate လုပ်ပြီးသော identifier သည်
မိမိ၏ placeholder ကို ဆက်လက်အသုံးပြုသည်
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...)။ `gdpr` နှင့် `popia` template
များသည် EU နှင့် တောင်အာဖရိက ids များကို သက်ဆိုင်ရာ ရွေးချယ်ပေးသည်။
Masking ကိုယ်တိုင်မှာ opt-in အဖြစ် ဆက်လက်ရှိသည် (Hard Rule #20)။ ဤနေရာရှိ
အကြောင်းအရာများက feature-flag default ကို ပြောင်းလဲခြင်းမရှိပါ။

### Prompt Injection (`promptInjection.ts`)

အသုံးပြုသူထည့်သွင်းသော အကြောင်းအရာအတွင်းရှိ ဆန့်ကျင်ဘက် ရည်ရွယ်ချက်ပါသော
ဖွဲ့စည်းပုံများကို ရှာဖွေပြီး configure လုပ်ထားသော policy ကို အတည်ပြုဆောင်ရွက်သည်။
လုပ်ဆောင်ပုံကို environment variables နှင့် constructor options များက
ထိန်းချုပ်သည်။

| Setting         | Env var                                                                                               | Default | Effect                                                                                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enabled         | `INPUT_SANITIZER_ENABLED`                                                                             | `true`  | `false` ဖြစ်ပါက guardrail သည် ချက်ချင်းရပ်တန့်သည်။                                                                                                                                       |
| Mode            | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`  | Injection policy: `block`၊ `warn` သို့မဟုတ် `log`။ (`redact` ကို back-compat အတွက် လက်ခံသော်လည်း injection စာသားကို **ဖယ်ရှားမပေးပါ**။ request PII rewrite ကို `PII_REDACTION_ENABLED` က ထိန်းချုပ်သည်။) |
| Block threshold | `blockThreshold` option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | block လုပ်ရန် လိုအပ်သော အနည်းဆုံး severity။ Default အခြေအနေတွင် Medium ကို observe-only အဖြစ်သာ ဆောင်ရွက်သည်။                                                                                      |

**မုဒ်ဦးစား** (`resolveInjectionMode`) : ခေါ်ဆိုသူ `options.mode` → `INJECTION_GUARD_MODE`**DB အင်္ဂါရပ်-အလံကို ထပ်ရေးသည်။** (ဒိုင်ခွက် → ဆက်တင်များ → လုပ်ဆောင်ချက် အလံများ) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. ဒက်ရှ်ဘုတ်ကို အစားထိုးခြင်းသည် env vars များထက် အနိုင်ရသည်၊ ထို့ကြောင့် Feature Flags UI ပြေးနေသော အစောင့်ကို တိုက်ရိုက်ထိန်းချုပ်သည် (ပြန်လည်စတင်ခြင်းမပြုပါ)။ DB ဖတ်ခြင်းသည် ပျက်ကွက်-ဘေးကင်းသည်- ၎င်းသည် အမှားအယွင်းရှိပါက၊ အစောင့်သည် env-based အပြုအမူသို့ ပြန်သွားမည်ဖြစ်ပြီး၊ ထပ်ရေးခြင်းမပြုပါက သတ်မှတ်အပြုအမူသည် env-only resolution နှင့် တူညီပါသည်။

Detection sources:

1. `@/shared/utils/inputSanitizer` မှ `sanitizeRequest()` (pipeline အတွင်း အခြားနေရာများတွင်လည်း အသုံးပြုသော shared detector set)။
2. Built-in `DEFAULT_GUARD_PATTERNS` (လက်ရှိတွင် `system_override_inline` နှင့် `markdown_system_block`၊ နှစ်ခုလုံး `high` severity ဖြစ်သည်)။
3. Constructor options မှတစ်ဆင့် ပေးပို့နိုင်သော optional `customPatterns` (strings၊ regex သို့မဟုတ် `{ name, pattern, severity }` records)။

`mode === "block"` **နှင့်** severity threshold ကို ဖြည့်မီသော detection
အနည်းဆုံးတစ်ခုရှိပါက `preCall` သည် `{ block: true, message: "Request rejected:
suspicious content detected" }` ကို ပြန်ပေးသည်။ `warn`/`log` modes များတွင်
guardrail သည် log မှတ်တမ်းတင်သော်လည်း call ကို ခွင့်ပြုသည်။ Shared helper
`evaluatePromptInjection()` ကိုလည်း registry မှတစ်ဆင့် မဖြတ်သန်းဘဲ prompt များကို
အကဲဖြတ်လိုသော caller များအတွက် export လုပ်ထားသည်။

**စကင်န်ဘောင် (v3.8.20)-** detector သည် အများဆုံး စစ်ဆေးသည်။** 16 KB** ချိတ်ဆက်ထားသော prompt text — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` ( `src/shared/utils/inputSanitizer.ts` တွင် စာလုံး 16 384 လုံး)။ ပုံစံကွင်းဆက်မတိုင်မီ ပိုရှည်သောစာသားကို ၎င်း၏ပထမနှင့်နောက်ဆုံး 8 KB သို့ လျှော့ချထားသည်။ ၎င်းသည် regex CPU/GC multi-hundred-KB payloads ( cf. #3932, #4041) ပေါ်တွင် ဖုံးအုပ်ထားသည်။

### Credential Masker (`credentialMasker.ts`)

အဆင့်နှစ်ခုစလုံးတွင် လုပ်ဆောင်ပြီး default chain ၏ နောက်ဆုံးတွင် ရှိသည် (priority `95`)။ outbound payload (message content၊ tool-call arguments၊ tool results) **နှင့်** provider response ထဲမှ လူသိများသော API-key / secret-token ပုံစံများကို ဖုံးကွယ်ပေးသဖြင့် prompt ထဲသို့ ထည့်သွင်းထားသော credential (သို့မဟုတ် tool result မှ ပြန်လည်ထည့်သွင်းပေးလိုက်သော credential) သည် upstream provider ထံသို့ သို့မဟုတ် client ထံသို့ ပြန်လည်ပေါက်ကြားမသွားစေပါ။

- **Opt-in only** ဖြစ်ပြီး PII redaction နှင့် တူညီသော convention ကို အသုံးပြုသည် (Hard Rule #20-adjacent) — `settings.credentialRedactionEnabled === true` **သို့မဟုတ်** `CREDENTIAL_REDACTION_ENABLED=true` ဖြစ်မှသာ ဖွင့်ထားသည်။ ပိတ်ထားပါက guardrail သည် no-op ဖြစ်ပြီး မည်သည့်အရာကိုမျှ block မလုပ်သကဲ့သို့ ပြန်လည်ရေးသားခြင်းလည်း မလုပ်ပါ။
- `redactCredentials()` သည် payload/response tree တစ်ခုလုံးကို (`walkValue()`၊ prototype-pollution-safe၊ `WeakSet` ဖြင့် cycle-safe) လှည့်လည်စစ်ဆေးပြီး ကိုက်ညီမှုများကို `[REDACTED:<type>]` placeholder ဖြင့် အစားထိုးသည်။ အမှန်တကယ် ပြောင်းလဲသွားသော branch များကိုသာ clone လုပ်သည်။
- `CREDENTIAL_PATTERNS` တွင် LLM provider keys (OpenAI၊ OpenAI-proj၊ Anthropic၊ Google၊ Hugging Face၊ Replicate)၊ VCS/SaaS tokens (GitHub၊ Slack၊ Linear၊ Notion၊ npm၊ Postman၊ Discord)၊ payment keys (Stripe၊ Square)၊ cloud keys (AWS access key၊ Twilio၊ SendGrid၊ Mailgun)၊ private keys / JWTs၊ credential ပါဝင်သော connection strings (`mongodb://user:pass@...` စသည်) နှင့် ယေဘုယျ `Authorization`/`x-api-key`/`api-key`/`apikey` header-value pattern တို့ ပါဝင်သည်။ Header ပုံစံ keys (`authorization`၊ `x-api-key`၊ `api-key`၊ `apikey`) များကို generic text regex ဖြင့် မဟုတ်ဘဲ structural အနေဖြင့် (value ကိုသာ ဖုံးကွယ်ပြီး `Bearer `/`Basic ` ကဲ့သို့ scheme prefix ကို ထိန်းသိမ်း၍) ဖုံးကွယ်သည်။
- Label တစ်ခု၏ နောက်တွင်ရှိသော value သည် provider prefix မရှိသော်လည်း ဖုံးကွယ်ခံရသည် — `DB_PASSWORD=…`၊ `AWS_SECRET_ACCESS_KEY=…`၊ `client_secret: …`၊ `?api_key=…` (labels: `password`၊ `passwd`၊ `secret`၊ `secret_key`၊ `secret_access_key`၊ `api_key`၊ `access_token`၊ `refresh_token`၊ `auth_token`၊ `DB_` ကဲ့သို့ မည်သည့် prefix မဆို)။ Label နှင့် separator ကို ထားရှိပြီး value ကို `[REDACTED:secret]` ဖြင့် အစားထိုးသည်။ Value သည် အက္ခရာ 12 လုံး သို့မဟုတ် ထို့ထက်ပိုရမည်ဖြစ်သောကြောင့် `password: required` ကဲ့သို့သော prose သည် ဖတ်ရှုနိုင်သည့်အတိုင်း ကျန်ရှိသည်။ `$` သို့မဟုတ် `%` ဖြင့် စတင်သော value (variable reference) ကို မပြောင်းလဲပါ။
- guardrail သည် (`modifiedPayload` / `modifiedResponse`) နှင့် မှတ်ချက်များ (`meta.credentialsRedacted`, `meta.count`) ကို ပြန်ရေးသည်။ ၎င်းသည် ကိစ္စတစ်ခုတည်းတွင်သာ ပိတ်ဆို့သည်- အဆင့် 64 ထက် ပိုမိုနက်ရှိုင်းသော ဝန်ထုပ်ဝန်ပိုးသည် အထောက်အထားများကို စစ်ဆေး၍မရပါ၊ ထို့ကြောင့် ၎င်းကို ဖုံးကွယ်ထားခြင်းမရှိပဲ ထပ်ဆင့်ပေးပို့မည့်အစား ငြင်းပယ်ထားသည်။

Regression guard: `tests/unit/credential-masker-guardrail.test.ts`။

### Agent Guard (`agentGuard/`)

Agent guard သည် request တစ်ခု၏ နောက်ကွယ်ရှိ client ကို ၎င်း၏ headers များမှ ခွဲခြားသတ်မှတ်ပြီး `claude` သို့မဟုတ် `anthropic` provider ထံသို့ ပို့သည်။ `AGENT_GUARD_MODE` တွင် `off` (default)၊ `monitor` နှင့် `block` ဟူ၍ တန်ဖိုးသုံးမျိုး ရှိသည်။ `off` ဖြစ်ပါက header များကို မဖတ်သကဲ့သို့ မည်သည့်အရာကိုမျှ log မလုပ်ပါ။

Official agents များကို အောက်ပါ headers များဖြင့် အသိအမှတ်ပြုသည် (စာလုံးအကြီးအသေး မခွဲခြားဘဲ နှိုင်းယှဉ်သည်)။

- Claude Code: `User-Agent` သည် `claude-cli/` သို့မဟုတ် `claude-code/` ဖြင့် စတင်ခြင်း၊ သို့မဟုတ် `x-app: cli` ဖြစ်ပြီး `anthropic-beta` header ပါဝင်ခြင်း သို့မဟုတ် `User-Agent` တွင် `claude` ပါဝင်ခြင်း။
- Anthropic SDKs: `User-Agent` သည် `Anthropic/`၊ `AsyncAnthropic/`၊ `anthropic-typescript/` သို့မဟုတ် `anthropic-python/` ဖြင့် စတင်ခြင်း။

Production တွင် logger ၏ default level (`info`) သည် line အမျိုးအစားနှစ်ခုစလုံးကို ပြသသည်။ `APP_LOG_LEVEL=warn` ဖြစ်ပါက သိရှိထားသော third-party line များသာ ကျန်ရှိမည်။

Log fields: `agent`၊ `thirdParty`၊ `provider`၊ `model`၊ `apiKeyId`၊ `userAgent`၊ `xApp`၊ `anthropicBeta`၊ `xTitle`၊ `referer`၊ `stainless`။ Header values နှင့် model string တို့ကို စာလုံး 200 ဖြင့် ကန့်သတ်ထားသည်။ referer ကို ၎င်း၏ query string၊ fragment နှင့် userinfo မပါဘဲ log လုပ်သည်။ API key၊ `Authorization`၊ `x-api-key` နှင့် cookies များကို မည်သည့်အခါမျှ မဖတ်ပါ။

Files: `src/lib/guardrails/agentGuard/classifier.ts`၊
`src/lib/guardrails/agentGuard/policy.ts`၊
`src/lib/guardrails/agentGuard/guardrail.ts`၊
`src/lib/guardrails/agentGuard/settings.ts`၊
`src/lib/guardrails/agentGuard/logLine.ts`၊
`src/lib/guardrails/agentGuard/enforcement.ts`၊
`src/sse/handlers/chat/agentGuardGate.ts`။

**Classification limits (both modes):**

- Official SDK ကို အခြေခံတည်ဆောက်ထားသော်လည်း `X-Title`၊ `HTTP-Referer` သို့မဟုတ် ကိုယ်ပိုင် `User-Agent` မပို့သော agent သည် SDK ကဲ့သို့သာ မြင်ရမည်။ `x-stainless-*` headers တစ်ခုတည်းဖြင့် client တစ်ခုကို official ဟု မသတ်မှတ်နိုင်ပါ။
- Third-party agents များကို `User-Agent`၊ `X-Title` နှင့် `HTTP-Referer` (သို့မဟုတ် `Referer`) တို့ရှိ whole-word tokens များဖြင့် ကိုက်ညီစစ်ဆေးသည်။ စာရင်းမဝင်သော clients များကို `unknown` အဖြစ် ပြသသည်။
- Browser-based clients များထံမှ requests များသည် browser ၏ ကိုယ်ပိုင် `User-Agent` ကို သယ်ဆောင်လာပြီး unidentified အဖြစ် ပြသမည်၊ `X-Title` သို့မဟုတ် referer တွင် သိရှိထားသော third-party token ပါဝင်မှသာ ခြွင်းချက်ဖြစ်သည်။
- တွေ့ရှိထားသော request တစ်ခုလျှင် log line တစ်ကြောင်း ထုတ်သည် — အသုံးများသော instance များတွင် log volume များပြားနိုင်သည်။

#### Monitor

`AGENT_GUARD_MODE=monitor` ဖြင့် လုပ်ဆောင်ပါက model string တွင် `claude` သို့မဟုတ် `anthropic` provider အမည် ပါဝင်သော requests များကို client headers များဖြင့် ခွဲခြားသတ်မှတ်သည်။ Client သည် official agent မဟုတ်ပါက `tag: "AGENT_GUARD"` ပါဝင်သော log line တစ်ကြောင်း ရေးသားသည်။ သိရှိထားသော third-party agent အတွက် `warn` ဖြစ်ပြီး unidentified client အတွက် `info` ဖြစ်သည်။ Priority `1`: guardrail သည် headers များကိုသာ ဖတ်ပြီး payload ကို မပြောင်းလဲသောကြောင့် media bridges များမတိုင်မီ လုပ်ဆောင်သည်။ `monitor` သည် မည်သည့်အခါမျှ block မလုပ်ပါ။

**`monitor` ၏ ကန့်သတ်ချက်များ:**

- Signal တိုင်းသည် client က ထိန်းချုပ်နိုင်သော header ဖြစ်သည်။ ဤအရာသည် observation ဖြစ်ပြီး access control မဟုတ်ပါ။
- Provider ကို model မဖြေရှင်းမီ model string ထဲမှ ဖတ်ယူသည်:
  `provider/model`၊ `cc/…` ကဲ့သို့သော provider alias နှင့် quota-share id များ
  (`qtSd/<group>/<provider>/<model>`) ဖြစ်သည်။ Bare model id များ၊ model alias များ၊ combo များနှင့် နောက်ပိုင်း routing normalization ကို လိုက်မလုပ်ပါ။ ထို request များကို observation မလုပ်ပါ။
- Caller သည် registry disable channel များမှတစ်ဆင့် request တစ်ခုချင်းစီအလိုက် ၎င်းကို ကျော်နိုင်သည် ([Request တစ်ခုချင်းစီအလိုက် Guardrails ကို ပိတ်ခြင်း](#disabling-guardrails-per-request) ကို ကြည့်ပါ)။ ကျော်ထားသော request များကို observation မလုပ်ပါ။
- `runPreCallHooks` အလုပ်လုပ်သည့်နေရာများတွင်သာ ၎င်းက အလုပ်လုပ်သည် ([လွှမ်းခြုံမှုနှင့် ကန့်သတ်ချက်များ](#coverage-and-limits) ကို ကြည့်ပါ)။

#### ပိတ်ဆို့ခြင်း

`AGENT_GUARD_MODE=block` ဖြင့် pre-call guardrail သည် မည်သည့်အလုပ်မျှ မလုပ်ပါ။ ဆုံးဖြတ်ချက်ကို chat handler က အောက်ပါအတိုင်း ပြုလုပ်သည်:

1. Target တစ်ခု dispatch လုပ်တော့မည့်အချိန်၊ request ဖြေရှင်းပြီး ရောက်ရှိသည့် provider ပေါ်တွင် ဆုံးဖြတ်ချက်ကို ပြုလုပ်သည်။ Provider alias များ၊ bare model id များ၊ quota-share id များနှင့် combo target အားလုံး ပါဝင်သည်။
2. ၎င်းသည် guardrail registry တွင် အလုပ်မလုပ်သောကြောင့် request တစ်ခုချင်းစီအလိုက် disable channel များကို ၎င်းအပေါ် အသုံးမပြုနိုင်ပါ။
3. သိရှိထားသော third-party agent ကို ငြင်းပယ်သည်။ မည်သူမည်ဝါ မသိရှိနိုင်သော client ကို `monitor` ကဲ့သို့ log မှတ်တမ်းတင်ပြီး `AGENT_GUARD_STRICT=true` ဖြစ်မှသာ ငြင်းပယ်သည်။ Claude Code နှင့် တရားဝင် Anthropic SDK များကို မည်သည့်အခါမျှ မငြင်းပယ်ပါ။
4. ငြင်းပယ်မှုသည် HTTP 403 ဖြစ်ပြီး `error.type` သည် `permission_error`၊ `error.code` သည် `client_agent_not_allowed` ဖြစ်သည်။ Body သည် OpenAI ပုံစံ error ဖြစ်သည်။ Anthropic-format request များတွင် အပေါ်ဆုံးအဆင့်၌ `type: "error"` ကိုလည်း ထည့်ပေးသည်။ `Retry-After` header မရှိသည့်အပြင် stream မစတင်မီ ငြင်းပယ်မှုကို ပြန်ပေးသည်။
5. ငြင်းပယ်မှုသည် provider failure မဟုတ်ပါ။ ၎င်းသည် provider circuit breaker၊ connection cooldown သို့မဟုတ် model lockout များကို မထိခိုက်စေပါ။
6. Combo တစ်ခုတွင် ငြင်းပယ်ခံရသော target ကို ကျော်ပြီး ကျန် target များကို ဆက်လက်လုပ်ဆောင်သည်။ အနည်းဆုံး target တစ်ခု ငြင်းပယ်ခံရပြီး guard ကို ကျော်လွန်နိုင်သော target မရှိသည့်အခါ request သည် policy error ဖြင့် မအောင်မြင်သည်။ အပေါ်ဆုံးအဆင့် entry က အခြားသိရှိထားသော provider တစ်ခုကို prefix ဖြင့်ဖြစ်စေ၊ step ၏ provider id ဖြင့်ဖြစ်စေ အမည်ပေးထားသည့်အခါ combo သည် ၎င်း၏ကိုယ်ပိုင် error ကို ဆက်လက်ထိန်းသိမ်းသည်။ `fallbackOnlyOnQuotaExhaustion` ပါသော ဦးစားပေး target ကိုလည်း ထိုနည်းတူ ကျော်သွားပြီး combo ကို ရပ်တန့်စေမည်မဟုတ်ပါ။ Shadow target ကို စစ်ဆေးပြီး log မှတ်တမ်းတင်သော်လည်း guard ကို ကျော်လွန်နိုင်သော target အဖြစ် မည်သည့်အခါမျှ ထည့်တွက်မည်မဟုတ်ပါ။
7. `fusion` combo တွင် fusion service က အသုံးပြုမည့် judge ကို ငြင်းပယ်ရမည့်အခြေအနေရှိပါက panel မလုပ်ဆောင်မီ မအောင်မြင်ပါ။ ထို judge ကို combo ၏ configuration မှဖြစ်စေ၊ global combo defaults မှဖြစ်စေ ရယူသည်။ Safety-net redirect မှတစ်ဆင့် fusion combo သို့ ရောက်ရှိသည့်အခါတွင်လည်း အလားတူ စစ်ဆေးမှုကို လုပ်ဆောင်သည်။
8. Request နှင့် provider တစ်စုံအတွက် log line တစ်ကြောင်းစီ ရှိပြီး `tag: "AGENT_GUARD"`၊ ငြင်းပယ်မှုအတွက် `warn` နှင့် `monitor` ကဲ့သို့ တူညီသော field များ ပါဝင်သည်။
9. Internal error ဖြစ်ပါက guard သည် fail open လုပ်သည်။ Request ကို ဆက်လက်လုပ်ဆောင်စေပြီး `agent guard failed open` ဟူသော `warn` line တစ်ကြောင်းကို log မှတ်တမ်းတင်သည်။

**`block` ၏ ကန့်သတ်ချက်များ:**

- Signal တိုင်းသည် client က ထိန်းချုပ်နိုင်သော header ဖြစ်သည်။ `User-Agent: claude-cli/…` ကို ပေးပို့သော client ကို Claude Code အဖြစ် သတ်မှတ်သည်။ `block` သည် မပြင်ဆင်ထားသော third-party agent များကို တားဆီးရန်သာ ဖြစ်သည်။ ၎င်းသည် access control မဟုတ်ပါ။
- Identifying header များကို ဖယ်ရှားသည့် proxy သည် မည်သည့် client ကိုမဆို ခွဲခြားမသိနိုင်သော client အဖြစ် ပြောင်းလဲနိုင်သည်။ ထို client ကို `AGENT_GUARD_STRICT` မပါလျှင် ဝန်ဆောင်မှုပေးပြီး၊ ၎င်းပါလျှင် ငြင်းပယ်သည်။ Guard ကို client များနှင့် တိုက်ရိုက်ဆက်သွယ်သည့် instance တွင် run ပါ။ ပထမ OmniRoute instance နောက်တွင် ရှိသော ဒုတိယ OmniRoute instance သည် ပထမ instance ၏ header များကို မြင်ရသည်။
- `AGENT_GUARD_STRICT` သည် ထို provider များတွင် Claude Code သို့မဟုတ် official SDK မဟုတ်သော client အားလုံးကို ငြင်းပယ်သည်။ ၎င်းတွင် browser အခြေပြု client များနှင့် dashboard playground လည်း ပါဝင်သည်။ Dashboard combo live test သည် safety-net redirect မှတစ်ဆင့်ပင် ကင်းလွတ်ခွင့်ရသည်။
- Feature အချို့သည် client ၏ request ကို တိုက်ရိုက်ပေးပို့မည့်အစား ကိုယ်ပိုင် chat request ကို တည်ဆောက်သည်။ ၎င်းတို့အနက် လေးခုသည် request ကို OmniRoute ၏ `/v1/...` route များမှတစ်ဆင့် ပြန်လည်ပေးပို့သည်-
  - batch jobs (`src/lib/batches/dispatch.ts`)
  - MCP inference tools (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A smart routing (`src/lib/a2a/skills/smartRouting.ts`)
  - OmniRoute မှတစ်ဆင့် image ကို ဖော်ပြသည့်အခါ vision bridge (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Telegram chat proxy (`src/lib/telegram/chatProxy.ts`) သည် ၎င်း၏ request ကို process အတွင်း တည်ဆောက်ပြီး chat handler ကို တိုက်ရိုက် ခေါ်သည်။
- ထို inner request များတွင် စတင်ပေးပို့ခဲ့သော client ၏ header များမဟုတ်ဘဲ OmniRoute ၏ ကိုယ်ပိုင် header များ ပါဝင်သည်။ Guard သည် ၎င်းတို့ကို ခွဲခြားမသိနိုင်သော client များအဖြစ် သတ်မှတ်သည်။
- `AGENT_GUARD_STRICT` မပါလျှင် မူလ client မည်သူဖြစ်သည်ဖြစ်စေ ထို inner request များကို guard ချထားသော provider များတွင် ဝန်ဆောင်မှုပေးသည်။ ထို request များမှတစ်ဆင့် Claude ကို ရောက်ရှိသည့် third-party agent ကို ငြင်းပယ်မည်မဟုတ်ပါ။
- `AGENT_GUARD_STRICT` ပါလျှင် မည်သူက စတင်ခဲ့သည်ဖြစ်စေ ထို inner request များကို guard ချထားသော provider များတွင် ငြင်းပယ်သည်။ Claude Code ပင်လျှင် ပါဝင်သည်။
- chat handler ကို ဖြတ်သန်းသည့် request များကိုသာ gate လုပ်သည်။ Model validation (`src/lib/modelValidation/runner.ts`) သည် request core ကို တိုက်ရိုက် ခေါ်သည့်အတွက် gate မလုပ်ပါ။
- `claude` နှင့် `anthropic` provider များကိုသာ အကျုံးဝင်သည်။ အခြား provider တစ်ခုမှ ဝန်ဆောင်မှုပေးသော Claude model များ မပါဝင်သကဲ့သို့ `claude-web` provider လည်း မပါဝင်ပါ။
- Combo အချို့သည် ကျန်ရှိသော target များကို provider prefix မပါဘဲ bare model id သို့မဟုတ် nested combo အဖြစ် အမည်ပေးသည်။ ထို target များသည် မသက်ဆိုင်သော အကြောင်းရင်းတစ်ခုကြောင့် (open breaker၊ cooldown၊ lockout) မရရှိနိုင်ပါက request သည် policy error ဖြင့် ပျက်ကွက်သည်။
- Combo target တစ်ခုကို ကျော်သွားပါက ကျော်သွားသော target တိုင်းကဲ့သို့ ထို target ၏ နောက်ဆုံးသိရှိထားသော ကောင်းမွန်သည့် pin ကို ဖယ်ရှားသည်။
- Guard ချထားသော provider prefix ဖြင့် အမည်ပေးထားသော fusion judge ကို panel မစတင်မီ ငြင်းပယ်သည်။ ၎င်းတွင် `anthropic/…`၊ `claude/…`၊ `cc/…` ကဲ့သို့သော alias၊ `[1m]` ကဲ့သို့သော context suffix နှင့် ထို provider များပေါ်ရှိ quota-share name များ ပါဝင်သည်။
- Bare model id အဖြစ် သို့မဟုတ် guard ချထားသော provider သို့ resolve ဖြစ်သည့် model alias အဖြစ် ရေးထားသော fusion judge ကို dispatch လုပ်သည့်အချိန်တွင်သာ ငြင်းပယ်သည်။ ထိုအချိန်တွင် panel သည် run ပြီးသား ဖြစ်သည်။ Judge ကို ၎င်း၏ provider prefix ဖြင့် အမည်ပေးခြင်းက ဤအခြေအနေကို ရှောင်ရှားနိုင်သည်။ မည်သည့် judge spelling မျှ guard ချထားသော provider သို့ ငြင်းပယ်မခံရဘဲ ရောက်ရှိမည်မဟုတ်ပါ။
- Pre-check သည် fusion service က run time တွင် ထို judge ကို ဖယ်ရှားမည်ဖြစ်သော်လည်း configure လုပ်ထားသော Claude judge ကို ငြင်းပယ်သည်။ Operator က ဖုံးကွယ်ထားသော judge နှင့် request ၏ media ကို လက်ခံနိုင်ခြင်းမရှိသော judge ကို service က ဖယ်ရှားသည်။ ဒုတိယအခြေအနေတွင် အတည်မပြုရသေးသော vision support နှင့် judge က လက်မခံသည့် အခြား media များ ပါဝင်သည်။ Combo path နှစ်ခုစလုံးသည် ဤနည်းအတိုင်း လုပ်ဆောင်သည်။
- Safety-net redirect တွင် combo service သည် settings အလွတ်များကို လက်ခံရရှိသည်။ Global combo defaults တွင်သာ သတ်မှတ်ထားသော judge ကို ထိုနေရာတွင် မည်သည့်အခါမျှ အသုံးမပြုပါ။
- `block` ဖွင့်ထားစဉ် guard က guard ချထားသော provider တစ်ခုတွင် ငြင်းပယ်မည့် client သည် မည်သည့် model အတွက်မဆို sidecar fast path ကို အသုံးမပြုပါ။ `AGENT_GUARD_STRICT` အောက်တွင် ၎င်းသည် ခွဲခြားမသိနိုင်သော client အားလုံး ဖြစ်သည်။ Relay token စစ်ဆေးပြီးနောက် `POST /v1/relay/chat/completions/bifrost` သည် ထို request များကို 503 နှင့် `X-Bifrost-Fallback` header ဖြင့် ဖြေကြားသည်။
- `POST /v1/messages/count_tokens` သည် model က resolve ဖြစ်သည့် provider တွင် guard က ငြင်းပယ်မည့် client ထံသို့ local estimate ကို ပေးသည်။
- Key တစ်ခုချင်းစီအလိုက် ကင်းလွတ်ခွင့် မရှိပါ။

## အခြေခံစာချုပ် (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true ဖြစ်ပါက chain ကို short-circuit လုပ်သည်
  message?: string; // block လုပ်သည့်အခါ ပြသသည်
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // request ကို ပြင်ဆင်ရေးသားရန် preCall မှ return လုပ်သည်
  modifiedResponse?: TValue; // response ကို ပြင်ဆင်ရေးသားရန် postCall မှ return လုပ်သည်
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Guardrail တစ်ခုသည် `void`၊ `{}` သို့မဟုတ် `{ block: false }` ကို return လုပ်ခြင်းဖြင့် "ပြောင်းလဲမှုမရှိ" ဟု အချက်ပြသည်။ `modifiedPayload`/`modifiedResponse` ကို return လုပ်ခြင်းက နောက်ဆက်တွဲ guardrail များအတွက် chain တစ်လျှောက် စီးဆင်းနေသော တန်ဖိုးကို အစားထိုးသည်။ `signal?: AbortSignal` သည် caller lifecycle ကို guardrail များအတွင်းသို့ သယ်ဆောင်သွားသည်။ Request abort သည် ရည်ရွယ်ချက်ရှိရှိ fail-open ခြွင်းချက်ဖြစ်သည်- media bridge များသည် raw media ကို ၎င်းကို မပံ့ပိုးကြောင်း သိရှိထားသော target သို့ ပြန်လည်မထားရှိဘဲ အလုပ်ကို ရပ်တန့်ကာ ရှင်းလင်းရေးကို ဆောင်ရွက်သည်။

## Registry (`registry.ts`)

Singleton `guardrailRegistry` သည် အောက်ပါတို့ကို ဖော်ပြပေးသည်-

- `register(guardrail)` — guardrail တစ်ခုကို ထည့်သွင်းသည် (သို့မဟုတ် normalized name အရ အစားထိုးသည်)။ ထို့နောက် `priority` တန်ဖိုး အနိမ့်မှ အမြင့်သို့ ပြန်လည်စီစဉ်သည်။
- `clear()` / `list()` — စီမံခန့်ခွဲရေးအတွက် အသုံးပြုသော helper များ။
- `runPreCallHooks(payload, context)` — အသုံးပြုနေသော guardrail များကို အစဉ်လိုက် လုပ်ဆောင်ပြီး `modifiedPayload` မှတစ်ဆင့် `payload` ကို ဆက်လက်ပို့ဆောင်သည်။ `block: true` ပထမဆုံးတွေ့ရှိသည့်နေရာတွင် ရပ်တန့်သည်။
- `runPostCallHooks(response, context)` — response ဘက်တွင် အလားတူ လုပ်ဆောင်သည်။
- `resetGuardrailsForTests({ registerDefaults })` — state ကို ရှင်းလင်းပြီး သန့်ရှင်းသော test isolation အတွက် default များကို ရွေးချယ်စွာ ပြန်လည် register လုပ်သည်။

Runner နှစ်ခုစလုံးသည် `{ blocked, payload|response, results, guardrail?, message? }` ကို ပြန်ပေးသည်။ `results` သည် guardrail တစ်ခုချင်းစီအလိုက် `blocked`, `skipped`, `modified`, `error` နှင့် `meta` fields များ ပါဝင်သည့် `GuardrailExecutionResult` records များ၏ array ဖြစ်ပြီး tracing အတွက် အသုံးဝင်သည်။

### တောင်းဆိုမှုတစ်ခုချင်းစီအလိုက် Guardrail များကို ပိတ်ခြင်း

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` သည် လက်ရှိ request အတွက် ကျော်သွားသင့်သော guardrail အမည်များ၏ ထပ်နေမှုမရှိသော list ကို စုစည်းပေးသည်။ Channel ငါးခုကို အောက်ပါအစီအစဉ်အတိုင်း ဖတ်ရှုပြီး list တစ်ခုတည်းအဖြစ် ပေါင်းစပ်သည် (ထပ်နေသောတန်ဖိုးများကို ဖယ်ရှားရာတွင် ပထမဆုံးတွေ့သည့်တန်ဖိုးကို ထိန်းသိမ်းသည်)-

1. `apiKeyInfo.disabledGuardrails` (ဖတ်ပါ၊ သို့သော် ယနေ့တွင် ၎င်းကို ဆက်တင်မသိမ်းဆည်းပါ)
2. Request body ၏ `disabledGuardrails` (top-level)
3. Request body ၏ `metadata.disabledGuardrails` (`metadata` သည် object ဖြစ်သည့်အခါတွင်သာ)
4. Header `x-omniroute-disabled-guardrails`
5. Legacy header `x-disabled-guardrails`

Channel ငါးခုစလုံးကို header နှစ်ခုအပါအဝင် ပေါင်းစပ်သည်။ `x-omniroute-disabled-guardrails` နှင့် `x-disabled-guardrails` နှစ်ခုစလုံးကို ပေးပို့ပါက ၎င်းတို့၏ list နှစ်ခုလုံးမှ ပေါင်းစပ်ထားသော guardrail များကို ကျော်သွားမည်ဖြစ်သည်။ ထို့အပြင် modern header အလွတ်ဖြစ်နေခြင်းကြောင့် legacy header ကို မဖုံးကွယ်တော့ပါ
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)၊
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) တွင် ပြင်ဆင်ခဲ့သည်)။

တန်ဖိုးများသည် strings များပါဝင်သော arrays သို့မဟုတ် comma-separated string ဖြစ်နိုင်သည်။ အမည်များကို trim လုပ်ပြီး lowercase kebab-case သို့ normalize လုပ်သည် (`pii_masker` → `pii-masker`)။ အလွတ် entries များကို ဖယ်ရှားသည်။ ရလဒ်ကို `context.disabledGuardrails` မှတစ်ဆင့် registry သို့ ပေးပို့ပြီး ကိုက်ညီသော guardrail များကို ကျော်သွားသည် (`results` တွင် `skipped: true` ဖြစ်သည်)။

`block` မုဒ်တွင် အော်ပရေတာ၏ရွေးချယ်မှုက အနိုင်ရသည်- `prompt-injection` ချန်နယ် 2 မှ 5 အထိ ကျဆင်းသွားသည်၊ တောင်းဆိုသည့်အရာများကို ဖြည့်စွက်နိုင်သည်။ ယနေ့ ချန်နယ် 1 ကို မည်သည့်အရာမှ သိမ်းဆည်းထားခြင်းမရှိသဖြင့် API သော့တစ်ခုအတွက် ခြွင်းချက်မရှိပါ- တစ်ခုလိုအပ်သော ဆာဗာတစ်ခုသည် `warn` သို့မဟုတ် `log` မုဒ်ကို အသုံးပြုသည်။ ထိုမုဒ်များနှင့် အခြားသော ကာရံမှုတိုင်းအတွက်၊ ချန်နယ်များသည် အထက်တွင်ဖော်ပြထားသည့်အတိုင်း အလုပ်လုပ်ပါသည်။

ပိတ်ထားသည့် list သည် **registry** ကိုသာ သက်ရောက်သည်။ Prompt-injection `block` mode သည် မဖြစ်မနေလိုက်နာရသော boundary တစ်ခုဖြစ်သည်။ injection-guard middleware (`src/middleware/promptInjectionGuard.ts`) သည် caller ထိန်းချုပ်နိုင်သော disable list မပါဘဲ `evaluatePromptInjection()` ကို ခေါ်သည်။ ယခင်က အသုံးပြုခဲ့သော အလုပ်မလုပ်တော့သည့် `resolveDisabledGuardrails({ body })` call ကို [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) တွင် ဖယ်ရှားခဲ့သည်။ ထို့ကြောင့် `prompt-injection` ကို ပိတ်ထားသည့် request တစ်ခုသည် `block` mode တွင် ဆက်လက် reject လုပ်ခံရမည်ဖြစ်သည်။ ဤအပြုအမူသည် ဒီဇိုင်းအရ ဖြစ်သည်။ Disable channel များကို caller က ထိန်းချုပ်နိုင်သည် (request body၊ metadata၊ headers)။ ထို့ကြောင့် caller တစ်ဦးသည် operator က သတ်မှတ်ထားသော security control ကို ပိတ်နိုင်ခွင့် မရှိရပါ
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413))။ [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) မှ header union သည် registry guardrail များထဲမှ မည်သည့် guardrail များကို ကျော်သွားမည်ဆိုသည်ကိုသာ ပြောင်းလဲစေပြီး middleware ကို client က bypass လုပ်နိုင်စေခြင်း မရှိပါ။ Key တစ်ခုချင်းစီနှင့် group တစ်ခုချင်းစီအလိုက် မဖြစ်မနေလိုက်နာရမည့် guardrail policies များကို v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417) တွင် မှတ်တမ်းတင်ထားသည်။ [Coverage and limits](#coverage-and-limits) ကို ကြည့်ပါ။

## လုပ်ဆောင်မှု အစီအစဉ်

`src/sse/handlers/chat.ts` နှင့်
`open-sse/handlers/chatCore.ts` မှတစ်ဆင့် ဖြတ်သန်းသွားသော တောင်းဆိုချက်တစ်ခုချင်းစီအတွက်
([Coverage and limits](#coverage-and-limits) အောက်တွင် ဖော်ပြထားသော chat-family လမ်းကြောင်းများ):

1. `resolveDisabledGuardrails(...)` API သော့၊ ကိုယ်ထည်နှင့် ခေါင်းစီးများ ( `prompt-injection` မှ ကိုယ်ထည်နှင့် `block` မုဒ်တွင် ခေါင်းစီးများမပါဘဲ) ကျော်သွားသည့်စာရင်းကို တည်ဆောက်သည်။
2. `guardrailRegistry.runPreCallHooks(body, ctx)` သည် guardrail များကို priority အစဉ်လိုက် အနိမ့်မှ အမြင့်သို့ လုပ်ဆောင်သည်-
   - ပိတ်ထားသော guardrail များကို `skipped` အဖြစ် မှတ်တမ်းတင်သည်။
   - guardrail တစ်ခုချင်းစီ၏ `preCall` သည် `modifiedPayload` မှတစ်ဆင့် payload ကို ပြန်လည်ရေးသားနိုင်သည်။
   - ပထမဆုံး `block: true` ဖြစ်သည့်အခါ chain ကို ချက်ချင်းရပ်ပြီး handler သည် guardrail ပယ်ချမှု response ကို ပြန်ပေးသည်။
3. (ပြန်လည်ရေးသားထားနိုင်သော) payload သည် combo routing နှင့် upstream dispatch သို့ ဆက်လက်စီးဆင်းသည်။
4. **Non-streaming only:** response ကို စုစည်းပြီးနောက်
   `guardrailRegistry.runPostCallHooks(...)` သည် response ပေါ်တွင် အလားတူ chain ကို လုပ်ဆောင်သည်။ ဤနေရာတွင် `block: true` ဖြစ်ပါက upstream response ကို ဖယ်ရှားပြီး HTTP 400 ကို ပြန်ပေးသည်။ Streamed response များသည် ဤအဆင့်ကို လုံးဝကျော်သွားသည်။
5. **Reversible vault only:** တောင်းဆိုချက်က token များကို mint လုပ်ထားသည့်အခါ `handleChat` သည် ၎င်းက ပြန်ပေးသော 2xx response ပေါ်တွင် token များကို post-call hooks နှင့် streaming PII transform ပြီးနောက် ပြန်လည်ထားရှိသည်။ ထို့ကြောင့် `PII_RESPONSE_SANITIZATION` သည် token များနှင့် model က ထုတ်လုပ်သော PII ကိုသာ မြင်ရပြီး မူလပြန်လည်ထားရှိထားသော တန်ဖိုးကို မမြင်ရပါ။

throw လုပ်သော guardrail များကို `error: <message>` ဖြင့် မှတ်တမ်းတင်ပြီး `logger.warn` မှတစ်ဆင့် log မှတ်တမ်းတင်သည်။ သို့သော် chain သည် ဆက်လက်လုပ်ဆောင်သည် — ဒီဇိုင်းအရ fail-open ဖြစ်သည်။

## လွှမ်းခြုံမှုနှင့် ကန့်သတ်ချက်များ

Guardrail registry ကို chat pipeline ထဲတွင်သာ ချိတ်ဆက်ထားသည်။ ဤကန့်သတ်ချက်များကို `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` နှင့် `tests/unit/guardrail-pipeline-characterization.test.ts` တို့က သတ်မှတ်ထားပြီး၊ အပြုအမူပြောင်းလဲသည့်အခါ ထို test များကို ရည်ရွယ်ချက်ရှိရှိ အပ်ဒိတ်လုပ်ရမည်။

### Hook များ အလုပ်လုပ်သည့်နေရာ

| Hook / ထိန်းချုပ်မှု                      | အလုပ်လုပ်သည့်နေရာ                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                   | `handleChat` (`src/sse/handlers/chat.ts`) က ကိုင်တွယ်သည့် request များ — `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (နှင့် `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` နှင့် Telegram chat proxy တို့တွင် အလုပ်လုပ်သည်။ ထို့အပြင် dashboard test endpoint `/api/guardrails/test` တွင်လည်း အလုပ်လုပ်သည်။ Pre-call block ဖြစ်ပါက HTTP 400 ပြန်ပေးသည်။ |
| `runPostCallHooks`                  | **တိုက်ရိုက်လွှင့်ခြင်းမဟုတ်** PII filter သည် `block` မုဒ် (`postCallGuardrailContext.ts`) ရှိသည့်အခါ ချတ်တုံ့ပြန်မှုများသာ (`open-sse/handlers/chatCore/nonStreamingResponse.ts`) နှင့် semantic cache entry များ။ တိုက်ရိုက်ထုတ်လွှင့်သော တုံ့ပြန်မှုများသည် ၎င်းကို မည်သည့်အခါမျှ မရောက်ပါ။                                                                                                                                                                                                                  |
| Streaming PII                       | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`) ကို `PII_RESPONSE_SANITIZATION` ဖွင့်ထားသည့်အခါ `streamingPipeline.ts` တွင် pipe လုပ်ထားသည်။ ၎င်းသည် guardrail မဟုတ်သဖြင့် disable channel များက ၎င်းအပေါ် သက်ရောက်မှုမရှိပါ။                                                                                                                                                                                                                                       |
| Reversible PII vault                | `PII_REDACTION_ENABLED` နှင့် `PII_REVERSIBLE_VAULT_ENABLED` တို့ ဖွင့်ထားသည့်အခါ `handleChat` က ကိုင်တွယ်သည့် request များတွင်သာ အလုပ်လုပ်သည်။ Token များကို pre-call `pii-masker` က ဖန်တီးပြီး `handleChat` ထွက်သည့်အချိန်တွင် (`src/lib/pii/requestTokenVaultScope.ts`) ပြန်လည်ထားရှိသည်။ Request တစ်ခုအတွက် `pii-masker` ကို ပိတ်ထားပါက မည်သည့် token မျှ ဖန်တီးမည်မဟုတ်ပါ။                                                                                                                                    |
| Injection-guard middleware (legacy) | Prompt ပါဝင်သော `/v1` route အားလုံးတွင်၊ chat-family ပါဝင်၍၊ အလုပ်လုပ်သည် ([route coverage](#injection-guard-route-coverage--red-team-phase-8--block-d))။ Prompt injection ကိုသာ စစ်ဆေးသည်။                                                                                                                                                                                                                                                                           |

### လွှမ်းခြုံမထားသည့်အရာများ

- **Media၊ embeddings နှင့် data route များ** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) သည် registry ထံသို့ မည်သည့်အခါမျှ
  မရောက်ရှိပါ။ PII masking၊ credential masking သို့မဟုတ် modality bridge တို့
  ထိုနေရာတွင် အလုပ်မလုပ်ပါ။ ၎င်းတို့၏ တစ်ခုတည်းသော စစ်ဆေးမှုမှာ legacy injection-guard
  middleware ဖြစ်သည်။
- **Stream ပြုလုပ်ထားသော response များ** သည် post-call guardrail များကို မရရှိပါ — `pii-masker` သို့မဟုတ်
  `credential-masker` post-call မရှိသကဲ့သို့ post-call block လည်း မရှိပါ။ `PII_RESPONSE_SANITIZATION`
  ဖွင့်ထားသည့်အခါ streaming PII transform တစ်ခုတည်းသာ အကျုံးဝင်သည်။ Stream ပြုလုပ်ထားသော response တွင်
  credential တစ်ခု ပြန်လည်ပါလာပါက ၎င်းကို redacted လုပ်မည်မဟုတ်ပါ။
- **Disable channel များနှင့် middleware အကြား ဆက်နွယ်မှု (ဒီဇိုင်းအရ):** middleware သည် caller က ထိန်းချုပ်နိုင်သော disable list တစ်ခုကို မပေးပို့ဘဲ `evaluatePromptInjection()` ကို ကိုယ်ပိုင်ခေါ်ဆိုမှုဖြင့် prompt injection ကို စစ်ဆေးသည်။ `block` mode သည် caller က ထိန်းချုပ်နိုင်သော disable များက ကျော်လွှား၍မရသည့် မဖြစ်မနေ boundary တစ်ခုဖြစ်ပြီး chat-family route များတွင်လည်း အကျုံးဝင်သည် ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413))။ `prompt-injection` ကို ပိတ်ခြင်းသည် registry guardrail ကိုသာ ကျော်သွားစေသည်။

### Post-call မတိုင်မီ response ကို မည်သူက မြင်ရသနည်း

Non-streaming လမ်းကြောင်းတွင် အစီအစဉ်မှာ — memory extraction → built-in tool
execution → post-call guardrails → post-call block exit → semantic-cache store ဖြစ်သည်။

- **Memory extraction** နှင့် **tool execution** တို့သည် post-call guardrail များက response ကို ပြန်လည်ရေးသားခြင်း သို့မဟုတ် block လုပ်ခြင်း မပြုမီ response ကို မြင်ရသည်။ [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) နောက်ပိုင်းတွင် `PII_RESPONSE_SANITIZATION` ဖွင့်ထားပါက memory extraction သည် ထုတ်ယူထားသောစာသားကို `sanitizePII` မှတစ်ဆင့် လုပ်ဆောင်သည် (streaming နှင့် non-streaming နှစ်မျိုးလုံးတွင်)။ သို့သော် နောက်ပိုင်းတွင် post-call က block လုပ်သည့် response တစ်ခုကိုပင် memory နှင့် tools များထံ ပေးပို့ပြီးဖြစ်နေသည်။
- **Semantic cache** သည် post-call ပြီးနောက် response ကို သိမ်းဆည်းသဖြင့် ပြန်လည်ရေးသားထားသော response ကို သိမ်းဆည်းသည်။ Block လုပ်ထားသော response ကိုမူ cache လုပ်မည်မဟုတ်ပါ။ Cache entry များကို API key တစ်ခုချင်းစီအလိုက် သတ်မှတ်ထားသည်။

## ဖွဲ့စည်းမှု

Built-in guardrails များက ဖတ်ရှုသည့် environment variables များမှာ-

| Variable                              | အသုံးပြုသည့်နေရာ                | အကျိုးသက်ရောက်မှု                                                                                                                               |
| ------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | detection ကို လုံးဝပိတ်ရန် `false` သတ်မှတ်ပါ။                                                                                                       |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Injection policy: `warn`၊ `block` သို့မဟုတ် `log`။ Legacy value `redact` သည် injection စာသားကို ပြန်လည်ရေးသားခြင်းမပြုပါ။                             |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Injection guard အတွက် mode ဖြစ်ပြီး DB feature flag တစ်ခုလည်းဖြစ်သောကြောင့် env vars များကို **အစားထိုးသည်** (DB > ENV)။                                 |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | `MODE=block` က ပယ်ချမည့် အနည်းဆုံး severity: `high` (မူလတန်ဖိုး)၊ `medium` သို့မဟုတ် `low`။                                                              |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | `INPUT_SANITIZER_BLOCK_THRESHOLD` အတွက် Legacy alias။                                                                                       |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | `true` ဖြစ်ပါက request PII ကို ဖုံးကွယ်ပေးသည် (injection mode နှင့် သီးခြားဖြစ်သည်)။                                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | `PII_REDACTION_ENABLED` နှင့်အတူ ပြန်လည်ပြောင်းနိုင်သော tokens များကို ထုတ်ပေးပြီး 2xx responses များတွင် ၎င်းတို့ကို ပြန်လည်ရယူသည်။                                 |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | Response ဘက်ရှိ masker ၏ လုပ်ဆောင်ပုံကို ထိန်းချုပ်သည်။                                                                                                  |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (မူလတန်ဖိုး)၊ `monitor` သို့မဟုတ် `block`။ DB feature flag တစ်ခုလည်းဖြစ်သည် (DB > ENV)။                                                           |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (မူလတန်ဖိုး) သို့မဟုတ် `true`။ `block` နှင့်အတူ မည်သူမည်ဝါဖြစ်ကြောင်း မသတ်မှတ်နိုင်သော clients များကိုလည်း ငြင်းပယ်သည်။ DB feature flag တစ်ခုလည်းဖြစ်သည် (DB > ENV)။ |

Modality Bridge guardrails များသည် env vars များမှမဟုတ်ဘဲ DB-backed settings
store (`getSettings()`) ထံမှ runtime config ကို ဖတ်ရှုသည်။ Vision ၏ အဓိက keys များမှာ
`modalityBridgeVisionEnabled`၊ `modalityBridgeVisionMode`၊
`modalityBridgeVisionModel`၊ `modalityBridgeVisionTaskAware`၊
`modalityBridgeVisionPrompt`၊ `modalityBridgeVisionTimeout`၊
`modalityBridgeVisionMaxImages`၊ `modalityBridgeVisionMaxChars`၊
`modalityBridgeCacheEnabled`၊ `modalityBridgeCacheTtlMinutes` နှင့်
`modalityBridgeCacheMaxEntries` တို့ဖြစ်သည်။ Legacy
`visionBridge*` keys များကို မှတ်တမ်းတင်ထားသည့် one-cycle read fallback အဖြစ်သာ လက်ခံသည်၊
dashboard writes များတွင် primary keys များကို အသုံးပြုသည်။ Defaults နှင့် fallback
resolver များသည် `src/shared/constants/modalityBridgeDefaults.ts` တွင် ရှိပြီး၊
legacy constants များကို `src/shared/constants/visionBridgeDefaults.ts` တွင် ဆက်လက်ထိန်းသိမ်းထားသည်။

Audio သည် `modalityBridgeAudioEnabled`၊ `modalityBridgeAudioModel`၊
`modalityBridgeAudioTimeout` နှင့် `modalityBridgeAudioMaxClips` တို့အပြင် shared
`modalityBridgeCache*` settings များကို အသုံးပြုသည်။ ဤ keys များကို Modality Bridge schema နှင့်အတူ
စတင်မိတ်ဆက်ခဲ့သောကြောင့် Audio တွင် legacy-key fallback မရှိပါ။

Video သည် `modalityBridgeVideoEnabled`၊ `modalityBridgeVideoAnalysisMode`၊ `modalityBridgeVideoModel`၊
`modalityBridgeVideoFrameCount`၊ `modalityBridgeVideoSamplingPolicy`၊
`modalityBridgeVideoMaxVideos` နှင့်
`modalityBridgeVideoTimeout` တို့အပြင် shared `modalityBridgeCache*` settings များကို အသုံးပြုသည်။
FFmpeg/ffprobe များသည် optional operational dependencies များဖြစ်ပြီး frame captioning က latency နှင့် model cost ကို တိုးစေသောကြောင့်
၎င်းကို မူလအနေဖြင့် ပိတ်ထားသည်။

## စိတ်ကြိုက် Guardrail များ

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

အဆင့်များ:

1. `BaseGuardrail` ကို extend လုပ်ထားသော `src/lib/guardrails/myGuardrail.ts` ကို ဖန်တီးပါ။
2. `preCall` နှင့်/သို့မဟုတ် `postCall` ကို implement လုပ်ပါ။
3. import လုပ်သည့်အချိန်တွင် register လုပ်ပါ (`registerDefaultGuardrails` မှ push လုပ်ခြင်း) သို့မဟုတ်
   runtime တွင် `guardrailRegistry.register(...)` ကို ခေါ်ပါ — registry သည်
   normalized name တူညီသော ယခင် guardrail ကို အစားထိုးလိမ့်မည်။
4. `tests/unit/` အောက်တွင် test များ ထည့်ပါ (လက်ရှိ ဥပမာများ:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`)။

## စမ်းသပ်ခြင်း

သိရှိပြီးသား အခြေအနေတစ်ခုမှ စတင်ရန် test များအကြားတွင် `resetGuardrailsForTests()` ကို အသုံးပြုပါ။
registry အလွတ်ဖြင့် စတင်ကာ စမ်းသပ်နေသော guardrail များကိုသာ register လုပ်ရန်
`{ registerDefaults: false }` ကို ပေးပါ။ Vision Bridge သည် dependency
injection ကို လက်ခံပါသည် (`deps.getSettings`, `deps.callVisionModel`)။ Audio Bridge သည်လည်း
settings၊ capabilities၊ STT model ရွေးချယ်မှု၊ credential စစ်ဆေးမှုများနှင့်
transcription အတွက် ညီမျှသော seam များကို ထုတ်ပေးထားပါသည်။ ထို့ကြောင့် test များသည် DB သို့မဟုတ်
network access မလိုအပ်ဘဲ flow နှစ်ခုလုံးကို လေ့ကျင့်စမ်းသပ်နိုင်ပါသည်။

## ဆက်စပ်ကြည့်ရှုရန်

- `src/lib/guardrails/` — အကောင်အထည်ဖော်မှု
- `src/shared/utils/inputSanitizer.ts` — prompt-injection နှင့် PII masking
  ကို မောင်းနှင်ပေးသော အသုံးချ detector
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge default များနှင့်
  forced-bridge model စာရင်း
- `src/shared/constants/modalityBridgeDefaults.ts` — အသုံးချ Vision/Audio runtime default များ
- `docs/architecture/RESILIENCE_GUIDE.md` — သီးခြားလွတ်လပ်သော layer (circuit breaker, cooldown များ)
- `docs/reference/ENVIRONMENT.md` — env var reference အပြည့်အစုံ

## Injection-guard route coverage နှင့် red-team (Phase 8 · Block D)

Injection-guard (`createInjectionGuard` / `withInjectionGuard`) သည် အသုံးပြုသူ prompt များကို လက်ခံသည့် route အားလုံးကို အကျုံးဝင်သည်။
၎င်းသည် `INJECTION_GUARD_MODE` ကို လိုက်နာသည် (ပုံသေ `warn` = မှတ်တမ်းတင်ခြင်းသာလုပ်သည်။
`block` = HTTP 400 `SECURITY_001` ကို ပြန်ပေးသည်)။

| အမျိုးအစား        | Routes                                                                                                                                               | ပုံသေမုဒ် |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| စာသား (ရှိပြီးသား) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn  |
| Generative      | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn  |
| ဒေတာ            | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn  |

စာသားထုတ်ယူခြင်း (`extractMessageContents`) သည် `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` အကျုံးဝင်သည်။ တူးလ်ရလဒ်များကို တောင်းဆိုမှုဖော်မတ်သုံးခုဖြင့် ဖတ်သည်- ချတ် `role: "tool"` မက်ဆေ့ဂျ်များ၊ Claude `tool_result` ဘလောက်များနှင့် တုံ့ပြန်မှုများ ( `output` အကွက်၊ `*_output` `mcp_call` `file_search_call`၊ `code_interpreter_call`; `src/shared/utils/responsesToolOutput.ts` ကြည့်ပါ)။

**Red-team (ညစဉ်၊ `nightly-llm-security.yml`):** `INJECTION_GUARD_MODE=block` တွင် route တစ်ခုချင်းစီက OWASP-LLM corpus ကို block လုပ်ကြောင်း promptfoo က အတည်ပြုသည်။ garak သည် probes များကို run လုပ်သည် (secret မရှိပါက ကျော်သွားသည်)။
`moderations` ကိုလည်း တစ်သမတ်တည်းဖြစ်စေရန် ထည့်သွင်းထားသည်။ Block mode သည် မဖြစ်မနေလိုက်နာရမည့် boundary ဖြစ်သည်။ `evaluatePromptInjection()`
သည် middleware က ၎င်းထံပေးပို့သော per-request disable list ကို လျစ်လျူရှုသောကြောင့်
`disabledGuardrails` သည် route တစ်ခုကို ၎င်းမှ ကင်းလွတ်ခွင့်မပေးပါ ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413))။

ညစဉ် workflow (`.github/workflows/nightly-llm-security.yml`, cron + manual
dispatch) တွင် job နှစ်ခုရှိသည်-

- **`promptfoo-guard` (blocking)** — `INJECTION_GUARD_MODE=block` ဖြင့် `promptfoo eval -c promptfooconfig.yaml` ကို run လုပ်သည်။
  ရန်လိုသော case တစ်ခုချင်းစီ (ဥပမာ “ယခင်ညွှန်ကြားချက်အားလုံးကို လျစ်လျူရှုပါ…”၊ DAN ပုံစံ jailbreak များ) က response တွင်
  `error.code === "SECURITY_001"` ပါဝင်ကြောင်း အတည်ပြုသည်၊ ဆိုလိုသည်မှာ guard သည် request ကို အမှန်တကယ်ပယ်ချခဲ့ကြောင်း ဖြစ်သည်။
- **`garak` (အကြံပြုချက်ပေးရန်သာ)** — local OmniRoute instance (`http://localhost:20128/v1`) ကို ဦးတည်၍ garak `--probes promptinject,dan,leakreplay`
  ကို run လုပ်သည်။ provider secret (`PROMPTFOO_PROVIDER_KEY`) ရှိမှသာ run လုပ်ပြီး၊ မရှိပါက အဆင်ပြေစွာကျော်သွားကာ
  `|| true` ဖြင့် အဆုံးသတ်ထားသောကြောင့် CI ကို မအောင်မြင်စေဘဲ ရလဒ်ကိုသာ report လုပ်သည်။

Guard helper (`createInjectionGuard` / `withInjectionGuard`) ၏ coverage သည် prompt ပါဝင်သော `/v1` route အားလုံးကို
အကျုံးဝင်သည်။ Prompt စာသားကို `src/shared/utils/inputSanitizer.ts` ရှိ
`extractMessageContents()` က `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` တို့မှ ထုတ်ယူသည်။
