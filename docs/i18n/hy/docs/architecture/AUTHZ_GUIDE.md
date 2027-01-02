# Authorization Guide (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Ճշմարտության աղբյուրը.** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ունի երթուղու մասին տեղեկացված թույլտվության խողովակաշար, որն ապահովում է API յուրաքանչյուր հարցում: Դասակարգումն է** դետերմինիստական** և** fail-փակված** — ամեն ինչ, որը չի կարող դասակարգվել, ավարտվում է որպես `MANAGEMENT` և պահանջում է նստաշրջան կամ կառավարման կարգի նշան: Այս էջը բացատրում է երթուղիներ պահպանող կամ նոր վերջնակետեր նախագծող ինժեներների մոդելը:

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Աղբյուր՝ [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Երկու հաստատման ռեժիմ

### 1. API բանալի (կրող)

Օգտագործվում է OpenAI/Anthropic/Gemini-compatible հաճախորդի APIs և կառավարման մի քանի երթուղիների համար, երբ բանալին ունի `manage` շրջանակ:

```
Authorization: Bearer <api-key>
```

Վավերացվել է `isValidApiKey()` / `extractApiKey()` ի կողմից `src/sse/services/auth.ts` ում և վերաարտահանվել `src/shared/utils/apiAuth.ts` միջոցով: Վավերացնողը նաև ընդունում է `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars-ը որպես մշտական անցման բանալիներ (թողարկում #1350):

### 2. Վահանակի նստաշրջան (auth_token թխուկ)

Վահանակի էջերի և ադմինիստրատորի գործողությունների համար:

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Թխուկը նստաշրջան է միայն այն ժամանակ, երբ JWT ստուգում է** և** կրում է `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Թխուկի յուրաքանչյուր սպառող (վահանակի երթուղու պահակ (`isDashboardSessionAuthenticated()`), authz խողովակաշարի թարմացում, WebSocket ձեռքսեղմում, կենդանի սերվեր, `/api/settings/require-login`, `/api/auth/status`) անցնում է այդ օգնականով։ `JWT_SECRET` հետ ստորագրված այլ JWTs գոյություն ունեն — Cursor CLI անցումը հատում է `iss "omniroute" / aud "cursor-cli"` նշանները հիմնական սեփականատերերի համար — և երբեք նիստեր չեն (#13298):

Ստուգված է `isDashboardSessionAuthenticated()` ի կողմից `src/shared/utils/apiAuth.ts` ում: Խողովակաշարը ավտոմատ կերպով թարմացնում է JWT ն, երբ դրա 30-օրյա ժամկետում մնացել է 7 օրից պակաս:

Նիստը կարող է ավարտվել նաև մինչև դրա 30 օրը լրանալը, քանի որ յուրաքանչյուր minter անցնում է `mintDashboardSessionToken` (արձակման ժամանակը `iat` և id `jti`) և ստուգիչը ստուգում է երկու կարգավորում՝ `sessionsValidAfter`, սահմանված է գաղտնաբառի փոփոխությամբ, այնպես որ յուրաքանչյուր նիստ, որը թողարկվել է նախքան այն դադարեցնել ստուգումը (գաղտնաբառը փոխած բրաուզերը ստանում է թարմ քուքի) և `revokedDashboardSessions`, որին `POST /api/auth/logout`-out-ն ավելացնում է `jti`: Ավելի հին թողարկման կողմից կազմված նիստերը ոչ մի պահանջ չունեն և վավեր են մինչև գաղտնաբառի առաջին փոփոխությունը: Եթե կարգավորումները հնարավոր չէ կարդալ, նիստը վստահելի չէ:

Որոշ կառավարման երթուղիներ ընդունում են** կամ** ռեժիմ՝ թխուկ OR `Bearer <key>` երբ API ստեղնն ունի `manage` (կամ `admin`) շրջանակ: Սա այն է, ինչը հնարավորություն է տալիս «կարգավորելի API զանգերի միջոցով» աշխատանքային հոսքը ավելացված v3.8-ում:

#### Լրացուցիչ OIDC մուտքի դարպաս (#6973)

Վահանակի ադմինիստրատորի մուտքն աջակցում է նաև** միանալ** OIDC (OpenID Connect) հոսքը լռելյայն գաղտնաբառի մուտքի կողքին — գաղտնաբառը երբեք չի հեռացվում, միայն լրացվում է.

- Հաշմանդամ, եթե `settings.oidcEnabled === true`** և** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` բոլորը կազմաձևված են (Կարգավորումներ → Auth): `GET /api/auth/oidc/login` հակառակ դեպքում վերադարձնում է `400` :
- `GET /api/auth/oidc/login` հայտնաբերում է `authorization_endpoint` թողարկողի `/.well-known/openid-configuration` ից (վերադարձ դեպի `<issuer>/authorize`), կառուցում է URI վերահղումը մուտքային հարցումից (`x-forwarded-proto` -aware) և վերահղում դեպի IdP ՝ `httpOnly` `oidc_state` թխուկի մեջ պահվող պատահական `state` ով:
- `GET /api/auth/oidc/callback` վավերացնում է `state`, փոխանակում է թույլտվության կոդը և ստուգում է ID նշանի ստորագրությունը թողարկողի JWKS միջոցով (`jose`'s `createRemoteJWKSet`, քեշավորված մեկ JWKS URI) `issuer`/`audience` չեկերի միջոցով: Վահանակի մուտքի համար պահանջվում է ոչ դատարկ `oidcAllowedSubjects` ցուցակ, `oidcAdmissionClaim` քաղաքականություն կամ երկուսն էլ: Թեմայի ցանկը համապատասխանում է `sub` կամ `email` միայն այն դեպքում, երբ `email_verified === true`: Հայցադիմումի կամընտիր քաղաքականությունը վերցնում է կետերով առանձնացված ID-token-ի պահանջի ուղին (օրինակ՝ `realm_access.roles`) և ընդունված արժեքների զանգված. լուծված պահանջը պետք է լինի տողերի զանգված, որը պարունակում է առնվազն մեկ ընդունված արժեք: Եթե երկու քաղաքականությունը կազմաձևված է, երկուսն էլ պետք է անցնեն: Missing/malformed հայցերը ձախողվում են փակվել, և առանց որևէ քաղաքականության, հետ կանչը մերժում է մուտքը (`not_configured`): Միայն առարկայի համար գոյություն ունեցող կազմաձևերը շարունակում են մնալ անփոփոխ:
- Keycloak-ը սովորաբար քարտեզագրում է ոլորտի դերերը մուտքի նշանների մեջ, ոչ թե պարտադիր ID նշանների: `admin` տիրույթի դերը պահանջելու համար այս հաճախորդի համար կազմաձևեք արձանագրության քարտեզագրիչ, որն իր մեջ ներառում է `realm_access.roles`**ID նշան** , ապա `oidcAdmissionClaim` ին դրեք `{ "path": "realm_access.roles", "values": ["admin"] }`: Ստուգեք փաստացի ID-token-ի հայցը այս հաճախորդի համար՝ նախքան միայն դերի ընդունումը միացնելը. հավելվածը չի կարդում մուտքի նշանների դերերը: IdP կողմի նշանի մերժումը կարող է լրացնել, բայց չի փոխարինել այս հայտի կողմից ստուգումը:
- Հաջողության դեպքում այն նշում է նույն 30-օրյա `auth_token` JWT գաղտնաբառի մուտքի խնդիրները (`src/app/api/auth/login/route.ts`), գումարած `oidc: true` պնդումը, որը նշում է, թե ինչպես է բացվել նիստը: Վահանակի նիստի խողովակաշարի մնացած մասը (ավտո թարմացում, թխուկների դրոշակներ) անփոփոխ է — OIDC միայն փոխարինում է, թե ինչպես է քուքի ձևավորումը, այլ ոչ թե այն, ինչ տալիս է: Լռելյայնորեն, IdP roles/groups ի փոփոխությունները չեն անվավերացնում առկա OmniRoute նիստերը. դուրս գալը, գաղտնաբառի ռոտացիան կամ աշխատաշրջանի ժամկետի ավարտը դեռևս կառավարում է նրանց կյանքի տևողությունը: Դա փոխելու համար տես [OIDC նստաշրջանի վերավավերացումը](#oidc-session-revalidation) :
- Յուրաքանչյուր `oidc*` կարգավորում `currentPassword` `oidcEnabled`, `oidcDisablePasswordLogin` `401 PASSWORD_MISMATCH` `oidcIssuer`, `oidcClientId`, `oidcClientSecret` `400 PASSWORD_REQUIRED` `oidcAllowedSubjects`, `oidcAdmissionClaim` `PATCH /api/settings` `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) գտնվում է `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`). `oidcDisablePasswordLogin` հրաժարվում է _login_ (`POST /api/auth/login`) գաղտնաբառից, սակայն պահպանում է պահված գաղտնաբառի հեշը և վերահաստատումը դեռևս ստուգում է `currentPassword` դրա դեմ:
- `corsOrigins` և `bruteForceProtection` նույնպես `SECURITY_IMPACTING_SETTINGS_KEYS` ում են. թուլացնելը կամ թուլացնում է մուտքի պաշտպանությունը, այնպես որ նրանք վերցնում են նույն `currentPassword` վերահաստատումը (Անվտանգության ներդիրը պահանջում է դա), և JSON import-ը թողնում է դրանք:
- Անվտանգության քաղաքականության յուրաքանչյուր բանալի — `SECURITY_IMPACTING_SETTINGS_KEYS` գրառումները, ամեն `oidc*` ստեղն և վահանակի նիստի վիճակը — է** միայն օպերատորի համար** `PATCH /api/settings` վրա. API կառավարման շրջանակով ստեղնը կամ `oma_` մուտքի նշանը մերժվում է `403` ով, նույնիսկ երբ այն ուղարկում է ճիշտ `currentPassword`, և մերժումը ստուգվում է որպես `settings.update_failed` `reason: OPERATOR_REQUIRED` ով (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`): Սովորական կարգավորումները (թեման, ցուցադրման նախապատվությունները) մնում են գրելի `manage` ստեղնի կամ `admin` մուտքի նշանի համար: Ինքնին `/api/settings` ի (և `/api/settings/require-login` ի) յուրաքանչյուր մուտացիա նույնպես կարիք ունի `admin` մուտքի նշանի շրջանակի (`ADMIN_MUTATION_EXACT_PATHS` `src/server/authz/accessScopes.ts` ում, ճշգրիտ ուղու համընկնում); `GET` մնում է `read`, իսկ մյուս `/api/settings/*` ենթաերթուղիները (proxies, combo defaults, model aliases, compression, purges...) պահպանում են մեթոդի կողմից ենթադրվող `write` շրջանակը, բացառությամբ վստահված անձի, որը ստանում է նոր հասցե և պահպանում է իր պահպանված հավատարմագիրը (`src/lib/api/savedCredentialAddress.ts`), որին անհրաժեշտ է `admin`:
- `POST /api/settings/import-json` բաց է թողնում այդ վերահաստատումը, ուստի այն բացում է `IMPORT_STRIPPED_SETTINGS_KEYS` ի բոլոր ստեղները (նույն ֆայլը) նախքան գրելը. գաղտնաբառը և `currentPassword`, յուրաքանչյուր `SECURITY_IMPACTING_SETTINGS_KEYS` մուտքագրումը և վահանակի նստաշրջանի վիճակը (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`): Հետևաբար, ավելի հին կրկնօրինակի ներմուծումը չի կարող վերականգնել այն նիստը, որտեղ գաղտնաբառի փոփոխությունը կամ դուրս գալն արդեն ավարտված է:

#### OIDC նիստի վերավավերացում

`oidcSessionRevalidationMinutes` (կանխադրված `0` = անջատված է, առավելագույնը `1440`) ստիպում է OmniRoute նորից հարցնել ինքնության մատակարարին, թե արդյոք OIDC վահանակի նիստը կարող է շարունակվել: `15` ողջամիտ սկիզբ է: Սահմանեք այն `PATCH /api/settings` ով: Այն պետք է `STORAGE_ENCRYPTION_KEY`; առանց մեկի հարցումը ձախողվում է `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` ով: Գաղտնաբառի և գաղտնաբառի նիստերը և OIDC նշանները `/v1/*` ում չեն ազդում:

**Ինչպես է այն աշխատում:** Մուտք գործելու ժամանակ թարմացման նշանը պահվում է սերվերում՝ գաղտնագրված, այդ նստաշրջանի արձանագրության մեջ: Այն երբեք չի դրվում թխուկի, տեղեկամատյանի կամ API պատասխանի մեջ: Ընդմիջումից հետո, վահանակն օգտագործող անձի հաջորդ հարցումը գործարկում է ստանդարտ `grant_type=refresh_token` զանգ (`src/lib/auth/oidcSessionRevalidation.ts`): Զուգահեռ հարցումները կիսում են մեկ զանգ, և պտտվող թարմացման նշանը պահվում է մինչև նիստի շարունակությունը:

| Մատակարարի պատասխանը                                                                       | Արդյունք                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Հաջողություն՝ ID նշանով նույն `iss` և `sub` համար, որը անցնում է ընդունելության կանոնները  | Նիստը շարունակվում է                                                                                                                                                          |
| Հաջողություն առանց ID նշանի                                                                | Նիստը շարունակվում է, եթե ընթացիկ թույլտվությունների ցանկը դեռ համընկնում է թեմայի կամ հաստատված էլ.փոստի հետ, որը պահպանվել է մուտքի ժամանակ.** դերերը կրկին չեն ստուգվում** |
| Անվավեր ID նշան, մեկ այլ օգտվող կամ օգտվող, ով այլևս չի անցնում մուտքը                     | Նիստն ավարտվում է                                                                                                                                                             |
| `invalid_grant`                                                                            | Նիստն ավարտվում է                                                                                                                                                             |
| Ժամկետանց, ցանցի սխալ, 5xx կամ այլ սխալ, օրինակ՝ `invalid_client` (սխալ հաճախորդի գաղտնիք) | Ամեն րոպե կրկին փորձված; նիստն ավարտվում է ևս 10 րոպե անց                                                                                                                     |

Ավարտված նիստը մերժվում է ամենուր, որտեղ թխուկն ընդունվում է, և ստուգվում է որպես `auth.oidc.session_ended` `reason` ով և `sessionFingerprint`: Երբ կարգավորումների փոփոխությունն ավարտում է միանգամից մի քանի նիստ, մեկ տողը մատնահետքի փոխարեն կրում է իրենց `count` :

**Չեղարկման հետաձգում.** Մատակարարից հեռացված օգտատերը կարող է շարունակել օգտագործել վահանակը մինչև հաջորդ ստուգումը, այդպիսով մինչև ընդմիջում: Եթե մատակարարին հնարավոր չէ կապ հաստատել, կամ ներդիրը միայն հարցում է, սահմանաչափը ընդմիջումն է՝ գումարած 10 րոպե: Գործողության սովորական ժամկետը դեռ գործում է. այս ռեժիմը կարող է ավարտվել միայն մեկ նստաշրջանից ավելի վաղ:

**Սահմանափակումներ և կողմնակի ազդեցություններ.**

- **Պահանջվում է թարմացման նշան:** Եթե մատակարարը չի վերադարձնում որևէ մեկը, ապա մուտքը ձախողվում է `oidc_error=no_refresh_token` փոխանակ բացելու նիստ, որը չի կարող ստուգվել: Որոշ մատակարարների կարիք ունեն `offline_access` `oidcScopes` ում: Նման նշանը կարող է գերազանցել մատակարարի սեփական SSO նիստը, ուստի այնտեղից դուրս գալը կարող է չավարտել OmniRoute նիստը: Սահմանեք `oidcSessionRevalidationMinutes` ավելի կարճ, քան մատակարարի թարմացման նշանի ժամկետը. հակառակ դեպքում յուրաքանչյուր ստուգում հանդիպում է ժամկետանց նշանի և ավարտում նիստը:
- **Դերերին անհրաժեշտ է թարմացված ID նշան:** OpenID Connect-ը թույլ է տալիս մատակարարին բաց թողնել այն: Այնուհետև դրամաշնորհի ավարտը դեռ ստուգվում է, և ընթացիկ subject/verified-email թույլտվությունների ցանկը կիրառվում է թեմայի վրա և ստուգված էլ․ հասցեն պահպանվել է մուտքի ժամանակ, սակայն հեռացված դերը չի նկատվում: Թարմացված ID նշանը, որը չունի հայցադիմում կամ հաստատված էլ.
- **Անգործուն ներդիրներ.** Թարմացումը կարող է համարվել որպես պրովայդերների գործունեություն: Միայն էջը բացելը կամ հարցումը ցուցիչի կամ ստեղնաշարի մուտքագրումից հետո մեկ րոպեի ընթացքում կարող է գործարկվել: Վահանակը ազդանշան է տալիս կարճատև `omniroute_active` թխուկի միջոցով, որը ոչինչ չի տալիս: Բաց թողնված ներդիրը շարունակում է հարցումը, բայց մերժվում է ընդմիջումից գումարած 10 րոպե հետո: Երբ մարդը վերադառնում է, ստուգումը կատարվում է այն ժամանակ, և նիստը շարունակվում է, եթե այն անցնի: Անհաջող ստուգումից հետո այդ ժամկետը վերջնական է:
- **Միացնելով ռեժիմը** ավարտում է առկա OIDC նիստերը, քանի որ դրանք թարմացման պահված նշան չունեն: Առանց այս հատկության թողարկումով բացված աշխատաշրջանները չունեն `oidc` նշան և չեն կարող տարբերվել գաղտնաբառի նիստերից. դրանք տևում են մինչև դուրս գալը, գաղտնաբառը փոխելը կամ ժամկետի ավարտը: Մինչ մեկն օգտագործվում է, լոգարիթմական նստաշրջանի թարմացումը առաջ է մղում դրա ժամկետը, եթե `DASHBOARD_SESSION_MAX_AGE_HOURS` ավելի կարճ բացարձակ սահման չի սահմանում: Փոխեք կառավարման գաղտնաբառը՝ դրանք միանգամից ավարտելու համար: Ռեժիմը միացնելը մերժվում է, քանի դեռ գաղտնաբառի մուտքն անջատված է, քանի որ առկա OIDC նիստերն ավարտվում են, և հաջորդ մուտքը կախված կլինի նրանից, որ մատակարարը կվերադարձնի թարմացման նշան:
- **Անջատելով ռեժիմը** ջնջում է բոլոր պահված թարմացման նշանները: Դուրս գալը, գաղտնաբառի փոփոխությունը և նիստի ավարտը նույնպես ջնջում են դրանք: Ժամկետանց գրառումը հեռացվում է հաջորդ նստաշրջանի գրելու կամ պլանավորված մաքրման ժամանակ (յուրաքանչյուր 6 ժամը մեկ), որն առաջինը լինի:
- **Փոխելով `oidcIssuer` կամ `oidcClientId`** ավարտում է ազդակիր նիստերը նրանց հաջորդ ստուգման ժամանակ: Նշանը երբեք չի ուղարկվում նոր մատակարարին:
- **Կառավարման գաղտնաբառի փոփոխություն** OIDC նիստից դուրս է գալիս նաև այդ բրաուզերը: Այն պետք է նորից մուտք գործի մատակարարի միջոցով:
- **Դուրս գալը տեղական է:** Այն ջնջում է պահված թոքենը, բայց չի չեղարկում այն մատակարարից:
- **Կրկնօրինակումներ.** Տվյալների բազայի ամբողջական կրկնօրինակը պարունակում է կոդավորված նշաններ, ինչպես մյուս պահված հավատարմագրերը: Արտահանման JSON մասը չի։

#### Լրացուցիչ TOTP երկգործոն մուտք (#16619)

Գրանցված է Settings → Security-ից; անջատված է մինչև օպերատորը միացնի այն (`src/server/auth/dashboardMfa.ts`):

- **Ինչ է այն ընդգրկում.** գաղտնաբառի մուտք (`POST /api/auth/login`, որին այնուհետև անհրաժեշտ է `POST /api/auth/mfa/verify`) և `omniroute connect` (`POST /api/cli/connect`, որը հրաժարվում է միայն գաղտնաբառով փոխանակումից և կոդն ընդունում է որպես `totp`):
- **Ինչն այն չի ներառում.** OIDC / SSO մուտքը (`/api/auth/oidc/callback`) չի պահանջում OmniRoute TOTP: Այն հիմնված է ինքնության մատակարարի սեփական երկրորդ գործոնի վրա, այնպես որ կիրառեք MFA IdP ում, եթե OIDC միացված է:
- **Վերականգնում** (կորցրած սարքը, վերականգնման կոդերը չեն մնացել, կամ գործոն, որն այլևս չի կարող ստուգվել, օրինակ՝ `STORAGE_ENCRYPTION_KEY` փոխելուց հետո):
  1. Վերագործարկեք սերվերը `OMNIROUTE_DISABLE_MFA=true` ով:
  2. Հոսթի վրա (loopback peer և loopback `Host`, օրինակ՝ `http://localhost:20128`), մուտք գործեք գաղտնաբառով: Երկրորդ գործոնը բաց է թողնվում միայն այդ ծագման համար. յուրաքանչյուր այլ ծագման դեռևս կարիք ունի ծածկագրի:
  3. Պարամետրերում → Security → Անջատել, մուտքագրեք գաղտնաբառը և թողեք կոդը դատարկ: `POST /api/auth/mfa/disable` ընդունում է առանց `code` մարմին միայն այն ժամանակ, երբ փոփոխականը սահմանված է, և հարցումը գալիս է հոսթից; այն դեռ պահանջում է վահանակի նիստը և ընթացիկ գաղտնաբառը և ստուգվում է որպես `auth.mfa.disabled` `secondFactor: "recovery_switch"` ով:
  4. Անջատեք `OMNIROUTE_DISABLE_MFA`, վերագործարկեք և անհրաժեշտության դեպքում նորից գրանցվեք:

## Երթուղու դասեր

`src/server/authz/types.ts` սահմանում է երեք դաս. ցանկացած երթուղի, որը չի կարող դասակարգվել դետերմինիստորեն, վերադառնում է `MANAGEMENT`:

| Դասարան      | Նկարագրություն                                                                                                                                            | Պահանջվում է վավերացում                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `PUBLIC`     | Բացահայտորեն անվտանգ երթուղիներ — մուտք, ելք, կարգավիճակ, առողջություն, ներբեռնման bootstrap:                                                             | Ոչ մեկը                                                                  |
| `CLIENT_API` | Մոդելների սպասարկման վերջնակետեր — `/api/v1/*`, `/api/v1beta/*`, գումարած `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Կրող բանալի, երբ արդյունավետ `REQUIRE_API_KEY` հատկանիշի դրոշը միացված է |
| `MANAGEMENT` | Վահանակի էջեր, կարգավորումներ, պրովայդերներ, ստեղներ, ադմինիստրատոր և ախտորոշման վերջնակետեր:                                                             | Վահանակի նստաշրջան OR կրող `manage` շրջանակով                            |

Մի քանի `MANAGEMENT` գործողություններ են** միայն օպերատորի համար** `manage` ստեղնը բավարար չէ: Պահպանված հավատարմագրերի արտահանում (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), կենդանի տվյալների վրա կրկնօրինակի վերականգնում (`POST /api/db-backups/import`, ներառյալ `dryRun=true`, `POST /api/db-backups` վերականգնում ըստ id, `POST /api/settings/import-json`), վերականգնման կետերի ոչնչացում (`DELETE /api/db-backups` մաքրում և `PATCH /api/db-backups`, քանի որ այն պահպանվում է, որովհետև դրա պահպանումը մղում է ավտոմատ էտում յուրաքանչյուր պահուստային տախտակի կամ լոկալ CLI սեսիայից հետո): Համաժամացման նշան (`POST /api/sync/tokens`) թողարկելու և `admin` CLI մուտքի նշանի (`POST /api/cli/tokens`) ձևավորումը պահանջում է վահանակի նիստ կամ տեղական CLI թեմա յուրաքանչյուր մուտքի ռեժիմում: Ցանկացած տիրույթի API ստեղները և `oma_` մուտքի նշանները օպերատորի հավատարմագրեր չեն. դրանք ստանում են `403`, երբ պահանջվում է: Չեկը ապրում է `src/lib/api/operatorCredential.ts` ում (`resolveOperatorCredential()` / `requireOperatorCredential()`): Մուտքի կարգավորումները փոխելը նույնպես միայն օպերատորի համար է. `POST /api/settings/require-login` — սահմանել կառավարման գաղտնաբառը / միացնել `requireLogin`) ընդունում է `403` այդ հավատարմագրերը `currentPassword` — `settings.update_failed` կա: Տեղական CLI և մուտքի անջատված օրինակը պահպանում են վերականգնման ուղին և կարող են գաղտնաբառ սահմանել առանց դրա, քանի որ երկուսն էլ կապված են տվյալների գրացուցակի սեփականատեր հոսթին:

Նոր գաղտնաբառը ավարտում է վահանակի նիստերը և դրանից առաջ թողարկված համաժամացման նշանները: Ավելի հին կրկնօրինակի վերականգնումը վերադարձնում է գաղտնաբառը, նիստերը և համաժամացման նշանները այնպես, ինչպես եղել են դրա պատրաստման ժամանակ:

## Խողովակաշար

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

Վստահելի ներքին վերնագրերը (սահմանված են `src/server/authz/headers.ts` ում):** զրկված է մուտքային հարցումներից** Մինչ դասակարգումը — հաճախորդները չեն կարող նախապես լրացնել `x-omniroute-auth-*` սուբյեկտի նմանակման համար:

### Քաղաքական պայմանագրեր

Յուրաքանչյուր երթուղու դաս ունի `src/server/authz/policies/` ի քաղաքականություն.

- **`publicPolicy`** (`policies/public.ts`) — միշտ վերադարձնում է `allow({ kind: "anonymous", id: "anonymous" })`:
- **`clientApiPolicy`** (`policies/clientApi.ts`) — քաղվածքները կրող, վավերացվում է `validateApiKey()` միջոցով: Անանուն է դառնում միայն այն դեպքում, երբ արդյունավետ `REQUIRE_API_KEY` հատկանիշի դրոշակն անջատված է: Արդյունավետ դրոշը լուծվում է `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) միջոցով, այնպես որ վահանակի առանձնահատկությունների դրոշները և շրջակա միջավայրի փոփոխականները հետևողականորեն կառավարում են `/api/v1/*`, `/api/v1beta/*` և կեղծանունները. լուծիչի ձախողումները փակ են: Թույլ է տալիս dashboard-sesion հարցումներ հաճախորդի API երթուղիներում (ներառյալ `/api/v1/models`, որն օգտագործվում է վահանակի մոդելների կատալոգում): Երբ Entra ID SSO միացված է, կրողը, որը կառուցվածքային առումով Entra նշան է (երեք base64url հատվածներ, `RS*` alg, `kid`) մշակվում է SSO մասնաճյուղի կողմից:** առաջ** `validateApiKey()` և դրա վճիռը վերջնական է — այն երբեք չի անցնում API-բանալու ուղին կամ դեգրադացիայից մինչև անանուն ճյուղը, ուստի նույնականացման մատակարարի խափանումը չի կարող դառնալ բաց մուտք: Ստատիկ API ստեղները չեն ազդում: Տես [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — ընդունում է վահանակի նիստը, մոդելի համաժամացման ներքին հարցումները (համընկնում է `/api/providers/[name]/(sync-models|models)` հետ) կամ ամբողջությամբ բաց է թողնում, եթե `isAuthRequired()` վերադարձնում է false: Վերադարձնում է 403 (`AUTH_001`), երբ կրող նշանն առկա է, բայց անվավեր, հակառակ դեպքում՝ 401: Նաև պարտադրում է երթուղու պահպանության մակարդակները (LOCAL_ONLY / ALWAYS_PROTECTED) նախքան որևէ auth մասնաճյուղ — տես [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) : LOCAL_ONLY ուղիները `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ում (այսօր՝ `/api/mcp/`) կարող են մուտք գործել ոչ հանգույցից, երբ կրող ստեղնը կրում է `manage`/`admin` տիրույթը կամ նեղ `mcp:connect` շրջանակը (`hasMcpConnectOrManageScope`), կամ վավերացված վահանակի նիստով. բոլոր մյուս LOCAL_ONLY ուղիները մնում են խիստ-loopback՝ անկախ շրջանակից:

Հաջող քաղաքականությունը `AuthSubject` ին վերադարձնում է `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` ով: Ներքևում գտնվող կառավարիչները կարող են այն կարդալ `assertAuth(request, "CLIENT_API")` միջոցով `src/server/authz/assertAuth.ts` ում՝ վավերացման տրամաբանությունը նորից գործարկելու փոխարեն:

## Հանրային երթուղիների ցանկ

`src/shared/constants/publicApiRoutes.ts` բացահայտ թույլտվությունների ցանկն է՝

Ցուցակը բաժանված է** ձեւավորել** և բաժանումը կրող է (GHSA-74g9-q8f6-793h). նախածանցը համընկնում է `startsWith()` հետ, ուստի այն նաև համընկնում է յուրաքանչյուր հարևան ճանապարհին, որը կիսում է իր առաջատար նիշերը: `/api/usage/om-usage` որպես նախածանց նշել է `/api/usage/om-usage<anything>` PUBLIC, և Next-ը որոշում է, որ `/api/usage/[connectionId]` — կարգավորիչը, որը չունի սեփական հեղինակություն:

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Միայն կարդալու երթուղիները հանրային են** միայն** անվտանգ մեթոդների համար. Նշում. `classifyRoute()` բացառում է `/api/v1/*` և `/api/v1beta/*` PUBLIC միջոցով — որոնք միշտ `CLIENT_API` են, ուստի կրող բանալի քաղաքականությունը դեռևս գործում է:

## Նոր երթուղու ավելացում

### Օրինակ 1 — Հանրային հաճախորդի API վերջնակետ (Bearer-auth)

`/api/v1/` և `/api/v1beta/` տակ գտնվող երթուղիները ավտոմատ կերպով դասակարգվում են որպես `CLIENT_API`: Միջանկյալ ծրագիրը կիրառում է Bearer ստուգումը. երթուղու մշակողները կարիք չունեն այն կրկնելու, բայց կարող են կարդալ սուբյեկտը, եթի դա օգտակար է:

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... մշակողի տրամաբանություն
}
```

### Օրինակ 2 — Կառավարման վերջնակետ (սեսիա կամ Bearer + manage)

Օգտագործեք `requireManagementAuth()`-ը `src/lib/api/requireManagementAuth.ts`-ից:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... մշակողի տրամաբանություն
}
```

`requireManagementAuth()`-ը հաջողության դեպքում վերադարձնում է `null` կամ JSON սխալ `Response`:

- 401 `AUTH_001` "Authentication required" — ընդհանրապես հավատարմագրեր չկան
- 403 — անվավեր Bearer **կամ** Bearer առկա է, բայց բանալին չունի `manage` / `admin` տիրույթը

`hasManageScope(scopes)`-ը վերադարձնում է true `"manage"` կամ `"admin"`-ի համար:

### Օրինակ 3 — Ավելացում հանրային թույլատրված ցուցակին

Ընտրեք հավաքածուն ըստ ձևի, ոչ թե հարմարության: Մեկ երթուղի մտնում է `PUBLIC_API_ROUTES_EXACT` (կամ `PUBLIC_READONLY_CORS_API_ROUTES` միայն GET-ի համար). միայն իսկական ենթածառ է մտնում `PUBLIC_API_ROUTE_PREFIXES`, և այն **պետք է ավարտվի `/` նշանով**: Միակ երթուղին նախածանցների ցուցակում տեղադրելը նաև հրապարակում է յուրաքանչյուր հարակից ուղի, որը կիսում է իր առաջատար նիշերը, ներառյալ ավելի ուշ ավելացված դինամիկ սեգմենտի քույրերը (GHSA-74g9-q8f6-793h): Թարմացրեք միավոր թեստերը `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` և `tests/unit/authz/classify.test.ts` հասցեներում:

## Շրջանակներ

Երեք անվանատարածք. Յուրաքանչյուր խաղաքար կարդում է միայն իր տողերը: Կողք-կողքի, ներառյալ այն, թե ինչու `manage` ձախողում է `scopeMatches` `read:compression` համար, և ինչու `read` մուտքի նշանը չի կարող `PATCH /api/keys/{id}`, [երեք շրջանակի անվանատարածք](../frameworks/MCP-SERVER.md#three-scope-namespaces) է:

API ստեղները կրում են `scopes` զանգված (պահվում է որպես JSON `api_keys.scopes` ում, տես `src/lib/db/apiKeys.ts`):

### Կառավարման շրջանակը

- `manage` / `admin` — `hasManageScope`. Կրողի մուտք դեպի կառավարման API երթուղիներ:
- `mcp:connect`, `self:usage`, `self:account-quota` և `policy:bypass-provider-quota` հավելյալ ճշգրիտ համընկնման շրջանակներ են: Նրանք նստում են դուրսը `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` բացում է միայն `/api/mcp/` ոչ օղակաձեւ փորագրումը:

### MCP գործիքների շրջանակներ

Կատալոգ և համապատասխան կանոններ (նույնական տող կամ `*` ով ավարտվող շնորհված շրջանակ). [MCP գործիքի շրջանակներ](../frameworks/MCP-SERVER.md#mcp-tool-scopes) : `MCP_SCOPE_LIST` ն `src/shared/constants/mcpScopes.ts` ում բնօրինակ տպագրված ենթաբազմություն է, ոչ թե ամբողջական կատալոգը: Կիրառումն իրականացվում է `open-sse/mcp-server/scopeEnforcement.ts` ում այն բանից հետո, երբ `resolveCallerScopeContext()` լուծում է շրջանակները MCP ի հաստատման տեղեկություններից, հարցումների մետատվյալներից կամ `OMNIROUTE_MCP_SCOPES`: `OMNIROUTE_MCP_ENFORCE_SCOPES=true` այն միացնում է գլոբալ (կանխադրված `false`), բայց այն միշտ ուժի մեջ է մտնում HTTP/SSE զանգահարողի համար, որի API ստեղնը զուրկ է `manage`/`admin` (տես `shouldForceScopeEnforcement()` `open-sse/mcp-server/scopeEnforcement.ts` ում), անկախ դրոշից:

### Մուտքի նշանի շրջանակներ

`read` / `write` / `admin` `oma_live_…` նշանների վրա, դասակարգված ըստ `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`): Այս վարկանիշը վերաբերում է միայն մուտքի նշանի հավատարմագրին: Տես [Կառավարման նույնականացում](../guides/MANAGEMENT-AUTH.md) :

## Auth Պահանջվում է Փոխարկել

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` որոշում է, թե արդյոք** ցանկացած** auth-ն ուժի մեջ է մտնում խնդրանքի համար.

- `settings.requireLogin === false` → auth-ը գլոբալ անջատված է, բացառությամբ միշտ պաշտպանված մակարդակի (տես [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) և այն զանգերի, որոնք տրամադրում են իր կողմից ընդունված հավատարմագրերը, որոնց անհրաժեշտ է API հավատարմագիրը `requireCredentialForManagementScopedKey()` CLI `manage` `admin` `src/lib/api/requireManagementAuth.ts` Միայն եզրակացության բանալիները մնում են բաց: Պաշտպանված հատկանիշի դրոշ գրելը (`REQUIRE_API_KEY`, անվտանգության մյուս դրոշները և SSRF / TLS / MCP-scope / sandbox դրոշները, որոնք թվարկված են [Feature Flags-](../reference/FEATURE_FLAGS.md#rest-api) ում) և պահպանելով PII դիմակավորման կարգավորումները (`PUT /api/settings/pii`) նույնպես շարունակում են հավատարմագրերի կարիք ունենալ:
- Գաղտնաբառ կազմաձևված չէ** և** no `INITIAL_PASSWORD` env var → bootstrap ռեժիմը թույլ է տալիս ներբեռնման հրաշագործին և loopback հարցումները, սակայն բացված ցանցային հարցումներին դեռևս անհրաժեշտ են հավատարմագրեր: PII `PUT /api/settings/pii`
- DB ցանկացած սխալ → չի փակվում (անվտանգ ըստ կանխադրման):

Հաճախորդի API բանալի կիրառումը `isRequireApiKeyEnabled()` ում օգտագործում է `src/shared/utils/featureFlags.ts`, ոչ թե ուղղակի `process.env.REQUIRE_API_KEY` ընթերցում: Սա կարևոր է տեղաբաշխված օրինակների համար. `REQUIRE_API_KEY` միացումը Dashboard → Feature Flags-ը պահպանում է DB վերափոխումը և անմիջապես ազդում `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` և հաճախորդի-API վավերացման այլ ստուգումների վրա, որոնք կիսում են այս օգնականը: Եթե առանձնահատկությունների դրոշի պահեստը հնարավոր չէ կարդալ, հաճախորդի API auth-ը չի փակվում և պահանջում է բանալի:

## Փոփոխություն, որը խախտում է համատեղելիությունը — v3.8.0

`/api/v1/agents/tasks/*` և `/api/resilience/model-cooldowns` էնդփոյնթերը **այժմ պահանջում են կառավարման աուտենտիֆիկացիա** (կոմիտ `588a0333`)։ Հաճախորդները, որոնք նախկինում ուղարկում էին սովորական API բանալի՝ առանց `manage` ծավալի, ստանում են `403`։ Միգրացիա. կամ տրամադրել բանալուն `manage` ծավալը API Keys վահանակում, կամ օգտագործել մուտք գործած վահանակի սեսիա։

## Վարքագծի փոփոխություն — v3.8.2

`/api/mcp/*` (հեռավոր MCP սերվերը) դեռևս LOCAL_ONLY է լռելյայն, բայց այժմ ընդունում է ոչ-loopback հարցումներ, երբ `Authorization: Bearer <api-key>` վերնագիրը կրում է `manage` ծավալը։ Հատվածը հստակորեն սահմանափակված է յուրաքանչյուր ուղու համար `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`-ի միջոցով `src/server/authz/routeGuard.ts`-ում. քույր LOCAL_ONLY նախածանցը `/api/cli-tools/runtime/*` դիտավորյալ չի շրջանցվում, քանի որ այն կարող է ստեղծել կամայական ենթապրոցեսներ։ Անանուն հարցումները `/api/mcp/*`-ին ոչ-loopback-ից շարունակում են վերադարձնել `403 LOCAL_ONLY` — ցանկացած նոր LOCAL_ONLY ուղու համար լռելյայնը մնում է խիստ-loopback։ Տես [Երթուղու պաշտպանության մակարդակներ](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)։

## Թեստավորում

- Միավորային թեստեր (Unit tests): `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`:
- Հանրային թույլատրված ցուցակ (Public allowlist): `tests/unit/public-api-routes.test.ts`:
- Կենտրոնացված գործարկում (Run focused): `node --import tsx/esm --test tests/unit/authz/classify.test.ts`:

## Վրիպազերծում

Խողովակաշարը միշտ նշում է պատասխանները հետևյալով.

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Հավաստագրված հարցումների համար վերին հոսանքով (կառավարողի կողմից) հարցումների վերնագրերը ներառում են նաև.

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Օգտագործեք `assertAuth(req, expectedClass)` կարգավորիչների ներսում — այն նետում է `AuthzAssertionError` `AUTHZ_NOT_INITIALIZED` կոդով, եթե միջնակարգ ծրագիրը շրջանցված է (օգտակար է թեստերում կազմաձևման ռեգրեսիաները որսալու համար):

## Տես նաև

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — նույնականացման նշիչ յուրաքանչյուր վերջնակետի համար
- [COMPLIANCE.md](../security/COMPLIANCE.md) — աուդիտի մատյան նույնականացման իրադարձությունների համար
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — երեք տիրույթի անվանատարածքներ և MCP գործիքի տիրույթի կատալոգ
- Աղբյուր: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
