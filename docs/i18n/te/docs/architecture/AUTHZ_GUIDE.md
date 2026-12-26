# Authorization Guide (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **సత్యానికి మూలం:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ప్రతి API అభ్యర్థనను గేట్ చేసే రూట్-అవేర్ ఆథరైజేషన్ పైప్లైన్ను కలిగి ఉంది. వర్గీకరణ ఉంది** నిర్ణయాత్మకమైన** మరియు** వైఫల్యం-మూసివేయబడింది** — వర్గీకరించబడని ఏదైనా `MANAGEMENT` గా ముగుస్తుంది మరియు సెషన్ లేదా మేనేజ్మెంట్-గ్రేడ్ టోకెన్ను డిమాండ్ చేస్తుంది. ఈ పేజీ ఇంజనీర్లు మార్గాలను నిర్వహించడం లేదా కొత్త ముగింపు పాయింట్లను రూపొందించడం కోసం నమూనాను వివరిస్తుంది.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> మూలం: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## రెండు ప్రామాణీకరణ మోడ్లు

### 1. API కీ (బేరర్)

కీ `manage` పరిధిని కలిగి ఉన్నప్పుడు OpenAI/Anthropic/Gemini-compatible క్లయింట్ APIs మరియు కొన్ని నిర్వహణ మార్గాల కోసం ఉపయోగించబడుతుంది.

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts` లో `isValidApiKey()` / `extractApiKey()` ద్వారా ధృవీకరించబడింది మరియు `src/shared/utils/apiAuth.ts` ద్వారా తిరిగి ఎగుమతి చేయబడుతుంది. వ్యాలిడేటర్ `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env varsను స్థిరమైన పాస్త్రూ కీలుగా కూడా అంగీకరిస్తుంది (ఇష్యూ #1350).

### 2. డాష్బోర్డ్ సెషన్ (auth_token కుక్కీ)

డాష్బోర్డ్ పేజీలు మరియు నిర్వాహక కార్యకలాపాల కోసం.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

కుకీ అనేది JWT ధృవీకరించినప్పుడు మాత్రమే సెషన్ అవుతుంది** మరియు** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`)ని కలిగి ఉంటుంది. కుక్కీ (డ్యాష్బోర్డ్ రూట్ గార్డ్ (`isDashboardSessionAuthenticated()`), authz పైప్లైన్ రిఫ్రెష్, WebSocket హ్యాండ్షేక్, లైవ్ సర్వర్, `/api/settings/require-login`, `/api/auth/status`) యొక్క ప్రతి వినియోగదారుడు ఆ సహాయకుడి గుండా వెళతారు. `JWT_SECRET` తో సంతకం చేయబడిన ఇతర JWTs — ఉన్నాయి Cursor CLI పాస్త్రూ కీ హోల్డర్స్ — కోసం `iss "omniroute" / aud "cursor-cli"` టోకెన్లు ఉన్నాయి మరియు అవి ఎప్పుడూ సెషన్లు కావు (#13298).

`src/shared/utils/apiAuth.ts` లో `isDashboardSessionAuthenticated()` ద్వారా ధృవీకరించబడింది. పైప్లైన్ దాని 30-రోజుల జీవితకాలంలో 7 రోజుల కంటే తక్కువ మిగిలి ఉన్నప్పుడు JWT ని స్వయంచాలకంగా రిఫ్రెష్ చేస్తుంది.

ఒక సెషన్ దాని 30 రోజులు ముగియకముందే ముగియవచ్చు, ఎందుకంటే ప్రతి minter `mintDashboardSessionToken` (ఒక ఇష్యూ సమయం `iat` మరియు ఒక id `jti`) గుండా వెళుతుంది మరియు వెరిఫైయర్ రెండు సెట్టింగ్లను తనిఖీ చేస్తుంది: `sessionsValidAfter`, పాస్వర్డ్ మార్పు ద్వారా సెట్ చేయబడింది, కనుక ఇది ధృవీకరించడం ఆపివేయబడుతుంది (పాస్వర్డ్ను మార్చిన బ్రౌజర్ తాజా కుక్కీని పొందుతుంది), మరియు `revokedDashboardSessions` `POST /api/auth/logout` సెషన్ను సైన్ అవుట్ చేయడానికి సైన్ అవుట్ చేయడానికి `jti` పాత విడుదల ద్వారా రూపొందించబడిన సెషన్లు క్లెయిమ్ చేయవు మరియు మొదటి పాస్వర్డ్ మార్చే వరకు చెల్లుబాటులో ఉంటాయి. సెట్టింగ్లను చదవలేకపోతే, సెషన్ విశ్వసించబడదు.

కొన్ని నిర్వహణ మార్గాలు అంగీకరిస్తాయి** గాని** మోడ్: API కీ `manage` (లేదా `admin`) పరిధిని కలిగి ఉన్నప్పుడు కుకీ OR `Bearer <key>`. ఇది v3.8లో జోడించబడిన " API కాల్స్ ద్వారా కాన్ఫిగర్ చేయదగిన" వర్క్ఫ్లోను ప్రారంభిస్తుంది.

#### ఐచ్ఛిక OIDC లాగిన్ గేట్ (#6973)

డాష్బోర్డ్ అడ్మిన్ లాగిన్ కూడా ఒక మద్దతు ఇస్తుంది** ఎంపిక** OIDC (OpenID కనెక్ట్) ప్రవాహం డిఫాల్ట్ పాస్వర్డ్ లాగిన్ — పాస్వర్డ్ లాగిన్ ఎప్పటికీ తీసివేయబడదు, అనుబంధంగా మాత్రమే:

- `settings.oidcEnabled === true` తప్ప డిసేబుల్** మరియు** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` అన్నీ కాన్ఫిగర్ చేయబడ్డాయి (సెట్టింగ్లు → Auth). `GET /api/auth/oidc/login` లేకపోతే `400` తిరిగి వస్తుంది.
- `GET /api/auth/oidc/login` జారీచేసేవారి `/.well-known/openid-configuration` నుండి `authorization_endpoint` కనుగొంటుంది (తిరిగి `<issuer>/authorize` కి వస్తుంది), ఇన్కమింగ్ అభ్యర్థన (`x-forwarded-proto` -aware) నుండి దారిమార్పు URI నిర్మిస్తుంది మరియు `httpOnly` `oidc_state` కుక్కీలో నిల్వ చేయబడిన యాదృచ్ఛిక `state` తో IdP కి దారి మళ్లిస్తుంది.
- `GET /api/auth/oidc/callback` `state` ధృవీకరిస్తుంది, అధికార కోడ్ను మార్పిడి చేస్తుంది మరియు `issuer`/`audience` తనిఖీలతో జారీ చేసినవారి JWKS (`jose` యొక్క `createRemoteJWKSet`, JWKS URI కి కాష్ చేయబడింది) ద్వారా ID టోకెన్ సంతకాన్ని ధృవీకరిస్తుంది. డాష్బోర్డ్ ప్రవేశానికి ఖాళీ లేని `oidcAllowedSubjects` జాబితా, `oidcAdmissionClaim` విధానం లేదా రెండూ అవసరం. `email_verified === true` ఉన్నప్పుడు మాత్రమే విషయ జాబితా `sub` లేదా `email` తో సరిపోలుతుంది. ఐచ్ఛిక దావా విధానం డాట్-వేరు చేయబడిన ID-టోకెన్ క్లెయిమ్ పాత్ (ఉదాహరణకు, `realm_access.roles`) మరియు ఆమోదించబడిన విలువల శ్రేణిని తీసుకుంటుంది; పరిష్కరించబడిన దావా తప్పనిసరిగా కనీసం ఒక ఆమోదించబడిన విలువను కలిగి ఉన్న స్ట్రింగ్ల శ్రేణి అయి ఉండాలి. రెండు విధానాలు కాన్ఫిగర్ చేయబడితే, రెండూ తప్పనిసరిగా పాస్ కావాలి. Missing/malformed క్లెయిమ్లు విఫలమయ్యాయి మరియు పాలసీ లేకుండానే కాల్బ్యాక్ లాగిన్ని నిరాకరిస్తుంది (`not_configured`). ఇప్పటికే ఉన్న సబ్జెక్ట్-ఓన్లీ కాన్ఫిగరేషన్లు మారకుండా కొనసాగుతాయి.
- కీక్లోక్ సాధారణంగా రాజ్య పాత్రలను యాక్సెస్ టోకెన్లుగా మ్యాప్ చేస్తుంది, తప్పనిసరిగా ID టోకెన్లు కాదు. రియల్మ్ రోల్ `admin` అవసరం కావడానికి, ఈ క్లయింట్ కోసం ప్రోటోకాల్ మ్యాపర్ను కాన్ఫిగర్ చేయండి అందులో `realm_access.roles` ఉంటుంది**ID టోకెన్** , ఆపై `oidcAdmissionClaim` `{ "path": "realm_access.roles", "values": ["admin"] }` కి సెట్ చేయండి. రోల్-ఓన్లీ అడ్మిషన్ని ఎనేబుల్ చేసే ముందు ఈ క్లయింట్ కోసం అసలు ID-టోకెన్ దావాను తనిఖీ చేయండి; అప్లికేషన్ యాక్సెస్-టోకెన్ పాత్రలను చదవదు. IdP-వైపు టోకెన్ తిరస్కరణ అనుబంధంగా ఉంటుంది కానీ ఈ అప్లికేషన్ వైపు తనిఖీని భర్తీ చేయదు.
- విజయవంతం అయినప్పుడు, ఇది అదే 30-రోజుల `auth_token` JWT పాస్వర్డ్ లాగిన్ సమస్యలను (`src/app/api/auth/login/route.ts`), అలాగే సెషన్ ఎలా తెరవబడిందో సూచించే `oidc: true` దావాను సూచిస్తుంది. మిగిలిన డ్యాష్బోర్డ్ సెషన్ పైప్లైన్ (ఆటో-రిఫ్రెష్, కుకీ ఫ్లాగ్లు) మారదు — OIDC అనేది కుక్కీ ఎలా ముద్రించబడుతుందో మాత్రమే భర్తీ చేస్తుంది, అది మంజూరు చేసేది కాదు. డిఫాల్ట్గా, IdP roles/groups కి మార్పులు ఇప్పటికే ఉన్న OmniRoute సెషన్లను చెల్లుబాటు చేయవు; లాగ్అవుట్, పాస్వర్డ్ రొటేషన్ లేదా సెషన్ గడువు ఇప్పటికీ వారి జీవితకాలాన్ని నియంత్రిస్తుంది. దాన్ని మార్చడానికి [OIDC సెషన్ రీవాలిడేషన్](#oidc-session-revalidation) చూడండి.
- ప్రతి `oidc*` సెట్టింగ్ (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`)లో ఉంటుంది: `PATCH /api/settings` `400 PASSWORD_REQUIRED` అని సమాధానమిస్తే తప్ప (`401 PASSWORD_MISMATCH` `currentPassword` కలిగి ఉంటే తప్ప). `oidcDisablePasswordLogin` పాస్వర్డ్ _login_ (`POST /api/auth/login`)ని నిరాకరిస్తుంది కానీ నిల్వ చేయబడిన పాస్వర్డ్ హాష్ను ఉంచుతుంది మరియు రీ-ఆథింగ్ ఇప్పటికీ దానికి వ్యతిరేకంగా `currentPassword` తనిఖీ చేస్తుంది.
- `corsOrigins` మరియు `bruteForceProtection` కూడా `SECURITY_IMPACTING_SETTINGS_KEYS` లో ఉన్నాయి: వదులుకోవడం లాగిన్ రక్షణను బలహీనపరుస్తుంది, కాబట్టి అవి అదే `currentPassword` పునఃప్రామాణీకరణను తీసుకుంటాయి (భద్రతా ట్యాబ్ దాని కోసం అడుగుతుంది) మరియు JSON దిగుమతి వాటిని తగ్గిస్తుంది.
- ప్రతి భద్రతా-విధాన కీ — `SECURITY_IMPACTING_SETTINGS_KEYS` ఎంట్రీలు, ప్రతి `oidc*` కీ మరియు డాష్బోర్డ్ సెషన్ స్థితి —** ఆపరేటర్-మాత్రమే** `PATCH /api/settings` లో: నిర్వహణ-స్కోప్డ్ API కీ లేదా `oma_` యాక్సెస్ టోకెన్ సరైన `currentPassword` పంపినప్పుడు కూడా `403` తో తిరస్కరించబడుతుంది మరియు తిరస్కరణ `reason: OPERATOR_REQUIRED` ( `src/lib/api/operatorCredential.ts` లో`requireOperatorCredential()` )తో `settings.update_failed` గా ఆడిట్ చేయబడుతుంది. సాధారణ సెట్టింగ్లు (థీమ్, ప్రదర్శన ప్రాధాన్యతలు) `manage` కీ లేదా `admin` యాక్సెస్ టోకెన్ కోసం వ్రాయగలిగేలా ఉంటాయి. `/api/settings` యొక్క ప్రతి మ్యుటేషన్కు (మరియు `/api/settings/require-login`) కూడా `admin` యాక్సెస్-టోకెన్ స్కోప్ అవసరం ( `src/server/authz/accessScopes.ts` లో`ADMIN_MUTATION_EXACT_PATHS`, ఖచ్చితమైన-పాత్ మ్యాచ్); `GET` స్టేస్ `read`, మరియు ఇతర `/api/settings/*` ఉప-మార్గాలు (ప్రాక్సీలు, కాంబో డిఫాల్ట్లు, మోడల్ మారుపేర్లు, కంప్రెషన్, ప్రక్షాళనలు...) పద్ధతి-అనుమానించిన `write` పరిధిని ఉంచుతాయి.
- `POST /api/settings/import-json` ఆ పునఃప్రామాణీకరణను దాటవేస్తుంది, కాబట్టి ఇది వ్రాయడానికి ముందు `IMPORT_STRIPPED_SETTINGS_KEYS` (అదే ఫైల్)లోని ప్రతి కీని వదిలివేస్తుంది: పాస్వర్డ్ మరియు `currentPassword`, ప్రతి `SECURITY_IMPACTING_SETTINGS_KEYS` ఎంట్రీ మరియు డాష్బోర్డ్ సెషన్ స్థితి (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). పాత బ్యాకప్ను దిగుమతి చేయడం వలన పాస్వర్డ్ మార్పు లేదా సైన్-అవుట్ ఇప్పటికే ముగిసిన సెషన్ను పునరుద్ధరించలేరు.

#### OIDC సెషన్ రీవాలిడేషన్

`oidcSessionRevalidationMinutes` (డిఫాల్ట్ `0` = ఆఫ్, గరిష్టంగా `1440`) OmniRoute గుర్తింపు ప్రదాతను మళ్లీ OIDC డాష్బోర్డ్ సెషన్ కొనసాగించవచ్చా అని అడిగేలా చేస్తుంది. `15` ఒక సహేతుకమైన ప్రారంభం. దీన్ని `PATCH /api/settings` తో సెట్ చేయండి. దీనికి `STORAGE_ENCRYPTION_KEY` అవసరం; ఒకటి లేకుండా అభ్యర్థన `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` తో విఫలమవుతుంది. `/v1/*` లో పాస్వర్డ్ మరియు పాస్కీ సెషన్లు మరియు OIDC టోకెన్లు ప్రభావితం కావు.

**ఇది ఎలా పనిచేస్తుంది.** సైన్-ఇన్ సమయంలో రిఫ్రెష్ టోకెన్ సర్వర్లో నిల్వ చేయబడుతుంది, ఆ సెషన్ యొక్క రికార్డ్లో గుప్తీకరించబడింది. ఇది కుకీ, లాగ్ లేదా API ప్రతిస్పందనలో ఎప్పుడూ ఉంచబడదు. విరామం దాటిన తర్వాత, డ్యాష్బోర్డ్ని ఉపయోగించే వ్యక్తి నుండి వచ్చే తదుపరి అభ్యర్థన ప్రామాణిక `grant_type=refresh_token` కాల్ (`src/lib/auth/oidcSessionRevalidation.ts`)ని ప్రేరేపిస్తుంది. సమాంతర అభ్యర్థనలు ఒక కాల్ను భాగస్వామ్యం చేస్తాయి మరియు సెషన్ కొనసాగడానికి ముందు తిప్పబడిన రిఫ్రెష్ టోకెన్ సేవ్ చేయబడుతుంది.

| ప్రొవైడర్ సమాధానం                                                                     | ఫలితం                                                                                                            |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| విజయం, అదే `iss` మరియు `sub` కోసం ID టోకెన్తో అడ్మిషన్ నియమాలను ఆమోదించింది                      | సెషన్ కొనసాగుతుంది                                                                                                   |
| ID టోకెన్ లేకుండా విజయం                                                               | ప్రస్తుత అనుమతి జాబితా ఇప్పటికీ సబ్జెక్ట్తో సరిపోలితే లేదా సైన్-ఇన్లో సేవ్ చేయబడిన ధృవీకరించబడిన ఇమెయిల్తో సెషన్ కొనసాగుతుంది;** పాత్రలు మళ్లీ తనిఖీ చేయబడవు** |
| చెల్లని ID టోకెన్, మరొక వినియోగదారు లేదా ఇకపై అడ్మిషన్లో ఉత్తీర్ణత సాధించని వినియోగదారు                     | సెషన్ ముగుస్తుంది                                                                                                   |
| `invalid_grant`                                                                 | సెషన్ ముగుస్తుంది                                                                                                   |
| గడువు ముగిసింది, నెట్వర్క్ లోపం, 5xx లేదా `invalid_client` వంటి మరొక లోపం (తప్పు క్లయింట్ రహస్యం) | ప్రతి నిమిషం మళ్లీ ప్రయత్నించారు; మరో 10 నిమిషాల తర్వాత సెషన్ ముగుస్తుంది                                                           |

కుక్కీ ఆమోదించబడిన ప్రతిచోటా ముగిసిన సెషన్ తిరస్కరించబడుతుంది మరియు `reason` మరియు `sessionFingerprint` తో `auth.oidc.session_ended` గా ఆడిట్ చేయబడుతుంది.

**రద్దు ఆలస్యం.** ప్రొవైడర్ వద్ద తీసివేయబడిన వినియోగదారు తదుపరి తనిఖీ వరకు డ్యాష్బోర్డ్ను ఉపయోగిస్తూ ఉండవచ్చు, తద్వారా విరామం వరకు. ప్రొవైడర్ను చేరుకోలేకపోతే, లేదా ట్యాబ్ పోలింగ్ మాత్రమే అయితే, పరిమితి విరామంతో పాటు 10 నిమిషాలు. సాధారణ సెషన్ జీవితకాలం ఇప్పటికీ వర్తిస్తుంది: ఈ మోడ్ సెషన్ను ముందుగా మాత్రమే ముగించగలదు.

**పరిమితులు మరియు దుష్ప్రభావాలు:**

- **రిఫ్రెష్ టోకెన్ అవసరం.** ప్రొవైడర్ ఏదీ తిరిగి ఇవ్వనట్లయితే, తనిఖీ చేయలేని సెషన్ను తెరవడానికి బదులుగా `oidc_error=no_refresh_token` తో సైన్-ఇన్ విఫలమవుతుంది. కొంతమంది ప్రొవైడర్లకు `oidcScopes` లో `offline_access` అవసరం. అటువంటి టోకెన్ ప్రొవైడర్ యొక్క స్వంత SSO సెషన్ను మించి ఉండవచ్చు, కాబట్టి అక్కడ సైన్ అవుట్ చేయడం వలన OmniRoute సెషన్ను ముగించకపోవచ్చు. ప్రొవైడర్ రిఫ్రెష్ టోకెన్ జీవితకాలం కంటే తక్కువ `oidcSessionRevalidationMinutes` సెట్ చేయండి; లేకపోతే ప్రతి చెక్ గడువు ముగిసిన టోకెన్కు అనుగుణంగా ఉంటుంది మరియు సెషన్ను ముగిస్తుంది.
- **పాత్రలకు రిఫ్రెష్ చేయబడిన ID టోకెన్ అవసరం.** OpenID Connect ప్రొవైడర్ను దానిని వదిలివేయడానికి అనుమతిస్తుంది. అప్పుడు మంజూరు ముగింపు ఇప్పటికీ తనిఖీ చేయబడుతుంది మరియు ప్రస్తుత subject/verified-email అనుమతి జాబితా సబ్జెక్ట్కి వర్తింపజేయబడుతుంది మరియు సైన్-ఇన్ సమయంలో ధృవీకరించబడిన ఇమెయిల్ సేవ్ చేయబడింది, కానీ తీసివేయబడిన పాత్ర గుర్తించబడలేదు. మీ అడ్మిషన్ రూల్ చదివే క్లెయిమ్ లేదా ధృవీకరించబడిన ఇమెయిల్ లేని రిఫ్రెష్ చేసిన ID టోకెన్ పాస్ కాలేదు మరియు సెషన్ ముగుస్తుంది.
- **నిష్క్రియ ట్యాబ్లు.** రిఫ్రెష్ అనేది ప్రొవైడర్ వద్ద యాక్టివిటీగా పరిగణించబడుతుంది. ఒక పేజీని తెరవడం లేదా పాయింటర్ లేదా కీబోర్డ్ ఇన్పుట్ చేసిన నిమిషంలోపు అభ్యర్థన మాత్రమే ఒకటి ట్రిగ్గర్ అవుతుంది. డ్యాష్బోర్డ్ స్వల్పకాలిక `omniroute_active` కుక్కీతో ఇన్పుట్ని సూచిస్తుంది, ఇది ఏమీ మంజూరు చేయదు. తెరిచి ఉంచిన ట్యాబ్ పోలింగ్ను కొనసాగిస్తుంది, కానీ విరామంతో పాటు 10 నిమిషాల తర్వాత తిరస్కరించబడుతుంది. వ్యక్తి తిరిగి వచ్చినప్పుడు, చెక్ చేయబడుతుంది మరియు అది పాస్ అయితే సెషన్ కొనసాగుతుంది. విఫలమైన చెక్ తర్వాత ఆ గడువు చివరిది.
- **మోడ్ను ఆన్ చేస్తోంది** ఇప్పటికే ఉన్న OIDC సెషన్లను ముగిస్తుంది, ఎందుకంటే వాటికి రిఫ్రెష్ టోకెన్ నిల్వ లేదు. ఈ ఫీచర్ లేకుండా విడుదల ద్వారా తెరవబడిన సెషన్లకు `oidc` గుర్తు ఉండదు మరియు పాస్వర్డ్ సెషన్ల నుండి వేరుగా చెప్పలేము: అవి సైన్-అవుట్, పాస్వర్డ్ మార్పు లేదా గడువు ముగిసే వరకు ఉంటాయి. ఒకటి ఉపయోగంలో ఉన్నప్పుడు, `DASHBOARD_SESSION_MAX_AGE_HOURS` తక్కువ సంపూర్ణ పరిమితిని సెట్ చేస్తే తప్ప, స్లైడింగ్ సెషన్ పునరుద్ధరణ దాని గడువును ముందుకు తీసుకువెళుతుంది. వాటిని ఒకేసారి ముగించడానికి నిర్వహణ పాస్వర్డ్ను మార్చండి. పాస్వర్డ్ సైన్-ఇన్ నిలిపివేయబడినప్పుడు మోడ్ను ఆన్ చేయడం తిరస్కరించబడుతుంది, ఎందుకంటే ఇప్పటికే ఉన్న OIDC సెషన్లు ముగుస్తాయి మరియు తదుపరి సైన్-ఇన్ రిఫ్రెష్ టోకెన్ను అందించే ప్రొవైడర్పై ఆధారపడి ఉంటుంది.
- **మోడ్ను స్విచ్ ఆఫ్ చేస్తోంది** నిల్వ చేసిన అన్ని రిఫ్రెష్ టోకెన్లను తొలగిస్తుంది. సైన్-అవుట్, పాస్వర్డ్ మార్పు మరియు సెషన్ ముగింపు వాటిని కూడా తొలగిస్తుంది. గడువు ముగిసిన రికార్డ్ తదుపరి సెషన్ రైట్ లేదా షెడ్యూల్ చేయబడిన క్లీనప్ (ప్రతి 6 గంటలకు)లో ఏది ముందుగా వచ్చినా తీసివేయబడుతుంది.
- **`oidcIssuer` లేదా `oidcClientId` ని మార్చడం** వారి తదుపరి తనిఖీలో ప్రభావితమైన సెషన్లను ముగిస్తుంది. కొత్త ప్రొవైడర్కు టోకెన్ ఎప్పుడూ పంపబడదు.
- **నిర్వహణ పాస్వర్డ్ను మార్చడం** ఒక OIDC సెషన్ నుండి ఆ బ్రౌజర్ని కూడా సైన్ అవుట్ చేస్తుంది. ఇది మళ్లీ ప్రొవైడర్ ద్వారా సైన్ ఇన్ చేయాలి.
- **సైన్ అవుట్ స్థానికం.** ఇది నిల్వ చేయబడిన టోకెన్ను తొలగిస్తుంది కానీ ప్రొవైడర్ వద్ద దాన్ని ఉపసంహరించదు.
- **బ్యాకప్లు.** పూర్తి డేటాబేస్ బ్యాకప్ ఇతర నిల్వ చేయబడిన ఆధారాల వలె గుప్తీకరించిన టోకెన్లను కలిగి ఉంటుంది. ఎగుమతి యొక్క JSON భాగం చేయదు.

#### ఐచ్ఛిక TOTP రెండు-కారకాల లాగిన్ (#16619)

→ సెక్యూరిటీ సెట్టింగ్ల నుండి నమోదు చేయబడింది; ఆపరేటర్ దానిని ఆన్ చేసే వరకు ఆఫ్ చేయండి (`src/server/auth/dashboardMfa.ts`).

- **ఇది ఏమి కవర్ చేస్తుంది:** పాస్వర్డ్ లాగిన్ (`POST /api/auth/login`, దీనికి `POST /api/auth/mfa/verify` అవసరం) మరియు `omniroute connect` (`POST /api/cli/connect`, ఇది పాస్వర్డ్-మాత్రమే మార్పిడిని నిరాకరిస్తుంది మరియు కోడ్ను `totp` గా తీసుకుంటుంది).
- **ఇది ఏమి కవర్ చేయదు:** OIDC / SSO సైన్-ఇన్ (`/api/auth/oidc/callback`) OmniRoute TOTP కోసం అడగదు. ఇది గుర్తింపు ప్రదాత యొక్క స్వంత రెండవ అంశంపై ఆధారపడి ఉంటుంది, కాబట్టి OIDC ప్రారంభించబడితే IdP లో MFA అమలు చేయండి.
- **రికవరీ** (పోగొట్టుకున్న పరికరం, రికవరీ కోడ్లు ఏవీ మిగిలి లేవు లేదా ఇకపై ధృవీకరించబడని అంశం, ఉదాహరణకు `STORAGE_ENCRYPTION_KEY` మార్చబడిన తర్వాత):
  1. `OMNIROUTE_DISABLE_MFA=true` తో సర్వర్ని పునఃప్రారంభించండి.
  2. హోస్ట్లోనే (లూప్బ్యాక్ పీర్ మరియు లూప్బ్యాక్ `Host`, `http://localhost:20128` వంటివి), పాస్వర్డ్తో సైన్ ఇన్ చేయండి. రెండవ అంశం ఆ మూలానికి మాత్రమే దాటవేయబడింది; ప్రతి ఇతర మూలానికి ఇప్పటికీ కోడ్ అవసరం.
  3. సెట్టింగ్లలో → సెక్యూరిటీ → డిసేబుల్, పాస్వర్డ్ను నమోదు చేసి, కోడ్ను ఖాళీగా ఉంచండి. వేరియబుల్ సెట్ చేయబడినప్పుడు మరియు హోస్ట్ నుండి అభ్యర్థన వచ్చినప్పుడు మాత్రమే `POST /api/auth/mfa/disable` `code` లేని శరీరాన్ని అంగీకరిస్తుంది; దీనికి ఇప్పటికీ డాష్బోర్డ్ సెషన్ మరియు ప్రస్తుత పాస్వర్డ్ అవసరం మరియు `secondFactor: "recovery_switch"` తో `auth.mfa.disabled` గా ఆడిట్ చేయబడుతుంది.
  4. `OMNIROUTE_DISABLE_MFA` సెట్ని తీసివేయండి, పునఃప్రారంభించండి మరియు అవసరమైతే మళ్లీ నమోదు చేయండి.

## రూట్ క్లాసులు

`src/server/authz/types.ts` మూడు తరగతులను నిర్వచిస్తుంది; నిర్ణయాత్మకంగా వర్గీకరించలేని ఏదైనా మార్గం తిరిగి `MANAGEMENT` కి వస్తుంది.

| తరగతి         | వివరణ                                                                                                                                                | ప్రమాణీకరణ అవసరం                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `PUBLIC`     | స్పష్టంగా సురక్షితమైన మార్గాలు — లాగిన్, లాగ్అవుట్, స్థితి, ఆరోగ్యం, ఆన్బోర్డింగ్ బూట్స్ట్రాప్.                                                                                   | ఏదీ లేదు                                                    |
| `CLIENT_API` | మోడల్-సర్వింగ్ ముగింపు పాయింట్లు — `/api/v1/*`, `/api/v1beta/*`, ప్లస్ మారుపేర్లు `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | సమర్థవంతమైన `REQUIRE_API_KEY` ఫీచర్ ఫ్లాగ్ ప్రారంభించబడినప్పుడు బేరర్ కీ |
| `MANAGEMENT` | డాష్బోర్డ్ పేజీలు, సెట్టింగ్లు, ప్రొవైడర్లు, కీలు, అడ్మిన్ మరియు డయాగ్నస్టిక్స్ ఎండ్ పాయింట్లు.                                                                                   | `manage` స్కోప్తో డాష్బోర్డ్ సెషన్ OR బేరర్                            |

కొన్ని `MANAGEMENT` చర్యలు** ఆపరేటర్-మాత్రమే** : `manage` కీ సరిపోదు. నిల్వ చేయబడిన ఆధారాలను ఎగుమతి చేయడం (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), ప్రత్యక్ష డేటాపై బ్యాకప్ను పునరుద్ధరించడం (`POST /api/db-backups/import` సహా `dryRun=true`, `POST /api/settings/import-json` ద్వారా `POST /api/db-backups` పునరుద్ధరణ ), పునరుద్ధరణ పాయింట్లను నాశనం చేయడం (`DELETE /api/db-backups` క్లీనప్ మరియు `PATCH /api/db-backups`, ఎందుకంటే ప్రతి సెషన్ని నిలుపుదల చేయడం, ప్రతి స్వయంచాలక CLI రన్ తర్వాత డాష్బోర్డ్ని నడపడం అవసరం) విషయం, లేదా లాగిన్ నిలిపివేయబడింది. సమకాలీకరణ టోకెన్ (`POST /api/sync/tokens`) జారీ చేయడం మరియు `admin` CLI యాక్సెస్ టోకెన్ (`POST /api/cli/tokens`)ని ముద్రించడం కోసం డాష్బోర్డ్ సెషన్ లేదా ప్రతి లాగిన్ మోడ్లో స్థానిక CLI సబ్జెక్ట్ అవసరం. ఏదైనా స్కోప్ యొక్క API కీలు మరియు `oma_` యాక్సెస్ టోకెన్లు ఆపరేటర్ ఆధారాలు కావు: అవి అవసరమైనప్పుడు `403` పొందుతాయి. చెక్ `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`)లో నివసిస్తుంది. లాగిన్ సెట్టింగులను మార్చడం ఆపరేటర్-మాత్రమే కూడా: `POST /api/settings/require-login` (నిర్వహణ పాస్వర్డ్ను సెట్ చేయండి / `requireLogin` టోగుల్ చేయండి) పాస్వర్డ్ ఉన్న తర్వాత ఆ ఆధారాలను మాత్రమే అంగీకరిస్తుంది — మొదటి-రన్ బూట్స్ట్రాప్ విండో (ఇంకా పాస్వర్డ్ లేదు) మారదు — మరియు డాష్బోర్డ్ సెషన్ తప్పక `currentPassword` పంపాలి, పాస్వర్డ్ను భర్తీ చేయడానికి లేదా `settings.update_failed` `403`. స్థానిక CLI మరియు లాగిన్ డిసేబుల్తో ఉన్న ఉదాహరణ రికవరీ మార్గాన్ని ఉంచుతుంది మరియు అది లేకుండా పాస్వర్డ్ను సెట్ చేయవచ్చు, ఎందుకంటే రెండూ డేటా డైరెక్టరీని కలిగి ఉన్న హోస్ట్కు కట్టుబడి ఉంటాయి.

## పైప్లైన్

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

విశ్వసనీయ అంతర్గత శీర్షికలు ( `src/server/authz/headers.ts` లో నిర్వచించబడ్డాయి).** ఇన్కమింగ్ అభ్యర్థనల నుండి తీసివేయబడింది** వర్గీకరణకు ముందు — క్లయింట్లు సబ్జెక్ట్గా నటించడానికి `x-omniroute-auth-*` ప్రీ-పాపులేట్ చేయలేరు.

### విధాన ఒప్పందాలు

ప్రతి రూట్ క్లాస్ `src/server/authz/policies/` లో ఒక విధానాన్ని కలిగి ఉంటుంది:

- **`publicPolicy`** (`policies/public.ts`) — ఎల్లప్పుడూ `allow({ kind: "anonymous", id: "anonymous" })` ని అందిస్తుంది.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — ఎక్స్ట్రాక్ట్లు బేరర్, `validateApiKey()` ద్వారా చెల్లుబాటు అవుతుంది. ప్రభావవంతమైన `REQUIRE_API_KEY` ఫీచర్ ఫ్లాగ్ నిలిపివేయబడినప్పుడు మాత్రమే అనామకులకు వస్తుంది. ప్రభావవంతమైన ఫ్లాగ్ `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) ద్వారా పరిష్కరించబడుతుంది కాబట్టి డాష్బోర్డ్ ఫీచర్ ఫ్లాగ్లు మరియు ఎన్విరాన్మెంట్ వేరియబుల్స్ `/api/v1/*`, `/api/v1beta/*` మరియు మారుపేర్లను స్థిరంగా నియంత్రిస్తాయి; పరిష్కర్త వైఫల్యాలు విఫలమవుతాయి. క్లయింట్ API మార్గాల్లో డాష్బోర్డ్-సెషన్ అభ్యర్థనలను అనుమతిస్తుంది (డ్యాష్బోర్డ్ మోడల్ కేటలాగ్ ద్వారా ఉపయోగించబడుతుంది `/api/v1/models` తో సహా). Entra ID SSO ప్రారంభించబడినప్పుడు, నిర్మాణాత్మకంగా Entra టోకెన్ అయిన బేరర్ (మూడు base64url విభాగాలు, `RS*` alg, `kid`) SSO శాఖ ద్వారా నిర్వహించబడుతుంది.** ముందు** `validateApiKey()` మరియు దాని తీర్పు తుది — ఇది API-కీ మార్గం లేదా అనామక బ్రాంచ్కి దిగజారదు, కాబట్టి గుర్తింపు ప్రదాత అంతరాయం ఓపెన్ యాక్సెస్గా మారదు. స్టాటిక్ API కీలు ప్రభావితం కావు. [ఎంట్రా ID SSO](../security/ENTRA_SSO.md) చూడండి.
- **`managementPolicy`** (`policies/management.ts`) — డాష్బోర్డ్ సెషన్, అంతర్గత మోడల్-సమకాలీకరణ అభ్యర్థనలను ( `/api/providers/[name]/(sync-models|models)` కి వ్యతిరేకంగా సరిపోల్చింది) అంగీకరిస్తుంది లేదా `isAuthRequired()` తప్పు అని తిరిగి ఇస్తే పూర్తిగా దాటవేస్తుంది. బేరర్ టోకెన్ ఉన్నప్పటికీ చెల్లదు, 401 లేకపోతే 403 (`AUTH_001`)ని అందిస్తుంది. ఏదైనా auth బ్రాంచ్ — ముందు రూట్-గార్డ్ టైర్లను (LOCAL_ONLY / ALWAYS_PROTECTED) అమలు చేస్తుంది, [రూట్ గార్డ్ టైర్లను](../security/ROUTE_GUARD_TIERS.md) చూడండి. బేరర్ కీ `manage`/`admin` స్కోప్ లేదా ఇరుకైన `mcp:connect` స్కోప్ (`hasMcpConnectOrManageScope`) లేదా ప్రామాణీకరించబడిన డాష్బోర్డ్ సెషన్తో ఉన్నప్పుడు `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (నేడు: `/api/mcp/`)లోని LOCAL_ONLY మార్గాలు నాన్-లూప్బ్యాక్ నుండి యాక్సెస్ చేయబడతాయి; అన్ని ఇతర LOCAL_ONLY మార్గాలు స్కోప్తో సంబంధం లేకుండా కఠినమైన-లూప్బ్యాక్గా ఉంటాయి.

విజయవంతమైన పాలసీ `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` తో `AuthSubject` ని అందిస్తుంది. డౌన్స్ట్రీమ్ హ్యాండ్లర్లు ప్రామాణీకరణ తర్కాన్ని మళ్లీ అమలు చేయడానికి బదులుగా `src/server/authz/assertAuth.ts` లో `assertAuth(request, "CLIENT_API")` ద్వారా చదవగలరు.

## పబ్లిక్ రూట్ల జాబితా

`src/shared/constants/publicApiRoutes.ts` అనేది స్పష్టమైన అనుమతి జాబితా:

జాబితా విభజించబడింది** ఆకారం** , మరియు స్ప్లిట్ లోడ్-బేరింగ్ (GHSA-74g9-q8f6-793h): ఒక ఉపసర్గ `startsWith()` తో సరిపోలుతుంది, కాబట్టి ఇది దాని ప్రముఖ పాత్రలను పంచుకునే ప్రతి ప్రక్కనే ఉన్న మార్గానికి కూడా సరిపోతుంది. `/api/usage/om-usage` ఉపసర్గగా `/api/usage/om-usage<anything>` PUBLIC గా గుర్తించబడింది మరియు తదుపరిది `/api/usage/[connectionId]` — హ్యాండ్లర్ని దాని స్వంత ప్రమాణీకరణ లేకుండా పరిష్కరిస్తుంది.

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

చదవడానికి మాత్రమే మార్గాలు పబ్లిక్** మాత్రమే** సురక్షితమైన పద్ధతుల కోసం. గమనిక: `classifyRoute()` PUBLIC ఫాల్-త్రూ — నుండి `/api/v1/*` మరియు `/api/v1beta/*` మినహాయించింది, అవి ఎల్లప్పుడూ `CLIENT_API` కాబట్టి బేరర్-కీ విధానం ఇప్పటికీ వర్తిస్తుంది.

## కొత్త రూట్ను జోడించడం

### నమూనా 1 — పబ్లిక్ క్లయింట్ API ఎండ్పాయింట్ (Bearer ఆథెంటికేషన్)

`/api/v1/` మరియు `/api/v1beta/` కింద ఉన్న రూట్లు స్వయంచాలకంగా `CLIENT_API`గా వర్గీకరించబడతాయి. మిడిల్వేర్ Bearer తనిఖీని అమలు చేస్తుంది; రూట్ హ్యాండ్లర్లు దాన్ని మళ్లీ చేయాల్సిన అవసరం లేదు, కానీ ఉపయోగకరమైతే సబ్జెక్ట్ను చదవవచ్చు.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... హ్యాండ్లర్ లాజిక్
}
```

### నమూనా 2 — నిర్వహణ ఎండ్పాయింట్ (సెషన్ లేదా Bearer + manage)

`src/lib/api/requireManagementAuth.ts` నుండి `requireManagementAuth()`ను ఉపయోగించండి:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... హ్యాండ్లర్ లాజిక్
}
```

విజయవంతమైనప్పుడు `requireManagementAuth()` `null`ను, లేకపోతే JSON ఎర్రర్ `Response`ను తిరిగి ఇస్తుంది:

- 401 `AUTH_001` "ఆథెంటికేషన్ అవసరం" — ఎలాంటి క్రెడెన్షియల్స్ లేవు
- 403 — చెల్లని Bearer **లేదా** Bearer ఉన్నప్పటికీ కీకి `manage` / `admin` స్కోప్ లేదు

`hasManageScope(scopes)` అనేది `"manage"` లేదా `"admin"` కోసం trueను తిరిగి ఇస్తుంది.

### నమూనా 3 — పబ్లిక్ అనుమతి జాబితాకు జోడించడం

సౌలభ్యం ఆధారంగా కాకుండా, ఆకృతి ఆధారంగా సెట్ను ఎంచుకోండి. ఒక రూట్ను `PUBLIC_API_ROUTES_EXACT`లో ఉంచాలి (లేదా GET-మాత్రమే అయితే `PUBLIC_READONLY_CORS_API_ROUTES`లో); నిజమైన సబ్ట్రీని మాత్రమే `PUBLIC_API_ROUTE_PREFIXES`లో ఉంచాలి, అలాగే అది **తప్పనిసరిగా `/`తో ముగియాలి**. ఒకే రూట్ను ప్రిఫిక్స్ జాబితాలో ఉంచడం వల్ల, దాని ప్రారంభ అక్షరాలను పంచుకునే ప్రతి సమీప పాత్ కూడా పబ్లిక్ అవుతుంది — భవిష్యత్తులో జోడించే డైనమిక్-సెగ్మెంట్ సిబ్లింగ్లతో సహా (GHSA-74g9-q8f6-793h). `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` మరియు `tests/unit/authz/classify.test.ts` వద్ద ఉన్న యూనిట్ టెస్ట్లను నవీకరించండి.

## పరిధులు

మూడు నేమ్స్పేసులు. ప్రతి చెకర్ దాని స్వంత స్ట్రింగ్లను మాత్రమే చదువుతుంది. `scopeMatches` `manage` విఫలమైంది మరియు `read` యాక్సెస్ టోకెన్ ఎందుకు `PATCH /api/keys/{id}` కాకూడదు అనే `read:compression` సహా పక్కపక్కనే [మూడు స్కోప్ నేమ్స్పేస్లు](../frameworks/MCP-SERVER.md#three-scope-namespaces) ఉన్నాయి.

API కీలు `scopes` శ్రేణిని కలిగి ఉంటాయి ( `api_keys.scopes` లో JSON గా నిల్వ చేయబడతాయి, `src/lib/db/apiKeys.ts` చూడండి).

### నిర్వహణ పరిధి

- `manage` / `admin` — `hasManageScope`. నిర్వహణ API మార్గాలకు బేరర్ యాక్సెస్.
- `mcp:connect`, `self:usage`, `self:account-quota`, మరియు `policy:bypass-provider-quota` సంకలిత ఖచ్చితమైన-మ్యాచ్ స్కోప్లు. వారు `MANAGEMENT_API_KEY_SCOPES` వెలుపల కూర్చున్నారు. `mcp:connect` `/api/mcp/` నాన్-లూప్బ్యాక్ కార్వ్-అవుట్ను మాత్రమే తెరుస్తుంది.

### MCP టూల్ స్కోప్లు

కేటలాగ్ మరియు మ్యాచింగ్ నియమాలు (ఒకేలా స్ట్రింగ్, లేదా `*` తో ముగిసే మంజూరు స్కోప్): [MCP టూల్ స్కోప్లు](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `src/shared/constants/mcpScopes.ts` లోని `MCP_SCOPE_LIST` అనేది అసలు టైప్ చేసిన ఉపసమితి, పూర్తి కేటలాగ్ కాదు. MCP ప్రామాణీకరణ సమాచారం, అభ్యర్థన మెటాడేటా లేదా `OMNIROUTE_MCP_SCOPES` నుండి స్కోప్లను `resolveCallerScopeContext()` పరిష్కరించిన తర్వాత ఎన్ఫోర్స్మెంట్ `open-sse/mcp-server/scopeEnforcement.ts` లో నడుస్తుంది. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` దీన్ని గ్లోబల్గా ఆన్ చేస్తుంది (డిఫాల్ట్ `false`), కానీ ఫ్లాగ్తో సంబంధం లేకుండా API కీ `manage`/`admin` ( `open-sse/mcp-server/scopeEnforcement.ts` లో `shouldForceScopeEnforcement()` చూడండి) లేని HTTP/SSE కాలర్ కోసం ఇది ఎల్లప్పుడూ అమలు చేయబడుతుంది.

### యాక్సెస్-టోకెన్ స్కోప్లు

`oma_live_…` టోకెన్లపై`read` / `write` / `admin`, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) ద్వారా ర్యాంక్ చేయబడింది. ఈ ర్యాంక్ యాక్సెస్-టోకెన్ క్రెడెన్షియల్కు మాత్రమే వర్తిస్తుంది. [నిర్వహణ ప్రమాణీకరణను](../guides/MANAGEMENT-AUTH.md) చూడండి.

## ప్రమాణీకరణ టోగుల్ అవసరం

అని `src/shared/utils/apiAuth.ts` లో`isAuthRequired()` నిర్ణయిస్తుంది** ఏదైనా** అభ్యర్థన కోసం auth అమలు చేయబడుతుంది:

- `settings.requireLogin === false` → auth ప్రపంచవ్యాప్తంగా నిలిపివేయబడింది, ఎల్లప్పుడూ-రక్షిత శ్రేణి ( [రూట్ గార్డ్ టైర్లను](../security/ROUTE_GUARD_TIERS.md) చూడండి) మరియు అది అంగీకరించే క్రెడెన్షియల్ను అందజేసే కాల్లు తప్ప, లాగిన్పై ఉన్న అదే క్రెడెన్షియల్ అవసరం: సింక్ టోకెన్లను జారీ చేయడం, `manage` API CLI టోకెన్లను రూపొందించడం, /`admin` స్కోప్తో సృష్టించడం ఒక కీకి ఆ పరిధిని మంజూరు చేయడం లేదా అటువంటి కీని పునరుత్పత్తి చేయడం లేదా బహిర్గతం చేయడం ( `src/lib/api/requireManagementAuth.ts` లో`requireCredentialForManagementScopedKey()` ). అనుమితి-మాత్రమే కీలు తెరిచి ఉంటాయి. రక్షిత ఫీచర్ ఫ్లాగ్ను వ్రాయడం (`REQUIRE_API_KEY`, ఇతర భద్రతా ఫ్లాగ్లు మరియు [ఫీచర్ ఫ్లాగ్లలో](../reference/FEATURE_FLAGS.md#rest-api) జాబితా చేయబడిన SSRF / TLS / MCP-స్కోప్ / శాండ్బాక్స్ ఫ్లాగ్లు) మరియు PII మాస్కింగ్ సెట్టింగ్లను (`PUT /api/settings/pii`) సేవ్ చేయడం కూడా క్రెడెన్షియల్ అవసరం.
- పాస్వర్డ్ కాన్ఫిగర్ చేయబడలేదు** మరియు** `INITIAL_PASSWORD` env var → బూట్స్ట్రాప్ మోడ్ ఆన్బోర్డింగ్ విజార్డ్ మరియు లూప్బ్యాక్ అభ్యర్థనలను అనుమతిస్తుంది, అయితే బహిర్గతమైన నెట్వర్క్ అభ్యర్థనలకు ఇప్పటికీ ఆధారాలు అవసరం. మినహాయింపు: రక్షిత ఫీచర్ ఫ్లాగ్ను వ్రాయడం మరియు PII మాస్కింగ్ సెట్టింగ్లను సేవ్ చేయడం (`PUT /api/settings/pii`) లూప్బ్యాక్ నుండి కూడా క్రెడెన్షియల్ అవసరం, కాబట్టి అక్కడ లూప్బ్యాక్ సరిపోదు.
- ఏదైనా DB లోపం → మూసివేయబడితే విఫలమవుతుంది (సెక్యూర్-బై-డిఫాల్ట్).

క్లయింట్ API కీ ఎన్ఫోర్స్మెంట్ `src/shared/utils/featureFlags.ts` లో `isRequireApiKeyEnabled()` ఉపయోగిస్తుంది, డైరెక్ట్ `process.env.REQUIRE_API_KEY` రీడ్ కాదు. అమలు చేయబడిన ఉదాహరణలకు ఇది ముఖ్యమైనది: డాష్బోర్డ్ → ఫీచర్ ఫ్లాగ్లలో `REQUIRE_API_KEY` టోగుల్ చేయడం DB ఓవర్రైడ్ను నిల్వ చేస్తుంది మరియు వెంటనే `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, మరియు ఈ సహాయ తనిఖీలను భాగస్వామ్యం చేసే ఇతర క్లయింట్-API ప్రమాణీకరణ తనిఖీలను ప్రభావితం చేస్తుంది. ఫీచర్ ఫ్లాగ్ స్టోర్ని చదవలేకపోతే, క్లయింట్ API auth మూసివేయబడితే విఫలమవుతుంది మరియు కీ అవసరం.

## బ్రేకింగ్ మార్పు — v3.8.0

`/api/v1/agents/tasks/*` మరియు `/api/resilience/model-cooldowns` ఎండ్పాయింట్లకు **ఇప్పుడు నిర్వహణ ప్రమాణీకరణ అవసరం** (కమిట్ `588a0333`). గతంలో `manage` స్కోప్ లేని సాధారణ API కీని పంపిన క్లయింట్లు `403`ను అందుకుంటారు. మైగ్రేషన్: API Keys డ్యాష్బోర్డ్లో కీకి `manage` స్కోప్ను కేటాయించండి లేదా లాగిన్ చేసిన డ్యాష్బోర్డ్ సెషన్ను ఉపయోగించండి.

## ప్రవర్తన మార్పు — v3.8.2

`/api/mcp/*` (రిమోట్ MCP సర్వర్) ఇప్పటికీ డిఫాల్ట్గా LOCAL_ONLYగా ఉంటుంది, కానీ `Authorization: Bearer <api-key>` హెడర్లో `manage` స్కోప్ ఉన్నప్పుడు ఇప్పుడు లూప్బ్యాక్ కాని అభ్యర్థనలను అంగీకరిస్తుంది. `src/server/authz/routeGuard.ts`లోని `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ద్వారా ఈ మినహాయింపు ప్రతి పాత్కు స్పష్టంగా నియంత్రించబడుతుంది; సమాన స్థాయి LOCAL_ONLY ప్రిఫిక్స్ `/api/cli-tools/runtime/*` ఏవైనా సబ్ప్రాసెస్లను ప్రారంభించగలదు కాబట్టి, దాన్ని ఉద్దేశపూర్వకంగానే బైపాస్ చేయడం సాధ్యం కాదు. లూప్బ్యాక్ కాని చోట్ల నుండి `/api/mcp/*`కు వచ్చే అనామక అభ్యర్థనలు weiterhin `403 LOCAL_ONLY`ను అందుకుంటాయి — ఏదైనా కొత్త LOCAL_ONLY పాత్కు డిఫాల్ట్గా కఠినమైన లూప్బ్యాక్ నియమమే వర్తిస్తుంది. [రూట్ గార్డ్ స్థాయిలు](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) చూడండి.

## టెస్టింగ్

- యూనిట్ టెస్ట్లు: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- పబ్లిక్ అనుమతి జాబితా: `tests/unit/public-api-routes.test.ts`.
- నిర్దిష్ట టెస్ట్ను అమలు చేయడానికి: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## డీబగ్గింగ్

పైప్లైన్ ఎల్లప్పుడూ దీనితో ప్రతిస్పందనలను స్టాంప్ చేస్తుంది:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

ప్రామాణీకరించబడిన అభ్యర్థనల కోసం అప్స్ట్రీమ్ (హ్యాండ్లర్-సైడ్) అభ్యర్థన శీర్షికలు కూడా ఉన్నాయి:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

మిడిల్వేర్ బైపాస్ చేయబడితే (పరీక్షలలో కాన్ఫిగరేషన్ `AUTHZ_NOT_INITIALIZED` క్యాచ్ చేయడంలో సహాయపడుతుంది) హ్యాండ్లర్స్ — లోపల `assertAuth(req, expectedClass)` `AuthzAssertionError`.

## వీటిని కూడా చూడండి

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ప్రతి ఎండ్పాయింట్కు ప్రామాణీకరణ మార్కర్
- [COMPLIANCE.md](../security/COMPLIANCE.md) — ప్రామాణీకరణ ఈవెంట్ల కోసం ఆడిట్ లాగ్
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — మూడు స్కోప్ నేమ్స్పేస్లు మరియు MCP టూల్-స్కోప్ కేటలాగ్
- మూలం: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
