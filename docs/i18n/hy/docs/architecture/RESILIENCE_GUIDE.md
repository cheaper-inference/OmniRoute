# Resilience Guide (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ունի երեք հստակ, բայց կապված ճկունության մեխանիզմներ: Յուրաքանչյուրն ունի տարբեր շրջանակ և նպատակ: Պահեք դրանք առանձին՝ երթուղային վարքագիծը վրիպազերծելիս:

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Աղբյուր՝ [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Env-vs-dashboard-ի գերակայությունը ճկունության փոխարկիչների համար:** Ընտրելու ճկունությունը փոխվում է շրջակա միջավայրից սերված — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — միայն ապահովում է _default_-ը (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`): Բուլը պահպանվում էր `resilienceSettings` ում (Dashboard →** Կարգավորումներ → առաձգականություն** / `PATCH /api/resilience`, պահպանված `key_value` ում) հաղթում է env արժեքին. նորմալացումը (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) պահում է պահված բուլյանը, երբ մեկը գոյություն ունի: Նման env var-ը `true` ի սահմանելը մի տեղակայման դեպքում, որտեղ վահանակն արդեն պահպանված է `false` հետևաբար, ոչինչ չի փոխում — միացրեք անջատիչը** Կարգավորումներ → առաձգականություն** (կամ մաքրել պահված դաշտը) փոխարենը:

## 1. Մատակարարի անջատիչ

**Շրջանակ:** ամբողջ մատակարարը (օրինակ՝ `glm`, `openai`, `anthropic`):

**Նպատակը:** դադարեցրեք երթևեկությունն ուղարկել մատակարարին, որը բազմիցս ձախողվում է upstream/service մակարդակում:

**Իրականացում:**

- Հիմնական դաս՝ `src/shared/utils/circuitBreaker.ts`
- Հաղորդալարեր՝ `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Կարգավիճակ API: `GET /api/monitoring/health`
- Վերականգնել API: `POST /api/resilience/reset`
- Փաթաթաներ՝ `open-sse/services/accountFallback.ts`
- DB սեղան՝ `domain_circuit_breakers`

**Պետություններ:**

- `CLOSED` — նորմալ երթեւեկությունը թույլատրվում է
- `DEGRADED` — երթևեկությունը դեռևս թույլատրված է, բայց բարձրացված մատակարարների ձախողումները հետագծվում են. վերադառնում է `CLOSED` ՝ բավարար հաջողությունների դեպքում, վավեր կապի փորձարկման դեպքում կամ ամենաերկար `OPEN` պահումից հետո վերջին ձախողման տեսակի համար (դրա `cooldownByKind` արժեքը, այլապես `resetTimeout`, × `maxBackoffMultiplier`, առնվազն մեկ սառեցում) առանց նոր ձախողման
- `OPEN` — մատակարարը ժամանակավորապես արգելափակված է. Combo Routing-ը բաց է թողնում այն
- `HALF_OPEN` — վերակայման ժամանակն անցել է; հետաքննության հարցումը թույլատրված է

**Կարգավորելի լռելյայն (`open-sse/config/constants.ts`, ցուցադրված է Dashboard → Settings → Resilience):**

| Դասարան     | Դեգրադացված ժամը | Բացվում է ժամը | Վերակայել ժամանակի վերջը |
| ----------- | ---------------- | -------------- | ------------------------ |
| OAuth       | 5 ձախողումներ    | 8 ձախողումներ  | 60-ական թթ               |
| API-բանալին | 7 ձախողումներ    | 12 ձախողումներ | 30-ական թթ               |

`degradationThreshold` վերահսկում է, երբ մատակարարը մտնում է `DEGRADED`; `failureThreshold` վերահսկում է, երբ այն բացվում և բաց է թողնվում: `PROVIDER_PROFILES.local` (2 ձախողում / 15 վ) սահմանված է `open-sse/config/constants.ts` but-ում** դեռ միացված չէ** `getProviderCategory()` վերադարձնում է միայն `oauth` կամ `apikey`, այնպես որ տեղական մատակարարներն օգտագործում են OAuth կամ API-բանալին պրոֆիլը:

**Ուղևորության կոդերը.** միայն մատակարարի մակարդակի կարգավիճակներ `[408, 500, 502, 503, 504]`. Կատարեք NOT ուղևորություն հաշվի մակարդակի սխալների համար ( 401/403/429 — ի մեծ մասը պատկանում է սառեցմանը կամ արգելափակմանը):

**Ծույլ վերականգնում.** երբ `OPEN` ժամկետը լրանում է, `getStatus()`, `canExecute()`, `getRetryAfterMs()` թարմացնել վիճակը `HALF_OPEN` ին: Նույնը կարդում է (և հաջորդ ձախողումը) քայքայել հնացած `DEGRADED` դեպի `CLOSED`: Ֆոնային ժամանակաչափ չի պահանջվում:

---

### Միացնել գլոբալ մատակարարի զովացում (պատուհանի դարպաս)

Չորրորդ,** միանալ** շերտ (`PROVIDER_COOLDOWN_ENABLED`, լռելյայն** անջատված է** ) պահպանում է `open-sse/services/providerCooldownTracker.ts` ում ձախողված պրովայդերների խաչաձև խնդրանքների հիշողությունը, որը խորհրդակցում է համակցված թիրախային լուծմամբ, այնպես որ հաջորդական համակցված հարցումները դադարեցնում են նորից քայլել մատակարարի հետ, որը պարզապես ձախողվել է: Մատակարարի մակարդակի գրառումները հարգում են `PROVIDER_PROFILES` պատուհանի դարպասը.

| Անձնագիր   | ուղևորություններ հետո (`providerFailureThreshold`) | ներսում (`providerFailureWindowMs`) | սառչում է (`providerCooldownMs`) համար |
| ---------- | -------------------------------------------------: | ----------------------------------: | -------------------------------------: |
| OAuth      |                                               `10` |                             `15min` |                                 `5min` |
| API բանալի |                                               `15` |                             `30min` |                                `10min` |

Շեմից ցածր մատակարարը գտնվում է** ոչ** համարվում է սառեցում; հաջողությունը մաքրում է պատուհանը: Միացման մակարդակի գրառումները (`provider:connectionId`) փոխարենը պահպանում են էքսպոնենցիալ `minRetryCooldownMs → maxRetryCooldownMs` : Անտեսումներ՝ `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Հետընթաց պահակ՝ `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Միացման սառեցում

**Շրջանակ:** մեկ մատակարար connection/account/key.

**Նպատակը:** բաց թողնել մեկ վատ բանալի, մինչդեռ նույն մատակարարի մյուս կապերը շարունակում են ծառայել:

**Իրականացում:**

- Նշել անհասանելի՝ `src/sse/services/auth.ts::markAccountUnavailable()`
- Ընտրություն՝ `getProviderCredentials*` նույն ֆայլում
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Կարգավորումներ՝ `src/lib/resilience/settings.ts`

**Դաշտերը մեկ կապի համար.**

- `rateLimitedUntil` — ժամադրոշմ մինչև սառեցման ժամկետի ավարտը
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — էքսպոնենցիալ հետադարձ հաշվիչ

**Կանխադրված սառեցումներ.**

- OAuth բազան՝ 5ս
- API ստեղնի բազա՝ 3 վրկ
- API-ստեղն 429. նախընտրում է վերին հոսանքով `Retry-After`/ reset headers/parseable reset տեքստը
- Հետադարձ՝ `baseCooldownMs * 2 ** failureIndex`

**Մեկ մատակարարի կրկնակի փորձի ուշացում:** Մատակարարի մանրամասների էջն ունի ա** Կրկին փորձի հետաձգում** ընտրել (Ավտոմատ, 15 վրկ մինչև 1ժ): Այն պահպանում է `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` միջոցով): Երբ փոխարժեքի սահմանաչափի սխալը չի կրում վերին հոսանքից վեր փորձելու ակնարկ, այդ արժեքը փոխարինում է մատակարարի մասշտաբային հետքայլը և զրոյացնում `backoffLevel` 0-ի (`open-sse/services/rotationConfig.ts::overrideFor`): Առաջնահերթություն սահմանափակված սխալի համար, սկզբում ամենաբարձրը. վերևի փորձի հուշում, այնուհետև `providerSpecificData.rotationOverrides.rateLimitResetSeconds` մեկ կապի համար, այնուհետև յուրաքանչյուր մատակարարի կրկնակի փորձի հետաձգում, այնուհետև env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, ապա մասշտաբային հետաձգում: Ավտոմատը հեռացնում է դաշտը: Այն ազդում է միայն տոկոսադրույքի սահմանային պատճառի վրա, երբեք տերմինալ վիճակների վրա:

**Ներքին `Retry-After` առաստաղը մեկ մատակարարի համար:** Կամընտիր `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (ամբողջ թիվ, 1–2592000, `PATCH /api/resilience`, լռելյայն դատարկ) սահմանում է NEW ներքին սպասումը, որը գալիս է վերին հոսանքով `Retry-After` վերնագրից. connection/model սառեցումը `checkFallbackError()` ում, ներքին սպասումը կարդացվում է հոսքային և չհոսող սխալի ուղիներով (`internalRetryAfterMs`), բանալին-առողջության սառեցման դադար և Codex : Այն լուծվում է արդյունավետ պրոֆիլում որպես `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`): Կանոններ:

- Սահմանափակվում են միայն կարգավորումների պահպանումից հետո ստեղծված սպասումները. Արդեն պահված սառեցման ժամկետները լրանում են իրենց սկզբնական ժամանակին:
- Առաստաղի հավաքածուով `Retry-After` կարդացվում է խստորեն՝ դրական ամբողջ վայրկյան կամ ապագա HTTP ամսաթիվ: `60junk`, `-1`, `0`, `1.5` և ժամկետանց ժամկետները մերժվում են, և վավեր `X-RateLimit-Reset` այնուհետև դեռ գործում է իր սկզբնական տևողությամբ (այն երբեք չի սահմանվում):
- Հստակ կանոնների սառեցումները, ամենօրյա (TPD), շաբաթական և նստաշրջանի քվոտայի ուղիները, մարմնի/`RetryInfo` ակնարկները և սինթետիկ դարպասների վերափոխումը պահպանում են իրենց վերջնաժամկետները:
- Հաճախորդներին ետ ուղարկված `Retry-After` ն չի սահմանափակվում այս պարամետրով, արժեքով կամ առանց դրա, հոսքային և չհոսքային սխալների դեպքում. այն մնում է այնպես, ինչպես այն ուղարկվել է դեպի վերև՝ ենթակա է միայն `CLIENT_RETRY_AFTER_MAX_SECONDS` ին:
- Առանց արժեք ունեցող մատակարարը ճշգրտորեն պահպանում է նախկին վարքագիծը: Առանձնահատկության դրոշ չկա:

**Հակաամպրոպային երամակի պահակ.** կանխում է միաժամանակյա խափանումները սառեցման չափից ավելի երկարաձգումից կամ `backoffLevel` կրկնակի ավելացումից:

**Concurrency-limit 429s չեն բարձրանում հետընթաց սանդուղքով:** `429`, որի մարմինը հայտնում է միաժամանակության սահմանաչափ («չափազանց շատ համաժամանակյա հարցումներ», «համաժամանակյա սահմանաչափ», «զուգահեռ հարցումների սահմանաչափ», GLM `并发数过高`) նշանակում է, որ հաշիվը առողջ է, բայց զբաղված: `checkFallbackError()` վերադարձնում է պատճառը `concurrency_limited`. ձախողեք հաջորդ կապը հիմա, սառեցրեք այս մեկը ֆիքսված `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) կամ վերին հոսանքից նորից փորձելու հուշում, պահել `backoffLevel` անփոփոխ և սահմանեք `skipProviderBreaker`: Հստակ քվոտային մարմինը դեռ հաղթում է, ուստի այն մարմինը, որը նույնպես համապատասխանում է քվոտայի օրինակին, մնում է որպես քվոտայի վճիռ: Հայտնաբերում. `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; դատավճիռ՝ `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (անջատողի `FailureKind`) անփոփոխ է և դեռ կարդում է `rate_limit` այս մարմինների համար:

**Հոսքի բովանդակության տաղավարները չեն սառեցնում հաշիվը:** Երբ բովանդակության խցիկի հսկիչը (`open-sse/utils/streamHandler.ts`) հրաժարվում է հոսքից, որը ժամանակին մոդելի ելք չի ուղարկում, `markAccountUnavailable()` գրանցում է սխալը կապի վրա, բայց չի սահմանում սառեցում. խցիկը պատկանում է այդ խնդրանքին, ամենից հաճախ երկար տրամաբանական շրջադարձ՝ դեռևս ելք չկա: Օպերատորները կարող են նորից միանալ `resilienceSettings.streamStallCooldown.enabled` ով (կանխադրված `false`):

**Ընտրեք հետաձգման ազդանշան `p2c` հաշվի ընտրության համար:** Յուրաքանչյուր ուղարկված փորձ գրանցում է իր ժամանակը մինչև առաջին բայթը և արդյունքը մեկ կապի համար (և յուրաքանչյուր կապի + մոդելի համար) հիշողության շարժվող պատուհանում. վերջին 20 նմուշները 15 րոպեի ընթացքում (`open-sse/services/connectionLatencyTracker.ts`, գրանցված `safeLogEvents()` ից `src/sse/handlers/chatHelpers.ts` ից): Երբ `resilienceSettings.p2cLatency.weight` `0` բարձր է (միջակայքը 0-20, լռելյայն `0` = անջատված), `compareP2CConnections()` `src/sse/services/auth.ts` ում գումարում է մինչև `weight` միավոր զույգի յուրաքանչյուր թեկնածուին: Դրա կեսը գալիս է ուշացումից՝ որպես ավելի արագ թեկնածուի հարաբերակցությունը (երկու անգամ ավելի դանդաղ՝ ամբողջ կեսը) և կեսը՝ շարժման սխալի արագությունից: Տերմինը կիրառվում է միայն այն դեպքում, երբ երկու թեկնածուներն ունեն առնվազն 3 նմուշ, ուստի նոր հաշիվները չեն տույժի ենթարկվում, և դրա առաստաղը մնում է քվոտայով արգելափակված և քվոտայի սպառված տույժերից ցածր: Այդ կանոնը նշանակում է, որ դանդաղ հաշիվը շարունակում է հաղթանակ տանել նրա դեմ, որը երբեք չի փորձվել, ուստի չփորձվածը երբեք չի ստանում իր առաջին նմուշները: `p2cLatency.oneSidedFloorMs` (միջակայքը 0-600000, լռելյայն `0` = անջատված) ընտրում է միակողմանի համեմատություն. երբ միայն մեկ թեկնածու ունի 3 նմուշ, այն կիրառում է հետաձգման տույժը, եթե նրա միջին TTFB հատակից բարձր է, չափվում է հատակին (հատակը երկու անգամ վերցնում է ամբողջ կեսը), գումարած սխալի գործակիցը կեսը: Չդատված թեկնածուն երբեք չի պատժվում. Այն չի ավելացնում սեփական միացում. ձախողված հաշիվները դեռ կառավարվում են սառեցման, արգելափակման և անջատիչի շերտերի միջոցով: Սահմանեք այն `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ով կամ `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` միակողմանի հատակն ավելացնելու համար:

**Պատճառաբանության շրջանակները վերսկսում են բովանդակության խցիկի բյուջեն:** Պատճառաբանող մոդելը կարող է րոպեներ շարունակ մտածել իր առաջին տեսանելի նշանից առաջ. Claude հեռարձակում է `thinking_delta` շրջանակներ, որոնց մտածողության տեքստը կարող է դատարկ լինել, իսկ Responses API փոխանցում է պատճառաբանման կետերը մեկը մյուսի հետևից: `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ճանաչում է այս շրջանակները, և դիտորդը վերագործարկում է իր բյուջեն յուրաքանչյուրի վրա՝ հերթը չեղարկելու փոխարեն: Դրանք դեռևս մոդելային արդյունք չեն, ուստի այն շրջադարձը, որն ավարտվում է միայն պատճառաբանությամբ, դեռևս հաղորդվում է որպես դատարկ, իսկ շրջադարձը, որը դադարեցնում է տրամաբանությունը և ուղարկում է միայն սրտի բաբախյուն, դեռևս խափանում է պահակին:

Kiro ի երկուական `reasoningContentEvent` շրջանակները ոչ դատարկ ստորագրությամբ պահպանում են այս պատճառաբանության ակտիվությունը կատարողի միջոցով որպես դատարկ `reasoning_content` դելտա: Ստորագրությունը չի փոխանցվում։ Մետատվյալները, թերի շրջանակները և դատարկ ստորագրությունները չեն վերագործարկում բովանդակության բյուջեն. ակտիվ հոսքի անկախ ժամանակի ավարտը և հաճախորդի չեղարկումը դեռևս կիրառվում են (`open-sse/executors/kiro/reasoning.ts`):

**Տերմինալային վիճակներ (NOT cooldowns).**

- `banned` — սահմանվել է արգելված բանալի բառի / հաշվի արգելքի հայտնաբերմամբ (տես [BAN_DETECTION](../security/BAN_DETECTION.md) ): Վերևում մեկ հարցումի մերժումները (`request_rejected`, օր. Anthropic OAuth 403 «Հարցումը չի թույլատրվում») երբեք այն չեն սահմանում. դրանք հաշվվում են ըստ միացման և մոդելի և այդ մոդելը հանում են ռոտացիայից՝ `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ժ) սահմանափակումով աճող սառեցմամբ կամ սառեցնում են կապը, երբ մոդելը հայտնի չէ — `open-sse/services/requestRejectedStreak.ts`
- `expired` (անցում դեպի տերմինալ սահմանափակված կրկնություններից հետո — `EXPIRED_RETRY_MAX = 3` էքսպոնենցիալ հետընթաց — ով, որպեսզի անցողիկ OAuth սխալները կարողանան ինքնուրույն բուժվել նախքան հաշիվը ընդմիշտ ապաակտիվացնելը)
- `credits_exhausted`

Դրանք պահպանվում են այնքան ժամանակ, մինչև հավատարմագրերը փոխվեն կամ օպերատորը չվերակայի դրանք: Մի վերագրեք տերմինալային վիճակները անցողիկ սառեցման վիճակով:

**Ծույլ վերականգնում.** երբ `rateLimitedUntil` ավարտված է, կապը կրկին իրավասու է դառնում: Հաջող օգտագործման դեպքում `clearAccountError()` մաքրում է սխալի բոլոր դաշտերը:

### Միացման համար սառեցման անջատում (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` պահպանում է կապը երթևեկելի յուրաքանչյուր անցողիկ ձախողման միջոցով: Սխալը դեռ գրանցված է (`lastError`, `errorCode`), բայց.

- `buildMergedConnectionUpdate()` `src/lib/db/providers.ts` `testStatus` `unavailable` `rate_limited` `rateLimitedUntil` `backoffLevel` `stripTransientCoolingForOptOut()` `src/lib/db/providers/coolingOptOut.ts` `setConnectionRateLimitUntil()` ը ոչ-օպ է;
- Դրոշը միացնելը մաքրում է այն, ինչ արդեն պահպանվել էր, և `clearCoolingForOptedOutConnections()` վերացնում է այդպիսի շարքերը գործարկման ժամանակ.
- մոդելի արգելափակումներ (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex երեխա (codex/spark) սառեցումներ, միացման շրջանակով անջատիչ, համակցված մեկ կապի սառեցման հետագծում, հաշվի սեմաֆորի բլոկը և տոկոսադրույքի սահմանաչափի կառավարչի վերին հոսքի դադարները, բոլորը կարդում են `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2 վրկ):

Տերմինալային վիճակները (`banned`, `expired`, `credits_exhausted`, `deactivated`) դեռևս անջատում են կապը, ինչպես նաև Claude «արգելափակել լրացուցիչ օգտագործումը» ծախսի պահակը (`lastErrorSource: "extra_usage"`), որն ավելի շուտ օպերատորի քաղաքականությունն է, քան սառեցումը: Ամբողջ մատակարարի մեխանիզմները (մատակարարի անջատիչ, մատակարարի սառեցման պատուհան) չեն ազդում:

### Claude OAuth օգտագործման պատ. ավելի ցածր առաջնահերթության գոտի + նիստի սահմանաչափի վերակայում

**Շրջանակ:** մեկ Claude բաժանորդագրության (OAuth) միացում: Երկու հատկանիշներն էլ** միացում մեկ կապի համար** (Խմբագրել կապը → Claude հատվածը → `lowPriorityMode` / `autoLimitReset` `providerSpecificData` ում, երկուսն էլ լռելյայն անջատված են) և հայելային Claude Code-ի `/low-priority` և `/limit-reset` հրամանները (լարային պայմանագիրը վերցված է Claude Code 2.1.263-ից):

**Իրականացում:**

- Պետական մեքենայի + արձագանքման դասակարգում. `open-sse/services/claudeLowPriority.ts`
- Վերականգնել status/claim հաճախորդը՝ `open-sse/services/claudeLimitReset.ts`
- Կատարող կեռիկ (վերնագրի ներարկում + նույն հաշվում կրկնել). `open-sse/executors/base.ts::execute()`
- Ընդունել համառություն՝ `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Գործարկիչ.** 5-ժամյա օգտագործման պատը — a `429`, որի վերնագրերը կրում են `anthropic-ratelimit-unified-status: rejected` և, երբ հաշիվը իրավասու է, `anthropic-ratelimit-unified-slow-offer: treatment`. Այդ առաջին պատից առաջ ոչինչ չի ուղարկվում 429; պոռթկում 429-ն առանց միասնական վերնագրերի անցնում է նորմալ սառեցման ճանապարհով:

**Ավելի ցածր առաջնահերթության գոտի** (`lowPriorityMode`):

- 429 պատի վրա կատարողն ընդունում է առաջարկը և անմիջապես կրկնում է այն** նույնը** հաշիվ `anthropic-usage-limit: slow` հետ; գոտին ակտիվ է մնում մինչև հայտարարված `anthropic-ratelimit-unified-reset` (+ 60-ականների շնորհը), և այդ պատուհանում յուրաքանչյուր հարցում կրում է վերնագիրը: Ընդհատված 429-ը երբեք չի հասնում `handleChatCore`, ուստի կապը կա** ոչ** դրվում է սառեցման մեջ և չի պտտվում:
- `anthropic-ratelimit-unified-slow-status` հետագա պատասխանների դեպքում. `active` / `not_needed` պահպանել գոտին; `slot_busy` (429) կամ a `529` սպասեք սերվերի `anthropic-ratelimit-unified-slow-retry-after` (կանխադրված 20 վրկ, սեղմակ 5–600 վրկ, ± 30% ցնցում) և նորից փորձեք՝ սահմանափակված `anthropic-ratelimit-unified-slow-max-wait` ով (կանխադրված 20 րոպե, սեղմեք 1 րոպե–6 ժ) — հետո, երբ գոտին ավարտվում է և նորից թույլատրվում է 10-ով: Սպասումը հավելյալ սահմանափակվում է հարցման վերին հոսքի մեկնարկի ժամանակի դադարից (`resolveFetchStartTimeout`, լռելյայն 10 րոպե) հանած 5 վրկ լուսանցքը. առանց այդ սահմանաչափի 20 րոպե լռելյայն առավելագույն սպասումը կգերազանցի հարցումը, և քունը կդադարեցվի սպասման կեսից՝ երևալով `TimeoutError` փոխարեն հեզաճկուն `max_wait` + փոխարեն:
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-պատուհանի շրջադարձ կամ `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (որն ավարտվում է որպես `extra_usage` ցանկացած կարգավիճակի դեպքում, քանի որ վճարովի ավելցուկն այժմ ծածկում է պատը) վերջացրեք գոտին. արձագանքն այնուհետև հոսում է նորմալ սառեցման ուղի: `budget_exhausted` հիշվում է մինչև հայտարարված բյուջեի վերակայումը (≤ 8 օր):
- Պատի ստուգումն իրականացվում է կատարողի կողմից իրականացվող 400-ից հետո կրկնվող փորձերից հետո (համատեքստի խմբագրում, thinking/effort սեղմակներ, պարամետրի ավտոմատ սովորում), այնպես որ պատը 429, որը միայն այդ կրկնություններից մեկի մակերեսին է երևում, դեռևս խափանում է սառեցման ճանապարհին հասնելու փոխարեն:
- Պետությունը հիշողության մեջ է յուրաքանչյուր միացման համար (վերագործարկումն արժե մեկ լրացուցիչ պատ 429 կրկին ընդունելու համար):

**Աշխատաշրջանի սահմանաչափի վերակայում** (`autoLimitReset`, փորձել է գծից առաջ, երբ երկուսն էլ միացված են):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` բլոկ; երբ `arm: "reset"` և `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` `{ "program": "juniper_tide" }` ով (կազմակերպություն UUID `providerSpecificData.organizationUUID` ից, bootstrap fallback):
- `result: reset|not_limited` → հարցումը նորից փորձարկվում է ամբողջ արագությամբ (առանց դանդաղ վերնագրի): `already_used` / `not_offered` memoise `next_available_at` (կանխադրված մեկ շաբաթ); ցանկացած ձախողում հետ է մղվում 15 րոպեում: Վերակայումը շաբաթական մեկ անգամ է և դեռևս հաշվվում է շաբաթական սահմանաչափին:

Հետընթաց պահակներ՝ `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`:

### Ավտոմատ կիրառեք բանկային վերակայումներ

**Շրջանակ:** Codex և Claude բաժանորդային (OAuth) կապեր:** Ընդունել** `bankedResetAutoApply` կարգավորումը լռելյայնորեն անջատված է և `dry-run` ռեժիմում (Կարգավորումներ → AI → Ավտոմատ կիրառում է բանկային վերակայումներ):

**Նպատակը:** ինքնուրույն ծախսել բանկային զրոյացումները, երբ հաշիվը բախվում է օգտագործման պատին, փոխարենը սպասելու, որ օպերատորը սեղմի «Մարգել» կոճակը Մատակարարի սահմանաչափերի էջում:

| Վարկի տեսակը (`creditTypes`) | Այն, ինչ փրկագնված է                                         | Որտեղ է այն վազում                                                     |
| ---------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `codexCredits`               | Codex վերակայել վարկերը                                      | ֆոնային աշխատանք, յուրաքանչյուր 60 վրկ                                 |
| `claudeCredits`              | Claude բանկային դրամաշնորհներ (`GRANT` վարկեր)               | ֆոնային աշխատանք, յուրաքանչյուր 60 վրկ                                 |
| `claudeSessionReset`         | Claude շաբաթական նստաշրջանի սահմանաչափի վերակայում (վերևում) | հարցումի ուղին, նույն քաղաքականության միջոցով, ինչ մեկ հաշվի փոխարկիչը |

**Իրականացում:**

- Մաքուր որոշում (երկու ուղիների համար սահմանված է մեկ կանոն). `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Նախնական աշխատանք՝ `src/lib/services/bankedResetAutoApply.ts` (սկսվել է `src/instrumentation-node.ts` ում)
- Claude հարցում-ուղու դարպաս՝ `src/lib/usage/claudeSessionResetPolicy.ts`, գրանցված `setClaudeLimitResetPolicy()` միջոցով `open-sse/services/claudeLimitReset.ts`
- Պատմություն, գլխարկներ և վեբ-կապիկ՝ `src/lib/usage/bankedResetAudit.ts`
- Պատմություն API: `GET /api/settings/banked-reset-auto/history?limit=50` (կառավարման հեղինակություն)

**Որոշման կարգը** (առաջին ձախողման կանոնը գրանցված պատճառն է).

1. Առանձնահատկությունն անջատված է, վարկի տեսակն անջատված է կամ հաշիվը դուրս է (`accountScope` `all` / `selected` գումարած յուրաքանչյուր հաշվի `connections` քարտեզը):
2. Լրացուցիչ UTC ժամանակացույցից դուրս (`startHourUtc` > `endHourUtc` անցնում է կեսգիշերին):
3. Կափարիչներ վերջին 24 ժամվա ընթացքում՝ `maxPerAccountPerDay` (1), `maxPerDay` (3) և `minSpacingMinutes` (30) ցանկացած երկու մարումների միջև:
4. Գործարկիչ՝ պարսպապատ `session` կամ `weekly` պատուհան (կարդացեք `getQuotaWindowStatus().reachedThreshold` ից, ոչ թե `isAccountQuotaExhausted()`, որը հաղորդում է միայն հաշիվը յուրաքանչյուր ծախսված պատուհանի հետ կապված), կամ `expiringCreditHours` (24) սահմաններում ժամկետանց կրեդիտ այն հաշվի վրա, որն օգտագործել է առնվազն `expiringCreditMinUsedPercent` (50):
5. Բնական վերակայման պահակ. բաց թողեք, երբ 5-ժամյա պատուհանը վերակայվում է `sessionResetGuardMinutes` սահմաններում (90), կամ պարսպապատ շաբաթական պատուհանը `weeklyResetGuardHours` սահմաններում (12):
6. Շաբաթական հարկ. բաց թողեք 5-ժամյա վերականգնումը, երբ շաբաթական մնացորդը `weeklyFloorPercent` ցածր է (10):
7. `last-resort` ռեժիմ. բաց թողեք, քանի դեռ նույն մատակարարի մեկ այլ հաշվում կա առնվազն `poolHeadroomPercent` (10) երկու պատուհաններում: Ժամկետանց վարկի գործարկիչները շրջանցում են սա:
8. `dry-run` գրանցում է տող և ոչինչ չի մարում. `last-resort` և `eager` մարել:

Բաց թողնված քվոտայի տվյալները երբեք չեն ապակողպում մարումը. անհայտ վերակայման ժամանակը կամ շաբաթական օգտագործումը բաց է թողնվում:

**Claude նստաշրջանի վերակայում.** եթե ֆունկցիան անջատված է կամ `claudeSessionReset` անջատված է, յուրաքանչյուր հաշվի `autoLimitReset` անջատիչը որոշում է ճիշտ այնպես, ինչպես նախկինում: Երկուսն էլ միացված լինելու դեպքում գործառույթը փոխարինում է մեկ հաշվի փոխարկիչներին. ներգործող հաշիվը կարող է պահանջել միայն այն դեպքում, երբ քաղաքականությունը դա թույլ է տալիս, իսկ `dry-run` ռեժիմում որևէ պահանջ չի ներկայացվում:

**Անվտանգություն:** աշխատանքը մարում է առավելագույնը մեկ վարկ յուրաքանչյուր նշանի համար, որոշում է կայացնում նախքան վարկերը ցուցակագրելը (բաց թողնված հաշիվը երբեք չի ցուցակվում), օգտագործում է անգործունակության բանալիներ `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` և հետ է պահում հաշիվը ձախողված ցուցակագրումից կամ մարումից հետո 1 ժամվա ընթացքում: Ցանկացած մարման, ձախողման և չոր գործարկման որոշում գրված է `audit_log` ին (`action: "bankedReset.redeem"`, առանց նշանների կամ վարկային ID-ների); Կափարիչները հաշվվում են այդ շարքերից, այնպես որ նրանք վերապրում են վերսկսումը: Հաջող մարումները նաև գործարկում են `provider.reset_redeemed` վեբ-կեռիկը:

Հետընթաց պահակներ՝ `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`:

### Նիստի հարաբերակցությունը (#7274)

**Շրջանակ:** մեկ հաճախորդի նստաշրջան (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` վերնագիր) ամրացված է մեկ կապի վրա, համար** ցանկացած** մատակարար.

**Նպատակը:** պահեք մի քանի շրջադարձային գործակալ (Claude Code, օգնական, մաքսային գործակալներ) նույն հաշվում բոլոր հարցումների դեպքում՝ նվազեցնելով խաչաձև հաշվի համատեքստի կորուստը և կրկնվող սառը մեկնարկի 429-ները յուրաքանչյուր հաշվի նստաշրջանի վիճակ ունեցող մատակարարների վրա:

**Իրականացում:**

- TTL բանաձեւը: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Նոր կապում. `fill-first`, `priority` և `cost-optimized` ամրացրեք նոր աշխատաշրջան առաջին իրավասու հաշվին առաջնահերթության հերթականությամբ (բաց թողնելով հաշիվները դրանց համաժամանակյա սահմանաչափով), այնպես որ ավելի ցածր առաջնահերթությունները մնում են միայն ձախողման դեպքում: Հաշվի մյուս ռազմավարությունները ամրացնում են այն ամենաքիչ օգտագործված հաշվին (`startsNewSessionsOnLru()`):
- Վերնագրի արդյունահանում (ընդհանուր, ցանկացած մատակարար). `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Համառ փին աղյուսակ՝ `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Կարգավորում՝ `sessionAffinityTtlMs` (գլոբալ TTL ms-ով, `0` անջատում է) — `src/lib/db/settings.ts`: Վերանվանվել է միայն Codex-ից `codexSessionAffinityTtlMs` ից՝ միգրացիայի միջոցով `124_generic_session_affinity_ttl.sql`, որը կրում է նախկինում կազմաձևված Codex TTL որպես նոր լռելյայն:

Նախքան #7274, `resolveSessionAffinityTtlMs()` ամեն պրովայդերների համար, բացառությամբ `codex`, միացված էր `0`, ուստի TTL կարգավորումը (և նիստի վերնագրերը) որևէ այլ տեղ ազդեցություն չունեին, չնայած որ ամրացման մեխանիզմը և վերնագրի արդյունահանումը արդեն իսկ մատակարարող-ագնոստիկ էին: Ուղղումը վերացրեց վաղաժամկետ վերադարձը. TTL այժմ միատեսակ կիրառվում է յուրաքանչյուր մատակարարի համար, երբ գլոբալ մակարդակում `0` բարձր է սահմանվել:

Երեք նիստի հարակից վերնագրերը երբեք չեն ուղարկվում վերև — կատարողները զրոյից կառուցում են իրենց վերնագրերը, այլ ոչ թե հաճախորդի վերնագրերը փոխանցելու միջոցով, այնպես որ սա մնում է միայն ներքին հարաբերակցության id:

### Չեղյալ հավատարմագրումից հետո ձախողում (`revokedCredentialFailover`)

**Շրջանակ:** մեկ հաճախորդի հարցում (համակցված հարցման յուրաքանչյուր թիրախ կիսում է այն): Ընդունել; բացակայում է կամ `any-account` պահպանում է լռելյայն ձախողումը:

**Նպատակը:** երբ հաշիվը պատասխանում է չեղյալ համարվող 401 դասով (`token_invalidated`, `token_revoked`, մերժված թարմացման նշան, ապաակտիվացված հաշիվ), լռելյայն երթուղիչը կրկնում է հարցումը հաջորդ հաշվի վրա: OAuth նստատեղերի համար, որոնք կիսում են մեկ վերին հոսքի աշխատանքային տարածքը (օրինակ՝ մի քանի ChatGPT Business/Team նստատեղեր), որը կրկնում է խոսակցությունը, որը սկսվել է չեղյալ համարված նստատեղի վրա՝ նույն աշխատանքային տարածքի եղբոր կամ եղբայրների նստատեղի վրա: Օպերատորները, ովքեր նախընտրում են 401-ը, կարող են սահմանափակել կամ անջատել այդ ձախողումը:

- Կարգավորում. `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` է (կանխադրված), `other-workspace` (բաց թողնել նույն `providerSpecificData.workspaceId` ով հաշիվները, Codex արժեքը ուղարկվում է որպես `chatgpt-account-id`) կամ `none` (մատակարարի այլ հաշիվ չկա, հաճախորդը ստանում է 401): `providers` անտեսում է `mode` մեկ մատակարարի ID-ի համար: Սխեման՝ `src/shared/validation/settingsSchemas.ts`; բանաձեւը: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Կիրառում. `src/sse/handlers/chat/revokedCredentialFailover.ts` (դասակարգիչ և հարցման շրջանակի պաշտպանիչ), միացված `handleSingleModelChat` ին `src/sse/handlers/chat.ts` ում: Պաշտպանական բլոկների համակցված թիրախին լոկալ պատասխանում են `revoked_credential_failover_blocked`, հարցման շրջանակի կոդով, ուստի այն հաշիվը, որը նա երբեք չի հավաքել, չի սառեցվում:
- Փոխվում է միայն ներած պահանջի ձախողումը: Չեղարկված հաշիվը դեռևս նշվում է `markAccountUnavailable` ով և թարմացման ճանապարհով, ինչպես նախկինում, իսկ ավելի ուշ հարցումը սովորաբար ուղղվում է: Առանց աշխատանքային տարածքի id հաշիվները երբեք չեն դիտարկվում որպես համօգտագործվող հաշիվներ. օգտագործել `none` երբ դա չափազանց թույլատրելի է:

Հետընթաց պահակ՝ `tests/unit/revoked-credential-failover.test.ts`.

### Բացառիկ կառավարվող նիստերի միացման վարձակալություններ

**Շրջանակ:** մեկ ակտիվ կառավարվող HTTP client/session ունի մեկ իրավասու OmniRoute կապ:

**Նպատակը:** ապահովել երկարակյաց բացառիկ կապի սեփականություն այն հաճախորդների համար, ովքեր պահանջում են կոշտ երթուղային ցանկապատ: Սա տարբերվում է նստաշրջանի մերձեցումից, որը փափուկ շարունակականության նախապատվություն է. բացառիկ վարձակալությունը պահպանում է կյանքի ցիկլի վիճակը SQLite ում, ապահովում է ակտիվ սեփականատիրոջ և ակտիվ կապի գլոբալ եզակիությունը և մերժում է հնացած սերունդը մինչև մատակարարի առաքումը:

Հատկանիշը միանում է API ստեղնով: Կառավարվող բանալին պետք է ունենա `lease:exclusive` շրջանակ և բացահայտ ոչ դատարկ `allowedConnections` ցուցակ: Ցանկացած HTTP հաճախորդ կարող է օգտագործել կյանքի ցիկլի վերջնակետը. ոչ մի հաճախորդի անուն, օգտվող-գործակալ, մատակարար, OAuth մեթոդ կամ մոդել չի պահանջվում: Վարձակալության սեփականատերը կապ է, ոչ թե մոդել, ուստի մոդելի փոփոխությունը պահպանում է պարտադիր պայմանը, մինչդեռ կապը մնում է սովորաբար իրավասու: Սովորական մոդելի, քվոտայի, առողջության, սառեցման և թույլտվությունների ցանկի կանոնները մնում են հեղինակավոր և կարող են նույն սերունդը փոխանցել մեկ այլ անվճար իրավասու կապի:

Կյանքի ցիկլը `POST /api/v1/session-leases` է JSON գործողություններով `acquire`, `renew` և `release`: Կառավարվող եզրակացության հարցումները ներկայացնում են անթափանց `X-OmniRoute-Lease-Owner` արժեքը և ճշգրիտ `X-OmniRoute-Lease-Generation`: Սեփականատերն օգտագործում է `vlo_` որին հաջորդում են 43 base64url նիշերը. պահվում է միայն նրա SHA-256 hash-ը։ Յուրաքանչյուր վերջնական դիսպետչերական ցանկապատ նաև կապում է վավերացված API բանալին ID և ակտիվ կապը ID: Վարձակալության հսկողության վերնագրերը հեռացվում են տեղեկամատյաններից, պահվում են հարցումների նկարները և կատարողի վերնագրերից:

Եթե սովորական երթուղին ունի իրավասու կառավարվող թեկնածուներ, բայց յուրաքանչյուր ազատ թեկնածու զբաղված է օտարերկրյա ակտիվ վարձակալությամբ, OmniRoute վերադարձնում է HTTP `429`, վարձակալական հզորություն-անհասանելի ծածկագիր, սպասման հզորության վիճակ և սահմանափակ `Retry-After`, որը բխում է ամենավաղ համապատասխան ժամկետի ավարտից: Սովորական դատարկ իրավասությունը վարձակալության վեճ չէ և պահպանում է իր գոյություն ունեցող երթուղային սխալի իմաստաբանությունը:

Առնչվող մեխանիզմները մնում են առանձին.

- OAuth նստաշրջանի զբաղվածությունը գործընթացային-տեղական փափուկ բաշխումն է OAuth հաշիվների համար:
- Հաշվի սեմալիստները տրամադրում են հարցում-միաժամանակյա թույլտվություններ և ավարտվում են, երբ հարցումն ավարտվի:
- Բացառիկ կառավարվող նստաշրջանային վարձակալությունները երկարաժամկետ կյանքի ցիկլի սեփականություն են՝ սերնդի ցանկապատով:

---

## 3. Մոդելի արգելափակում

**Շրջանակ՝** provider + connection + model եռյակ։

**Կարգավիճակով որոշվող շրջանակը՝** ձախողված կարգավիճակն է որոշում, թե որ բանալիում է արգելափակումը գրվում
(`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`)։

- `429` / `403` / `402` — քվոտայի կամ իրավասության ազդանշան — արգելափակվում է **քվոտայի ընտանիքը**՝
  codex-ի դեպքում ամբողջ `codex` / `spark` շրջանակը (connection-ի յուրաքանչյուր `gpt-5*` մոդելը),
  իսկ այլ provider-ների դեպքում՝ `getQuotaScopedModelForProvider()`-ը։
- `404`-ը արգելափակում է հիմնական մոդելը (`getModelLockKey()`-ը նեղացնում է `not_found`-ը)։
- Ցանկացած այլ կարգավիճակ՝ `5xx` տրանսպորտային/սերվերի խափանումները և OmniRoute-ի՝ որակի վավերացման արդյունքում
  ստեղծված `502`-ը, արգելափակում են միայն provider/connection/model **ճշգրիտ** tuple-ը։ Մեկ մոդելի
  խափանված հոսքը հաշվի քվոտայի մասին ապացույց չէ․ այս կանոնից առաջ `codex/gpt-5.6-luna`-ի մեկ դատարկ
  պատասխանը այդ connection-ի յուրաքանչյուր `gpt-5*` մոդել հեռացնում էր երթուղավորումից 2–30 րոպեով
  (աստիճանաբար երկարացնելով), մինչդեռ դրա քվոտան չէր փոխվում։
- Կանչողի բացահայտ `scope` տարբերակը միշտ առաջնահերթ է (`Antigravity`-ն փոխանցում է `"exact"`)։

**Նպատակ՝** խուսափել ամբողջ connection-ն անջատելուց, երբ միայն մեկ մոդել է անհասանելի կամ քվոտայով սահմանափակված։

**Օրինակներ՝**

- Մեկ մոդելի քվոտայով provider-ներ, որոնք վերադարձնում են 429
- Local provider-ներ, որոնք մեկ բացակայող մոդելի համար վերադարձնում են 404
- Provider-ին հատուկ mode/model իրավասության խափանումներ (օրինակ՝ Grok mode-ներ)

**Իրականացում՝** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`։

### Մոդելի սառեցումների վահանակ (v3.8.0)

UI՝ Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Ցուցադրում է ակտիվ արգելափակումները՝ provider-ը, connection-ը, model-ը, պատճառը, expiresAt-ը։ Օպերատորները քարտից կարող են ձեռքով կրկին միացնել մոդելը։

**REST API՝**

- `GET /api/resilience/model-cooldowns` — ակտիվ արգելափակումների ցանկ
- `DELETE /api/resilience/model-cooldowns` — ձեռքով կրկին միացում։ Մարմին՝ `{provider, connection, model}`։ Auth՝ management։

### Սառեցումների կառավարիչ

UI՝ Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)։

Մեկ էջ՝ յուրաքանչյուր connection-ի համար, որը ժամանակավոր պատճառով դուրս է երթուղավորումից, այլ ոչ թե յուրաքանչյուր provider-ի էջը բացելու անհրաժեշտություն։ Այն ցուցադրում է connection-ի սառեցումները, մոդելի արգելափակումները և վերջնական վիճակները, մաքրում է դրանք ըստ connection-ի, ընտրվածների համար կամ provider-ի բոլոր connection-ների համար, և խմբագրում է առավել հաճախ կարգավորվող սառեցման կանոնները՝ `streamStallCooldown.enabled` և OAuth / API-key `connectionCooldown`-ի հիմնական սառեցումն ու backoff-ի առավելագույն քայլերի քանակը (պահպանվում է `PATCH /api/resilience`-ի միջոցով)։ Վերջնական վիճակները (`banned`, `expired`, `credits_exhausted`) ցուցադրվում են, սակայն այստեղ երբեք չեն մաքրվում։

Նույն էջի **Սխալների սառեցման կանոններ** քարտը `PATCH /api/settings`-ի միջոցով խմբագրում է օպերատորի սխալի կանոնները (`settings.providerErrorRules`) և յուրաքանչյուր provider-ի համար ընդհանուր կիրառվող լռելյայնները (`settings.providerErrorDefaults`) — դրանց համապատասխանեցման եղանակը տես §7-ի «Օպերատորի կողմից հայտարարված կանոններ» բաժնում։ Տևողություններն են՝ Default (բացահայտ սառեցում չկա), 30 րոպե, 1 ժամ, 5 ժամ, 24 ժամ կամ 1–43,200 րոպեի (30 օր) սահմաններում ընտրված արժեք։

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth՝ management)՝

- `GET /api/resilience/cooldowns[?provider=]` — կարգավիճակով, մնացած սառեցման ժամանակով, backoff-ի մակարդակով, վերջին սխալի տեսակով և մոդելի արգելափակումներով connection-ներ (առանց credential-ների)
- `POST /api/resilience/cooldowns` — մարմին՝ `{connectionIds: string[]}` կամ `{all: true, provider?}`․ վերադարձնում է `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Արգելափակման կարգավորումների UI + հաջողության նվազման վերականգնում (v3.8.23)

Մոդելի արգելափակումը միշտ միացված, կոշտ կոդավորված վարքագծից վերածվել է ամբողջությամբ կարգավորվող, ըստ ցանկության միացվող հնարավորության՝ իր սեփական կարգավորումների քարտով և ինքնավերականգնվող վերականգնման ուղով։

**Կարգավորումների քարտ՝** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`)։
Սա **տարբերվում է** վերևում նշված միայն կարդալու `ModelCooldownsCard`-ից (որը պարզապես
_ցուցադրում է_ ակտիվ արգելափակումները) — նոր քարտը _կարգավորում է պարամետրերը_։ Լռելյայն արժեքները գտնվում են `DEFAULT_MODEL_LOCKOUT_SETTINGS`-ում
(`src/lib/resilience/modelLockoutSettings.ts`)։

| Կարգավորում             | Լռելյայն արժեք                   | Նշանակություն                                                          |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------- |
| `enabled`               | `false`                          | Գլխավոր միացում — մոդելի արգելափակումը **լռելյայն անջատված է**։        |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Upstream-ի կարգավիճակներ, որոնք համարվում են մոդելի շրջանակի ձախողում։ |
| `baseCooldownMs`        | `120_000` (120 վրկ)              | Առաջին ձախողման սկզբնական արգելափակման տևողությունը։                   |
| `maxCooldownMs`         | `1_800_000` (30 րոպե)            | Երկարացված սառեցման առավելագույն սահմանը։                              |
| `maxBackoffSteps`       | `10`                             | Էքսպոնենցիալ backoff-ի առավելագույն ընդլայնման քայլերը։                |
| `useExponentialBackoff` | `true`                           | Արդյոք կրկնվող ձախողումները պետք է էքսպոնենցիալ մեծացնեն սառեցումը։    |

Կարգավորումները պահպանվում են սովորական կարգավորումների պահոցում և վավերացվում են resilience-ի կարգավորումների սխեմայի միջոցով․ քարտը սահմանափակում է `baseCooldownMs`/`maxCooldownMs` արժեքները
(`maxCooldownMs ≥ baseCooldownMs`) և `maxBackoffSteps`-ը։

**Հաջողության նվազման վերականգնում՝** վերականգնումը **միայն** ժմչփի ավարտմամբ չի կատարվում։ Առողջ
պատասխանը նվազեցնում է մոդելի ձախողումների հաշվիչը, որպեսզի վերականգնված մոդելը
միջակայքի ընթացքում դադարի աստիճանաբար երկարացնել սառեցումը (և մաքրվի)՝ նախքան իր ժամաչափի ավարտը։ Հաջող combo target-ի դեպքում `open-sse/services/combo.ts`-ը կանչում է `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), որը պահված
`failureCount`-ը **կիսում է** (`Math.floor(failureCount / 2)`)․ երբ այն հասնում է `0`-ի, արգելափակման
գրառումն ամբողջությամբ ջնջվում է։ Դրան հակառակ `recordModelLockoutFailure()`-ը
ավելացնում է հաշվիչը (և մեծացնում է սառեցումը) ընդլայնման պատուհանի ընթացքում տեղի ունեցող ձախողումների դեպքում։ Հաջողության նվազումը լրացնում է սովորական ժամաչափի ավարտին — երկու ուղիներից ցանկացածը կարող է կրկին միացնել մոդելը։

### Cross-Key Model Cooldown (միացնել, անջատել լռելյայն)

**Շրջանակ:** մատակարար + մոդելը, այդ մատակարարի յուրաքանչյուր connection/key ում:

**Նպատակը:** դադարեցնել մեկ անցողիկ հոսանքազրկման բազմապատկումը առանցքային լողավազանի չափով: Երբ մատակարարի մի քանի տարբեր ստեղներ պատասխանում են նույն մոդելին սերվերի անցողիկ սխալով, մնացած ստեղների միջով պտտելը պարզապես այրում է նույն ձախողման յուրաքանչյուր փորձը: Երբ պահակը միանում է, այն կարճ ժամանակով սառեցնում է մոդելը ALL ստեղների վրա, այնպես որ երթուղիչը անմիջապես անցնում է եղբոր կամ եղբոր մոդելի կամ թիրախի: նույն մատակարարի մյուս մոդելները մնում են իրավասու:

**Իրականացում:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), ձայնագրված `markAccountUnavailable()` ից `src/sse/services/auth.ts` ում, խորհրդակցված `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` ի կողմից `open-sse/services/accountFallback.ts` և մաքրված `clearModelLock()`, `decayModelFailureCount()` (առողջ արձագանք) և `clearAllModelLockouts()` կողմից: `scanTransientModelLock()` և combo cooldown-ի օգնականը դասակարգում են `cross_key_model_cooldown` պատճառը որպես անցողիկ կարճ համակցված կրկնակի սպասումների համար:

**Անփոփոխներ:**

- Անջատված է, եթե `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (կանխադրված `false`):
- Ուղևորություններ միայն >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ից հետո (կանխադրված `2`)** հստակ** `connectionId` s-ը ձախողվում է նույն `(provider, model)` ՝ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ում որակավորման կարգավիճակով (կանխադրված `120000`):
- Մի ստեղնը, որը բազմիցս ձախողվում է, այն երբեք չի անջատում. ձախողման պատուհանը վերականգնվում է, երբ սառեցումը միանում է:
- `429` երբեք չի հաշվվում, նույնիսկ եթե նշված է. ընդունվում են միայն անցողիկ 5xx կոդերը (կանխադրված `502,503,504`):
- Սառեցման տևողությունը `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` է (կանխադրված `45000`); ժամկետը ծույլ է, իսկ հնացած failures/entries կտրված են կարդալու և գրելու վրա՝ սահմանափակված քարտեզով, այնպես որ վիճակը չի կարող բաց թողնել հիշողությունը:
- Լրացուցիչ մատակարարի զտիչ. `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (ստորակետերով բաժանված կանոնական ID-ներ, չսահմանված = բոլոր մատակարարները):

Հետընթաց պահակ՝ `tests/unit/cross-key-model-cooldown.test.ts`.

**Վիճակ․** արգելափակումները պահվում են **հիշողության մեջ** (յուրաքանչյուր գործընթացի `Map`-երը՝ ըստ
`ModelLockoutEntry`-ի, որոնց բանալին է `provider:connectionId:model`, իսկ ճշգրիտ տիրույթի կողպեքների համար՝
`provider:connectionId:exact:model`), և չեն պահպանվում
DB-ում — վերագործարկման ժամանակ դրանք կորչում են։ _Կարգավորումները_ պահպանվում են, իսկ ակտիվ
արգելափակման _վիճակը_ ժամանակավոր է։

---

## 4. Quota-Share-ի զուգահեռության կառավարում (v3.8.36)

Բաժանորդագրային հաշիվները (GLM, MiniMax և այլն) հաճախ ընդունում են ընդամենը մոտ 1–3 զուգահեռ հարցումներ․ այդ սահմանը գերազանցելը առաջացնում է 429 սխալներ և սառեցումներ։ Սա հատկապես սուր խնդիր է **quota-share** (`qtSd/…`) կոմբինացիաների դեպքում, երբ մի քանի API բանալիներ կիսում են մեկ վերին հոսքի հաշիվ։ Երեք շերտ թույլ չեն տալիս, որ ընդհանուր հաշիվը գերբեռնվի։

### Մեկ կապի զուգահեռության սահման (`max_concurrent`)

Յուրաքանչյուր մատակարարի կապ կարող է հայտարարել `max_concurrent` վերին սահման
(`provider_connections.max_concurrent`, որը սահմանվում է կապի մոդալ պատուհանում / API-ում / DB-ում)։
Թողեք այն դատարկ՝ առանց սահմանափակման համար։ Սա ստորև նկարագրված սերիականացման շերտը կառավարող միակ կարգավորումն է․ սահմանեք այն հաշվի իրական զուգահեռության չափին համապատասխան (օրինակ՝ GLM՝ մոտ 1, MiniMax՝ մոտ 2)։

### Մոդելների զուգահեռության սահմաններ (`modelConcurrency`)

Կապը կարող է լրացուցիչ սահմանել ճշգրիտ՝ յուրաքանչյուր մոդելի զուգահեռության վերին սահմաններ իր `rateLimitOverrides` քարտեզում․

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Սահմանեք այն կապի մոդալ պատուհանում (**Rate limit overrides → Per-model
concurrency caps**, յուրաքանչյուր տողում մեկ `model=cap`) կամ
`PATCH /api/providers/[id]` միջոցով՝ նույն JSON կառուցվածքով։ Հիմնական իմաստները՝

- **Կապի ամբողջական և մոդելին հատուկ սահմաններ․** `maxConcurrent`-ը մնում է կապի ամբողջական ընդհանուր սահմանը։ Երբ երկուսն էլ կիրառելի են, երկու դարպասներն էլ ձեռք են բերվում ատոմիկորեն՝ նույն համակցված դարպասում
  (`global → provider → account → model`)․ արդյունավետ վարքագիծը որոշվում է կիրառելի առավել խիստ սահմանով։
- **Մոդելի բանալու ճշգրիտ համընկնում․** բանալին այն մոդելի տողն է, որը երթուղու որոշումից հետո փոխանցվում է կատարողին՝ սովորաբար վերին հոսքի մոդելի մաքուր նույնացուցիչը (`glm-5`), այլ ոչ թե հաճախորդի կողմից օգտագործվող `provider/model` կեղծանունը (`zai/glm-5` չի համընկնում `glm-5`-ի հետ)։ Արժեքները դրական ամբողջ թվով զուգահեռ հարցումների վերին սահմաններ են։
- **Տեղային հերթում սպասում, առանց հայտնաբերման․** ավելցուկային հարցումները տեղային հերթում սպասում են՝ օգտագործելով հերթի/ժամկետի առկա իմաստաբանությունը (տիպավորված `SEMAPHORE_TIMEOUT` /
  `SEMAPHORE_QUEUE_FULL` ընդունման սխալներ)։ OmniRoute-ը չի հայտնաբերում կամ եզրակացնում վերին հոսքի քաղաքականությունը․ այն կիրառում է օպերատորի կողմից կազմաձևված ճշգրիտ սահմանները։ Հագեցած մոդելի դարպասը երբեք չի անջատում մատակարարին և երբեք չի ստեղծում մոդելի մշտական արգելափակում․ վերին հոսքի 429/սառեցում/վերադարձի վարքագիծը շարունակում է մնալ որպես սխալների պահուստային պաշտպանություն։
- **Մեկ կապի և մեկ գործընթացի շրջանակ․** սահմանները գործում են տվյալների բազայի յուրաքանչյուր կապի համար և պահվում են հիշողության մեջ, ուստի նույն վերին հոսքի API բանալին կրկին օգտագործող երկու կապերը միմյանց հետ չեն համաձայնեցնում աշխատանքը։
- **Չկազմաձևվածը նշանակում է անփոփոխ․** քարտեզը բաց թողնելը (կամ կառավարման վահանակի դաշտը դատարկ թողնելը) որևէ մոդելի դարպաս չի ավելացնում։ Կազմաձևման օրինակ՝ առանց մատակարարի որևէ համընդհանուր սահման պնդելու․

```text
glm-5=1
glm-4.7=3
```

### Quota-share հարցումների սերիականացում

Երբ quota-share բաշխումը թիրախավորում է դրական
`max_concurrent` հայտարարած կապ, այդ **հաշվին** ուղղված զուգահեռ հարցումները սերիականացվում են մեկ կապի համար նախատեսված սեմաֆորի միջոցով (բանալին՝ `qsconn:<connectionId>`)․ ավելցուկային հարցումները **սպասում են հերթում**, այլ ոչ թե գերբեռնում հաշիվը։ Այն **fail-open** է․ գերբեռնված հերթը կամ ժամկետի լրանալը շարունակվում է առանց տեղ զբաղեցնելու և երբեք չի մերժում բաշխման ենթակա հարցումը։ Միացրեք կամ անջատեք այն՝ **Settings → Resilience → Quota-share per-connection
concurrency** բաժնում (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, լռելյայն՝ միացված)։ Առանց `max_concurrent` սահմանաչափի վարքագիծը մնում է անփոփոխ։

> Quota-share երթուղու դարպասը (`selectQuotaShareTarget`, DRR + P2C) ինքնին
> fail-open է և միայն _նվազեցնում է առաջնահերթությունը_ սահմանին հասած կապի համար․ մեկ կապից բաղկացած լողավազանի դեպքում այն չի կարող կոշտ սահմանափակում կիրառել, ուստի հենց այս սեմաֆորն է իրականում զսպում գերբեռնումը։

### Կոմբոյի սառեցմանը տեղյակ կրկնափորձ

Յուրաքանչյուր կոմբոյի ռազմավարության համար (երբ միացված է), հարցումը, որը կվերածվեր 429-ի
SHORT անցողիկ սառեցման դեպքում, սպասում է սառեցման ավարտին և կրկին բաշխվում է՝ 429-ը վերադարձնելու փոխարեն։ Սա ընդգրկում է Gemini-ի դասի TPM/RPM պատուհանները (~60 վրկ retry-after) բազմամոդել կոմբինացիաների դեպքում, օրինակ՝ երբ 2 մոդելից բաղկացած կոմբոյի երկու թիրախներն էլ հասնում են յուրաքանչյուր մոդելի համար սահմանված արագության սահմանին։ Սահմանափակվում է `comboCooldownWait`-ով (`enabled`, `maxWaitMs`, `maxAttempts`,
`budgetMs`)՝ **Settings → Resilience** բաժնում։ Այն երբեք չի սպասում
`quota_exhausted`-ի (կեսգիշերին բացվող արգելափակում) կամ auth/չգտնվելու պատճառների դեպքում։ Երբ սահմանված է `comboTimeoutMs`, իսկ սպասումը չի կարող ավարտվել այդ վերջնաժամկետից առաջ, այն չի սկսվում (#18998)․ կոմբոն անմիջապես պատասխանում է իր վերջնական պատասխանով՝ `COMBO_TIMEOUT` 504-ի փոխարեն։

Կոմբոն կարող է հրաժարվել այս վարքագծից՝ `config.comboCooldownWaitEnabled: false` կարգավորմամբ։ Միայն բառացի
`false`-ն է անջատում այս համօգտագործվող կոմբոյի սպասումները (բաշխումից հետո սառեցում և բաշխումից առաջ բաց շղթայի/մոդելի արգելափակման սպասումներ) և դրանց սպասման բյուջեի ժամկետի ստորին սահմանի ընդլայնումը։ Բացակայությունը կամ `true`-ը պահպանում է գլոբալ քաղաքականությունը․ `true`-ը չի կարող միացնել գլոբալորեն անջատված սպասումը։ Բացահայտ `targetTimeoutMs`-ը դեռևս գերակա է։ Այս հրաժարումը չի փոխում native-Codex-ի հերթի կապակցման առանձին, բաշխումից առաջ կատարվող սպասումը։

Նույն դարպասը ներառում է նաև բաշխումից առաջ կատարվող դեպքը (#16319)․ երբ կոմբոյի յուրաքանչյուր թիրախ բաց է թողնվում՝ նախքան որևէ փորձ կատարելը, քանի որ դրա մոդելը գտնվում է կարճատև անցողիկ արգելափակման մեջ, զրոյական փորձերի ուղին սպասում է արգելափակման ավարտին նույն սահմանների ներքո և կրկին բաշխում է՝ առանց ակնարկից զուրկ
`503 ALL_TARGETS_SKIPPED` պատասխանելու։ Երբ սպասում չի թույլատրվում (սահմանը, փորձերի կամ բյուջեի սահմանը սպառված է, կամ գործառույթն անջատված է), վերջնական պատասխանը վերածվում է
`429 rate_limit_error`-ի՝ կրելով ամենավաղ անցողիկ արգելափակման ավարտից ստացված
`retry_after` / `reset_at` արժեքները․ quota, auth և չգտնվելու արգելափակումները պահպանում են առանց ակնարկի 503-ը։

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Հարցումների հերթի ընդունման կառավարում (v3.8.49 · issue #6593)

**Շրջանակ**. լոկալ per-provider+connection rate-limit հերթը (`open-sse/services/rateLimitManager.ts`,
հիմնված Bottleneck-ի վրա), վերը նշված երեք մեխանիզմներից մեկ շերտ ներքև։

**`maxWaitMs`-ը սահմանափակում է հերթի սպասումը. `executionMaxWaitMs`-ը՝ կատարմանը։**
Այս երկուսը դիտավորյալ առանձին են, և ոչ մեկը մյուսին չի սնուցում։

`resilienceSettings.requestQueue.maxWaitMs`-ը **հերթի սպասման բյուջեն** է. այն
ծածկում է մատակարարի սլոտի սպասումը և հետո QUEUED վիճակում մնալը, և դրա
ժամաչափը մաքրվում է հենց այն պահին, երբ job-ը լքում է QUEUED վիճակը և սկսում
կատարվել (`rateLimitManager.ts`, `wrappedFn`)։ Այն գերազանցող հարցումը երբեք
չի հասնում upstream-ին։ Լռելյայն 30000ms, տրամադրվում է
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`-ի կողմից `src/lib/resilience/settings.ts`-ում
և ամրագրված է
`tests/unit/ratelimit-admission-control-6593.test.ts`-ով, այնպես որ դրա փոփոխությունը
կդարձնի այդ թեստը կարմիր՝ այն փոխարեն, որ լուռ թողնի այս պարբերությունը հնացած։

`resilienceSettings.requestQueue.executionMaxWaitMs`-ը այն է, ինչ Bottleneck-ը
ստանում է որպես job-ի `expiration`, որի ժամաչափը մեկնարկում է միայն dispatch-ից
հետո։ Դա եզրափակիչ ապահովագրական սահմանափակում է այն կատարողների համար, որոնք
չունեն իրենց սեփական upstream timeout-ը, և այն բարձրացվում է մինչև կատարողի
սեփական fetch-մեկնարկի timeout-ը, երբ վերջինս ավելի երկար է, այնպես որ այն չի
կարող կտրել առողջ in-flight պատասխանը։ Լռելյայն 600000ms (10 րոպե)։

Հերթի բյուջեն `expiration`-ին փոխանցելն է հենց այն, ինչ նախկինում կիսատ էր
սպանում ոչ ինկրեմենտալ gateway-ները. դրանք օրինականորեն աշխատում են րոպեներ
շարունակ մինչև առաջին բայթերը, և սա է պատճառը, որ expiration-ը երևում է որպես
`code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), մինչ հերթի բյուջեն կրում է
հերթի-timeout կոդը։ Դրանցից յուրաքանչյուրը վերասահմանեք
`RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) փոփոխականների կամ
վահանակի միջոցով (**Կարգավորումներ → Դիմացկունություն**)։ Երկուսն էլ նորմալացման
ժամանակ սեղմվում են 1ms–24h միջակայքի մեջ։

**Գերակայությունը երկուսի համար էլ.** env փոփոխականը միայն _լռելյայն_ արժեք է
տրամադրում։ `resilienceSettings.requestQueue`-ում պահպանված արժեքը (վահանակ /
API patch, պահվում է `key_value`-ում) գերակշռում է դրան, իսկ per-connection
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs`-ը գերակշռում է վերջինիս։
Ուստի env փոփոխականը սահմանելը այն տեղակայման վրա, որն արդեն ունի պահպանված
արժեք, ոչինչ չի փոխում. փոխարենը մաքրեք կամ թարմացրեք պահպանված կարգավորումը։

Հերթում մնալը սահմանափակված է `maxWaitMs`-ով. ստորև նկարագրված `maxQueueDepth`-ը
սահմանափակում է, թե քանի կանչող կարող է միաժամանակ հերթում գտնվել։

**Պատասխանի մարմնում նշված կրկնփորձեր. տեմպակարգավորումը ընդդեմ կողպման։**
429 պատասխանի մարմինը կարող է նշել իր սեփական սպասումը (Gemini
`RetryInfo.retryDelay`, "retry after Ns" տեքստ), որը կարդում է
`updateFromResponseBody`-ն։ Կապի `maxWaitMs`-ի մեջ տեղավորվող սպասումը
տեմպակարգավորում է. լիմիտերը այդքան ժամանակով դատարկում է իր պահուստը, և
հերթում գտնվող կանչերը dispatch են արվում, երբ այն կրկին լրանա։
`maxWaitMs`-ից երկար սպասումը այն բանը չէ, որը հերթը կարող է նստած սպասել.
Gemini-ն սպառված օրական քվոտային պատասխանում է `retryDelay: "86399s"`-ով։
Վերակառուցված 429-ի վրա փոխանցված `Retry-After`-ը (#16528) արդեն ստիպում է
fallback շարժիչին կողպել մոդելը այդ պատուհանի համար, բայց լիմիտերը դրա համար էլ
դադարեցնելը դեռ կկանգնեցներ ցանկացած կանչ, որը բանալուն հասնում է վաղ
(օրինակ, դիմացկունության զրոյացումից հետո), ամբողջ `maxWaitMs` ժամանակով։ Երբ նման
սպասումը գալիս է տիպավորված Google `RetryInfo` մանրամասնությունից
(`google_rpc_retry_info` ծագումնաբանությունը) և բանալու լիմիտերն արդեն
սահմանափակված է մոդելով (տես `getLimiterKey`), 429-ը դրա փոխարեն դառնում է
մոդելի կողպում այդ կապի վրա (`lockModelForLongBodyRetry`
`open-sse/services/rateLimitManager/bodyRetryPause.ts`-ում, առավելագույնը 24 ժամ),
և լիմիտերը մնում է չդադարեցված։ Հաշվի ընտրությունը բաց է թողնում այդ
կողպումը `isModelLocked()`-ի միջոցով, և նույնն անում է նաև combo նախա-dispatch
դարպասը կապին ամրացված թիրախների համար։ Antigravity-ի վրա, որի լիմիտերը ըստ
քվոտայի ընտանիքի է, կողպումը ճշգրիտ մոդելի վրա է, ինչպես նրա մյուս քվոտայի
կողպումները։ Հաճախորդի խնդրած անունը նույնպես կողպվում է, երբ alias-ը լուծել է
այն այդ մոդելի, քանի որ այդ ստուգումները օգտագործում են խնդրած անունը. այն
կողպվում է ճշգրտորեն (`lockExactModel`), այնպես որ alias-ը, որը հատում է
antigravity քվոտայի ընտանիք կամ codex տիրույթ, երբեք չի կողպում իր սեփականը։
Արձակ ակնարկը, չտիպավորված `retryDelay`-ը կամ ամբողջ կապի կիսած լիմիտերը
պահպանում են դադարը։ Երբ լիմիտերը, որը 429 ուղին հենց նոր վերակառուցեց,
իսկապես դադարում է, կանչողը, որի հերթի մնացած ժամանակն ավարտվում է դադարից
առաջ, անմիջապես մերժվում է հերթի-timeout կոդով (`checkLimiterPause`)՝ այն
փոխարեն, որ սպասի այդ ժամանակի լրանալուն. գրանցված ավարտը ամրացվում է նախքան
լիմիտերի կառուցումը, որտեղ Bottleneck-ը մեկնարկում է իր թարմացման ժամացույցը,
և պահուստի ցանկացած հետագա փոփոխություն մոռանում է այն։ Ծածկված է
`tests/unit/rate-limit-long-body-retry-lockout.test.ts`-ով և
`tests/unit/rate-limit-body-retry-pause.test.ts`-ով։

**`maxQueueDepth` — opt-in ընդունման սահման (նոր)։**
`resilienceSettings.requestQueue.maxQueueDepth`-ը սահմանափակում է, թե քանի
հարցում կարող է միաժամանակ հերթում մնալ (դեռ չdispatch-ված) մեկ
provider+connection-ի համար։ Երբ հերթն արդեն պարունակում է `maxQueueDepth`
հարցում, նոր հարցումը արագ մերժվում է տիպավորված `code: "RATE_LIMIT_QUEUE_FULL"`
սխալով **նախքան** `limiter.schedule()`-ին հասնելը, այնպես որ մերժումը էժան է
և տեղի է ունենում այդ հարցման համար նախատեսված ցանկացած downstream
prompt-սեղմման / թարգմանության աշխատանքից առաջ։ Լռելյայն `0` = անջատված,
պահպանելով գոյություն ունեցող անսահմանափակ հերթի վարքագիծը. սահմանափակված է
0–100000։ Վերասահմանեք `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) կամ
`resilienceSettings.requestQueue.maxQueueDepth` (վահանակ/API patch) միջոցով։

Ընդունման ստուգումն ինքը մաքուր ֆունկցիա է
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), այնպես
որ այն հնարավոր է միավոր-թեստավորել առանց իրական Bottleneck լիմիտերի։

> #6593-ը բացած RFC-ն նաև առաջարկել էր `bypassCompressionOnRateLimit`
> դրոշակ։ Այս պահոցի `open-sse/services/compression/` pipeline-ը
> ելքային LLM հարցման վրա prompt/context սեղմումն է (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` բլոկի մոտ),
> ոչ թե HTTP պատասխանի սեղմումը սինթեզված 429 մարմինների վրա — բառացի
> bypass դրոշակի համար համապատասխան կոդային ուղի գոյություն չունի։ Այդ
> prompt-սեղմման քայլը ներկայումս նաև կատարվում է հարցման pipeline-ում
> `withRateLimit()`-ից _առաջ_, ուստի հերթի լրացման պատճառով մերժման դեպքում
> այն բաց թողնելու համար վերադասավորումը առանձին, ավելի մեծ փոփոխություն է,
> քան այս issue-ի շրջանակը. այն դիտավորյալ **չի** իրականացվել այստեղ և
> թողնվել է որպես հետագա աշխատանք, եթե CPU-ի խնայողության օգուտը արժե
> վերադասավորման ռիսկին։

### Rate-Limit-ի ավտոմատ միացման անվտանգության ցանց և կապի պաշտպանություն (`rateLimitProtection`)

**Ավտոմատ միացման անվտանգության ցանց** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, լռելյայն `true`):
Լռելյայնորեն OmniRoute-ն ավտոմատ կերպով միացնում է rate-limit հերթի պաշտպանությունը բոլոր ակտիվ API-key պրովայդերների կապերի համար (`getProviderCategory(provider) === "apikey"`)։ Սա ապահովում է, որ rate-limit-ի նկատմամբ զգայուն upstream API բանալիներին ուղղված մուտքային հարցումները հերթագրվեն և սահմանափակվեն Bottleneck-ի միջոցով, այլ ոչ թե կտրուկ հոսքով հանգեցնեն upstream 429 սխալների։ Անվտանգության ցանցը կարող է վերասահմանվել `RATE_LIMIT_AUTO_ENABLE` միջավայրի փոփոխականի միջոցով (`false`/`0`/`off` անջատում է, `true`/`1`/`on` հարկադրաբար միացնում է), որը գերակշռում է dashboard-ում պահպանված կարգավորման նկատմամբ (**Կարգավորումներ → Դիմադրողականություն** / `PATCH /api/resilience`)։

**Յուրաքանչյուր կապի `rateLimitProtection`-ի սեմանտիկան.**
Յուրաքանչյուր կապի rate-limit պաշտպանությունը հետևվում է պրովայդերի կապերի `rateLimitProtection` բուլյան դաշտի միջոցով (պահպանվում է որպես `rate_limit_protection` SQLite-ում).

- **Հստակ միացված (`rateLimitProtection === true`)**: Rate-limit պաշտպանությունը հստակ միացված է այս կապի համար՝ անկախ պրովայդերի կատեգորիայից կամ այն հանգամանքից, թե արդյոք ավտոմատ միացման անվտանգության ցանցը միացված է։
- **Հստակ անջատված (`rateLimitProtection === false`)**: Անջատում է հստակ պաշտպանությունը, բայց **չի** դուրս բերում ակտիվ API-key կապը գլոբալ ավտոմատ միացման անվտանգության ցանցից։ `reconcileEnabledConnections`-ում (`open-sse/services/rateLimitManager.ts`) `false`-ը և `undefined`-ը համարժեք են. միայն `rateLimitProtection === true`-ն է դիտարկվում որպես հստակ վերասահմանում։ Եթե `rateLimitProtection`-ը `false` է (կամ սահմանված չէ), ակտիվ API-key կապը դեռևս համապատասխանում է ավտոմատ միացման պայմանին և մնում է rate-limit պաշտպանված։
- **Յուրաքանչյուր կապի opt-out չկա**: Օպերատորը ներկայումս չի կարող արտահայտել «այս մեկ ակտիվ API-key կապը պետք է աշխատի առանց rate-limit հերթի պաշտպանության», միաժամանակ պահպանելով ավտոմատ միացումն ակտիվ մյուսների համար։ API-key կապերը ամբողջությամբ առանց rate-limit հերթերի աշխատեցնելու համար անվտանգության ցանցը պետք է անջատվի գլոբալ կերպով (`RATE_LIMIT_AUTO_ENABLE=false` կամ `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)։

**Աջակցվող գրառման ուղիներ.**

- **`POST /api/rate-limits`**: Կապի համար `rateLimitProtection`-ը փոխարկելու աջակցվող կառավարման գրառման ուղին (`{ connectionId: string, enabled: boolean }`)։ Սա `enabled: true`-ով կանչելը միացնում է հստակ պաշտպանությունը. `enabled: false`-ով կանչելը հեռացնում է հստակ պաշտպանությունը (թեև ակտիվ API-key կապերը մնում են գլոբալ անվտանգության ցանցի ծածկույթի տակ, եթե ավտոմատ միացումը միացված է)։
- **`PUT /api/providers/[id]`**: Դիտավորյալ **չի** ընդունում կամ փոխարկում `rateLimitProtection`-ը (#11278)։ Պրովայդերի կապի մետատվյալների թարմացումը `PUT /api/providers/[id]`-ի միջոցով երբեք չի փոխի պահպանված rate-limit պաշտպանության վիճակը։

---

## 6. Դանդաղ հոսքի թողունակության պահակ (#9709)

Ընտրովի `resilienceSettings.streamRecovery.throughputWatchdog` պահակը հայտնաբերում է հոսանքին հակառակ, որը դեռևս ուղարկում է կտորներ, բայց արտադրում է օգնականի ելք՝ կազմաձևված օգտակար արդյունքի արագությունից ցածր: Այն միտումնավոր տարբերվում է պարապ ժամանակի դադարից. սրտի զարկերը և մետատվյալները չեն վերակայում ոչ ժմչփը և չեն համարվում առաջընթաց: Այն նաև տարբերվում է ծանր փորձի վերջնաժամկետից (#9153), որը մնում է անվտանգության բացարձակ առաստաղ՝ անկախ արտադրանքի որակից:

Դիտորդը պահանջում է տաքացման շրջան, որին հաջորդում է ամբողջական պտտվող պատուհանը, նախքան այն կարող է ընդհատվել: Այն հաշվում է տեքստային դելտաները Զրույցի ավարտից և պատասխաններից API ելքային իրադարձություններից (պահպանողական UTF-8 բայթ վստահված անձ), անտեսում է միայն օգտագործման և դատարկ իրադարձությունները և դադարեցնում է դատողությունը, երբ գործիքային զանգի կամ պատճառաբանման իրադարձությունները թռիչքի ընթացքում են: Այն անջատված է լռելյայնորեն և կարող է միացված լինել `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ով (այդ env արժեքը ցույց է տալիս միայն լռելյայն — պահպանված `resilienceSettings.streamRecovery.throughputWatchdog.enabled` բուլյան հաղթում է. տե՛ս env-vs-dashboard-ի գերակայության նշումը այս ուղեցույցի վերևում); պատուհանը, տաքացումը, նվազագույն արագությունը և նվազագույն չափելի արդյունքը սահմանափակված են առաձգականության նորմալացման կարգավորումների շերտով:

Երբ միացված է, հսկիչ շան ընդհատումը կիրառվում է միայն վերին հոսքի ակտիվ փորձի համար: Նախքան հաճախորդի տեսանելի բայթերը, գոյություն ունեցող նույն հաշվի վաղ վերականգնման ուղին կարող է նորից բացել փորձը: Կատարելուց հետո հոսքը երբեք կուրորեն չի վերարտադրվում. միայն գոյություն ունեցող անվտանգ միջին հոսքի շարունակական պայմանագիրը կարող է կարել վերջածանց: Վերջնականացումը մնում է միանվագ, ուստի օգտագործման հաշվառումը և սեմաֆորի թողարկումը կրկնօրինակված չեն:

---

## 7. Վերևի հոսքի կարգավիճակի վերահաստատում (սխալ ներկայացված քվոտայի սխալներ)

**Շրջանակը․** մեկ վերևի հոսքի դարպաս, որը ժամանակավոր քվոտայի սպառումը հաղորդում է սխալ HTTP կարգավիճակով։

**Նպատակը․** ուղղել մոլորեցնող կարգավիճակը դասակարգումից ԱՌԱՋ, որպեսզի ներքևի հոսքի սպառողները (fallback engine-ը, combo aggregation-ը, հաճախորդին ուղղված պատասխանը) տեսնեն ձախողման իրական՝ կրկին փորձելու ենթակա բնույթը։

Որոշ դարպասներ ԺԱՄԱՆԱԿԱՎՈՐ քվոտայի սպառումն ազդանշանում են չկրկնվող HTTP
կարգավիճակով։ `agentrouter.org`-ը ստանդարտ `429`-ի փոխարեն վերադարձնում է `403`
(երբեմն՝ `400`)՝ չինարեն մարմնով
(`用户额度不足` / `额度不足`)։ Claude
Code-ի նման հաճախորդները `403`-ը համարում են մշտական սխալ և ընդհատում են սեսիան, իսկ առանց ուղղման
fallback engine-ը դա կդասակարգեր որպես `AUTH_ERROR`, ոչ թե որպես քվոտայի
իրադարձություն։

**Իրականացումը․**

- Registry + matcher. `open-sse/config/upstreamStatusRestatement.ts` — կանոնների ցանկ յուրաքանչյուր մատակարարի համար (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), որը համընկնում է `applyStatusRestatement()` միջոցով:
- Կանչման կետը․ `open-sse/handlers/chatCore.ts`-ի
  `providerFailure:` բլոկը (մոտավորապես 3654-րդ տողում), անմիջապես այն բանից հետո, երբ
  `parseUpstreamError()`-ը վերլուծում է սխալ HTTP կարգավիճակով վերևի հոսքի
  պատասխանը (`!providerResponse.ok`), և նախքան որևէ դասակարգման գործարկվելը, որպեսզի
  բոլոր ներքևի հոսքի սպառողները տեսնեն ուղղված կարգավիճակը։ `200` SSE հոսքի ներսում
  ներառված սխալները անցնում են առանձին, ավելի ուշ հոսքի վերլուծության ուղով և
  այսօր **չեն** ընդգրկվում այս hook-ի կողմից — սա հայտնի սահմանափակում է, որը դեռ
  անհրաժեշտ չէ agentrouter-ի սխալ կարգավիճակի համար (այն ի հայտ է գալիս որպես
  սխալ HTTP կարգավիճակ)։
- Կրկնափորձի իրավունակությունը․ `429`-ը ներառված է
  `RETRY_AFTER_ELIGIBLE_STATUSES`-ում
  (`open-sse/services/combo/unavailableRetryGate.ts`), ուստի վերահաստատված սխալը
  ստանում է իրական կրկնափորձի ժամանակային պատուհան՝ որպես փակուղային `403`
  չներկայանալու փոխարեն։
- Սինթետիկ `60s` `defaultRetryAfterMs`-ը (`upstreamStatusRestatement.ts`)
  միայն այն արժեքն է, որը վերահաստատված պատասխանը հաղորդում է **հաճախորդին**․
  այն ինքնին կապի ներքին սառեցման/արգելափակման տևողությունը չէ — դա որոշվում է
  առանձին՝ այն մեխանիզմով, որն իրականում մշակում է վերահաստատված սխալը
  (Connection Cooldown-ի աստիճանաբար աճող backoff-ը, §2, API-key
  մատակարարների համար բազային `3s` արժեքով, կամ Model Lockout-ը, §3, ըստ մոդելի քվոտա
  ունեցող մատակարարների, օրինակ՝ agentrouter-ի համար)։ Router-ը կարող է ներքին
  կրկնափորձի համար իրավունակ դառնալ ավելի շուտ, քան հաճախորդին հայտարարված 60s
  պատուհանի ավարտը — սա դիտավորյալ պահուստային ժամանակ է, ոչ թե սխալ։

Մշտական սխալները (agentrouter-ի `无权访问模型` — այս մոդելին հասանելիություն չկա)
ԵՐԲԵՔ չեն վերահաստատվում․ `excludeMarkers`-ը արգելափակում է կանոնը նույնիսկ այն
դեպքում, երբ `textMarkers`-ը համընկնում է, ուստի սխալը պահպանում է իր սկզբնական
կարգավիճակը, և այն երբեք կրկին չի փորձարկվում։ Համապատասխան մատակարարի դասակարգման կանոնը
(`agentrouter-model-access-denied`-ը `open-sse/config/providerErrorRules.ts`-ում՝
`reason: "auth_error"`, `scope: "model"`, հայտարարված `6h` բազային սառեցմամբ) մշակվում է
`checkFallbackError`-ի կողմից (`open-sse/services/accountFallback.ts`)
՝ նախքան ընդհանուր apikey կատեգորիայի `FORBIDDEN` վաղ վերադարձը․ այն պայմանավորված է
`honorsRuleLockScope(provider)`-ով (#10334 — ներկայում բացառապես agentrouter-ի համար՝
`providerErrorRules.ts`-ի `HONORS_RULE_LOCK_SCOPE_PROVIDERS` թույլատրելի ցանկի միջոցով)։
Կանոնի հայտարարված 6h սառեցումը փոխանցվում է որպես
`fallbackResult.baseCooldownMs`, սակայն այն դեռ օգտագործում է առկա՝ ըստ մոդելի քվոտայի
արգելափակման ուղին (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, որը #10334-ի կողմից չի փոխվել՝ բացառությամբ սառեցման
աղբյուրի)․ այն սահմանափակվում է օպերատորի
`mlSettings.maxCooldownMs` արժեքով (կանխադրված՝ `1_800_000ms` / 30 րոպե), ինչպես
մոդելի ցանկացած այլ արգելափակում, իսկ _պահպանվող արգելափակման պատճառը_ մնում է
նախապես կոշտ կոդավորված `"forbidden"` արժեքը, ոչ թե կանոնի `"auth_error"`-ը — ամբողջ
շղթայով հաշվի է առնվում միայն սառեցման տևողությունը, ոչ թե պատճառի տողը։ Կապն ինքնին
մնում է ակտիվ, իսկ նույն կապի մյուս մոդելները չեն ազդվում։

Վերահաստատված քվոտայի սխալները (`额度不足`) արտադրական միջավայրում հասնում են մատակարարի
կանոնին (`agentrouter-user-quota-exhausted`՝ `reason: "quota_exhausted"`, `scope:
"connection"`, առանց սեփական հայտարարված սառեցման — կիրառվում է persistence layer-ի
scaled backoff-ի կանխադրված արժեքը)։ #10334-ից ի վեր `scope`-ը
`ProviderErrorRuleMatch`-ում սպառվում է ամբողջ շղթայով, սակայն **միայն**
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` թույլատրելի ցանկում գտնվող մատակարարների համար
(`providerErrorRules.ts` — այսօր միայն `"agentrouter"`-ը՝
`honorsRuleLockScope()`-ի միջոցով)։ Մյուս բոլոր մատակարարների համար `scope`-ը մնում է
տեղեկատվական՝ ճիշտ այնպես, ինչպես #10334-ից առաջ։ `checkFallbackError`-ը համադրված
կանոնի scope-ը ներկայացնում է որպես `fallbackResult.ruleScope`։
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ընդհանուր պաշտպանիչ ստուգումն է, որը հաստատում է, որ
`ruleScope`-ը իսկապես անվտանգ է որպես կապի ամբողջական, ինքնավերականգնվող ազդանշան
հարգելու համար (scope `"connection"`, reason `quota_exhausted`, երբեք
`permanent`, երբեք `creditsExhausted` — պաշտպանություն ապագա այնպիսի կանոնի
համադրումից, որը scope `"connection"`-ը կզուգակցի հաշվի մշտական վիճակի հետ)։ Այն
կանչվում է երկու սպառողի կողմից․

- **Համառություն** (`markAccountUnavailable()`, `src/sse/services/auth.ts`)՝ անցնելու մատակարարի մեջ ընկնելու փոխարեն** յուրաքանչյուր մոդելի համար** lockout ճյուղ (գործակալը `passthroughModels: true` → `hasPerModelQuota()` վերադարձնում է `true`), այն կիրառում է a** կապի ժամանակավոր սառեցում** — `testStatus: "unavailable"` + `rateLimitedUntil`, երբեք տերմինալային կարգավիճակ (`credits_exhausted`/`banned`/`expired`) —, այնպես որ կապը ինքնավերականգնվում է սառեցման ավարտից հետո՝ ձեռքով հավատարմագրերի վերակայում պահանջելու փոխարեն: Բաց է թողնվել `disableCooling: true` հետ միացումների համար (#2997). այդ անջատումը նույնպես բաց է թողնում յուրաքանչյուր մոդելի կողպումը, այնպես որ կապը մնում է երթևեկելի (տե՛ս ստորև «Ամեն միացման սառեցման անջատում»):
- **Նույն խնդրանքով համակցված երթուղում** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`). նույն պահակը նշում է կապը հիշողության մեջ `exhaustedConnections` հավաքածուի մեջ, ստեղնավորված `${provider}:${connectionId}`: Սա բաց է թողնում մնացյալ ՆՈՒՅՆ ՊԱՀԱՆՋՈՎ թիրախը, որն ինքն արդեն կրում է հենց այդ `connectionId` ն իր թիրախային օբյեկտի վրա (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` նախքան `exhaustedConnections` որոնումը) — պարզ մոդելի ցուցակի համակցվածություն, որտեղ քույր ու եղբայր թիրախները չունեն իրենց ամրացված `connectionId`, և մեկը երբեք չի լուծվում միայն գլխի վրա, որը չի լուծվում `X-OmniRoute-Selected-Connection-Id` պատասխանից: For that common case, the real protection against a remaining leg reusing the just-exhausted account is NOT this Set — it is the persistence layer above (the connection's `rateLimitedUntil` is now in the future) combined with this same guard suppressing `transientRateLimitedProviders` for the failure (see "Two-stage design" and the code comment on the `isAgentrouterConnectionQuotaScope` branch in `targetExhaustion.ts`): with that Set left unmarked, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) does NOT kick in for the provider's remaining legs, so credential selection's `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) is honored normally and a remaining leg either picks a different, still-eligible agentrouter connection or fails with no credentials available — it does not force its way back onto the connection this branch just cooled down.

### Երկփուլ դիզայն՝ կարգավիճակի վերաձևակերպում, այնուհետև դասակարգում

Կարգավիճակի վերաձևակերպումը (`upstreamStatusRestatement.ts`) և provider-ի
դասակարգման կանոնները (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) առանձին registry-ներ են, որոնք երկուսն էլ հիմնվում են
provider id-ի և տեքստային marker-ների վրա, սակայն գործարկվում են տարբեր
վայրերում և ծառայում են տարբեր նպատակների. վերաձևակերպումը վաղ փուլում
վերագրում է HTTP status-ը `chatCore.ts`-ում, իսկ դասակարգման կանոնները ընտրում են
fallback `reason`-ը և արգելափակման `scope`-ը
(`model` / `provider` / `connection`) `checkFallbackError()`-ի ներսում
(`open-sse/services/accountFallback.ts`)։

Դասակարգման կանոնները տեսնում են միայն ամբողջական սխալի **տեքստը** (անհրաժեշտ է
մարմնի marker-ներին, օրինակ՝ `额度不足`, համապատասխանելու համար) այն provider-ների
դեպքում, որոնք ներառված են `providerErrorRules.ts`-ի
`FULL_TEXT_RULE_PROVIDERS` allowlist-ում — ներկայումս միայն `"agentrouter"`։
Յուրաքանչյուր այլ **ներկառուցված catalog** provider-ի համար
`checkFallbackError`-ը `getProviderErrorRuleMatch`-ին փոխանցում է միայն
կառուցվածքային սխալը (`{code, type}`), ինչը բավարար է header/status/code-ի վրա
հիմնված կանոնների համար, բայց չի տեսնում մարմնի տեքստային marker-ները։
`resolveRuleMatchBody()` helper-ը կատարում է այս ընտրությունը. allowlist-ում
ներառված provider-ների համար՝ սխալի ամբողջական տեքստը, իսկ մնացածների համար՝
կառուցվածքային սխալը։ **Ներկառուցված** provider-ը
`FULL_TEXT_RULE_PROVIDERS`-ում ավելացնելը տվյալ provider-ի համար բացահայտ
opt-in է. սա գոյություն ունի, որպեսզի ցուցակում չլինող յուրաքանչյուր provider-ի
լռելյայն ուղին մնա byte-for-byte անփոփոխ։

Կանոնի `scope`-ը (`model` / `provider` / `connection`) առանձին opt-in է
`FULL_TEXT_RULE_PROVIDERS`-ից. `checkFallbackError`-ը այն միայն ներկայացնում է
որպես `fallbackResult.ruleScope`, իսկ downstream consumer-ները այն որպես
տեղեկատվական պիտակից ավելին հաշվի են առնում միայն նույն ֆայլի
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-ում ներառված provider-ների համար
(կառավարվում է `honorsRuleLockScope()`-ի միջոցով — այսօր միայն
`"agentrouter"`-ը)։ Տես վերևի «Վերաձևակերպված quota errors» բաժինը՝ հասկանալու
համար, թե provider-ի այդ allowlist-ում հայտնվելուց հետո իրականում ինչ է անում
`scope: "connection"` համապատասխանությունը։

**#11104 — օպերատորի կողմից հայտարարված կանոնները շրջանցում են երկու
allowlist-ները։** Օպերատորը կարող է runtime-ում յուրաքանչյուր provider-ի համար
կանոն հայտարարել `settings.providerErrorRules`-ի միջոցով
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)՝
առանց այս ֆայլը խմբագրելու։ Օպերատորի կանոնը
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-ներով
սահմանափակելը — որոնք նախատեսված են ներկառուցված catalog կանոնների
**լռելյայն** վարքը պաշտպանելու համար — settings մեխանիզմը կդարձներ անգործուն
յուրաքանչյուր provider-ի համար, բացառությամբ արդեն այնտեղ թվարկվածների, քանի որ
կանոնի հայտարարումն ինքնին օպերատորի բացահայտ opt-in-ն է։
`resolveRuleMatchBody()` և `honorsRuleLockScope()` երկուսն էլ նախ ստուգում են
`hasOperatorRuleForProvider()`-ը. operator rule ունեցող provider-ը ստանում է
հում սխալի տեքստը, և նրա հայտարարված `scope`-ը հաշվի է առնվում՝ անկախ նրանից,
թե այն ներառվա՞ծ է որևէ allowlist-ում։

**Օպերատորի կողմից հայտարարված կանոններ** (`OperatorProviderErrorRule`). յուրաքանչյուր
կանոն ունի կամընտիր `status` և կամընտիր `match` (սխալի տեքստում սովորական,
մեծատառերի նկատմամբ անզգայուն substring, երբեք RegExp չէ, ուստի չի կարող
առաջացնել ReDoS), և պետք է սահմանի երկուսից առնվազն մեկը։ Երբ երկուսն էլ
սահմանված են, դրանք միավորվում են AND-ով. բաց թողնված դաշտը համապատասխանում է
ցանկացած արժեքի, ուստի `{match: "insufficient_quota"}`-ը համապատասխանում է այդ
կոդը կրող ցանկացած status-ի։ Առաջին համապատասխանող կանոնն ունի առաջնահերթություն։
`cooldownMs`-ը ընդունում է մինչև 30 օր. ընդհանուր առմամբ թույլատրվում է առավելագույնը
50 կանոն։

**Բոլոր դեպքերը ծածկող լռելյայն արժեքներ** (`settings.providerErrorDefaults`, միացված է ըստ ցանկության, սահմանվում է
`setOperatorProviderErrorDefaults`-ի միջոցով). `{[provider]: {cooldownMs, scope?, reason?}}`
՝ `cooldownMs`-ը 1 րոպեից մինչև 30 օր։ Լռելյայն արժեքը կիրառվում է միայն այն դեպքում, երբ
ոչ օպերատորի կանոն է համընկել, ոչ էլ ներկառուցված կատալոգի կանոն, և միայն 402, 403, 408,
429 ու 5xx սխալների համար։ Հարցման կառուցվածքի սխալները (400, 404, 409, 413, 422) և առանց
լրացուցիչ տվյալների 401-ները պահպանում են իրենց սեփական մշակումը։ Եթե բացահայտ
`reason` չկա, պատճառը ստացվում է կարգավիճակից՝ նույն կերպ, ինչպես դա անում է
`classifyError`-ը։ Լռելյայն արժեքի հայտարարումը համարվում է օպերատորի կանոն
`hasOperatorRuleForProvider()`-ի համար, ուստի դրա `scope`-ը (լռելյայն՝
`"connection"`) հաշվի է առնվում։ Լռելյայն արժեքի արդյունավետ cooldown-ը դրա
`cooldownMs`-ի և պրովայդերի սեփական retry հուշման (`Retry-After`,
`x-ratelimit-reset` կամ մարմնում առկա reset հուշում, նույն հուշումը, որին շարժիչը հետևում է,
երբ connection-cooldown կարգավորումը՝ "use upstream retry hints", միացված է) առավելագույնն է,
այսինքն՝ լռելյայն արժեքը կարող է երկարացնել կարճ upstream հուշումը, բայց երբեք չի կարող
կրճատել իրական reset-ը։ Բացահայտ օպերատորի կանոնը պահպանում է իր ճշգրիտ
`cooldownMs`-ը։ Ո՛չ կանոնը, ո՛չ լռելյայն արժեքը չեն շրջանցում
`markAccountUnavailable`-ի connection-cooldown պաշտպանությունները. ակտիվ, ավելի երկար
cooldown-ը երբեք չի կրճատվում, իսկ terminal կարգավիճակը երբեք չի վերագրվում։ Ներկառուցված
տեքստային հայտնաբերիչները, որոնք ավելի վաղ են աշխատում `checkFallbackError`-ում
(սպառված credits, օրական quota, ապաակտիվացված account), դեռևս առաջնահերթ են իրենց
հատուկ արտահայտությունների համար։

**Հայտնի բաց — `providerRuleRegistry`-ը երբեք չի ստուգվում HTTP 400-ի համար։**
`checkFallbackError`-ի `BAD_REQUEST` ճյուղը 400 կարգավիճակը ամբողջությամբ դասակարգում է
իր սեփական pattern զանգվածների միջոցով (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` և այլն՝ `accountFallback.ts`-ում) և վերադարձնում է արդյունք,
նախքան վերևում գտնվող `configuredRule`/`getProviderErrorRuleMatch` ճյուղին հասնելը։
Ներկառուցված կատալոգի կանոնը (կամ օպերատորի կանոնը) `status: 400`-ով շարահյուսորեն
վավեր է, բայց երբեք չի գործարկվի։ Այսօր գոյություն ունեցող ոչ մի կանոն չի թիրախավորում
400-ը, ուստի արտադրական միջավայրում ոչինչ չի ազդվում — սակայն ապագա 400 կանոնը նախ
պահանջում է փոփոխել այս ճյուղը, ինչը կանոն ավելացնելուց ավելի մեծ փոփոխություն է
(այն վերադասակարգում է 400-ը բոլոր այն պրովայդերների համար, որոնք արդեն ապավինում են
pattern-array վարքագծին) և դուրս է մեկ պրովայդերի կանոն ավելացնելու շրջանակից։

### Նոր quota-ն սխալ ներկայացնող gateway-ի ավելացում

1. Գրանցեք մեկ կանոնների զանգված `statusRestatementRegistry`-ում
   (`open-sse/config/upstreamStatusRestatement.ts`)։ `textMarkers`-ը պահեք
   պրովայդերին հատուկ. երբեք մի վերօգտագործեք ընդհանուր անգլերեն արտահայտություններ,
   որոնք բախվում են `CREDITS_EXHAUSTED_SIGNALS`-ի հետ
   (`open-sse/services/accountFallback.ts`)։
2. Ցանկության դեպքում գրանցեք դասակարգման կանոններ
   `open-sse/config/providerErrorRules.ts`-ում (`providerRuleRegistry`)՝ ճիշտ lock
   scope-ը ընտրելու համար (`connection`՝ ամբողջ account-ի quota-ի, `model`՝
   առանձին model-ների սխալների համար)։ Այս քայլը արտադրական միջավայրում ուժի մեջ է
   մտնում միայն այն պրովայդերների համար, որոնց կանոններին անհրաժեշտ է սխալի ամբողջական
   տեքստը (body marker-ներ). նույն ֆայլում ավելացրեք պրովայդերի id-ն
   `FULL_TEXT_RULE_PROVIDERS`-ին — հակառակ դեպքում `checkFallbackError`-ը կանոնին
   երբեք չի փոխանցում ավելին, քան կառուցվածքային `{code, type}` սխալը, և body-text
   կանոնը կենդանի traffic-ում երբեք չի համընկնի։
   Կանոնները, որոնք համընկնում են միայն `status`/`headers`-ի հիման վրա (ինչպես
   Opencode-ի կամ Minimax-ի կանոնները), այս opt-in-ի կարիքը չունեն։ Առանձին, եթե կանոնը
   հայտարարում է `scope: "connection"` և նպատակը իրական connection-wide cooldown-ն է՝
   նույն-request combo skip-ով (ոչ թե պարզապես տեղեկատվական պիտակ), նույն ֆայլում
   ավելացրեք պրովայդերի id-ն `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-ին — սա է վերահսկում
   `isAgentrouterConnectionQuotaScope()`-ի նման սպառումը
   `markAccountUnavailable()`-ում (`src/sse/services/auth.ts`) և
   `applyComboTargetExhaustion()`-ում
   (`open-sse/services/combo/targetExhaustion.ts`). առանց դրա `scope`-ը դեռ փոխանցվում է
   `fallbackResult.ruleScope`-ով, բայց դրա հիման վրա ոչինչ չի կատարվում։
3. Ավելացրեք unit test-եր՝ նմանակելով
   `tests/unit/upstream-status-restatement.test.ts`-ը և
   `tests/unit/agentrouter-error-rules.test.ts`-ը (ներառյալ
   not-permanent / not-creditsExhausted պաշտպանությունները, իսկ եթե պրովայդերին
   անհրաժեշտ է allowlist-ը՝ նաև թեստ, որը հաստատում է, որ
   `resolveRuleMatchBody()`-ը ամբողջական տեքստը վերադարձնում է միայն այդ
   պրովայդերի համար)։

`chatCore.ts`-ում, `classifyError`-ում կամ combo-ում փոփոխություններ անհրաժեշտ չեն։

#### Ելքի դույլերով կողպեք (#10880)

Պրովայդերները `EGRESS_BUCKETED_LOCK_PROVIDERS` ում (բաց կոդերի ընտանիքում) դիտվում են որպես IP- դույլերով վերին հոսանքով (բաց կոդով անվճար մակարդակը IP-շերտերով է, ոչ թե հաշվի դույլերով — տե՛ս #9611). a status-429 դասակարգված `quota_exhausted`** կամ** `rate_limit_exceeded` սառեցնում է յուրաքանչյուր թույլտվության ցանկի ընտանեկան կապը, որի վերջին հայտնի ելքը IP համընկնում է ձախողված կապի հետ, նախքան ռոտացիան կարող է փորձել դրանք — խուսափելով N-1 երաշխավորված ձախողված վերընթաց զանգերից (նույն ձևը, ինչպես #10460/#10525): `rate_limit_exceeded` ընդգրկված է միտումնավոր. `markAccountUnavailable` ուղու վրա բաց կոդին հատուկ կանոնները երբեք չեն համընկնում (ոչ headers/body հանձնված `checkFallbackError` ին, բաց կոդը՝ ոչ `FULL_TEXT_RULE_PROVIDERS` ում), այնպես որ 429-ը, որի մարմինը կրում է բաժանորդագրության քվոտայի տեքստը («օգտագործման ամսական սահմանաչափը հասել է») դասակարգվում է `quota_exhausted` ըստ քվոտա-տեքստի, `accountFallback.ts` առաջ (`buildSubscriptionQuotaFallback`) `status_429` կանոնը երբևէ հասնում է —, մինչդեռ քվոտայից զերծ տեքստը 429-ը (պարզ տոկոսադրույքի սահմանափակում) դասակարգվում է `status_429` կանոնի միջոցով որպես `rate_limit_exceeded` և դեռ սառեցնում է IP ընտանիքը: Թույլտվության ցուցակում ընդգրկված մատակարարի համար IP-ի չափով փոխարժեքի սահմանաչափը նույն ազդանշանն է, ինչ սպառված քվոտան: Ազնիվ սահմաններ.

- **Լավագույն ջանքերը** կողպեքը լուծում է կապի վերջին հայտնի `egress_ip` `proxy_logs` ից (24 ժամ պատուհան, համաժամանակյա, առանց քեշի): Սառը քեշը (ելքը IP երբեք չի զննվել) կամ ոչ մի տող → խափանված կապը դեռ սառչում է ճյուղով (գրանցված է այսօր), միայն ոչ մի եղբայր կամ եղբայր կողպված չէ:
- **Երբեք տերմինալ** սառեցումը նորացող քվոտայի պատուհան է (`testStatus: "unavailable"`); մշտական վիճակը երբեք չի ստացվում IP մակարդակի ազդանշանից: `disableCooling` միացումներն ամբողջությամբ բաց են թողնում ճյուղը:
- **Կողպեքի հստակությունը փոխվում է թույլատրելի ընտանիքի համար** Սա շրջանակի փոփոխություն է, ոչ միայն քույր ու եղբայրների օպտիմալացում: opencode-ը `passthroughModels` պրովայդեր է, ուստի մինչ այս մասնաճյուղը 429-ը արտադրում էր մեկ ՄՈԴԵԼ-ի լոկաուտ; այն այժմ արտադրում է կապի սառեցման — ներառյալ օպերատորի համար, որն աշխատում է մեկ կապով, առանց քույրերի կամ եղբորների: Դա այն մասնիկությունն է, որը opencode կանոնների աղյուսակն արդեն իսկ հայտարարում է ճիշտ (`scope: "connection"`, `providerErrorRules.ts`), մինչ այժմ երբեք չի հարգվել, քանի որ opencode-ը `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ում չէ: Ճյուղն ինքն է գրում ձախողված կապի սառեցումը + `backoffLevel` ՝ արտացոլելով կապի շրջանակով agentrouter ճյուղը և վերադարձնում է — յուրաքանչյուր մոդելի բլոկը և ներքևում գտնվող ընդհանուր ուղին երբեք հասանելի չեն:
- **Ներառված է կոմբինատ** Ինչպես agentrouter ճյուղը, շրջանակը միտումնավոր անտեսում է `persistUnavailableState`/`isCombo` իջեցումը, որը համակցված զանգահարողը կիրառվում է 429-ի վրա: Մեկ մոդելի կողպեքը այս շրջանակի ավելի թույլ ձև չէ, այն սխալ միավոր է. այն ոչինչ չի ասում սպառված IP մասին, այնպես որ համակցված պտտումը կպահպանի մեկ-մեկ պտտումը:
- **Եղբայրների անվտանգություն** Եղբայրն ու եղբայրն արդեն տերմինալ (banned/credits_exhausted) կամ արդեն ավելի երկար սառեցման մեջ երբեք չեն վերագրվում:
- **Բացառիկ թույլտվությունների ցուցակ** `EGRESS_BUCKETED_LOCK_PROVIDERS` ընդլայնումը սեփականատիրոջ բացահայտ որոշում է. ոչ մի ընդհանուր լարեր (օրինակ #10334/#10419): Քույր-եղբայր հարցումը կապում է այդ նույն թույլտվությունների ցանկը, այլ ոչ թե այն կրկնում է որպես SQL բառացի, այնպես որ դրա ընդլայնումը մնում է մեկ տողով փոփոխություն:
- **Ելք IP ռոտացիա, երկու ուղղություններով** Որոնման պատուհանը (24 ժամ) շատ ավելի լայն է, քան egress-IP cache TTL (5 րոպե), ուստի «վերջին հայտնի IP»-ն պատմություն է, այլ ոչ թե ընթացիկ վիճակ: Եթե կապի վստահված սերվերը պտտվել է պատուհանի ներսում, կողպեքը կարող է** միսս** իսկական համօգտագործվող IP (գրանցված IP նոր, չսպառվածն է) — և սիմետրիկորեն կարող է** զովացնել եղբորը կամ քրոջը, որն այդ ժամանակվանից հեռացել է** ուժասպառ IP. Երկրորդ դեպքն արժե այդ եղբորը կամ քրոջը մեկ սառեցման պատուհան; երկուսն էլ պատմության վրա հիմնված որոնման լավագույն ջանքերի սահմաններն են:
- **Արժեքը** `proxy_logs` ի երկու սահմանափակված սկանավորում (զտված պատուհանով `idx_pl_timestamp` միջոցով), միայն 429 հաճախականությամբ: Նոր ցուցանիշ չկա (միգրացիա 134 YAGNI): Չափված չափավոր չափի իրական երթևեկության DB պատճենի վրա; բարձր թողունակության օրինակը համամասնորեն ավելի շատ տողեր է պահում նույն պատուհանում:

---

## Դիմակայունության այլ հնարավորություններ

- **Երթուղավորման 22 ռազմավարություն** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, least-used, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, jev) — տես [AUTO-COMBO.md](../routing/AUTO-COMBO.md)։
- **Reset-aware երթուղավորում** (v3.8.0) — կապերը առաջնահերթ դասավորում է ըստ քվոտայի զրոյացման ժամանակի։
- **Ֆոնային ռեժիմի նվազեցում** — Responses API-ի `background: true` ռեժիմը զգուշացմամբ փոխարինվում է համաժամանակյա ռեժիմով։
- **Գործիքների սահմանաչափի դինամիկ հայտնաբերում** — գործիքների քանակի սահմանաչափերին հասնելու դեպքում նվազեցնում է տվյալ մատակարարների օգտագործման առաջնահերթությունը։
- **Արտակարգ իրավիճակների վերադարձ** — վերահսկվում է `OMNIROUTE_EMERGENCY_FALLBACK`; օպերատորները կարող են այն վերացնել Feature Flags էջից՝ առանց վերագործարկման: Համակցված թիրախները և ավտոմատացված զոնդերը (վահանակի հաշվի փորձարկումը, համակցված ուղիղ թեստը, գնահատումները) երբեք չեն ընդունում այն, ուստի թեստը հայտնում է փորձարկված հաշվի սեփական սխալի մասին:

---

## Երբ OmniRoute ինքնին անհասանելի է

Մատակարարի անջատիչը, կապի սառեցումը և մոդելի արգելափակումն աշխատում են դարպասի ներսում: Եթե հաճախորդը չի կարողանում հասնել դարպասին, այն ստանում է միացման սխալ: OmniRoute չի կարող ընդհատել այդ ձախողումը: Հաճախորդը որոշում է, թե արդյոք նորից փորձել և ինչ հաղորդագրություն ցույց տալ:

OmniRoute արագորեն ձախողվում է, և հաճախորդի կողմից ավտոմատ վերադարձ չի ուղարկվում: Անմիջապես մատակարարին հարցումներ ուղարկելը, երբ դարպասն անջատված է, բաց կթողնի բյուջեները, հիմնական կանոնները, պահակակետերը և հարցումների տեղեկամատյանները, և առանց նախազգուշացման հաշիվներ կվճարի օգտագործողի սեփական մատակարարի հաշվին: Առանց OmniRoute հաճախորդ օգտագործելու համար միացրեք այն բացահայտորեն.

- `omniroute config disconnect claude` (կամ `codex`) հաճախորդին ուղղորդում է դեպի իր սեփական մատակարարը: Այն աշխատում է դադարեցված դարպասով. այն խմբագրում է միայն հաճախորդի կազմաձևման ֆայլը և կրկնօրինակում է `<DATA_DIR>/backups/<tool>/` ում:
- `omniroute config reconnect claude` (կամ `codex`) մատնացույց է անում հաճախորդին դեպի OmniRoute ՝ կարգավորումները պահպանված, երբ այն միացված էր:

- `GET /api/health` ստուգում է աշխույժությունը առանց նույնականացման:
- `GET /api/health/ping` ստուգում է պատրաստվածությունը, ներառյալ՝ արդյոք տվյալների բազան արձագանքում է:
- `GET /api/monitoring/health` վավերացված զանգահարողներին տալիս է առողջության ավելի խորը պատկերացում:
- `omniroute launch <tool>` զննում է `/api/monitoring/health` հաճախորդին սկսելուց առաջ: Այն կարող է ավտոմատ կերպով սկսել տեղական դարպասը: `--no-start` դեպքում անհասանելի դարպասը հանգեցնում է `GatewayUnreachable` և ելքի `69` կոդի:

Հաճախորդին OmniRoute ից անջատելու համար հետևեք [Վերականգնել հաճախորդի կազմաձևումը](../guides/UNINSTALL.md#revert-client-configuration) :

---

## Վրիպազերծում

- Weighted combo-ն պատասխանում է `503 all_targets_cooling_down` (`Retry-After`-ը սահմանված է, `diagnostics.excluded`-ը թվարկում է բոլոր թիրախները `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` կարգավիճակներով) → պուլը կարգավորված է և միացված, բոլոր թիրախները պարզապես բացառված են կայունության ժամանակաչափի կողմից. `[COMBO] Weighted selection: every target excluded before dispatch — …` նախազգուշացումը նշում է պատճառները և մնացորդային վայրկյանները։ Նույն combo-ից ստացված `404 no_executable_targets`-ը նշանակում է, որ կայունության ժամանակաչափ չի ներգրավվել (կա՛մ գործարկելի բան չկա, կա՛մ բոլոր հաշիվները ձախողել են հասանելիության ստուգումը)։ Կառուցված է `open-sse/services/combo/pinRecovery.ts`-ում՝ `targetResolution.ts`-ում հավաքված բացառումներից։
- Մատակարարի բոլոր բանալիները բաց են թողնված → ստուգեք և՛ circuit breaker-ի վիճակը, և՛ յուրաքանչյուր կապի `rateLimitedUntil`/`testStatus`-ը։
- Մատակարարը մշտապես բացառված է վերականգնման պատուհանից հետո → կոդը կարդում է հում `state`-ը `getStatus()`/`canExecute()`-ի փոխարեն։
- Մեկ բանալին է ձախողվում, մյուսները պետք է աշխատեն → նախապատվություն տվեք connection cooldown-ին, ոչ թե circuit breaker-ին։
- Միայն մեկ մոդել է ձախողվում → նախապատվություն տվեք model lockout-ին, ոչ թե connection cooldown-ին։
- Վիճակը պետք է ինքնավերականգնվի, բայց չի վերականգնվում → ստուգեք ապագա ժամանակադրումը և ընթերցման ուղին, որը թարմացնում է լրացած վիճակը։ Մշտական կարգավիճակները պահանջում են ձեռքով փոփոխություններ։

---

## Հաստատված մոդելի անհասանելիություն

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` լռելյայն անջատված է և կարող է միացվել առանց վերագործարկման: Այն վերաբերում է մշտական, մեկ ստեղնով OpenAI միացումներին և համատեղելի կապերին՝ ստուգելի վերին հոսանքով չաթի ավարտման կամ պատասխանների վերջնակետով: Հստակ HTTP 404-ը պետք է բացահայտի ճշգրիտ մոդելը, որն ուղարկվել է վերին հոսանքին: 24 ժամվա ընթացքում երկու անկախ հարցումները հաստատում են այդ կապի, վերանայման, վերջնական կետի և մոդելի բացակայությունը: Հաստատման ժամկետը լրանում է երկրորդ դիտարկումից 30 օր հետո: Նույն շրջանակի համար ընդունված հաջող պատասխանը մաքրում է այն, և հավատարմագրերի կամ վերջնակետի փոփոխությունները թարմացված կապին նոր վերանայում են տալիս: Զոնդերը դեռ կարող են ստուգել մոդելը, և դրանց ձախողումները չեն նպաստում հաստատմանը:

Ուղղորդումը բաց է թողնում հաստատված թիրախները և դեռ կարող է ընտրել մեկ այլ կապ կամ համակցված թիրախ: Եթե ոչ մի թիրախ իրավասու չի մնում հաստատված բացակայության պատճառով, ուղիղ զրույցը վերադարձնում է `404 model_not_found`: Ժամկետը երբեք չի մատակարարում հաճախորդին ուղղված `Retry-After`: Կատալոգի տեսանելիությունը և սովորական սառեցումները կառավարվում են առանձին:

<a id="runtime-state--agent-quick-reference"></a>

## Runtime state — գործակալի արագ հղում

> Տեղափոխվել է բառացիորեն `AGENTS.md` → «Resilience Runtime State»-ից (PR #12743), որպեսզի գործակալի ուղեցույցը մնա 40 հազար համատեքստի բյուջեի տակ: Դա վերը նշված հատվածների խտացված, գործակալին ուղղված տեսքն է. համարակալված բաժինները մնում են ամբողջական հղում:

OmniRoute ունի երեք փոխկապակցված, բայց հստակ ժամանակավոր ձախողման մեխանիզմ: Առանձին պահեք դրանց շրջանակը երթուղային վարքագիծը վրիպազերծելիս: Տե՛ս [3-շերտ ճկունության դիագրամը](../diagrams/exported/resilience-3layers.svg) (աղբյուրը՝ [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) )՝ մի հայացքով քարտեզի համար:

### Մատակարարի անջատիչ

**Շրջանակ** ամբողջական մատակարար, օրինակ՝ `glm`, `openai`, `anthropic`:

**Նպատակը** դադարեցրեք երթևեկությունն ուղարկել մի մատակարարին, որը բազմիցս ձախողվում է upstream/service մակարդակում, այնպես որ մեկ անառողջ մատակարարը չի դանդաղեցնում յուրաքանչյուր հարցումը:

**Իրականացում** :

- Հիմնական դաս՝ `src/shared/utils/circuitBreaker.ts`
- Զրուցարան gate/execution էլեկտրալարեր՝ `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Գործողության կարգավիճակը API: `src/app/api/monitoring/health/route.ts`
- Ընդհանուր փաթաթաններ՝ `open-sse/services/accountFallback.ts`
- Մշտական վիճակի աղյուսակ՝ `domain_circuit_breakers`

**նահանգներ** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: նորմալ երթեւեկությունը թույլատրվում է:
- `DEGRADED`. վաղ նախազգուշացման գոտի — խափանումները հատել են դեգրադացման շեմը, բայց խախտման շեմը դեռ չի անցել. երթևեկությունը դեռ հոսում է, վահանակները ցույց են տալիս նախազգուշացումը: Միացման վավեր փորձարկումը կամ հանգիստ պատուհանը, առանց նոր ձախողման, այն վերադարձնում է `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ունի պատուհան):
- `OPEN`: մատակարարը ժամանակավորապես արգելափակված է. զանգահարողները ստանում են պրովայդերի-սխեմա-բաց պատասխան կամ համակցված երթուղավորումը բաց է թողնում մեկ այլ թիրախ:
- `HALF_OPEN`. վերակայման ժամանակն անցել է; թույլ տալ հետաքննության հարցում: Հաջողությունը փակում է անջատիչը, ձախողումը կրկին բացում է այն:

**Կանխադրվածներ** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, սպառված via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`): Ամբողջ մատակարարի անջատիչն աշխատում է `circuitBreakerThreshold` / `circuitBreakerReset` ով.

| Անձնագիր   | նսեմացնում է | բացվում է (`circuitBreakerThreshold`)-ում | վերակայել (`circuitBreakerReset`) |
| ---------- | -----------: | ----------------------------------------: | --------------------------------: |
| OAuth      |          `5` |                                       `8` |                             `60s` |
| API բանալի |          `7` |                                      `12` |                             `30s` |

`local` պրոֆիլը (`2` ձախողումներ / `15s`) կա նաև `PROVIDER_PROFILES` ում, բայց այն միացված չէ անջատիչին. `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) ընդունում է միայն `oauth` կամ `apikey`, իսկ `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) վերադարձնում է այդ երկուսից մեկը (չգրանցված մատակարարները ստանում են `apikey`):

`PROVIDER_PROFILES` նաև սահմանում է `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) և `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, որտեղ տեղական արժեքները իներտ են նույն պատճառով, ինչ վերևում.** Համաշխարհային մատակարարի զովացման պատուհանի դարպասը** (`PROVIDER_COOLDOWN_ENABLED`, լռելյայն անջատված) — մատակարարի մակարդակի մուտքը `open-sse/services/providerCooldownTracker.ts` ում հաշվվում է որպես սառեցում միայն `providerFailureWindowMs` ներսում `providerFailureThreshold` խափանումներից հետո, այնուհետև սառչում է `providerCooldownMs` համար: Նրանք NOT են կենդանի անջատիչի շեմերը — չեն լարում նրանց՝ ակնկալելով անջատիչի վարքագիծ: Յուրաքանչյուր լռելյայն հաղթահարելի է `OMNIROUTE_PROVIDER_BREAKER_*` և `OMNIROUTE_CIRCUIT_BREAKER_*` env vars-ի միջոցով; գործարկման ժամանակի ճշգրիտ հղման աղյուսակը ապրում է `docs/architecture/RESILIENCE_GUIDE.md` ում:

Միայն մատակարարի մակարդակի ձախողման կարգավիճակները պետք է անջատեն մատակարարի անջատիչը.

```ts
(408, 500, 502, 503, 504);
```

Մի անջատեք ամբողջ մատակարարի անջատիչը սովորական account/key/model սխալների համար, ինչպիսիք են `401`, `403` կամ `429` դեպքերի մեծ մասը: Դրանք սովորաբար պատկանում են կապի սառեցմանը կամ մոդելի արգելափակմանը: Ընդհանուր API բանալի մատակարար `403` պետք է վերականգնվի, եթե այն դասակարգված չէ որպես տերմինալ provider/account սխալ:

Անջատիչը օգտագործում է ծույլ վերականգնում, այլ ոչ թե ֆոնային ժամանակաչափ: Երբ `OPEN` ժամկետը լրանում է, ընթերցումները, ինչպիսիք են `getStatus()`, `canExecute()` և `getRetryAfterMs()` թարմացնում են վիճակը `HALF_OPEN`, այնպես որ վահանակները և համակցված թեկնածու ստեղծողները չեն ընդմիշտ բացառում ժամկետանց մատակարարին:

### Միացման սառեցում

**Շրջանակ** մեկ մատակարար connection/account/key.

**Նպատակը** ժամանակավորապես բաց թողեք մեկ վատ key/account ՝ միաժամանակ թույլ տալով նույն մատակարարի այլ կապերը շարունակել սպասարկել հարցումները:

**Իրականացում** :

- Write/update ճանապարհ՝ `src/sse/services/auth.ts::markAccountUnavailable()`
- Հաշիվ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cooldown-ի հաշվարկ՝ `open-sse/services/accountFallback.ts::checkFallbackError()`
- Կարգավորումներ՝ `src/lib/resilience/settings.ts`

Պրովայդերի միացումների կարևոր դաշտերը.

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Հաշվի ընտրության ժամանակ կապը բաց է թողնվում, մինչդեռ՝

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns-ը նույնպես ծույլ է. երբ `rateLimitedUntil` անցյալում է, կապը կրկին իրավասու է դառնում: Հաջող օգտագործման դեպքում `clearAccountError()` մաքրում է `testStatus`, `rateLimitedUntil`, սխալի դաշտերը և `backoffLevel`:

Կապի սառեցման կանխադրված վարքագիծը.

- OAuth բազայի սառեցում: `5s`.
- API ստեղնի բազային սառեցում. `3s`:
- API ստեղնը `429` պետք է նախընտրի վերսկսման ակնարկներ (`Retry-After`, վերակայման վերնագրեր կամ վերլուծելի վերակայման տեքստ), երբ առկա է:
- Կրկնվող վերականգնվող ձախողումները օգտագործում են էքսպոնենցիալ հետքայլ.

```ts
baseCooldownMs * 2 ** failureIndex;
```

Ամպրոպի դեմ երամակի պաշտպանիչը կանխում է նույն կապի միաժամանակյա խափանումները սառեցման ռեժիմի կրկնակի ավելացումից կամ `backoffLevel` կրկնակի ավելացումից:

Տերմինալային վիճակները սառեցում չեն: `banned`, `expired` (որը դառնում է տերմինալ միայն `EXPIRED_RETRY_MAX` միջոցով N սահմանափակված կրկնությունից հետո) և `credits_exhausted` նախատեսված են անհասանելի մնալ մինչև credentials/settings չփոխվի կամ օպերատորը չվերակայի դրանք: Մի վերագրեք տերմինալային վիճակները անցողիկ սառեցման վիճակով:

### Մոդելի կողպեքը

**Շրջանակ** : մատակարար + կապ + մոդել:

**Նպատակը** Խուսափեք ամբողջ կապն անջատելուց, երբ միայն մեկ մոդելն անհասանելի է կամ սահմանափակված է այդ կապի համար:

Օրինակներ.

- Յուրաքանչյուր մոդելի քվոտայի մատակարարները վերադարձնում են `429`.
- Տեղական մատակարարները վերադարձնում են `404` մեկ բացակայող մոդելի համար:
- Մատակարարի հատուկ mode/model թույլտվության ձախողումներ, ինչպիսիք են ընտրված Grok ռեժիմները:

Model lockout-ն ապրում է `open-sse/services/accountFallback.ts` ում և թույլ է տալիս, որ նույն կապը շարունակի սպասարկել այլ մոդելներ:

### Վրիպազերծման ուղեցույց

- Եթե մատակարարի բոլոր բանալիները բաց են թողնվել, ստուգեք և՛ մատակարարի անջատիչի վիճակը, և՛ յուրաքանչյուր կապի `rateLimitedUntil`/`testStatus`:
- Եթե զրոյական պատուհանից հետո մատակարարը մշտապես բացառված է, ստուգեք՝ արդյոք կոդը կարդում է հում `state` `getStatus()`/`canExecute()` օգտագործելու փոխարեն:
- Եթե մի մատակարարի բանալին ձախողվի, բայց մյուսները պետք է աշխատեն, նախընտրեք կապի սառեցումը, քան մատակարարի անջատիչը:
- Եթե միայն մեկ մոդել է ձախողվում, նախընտրեք մոդելի արգելափակումը, քան կապի սառեցումը:
- Եթե պետությունը պետք է ինքնուրույն վերականգնվի, այն պետք է ունենա ապագա timestamp/reset ժամանակի ավարտ և կարդալու ուղի, որը թարմացնում է ժամկետանց վիճակը: Մշտական կարգավիճակները պահանջում են ձեռքով հավատարմագրերի կամ կազմաձևերի փոփոխություններ:

---

## TLS մատնահետքում և գաղտնիություն

Մատակարարին հատուկ գաղտնիությունը (JA3/JA4, CCH, օբֆուսկացիա) փաստաթղթավորված է առանձին — տե՛ս `docs/security/STEALTH_GUIDE.md` (git; չի կոմպիլացվում `/docs`-ի մեջ):

---

## Դիմացկունության փորձարկում (Փուլ 8 · Բլոկ C)

Բացի դիմացկունության տրամաբանության unit թեստերից, երեք թեստեր ենթարկում են runtime-ը իրական ծանրաբեռնվածության/ձախողման պայմանների (բոլորը integration/գիշերային են — ոչ մեկը չի արգելափակում PR-ները):

| Թեստ        | Ինչ է անում                                                                                                                                                                                                      | Գործարկում                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Chaos       | Կեղծ upstream հանգույցը ներարկում է իրական ուշացում/reset/timeout/503; վավերացնում է, որ circuit breaker-ը բացվում է/վերականգնվում, և որ `checkFallbackError`-ը 503-ը դասակարգում է որպես վերականգնելի fallback: | `RUN_CHAOS_INT=1 npm run test:chaos`       |
| Heap-growth | ~500 հոսք յուրաքանչյուր `createSSEStream`-ի համար `--expose-gc`-ի ներքո; ձախողվում է, եթե heap-ն աճում է վերին սահմանից դուրս (OOM պաշտպանություն #3069):                                                        | `npm run test:heap`                        |
| k6 soak     | Երկարատև ծանրաբեռնվածություն `/api/monitoring/health`-ի դեմ; p95/սխալների շեմային արժեքներ:                                                                                                                      | `k6 run tests/load/k6-soak.js` (գիշերային) |

Օրկեստրվում է `.github/workflows/nightly-resilience.yml`-ի կողմից (cron + dispatch): Լռելյայն `test:integration`-ի մեջ chaos-ը և heap-ը ինքնաբերաբար բաց են թողնվում (առանց `RUN_CHAOS_INT`/`--expose-gc`-ի):

---

## Տե՛ս նաև

- [Ճարտարապետության ուղեցույց](./ARCHITECTURE.md) — Համակարգի ճարտարապետություն և ներքին կառուցվածք
- [Օգտագործողի ուղեցույց](../guides/USER_GUIDE.md) — Մատակարարներ, կոմբոներ, CLI ինտեգրացիա
- [Auto-Combo շարժիչ](../routing/AUTO-COMBO.md) — 16-գործոն գնահատում, ռեժիմային փաթեթներ
