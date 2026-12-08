# Account-Ban / Banned-Keyword Detection (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute-ը վերին հոսքի սխալների պատասխաններում որոնում է ազդանշաններ, որոնք ցույց են տալիս, որ մատակարարի
**հաշիվը մշտապես անգործուն է** (կասեցված / ապաակտիվացված / ծառայության պայմանները խախտելու պատճառով արգելափակված), և համընկնման
դեպքում այդ կապը տեղափոխում է **վերջնական `banned` վիճակ**, որպեսզի այն այլևս
չընտրվի հարցումների համար։ Սա է կարգավորում **Security → Banned Keywords**
կարգավորումների քարտը («Լրացուցիչ հիմնաբառեր, որոնք գործարկում են հաշվի մշտական
արգելափակման հայտնաբերումը։ Ներկառուցված հիմնաբառերը միշտ կիրառվում են։»)։

Այս էջը նկարագրում է ներկառուցված ցանկը, հայտնաբերման ընթացքը, դրա կիրառման շրջանակը, հատուկ
հիմնաբառերն անվտանգ ավելացնելու եղանակը և նշված կապը վերականգնելու կարգը։ Վերջնական
վիճակն ինքնին կայունության մոդելի մաս է կազմում. տե՛ս
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Վերջնական վիճակներ»)։

**Ճշմարտության աղբյուր՝** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
ինչպես նաև `open-sse/services/errorClassifier.ts`՝ ոչ վերջնական հաստատման դասի
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) և այն
օգտագործող 403 ճյուղի համար։

## Ներկառուցված հիմնաբառեր

Այս 7 ենթատողերը միշտ կիրառվում են (առանց մեծատառերի), անկախ որևէ հատուկ ցանկից.

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Այս ցանկը զարգանում է, քանի որ մատակարարները փոխում են իրենց արգելքի ձևակերպումները: Հեղինակավոր պատճենը `ACCOUNT_DEACTIVATED_SIGNALS` է `open-sse/services/accountFallback.ts`; վերը նշված բլոկը վերաբերվում է որպես լուսանկար:

### Արգելք չէ. օպերատորի կողմից գործող ստուգման հուշումներ

`verify your account to continue`** նախկինում եղել է** վերը նշված ցանկում: Այն արգելման ազդանշան չէ և այժմ ապրում է `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` ում, որը դասակարգվում է որպես վերականգնվող `PROJECT_ROUTE_ERROR` այլ ոչ թե կապի տերմինալացում:

Google Cloud Code/ Antigravity վերադարձրեք այն որպես `403 VALIDATION_REQUIRED`: Դա է** անցողիկ և հրդեհներ առողջ, լիովին քվոտավորված հաշիվների վրա** — չափվում է ուղիղ միացման ժամանակ (2026-09-25, `proxy_logs`). մեկ Antigravity կապը վերադարձրեց այս 403-ից 33-ը 10 րոպեի ընթացքում և մնաց `active`, մինչդեռ եղբոր կամ քույր-եղբայր կապը, որը պահում էր իր քվոտայի 100%-ը բոլոր 17 պատուհանների վրա, ընդմիշտ արգելվեց** միայնակ** մեկ. Միակ տարբերությունն այն էր, թե որ փորձն է սպասարկվել։

Տարբերությունը կարևոր է, քանի որ տերմինալի համընկնումը `permanent: true` է (1 տարվա սառեցում, երբեք ինքնաբերաբար չի վերականգնվում), մինչդեռ օպերատորը մաքրում է ստուգման հուշումը զննարկիչում: Արգելքի ցանկում արտահայտությունը պահելը նաև դարձրեց `classifyProviderError` ում վերականգնվող 403 ճյուղը անհասանելի այս ձևակերպման համար, քանի որ `accountDeactivated` առաջինը գնահատվում է — այնպես որ Gemini Code Assist-ի համար ավելացված նախագծի երթուղու վերականգնումը [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) ում և [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) երբեք չի կարող գործարկվել:

Երեք հարակից,** առանձնացնել** ազդանշանային աղյուսակները _not_ արգելված հիմնաբառերի հայտնաբերման մաս են կազմում.

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota սպառված (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → տերմինալ `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** ոչ տերմինալ** ; խորհրդանշական թարմացումը կարող է վերականգնվել:
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** ոչ տերմինալ** ; օպերատորը պետք է նորից ստուգի հաշիվը հոսանքին հակառակ: Ապրում է `open-sse/services/errorClassifier.ts` ում (մյուս երկուսը ապրում են `accountFallback.ts` ում): Տես վերը նշված բաժինը:

Նշում. սովորական անցողիկ արտահայտություններ, ինչպիսիք են**`rate limit`** / `429` կառավարվում են արագության սահմանաչափի / կապի սառեցման ճանապարհով և են** ոչ** արգելքի ազդանշաններ.

## Հայտնաբերման հոսք

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Խաղը ա** մեծատառերի նկատմամբ զգայուն ենթատող** որոնել պատասխանի վրա** մարմինը** (`isAccountDeactivated`, `accountFallback.ts`).
- `banned` մշտական տերմինալացումը կրակում է արգելված ազդանշանային մարմնի վրա ցանկացած HTTP կարգավիճակի դեպքում** բացառությամբ 408, 429 և 5xx** (անցողիկ կարգավիճակը, որը մեջբերում է միայն արգելքի արտահայտությունը, արգելք չէ), `markAccountUnavailable` → `checkFallbackError` միջոցով: Ավելի նեղ**`deactivated`** պիտակը (`isActive=false`, երբ կապը չունի պահեստային API ստեղներ) գրված է ներկառուցված `chatCore.ts` ճանապարհով**HTTP 401 / 403** (դասակարգված է `classifyProviderError` → `ACCOUNT_DEACTIVATED` միջոցով): Նկատի ունեցեք, որ `markAccountUnavailable()` ճանապարհը գրում է _different_ տերմինալի կարգավիճակ —**`expired`** — նույն `ACCOUNT_DEACTIVATED` ազդանշանի համար ( `resolveTerminalConnectionStatus` միջոցով), այնպես որ նույն արգելքը կարող է հայտնվել որպես `deactivated` կամ `expired` կախված նրանից, թե որ ճանապարհն է մշակել պատասխանը: (Հին կոդի մեկնաբանության մեջ ասվում է «երբ 401 մարմինը պարունակում է այս տողերը», —, որը թերագնահատում է ներկայիս վարքագիծը:)
- `banned` կապը բացառվում է ընտրությունից ամենուր, որտեղ տերմինալի կարգավիճակները զտված են (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`):

## Շրջանակ — որ մատակարարներն են սկանավորվում

**Բոլոր մատակարարները։** Ստուգումն աշխատում է սխալների մշակման ընդհանուր հոսքաշարում, որով անցնում է վերին մակարդակի ծառայությանը ուղղված յուրաքանչյուր ձախողված հարցում․ այն **չի** սահմանափակվում OAuth/բաժանորդագրության սկրեյփերներով։ Արդյունքում ստացվող տերմինալային վիճակը սահմանվում է ըստ **միացման**, ոչ թե ըստ մատակարարի։

Այդուհանդերձ, ներկառուցված _տողերը_ նախատեսված են իրական արգելափակման վտանգ ունեցող բաժանորդագրության/OAuth մատակարարների համար (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity)։ API բանալի օգտագործող մատակարարի դեպքում դետեկտորը կգործարկվի միայն այն ժամանակ, երբ նրա սխալի մարմինը բառացիորեն պարունակի ենթատողերից որևէ մեկը։

`autoDisableBannedScope`-ը (`all` | `subscription`, լռելյայն՝ `all`) վերահսկում է՝ արդյոք համընկնումը նաև սահմանում է `isActive=false`։ `subscription`-ը նշանակում է մուտքի տվյալներով աշխատող տեղեր (վճարովի բաժանորդագրություններ և անվճար հաշիվներ՝ ներառյալ վեբ cookie-ներով աշխատող սեսիաները)։ Կանխավճարային API բանալիների համար այն, միևնույն է, գրանցում է `testStatus=banned`, սակայն դրանք թողնում է երթուղավորման ավազանում։ Կայուն նախագծային լուծումը յուրաքանչյուր մատակարարի և յուրաքանչյուր հաշվի համար առանձին վերասահմանումն է․ գլոբալ enum-ը դրա առաջին տարբերակն է։

## Արգելափակման հատուկ հիմնաբառեր

Ավելացրեք կամ հեռացրեք հիմնաբառեր **Security → Banned Keywords** բաժնում (պահպանվում են որպես գլոբալ `customBannedSignals` կարգավորում՝ `PATCH /api/settings`-ի միջոցով)։ Դրանք **ավելացվում են** ներկառուցված ցանկին և երբեք չեն փոխարինում այն, իսկ պահպանելիս (և մեկնարկի ժամանակ) թեժ վերաբեռնվում են `setCustomBannedSignals()`-ի միջոցով։ Յուրաքանչյուր հիմնաբառ սահմանափակված է 200 նիշով․ զանգվածի երկարության սահմանափակում չկա։

**⚠ Կեղծ դրական արդյունքի վտանգ — ընտրեք հստակ արտահայտություններ։** Հայտնաբերումը կատարվում է պատասխանի ամբողջ մարմնում ենթատողի ուղղակի համընկնմամբ, իսկ համընկնումը **մշտական** է (1 տարվա սպասման ժամանակահատված, ձեռքով վերականգնում)։ Չափազանց ընդհանուր հիմնաբառը կարող է արգելափակել լիովին առողջ միացումը․

- **Վատ տարբերակներ՝** `quota`, `limit`, `error`, `denied` — հանդիպում են բազմաթիվ ժամանակավոր սխալներում։
- **Լավ տարբերակներ՝** արգելափակման ամբողջական նախադասություններ, օրինակ՝ `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`։

Նախընտրեք մատակարարի՝ իրական արգելափակման դեպքում վերադարձվող ամենաերկար և միանշանակ արտահայտությունը։ Կասկածի դեպքում նախ հետևեք միացման `lastError`-ին, ապա ավելացրեք ճշգրիտ ձևակերպումը։

## Նշված միացման վերականգնում

Տերմինալային `banned` / `deactivated` վիճակները **երբեք ինքնաբերաբար չեն վերականգնվում** (դրանք բացառված են կանխարգելիչ վերականգնման պարբերական ստուգումից․ ինքնուրույն վերականգնվում են միայն `unavailable` սպասման ժամանակահատվածները)։ Օպերատորը պետք է հստակորեն մաքրի դրանք․

1. **Կրկին փորձարկեք միացումը** — կառավարման վահանակի **Test** գործողությամբ
   (`POST /api/providers/{id}/test`)․ հաջող փորձարկումը `testStatus`-ը վերադարձնում է
   `active` վիճակի և մաքրում է սխալի դաշտերը։
2. **Կրկին նույնականացեք / խմբագրեք հավատարմագրերը** — OAuth մատակարարների համար կրկին գործարկեք մուտքի
   / թարմացման հոսքը․ մատակարարի ստեղծման/ներմուծման երթուղիները սահմանում են `isActive = true`։
3. **Կրկին միացրեք միացումը** — եթե ավտոմատ անջատումը սահմանել է `isActive = false`
   (`all` շրջանակի դեպքում կամ `subscription` շրջանակի դեպքում՝ OAuth/cookie/սեսիա օգտագործող միացման համար),
   հաշիվը շտկելուց հետո կրկին միացրեք այն։

«Արգելափակման նշումը մաքրելու» առանձին կոճակ չկա․ վերականգնումը կատարվում է կրկնակի փորձարկմամբ, կրկնակի նույնականացմամբ կամ կրկնակի միացմամբ՝ համաձայն
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)-ում նկարագրված տերմինալային վիճակների ընդհանուր կանոնի։

## Փորձարկման մեկուսացում (բոլոր մոդելների փորձարկում)

**Փորձարկումից ծագած ձախողումը** (`runAsProbe`-ի ներսում կատարվող՝ բոլոր մոդելների փորձարկման / աշխատունակության ստուգման փոխանցումները) երբեք չի հեռացնում միացումը ավազանից (#9817)․ այն **գրանցվում է տեսանելիության համար** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), սակայն բաց է թողնում երթուղավորման **բոլոր** փոփոխությունները՝ սպասման ժամանակահատվածները, տերմինալային վիճակները (`banned` / `deactivated` / `credits_exhausted`), առանձին մոդելների արգելափակումները, մատակարարի circuit breaker-ը, 5 րոպեանոց քվոտայի քեշը, OAuth տոկենի թարմացումը և ավտոմատ անջատումը։ Ապաակտիվացում է առաջացնում միայն իրական հարցման ուղու ձախողումը։ Գրանցված սխալն այն է, ինչի շնորհիվ նշված հաշիվը տեսանելի է դառնում կառավարման վահանակում՝ միաժամանակ շարունակելով սպասարկել տրաֆիկը։

Որոշման միասնական կետը `shouldIsolateProbeFailures()`-ն է
(`src/shared/utils/probeOrigin.ts`), որը կիրառվում է **յուրաքանչյուր** վայրում, որտեղ փորձարկումից ծագած ձախողումը կարող է փոխել երթուղավորման վիճակը․

- `markAccountUnavailable` (`auth.ts`) — միայն գրանցում (`lastError`-ի չմշակված տեքստ,
  `lastErrorType`, `errorCode`, `lastErrorAt`․ միտումնավոր **առանց**
  `backoffLevel`-ի, քանի որ այն կգործարկեր ընտրության պահին ավտոմատ նվազեցումը և կջնջեր
  գրառումը)
- `maybeAutoDisableBannedAccount` — ավտոմատ անջատում չկա
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (միայն գրանցում,
  առանց տերմինալային `credits_exhausted` վիճակի), GEO_BLOCKED (առանց 24-ժամյա բացառման),
  MODEL_NOT_FOUND (առանց `lockModel`-ի), codex 429-ի դեպքում հաշիվների հերթափոխով failover
  (առանց `markCodexScopeRateLimited`-ի, պահպանվող `rate_limited_until`-ի և
  սեսիայի կապվածության մաքրման), `persistCodexQuotaState` (առանց քվոտայի վիճակի գրառման
  և քեշի անվավերացման), `recordKeyHealthStatus` (բանալու աշխատունակության rotator-ը
  մնում է անփոփոխ)
- OAuth թարմացում — թե՛ executor-ի հիմքում կատարվող կանխարգելիչ թարմացումը
  (`base.ts` `execute()`, թարմացման տոկենի հերթափոխը չի սպառվում), թե՛
  `chatCore`-ում 401/403-ի արձագանքային ուղին (առանց `expired` ապաակտիվացման)
- `chat.ts` — մատակարարի circuit breaker-ը և 5 րոպեանոց քվոտայի քեշը
  (`markAccountExhaustedFrom429`) երբեք չեն վատթարանում

Գրանցված սխալն այն է, ինչի շնորհիվ նշված հաշիվը տեսանելի է դառնում կառավարման վահանակում՝ շարունակելով սպասարկել տրաֆիկը։ Նշում․ փորձարկման գրառումը պահում է սխալի **չմշակված**
(չկրճատված) տեքստը՝ ի տարբերություն իրական ուղու `slice(0,100)` կրճատման։

Այն օպերատորները, որոնք բոլորի փորձարկումն օգտագործում են որպես սպասարկման գործիք, կարող են վերականգնել նախկին վարքագիծը (փորձարկումը հաշվվում է որպես իրական գեներացում) հետևյալ տարբերակներից որևէ մեկով․

- `probeCanDisable` կարգավորմամբ (`POST /api/settings`՝
  `{"probeCanDisable": true}` մարմնով կամ `key_value` տվյալների բազայի ուղղակի խմբագրմամբ), կամ
- **`PROBE_CAN_DISABLE=true`** գործառույթի դրոշով (միջավայրի կամ տվյալների բազայի վերասահմանում․ գերակայում է
  կարգավորման նկատմամբ)։

Անվտանգ խափանում․ եթե դրոշի կամ կարգավորումների որոնումը սխալ է առաջացնում, մեկուսացումը մնում է ՄԻԱՑՎԱԾ։

## Սկզբնաղբյուր ֆայլեր

| Խնդիր                                         | Ֆայլ                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Ազդանշանների աղյուսակներ + համընկնում         | `open-sse/services/accountFallback.ts`                                                                        |
| Վերջնական վիճակի սահմանում / պահպանում        | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Ավտոմատ անջատման ընդգրկույթ                   | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Ներտողային դասակարգում                        | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Վերջնական վիճակի վերականգնման բացառում        | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Հատուկ հիմնաբառերի բեռնում գործարկման ժամանակ | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Կարգավորումների միջերես                       | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
