# Account-Ban / Banned-Keyword Detection (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute սկանավորում է վերին հոսքի սխալի պատասխանները՝ գտնելու ազդանշաններ, որոնք ցույց են տալիս մատակարարին** հաշիվը մշտապես մեռած է** (կասեցված / ապաակտիվացված / ToS-արգելված) և, երբ համընկնում է, տեղափոխում է այդ կապը** տերմինալ `banned` վիճակ** այնպես որ այն այլևս ընտրված չէ հարցումների համար: Սա այն է, ինչ** Կարգավորումներ → Ճկունություն → Արգելված հիմնաբառեր** կարգավորումների քարտի կարգավորումները («Հավելյալ հիմնաբառեր, որոնք գործարկում են հաշվի մշտական արգելքի հայտնաբերումը: Ներկառուցված հիմնաբառերը միշտ կիրառվում են»:):

Այս էջը ներկայացնում է ներկառուցված ցանկը, հայտնաբերման հոսքը, դրա շրջանակը, ինչպես անվտանգ կերպով ավելացնել հատուկ հիմնաբառեր և ինչպես վերականգնել դրոշակավորված կապը: Տերմինալային վիճակը ինքնին ճկունության մոդելի մաս է կազմում — տե՛ս [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Տերմինալ վիճակներ»):

**Ճշմարտության աղբյուր.** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), գումարած `open-sse/services/errorClassifier.ts` ոչ տերմինալ ստուգման դասի համար (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) և այն սպառող 403 մասնաճյուղի համար:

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
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Խաղը ա** մեծատառերի նկատմամբ զգայուն ենթատող** որոնել պատասխանի վրա** մարմինը** (`isAccountDeactivated`, `accountFallback.ts`).
- Ա** ներկառուցված** հիմնաբառը հաշվվում է միայն մատակարարի սեփական խոսքերով: HTML էջը գալիս է պրոքսիից կամ CDN ից՝ մատակարարի դիմաց, ուստի դա դատավճիռ չէ: Հիմնաբառը, որը սխալը կրկնվում է միայն չակերտների միջև (`Unknown value: '...'`) նույնպես մեկ չէ:** Պատվերով** հիմնաբառերը բացառություն չունեն:
- `banned` մշտական տերմինալացումը կրակում է արգելված ազդանշանային մարմնի վրա ցանկացած HTTP կարգավիճակի դեպքում** բացառությամբ 408, 429 և 5xx** (անցողիկ կարգավիճակը, որը մեջբերում է միայն արգելքի արտահայտությունը, արգելք չէ), `markAccountUnavailable` → `checkFallbackError` միջոցով: Ավելի նեղ**`deactivated`** պիտակը գրված է inline `chatCore.ts` ուղու վրա**HTTP 401 / 403** (դասակարգվում է `classifyProviderError` → `ACCOUNT_DEACTIVATED` միջոցով), երբ կապը չունի պահեստային API ստեղներ, և վերը նշված կարգավորումն այն անջատում է: Մեկնելով կամ իր շրջանակից դուրս, այդ ճանապարհը գրում է `banned` և թողնում `isActive` այնպես, ինչպես կա: Նկատի ունեցեք, որ `markAccountUnavailable()` ճանապարհը գրում է _different_ տերմինալի կարգավիճակ —**`expired`** — նույն `ACCOUNT_DEACTIVATED` ազդանշանի համար ( `resolveTerminalConnectionStatus` միջոցով), այնպես որ նույն արգելքը կարող է հայտնվել որպես `deactivated` կամ `expired` կախված նրանից, թե որ ճանապարհն է մշակել պատասխանը: (Հին կոդի մեկնաբանության մեջ ասվում է «երբ 401 մարմինը պարունակում է այս տողերը», —, որը թերագնահատում է ներկայիս վարքագիծը:)
- `banned` կապը բացառվում է ընտրությունից ամենուր, որտեղ տերմինալի կարգավիճակները զտված են (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`):

## Scope — որոնց մատակարարները սկանավորվում են

**Բոլոր մատակարարները:** Ստուգումն իրականացվում է ընդհանուր սխալների մշակման խողովակաշարում, որ յուրաքանչյուր ձախողված հարցումը հոսում է —** ոչ** gated to OAuth/subscription scrapers. Ստացված տերմինալային վիճակը մեկ է** կապ** , ոչ ըստ մատակարարի:

Ասել է թե՝ ներկառուցված _strings_-ն ուղղված է դեպի subscription/OAuth մատակարարների՝ իրական արգելքի ռիսկով (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity): API-բանալու մատակարարը կգործարկի դետեկտորը միայն այն դեպքում, եթե դրա սխալի մարմինը բառացիորեն պարունակում է ենթատողերից մեկը:

`autoDisableBannedScope` (`all` | `subscription`, լռելյայն `all`) վերահսկում է, թե արդյոք համընկնում է նաև `isActive=false`: `subscription` նշանակում է մուտքի ոճի տեղեր (վճարովի բաժանորդագրություններ և անվճար հաշիվներ, ներառյալ վեբ-քուքիների նիստերը): Այն դեռևս գրանցում է `testStatus=banned` կանխավճարային API ստեղների համար, բայց դրանք թողնում է երթուղային լողավազանում: Երկարակյաց դիզայնը յուրաքանչյուր մատակարարի և մեկ հաշվի անտեսումն է. գլոբալ ցուցակը առաջին կտրվածքն է:

Եթե `autoDisableBannedAccounts` անջատված է (կանխադրված) կամ շրջանակից դուրս, մերժված հաշիվը պահպանում է `isActive=true`: Այն դեռևս երթևեկություն չի ստանում, քանի որ միայն `banned` կարգավիճակը բացառում է այն ընտրությունից, և պարբերական հավատարմագրային-առողջական թեստը բաց է թողնում այն. հավատարմագրման թեստը չի ապացուցում, որ վերին հոսանքը վերացրել է մերժումը: Ֆոնային աշխատանքները, որոնք ինքնուրույն զանգահարում են հոսանքին հակառակ (մոդելի համաժամացում, մոդելի առողջության ստուգում, քվոտայի պինգեր և արթնացումներ, վարկերի վերակայում, ամենօրյա գրանցում) նույնպես բաց են թողնում `banned` հաշիվը: Նշանների թարմացումը, կապի ձախողված փորձարկումը կամ նոր սառեցումը չեն փոխարինում միացված հաշվի `banned` կարգավիճակին:

## Պատվերով արգելված հիմնաբառեր

Ավելացնել կամ հեռացնել հիմնաբառեր** Կարգավորումներ → Resilience → Արգելված հիմնաբառեր** (պահպանվում էր որպես `customBannedSignals` գլոբալ կարգավորում `PATCH /api/settings` միջոցով): Նրանք են** ավելացվել է** ներկառուցված ցանկը — երբեք չի փոխարինում — և տաք-վերաբեռնում պահելու ժամանակ (և գործարկման ժամանակ) `setCustomBannedSignals()` միջոցով: Յուրաքանչյուր հիմնաբառ սահմանված է 200 նիշով; զանգվածի երկարության սահմանափակում չկա:

**⚠ Կեղծ-դրական ռիսկ — ընտրել կոնկրետ արտահայտություններ:** Հայտնաբերումը հում ենթալարի համընկնում է ողջ պատասխան մարմնի վրա, և համընկնումն է** մշտական** (1 տարվա սառեցում, ձեռքով վերականգնում): Լայն հիմնաբառը կարող է արգելել միանգամայն առողջ կապը.

- **Վատ:** `quota`, `limit`, `error`, `denied` — հայտնվում են շատ անցողիկ սխալներում։
- **Լավ:** լրիվ արգելող նախադասություններ, օրինակ՝ `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Նախընտրեք ամենաերկար միանշանակ արտահայտությունը, որը մատակարարը վերադարձնում է իրական արգելքի դեպքում: Եթե կասկածում եք, նախ դիտեք կապի `lastError`, ապա ավելացրեք ճշգրիտ ձևակերպումը:

## Նշված կապի վերականգնում

Տերմինալ `banned` / `deactivated` պետություններ** երբեք ավտոմատ վերականգնում** (դրանք բացառվում են proactive-recovery tick — միայն `unavailable` cooldowns-ը վերականգնվում են ինքնուրույն): Օպերատորը պետք է հստակորեն մաքրի դրանք.

1. **Կրկին փորձարկեք կապը** — վահանակը** Փորձարկում** գործողություն (`POST /api/providers/{id}/test`); հաջող զոնդը զրոյացնում է `testStatus` `active` ի և մաքրում սխալի դաշտերը:
2. **Կրկին նույնականացնել / խմբագրել հավատարմագրերը** — OAuth պրովայդերների համար, նորից մուտք գործեք; API բանալի մատակարարների համար պահեք նոր բանալի: Մատակարարի create/import երթուղիները սահմանել են `isActive = true`: Միայն խորհրդանշական թարմացումը չի մաքրում միացված հաշիվը:
3. **Կրկին միացրեք կապը** — եթե ավտոմատ անջատեք `isActive = false` ը (ընդգրկույթը `all`, կամ `subscription` OAuth/cookie/session կապի համար), նորից միացրեք այն հաշիվը շտկելուց հետո: Եթե հաշիվը մնացել է միացված, անջատեք այն և նորից միացրեք: Ամեն դեպքում, հավատարմագրման հաջորդ պարբերական թեստը կարող է մաքրել կարգավիճակը, բացառությամբ Kimi կոդավորման հաշիվների, որոնց մերժումներից ոչ մի կապի փորձարկում չի մաքրվում:

Չկա առանձին «մաքրել արգելքի դրոշը» կոճակը — վերականգնումը վերստուգում է, վերահաստատում կամ նորից միացնում, որը համապատասխանում է [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ի ընդհանուր տերմինալի վիճակի կանոնին:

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
