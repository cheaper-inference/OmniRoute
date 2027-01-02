# REASONING_REPLAY (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Ճշմարտության աղբյուրը.** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute ֆիքսում է օգնական `reasoning_content` որը արտադրվում է մտածողության ռեժիմի մոդելների կողմից և թափանցիկ կերպով վերարտադրում է այն բազմակի շրջադարձային հարցումների դեպքում, երբ դա պահանջում է վերին հոսքի մատակարարը: Սա վերացնում է HTTP 400 սխալները, որոնք խիստ պրովայդերները բարձրացնում են, երբ հաճախորդի խոսակցությունների պատմությունը բացակայում է նախորդ հերթի պատճառաբանությունը:

## Ինչու Սա գոյություն ունի

Մտածողության ռեժիմի մի քանի մատակարարներ մերժում են հետագա շրջադարձը, եթե դա** Օգնականի նախորդ հաղորդագրությունը ներառում է բնօրինակ `reasoning_content`** . Վերին հոսքը վերադարձնում է 400 հաղորդագրություններով, ինչպիսիք են.

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Բայց տիպիկ հաճախորդները (Cursor, Cline, Roo Code, OpenAI SDK) հեռացնում են `reasoning_content` իրենց վերարտադրման պատմությունից: OmniRoute վերականգնում է այն սերվերի կողմի քեշից, որպեսզի այն հարցումը, որը տեսնում է հոսանքին հակառակ, համահունչ լինի: Թիվ #1628-ը ներկայացրեց հիբրիդային memory/SQLite կայունությունը, որպեսզի քեշը պահպանի գործընթացի վերագործարկումը:

## Ճարտարապետություն

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

Գրավումը տեղի է ունենում `open-sse/handlers/chatCore.ts` ում (երկու կայք, երկու `cacheReasoningFromAssistantMessage` զանգի կայքերում): Կրկնումը տեղի է ունենում `open-sse/translator/index.ts` ում սխեմայի հարկադրանքից հետո, բայց նախքան ուղարկելը:

Գործիքների կանչի գրառումները պահվում են `buildToolCallCacheKey()` ում, հարցումի շրջանակի, մատակարարի և մոդելի ամփոփում, ինչպես նաև գործիքի կանչի ID-ն, ուստի մեկ այլ API ստեղնի, նստաշրջանի կամ թիրախի կողմից օգտագործվող նույն ID-ն չի ընտրում կամ վերագրում մուտքը: Շրջանակը գալիս է `buildReasoningCacheScope()` ից՝ API ստեղնի id-ից, գումարած նիստի ստեղնը, երբ հարցումն ունի մեկ: Հետևաբար, `tool_call_id` սյունակը և վահանակը ցույց են տալիս այս ամփոփագիրը այդ գրառումների համար: Լուսանկարել և վերարտադրել երկուսն էլ օգտագործում են պահանջված provider/model նույնականացումը, նախքան կյանքի ցիկլի փոխանունները կամ ջանքերի փոփոխման նորմալացումը փոխում են վերին հոսքի մոդելը, այնպես որ երկու կողմերն էլ ստեղնավորում և վավերացնում են նույն մուտքը:

Օգնականի պարզ (ոչ գործիքային) շրջադարձերը ստեղնավորված են այլ կերպ. `buildAssistantMessageCacheKey()` մարսում է աշխատաշրջանի շրջանակը, մատակարարին և մոդելին, գումարած մինչև այդ շրջադարձը նորմալացված OpenAI ձևաչափի տառադարձումը, քանի որ DeepSeek պահանջում է _every_ նախորդ հերթի հիմնավորումը, երբ `tools` առկա է: Responses-API թիրախների համար (օրինակ `opencode-go/deepseek-v4-flash`, ուղղորդված դեպի `/responses`) վերին հոսքի մարմինը կրում է `input`, ոչ թե `messages`, այնպես որ `translateRequest()` (`open-sse/translator/index.ts`) հաղորդում է առանցքային տառադարձումը, որը մարսվել է հետ կանչի տարբերակի միջոցով, և գրավման կայքերը մարսում են այդ նույն տառադարձումը: Responses replay pass-ն աշխատում է OpenAI առանցքի վրա յուրաքանչյուր աղբյուրի ձևաչափի համար, այնպես որ Anthropic Messages հաճախորդները (Claude → OpenAI → Responses) նույնպես վերարտադրվում են:

## Պահպանման — հիբրիդային հիշողություն + SQLite

Թեժ ուղին օգտագործում է հիշողության մեջ `Map` (LRU-by-creation)՝ ապահովված SQLite աղյուսակով՝ վթարի վերականգնման և վահանակի տեսանելիության համար:

| Շերտ         | Իրականացում                                   | Նպատակը                                                                |
| ------------ | --------------------------------------------- | ---------------------------------------------------------------------- |
| Հիշողություն | `Map` ի `open-sse/services/reasoningCache.ts` | Արագ որոնումներ, վտարում է ամենահինը՝ 200 տարեկան                      |
| DB           | `reasoning_cache` սեղան (`src/lib/db/`)       | Պահպանում է վերագործարկումների ընթացքում, ապահովում է վիճակագրությունը |

Գրում է երկուսին էլ։ Սկզբում կարդում է խորհրդակցել հիշողության հետ, այնուհետև վերադառնում է DB (DB հիթերը կրկին վերականգնվում են հիշողության մեջ): DB ձախողումները ոչ ճակատագրական են — հիշողության քեշը շարունակում է սպասարկել տաք ուղին:

**Կանխադրվածներ:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Հիշողության առավելագույն մուտքերը՝ `200` (`MAX_MEMORY_ENTRIES`)
- Վտարում. ամենահին `createdAt` նախ

## Տվյալների բազայի սխեման

Միգրացիան՝ `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Ցուցանիշներ՝ `expires_at`, `provider`, `model`, `created_at`. `expires_at` պահվում է որպես Unix դարաշրջանի վայրկյաններ; SELECT շերտը նորմալացնում է ժառանգական տեքստի արժեքները `EXPIRES_AT_EPOCH_SQL` միջոցով:

## Մատակարար / մոդելի հայտնաբերում

Replay-ը միացված է, երբ `requiresReasoningReplay(provider, model)` վերադարձնում է `true`: Ֆունկցիան ստուգում է երկու ցուցակ `open-sse/services/reasoningCache.ts` ում:

**Մատակարար IDs (ճշգրիտ համընկնում, մեծատառերի նկատմամբ զգայուն).**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Մոդել ռեգեքսի նախշեր (գործերի նկատմամբ զգայուն).**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` և `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, կամընտիր `-free` վերջածանց)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking, `-nothink` տարբերակները մնում են բացառված)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Նոր խիստ provider/model ավելացումը նշանակում է կցել այս ցուցակներից մեկին և գրել միավորի թեստ՝ հաստատելով կրկնակի ներարկում: PR նկարագրությունը պետք է մեջբերի ճշգրիտ վերին հոսանքով 400 տողը, որը դրդել է փոփոխությունը:

## REST API

Քեշը բացահայտում է երկու վերջնակետ `src/app/api/cache/reasoning/route.ts` տակ: Երկուսն էլ պահանջում են կառավարման նույնականացում (`isAuthenticated` ից `@/shared/utils/apiAuth`):

| Մեթոդ  | Վերջնակետ                                                 | Նկարագրություն                                                      |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | Վիճակագրություն + էջանշված գրառումներ                               |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Զտված ցուցակ (`limit` սեղմված է `[1, 200]`)                         |
| DELETE | `/api/cache/reasoning`                                    | Մաքրել ամեն ինչ (հիշողությունը + DB) և վերականգնել hit/miss հաշվերը |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | Մաքրել միայն մեկ մատակարարի մուտքերը                                |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | Ջնջել մեկ մուտք                                                     |

**GET արձագանքման ձևը.**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Գործառնական նշումներ

- **Մաքրում:** `cleanupReasoningCache()` մաքրում է հիշողության ժամկետանց գրառումները և գործարկում `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`: Առողջության ստուգման աշխատողները պարբերաբար զանգահարում են դրան:
- **Վթարի վերականգնում.** Վերագործարկումից հետո հիշողությունը դատարկ է, սակայն DB դեռևս պահում է չսպառված գրառումները: Տրված `tool_call_id` ի առաջին որոնումը DB հարվածն է. հետագա որոնումները հիշողության հարվածներ են:
- **Թարմացման նշում.** գրառումները պահպանվել են նախքան provider/model անվանատարածքի փոփոխությունը օգտագործել նախորդ ամփոփումը և այլևս չեն համընկնում. նրանք մնում են SQLite ում մինչև իրենց 2 h TTL ժամկետը լրանա, և այնուհետև մաքրվում են:
- **Ոչ հիմնավորում, ոչ քեշ.** `cacheReasoningFromAssistantMessage` վերադարձնում է `0` երբ օգնականի հաղորդագրությունը չունի `reasoning_content` / `reasoning` դաշտ, ուստի չմտածող պատասխանները ոչինչ չեն արժենա:
- **Գրել նաև փակված է.** երկու զանգերի կայքերը `chatCore.ts` ում (չհոսքային և հոսքային) զանգում են `cacheReasoningFromAssistantMessage()` միայն այն դեպքում, երբ `requiresReasoningReplay(provider, model)` `true` — նույն պրեդիկատը, որը ստուգում է ընթերցված կողմը: Տեղադրումները, որոնք երբեք չեն դիպչում վերարտադրող մատակարարին, դադարում են վճարել գրելու, ինդեքսի թարմացման և try/catch համար յուրաքանչյուր պատճառաբանող պատասխանի համար:
- **Ոչ խիստ մատակարարներ.** Երբ `requiresReasoningReplay` `false` է, իսկ թիրախային ձևաչափը՝ OpenAI, թարգմանիչը** շերտեր** ցանկացած `reasoning_content` դաշտ ելքային հաղորդագրություններից — OpenAI Chat Completions չի ընդունում այն:
- **Qwen4-ի պատեհապաշտական պահպանում.** Qwen4-ի `preserve_thinking` լռելյայն միացված է, և NVIDIA/Inferway ընդունում է `reasoning_content`, արձագանքում է հետևողական գործիքի շրջադարձերին: Այս մոդելները պահպանում են իրական client/translated կամ գրավված հիմնավորումը OpenAI-ձևաչափի գործիքների պատմության վրա և վերարտադրում են քեշավորված մտածողությունը Claude-target գործիքի պատմության վրա, մինչդեռ `-nothink` տարբերակները մնում են բացառված, և ոչ խիստ հոսթորդները չեն ստանում սինթետիկ տեղապահեր քեշի բաց թողնման վրա որևէ թիրախային ձևաչափի համար:

## Muse Անթափանց-պատճառաբանության սեփականություն

Muse (`muse-code`) վերադարձնում է զանգահարողին կապված անթափանց պատճառաբանությունը (`encrypted_content`): Մեկ այլ հաշվի կամ հիշվող հավատարմագրով այն վերարտադրելը ձախողվում է հոսանքին հակառակ, այնպես որ հայրենի OAuth հարցումները օգտագործում են նիստի մակարդակի սեփականության իրավունքը՝ յուրաքանչյուր հարցումով ռոտացիայի փոխարեն (`src/sse/services/museSessionOwnership.ts`, ուժի մեջ է `src/sse/handlers/chat.ts` ում): Բացահայտորեն ընտրված API-բանալինների միացումները և միայն API-բանալին կազմաձևերը պահպանում են իրենց գոյություն ունեցող երթուղին առանց սեփականության այս ռեժիմի:

- Ապահովեք կայուն նստաշրջան ID յուրաքանչյուր հերթափոխում՝ `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` կամ `x-codex-session-id`; որպես այլընտրանք օգտագործեք `prompt_cache_key`, `session_id`, `conversation_id` կամ `metadata.session_id` մարմնում (այդ գերակայության կարգով): Բացակայում է կամ դատարկ IDs վերադարձնում է 400, երբ երկու կամ ավելի բնիկ OAuth հաշիվներ ակտիվ են. մեկ OAuth հաշվում պտտվելու ոչինչ չկա, ուստի նման հարցումը շարունակում է չամրացված երթուղին: Շրջանակը ներառում է զանգահարողի OmniRoute API-ստեղն ID.
- Թարմ անկախ նիստերը շրջանցվում են ակտիվ բնիկ OAuth հաշիվներում, որոնք թույլատրված են API-բանալին միացման քաղաքականության համաձայն՝ պատվիրված ID կապով: Շրջանակային ռեժիմով բաց է թողնում հաշիվները կապի սառեցման ժամանակ, տերմինալային կարգավիճակով (`banned`, `expired`, `credits_exhausted`), կամ մոդելով կողպված է պահանջվող մոդելի համար. Muse-ի հոսանքին հակառակ ձախողումները գրանցում են սառեցման և անջատիչի վիճակը, ինչպես մյուս մատակարարները: Հստակորեն հարկադրված կապը շրջանցում է շրջանաձև ռեժիմը նոր աշխատաշրջանի համար, բայց չի կարող անտեսել գոյություն ունեցող սեփականատիրոջը:
- Քանի դեռ սեփականատերը չի ստացել հաջող պատասխան, աշխատաշրջանը, որի սեփականատերը դարձել է անհասանելի, կրկին բողոքարկվում է առողջ հաշվի վրա: Առաջին հաջող պատասխանից հետո նիստը կցված է մնում այդ սեփականատիրոջը, մինչև այն անգործուն մնա 30 օր (`MUSE_SESSION_IDLE_TTL_MS`):
- Շարունակության և գործիքի արդյունքի յուրաքանչյուր հերթափոխ մնում է աշխատաշրջանի սեփականատիրոջը. կապը, հաշվի ինքնությունը և եզրակացության հավատարմագրերի ստեղծումը, նորից ստուգվում են մինչև վերին հոսքի փորձերը, ներառյալ հավատարմագրերի թարմացման կրկնությունները: Պատասխանները կանչում են IDs/item հղումներ և Զրույցի ավարտման գործիք՝ IDs զանգը պետք է գրանցված լինեն այդ նստաշրջանի և սերնդի համար:
- SQLite `key_value` գրառումները `muse_session_ownership` անվանատարածքում (`src/lib/db/museSessionOwnership.ts`) պահպանում են սեփականության իրավունքը և պտտման կուրսորը վերագործարկումների ընթացքում: Յուրաքանչյուր հայցի և մատուցված պատասխանը թարմացնում է նիստի գործունեության դրոշմը. `MUSE_SESSION_IDLE_TTL_MS` ից երկար պարապ նիստն էտվում է (սեփականատիրոջ փին, մատուցվող դրոշակ և գրանցված opaque/reference հեշեր), առավելագույնը 10 րոպեն մեկ և սահմանափակ խմբաքանակներով, ուստի դրա պատմության ավելի ուշ կրկնությունը չի փակվում որպես անհայտ սեփականատեր: Գրառումները պարունակում են կապի IDs և հաշվի ինքնության հեշեր, հավատարմագրեր, անթափանց բովանդակություն և շարունակական հղումներ, ոչ թե գաղտնիքներ կամ խոսակցությունների պատմություն: Հաճախորդները պետք է պահպանեն և ուղարկեն իրենց ամբողջական պատմությունը և անթափանց պատճառաբանությունը:
- Անհայտ կամ արտասահմանյան անթափանց պատճառաբանությունը, անհայտ կորած սեփականատերը, անհասանելի սեփականատիրոջ հաշիվը կամ գրանցված պատմությամբ սերնդափոխությունը ձախողվում է բացահայտ 4xx/503 — երբեք լուռ խաչաձև հաշվի ձախողմամբ և երբեք չհեռացված պատճառաբանությամբ:
- Հիշեցված նույն հաշվի բանալին ընդունվում է միայն այն դեպքում, երբ նիստը չի գրանցել կրկնվող պատմություն; ձայնագրված նիստերը շարունակում են փակվել մինչև թարմացումները:
- Հոսանքից դուրս գտնվող դատարկ պատասխանը (`upstream_empty_response` / `empty_response`, զանգահարողին ոչինչ չի ուղարկվում) առավելագույնը երկու անգամ փորձարկվում է նույն սեփականատիրոջ վրա՝ 0,5 վրկ հետո, ապա 1,5 վրկ (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`): Եթե բոլոր փորձերը դատարկ են, օրիգինալ 502-ը վերադարձվում է առանց սառեցման կամ անջատիչի նշագրման, այնպես որ շերտավոր պատասխանը երբեք չի արգելափակում սեփականատիրոջը:
- Բոլոր `muse-code` հարցումները շրջանցում են իմաստային քեշի ընթերցումները և գրությունները, ներառյալ հոսքային գրությունները, ուստի քեշավորված անթափանց ելքը չի կարող ձեռք բերել այլ նստաշրջանի սեփականատեր:

Հետընթաց պահակները՝ `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` և `tests/unit/chatcore-semantic-cache.test.ts`:

## Կտրված հոսքի վերսկսում հաջորդ թիրախում (միացրեք)

Combo-ն կատարում է հոսքային թիրախ, հենց որ արդյունք է տալիս, ուստի այն կտրվածքը, որը հետագայում գալիս է, օգտագործվում է հաճախորդին հասնելու համար որպես ձախողում: Կոմբինատների համար, որոնք ընտրում են, կոմբինատն ինքնին կարող է վերսկսել պատասխանը իր հաջորդ թիրախում: Սա առանձին է վերևում գտնվող հիմնավորման քեշից (այն երբեք չի գրում դրան) և `open-sse/services/streamRecovery.ts` ում նույն թիրախի վերականգնումից:

- **Միացնել՝** հատկանիշի դրոշը `COMBO_STREAM_CHECKPOINT_ENABLED` (կանխադրված** անջատված է** ) և կոմբինատներում** սեփական** config, `resumeStreamFromCheckpoint: true` գումարած ոչ դատարկ `reasoningCheckpointProviders`: Կարգավորումներ → Combo լռելյայնները երբեք չեն տալիս որևէ մեկը:
- **Շրջանակ:** հոսքային, մեկ ընտրությամբ Զրույցի ավարտման հարցում՝ պարզ տեքստային պատմությամբ (առանց գործիքների, գործիքի արդյունքների կամ մեդիայի), առանց կապակցված նստաշրջանի կամ ամրացված մոդելի, հաջորդական առաքման (առանց հեջավորման, առանց պաշտպանված առաջնահերթ թիրախի) և ավելի ուշ թիրախ, որի մատակարարը նշված է: Ցանկացած այլ բան պահպանում է այսօրվա պահվածքը: Պատասխանները, հաղորդագրությունները և Gemini մայրենի հոսքերը չեն վերսկսվում:
- **Անցակետ:** մինչ հոսքը հոսում է, յուրաքանչյուր ամբողջական իրադարձություն փոխանցվում է անփոփոխ, և դրա տեքստը և պարզ պատճառաբանությունը պահվում են հիշողության մեջ (առավելագույնը** 64 KiB** , երբեք գրանցված չէ): Ստորագրված, գաղտնագրված կամ թաքնված պատճառաբանությունը նշում է անցակետը թերի, իսկ թերի անցակետը երբեք չի փոխանցվում:
- **Կտրվածքը.** դարպասի `stream_error` շրջանակը, տրանսպորտային սխալը կամ մարմինը, որն ավարտվում է առանց տերմինալի: Այդ ձախողումը հետ է մնում այնքան ժամանակ, քանի դեռ կոմբինատը չի իմանա, թե արդյոք վերսկսումը աշխատեց: Գործիքի կանչը, մերժումը, մի քանի ընտրություն, օրինական տերմինալ, հաճախորդի անջատում կամ որևէ շրջանակ, որը համակցված չէ, ավարտում է պահանջը. հոսքը շարունակվում է անձեռնմխելի:
- **Փոխարինումը.** մեկ ուղարկում դեպի հաջորդ թվարկված թիրախը, որն ընդունում են կոմբինատի սովորական դարպասները՝ օգտագործելով ընդհանուր փորձի բյուջեի մեկ տեղամասը և առանց համակցված, ընտանեկան կամ տրանսպորտային կրկնակի փորձի: Այն ստանում է առաքված տեքստը և պատճառաբանությունը՝ որպես մեջբերված անվստահելի տվյալներ առաջատար համակարգի հաղորդագրության մեջ (հավատարմագրերի ձևով տողերը վերամշակված են) և ճշգրիտ** խարիսխ** : առաքված տեքստի վերջին 64 կոդերը: Եթե ոչ մի տեքստ չի առաքվել, փոխարինողը պարզապես պատասխանում է պատճառաբանությունից:
- **Կարը:** ամբողջ փոխարինումը կարդացվում է առաջինը (առավելագույնը** 64 KiB** և** 30 վ** կտրվածքից) և պետք է ունենա հայտնի տերմինալ (`stop` կամ `length`), գործիքի կանչ և մեկ ընտրություն: Երբ տեքստը առաքվել է, դրա առաջին նիշերը պետք է ճիշտ հավասարվեն խարիսխին (առանց Unicode-ի կամ բացատների նորմալացման); արձագանքը հանվում է մեկ անգամ: Այնուհետև հաճախորդը ստանում է միայն խարիսխից հետո բառերը, այն հոսքի նույնականացման մեջ (`id`, `model`, `created`), որը նա արդեն կարդացել է, մեկ տերմինալային հատված, փոխարինողի օգտագործման հոլովակը, եթե այն ուղարկել է, և մեկ `[DONE]`: Փոխարինողի սեփական պատճառաբանությունը չի փոխանցվում:
- **Երբ դա չի աշխատում.** ոչ թվարկված թիրախ, բացակայող խարիսխ, ձախողված կամ մեծ չափերի փոխարինում կամ թերի անցակետ: Հաճախորդը պահպանում է այն նախածանցը, որն արդեն ունի և ստանում է բնօրինակ, արդեն ախտահանված ձախողումը:
- **Նախապատվությունը:** եթե նույն թիրախի վերականգնումն արդեն լուծել է կտրվածքը, կոմբինատը չի տեսնում կտրվածք և ոչինչ չի անում: Կտրման դեպքում համակցումը կարող է վերսկսվել, համակցվածի վերսկսումը գերակայում է նույն նպատակակետի միջին հոսքի շարունակության նկատմամբ (`STREAM_RECOVERY_MIDSTREAM_ENABLED`). կոմբինատը նշում է առաքումը ներքին մարմնի դաշտով, որը հանված է մինչև վերին հոսքի հարցումը, իսկ վերին հոսքի կառավարիչը բաց է թողնում այդ շարունակությունը (կրկին փորձ, քանի դեռ որևէ ելք չի ազդի):
- **Հաշվապահություն:** Յուրաքանչյուր իրական փորձ, ներառյալ փոխարինումը, որը ոչինչ չի տալիս հաճախորդի համար, ուղարկվում է սովորական մեկ մոդելի ճանապարհով և գրանցվում որպես համակցված հարցում:

Հետընթաց պահակ՝ `tests/unit/combo-stream-checkpoint.test.ts`.

## Տես նաև

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — անջատիչներ, սառեցումներ, մոդելի արգելափակումներ
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — ախտորոշում է հոսանքին հակառակ 400s
- Աղբյուր՝ `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Միգրացիան՝ `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API երթուղի՝ `src/app/api/cache/reasoning/route.ts`
- Բնօրինակ թողարկում՝ #1628
