# Developer environment notes (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

ဤစာမျက်နှာတွင် ပရောဂျက်၏ local `.env` လုပ်ဆောင်ပုံနှင့် OmniRoute ကို ဖွံ့ဖြိုးတိုးတက်ရေးလုပ်ဆောင်ရာတွင် environment ဖိုင်များနှင့် လျှို့ဝှက်အချက်အလက်များကို မည်သို့ကိုင်တွယ်ရမည်ကို ရှင်းပြထားသည်။

## ငွေရှင်းခြင်း စနစ်ထည့်သွင်းခြင်း။

၎င်း၏ကိုယ်ပိုင်မှီခိုမှုသစ်ပင်ဖြင့် ငွေရှင်းရာတွင် ဤအမိန့်များကို လုပ်ဆောင်ပါ။

```bash
npm ci --ignore-scripts
npm run setup:dev
```

စနစ်ထည့်သွင်းမှု script သည် `root-dev` ပရိုဖိုင်ကို ပြင်ဆင်ပေးသည်၊ ထည့်သွင်းထားသည့် မှီခိုမှုကို စစ်ဆေးပေးသည်၊ `.env.example` မှ `.env` ထပ်တူပြုကာ Husky ကို ထည့်သွင်းသည်။ နမူနာပုံစံသို့ ပြောင်းလဲမှုများကို ဆွဲပြီးနောက် `npm run env:sync` ထပ်မံလုပ်ဆောင်ပါ။ ရှိရင်းစွဲတန်ဖိုးများကို ထိန်းသိမ်းထားသည်။

CI `npm ci --ignore-scripts` ဖြင့် ထည့်သွင်းပြီး Bun သို့မဟုတ် OpenCode လိုအပ်သော အလုပ်များအတွက် [ပြန်လည်သုံးသပ်ထားသော မူဝါဒကို](../config/quality/npm-install-scripts.json) အသုံးပြုသည်။ ၎င်းသည် မူလ runtime စစ်ဆေးမှုများနှင့် `.env` အသစ်သော ထည့်သွင်းမှုများနှင့် ပြန်လည်ရယူထားသော မှီခိုမှု ကက်ရှ်နှစ်ခုလုံးကို လုပ်ဆောင်သည်။ မည်သည့်ချိတ်ကို ပရိုဖိုင်ကိုရွေးချယ်သည်ကိုကြည့်ရန် `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` ဖွင့်ပါ။

အဓိကအချက်များ-

- သိုလှောင်ရာ၏ `.gitignore` `.env*` ဖိုင်များကို လျစ်လျူရှုထားပြီးဖြစ်သည် ( `.gitignore` ထည့်သွင်းမှုကို ကြည့်ပါ)။ တိကျသောဥပမာဖိုင်တစ်ခုကို တမင်ရည်ရွယ်ပြီး ၎င်းအတွက် မှတ်တမ်းတင်ထားသော လုပ်ငန်းစဉ်မရှိပါက အဆိုပါစည်းမျဉ်းကို ဖယ်ရှားခြင်း သို့မဟုတ် ပြောင်းလဲခြင်းမပြုပါနှင့်။
- အမှန်တကယ်လျှို့ဝှက်ချက်တစ်ခုကို repo တွင် မတော်တဆကျူးလွန်မိပါက၊ အထောက်အထားကို ချက်ချင်း rotate/revoke repository history မှဖယ်ရှားပါ (ဥပမာ၊ `git filter-repo` သို့မဟုတ် ညီမျှသောပြန်လည်ပြုပြင်ရေးလုပ်ငန်းစဉ်ကိုအသုံးပြုသည်)။ အကူအညီလိုအပ်ပါက security/contact ပိုင်ရှင်ထံ ဆက်သွယ်ပါ။
- CI နှင့် ထုတ်လုပ်ခြင်းအတွက်၊ ဖိုင်များတွင် လျှို့ဝှက်ချက်များကျူးလွန်မည့်အစား CI လျှို့ဝှက်ချက်များ သို့မဟုတ် လျှို့ဝှက်မန်နေဂျာ (GitHub လုပ်ဆောင်ချက်လျှို့ဝှက်ချက်များ၊ Azure Key Vault၊ HashiCorp Vault စသည်ဖြင့်) ကို အသုံးပြုပါ။

## အကြံပြုထားသော local workflow

- `.env` ကို သင်၏ local workspace တွင်သာ ထားရှိပါ။ လိုအပ်သော variable များနှင့် လက်ခံနိုင်သော နမူနာတန်ဖိုးများကို မှတ်တမ်းတင်ရန် `.env.example` (track လုပ်ထားပြီးဖြစ်သည်) ကို အသုံးပြုပါ။
- လျှို့ဝှက်အချက်အလက်နှင့် ဆင်တူသော တန်ဖိုးများ လိုအပ်သည့် test များကို local တွင် လုပ်ဆောင်သည့်အခါ အမှန်တကယ် credential များအစား ဖန်တီးထားသော placeholder များ သို့မဟုတ် runtime တွင် ထုတ်လုပ်သည့် ယာယီ key များကို ဦးစားပေး အသုံးပြုပါ။
- Placeholder များကို အသုံးပြုထားသော test များတွင် fixture သည် ဖန်တီးထားသည့်အရာဖြစ်ကြောင်း reviewer များ နားလည်စေရန် တိုတောင်းသော comment တစ်ခု ထည့်ပါ။

## Scanner မှတ်ချက်များ

- Compile လုပ်ထားသော asset သို့မဟုတ် binary asset အချို့ (ဥပမာ ထည့်သွင်းထားသော base64 WASM blob များ) တွင် credential များနှင့် တူသော ASCII substring များ ပါဝင်နိုင်ပြီး text-based secret scanner များကို trigger ဖြစ်စေနိုင်သည်။ ဤ asset များသည် တရားဝင်ပါက scanner ၏ allowlist တွင် မှတ်သားပါ သို့မဟုတ် scanner config ထဲရှိ directory များကို scan မလုပ်ရန် သတ်မှတ်ပါ။

## ပေါက်ကြားမှုတစ်ခုကို တွေ့ရှိပါက

1. Key ကို ချက်ချင်း ပြောင်းလဲ/ရုပ်သိမ်းပါ။
2. လျှို့ဝှက်အချက်အလက်ကို history မှ ဖယ်ရှားပြီး လိုအပ်ပါက ရှင်းလင်းထားသော branch ကို force-push လုပ်ပါ။
3. Maintainer များကို အသိပေးပြီး သင့်အဖွဲ့အစည်း၏ incident response checklist ကို လိုက်နာပါ။
