# RTK Compression (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK compression သည် terminal နှင့် tool output များအတွက် OmniRoute ၏ command-aware compression engine ဖြစ်သည်။ ၎င်းကို context တိုးပွားမှုအများစုသည် test log များ၊ build output၊ package manager ဆိုင်ရာ မလိုအပ်သော output များ၊ shell transcript များ၊ Docker output၊ git output နှင့် stack trace များမှ ဖြစ်ပေါ်လာသည့် coding-agent session များအတွက် ဒီဇိုင်းပြုလုပ်ထားသည်။

RTK ကို `defaultMode: "rtk"` ဖြင့် တိုက်ရိုက်အသုံးပြုနိုင်သကဲ့သို့ stacked pipeline တစ်ခု၏ ပထမအဆင့်အဖြစ်လည်း အသုံးပြုနိုင်ပြီး ပုံမှန်အားဖြင့် အောက်ပါအတိုင်းဖြစ်သည်။

```txt
rtk -> caveman
```

ဤအစီအစဉ်သည် မလိုအပ်သော machine output များကို ဦးစွာချုံ့ပြီးနောက် ကျန်ရှိသော စာသားများကို Caveman က ထပ်မံကျစ်လျစ်စေသည်။

မူရင်း RTK က command-output အတွက် `60-90%` ချွေတာနိုင်ကြောင်း ဖော်ပြထားသည်။ ၎င်း၏ README နမူနာ session တွင် ပုံမှန် token `~118,000` မှ RTK token `~23,900` သို့ လျော့ကျသွားပြီး `79.7%` (`~80%`) ချွေတာနိုင်သည်။ OmniRoute သည် Caveman input compression နှင့် တွဲဖက်ထားသော savings တွက်ချက်မှုအတွက် မူရင်း RTK ၏ ပျမ်းမျှတန်ဖိုးကို အသုံးပြုသည်။

```txt
RTK ပျမ်းမျှ:       80% ချွေတာမှု
Caveman input:     46% ချွေတာမှု
တွဲဖက်အသုံးပြုမှု:  1 - (1 - 0.80) * (1 - 0.46) = 89.2% ချွေတာမှု
အပိုင်းအခြား:       1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## ဘာတွေကို Compress လုပ်သလဲ

Built-in catalog မှာ filter စုစုပေါင်း 56 ခုပါဝင်ပြီး အောက်ပါ category များခွဲထားပါတယ်။

| Category  | ဥပမာများ                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, အထွေထွေ shell log များ                  |
| `docker`  | `docker ps`, Docker log များ                                  |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON output, stack trace များ, အထွေထွေ output fallback        |

`open-sse/services/compression/engines/rtk/commandDetector.ts` ထဲရှိ detector က
filter ရွေးချယ်ခြင်းမပြုမီ output ကို အမျိုးအစားခွဲခြားပေးပါတယ်။ command class တစ်ခုတည်းနဲ့
မလုံလောက်တဲ့အခါ filter များဟာ command pattern (သို့) output regex နဲ့လည်း match လုပ်နိုင်ပါတယ်။

## Filter ရွေးချယ်ဖြေရှင်းပုံ

RTK သည် filter များကို အောက်ပါအစီအစဉ်အတိုင်း load လုပ်သည်။

1. ယုံကြည်ထားသည့်အခါမှသာ `.rtk/filters.toml` နှင့် `.rtk/filters.json` မှ project filter များ။
2. `DATA_DIR/rtk/filters.toml` နှင့် `DATA_DIR/rtk/filters.json` မှ global filter များ။
3. `open-sse/services/compression/engines/rtk/filters/` မှ built-in filter များ။

Scope တစ်ခုတည်းအတွင်း RTK TOML schema v1 filter များသည် OmniRoute JSON filter များထက် ဦးစားပေးခံရသည်။ တင်သွင်းထားသော command-specific filter တစ်ခုက ထို scope ရှိ ပိုမိုကျယ်ပြန့်သော filter ကို override လုပ်နိုင်စေရန် TOML `match_command` expression များကို command-type ကိုက်ညီမှုမတိုင်မီ စစ်ဆေးသည်။ File format မည်သို့ပင်ဖြစ်စေ project scope သည် global scope ထက် ဦးစားပေးခံရဆဲဖြစ်သည်။

Regex filter များသည် tool output ကို agent များထံ ပြသပုံအား ပြောင်းလဲနိုင်သောကြောင့် project filter များကို ရည်ရွယ်ချက်ရှိရှိ trust-gate ဖြင့် ကန့်သတ်ထားသည်။ အောက်ပါအခြေအနေများထဲမှ တစ်ခုမှန်ကန်ပါက project filter file ကို လက်ခံသည်။

- `rtkConfig.trustProjectFilters` သည် `true` ဖြစ်သည်။
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` ကို သတ်မှတ်ထားသည်။
- `.rtk/trust.json` တွင် project filter file နှင့် ကိုက်ညီသော SHA-256 hash ပါဝင်သည်။

Trust file ဥပမာ-

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hash များသည် သီးခြားစီဖြစ်သည်။ `filtersSha256` သည် `.rtk/filters.json` ကို ယုံကြည်မှုပေးပြီး `filtersTomlSha256` သည် `.rtk/filters.toml` ကို ယုံကြည်မှုပေးသည်။ File တစ်ခုခုကို ပြင်ဆင်ပါက ၎င်းနှင့်သက်ဆိုင်သော trust entry တစ်ခုတည်းသာ အကျုံးမဝင်တော့ပါ။ Global file များကို administrator က install လုပ်ထားပြီး လက်ရှိ global-filter trust လုပ်ဆောင်ပုံကို အသုံးပြုသည်။

Custom filter များသည် filter object တစ်ခု သို့မဟုတ် filter object များပါဝင်သော array တစ်ခု ဖြစ်နိုင်သည်။ မမှန်ကန်သော custom filter များကို ကျော်သွားပြီး `/api/context/rtk/filters` diagnostics မှတစ်ဆင့် အစီရင်ခံသည်။ မမှန်ကန်သော built-in filter များသည် ချက်ချင်းရပ်တန့်ကာ error ပြသည်။

## RTK TOML schema v1 နှင့် ကိုက်ညီမှု

OmniRoute သည် RTK TOML schema v1 ကို အသုံးပြုထားသော ကြေညာသတ်မှတ်ပုံစံ filter ဖိုင်များကို parse လုပ်ခြင်း၊ စစ်ဆေးအတည်ပြုခြင်း၊ စမ်းသပ်ခြင်းနှင့် ထည့်သွင်းခြင်းတို့ ပြုလုပ်နိုင်သည်။
ပံ့ပိုးထားသော field များမှာ `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` နှင့် `[[tests.<filter>]]` inline test များ ဖြစ်သည်။
မသိရှိသော field များ၊ မမှန်ကန်သော သို့မဟုတ် ဘေးကင်းမှုမရှိသော regular expression များ၊ strip/keep rule များကို တစ်ပြိုင်နက် အသုံးပြုခြင်း၊
1 MiB ထက်ကြီးသော ဖိုင်များနှင့် မသိရှိသော filter များကို ရည်ညွှန်းခြင်းတို့ကို လက်မခံပါ။ Inline test များ မအောင်မြင်သော ဖိုင်ကို
စစ်ဆေးကြည့်ရှုရန်အတွက် အတည်ပြုနိုင်သော်လည်း ထည့်သွင်းခြင်း သို့မဟုတ် load လုပ်ခြင်း မပြုနိုင်ပါ။ စိတ်ကြိုက်ဖိုင်ကို load လုပ်ရာတွင် မအောင်မြင်ပါက
fail-open အတိုင်း ဆက်လက်လုပ်ဆောင်သည်၊ ဆိုလိုသည်မှာ မမှန်ကန်သောဖိုင်ကို ကျော်သွားပြီး ကျန် filter များ ဆက်လက်အလုပ်လုပ်သည်။

Client က tool output ကို ဖမ်းယူပြီးနောက်မှသာ OmniRoute က လက်ခံရရှိသောကြောင့် `filter_stderr = true` သည်
process capture ကို ပြောင်းလဲနိုင်ခြင်းမရှိပါ။ ဤ field ကို မည်သည့်လုပ်ဆောင်ချက်မျှမရှိသော no-op အဖြစ် လက်ခံပြီး စစ်ဆေးအတည်ပြုမှုက သတိပေးချက်တစ်ခု ပြန်ပေးသည်။
ဤအရာကို RTK executable၊ shell hook များ၊ Rust command အကောင်အထည်ဖော်မှုများ သို့မဟုတ် ၎င်း၏ trust-store ဖွဲ့စည်းပုံတို့နှင့် အပြည့်အဝကိုက်ညီမှုဟု မဆိုဘဲ
ရည်ရွယ်ချက်ရှိရှိ **RTK TOML schema v1 compatibility** ဟု ဖော်ပြထားသည်။

Dashboard ၏ အဆင့်မြင့် RTK view သည် paste လုပ်ထားသော သို့မဟုတ် upload လုပ်ထားသော TOML ကို လက်ခံသည်။ စစ်ဆေးအတည်ပြုခြင်းသည် read-only ဖြစ်သည်။
ထည့်သွင်းခြင်းက `DATA_DIR/rtk/filters.toml` ကို ကန့်သတ်ထားသော permission များဖြင့် atomic ပုံစံ ရေးသားပြီး
restart လုပ်ရန်မလိုဘဲ လက်ရှိ filter catalog ကို ပြန်လည်အသစ်ပြုလုပ်သည်။ ရှိပြီးသားဖိုင်ကို အစားထိုးရန် တိကျရှင်းလင်းသော `overwrite`
အတည်ပြုချက် လိုအပ်ပြီး ဦးစွာ `DATA_DIR/rtk/filters.toml.bak` ကို ဖန်တီးသည်။

## Filter DSL

Filter များသည် [Compression Rules Format](./COMPRESSION_RULES_FORMAT.md) တွင် ဖော်ပြထားသော JSON schema ကို အသုံးပြုသည်။
Runtime သည် အောက်ပါအဆင့်များကို အစဉ်လိုက် အသုံးချသည်-

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

အရေးကြီးသော field များ-

| Field                        | ရည်ရွယ်ချက်                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | ကိုက်ညီမှုစစ်ဆေးခြင်းမပြုမီ terminal အရောင်/control sequence များကို ဖယ်ရှားရန်                             |
| `rules.filterStderr`         | ကိုက်ညီမှုစစ်ဆေးခြင်း/filter လုပ်ခြင်းမပြုမီ အသုံးများသော stderr prefix များကို စံပုံစံဖြစ်အောင် ပြုလုပ်ရန် |
| `rules.replace`              | အစဉ်လိုက် regex အစားထိုးမှုများကို အသုံးချရန်                                                               |
| `rules.matchOutput`          | Output သည် သိရှိထားသော အခြေအနေတစ်ခုနှင့် ကိုက်ညီသည့်အခါ ကျစ်လျစ်သော အနှစ်ချုပ်တစ်ခု ပြန်ပေးရန်              |
| `rules.matchOutput[].unless` | Error/failure pattern တစ်ခု ရှိနေသည့်အခါ ဖြတ်လမ်းလုပ်ဆောင်ချက်ကို ကျော်ရန်                                  |
| `rules.dropPatterns`         | မလိုအပ်ဘဲ ရှုပ်ထွေးစေသော စာကြောင်းများကို ဖယ်ရှားရန်                                                        |
| `rules.includePatterns`      | လက်တွေ့လုပ်ဆောင်နိုင်သော စာကြောင်းများကို ဦးစားပေးရန်                                                       |
| `rules.collapsePatterns`     | ထပ်တလဲလဲ ကိုက်ညီသော စာကြောင်းများကို စုစည်းချုံ့ရန်                                                         |
| `rules.deduplicate`          | Filter တစ်ခုချင်းစီအလိုက် opt-in ပြုလုပ်ခြင်းဖြင့် ဆက်တိုက်ထပ်နေသော စာကြောင်းများကို စုစည်းချုံ့ရန်         |
| `rules.truncateLineAt`       | Unicode ဘေးကင်းသော စာကြောင်းတစ်ကြောင်းချင်း ဖြတ်တောက်မှု                                                    |
| `rules.onEmpty`              | စာကြောင်းအားလုံးကို filter လုပ်ပြီးပါက အသုံးပြုမည့် အရန် message                                            |
| `tests[]`                    | Verify gate က အသုံးပြုသော inline sample များ                                                                |

Built-in filter များတွင် inline `tests[]` sample များ ပါဝင်သင့်သည်။ စိတ်ကြိုက် filter များတွင်လည်း
၎င်းတို့ကို ထည့်သွင်းသင့်ပြီး အထူးသဖြင့် project များစွာအကြား မျှဝေအသုံးပြုသည့်အခါ ထည့်သွင်းသင့်သည်။

## စာကြောင်း ထပ်နေမှု ဖယ်ရှားခြင်း (အလွှာနှစ်ခု)

RTK သည် သီးခြားအလွှာနှစ်ခုတွင် ထပ်နေသောစာကြောင်းများကို ပေါင်းစည်းသည်-

1. **Filter တစ်ခုချင်းအလိုက် `deduplicate` (ရွေးချယ်ဖွင့်နိုင်ပြီး ပုံသေ `false`)။** Filter တစ်ခုသည် ဖြတ်တောက်ခြင်းမပြုမီ _ထို filter နှင့် ကိုက်ညီသော output အတွင်းရှိ_ ဆက်တိုက်ထပ်နေသည့် စာကြောင်းများကို ပေါင်းစည်းရန် `rules.deduplicate: true`
   ဟု သတ်မှတ်နိုင်သည်။
   ၎င်းကို `lineFilter.ts` အတွင်း လုပ်ဆောင်သည်။ အဟောင်းပုံစံ filter များအတွက် filter က
   `collapsePatterns` ကို သတ်မှတ်ထားသည့်အခါ အလိုအလျောက် ဖွင့်ပေးသည်။ Schema- `open-sse/services/compression/engines/rtk/filterSchema.ts` ရှိ
   `deduplicate: z.boolean().default(false)`။
2. **Engine တစ်ခုလုံးအတွက် `deduplicateThreshold` (ပုံသေ `3`)။** Filter အားလုံးကို လုပ်ဆောင်ပြီးနောက် engine သည် ရလဒ်တစ်ခုလုံးရှိ
   တူညီပြီး ဆက်တိုက်ဖြစ်နေသော စာကြောင်းများ၏ အရေအတွက် `>= deduplicateThreshold` ဖြစ်သည့် မည်သည့်အစဉ်ကိုမဆို ပေါင်းစည်းသည်
   (`engines/rtk/index.ts` တွင် အသုံးပြုထားသော `deduplicateRepeatedLines`)။ ပုံမှန်ပြုလုပ်ချိန်တွင် တန်ဖိုးကို 2–100 အတွင်း ကန့်သတ်ထားသည်။

Filter တစ်ခုချင်းအလိုက် လုပ်ဆောင်မှုကို ဦးစွာ (filter အတွင်း၌) လုပ်ဆောင်ပြီး engine တစ်ခုလုံးအတွက် လုပ်ဆောင်မှုကို နောက်ဆုံးတွင် (ပေါင်းစပ်ထားသော
output တစ်ခုလုံးပေါ်တွင်) လုပ်ဆောင်သောကြောင့် ထပ်တလဲလဲ ရေတွက်ခြင်းမရှိဘဲ လုပ်ဆောင်မှုနှစ်ခုကို ပေါင်းစပ်နိုင်သည်။

## စာကြောင်းများ အုပ်စုဖွဲ့ခြင်း (`enableGrouping`)

`rtkConfig.enableGrouping` သည် `true` (ပုံသေ `false`) ဖြစ်သောအခါ RTK သည် ထပ်နေမှုဖယ်ရှားပြီးနောက် ရလာသော ရလဒ်ပေါ်တွင် နောက်ထပ် `groupSimilarLines`
လုပ်ဆောင်မှုကို ပြုလုပ်ပြီး byte အဆင့်တွင် ထပ်တူမဟုတ်သော်လည်း _အလွန်ဆင်တူသော_
ဆက်တိုက်စာကြောင်းများ၏ အစဉ်များကို ပေါင်းစည်းသည်။ `rtkConfig.groupingThreshold` (ပုံသေ `3`) သည်
အုပ်စုဖွဲ့ခြင်းကို စတင်လုပ်ဆောင်စေမည့် အနည်းဆုံး အစဉ်အရှည်ဖြစ်သည်။ ၎င်းသည် `deduplicateThreshold` ၏ ဖွဲ့စည်းပုံဆိုင်ရာ အတွဲဖက်ဖြစ်သည်- dedup သည် အတိအကျ ထပ်နေမှုများကို ကိုင်တွယ်ပြီး
grouping သည် "ပုံသဏ္ဌာန်တူပြီး အနည်းငယ်သာ ကွဲပြားမှုရှိသောအရာများ" ကို ကိုင်တွယ်သည်။ Flag နှစ်ခုစလုံးသည် `key_value` table ထဲတွင် သိမ်းဆည်းထားသော `rtkConfig` JSON
၏ အစိတ်အပိုင်းများဖြစ်သောကြောင့် (အထက်ပါ Configuration ကို ကြည့်ပါ) ပြန်လည်စတင်ပြီးနောက်တွင်လည်း ဆက်တင်ကို ထိန်းသိမ်းထားသည်။

## ဖွဲ့စည်းပုံ သရုပ်ဖော်သူများ (ရွေးချယ်မှု)

စစ်ထုတ်မှုများဖြတ်တောက်မည့်အစား တူးလ်ရလဒ်ကို ၎င်း၏ဖော်မတ်ဖြင့် အကျဉ်းချုံးနိုင်သည်။ ၎င်းကို ပုံသေအားဖြင့် ပိတ်ထားပြီး အင်္ဂါရပ်အလံ `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` ( [အင်္ဂါရပ်အလံများကို](../reference/FEATURE_FLAGS.md) ကြည့်ပါ)၊ `rtkConfig.enableRenderers: true`၊ `rtkConfig.applyToToolResults: true` နှင့် ဖိသိပ်မှုမူဝါဒ RTK ခွင့်ပြုသည့် တောင်းဆိုချက် ( `safe` တောင်းဆိုချက်သည် RTK ဘယ်သောအခါမှ မလည်ပတ်ပါ၊ ထို့ကြောင့် ၎င်းသည် ဤလမ်းကြောင်းသို့ ဘယ်သောအခါမှ မရောက်ပါ )။ ၎င်းတို့ထဲမှ တစ်ခုခုကို ပိတ်ထားခြင်းဖြင့်၊ အထွက်သည် အမွေအနှစ်ပိုက်လိုင်းနှင့် ဘိုက်တူပါသည်။ တောင်းဆိုချက်တစ်ခုလျှင် အလံအား ဖိသိပ်မှုဝင်သည့်နေရာ၌ တစ်ကြိမ်ဖတ်ပြီး အလွတ်ကျက်မှတ်သော့နှင့် ဖိသိပ်ခြင်းလုပ်သားထံ တောင်းဆိုချက်နှင့်အတူ ခရီးလှည့်လည်သည်။ `stepConfig` ကနေ သတ်မှတ်လို့ မရပါဘူး။

ပထမဖော်မတ်သည် ပေါင်းစည်းထားသော `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`) ဖြစ်သည်။ ၎င်းသည် ဖိုင်ခေါင်းစီးတိုင်း၊ သိသာထင်ရှားသော မက်တာဒေတာ (ဖန်တီး၊ ဖျက်လိုက်၊ အမည်ပြောင်း၊ ကူးယူထားသော မုဒ်ပြောင်းထားသောဖိုင်များ)၊ hunk header တစ်ခုစီတိုင်းနှင့် ပြောင်းလဲထားသော စာကြောင်းတိုင်းကို သိမ်းဆည်းထားပြီး input တစ်ခုလုံးမှ တွက်ချက်ထားသော ဖိုင်တစ်ခုလျှင် `# +N -M` အရေအတွက်ကို ပေါင်းထည့်ကာ blob ids နှင့် မပြောင်းလဲသော အကြောင်းအရာများကို ချပေးသည်။ Dispatch သည် `engines/rtk/renderers/structural.ts` တွင်နေထိုင်သည်

- ၎င်းသည် စစ်ထုတ်ခြင်း၊ ဖျက်ခြင်း သို့မဟုတ် ဖြတ်တောက်ခြင်းမပြုမီ၊ မူရင်းအထွက်တွင် အလုပ်လုပ်သည်။ လက်ခံထားသော အနှစ်ချုပ်သည် တိုကင်စာရင်းအင်းနှင့် ကုန်ကြမ်း-ထွက်အား ထိန်းသိမ်းခြင်းဆီသို့ တိုက်ရိုက်သွားပါသည်။
- ဖော်မတ်သည် တစ်ခုရှိသောအခါ ဆက်စပ် shell command (`git diff` / `git show`) မှ ဆင်းသက်လာသည်၊ သို့မဟုတ်ပါက ပထမစာကြောင်းရှိ မတူကွဲပြားသော လက်မှတ်မှ ထွက်ပေါ်လာသည်။ အခွံမဟုတ်သော ကိရိယာများ၊ လက်ထောက်စာသားနှင့် ကုဒ်တုံးများကို ခြွင်းချက်တစ်ခုတည်းဖြင့် ဤနေရာတွင် မည်သည့်အခါမျှ လမ်းကြောင်းလွဲမည်မဟုတ်ပါ- မူရင်း `Grep` တူးလ် (အောက်ပါ "Search matches" ကိုကြည့်ပါ)၊ တူးလ်အမည်ဖြင့် ရွေးချယ်ထားသော၊ တုံ့ပြန်မှုကိုယ်ထည်တွင် အရည်အချင်းပြည့်မီသော `local_shell_call_output` တစ်ခုသာဖြစ်သည်။ Anthropic `tool_result` တုံးများသည် `is_error: true` သို့မဟုတ် `cache_control` သယ်ဆောင်လာသော တုံးများကို ယခင်ကကဲ့သို့ မထိမခိုက်ဘဲ ပြန်ပေးသည်။
- သစ္စာရှိရှိ အကျဉ်းချုံး၍မရသော အသိအမှတ်ပြုထားသော ကွာခြားချက်ကို ပြန်ပေးသည်။** မပြောင်းလဲ** : ပေါင်းစပ် (ပေါင်းစည်းခြင်း) ကွဲပြားမှုများ၊ ပဋိပက္ခအမှတ်အသားများ၊ ဒွိအပိုင်းများ (`Binary files … differ`၊ `GIT binary patch`)၊ ကြေငြာထားသောစာကြောင်းရေတွက်ခြင်းမတူညီသော hunks၊ စကားလုံးကွဲပြားမှုအထွက် (`--word-diff`၊ `--color-words`၊ သို့မဟုတ် ပြောင်းလဲခြင်းမရှိသောမျဉ်းများ) ၊ ဖြတ်တောက်ထားသောအပိုင်းများ သို့မဟုတ် စာသားနောက်လိုက်များ။ အနှစ်ချုပ်သည် `maxLinesPerResult` / `maxCharsPerResult` ( `effectiveMaxLines`၏ ပြင်းထန်မှုအတိုင်းအတာကို ချဲ့ထွင်ပြီးနောက်၊ တစ်ကြောင်းတည်းအောက်သို့ မရောက်ဘဲ၊ ထို့ကြောင့် `0` ၏ `maxLinesPerResult` သည် အမွေအနှစ်လမ်းကြောင်းပေါ်ရှိ အတိအကျ ဤနေရာတွင် တစ်လိုင်းဘတ်ဂျက်ဖြစ်သည်) သို့မဟုတ် တိုကင်များတွင် မသေးငယ်သည့်အခါတွင်လည်း အလားတူပင်ဖြစ်သည်။
- ခွဲခြမ်းစိတ်ဖြာခြင်း မျက်နှာကျက်- လိုင်းတစ်ခုပေါ်ရှိ 512 KiB၊ 8,192 လိုင်း သို့မဟုတ် 16 KiB (UTF-8 bytes) သည် parser ကို ကျော်သွားကာ အမွေအနှစ် RTK အသုံးပြုပါသည်။ `rtk:structural:over-budget` စည်းမျဉ်းကို မှတ်တမ်းတင်ထားသောကြောင့် ဖြစ်ပွားမှုကို တိုင်းတာနိုင်သည်။
- ညွှန်ကြားချက်နှင့် ကိုက်ညီသော ပရောဂျက် သို့မဟုတ် ကမ္ဘာလုံးဆိုင်ရာ စစ်ထုတ်မှုတစ်ခု၊ ပြတ်သားစွာ ဖွင့်ထားသည့် စစ်ထုတ်မှု သို့မဟုတ် လိုက်ဖက်သော စစ်ထုတ်မှုကို ပြတ်သားစွာ ပိတ်ထားခြင်းသည် အမွေအနှစ်လမ်းကြောင်းကို သိမ်းထားသည်။ `rtkConfig.renderers` ခွင့်ပြုစာရင်းသည် ဖော်မတ်အမည် (`git-diff`၊ `shell-grep`၊ `git-status`၊ `docker-logs`၊ `json-output`၊ `aws`၊ စမ်းသပ်ထွက်ရှိမှုအတွက် အပြေးအမည် နှင့် အောက်ပါစာရင်းဖော်မတ်များ) နှင့် ကိုက်ညီပါသည်။

### ဖိုင်စာရင်းများ

`engines/rtk/renderers/fileListing.ts` လမ်းညွှန်နှင့် ဖိုင်စာရင်းများကို အကျဉ်းချုပ်ပေးသည်။ နာမည်နှင့် လမ်းတိုင်းကို သိမ်းဆည်းထားသည်။ လမ်းကြောင်းအချက်အလက်မရှိသော ကော်လံများသာ ပြုတ်ကျပါသည်။ ကွင်းအတွင်းရှိ ခွင့်ပြုစာရင်းအမည်များ။

| အရင်းအမြစ် (`rtkConfig.renderers` အမည်)                    | အသိအမှတ်ပြုသည်။                                                                                                                                                             | အနှစ်ချုပ်                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                       | `l` ပါရှိသော short option cluster နှင့် ဆက်စပ်နေသော command                                                                                                                 | `total` လိုင်း၊ ထို့နောက် ဝင်ရောက်မှုတစ်ခုလျှင် `mode size name` (symlinks များသည် `name -> target` ထားရှိသည်)။ လင့်ခ်အရေအတွက်နှင့် ရက်စွဲများ ကျဆင်းသွားသည်; မျဉ်းတိုင်းရှိ တူညီသော owner/group တစ်ခုသည် `owner:group` လိုင်းတစ်ခုဖြစ်လာသည်၊ သို့မဟုတ်ပါက ၎င်းသည် ဝင်ရောက်မှုတစ်ခုတွင် ရှိနေမည်ဖြစ်သည်။                            |
| `find` (`shell-find`)                                      | ဆက်စပ်အမိန့်                                                                                                                                                                | ပထမပုံပန်းသဏ္ဍာန်အစီအစဥ်အလို့ငှာ `dir/ (N)` နှင့် N မှစသောအမည်များအဖြစ် လမ်းညွှန်ဖြင့်အုပ်စုဖွဲ့ထားသောလမ်းကြောင်းများ။ ထည့်သွင်းမှု 3 ခုထက်နည်းသော လမ်းညွှန်တစ်ခုသည် ၎င်း၏လမ်းကြောင်းများကို အပြည့်အစုံ သိမ်းဆည်းထားသည်။                                                                                                            |
| `tree` (`shell-tree`)                                      | ဆက်စပ်သော ကွန်မန်း သို့မဟုတ် (အမိန့်မရှိပါ) အမြစ်လိုင်း၊ လိုင်း 2 ပေါ်ရှိ ချိတ်ဆက်ကိရိယာ နှင့် အရေအတွက်များ တူညီသည့် အောက်ခြေမှတ်                                           | စာလုံးများဆွဲမည့်အစား အဆင့်တစ်ခုလျှင် နေရာနှစ်ခု (Unicode၊ ASCII နှင့် non-breaking-space layouts)၊ ကလေးများပါရှိသော လမ်းညွှန်တစ်ခုပြီးနောက် `/` ၊ အောက်ခြေတွင် စကားအသုံးအနှုန်းကို သိမ်းဆည်းထားသည်။                                                                                                                                |
| မူရင်း `Glob` နှင့် လမ်းညွှန်စာရင်းများ (`native-listing`) | တူးလ်အမည် `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` သို့မဟုတ် `dir` (မည်သည့်ကိစ္စမဆို) | မျဉ်းတစ်ကြောင်းလျှင် လမ်းကြောင်းတစ်ခု၊ အရေအတွက် တူညီရမည့် `Found N files` ခေါင်းစီးနောက်တွင် ရွေးချယ်နိုင်သည်။ `find` အဖြစ် အုပ်စုဖွဲ့ထားသည်၊ သို့သော် Glob ရလဒ်၏ အစီအစဥ်သည် အဓိပ္ပာယ်ရှိသောကြောင့် လမ်းညွှန်ပြောင်းလဲသောအခါတွင် လမ်းကြောင်းများ လည်ပတ်မှု အဆုံးသတ်သွားသည်။ `tool_result` /tool မက်ဆေ့ချ်စာအိတ်ကို ဘယ်တော့မှ မထိပါ။ |

A listing is returned **unchanged** when any line is not classified: a diagnostic (`find: …: Permission denied`, `ls: cannot open …`), a truncation note, search matches (`path:12:text`), a wrong `Found N` or tree footer count, mixed CRLF/LF endings (a lone CR may be part of a name), or an option that changes the layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF listings are read and summarised with LF. `ls` without `-l`, a pipe into anything but `head`/`tail`/`sort`/`uniq`/`cat` and a `find` or `ls` result with no correlated command stay on the legacy path. Without a saving in tokens, or above the RTK line and character limits, the original is kept as well.

### ကိုက်ညီမှုများကို ရှာဖွေပါ (`rg`၊ `grep`၊ `ag`၊ မူရင်း `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`၊ ဖော်မတ် `shell-grep`) သည် စာကြောင်းတိုင်းသည် `path:line:text` (`rg -n`, `grep -rn`) ဟူသော အကြောင်းအရာ-မုဒ် ရှာဖွေမှုရလဒ်ကို အကျဉ်းချုံ့သည်။ ဖိုင်တစ်ခုလျှင် ပထမဆုံးမြင်ရသည့် အစီအစဉ်အတိုင်း၊ ၎င်းသည် လမ်းကြောင်း၊ စုစုပေါင်း ကိုက်ညီမှု အရေအတွက်၊ ပထမငါးခုသည် စကားအပြောအဆို ကိုက်ညီမှု (လိုင်းနံပါတ် ပါ၀င်သည်) နှင့် `(+N omitted)` အရေအတွက်တို့ကို သိမ်းဆည်းထားသည်။ မျဉ်းတစ်ကြောင်း `N matches in M files` ခေါင်းစီးသည် အကျဉ်းချုပ်ကို ဖွင့်သည်။ ကွန်မန်းကို ဆက်စပ် shell ခေါ်ဆိုမှု (`rg`, `grep`, `ag`) မှ အသိအမှတ်ပြုထားပြီး output သည် match listing ကဲ့သို့ ဖွင့်ရမည်၊ သို့မဟုတ်ပါက legacy path သည် run မည်ဖြစ်သည်။ `rg` နှင့် `grep` အတွက် command သည် လိုင်းနံပါတ်များ (`-n`, `--line-number`, `--vimgrep`; `-n` / `-N` / `--no-line-number` ၏ နောက်ဆုံးသည် အနိုင်ရသည်) ) ၎င်းတို့မပါဘဲ ဂဏန်းရှေ့ဆက်သည် ဖိုင်အကြောင်းအရာ၊ တည်နေရာမဟုတ်ဘဲ၊ ထို့ကြောင့် output သည် မပြောင်းလဲပါ။

မူရင်း `Grep` တူးလ်အား `structural.ts` တွင် `NATIVE_TOOL_ROUTES` မှတဆင့် ၎င်း၏တူးလ်အမည် (အသေးစိတ်-အာရုံမခံသော) ဖြင့် လမ်းကြောင်းပြောင်းထားသည်၊ အကြောင်းမှာ RTK shell မဟုတ်သောကိရိယာများတွင် shell filter များကိုဘယ်သောအခါမှမလုပ်ဆောင်နိုင်ပါ။ Content-mode output ကို အလားတူနည်းဖြင့် အကျဉ်းချုံးပါသည်။ ရွေးချယ်နိုင်သော `Found N matches` ခေါင်းစီးနှင့် `[Showing results with pagination = …]` အောက်ခြေမှတ်စုကို စကားအသုံးအနှုန်းဖြင့် သိမ်းဆည်းထားသောကြောင့် စာအိတ်သည် ရှင်သန်နေပါသည်။ `files_with_matches`၊ count နှင့် "no matches" outputs များသည် match listing ကဲ့သို့ မဖွင့်ဘဲ အမွေအနှစ်လမ်းကြောင်းပေါ်တွင် ရှိနေပါသည်။

တင်ဆက်သူသည် စာရင်းတစ်ခုလုံးကို သက်သေပြပြီး ကိုက်ညီမှုမရှိသော ပထမစာကြောင်းတွင် ငြင်းဆိုသည်- ဆက်စပ်လိုင်း (`path-12-text`) သို့မဟုတ် `--` ခြားနားချက်၊ `Binary file … matches` သတိပေးချက်၊ I/O အမှားဖြစ်သည့် `rg: … No such file or directory`၊ မျဉ်းအလွတ်၊ ဂဏန်းမဟုတ်သောလိုင်းအကွက် သို့မဟုတ် မရှင်းလင်းသော ကော်လံ ( Windows drive လမ်းကြောင်း) ရှိသည်။ တရားဝင်စတင်ပြီး အမည်မသိစာကြောင်းတစ်ခုဖြင့် အဆုံးသတ်သောစာရင်းကို တစ်စိတ်တစ်ပိုင်းရေတွက်ခြင်းဖြင့် ဘယ်သောအခါမှ အပြည့်အစုံပြန်မပေးပါ။

### Git အခြေအနေ (`git status --porcelain`၊ `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`၊ ဖော်မတ် `git-status`) သည် စာသား v1 ပုံသဏ္ဍာန်ကိုသာ လက်ခံသည်- ရွေးချယ်နိုင်သော `## branch` လိုင်းတစ်ခု၊ ထို့နောက် `XY path` ထည့်သွင်းမှုများ။ ၎င်းသည် အကိုင်းအခက်မျဉ်းကို စကားအသုံးအနှုန်းကို ထိန်းသိမ်းထားပြီး ထည့်သွင်းမှုများကို `staged`၊ `unstaged`၊ `unmerged`၊ `untracked` နှင့် `ignored`၊ တစ်ခုချင်းစီကို ၎င်း၏စုစုပေါင်းဖြင့် ပိုင်းခြားထားသည်။ ဝင်ရိုးတစ်ခုစီ၏အက္ခရာဖြင့် (`MM`) နှစ်ခုစလုံးအောက်တွင် ပြောင်းထားသော ဖိုင်တစ်ခု၊ အမည်ပြောင်းခြင်းနှင့် မိတ္တူများကို နှစ်ဖက်စလုံး (`R old.ts -> new.ts`) ထားရှိပါ။ အဆင့်၊ မခွဲဘဲနှင့် ပေါင်းစည်းထားသည့် အစိတ်အပိုင်းများကို အပြည့်အစုံဖြင့် ဖော်ပြထားပါသည်။ ခြေရာခံမထားသော နှင့် လျစ်လျူရှုထားသောဖိုင်များကို စုစုပေါင်းနှင့် ၎င်းတို့၏ပထမအမည်သုံးမျိုးဖြင့် အုပ်စုဖွဲ့ထားသည်။ ကိုးကားထားသော လမ်းကြောင်းများ (နေရာလွတ်များ သို့မဟုတ် အထူးဘိုက်များပါသည့် အမည်များ) ကို ရေးထားသည့်အတိုင်း စာရင်းပြုစုထားပြီး ဘယ်တော့မှ ပြန်လည်စုဖွဲ့မည်မဟုတ်ပါ။

command သည် ဤဖော်မတ် (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); လူသားဖတ်နိုင်သော `git status` အမွေအနှစ်လမ်းကြောင်းပေါ်တွင် ရှိနေသည်။ `-z` အထွက် (NUL ကို ပိုင်းခြားထားသည်)၊ ကြွေ v2၊ အရောင်ကုဒ်များ၊ အမည်မသိ အခြေအနေ စာလုံးများ၊ နှစ်ဖက်စလုံး မပါသော အမည်ပြောင်း၊ ပထမ သို့မဟုတ် မည်သည့် stray line ကိုမဆို အပြည့်အစုံ ပြန်ပို့ပြီးနောက် `##` စာကြောင်း အပြည့်အစုံ- `-z` နှင့် v2 ကို အမိန့်တစ်ခုတည်းမှ အသိအမှတ်ပြုထားသောကြောင့် ၎င်းတို့သည် ဖြတ်တောက်ထားသော စစ်ထုတ်မှုသို့ မရောက်ပါ။

### အပြေးသမား အထွက်နှုန်း (Vitest၊ Jest၊ pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) သည် အောင်မြင်ပြီးသော စမ်းသပ်မှုတစ်ခုကို အကျဉ်းချုပ်ဖော်ပြသည်။ ဖော်မတ်ကို ဆက်စပ် command (`vitest`၊ `jest`၊ `pytest`၊ `npx`၊ `pnpm exec`၊ `yarn`၊ `python -m` နှင့် `uv run`) နောက်တွင် အမည်ပေးထားသည်။ `npm test` ကဲ့သို့သော package script တစ်ခုသည် output ကိုယ်တိုင် runner ကိုဖော်ထုတ်သောအခါမှသာလမ်းကြောင်းများဖြစ်သည်။ အမိန့်မရှိရင် ဘာကိုမှ ခန့်မှန်းလို့မရပါဘူး။ `rtkConfig.renderers` ခွင့်ပြုစာရင်းအမည်များသည် `test-vitest`၊ `test-jest` နှင့် `test-pytest` ဖြစ်ပြီး လက်ခံထားသော အနှစ်ချုပ်ကို `rtk-render:test-summary` တွင် တဂ်ထားသည်။

- **သိမ်းဆည်းထားသည်-** အပြေးသမား၏ကိုယ်ပိုင်စုစုပေါင်းများ (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` နှင့် နောက်ဆုံး `N passed, M skipped in Xs` မျဉ်းကြောင်း)၊ ချန်လှပ်ထားသည့် တိုးတက်မှုမျဉ်းများ၏ နောက်ကွယ်တွင် ချန်လှပ်ထားသော တိုးတက်မှုလိုင်းများ နံပါတ်တစ်ကြောင်းမှတ်စု။ ဖိုင်တစ်ခုချင်းဖြတ်ခြင်း၊ တစ်ကြိမ်စမ်းသပ်ခြင်းနှင့် တိုးတက်မှုအစက်လိုင်းများ ကျဆင်းသွားပါသည်။
- **အမျိုးအစားခွဲခြားမှု တင်းကျပ်သည်။** အထွက်အား ANSI ကုဒ်များကို ဖယ်ရှားပြီး (အကျဉ်းချုပ်သည် မည်သည့်အရာမှ မပါရှိပါ) နှင့် အလွတ်မဟုတ်သော စာကြောင်းတိုင်းသည် ဖြတ်သန်းပြေးမှုအတွက် အပြေးသမား ပရင့်ထုတ်ခြင်းတစ်ခု ဖြစ်ရပါမည်။ အပြေးသမား၏ အရေအတွက်များသည် အချင်းချင်း သဘောတူရမည် (ကြေငြာထားသော စုစုပေါင်းရလဒ်များနှင့် တူညီသည်) နှင့် တိုးတက်မှုလိုင်းများ (နောက်ဆုံးရေတွက်မှုများနှင့် ကိုက်ညီသည့် pytest အစက်များနှင့် `PASSED` လိုင်းများ၊ Vitest နှင့် Jest per-file လိုင်းများသည် ဖိုင်နှင့် အစုအဝေးအရေအတွက်များနှင့် ဆန့်ကျင်ဘက်ဖြစ်သည်)၊ နောက်ဆုံးအနှစ်ချုပ် ပါရှိရပါမည်။ `failed: 0` / `0 failed` လက်ခံသည်; သုညအထက်တွင် ပျက်ကွက်ခြင်း သို့မဟုတ် အမှားအယွင်း အရေအတွက်သည် မဟုတ်ပါ။ `renderTestGreen` (`hasFailureSignal`) ၏ ပျက်ကွက်မှု အစောင့်များသည် ထိန်းသိမ်းထားသော လိုင်းများပေါ်တွင် ပြေးသည်။
- **ကျန်တာ အကုန်ပြန်ပေးတယ်။** အမွေအနှစ် စစ်ထုတ်မှုများထံ အပ်မထားသော- ပျက်ကွက်မှု၊ လျှပ်တစ်ပြက်ရိုက်ချက်ကွဲပြားမှု သို့မဟုတ် အစုလိုက်ခြေရာကောက်၊ ကွန်ဆိုးလ် သို့မဟုတ် `stdout |` ပိတ်ဆို့ခြင်း၊ pytest သတိပေးချက်များ၊ လွှမ်းခြုံမှုဇယားများ၊ ပျောက်ဆုံးနေသော သို့မဟုတ် ဖြတ်တောက်ထားသည့် အနှစ်ချုပ်၊ စကားသုံး Jest ခေါင်းစီးများ၊ xdist သို့မဟုတ် စောင့်ကြည့်မုဒ်အထွက်၊ terminal redraw ကုဒ်များ (ကာဆာလှုပ်ရှားမှု၊ ဖျက်စည်းမှု)၊ ရောနှောထားသော အပြေးစာရင်းပုံစံ၊
- အပေါ်က ခွဲခြမ်းစိတ်ဖြာမှု မျက်နှာကြက်အပေါ်တွင် ထည့်သွင်းခြင်းသည် အမွေအနှစ် RTK (မျက်နှာကျက်မှတ်တမ်းများ `rtk:structural:over-budget` ပေါ်တွင် စမ်းသပ်သည့် ညွှန်ကြားချက်တစ်ခု) ကို အသုံးပြုဆဲဖြစ်သည်။

**ထပ်ခါထပ်ခါ မှတ်တမ်းများ** (`docker logs`၊ `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`၊ ဖော်မတ်အမည် `docker-logs`)။ ဖော်မတ်သည် ဆက်စပ်နေသော command မှ လာပါသည်။ တင်ဆက်သူသည် byte-တူညီသော၊ ဆက်တိုက်နှင့် ပုံမှန် ( `TRACE`၊ `DEBUG`၊ `INFO`၊ `NOTICE`၊ စိတ်ကြိုက်ရွေးချယ်နိုင်သော စာစီစာကြောင်းရှေ့ဆက်နှင့် အချိန်တံဆိပ်တုံးဖြင့်) ပထမစာကြောင်း အပေါင်း `[N repetições omitidas]` သို့ `N` သည် လိုင်းအရေအတွက် ကျဆင်းသွားသော `>= 3` ဖြစ်သည်။ ၎င်းသည် အထွက်ကို မပြောင်းလဲသော အမွေပုံပွားကိရိယာ (`identicalRunLength`) အသုံးပြုသည့် တူညီသောအကူအညီဖြင့် လုပ်ဆောင်ခြင်းကို ရေတွက်သည်။ အခြားအရာအားလုံးကို စကားလုံးဖြင့် ကူးယူထားပြီး အစီအစဥ်အတိုင်းဖြစ်သည်- ရောဂါရှာဖွေရေးအဆင့်များ (`WARN`, `ERROR`, `FATAL`, ... ) ထပ်ခါတလဲလဲ ဖြစ်နေသည့်တိုင်၊ မျှဝေထားသော ပြင်းထန်မှုဝေါဟာရမှ ကျရှုံးသောစကားလုံးကို ဖော်ပြသည့် ပုံမှန်စာကြောင်းများ သို့မဟုတ် ရလဒ် (`started`, `finished`, `listening`, ... ), အဆက်လိုင်းများ (stack own frames, payouts that records)၊ လိုင်းများ။ အခြားမျဉ်းကြောင်းဖြင့် ခြားထားသော ပေါက်ထွက်မှုနှစ်ခုကို သီးခြားစီရေတွက်သည်။ ပျက်ကွက်မှုအမှတ်အသားကဲ့သို့ မျဉ်းကြောင်းပုံသဏ္ဍာန်ပါရှိပြီးသား ထည့်သွင်းမှုတစ်ခုသည် ရှင်းရှင်းလင်းလင်းဖြစ်ပြီး ပြိုလဲရန်လုပ်ဆောင်ခြင်းမရှိဘဲ မည်သည့်စာသားကဲ့သို့ပင် မပြောင်းလဲဘဲ ပြန်ပေးပါသည်။

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) သည် JSON စာတမ်းတစ်ခုကို စီစွတ်ထားသည်။ ၎င်းသည် စာသားတစ်ခုလုံးကို `JSON.parse` ဖြင့် အတည်ပြုပြီး တိုကင်များ (space၊ တဘ်၊ CR၊ LF) ကြားရှိ အဖြူကွက်များကို မျဉ်းသား string-aware စကင်န်ဖြင့် ဖယ်ရှားပေးသည်၊ ထို့ကြောင့် အထွက်သည် ပြန်လည်အမှတ်စဉ်ပြုလုပ်ခြင်းမဟုတ်ပါ- သော့အမှာစာ၊ မိတ္တူသော့များ၊ နံပါတ် lexemes (`9007199254740993`, `1.50`, `1E+400`) နှင့် ၎င်းတို့သည် အဝင်နှင့်အထွက် string-sib အတွင်းမှ အဖြူရောင်များထွက်လာသည် သိမ်းဆည်းထားသည်။

- Routing- ဆက်နွယ်နေသည့် command သည် `--output` အလံ သို့မဟုတ် `--output json` မပါရှိသော `jq`၊ `cat <file>.json` သို့မဟုတ် `aws` ဖြစ်ရမည် (အခြား `--output` အမွေအနှစ်လမ်းကြောင်းပေါ်တွင် ရှိနေသည်)။ စာသားသည် `{` သို့မဟုတ် `[` ဖြင့် စတင်ရပါမည်။ အမိန့်မပေးသောခေါ်ဆိုမှုသည် JSON သို့ ဘယ်သောအခါမှ လမ်းကြောင်းမလွဲပါ။ `rtkConfig.renderers` ခွင့်ပြုစာရင်းသည် `json-output` အတွက် `jq`/`cat` နှင့် `aws` အတွက် `aws` ဖြစ်သည်၊၊ အမွေအနှစ် detector သုံးသော တူညီသောအမည်များ။
- ကျစ်လစ်ပြီးသား JSON သို့မဟုတ် ဖယ်ရှားရန် နေရာလွတ်မရှိသော စာရွက်စာတမ်းကို ပြန်ပေးသည်။** မပြောင်းလဲ** . နမူနာ သို့မဟုတ် ချန်လှပ်ခြင်းမုဒ် မရှိပါ။
- တိကျမှန်ကန်သော စာရွက်စာတမ်းတစ်ခုမဟုတ်သော စာသား (ဖြတ်တောက်ထားသော၊ နောက်တွင် ကော်မာ၊ ပေါင်းစပ်ထားသော စာရွက်စာတမ်းများ၊ နောက်လိုက်နေသော စကားလုံးများ) ကို မပြောင်းလဲဘဲ ပြန်ပို့ပေးပါသည်။
- `maxCharsPerResult` နှင့် မကိုက်ညီသော စုစည်းထားသော စာရွက်စာတမ်းသည် အခြားဖော်မတ်ကဲ့သို့ မပြောင်းလဲပါ။
- ခွဲခြမ်းစိတ်ဖြာမှုမျက်နှာကျက်ထက်တွင် ထည့်သွင်းခြင်း (512 KiB၊ 8,192 လိုင်း၊ လိုင်းတစ်ကြောင်းတွင် 16 KiB ) သည် parser (`rtk:structural:over-budget`) ဟုခေါ်ခြင်းမရှိဘဲ အမွေအနှစ် RTK သို့သွားပါသည်။
- ဖွဲ့စည်းတည်ဆောက်ပုံလမ်းကြောင်းကို ဖွင့်ထားခြင်းဖြင့် JSON သို့ ဖြတ်သွားသော ခေါ်ဆိုမှုသည် အမွေအနှစ် `structured-table` သရုပ်ဖော်မှုသို့ မရောက်နိုင်တော့ပါ- အရာဝတ္ထုများ၏ JSON အခင်းအကျင်းကို အတန်းတိုင်းနှင့် ကော်လံတစ်ခုစီဖြင့် စုစည်းထားသည် သို့မဟုတ် ဇယားတစ်ခုသို့ ဖြတ်မည့်အစား နဂိုအတိုင်းထားရှိပါ။ ဇယားတင်ဆက်သူသည် မပြောင်းလဲဘဲ အခြားကိစ္စတိုင်းကို လုပ်ဆောင်ဆဲဖြစ်သည် (အလံပိတ်ခြင်း၊ ဘတ်ဂျက်ငွေပိုထည့်ခြင်း၊ ကွဲပြားသော command တစ်ခု)။

## Code Comment များ ဖယ်ရှားခြင်း (`stripCodeComments` / `preserveDocstrings`)

`rtkConfig.applyToCodeBlocks` ကို ဖွင့်ထားသည့်အခါ RTK သည် fenced code block များမှ comment များကိုလည်း ဖယ်ရှားနိုင်သည်-

- `stripCodeComments` (ပုံသေ `false`) — ရွေးချယ်ဖွင့်နိုင်သည်။ `true` ဖြစ်သောအခါ RTK သည် JavaScript
  နှင့် TypeScript fenced block များမှ comment များကို ဖယ်ရှားသည်။ ယခင်က flag ကို ဖတ်ယူသော်လည်း အမှန်တကယ် အသုံးမချခဲ့သောကြောင့် အသုံးပြုနေဆဲ production စနစ်တွင် မသိသာဘဲ ပြောင်းလဲသွားခြင်းကို
  ရှောင်ရှားရန် ပုံသေတန်ဖိုးကို "preserve" အဖြစ် ဆက်ထားသည်။
- `preserveDocstrings` (ပုံသေ `true`) — comment များ ဖယ်ရှားသောအခါ JSDoc/`/** … */` block comment များကို
  ဆက်လက်ထိန်းသိမ်းထားသည် (၎င်းတို့တွင် သုံးစွဲရသော byte ပမာဏထက် ပို၍တန်ဖိုးရှိသည့် API documentation ပါရှိသည်)။ ၎င်းတို့ကိုပါ ဖယ်ရှားရန် `false` ဟု သတ်မှတ်ပါ။

Comment ဖယ်ရှားခြင်းကို `open-sse/services/compression/engines/rtk/codeStripper.ts` တွင် ဖန်တီးထားသည်။ String၊ template နှင့် regex literal များကို comment များအဖြစ် ဘယ်သောအခါမှ မှားယွင်းမယူဆစေရန်
၎င်းသည် regex မဟုတ်ဘဲ **TypeScript parser** ကို အသုံးပြုပြီး JSX ကို ရှာတွေ့ပါက လုပ်ဆောင်မှုတစ်ခုလုံးကို ရပ်တန့်သည် (ထို့ကြောင့် JSX expression-container comment များ
ဘယ်သောအခါမှ ပျက်စီးမသွားပါ)။ လက်ရှိတွင် comment ဖယ်ရှားခြင်းကို **JavaScript နှင့် TypeScript တို့အတွက်သာ** အသုံးပြုသည် — stripper ၏
`CodeLanguage` set ထဲရှိ အခြားဘာသာစကားများ (Python, Rust, Go, Ruby, Java) တွင် စာကြောင်းအလွတ်နှင့်
whitespace ပေါင်းစည်းခြင်းရှိသော်လည်း comment ဖယ်ရှားခြင်း မရှိပါ။ ဖယ်ရှားပြင်ဆင်ထားသော block လုပ်ဆောင်မှုကို
`rulesApplied` တွင် `rtk:code-strip` ဟု tag တပ်ထားသည်။

> **မှတ်ချက် — GCF / tabular encoding သည် သီးခြား engine တစ်ခုဖြစ်သည်။** RTK တွင် "GCF"
> (Graph Compact Format) tabular/columnar JSON encoder **မပါဝင်ပါ**။ ယခင်
> `omni-tabular` encoder ကို အစားထိုးခဲ့သော ထို encoder သည် **headroom** engine
> (`open-sse/services/compression/engines/headroom/`၊ ထည့်သွင်းထားသော codec သည်
> `headroom/gcf/` အောက်တွင်ရှိသည်) ထဲတွင် ရှိသည်။ ၎င်းသည် ဤနေရာတွင် မှတ်တမ်းတင်ထားသော RTK filter pipeline နှင့် မသက်ဆိုင်ပါ။

## စီစဉ်သတ်မှတ်မှု

အလုံးစုံဆိုင်ရာ ဆက်တင်များကို `/api/settings/compression` မှတစ်ဆင့် ရယူနိုင်သည်။ RTK သီးသန့် ဆက်တင်များကိုလည်း
`/api/context/rtk/config` မှတစ်ဆင့် ရယူနိုင်သည်။

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` နှင့် `disabledFilters` တို့သည် `test-vitest` သို့မဟုတ် `git-diff` ကဲ့သို့သော filter id များကို အသုံးပြုသည်။

`rtkConfig` ၏ ပုံစံအပြည့်အစုံကို `open-sse/services/compression/types.ts` ရှိ `RtkConfig` /
`DEFAULT_RTK_CONFIG` တွင် သတ်မှတ်ထားသည်။ Object တစ်ခုလုံးကို SQLite `key_value` ဇယားအတွင်း
`namespace = "compression"`, `key = "rtkConfig"` အောက်တွင် JSON တန်ဖိုးတစ်ခုတည်းအဖြစ် သိမ်းဆည်းထားပြီး
(`src/lib/db/compression.ts`) ဖတ်ယူသည့်အခါ `normalizeRtkConfig` ဖြင့် စံသတ်မှတ်ပေးသည်။ ထို့ကြောင့် အောက်ပါ field အားလုံး
— `enableGrouping`, `groupingThreshold`, `stripCodeComments` နှင့် `preserveDocstrings` အပါအဝင် —
တူညီသော store မှတစ်ဆင့် အပြန်အလှန် သိမ်းဆည်း/ဖတ်ယူနိုင်ပြီး ပြန်လည်စတင်ပြီးနောက်တွင်လည်း ဆက်လက်တည်ရှိသည်။

| Key                    | မူလတန်ဖိုး | ရည်ရွယ်ချက်                                                                                            |
| ---------------------- | ---------- | ------------------------------------------------------------------------------------------------------ |
| `deduplicateThreshold` | `3`        | Engine တစ်ခုလုံးအတွက်- ခေါက်သိမ်းရန် ဆက်တိုက်တူညီသော စာကြောင်းအနည်းဆုံးအရေအတွက် (2–100 အတွင်း)         |
| `enableGrouping`       | `false`    | ရွေးချယ်ဖွင့်ရမည်- ဆက်တိုက်ရှိသော တူညီလုနီးပါး စာကြောင်းများကို ခေါက်သိမ်းရန်                          |
| `groupingThreshold`    | `3`        | Grouping ကို စတင်စေမည့် ဆက်တိုက်ဆင်တူသော စာကြောင်းအနည်းဆုံးအရေအတွက်                                    |
| `stripCodeComments`    | `false`    | ရွေးချယ်ဖွင့်ရမည်- fenced code block များမှ comment များကို ဖယ်ရှားရန် (`applyToCodeBlocks` လိုအပ်သည်) |
| `preserveDocstrings`   | `true`     | Comment များကို ဖယ်ရှားသည့်အခါ JSDoc/`/** … */` block များကို ဆက်လက်ထိန်းသိမ်းရန်                      |

## API

| Route                              | Method | ရည်ရွယ်ချက်                                                       |
| ---------------------------------- | ------ | ----------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | RTK config ကို ဖတ်ယူရန်                                           |
| `/api/context/rtk/config`          | PUT    | RTK config ကို အပ်ဒိတ်လုပ်ရန်                                     |
| `/api/context/rtk/filters`         | GET    | Filter catalog နှင့် load diagnostic များကို စာရင်းပြုစုရန်       |
| `/api/context/rtk/import`          | POST   | RTK TOML schema v1 ဖိုင်များကို အတည်ပြုရန် သို့မဟုတ် ထည့်သွင်းရန် |
| `/api/context/rtk/test`            | POST   | စာသား payload တစ်ခုအတွက် RTK compression ကို အစမ်းကြည့်ရန်        |
| `/api/context/rtk/raw-output/[id]` | GET    | ထိန်းသိမ်းထားသော အချက်အလက်ဖျောက်ထားသည့် raw output ကို ဖတ်ယူရန်   |
| `/api/compression/preview`         | POST   | မည်သည့် compression mode ကိုမဆို အစမ်းကြည့်ရန်                    |

RTK test payload-

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Compression preview payload-

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

စီမံခန့်ခွဲမှု route များသည် dashboard management auth သို့မဟုတ် ကိုက်ညီသော API-key policy ကို လိုအပ်သည်။

RTK TOML validation payload-

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

အတည်ပြုပြီးသော ဖိုင်ကို အလုံးစုံဆိုင်ရာအဖြစ် ထည့်သွင်းရန် `"action": "install"` ကို အသုံးပြုပါ။ ရှိပြီးသား အလုံးစုံဆိုင်ရာဖိုင်ကို
အစားထိုးမည်ကို ပြန်လည်စစ်ဆေးပြီး အတည်ပြုပြီးမှသာ `"overwrite": true` ကို ထည့်ပါ။

## မူရင်း Output ကို ပြန်လည်ရယူခြင်း

RTK သည် ပုံမှန်အားဖြင့် ချုံ့ထားသော စာသားကိုသာ ပြန်ပေးသည်။ Debugging ပြုလုပ်ရန်အတွက် `rawOutputRetention` သည် ပြင်ဆင်ဖျောက်ထားသော မူရင်း output ကို ထိန်းသိမ်းထားနိုင်သည်-

| တန်ဖိုး    | လုပ်ဆောင်ပုံ                                                                 |
| ---------- | ---------------------------------------------------------------------------- |
| `never`    | မူရင်း output ကို မထိန်းသိမ်းပါ                                              |
| `failures` | ပျက်ကွက်မှု ဖြစ်နိုင်ခြေရှိသည့် output ကိုသာ ထိန်းသိမ်းပါ                    |
| `always`   | ပြင်ဆင်ဖျောက်ပြီးနောက် ချုံ့ထားသော RTK မူရင်း output အားလုံးကို ထိန်းသိမ်းပါ |

ထိန်းသိမ်းထားသော ဖိုင်များကို အောက်ပါတည်နေရာတွင် ရေးသားသည်-

```txt
DATA_DIR/rtk/raw-output/
```

သိမ်းဆည်းခြင်းမပြုမီ common bearer token များ၊ API key များ၊ Slack token များ၊
AWS access key များနှင့် assignment ပုံစံ `token=...`, `secret=...`, `password=...` တန်ဖိုးများအပါအဝင်
လျှို့ဝှက်ချက်များကို ပြင်ဆင်ဖျောက်ထားသည်။ Analytics တွင် pointer id၊ အရွယ်အစားနှင့် hash metadata တို့ကိုသာ သိမ်းဆည်းသည်။

## Verify Gate

သီးသန့်ဦးတည်ထားသော verify gate သည် ပြင်ပ command များကို shell မှတစ်ဆင့် မခေါ်ဘဲ built-in inline filter test များကို လုပ်ဆောင်သည်-

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

ပိုမိုကျယ်ပြန့်သော RTK gate မှာ-

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Release မပြုလုပ်မီ ကျယ်ပြန့်သော compression gate ကို လုပ်ဆောင်ပါ-

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK ကို တိုးချဲ့ခြင်း

1. Filter JSON ဖိုင်တစ်ခုကို ထည့်သွင်းပါ သို့မဟုတ် အပ်ဒိတ်လုပ်ပါ။
2. အရေးကြီးသော လုပ်ဆောင်ပုံကို သက်သေပြသည့် `tests[]` နမူနာ အနည်းဆုံးတစ်ခု ထည့်သွင်းပါ။
3. Command family အသစ်များအတွက် `tests/unit/compression/fixtures/rtk/` အောက်တွင် fixture တစ်ခု ထည့်သွင်းပါ။
4. Output class အသစ်ကို မိတ်ဆက်သည့်အခါ command detection coverage ကို ထည့်သွင်းပါ။
5. Verify နှင့် ကျယ်ပြန့်သော RTK gate များကို လုပ်ဆောင်ပါ။
6. Filter သည် project-local ဖြစ်ပါက စစ်ဆေးသုံးသပ်ပြီးမှသာ `.rtk/filters.json` ကို commit လုပ်ပြီး `.rtk/trust.json` ကို refresh လုပ်ပါ။

---

## ပြင်းထန်မှုအဆင့်များ (v3.8.16 +)

RTK ထောက်ခံသည်။** ပြင်းထန်မှု အဆင့် ၃** အဲဒီကြားထဲမှာ အပေးအယူရှိတယ်။** compression ရန်လိုမှု** နှင့်** ဘေးကင်းရေး** . အဆင့်ကို engine config တွင် `config.intensity` မှတဆင့်သတ်မှတ်ထားသည်။

### အဆင့် ၃

| အဆင့်               | လိုင်းဘတ်ဂျက် (`maxLinesPerResult` x) | ခေါင်း/အမြီး မပါဘူးလား | တိုကင်ငွေစု | အန္တရာယ်      | အကောင်းဆုံး                                             |
| ------------------- | ------------------------------------- | ---------------------- | ----------- | ------------- | ------------------------------------------------------- |
| `minimal`           | x1.5 (ပုံမှန် 120 တွင် 180 လိုင်း)    | 24 / 24                | ~20-40%     | အရမ်းနည်းတယ်။ | ဝေဖန်ပိုင်းခြားနိုင်သော အကြောင်းအရာဖြင့် ထုတ်လုပ်ခြင်း။ |
| `standard` (မူရင်း) | x1 (လိုင်း ၁၂၀)                       | 24 / 24                | ~50-70%     | နိမ့်သည်။     | နေ့စဉ် coding sessions များ                             |
| `aggressive`        | x0.5 (လိုင်း 60)                      | 16 / 16                | ~70-90%     | လတ်           | ကြာရှည်စွာဆက်ရှင်များ၊ အများဆုံးငွေစုသည်။               |

Intensity သည် အတိုင်းအတာကိုသာ တိုင်းတာသည်။**line/char ဘတ်ဂျက်** . ၎င်းသည် ဘေးကင်းသောခလုတ်တစ်ခုမဟုတ်ပါ- စစ်ထုတ်သည့်အဆင့်တိုင်းသည် အဆင့်တိုင်းတွင်အလုပ်လုပ်သည်၊ ထို့ကြောင့် `minimal` filter ၏ `dropPatterns` ကိုက်ညီသည့်လိုင်းများကို လွှတ်ချလိုက်ပြီး ၎င်း၏ `includePatterns` ဆက်လက်အသုံးပြုနေဆဲဖြစ်သည်။

### ဖြတ်တောက်မှု ဖြစ်ပွားသည့်နေရာ

ဘတ်ဂျက်ကို `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`) ဖြင့် ခေါ်ဆိုသောဆိုက် (`index.ts:369-374`) တွင် `maxLinesPerResult` / `maxCharsPerResult` တွင် အတိုင်းအတာဖြင့် တွက်ချက်ပြီး `smartTruncate()` (`engines/rtk/smartTruncate.ts`)

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

နှစ်ခုလုံး** ခေါင်း** နှင့်** အမြီး** အပိုင်းတစ်ခုစီကို ထိန်းသိမ်းထားသည်။ ဖြတ်ပိုင်းစတင်သည့်အခါ အလယ်အလတ်အကြောင်းအရာကို ကျဆင်းသွားစေသည်။ ဇကာတစ်ခု၏ `preserve.*Patterns` နှင့်ကိုက်ညီသော ပြင်းထန်မှုမျဥ်းကြောင်းများနှင့် မျဉ်းကြောင်းများသည် အဆိုပါအချပ်များအပြင်ဘက်တွင် သိမ်းဆည်းထားပြီး `[rtk:truncated N lines]` အမှတ်အသားကို char pass ပြီးနောက် ပြန်ရေတွက်ထားသောကြောင့် စာသားပါရှိသည့်နံပါတ်သည် ပျောက်ဆုံးနေသည့်အရာနှင့် အမြဲကိုက်ညီနေပါသည်။

### ဘယ်အရာနဲ့ ဖြတ်မလဲ

| အကြောင်းအရာ                               | အနည်းငယ်မျှသာ        | စံ                   | ပြင်းထန်သော          |
| ----------------------------------------- | -------------------- | -------------------- | -------------------- |
| အမှားအယွင်းများ / အစုအဝေးခြေရာများ        | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ |
| စမ်းသပ်မှု မအောင်မြင်ပါ။                  | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ |
| အမှားများကိုတည်ဆောက်ပါ။                   | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ | ✅ ထိန်းသိမ်းထားသည်။ |
| စာမေးပွဲများ (စကားအတို)                   | ✅ ထိန်းသိမ်းထားသည်။ | 🟡 ပြိုကျသွားသည်။    | 🟡 ပြိုကျသွားသည်။    |
| ပုံမှန်ထွက်ရှိမှု (အချက်အလက်မှတ်တမ်းများ) | 🟡 ပြိုကျသွားသည်။    | 🟡 ပြိုကျသွားသည်။    | ❌ ကျဆင်းသွားသည်။    |
| တိုးတက်မှုဘားများ                         | 🟡 ပြိုကျသွားသည်။    | ❌ ကျဆင်းသွားသည်။    | ❌ ကျဆင်းသွားသည်။    |
| ဆိုင်းဘုတ် / ASCII အနုပညာ                 | 🟡 ပြိုကျသွားသည်။    | ❌ ကျဆင်းသွားသည်။    | ❌ ကျဆင်းသွားသည်။    |

### လိုင်းအဆင့်ဆင့်အာမခံချက်

- **ရလဒ်လိုင်းများရှင်သန်။** ထွက်ပေါက်အခြေအနေလိုင်း (`exit code 0` / `exit code 1`) ၊ ဖြတ်သွားသော scripts များပေါ်တွင် print ထုတ်ခြင်းကဲ့သို့သော စာလုံးအကြီးအသေးအခြေအနေပြတိုကင်တစ်ခု၊ နှင့် ပိုက်လိုင်း၏ကိုယ်ပိုင် `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` အမှတ်အသားများကို `dropPatterns` မှ ကင်းလွတ်ခွင့်ပေးသည်၊ အမြဲတမ်း `includePatterns` ဖြင့်သိမ်းထားပြီး ဘယ်သောအခါမှ မပြိုကျပါ (`severityVocabulary.ts:isOutcomeLine`၊ `lineFilter.ts` မှ ခေါ်ဆိုသည်)။ Verbose per-test လိုင်းများ ( `ok` ဖြင့် အဆုံးသတ်သည့် တစ်ကြောင်း၊ သို့မဟုတ် စမ်းသပ်ဖိုင်တစ်ခု အမည်ပေးသည့် `PASS` လိုင်း) သည် droppable ဖြစ်နေဆဲဖြစ်သည်- ၎င်းသည် jest/cargo တွင် စာရင်းများပါဝင်သည့် အတွက်ဖြစ်သည်။
- **A filter can only delete lines when its command is confirmed.** Filter selection also falls back to the filter's own `match.patterns`, and one content hit is confidence `0.25`. The line-deleting stages (`includePatterns` / `dropPatterns` / `collapsePatterns`) therefore require detector confidence `>= 0.5` or the filter's own `commands` pattern matching the detected command (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). On weaker evidence the filter still contributes its preserve/priority patterns, it just cannot delete anything.
- **ဖိုင်များစွာရလဒ်များကို ဖိုင်တစ်ခုစီတွင် ဖယ်ထုတ်ထားသည်။** ဖိုင်အများအပြားကို ပေါင်းစပ်ပေးသည့် တူးလ်ရလဒ် (`--- path ---`, `=== path ===`, `<file path=...>`) ကို အပိုင်းများခွဲကာ တစ်ခုစီသည် ၎င်း၏ကိုယ်ပိုင် ခေါင်းစီးနှင့် ၎င်း၏ကိုယ်ပိုင်အကြောင်းအရာအပိုင်းတစ်ပိုင်းကို သိမ်းဆည်းထားပြီး တစ်ခုစီတွင် ၎င်း၏ကိုယ်ပိုင်ကျဆင်းမှုအရေအတွက် (`smartTruncate.ts:splitFileSegments`) ရှိသည်။ ခေါင်းစီးနှစ်ခုထက်နည်းပါက ခွဲထွက်မည်မဟုတ်သောကြောင့် ဖိုင်တစ်ခုတည်းဖတ်ခြင်းကို ဘယ်တော့မှ ပြန်လည်ပုံဖော်မည်မဟုတ်ပါ။
- **အခွံမဟုတ်သောဖတ်ခြင်းအား အကြောင်းအရာ-ထောက်လှမ်းမှုတစ်ခုတွင် ကန့်သတ်ထားခြင်းမရှိပါ။** `read`/`glob`/`grep` စတိုင်ကိရိယာများအတွက် အမျိုးအစားခွဲခြင်းသည် ယေဘူယျ line/char ထုပ်ကို အသုံးမပြုမီ (`index.ts:isDocumentLikeRead`) တွင် ညှိထားသော အကြောင်းအရာပုံစံ နှစ်ခု လိုအပ်သည်။

### မှန်ကန်သောပြင်းထန်မှုကိုရွေးချယ်ခြင်း။

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Intensity ကို ပြင်ဆင်ခြင်း။

**အတွဲလိုက်** (ပေါင်းစပ်ဖွဲ့စည်းမှုတွင်-

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**အစီအစဉ်ကျကျ** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) သည် `CompressionEngine` ဖြစ်ပြီး `updateConfig` နည်းလမ်း မရှိပါ။ ၎င်းအစား registry helper မှတဆင့် အင်ဂျင်၏ config ကို အပ်ဒိတ်လုပ်ပါ-

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### အကျိုးသက်ရောက်မှုကိုစစ်ဆေးခြင်း။

ကိုသုံးပါ။** ဂိတ်ကိုစစ်ဆေးပါ။** သင်ရွေးချယ်ထားသော ပြင်းထန်မှုတွင် သင့် filter သည် ဘေးကင်းကြောင်း အတည်ပြုရန် (အောက်တွင် ကြည့်ပါ-

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## စိတ်ကြိုက် စစ်ထုတ်မှု ဖွံ့ဖြိုးတိုးတက်မှု (v3.8.16 +)

`engines/rtk/filters/` လမ်းညွှန်တွင်ပါရှိသည်။** 49 + built-in ဇကာ JSON ဖိုင်များ** . ပုံသေများဖြင့် မဖုံးလွှမ်းထားသော စိတ်ကြိုက်ကိရိယာများမှ အထွက်ကို ချုံ့ရန် သင့်ကိုယ်ပိုင်ထည့်နိုင်သည်။

### စစ်ထုတ်မှု အစီအစဉ် (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### ဥပမာ- Python Traceback စစ်ထုတ်မှု

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### စိတ်ကြိုက်စစ်ထုတ်မှုများကို တင်နေသည်။

ဖိုင်ကို အသိအမှတ်ပြုထားသော တည်နေရာတွင် ထားပါ။

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

ဇကာများကို `open-sse/services/compression/engines/rtk/filterLoader.ts` တွင် `loadRtkFilters()` မှတစ်ဆင့် စတင်ချိန်တွင် အလိုအလျောက်တင်ပေးပါသည်။ loader သည် စစ်ထုတ်မှုများကို ရှာဖွေတွေ့ရှိသည်-

- Built-in catalog- `open-sse/services/compression/engines/rtk/filters/`
- အသုံးပြုသူလမ်းညွှန်- `~/.omniroute/rtk/filters/`
- ပရောဂျက်လမ်းညွှန်- `<project>/.rtk/filters/`

စစ်ထုတ်မှုများကို အစီအစဉ်တကျ တင်ရန်-

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### အတည်ပြုချက်

Filters များသည် load on Zod schema နှင့် ကိုက်ညီပါသည်။ ဆိုးရွားသောဖွဲ့စည်းပုံပါရှိသော စစ်ထုတ်မှုတစ်ခုသည် တင်၍ အမှားတစ်ခုကို မှတ်တမ်းတင်ရန် ပျက်ကွက်လိမ့်မည်-

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

ထည့်သွင်းထားသော စစ်ထုတ်မှုများအားလုံးကို အတည်ပြုရန် `open-sse/services/compression/engines/rtk/verify.ts` မှ ထုတ်ယူသည့် `runRtkFilterTests()` ခေါ်ဆိုပါ။

### အကောင်းဆုံးအလေ့အကျင့်များ

1. **အမြဲတမ်း `tests[]` ပါဝင်ပါ။** — ၎င်းတို့သည် သင်၏ filter အလုပ်လုပ်ကြောင်း သက်သေပြပြီး ဆုတ်ယုတ်မှုများကို တားဆီးသည်။
2. **ဆားကစ်တိုအတွက် `matchOutput` သုံးပါ။** — တစ်ကြောင်းတည်းက ဇာတ်လမ်းကို ပြောပြပါက ဘလောက်တစ်ခုလုံးကို အစားထိုးပါ။
3. **`strip` ထက် `keep` ကို ဦးစားပေးပါ။** — ထင်ရှားသော "အမြဲတမ်းထိန်းသိမ်းသည်" စည်းမျဉ်းများသည် "အမြဲဖယ်ရှားသည်" ထက် ပိုလုံခြုံသည်
4. **ပြင်းထန်မှု အဆင့် 3 စလုံးတွင် စမ်းသပ်ပါ။** — `minimal` လိုင်းဘတ်ဂျက်ကိုသာ ကျယ်စေသည်၊ ထို့ကြောင့် အလွန်အကျွံဖျက်ပစ်သော filter ကို ထိုနေရာတွင် အညီအမျှမြင်နိုင်သည်။ `aggressive` အမှားများကို ဆက်လက်ထိန်းသိမ်းထားသင့်သည်။
5. **`unless` အကွက်ကိုသုံးပါ။** — "X ရှိနေပါက မဖွင့်ပါနှင့်" ပါသော တိုတောင်းသောဆားကစ်များကို အကာအကွယ်

---

## ကုန်ကြမ်းအထွက်ကို ပြန်လည်ရယူပြီး ဂိတ်ကို အတည်ပြုပါ။

RTK အထွက်အား ပြင်းပြင်းထန်ထန် ချုံ့သောအခါ၊ သင်လုပ်နိုင်သည်** မူရင်းစာသားကို ပြန်လည်ရယူပါ။** အမှားရှာပြင်ခြင်း၊ စစ်ဆေးခြင်း သို့မဟုတ် ပြန်ဖွင့်ခြင်းအတွက်။

### Raw Output Recovery အလုပ်လုပ်ပုံ

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### ကုန်ကြမ်းအထွက်သိုလှောင်မှုကို ဖွင့်ခြင်း။

**တောင်းဆိုချက်** (ပေါင်းစပ်ဖွဲ့စည်းမှုတွင်-

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**ပုံသေ** : `rawOutput.enabled: false` (သိုလှောင်မှုကို သိမ်းဆည်းသည်)။

### သိုလှောင်မှုကုန်ကျစရိတ်

| တောင်းဆိုချက်                    | 1MB ထုပ်     | 10MB ထုပ်     |
| -------------------------------- | ------------ | ------------- |
| ပျမ်းမျှ ချုံ့ထားသော အထွက်နှုန်း | ~ 5KB        | ~ 5KB         |
| ကုန်ကြမ်း သိမ်းဆည်းထားသည်။       | ~ 50-500KB   | ~ 500KB-5MB   |
| 1000 requests/day နှင့်          | 50-500MB/day | 500MB-5GB/day |

> **ထောက်ခံချက်** : အကြမ်းထုတ်မှုကိုသာ ဖွင့်ပါ။** အမှားပြင်ဆင်ခြင်း အစည်းအဝေးများ** သို့မဟုတ်** နမူနာစာရင်းစစ်** အမြဲတမ်း-on မဟုတ်ဘူး။

### မူရင်းကို ပြန်လည်ရယူခြင်း။

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

ချုံ့ပြီးနောက် `pointerId` `CompressionStats.rtkRawOutputPointers[]` ဖြင့် ပြန်ပေးသည်။ function signature အတွက် `open-sse/services/compression/engines/rtk/rawOutput.ts:102` ကြည့်ပါ။

### Verify ဂိတ်

ဟိ**RTK စစ်ထုတ်မှု အတည်ပြုခြင်း။** (`open-sse/services/compression/engines/rtk/verify.ts`) ၎င်းတို့၏ `tests[]` နှင့် ပတ်သက်သည့် စစ်ထုတ်မှုများအားလုံးကို တရားဝင်စေပြီး ပြင်းထန်မှုအဆင့် 3 လုံးတွင် အပြုအမူမှန်ကန်ကြောင်း သေချာစေပါသည်။

**`runRtkFilterTests()` ခေါ်ပါ။** အတည်ပြုခြင်းကို လုပ်ဆောင်ရန်-

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**မှန်ကန်ကြောင်း သက်သေပြပါ။** :

1. စစ်ထုတ်မှုတိုင်းသည် schema validation ကို load လုပ်ပြီးဖြတ်သန်းသည်။
2. `tests[]` ဝင်ရောက်မှုတိုင်းသည် မျှော်လင့်ထားသော output ကိုထုတ်ပေးသည်။
3. `minimal` ပြင်းထန်မှုသည် လိုင်းဘတ်ဂျက် (x1.5) ကို ကျယ်စေသော်လည်း စစ်ထုတ်သည့် အဆင့်တိုင်းတွင် အကျုံးဝင်ပါသည်။
4. `aggressive` ပြင်းထန်မှုသည် အမှားအယွင်းများ၊ စမ်းသပ်မှု ကျရှုံးမှုများနှင့် အစုလိုက်ခြေရာခံများကို ထိန်းသိမ်းပေးသည်။
5. ဖိသိပ်ထားသော အထွက်သည် မူရင်းထည့်သွင်းမှုထက် ဘယ်သောအခါမှ ပိုမကြီးပါ။

- အရင်းအမြစ်- `open-sse/services/compression/engines/rtk/` (အင်ဂျင် modules အပေါင်း `filters/`)

- **စစ်ထုတ်ခြင်းကို မပေါင်းစည်းမီ ပြောင်းလဲမှု** — အမြဲတမ်းစာမေးပွဲများအောင်ကြောင်းသေချာပါစေ။
- **RTK အင်ဂျင်ကို အဆင့်မြှင့်တင်ပြီးနောက်** — schema ပြောင်းသွားနိုင်သည်။
- **အခါအားလျော်စွာ စောင့်ကြည့်စစ်ဆေးသည်။** — စမ်းသပ်ပွဲများတွင် ပျံ့လွင့်ခြင်းမှ ကာကွယ်ပေးသည်။
- **tool/command မိသားစုအသစ်ကို ထည့်သောအခါ** — filter အသစ်အလုပ်လုပ်သည်ကိုသက်သေပြသည်။

---

## ဒါကိုလည်းကြည့်ပါ။

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — အပြည့်ချုံ့ပိုက်လိုင်း ခြုံငုံသုံးသပ်ချက်
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Engine registry နှင့် built-in အင်ဂျင်များ
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — စိတ်ကြိုက်အင်ဂျင်များ၊ ဘာသာစကားထုပ်များ၊ တန်းစီထားသော ပိုက်လိုင်းများ
- အရင်းအမြစ်- `open-sse/services/compression/engines/rtk/` (အင်ဂျင် modules အပေါင်း `filters/`)
