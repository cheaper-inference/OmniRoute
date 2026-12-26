# Authorization Guide (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **સત્યનો સ્ત્રોત:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute પાસે રૂટ-અવેર અધિકૃતતા પાઇપલાઇન છે જે દરેક API વિનંતીને ગેટ કરે છે. વર્ગીકરણ છે** નિર્ધારિત** અને** નિષ્ફળ-બંધ** — જે કંઈપણ વર્ગીકૃત કરી શકાતું નથી તે `MANAGEMENT` તરીકે સમાપ્ત થાય છે અને સત્ર અથવા મેનેજમેન્ટ-ગ્રેડ ટોકનની માંગ કરે છે. આ પેજ રૂટ જાળવતા અથવા નવા એન્ડપોઇન્ટ ડિઝાઇન કરતા ઇજનેરો માટેનું મોડેલ સમજાવે છે.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> સ્ત્રોત: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## બે ઓથ મોડ્સ

### 1. API કી (વાહક)

જ્યારે કી પાસે `manage` સ્કોપ હોય ત્યારે OpenAI/Anthropic/Gemini-compatible ક્લાયંટ APIs અને થોડા મેનેજમેન્ટ રૂટ માટે વપરાય છે.

```
Authorization: Bearer <api-key>
```

`isValidApiKey()` / `extractApiKey()` દ્વારા `src/sse/services/auth.ts` માં માન્ય અને `src/shared/utils/apiAuth.ts` દ્વારા ફરીથી નિકાસ કરવામાં આવે છે. વેલિડેટર `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ને સતત પાસથ્રુ કી (ઇસ્યુ #1350) તરીકે પણ સ્વીકારે છે.

### 2. ડેશબોર્ડ સત્ર (auth_token કૂકી)

ડેશબોર્ડ પૃષ્ઠો અને એડમિન કામગીરી માટે.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

કૂકી એ સત્ર છે જ્યારે JWT ચકાસણી કરે છે** અને** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) વહન કરે છે. કૂકીના દરેક ઉપભોક્તા (ડેશબોર્ડ રૂટ ગાર્ડ (`isDashboardSessionAuthenticated()`), authz પાઇપલાઇન રિફ્રેશ, WebSocket હેન્ડશેક, લાઇવ સર્વર, `/api/settings/require-login`, `/api/auth/status`) તે સહાયકમાંથી પસાર થાય છે. `JWT_SECRET` સાથે સહી કરેલ અન્ય JWTs અસ્તિત્વમાં છે — ધ Cursor CLI પાસથ્રુ — કી ધારકો માટે `iss "omniroute" / aud "cursor-cli"` ટોકન્સ છે અને તે ક્યારેય સત્રો નથી (#13298).

`src/shared/utils/apiAuth.ts` માં `isDashboardSessionAuthenticated()` દ્વારા ચકાસાયેલ. જ્યારે તેના 30-દિવસના જીવનકાળમાં 7 દિવસથી ઓછા દિવસો બાકી હોય ત્યારે પાઇપલાઇન JWT ને સ્વતઃ-તાજું કરે છે.

સત્ર તેના 30 દિવસ પૂરા થાય તે પહેલાં પણ સમાપ્ત થઈ શકે છે, કારણ કે દરેક મિન્ટર `mintDashboardSessionToken` (ઈસ્યુ ટાઇમ `iat` અને id `jti`)માંથી પસાર થાય છે અને વેરિફાયર બે સેટિંગ્સ તપાસે છે: `sessionsValidAfter`, પાસવર્ડ ફેરફાર દ્વારા સેટ કરવામાં આવે છે જેથી દરેક સત્ર તેની ચકાસણી કરવાનું બંધ કરે તે પહેલાં જારી કરવામાં આવે છે (પાસવર્ડ બદલનાર બ્રાઉઝરને તાજી કૂકી મળે છે), અને જે `revokedDashboardSessions` `POST /api/auth/logout` સત્રને સાઇન આઉટ કરવા માટે `jti` જૂની રીલીઝ દ્વારા ટંકશાળ કરાયેલા સત્રો પ્રથમ પાસવર્ડ બદલાય ત્યાં સુધી દાવો કરતા નથી અને માન્ય રહે છે. જો સેટિંગ્સ વાંચી શકાતી નથી, તો સત્ર વિશ્વસનીય નથી.

કેટલાક મેનેજમેન્ટ રૂટ સ્વીકારે છે** ક્યાં તો** મોડ: જ્યારે API કીમાં `manage` (અથવા `admin`) અવકાશ હોય ત્યારે કૂકી OR `Bearer <key>`. આ તે છે જે v3.8 માં ઉમેરાયેલ " API કૉલ્સ દ્વારા રૂપરેખાંકિત" વર્કફ્લોને સક્ષમ કરે છે.

#### વૈકલ્પિક OIDC લૉગિન ગેટ (#6973)

ડેશબોર્ડ એડમિન લોગિન પણ સપોર્ટ કરે છે** પસંદ કરો** ડિફૉલ્ટ પાસવર્ડ લૉગિન સાથે OIDC (OpenID કનેક્ટ) ફ્લો — પાસવર્ડ લૉગિન ક્યારેય દૂર થતો નથી, માત્ર પૂરક:

- `settings.oidcEnabled === true` સિવાય અક્ષમ** અને** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` બધા ગોઠવેલ છે (સેટિંગ્સ → Auth). `GET /api/auth/oidc/login` અન્યથા `400` પરત કરે છે.
- `GET /api/auth/oidc/login` ઇશ્યુઅરના `/.well-known/openid-configuration` માંથી `authorization_endpoint` શોધે છે ( `<issuer>/authorize` પર પાછા આવે છે), ઇનકમિંગ રિક્વેસ્ટ (`x-forwarded-proto` -aware) થી રીડાયરેક્ટ URI બનાવે છે, અને `httpOnly` `oidc_state` કૂકીમાં સંગ્રહિત રેન્ડમ `state` સાથે IdP પર રીડાયરેક્ટ કરે છે.
- `GET /api/auth/oidc/callback` `state` માન્ય કરે છે, અધિકૃતતા કોડનું વિનિમય કરે છે, અને `issuer`/`audience` ચેક સાથે રજૂકર્તાના JWKS (`jose`'s `createRemoteJWKSet`, JWKS URI દીઠ કેશ્ડ) મારફતે ID ટોકનની સહી ચકાસે છે. ડેશબોર્ડ પ્રવેશ માટે બિન-ખાલી `oidcAllowedSubjects` સૂચિ, `oidcAdmissionClaim` નીતિ અથવા બંનેની જરૂર છે. વિષય સૂચિ `sub` અથવા `email` સાથે મેળ ખાય છે જ્યારે `email_verified === true`. વૈકલ્પિક દાવો નીતિ ડોટ-સેપરેટેડ ID-ટોકન દાવો પાથ (ઉદાહરણ તરીકે, `realm_access.roles`) અને સ્વીકૃત મૂલ્યોની શ્રેણી લે છે; ઉકેલાયેલ દાવો ઓછામાં ઓછો એક સ્વીકૃત મૂલ્ય ધરાવતી સ્ટ્રિંગ્સની શ્રેણી હોવી જોઈએ. જો બંને નીતિઓ ગોઠવેલી હોય, તો બંને પાસ થવી આવશ્યક છે. Missing/malformed દાવા નિષ્ફળ જાય છે, અને કોઈપણ નીતિ વિના કૉલબેક લોગિનનો ઇનકાર કરે છે (`not_configured`). હાલની માત્ર વિષયની ગોઠવણીઓ યથાવત ચાલુ રહે છે.
- કીક્લોક સામાન્ય રીતે ક્ષેત્રની ભૂમિકાઓને એક્સેસ ટોકન્સમાં મેપ કરે છે, જરૂરી નથી ID ટોકન્સ. ક્ષેત્રીય ભૂમિકા `admin` ની આવશ્યકતા માટે, આ ક્લાયંટ માટે પ્રોટોકોલ મેપરને ગોઠવો કે જે તેનામાં `realm_access.roles` સમાવે છે**ID ટોકન** , પછી `oidcAdmissionClaim` ને `{ "path": "realm_access.roles", "values": ["admin"] }` પર સેટ કરો. રોલ-ઓન્લી એડમિશન સક્ષમ કરતા પહેલા આ ક્લાયન્ટ માટે વાસ્તવિક ID-ટોકન દાવો તપાસો; એપ્લિકેશન ઍક્સેસ-ટોકન ભૂમિકાઓ વાંચતી નથી. આઇડીપી-સાઇડ ટોકન ઇનકાર પૂરક બની શકે છે પરંતુ આ એપ્લિકેશન-સાઇડ ચેકને બદલતું નથી.
- સફળતા પર તે એ જ 30-દિવસના `auth_token` JWT પાસવર્ડ લોગિન મુદ્દાઓ (`src/app/api/auth/login/route.ts`), વત્તા એક `oidc: true` દાવો કરે છે જે સત્ર કેવી રીતે ખોલવામાં આવ્યું હતું તે ચિહ્નિત કરે છે. બાકીની ડેશબોર્ડ સત્ર પાઇપલાઇન (ઓટો-રિફ્રેશ, કૂકી ફ્લેગ્સ) અપરિવર્તિત — OIDC માત્ર કૂકી કેવી રીતે ટંકશાળ થાય છે તેને બદલે છે, તે શું આપે છે તે નહીં. મૂળભૂત રીતે, IdP roles/groups માં ફેરફારો હાલના OmniRoute સત્રોને અમાન્ય બનાવતા નથી; લૉગઆઉટ, પાસવર્ડ રોટેશન અથવા સત્ર સમાપ્તિ હજુ પણ તેમના જીવનકાળનું સંચાલન કરે છે. તેને બદલવા માટે [OIDC સત્ર પુનઃપ્રમાણીકરણ](#oidc-session-revalidation) જુઓ.
- દરેક `oidc*` સેટિંગ (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) માં છે : `PATCH /api/settings` `400 PASSWORD_REQUIRED` જવાબ આપે છે સિવાય કે બોડી `currentPassword` તરીકે વહન કરે છે (જ્યારે વ્યવસ્થાપન પાસવર્ડ `401 PASSWORD_MISMATCH` હોય). `oidcDisablePasswordLogin` પાસવર્ડ _login_ (`POST /api/auth/login`) નો ઇનકાર કરે છે પરંતુ સંગ્રહિત પાસવર્ડ હેશ રાખે છે, અને ફરીથી ઓથ હજુ પણ તેની સામે `currentPassword` તપાસે છે.
- `corsOrigins` અને `bruteForceProtection` પણ `SECURITY_IMPACTING_SETTINGS_KEYS` માં છે: ઢીલું કરવું કાં તો લૉગિન સંરક્ષણને નબળું પાડે છે, તેથી તેઓ સમાન `currentPassword` પુનઃ પ્રમાણીકરણ લે છે (સુરક્ષા ટેબ તેના માટે પૂછે છે) અને JSON આયાત તેમને છોડી દે છે.
- દરેક સુરક્ષા-નીતિ કી — ધ `SECURITY_IMPACTING_SETTINGS_KEYS` એન્ટ્રીઓ, દરેક `oidc*` કી અને ડેશબોર્ડ સત્રની સ્થિતિ — છે** માત્ર ઓપરેટર** `PATCH /api/settings` પર: મેનેજ-સ્કોપવાળી API કી અથવા `oma_` એક્સેસ ટોકન `403` સાથે નકારવામાં આવે છે, પછી ભલે તે યોગ્ય `currentPassword` મોકલે, અને ઇનકારને `reason: OPERATOR_REQUIRED` સાથે `settings.update_failed` તરીકે ઓડિટ કરવામાં આવે છે ( `src/lib/api/operatorCredential.ts` માં`requireOperatorCredential()` ). સામાન્ય સેટિંગ્સ (થીમ, ડિસ્પ્લે પસંદગીઓ) `manage` કી અથવા `admin` એક્સેસ ટોકન માટે લખી શકાય તેવી રહે છે. `/api/settings` ના દરેક મ્યુટેશનને (અને `/api/settings/require-login` નું) પણ `admin` એક્સેસ-ટોકન સ્કોપની જરૂર છે (`ADMIN_MUTATION_EXACT_PATHS` માં `src/server/authz/accessScopes.ts`, ચોક્કસ-પાથ મેચ); `GET` `read` રહે છે, અને અન્ય `/api/settings/*` પેટા માર્ગો (પ્રોક્સીઓ, કોમ્બો ડિફોલ્ટ્સ, મોડલ ઉપનામો, કમ્પ્રેશન, શુદ્ધિ...) પદ્ધતિ-અનુમાનિત `write` અવકાશ રાખે છે.
- `POST /api/settings/import-json` તે ફરીથી ઓથ કરવાનું છોડી દે છે, તેથી તે લખતા પહેલા `IMPORT_STRIPPED_SETTINGS_KEYS` (સમાન ફાઇલ) માં દરેક કીને છોડી દે છે: પાસવર્ડ અને `currentPassword`, દરેક `SECURITY_IMPACTING_SETTINGS_KEYS` એન્ટ્રી અને ડેશબોર્ડ સત્ર સ્થિતિ (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). તેથી જૂના બેકઅપને આયાત કરવું એ સત્રને પુનર્જીવિત કરી શકતું નથી કે જે પાસવર્ડમાં ફેરફાર અથવા સાઇન-આઉટ પહેલાથી જ સમાપ્ત થઈ ગયું હોય.

#### OIDC સત્ર પુનઃપ્રમાણીકરણ

`oidcSessionRevalidationMinutes` (ડિફૉલ્ટ `0` = બંધ, વધુમાં વધુ `1440`) OmniRoute ઓળખ પ્રદાતાને ફરીથી પૂછે છે કે શું OIDC ડેશબોર્ડ સત્ર ચાલુ રહી શકે છે. `15` એ વાજબી શરૂઆત છે. તેને `PATCH /api/settings` સાથે સેટ કરો. તેને `STORAGE_ENCRYPTION_KEY` જરૂર છે; એક વિના વિનંતી `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` સાથે નિષ્ફળ જાય છે. `/v1/*` પર પાસવર્ડ અને પાસકી સત્રો અને OIDC ટોકન્સ પ્રભાવિત થતા નથી.

**તે કેવી રીતે કામ કરે છે.** સાઇન-ઇન વખતે રિફ્રેશ ટોકન સર્વર પર સંગ્રહિત થાય છે, એનક્રિપ્ટેડ, તે સત્રના રેકોર્ડમાં. તે ક્યારેય કૂકી, લોગ અથવા API પ્રતિભાવમાં મૂકવામાં આવતું નથી. એકવાર અંતરાલ પસાર થઈ જાય પછી, ડેશબોર્ડનો ઉપયોગ કરતી વ્યક્તિની આગલી વિનંતી પ્રમાણભૂત `grant_type=refresh_token` કૉલ (`src/lib/auth/oidcSessionRevalidation.ts`) ટ્રિગર કરે છે. સમાંતર વિનંતીઓ એક કૉલ શેર કરે છે, અને સત્ર ચાલુ રહે તે પહેલાં ફેરવાયેલ રીફ્રેશ ટોકન સાચવવામાં આવે છે.

| પ્રદાતાનો જવાબ                                                                   | પરિણામ                                                                                                                             |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| પ્રવેશના નિયમો પસાર કરતા સમાન `iss` અને `sub` માટે ID ટોકન સાથે સફળતા                | સત્ર ચાલુ રહે છે                                                                                                                       |
| ID ટોકન વિના સફળતા                                                              | સત્ર ચાલુ રહે છે જો વર્તમાન મંજૂર સૂચિ હજી પણ વિષય અથવા સાઇન-ઇન વખતે સાચવેલ ચકાસાયેલ ઇમેઇલ સાથે મેળ ખાતી હોય;** ભૂમિકાઓ ફરીથી તપાસવામાં આવતી નથી** |
| અમાન્ય ID ટોકન, અન્ય વપરાશકર્તા અથવા વપરાશકર્તા કે જે હવે પ્રવેશ પાસ કરતું નથી             | સત્ર સમાપ્ત થાય છે                                                                                                                    |
| `invalid_grant`                                                                 | સત્ર સમાપ્ત થાય છે                                                                                                                    |
| સમયસમાપ્તિ, નેટવર્ક ભૂલ, 5xx, અથવા અન્ય ભૂલ જેમ કે `invalid_client` (એક ખોટું ક્લાયંટ રહસ્ય) | દર મિનિટે ફરી પ્રયાસ કર્યો; સત્ર વધુ 10 મિનિટ પછી સમાપ્ત થાય છે                                                                           |

જ્યાં કૂકી સ્વીકારવામાં આવે છે ત્યાં સમાપ્ત થયેલ સત્રનો ઇનકાર કરવામાં આવે છે, અને `reason` અને `sessionFingerprint` સાથે `auth.oidc.session_ended` તરીકે ઓડિટ કરવામાં આવે છે.

**રદબાતલ વિલંબ.** પ્રદાતા પર દૂર કરાયેલ વપરાશકર્તા આગલી તપાસ સુધી ડેશબોર્ડનો ઉપયોગ કરવાનું ચાલુ રાખી શકે છે, તેથી અંતરાલ સુધી. જો પ્રદાતા સુધી પહોંચી શકાતું નથી, અથવા ટેબ માત્ર મતદાન કરે છે, તો મર્યાદા અંતરાલ વત્તા 10 મિનિટ છે. સામાન્ય સત્ર જીવનકાળ હજુ પણ લાગુ પડે છે: આ મોડ ફક્ત સત્ર પહેલા સમાપ્ત કરી શકે છે.

**મર્યાદાઓ અને આડઅસરો:**

- **તાજું કરો ટોકન જરૂરી.** જો પ્રદાતા કંઈ પરત ન કરે, તો સાઇન-ઇન સત્ર ખોલવાને બદલે `oidc_error=no_refresh_token` સાથે નિષ્ફળ જાય છે જે ચેક કરી શકાતું નથી. કેટલાક પ્રદાતાઓને `oidcScopes` માં `offline_access` જરૂર છે. આવા ટોકન પ્રદાતાના પોતાના SSO સત્રથી વધુ સમય સુધી જીવી શકે છે, તેથી ત્યાં સાઇન આઉટ કરવાથી OmniRoute સત્ર સમાપ્ત થઈ શકશે નહીં. પ્રદાતાના રિફ્રેશ ટોકનના જીવનકાળ કરતાં ટૂંકા સમય માટે `oidcSessionRevalidationMinutes` સેટ કરો; અન્યથા દરેક ચેક સમયસીમા સમાપ્ત થયેલ ટોકનને પૂર્ણ કરે છે અને સત્ર સમાપ્ત કરે છે.
- **ભૂમિકાઓને રિફ્રેશ કરેલ ID ટોકનની જરૂર છે.** OpenID કનેક્ટ પ્રદાતાને તેને છોડી દેવા દે છે. પછી અનુદાનનો અંત હજુ પણ તપાસવામાં આવે છે અને વર્તમાન subject/verified-email અનુમતિ સૂચિ વિષય પર લાગુ કરવામાં આવે છે અને સાઇન-ઇન વખતે સાચવેલ ઇમેઇલ ચકાસવામાં આવે છે, પરંતુ દૂર કરેલી ભૂમિકા ધ્યાનમાં લેવામાં આવતી નથી. તાજું કરેલું ID ટોકન કે જેમાં તમારો પ્રવેશ નિયમ વાંચવામાં આવેલો દાવો અથવા ચકાસાયેલ ઈમેઈલનો અભાવ હોય તે પાસ થતું નથી અને સત્ર સમાપ્ત થાય છે.
- **નિષ્ક્રિય ટૅબ્સ.** રિફ્રેશને પ્રદાતાની પ્રવૃત્તિ તરીકે ગણી શકાય. માત્ર એક પૃષ્ઠ ખોલવાથી, અથવા પોઇન્ટર અથવા કીબોર્ડ ઇનપુટની એક મિનિટમાં વિનંતી, એકને ટ્રિગર કરે છે. ડેશબોર્ડ અલ્પજીવી `omniroute_active` કૂકી સાથે ઇનપુટનો સંકેત આપે છે, જે કંઈપણ આપતું નથી. એક ટેબ ખુલ્લું રાખવાથી મતદાન ચાલુ રહે છે, પરંતુ અંતરાલ વત્તા 10 મિનિટ પછી તેનો ઇનકાર કરવામાં આવે છે. જ્યારે વ્યક્તિ પરત આવે છે, ત્યારે ચેક કરવામાં આવે છે અને જો તે પસાર થાય તો સત્ર ચાલુ રહે છે. નિષ્ફળ તપાસ પછી તે સમયમર્યાદા અંતિમ છે.
- **મોડ ચાલુ કરી રહ્યાં છીએ** હાલના OIDC સત્રોને સમાપ્ત કરે છે, કારણ કે તેમની પાસે કોઈ સંગ્રહિત રિફ્રેશ ટોકન નથી. આ સુવિધા વિના પ્રકાશન દ્વારા ખોલવામાં આવેલા સત્રોમાં કોઈ `oidc` ચિહ્ન નથી અને તેને પાસવર્ડ સત્રો સિવાય કહી શકાતું નથી: તેઓ સાઇન-આઉટ, પાસવર્ડ બદલવા અથવા સમાપ્તિ સુધી ચાલે છે. જ્યારે એક ઉપયોગમાં રાખવામાં આવે છે, ત્યારે સ્લાઇડિંગ સત્ર નવીકરણ તેની સમાપ્તિને આગળ ધપાવે છે, સિવાય કે `DASHBOARD_SESSION_MAX_AGE_HOURS` ટૂંકી સંપૂર્ણ મર્યાદા સેટ કરે. તેમને એક જ સમયે સમાપ્ત કરવા માટે મેનેજમેન્ટ પાસવર્ડ બદલો. જ્યારે પાસવર્ડ સાઇન-ઇન અક્ષમ હોય ત્યારે મોડને ચાલુ કરવાનો ઇનકાર કરવામાં આવે છે, કારણ કે હાલના OIDC સત્રો સમાપ્ત થાય છે અને આગામી સાઇન-ઇન પ્રદાતા રિફ્રેશ ટોકન પરત કરે છે તેના પર નિર્ભર રહેશે.
- **મોડને બંધ કરી રહ્યાં છીએ** બધા સંગ્રહિત રિફ્રેશ ટોકન્સ કાઢી નાખે છે. સાઇન-આઉટ કરો, પાસવર્ડ બદલો અને સત્રનો અંત તેમને પણ કાઢી નાખો. સમયસીમા સમાપ્ત થયેલ રેકોર્ડને આગલા સત્રમાં લખવામાં અથવા સુનિશ્ચિત કરેલ સફાઈ (દર 6 કલાકે), જે પહેલા આવે તે દૂર કરવામાં આવે છે.
- **`oidcIssuer` અથવા `oidcClientId` બદલવું** અસરગ્રસ્ત સત્રોને તેમની આગામી તપાસમાં સમાપ્ત કરે છે. ટોકન ક્યારેય નવા પ્રદાતાને મોકલવામાં આવતું નથી.
- **મેનેજમેન્ટ પાસવર્ડ બદલવો** OIDC સત્રમાંથી તે બ્રાઉઝરને પણ સાઇન કરે છે. તેને પ્રદાતા દ્વારા ફરીથી સાઇન ઇન કરવું પડશે.
- **સાઇન-આઉટ સ્થાનિક છે.** તે સંગ્રહિત ટોકન કાઢી નાખે છે પરંતુ પ્રદાતા પર તેને રદ કરતું નથી.
- **બેકઅપ્સ.** સંપૂર્ણ ડેટાબેઝ બેકઅપમાં અન્ય સંગ્રહિત ઓળખપત્રોની જેમ એન્ક્રિપ્ટેડ ટોકન્સનો સમાવેશ થાય છે. નિકાસનો JSON ભાગ નથી.

#### વૈકલ્પિક TOTP ટુ-ફેક્ટર લૉગિન (#16619)

સેટિંગ્સ → સુરક્ષામાંથી નોંધણી; જ્યાં સુધી ઓપરેટર તેને ચાલુ ન કરે ત્યાં સુધી બંધ કરો (`src/server/auth/dashboardMfa.ts`).

- **તે શું આવરી લે છે:** પાસવર્ડ લોગીન (`POST /api/auth/login`, જેને પછી `POST /api/auth/mfa/verify` જરૂર પડે છે ) અને `omniroute connect` (`POST /api/cli/connect`, જે ફક્ત પાસવર્ડ-વિનિમયનો ઇનકાર કરે છે અને કોડને `totp` તરીકે લે છે).
- **તે શું આવરી લેતું નથી:** OIDC / SSO સાઇન-ઇન (`/api/auth/oidc/callback`) OmniRoute TOTP માટે પૂછતું નથી. તે ઓળખ પ્રદાતાના પોતાના બીજા પરિબળ પર આધાર રાખે છે, તેથી જો OIDC સક્ષમ હોય તો IdP માં MFA લાગુ કરો.
- **પુનઃપ્રાપ્તિ** (ખોવાયેલ ઉપકરણ, કોઈ પુનઃપ્રાપ્તિ કોડ બાકી નથી, અથવા એક પરિબળ જે હવે ચકાસી શકાતું નથી, ઉદાહરણ તરીકે `STORAGE_ENCRYPTION_KEY` બદલાયા પછી):
  1. `OMNIROUTE_DISABLE_MFA=true` સાથે સર્વરને પુનઃપ્રારંભ કરો.
  2. હોસ્ટ પર જ (લૂપબેક પીઅર અને લૂપબેક `Host`, જેમ કે `http://localhost:20128`), પાસવર્ડ સાથે સાઇન ઇન કરો. બીજું પરિબળ ફક્ત તે મૂળ માટે છોડવામાં આવ્યું છે; દરેક અન્ય મૂળને હજુ પણ કોડની જરૂર છે.
  3. સેટિંગ્સમાં → સુરક્ષા → અક્ષમ કરો, પાસવર્ડ દાખલ કરો અને કોડ ખાલી છોડી દો. `POST /api/auth/mfa/disable` માત્ર `code` વગર બોડી સ્વીકારે છે જ્યારે ચલ સેટ હોય અને હોસ્ટ તરફથી વિનંતી આવે; તેને હજુ પણ ડેશબોર્ડ સત્ર અને વર્તમાન પાસવર્ડની જરૂર છે, અને `secondFactor: "recovery_switch"` સાથે `auth.mfa.disabled` તરીકે ઓડિટ કરવામાં આવે છે.
  4. `OMNIROUTE_DISABLE_MFA` અનસેટ કરો, પુનઃપ્રારંભ કરો અને જો જરૂરી હોય તો ફરીથી નોંધણી કરો.

## રૂટ વર્ગો

`src/server/authz/types.ts` ત્રણ વર્ગો વ્યાખ્યાયિત કરે છે; કોઈપણ માર્ગ કે જેનું વર્ગીકરણ નિશ્ચિત રીતે કરી શકાતું નથી તે `MANAGEMENT` પર પાછા આવે છે.

| વર્ગ          | વર્ણન                                                                                                                                             | પ્રમાણીકરણ જરૂરી છે                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| `PUBLIC`     | સ્પષ્ટ રીતે સુરક્ષિત રૂટ્સ — લોગિન, લોગઆઉટ, સ્ટેટસ, હેલ્થ, ઓનબોર્ડિંગ બુટસ્ટ્રેપ.                                                                                 | કોઈ નહિ                                                      |
| `CLIENT_API` | મોડલ-સર્વિંગ એન્ડપોઇન્ટ્સ — `/api/v1/*`, `/api/v1beta/*`, વત્તા ઉપનામો `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | જ્યારે અસરકારક `REQUIRE_API_KEY` લક્ષણ ફ્લેગ સક્ષમ હોય ત્યારે બેરર કી |
| `MANAGEMENT` | ડેશબોર્ડ પૃષ્ઠો, સેટિંગ્સ, પ્રદાતાઓ, કી, એડમિન અને ડાયગ્નોસ્ટિક્સ એન્ડપોઇન્ટ્સ.                                                                                 | `manage` સ્કોપ સાથે ડેશબોર્ડ સત્ર OR બેરર                          |

થોડી `MANAGEMENT` ક્રિયાઓ છે** માત્ર ઓપરેટર** : એક `manage` કી પર્યાપ્ત નથી. સંગ્રહિત ઓળખપત્રોની નિકાસ કરવી (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), લાઇવ ડેટા પર બેકઅપ પુનઃસ્થાપિત કરવું (`POST /api/db-backups/import` સહિત `dryRun=true`, `POST /api/db-backups` id દ્વારા પુનઃસ્થાપિત, `POST /api/settings/import-json`), પુનઃસ્થાપિત બિંદુઓનો નાશ કરવો (`DELETE /api/db-backups` ક્લિનઅપ અને `PATCH /api/db-backups` કારણ કે રીટેન્શન તે ચાલુ રહે છે જે સ્થાનિક સત્ર ચલાવ્યા પછી સ્થાનિક સત્ર ચાલુ રહે છે) CLI વિષય, અથવા લૉગિન અક્ષમ. સિંક ટોકન (`POST /api/sync/tokens`) જારી કરવા અને `admin` CLI એક્સેસ ટોકન (`POST /api/cli/tokens`) મિન્ટ કરવા માટે દરેક લોગિન મોડમાં ડેશબોર્ડ સત્ર અથવા સ્થાનિક CLI વિષયની જરૂર પડે છે. કોઈપણ સ્કોપની API કી અને `oma_` એક્સેસ ટોકન્સ ઓપરેટર ઓળખપત્રો નથી: જ્યારે પણ જરૂરી હોય ત્યારે તેઓ `403` મેળવે છે. ચેક `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) માં રહે છે. લોગિન સેટિંગ્સ બદલવી એ ફક્ત ઓપરેટર માટે પણ છે: `POST /api/settings/require-login` (મેનેજમેન્ટ પાસવર્ડ સેટ કરો / `requireLogin` ટૉગલ કરો ) માત્ર તે ઓળખપત્રો સ્વીકારે છે જ્યારે પાસવર્ડ અસ્તિત્વમાં હોય ત્યારે — પ્રથમ-રન બુટસ્ટ્રેપ વિન્ડો (હજી સુધી કોઈ પાસવર્ડ નથી) — અપરિવર્તિત છે અને ડેશબોર્ડ સત્રને પાસવર્ડ બદલવા માટે `currentPassword` મોકલવો આવશ્યક છે (`403` અથવા `settings.update_failed` થાય ત્યારે). સ્થાનિક CLI અને લોગિન અક્ષમ કરેલ ઉદાહરણ પુનઃપ્રાપ્તિ પાથ રાખે છે અને તેના વિના પાસવર્ડ સેટ કરી શકે છે, કારણ કે બંને ડેટા ડિરેક્ટરીની માલિકી ધરાવતા હોસ્ટ સાથે બંધાયેલા છે.

## પાઇપલાઇન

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

વિશ્વસનીય આંતરિક હેડરો ( `src/server/authz/headers.ts` માં વ્યાખ્યાયિત) છે** ઇનકમિંગ વિનંતીઓમાંથી છીનવી લેવામાં આવે છે** વર્ગીકરણ પહેલાં — ક્લાયન્ટ કોઈ વિષયનો ઢોંગ કરવા માટે `x-omniroute-auth-*` પૂર્વ-પોપ્યુલેટ કરી શકતા નથી.

### નીતિ કરાર

દરેક રૂટ વર્ગની `src/server/authz/policies/` માં નીતિ છે:

- **`publicPolicy`** (`policies/public.ts`) — હંમેશા `allow({ kind: "anonymous", id: "anonymous" })` પરત કરે છે.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — અર્ક બેરર, `validateApiKey()` દ્વારા માન્ય કરે છે. જ્યારે અસરકારક `REQUIRE_API_KEY` સુવિધા ફ્લેગ અક્ષમ હોય ત્યારે જ અનામી પર પડે છે. અસરકારક ધ્વજનું નિરાકરણ `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) દ્વારા કરવામાં આવે છે તેથી ડેશબોર્ડ ફીચર ફ્લેગ્સ અને પર્યાવરણ ચલો `/api/v1/*`, `/api/v1beta/*` અને ઉપનામોને સતત નિયંત્રિત કરે છે; રિઝોલ્વર નિષ્ફળતા નિષ્ફળ બંધ. ક્લાયંટ API રૂટ પર ડેશબોર્ડ-સત્ર વિનંતીઓને મંજૂરી આપે છે ( `/api/v1/models` સહિત, ડેશબોર્ડ મોડલ કેટલોગ દ્વારા ઉપયોગમાં લેવાય છે). જ્યારે Entra ID SSO સક્ષમ હોય, ત્યારે એક વાહક કે જે માળખાકીય રીતે Entra ટોકન હોય (ત્રણ base64url સેગમેન્ટ્સ, `RS*` alg, `kid`) SSO શાખા દ્વારા નિયંત્રિત થાય છે.** પહેલાં** `validateApiKey()` અને તેનો ચુકાદો અંતિમ — છે તે ક્યારેય API-કી પાથ અથવા ડિગ્રેડ-ટુ-અનામી શાખામાં આવતો નથી, તેથી ઓળખ-પ્રદાતા આઉટેજ ઓપન એક્સેસ બની શકતું નથી. સ્ટેટિક API કી અપ્રભાવિત છે. [Entra ID SSO](../security/ENTRA_SSO.md) જુઓ.
- **`managementPolicy`** (`policies/management.ts`) — ડેશબોર્ડ સત્ર, આંતરિક મોડલ-સિંક વિનંતીઓ ( `/api/providers/[name]/(sync-models|models)` સામે મેળ ખાતી) સ્વીકારે છે અથવા જો `isAuthRequired()` ખોટું પરત કરે છે તો સંપૂર્ણપણે છોડી દે છે. જ્યારે બેરર ટોકન હાજર હોય પરંતુ અમાન્ય હોય ત્યારે 403 (`AUTH_001`) પરત કરે છે, અન્યથા 401. કોઈપણ auth શાખા — [રૂટ ગાર્ડ ટિયર્સ](../security/ROUTE_GUARD_TIERS.md) જુએ તે પહેલાં રૂટ-ગાર્ડ ટિયર્સ (LOCAL_ONLY / ALWAYS_PROTECTED) ને પણ લાગુ કરે છે. `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` માં LOCAL_ONLY પાથ (આજે: `/api/mcp/`) નોન-લૂપબેકથી એક્સેસ કરી શકાય છે જ્યારે બેરર કી `manage`/`admin` સ્કોપ અથવા સાંકડી `mcp:connect` સ્કોપ (`hasMcpConnectOrManageScope`), અથવા પ્રમાણિત ડેશબોર્ડ સત્ર સાથે ધરાવે છે; અન્ય તમામ LOCAL_ONLY પાથ અવકાશને ધ્યાનમાં લીધા વિના કડક-લૂપબેક રહે છે.

સફળ પોલિસી `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` સાથે `AuthSubject` પરત કરે છે. ડાઉનસ્ટ્રીમ હેન્ડલર્સ તેને ઓથ લોજિકને ફરીથી ચલાવવાને બદલે `src/server/authz/assertAuth.ts` માં `assertAuth(request, "CLIENT_API")` દ્વારા વાંચી શકે છે.

## જાહેર માર્ગોની સૂચિ

`src/shared/constants/publicApiRoutes.ts` એ સ્પષ્ટ મંજૂર સૂચિ છે:

દ્વારા યાદી વિભાજિત થયેલ છે** આકાર** , અને વિભાજન લોડ-બેરિંગ છે (GHSA-74g9-q8f6-793h): ઉપસર્ગ `startsWith()` સાથે મેળ ખાય છે, તેથી તે તેના અગ્રણી અક્ષરોને શેર કરતા દરેક અડીને આવેલા પાથ સાથે પણ મેળ ખાય છે. `/api/usage/om-usage` ઉપસર્ગ તરીકે `/api/usage/om-usage<anything>` PUBLIC ચિહ્નિત કરે છે, અને આગળ તેની પોતાની કોઈ અધિકૃતતા વિના હેન્ડલરને `/api/usage/[connectionId]` — કરવાનું નક્કી કરે છે.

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

ફક્ત વાંચવા માટેના રૂટ સાર્વજનિક છે** માત્ર** સલામત પદ્ધતિઓ માટે. નોંધ: `classifyRoute()` PUBLIC ફૉલ-થ્રુ — માંથી `/api/v1/*` અને `/api/v1beta/*` બાકાત રાખે છે તે હંમેશા `CLIENT_API` હોય છે તેથી બેરર-કી નીતિ હજુ પણ લાગુ પડે છે.

## નવો Route ઉમેરવો

### Pattern 1 — જાહેર client API endpoint (Bearer-auth)

`/api/v1/` અને `/api/v1beta/` હેઠળના routes આપમેળે `CLIENT_API` તરીકે classify થાય છે. middleware Bearer check લાગુ કરે છે; route handlers એ તેને ફરી કરવાની જરૂર નથી, પરંતુ ઉપયોગી હોય તો subject વાંચી શકે છે.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler logic
}
```

### Pattern 2 — Management endpoint (session અથવા Bearer + manage)

`src/lib/api/requireManagementAuth.ts` માંથી `requireManagementAuth()` નો ઉપયોગ કરો:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler logic
}
```

સફળતા પર `requireManagementAuth()` `null` પરત કરે છે અથવા JSON error `Response` પરત કરે છે:

- 401 `AUTH_001` "પ્રમાણીકરણ જરૂરી છે" — કોઈ credentials જ નથી
- 403 — અમાન્ય Bearer **અથવા** Bearer હાજર છે, પરંતુ key પાસે `manage` / `admin` scope નથી

`hasManageScope(scopes)` `"manage"` અથવા `"admin"` માટે true પરત કરે છે.

### Pattern 3 — જાહેર allowlist માં ઉમેરવું

સુવિધા અનુસાર નહીં, પણ આકાર અનુસાર set પસંદ કરો. એક route `PUBLIC_API_ROUTES_EXACT` માં જાય છે (અથવા માત્ર GET માટે `PUBLIC_READONLY_CORS_API_ROUTES` માં); માત્ર વાસ્તવિક subtree જ `PUBLIC_API_ROUTE_PREFIXES` માં જાય છે, અને તે **`/` પર સમાપ્ત થવું જ જોઈએ**. prefix સૂચિમાં એકલ route મૂકવાથી સમાન શરૂઆતના અક્ષરો ધરાવતા દરેક નજીકના path પણ જાહેર થઈ જાય છે — જેમાં પછીથી ઉમેરાયેલા dynamic-segment siblings પણ સામેલ છે (GHSA-74g9-q8f6-793h). `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` અને `tests/unit/authz/classify.test.ts` ખાતેના unit tests અપડેટ કરો.

## અવકાશ

ત્રણ નેમસ્પેસ. દરેક ચેકર ફક્ત તેના પોતાના શબ્દમાળાઓ વાંચે છે. `manage` શા માટે `read:compression` માટે `scopeMatches` નિષ્ફળ જાય છે અને શા માટે `read` એક્સેસ ટોકન `PATCH /api/keys/{id}` કરી શકતું નથી તે સહિતની બાજુ-બાજુ, [ત્રણ અવકાશ નેમસ્પેસ](../frameworks/MCP-SERVER.md#three-scope-namespaces) છે.

API કીઓ `scopes` એરે ધરાવે છે ( `api_keys.scopes` માં JSON તરીકે સંગ્રહિત, `src/lib/db/apiKeys.ts` જુઓ).

### મેનેજમેન્ટ અવકાશ

- `manage` / `admin` — `hasManageScope`. મેનેજમેન્ટ API રૂટ્સ પર બેરર એક્સેસ.
- `mcp:connect`, `self:usage`, `self:account-quota`, અને `policy:bypass-provider-quota` એ એડિટિવ સચોટ-મેળ સ્કોપ્સ છે. તેઓ `MANAGEMENT_API_KEY_SCOPES` બહાર બેસે છે. `mcp:connect` ફક્ત `/api/mcp/` નોન-લૂપબેક કોતરણી-આઉટ ખોલે છે.

### MCP ટૂલ સ્કોપ્સ

કેટલોગ અને મેચિંગ નિયમો (સમાન શબ્દમાળા, અથવા `*` માં સમાપ્ત થયેલ મંજૂર અવકાશ): [MCP ટૂલ સ્કોપ્સ](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `src/shared/constants/mcpScopes.ts` માં `MCP_SCOPE_LIST` એ મૂળ ટાઇપ કરેલ સબસેટ છે, તે સંપૂર્ણ સૂચિ નથી. `resolveCallerScopeContext()` દ્વારા MCP પ્રમાણીકરણ માહિતી, વિનંતી મેટાડેટા અથવા `OMNIROUTE_MCP_SCOPES` માંથી સ્કોપ્સ ઉકેલ્યા પછી અમલીકરણ `open-sse/mcp-server/scopeEnforcement.ts` માં ચાલે છે. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` તેને વૈશ્વિક સ્તરે ચાલુ કરે છે (ડિફૉલ્ટ `false`), પરંતુ તે હંમેશા HTTP/SSE કૉલર માટે લાગુ કરવામાં આવે છે જેની API કીમાં `manage`/`admin` અભાવ હોય છે ( `open-sse/mcp-server/scopeEnforcement.ts` માં `shouldForceScopeEnforcement()` જુઓ), ધ્વજને અનુલક્ષીને.

### એક્સેસ-ટોકન સ્કોપ્સ

`scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) દ્વારા ક્રમાંકિત, `oma_live_…` ટોકન્સ પર `read` / `write` / `admin`. આ રેન્ક ફક્ત એક્સેસ-ટોકન ઓળખપત્ર પર લાગુ થાય છે. [મેનેજમેન્ટ ઓથેન્ટિકેશન](../guides/MANAGEMENT-AUTH.md) જુઓ.

## ઑથ જરૂરી ટૉગલ

`src/shared/utils/apiAuth.ts` માં`isAuthRequired()` નક્કી કરે છે કે શું** કોઈપણ** વિનંતી માટે auth લાગુ કરવામાં આવે છે:

- `settings.requireLogin === false` → auth વૈશ્વિક સ્તરે અક્ષમ છે, હંમેશ-સંરક્ષિત ટાયર (જુઓ [રૂટ ગાર્ડ ટિયર્સ](../security/ROUTE_GUARD_TIERS.md) ) અને કૉલ્સ કે જે તે સ્વીકારે છે તે ઓળખપત્ર આપે છે, જેને લોગિન ઓન સાથે સમાન ઓળખપત્રની જરૂર હોય છે: સિંક ટોકન્સ જારી કરવા, કોઈપણ સ્કોપ પર CLI API ટોકન્સને મિન્ટિંગ કરવા, અને `manage`/`admin` સાથે કી બનાવવી. કીને તે અવકાશ આપવો, અથવા આવી કીને ફરીથી બનાવવી અથવા જાહેર કરવી ( `src/lib/api/requireManagementAuth.ts` માં`requireCredentialForManagementScopedKey()` ). અનુમાન-માત્ર કીઓ ખુલ્લી રહે છે. પ્રોટેક્ટેડ ફીચર ફ્લેગ (`REQUIRE_API_KEY`, અન્ય સિક્યુરિટી ફ્લેગ્સ અને [ફીચર ફ્લેગ્સમાં](../reference/FEATURE_FLAGS.md#rest-api) સૂચિબદ્ધ SSRF / TLS /MCP-સ્કોપ/સેન્ડબોક્સ ફ્લેગ્સ) લખવા અને PII માસ્કિંગ સેટિંગ્સ (`PUT /api/settings/pii`) ને સાચવવા માટે પણ ઓળખપત્રની જરૂર રહે છે.
- કોઈ પાસવર્ડ ગોઠવેલ નથી** અને** કોઈ `INITIAL_PASSWORD` env var → બુટસ્ટ્રેપ મોડ ઓનબોર્ડિંગ વિઝાર્ડ અને લૂપબેક વિનંતીઓને મંજૂરી આપે છે, પરંતુ ખુલ્લી નેટવર્ક વિનંતીઓને હજુ પણ ઓળખપત્રોની જરૂર છે. અપવાદ: સંરક્ષિત ફીચર ફ્લેગ લખવા અને PII માસ્કિંગ સેટિંગ્સ (`PUT /api/settings/pii`) ને સાચવવા માટે લૂપબેકમાંથી પણ ઓળખપત્રની જરૂર છે, તેથી લૂપબેક પોતે જ પૂરતું નથી.
- કોઈપણ DB ભૂલ → બંધ થઈ જાય છે (સુરક્ષિત-બાય-ડિફોલ્ટ).

ક્લાયંટ API કી અમલીકરણ `src/shared/utils/featureFlags.ts` માં `isRequireApiKeyEnabled()` ઉપયોગ કરે છે, ડાયરેક્ટ `process.env.REQUIRE_API_KEY` રીડ નહીં. તૈનાત દાખલાઓ માટે આ મહત્વપૂર્ણ છે: ડેશબોર્ડ → ફીચર ફ્લેગ્સમાં `REQUIRE_API_KEY` ટોગલ કરવું એ DB ઓવરરાઇડને સંગ્રહિત કરે છે અને તરત જ `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, અને અન્ય ક્લાયંટ-API પ્રમાણીકરણ તપાસને અસર કરે છે જે આ સહાયકને શેર કરે છે. જો ફીચર ફ્લેગ સ્ટોર વાંચી શકાતો નથી, તો ક્લાયંટ API auth બંધ થઈ જાય છે અને તેને કીની જરૂર પડે છે.

## બ્રેકિંગ ફેરફાર — v3.8.0

`/api/v1/agents/tasks/*` અને `/api/resilience/model-cooldowns` એન્ડપોઇન્ટ્સને **હવે મેનેજમેન્ટ પ્રમાણીકરણ જરૂરી છે** (કમિટ `588a0333`). અગાઉ `manage` સ્કોપ વિના સામાન્ય API કી મોકલતા ક્લાયન્ટ્સને `403` મળે છે. માઇગ્રેશન: API Keys ડૅશબોર્ડમાં કીને `manage` સ્કોપ આપો અથવા લૉગ-ઇન કરેલા ડૅશબોર્ડ સેશનનો ઉપયોગ કરો.

## વર્તન ફેરફાર — v3.8.2

`/api/mcp/*` (રિમોટ MCP સર્વર) મૂળભૂત રીતે હજુ પણ LOCAL_ONLY છે, પરંતુ હવે જ્યારે `Authorization: Bearer <api-key>` હેડરમાં `manage` સ્કોપ હોય ત્યારે તે નૉન-લૂપબૅક વિનંતીઓ સ્વીકારે છે. આ અપવાદને `src/server/authz/routeGuard.ts` માં `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` મારફતે દરેક પાથ માટે સ્પષ્ટ રીતે નિયંત્રિત કરવામાં આવે છે; સમકક્ષ LOCAL_ONLY પ્રીફિક્સ `/api/cli-tools/runtime/*` ને ઇરાદાપૂર્વક બાયપાસ કરી શકાતું નથી, કારણ કે તે મનસ્વી સબપ્રોસેસ શરૂ કરી શકે છે. નૉન-લૂપબૅકમાંથી `/api/mcp/*` માટેની અનામી વિનંતીઓ હજુ પણ `403 LOCAL_ONLY` પરત કરે છે — કોઈપણ નવા LOCAL_ONLY પાથ માટે મૂળભૂત નિયમ કડક-લૂપબૅક જ રહે છે. [રાઉટ ગાર્ડ સ્તરો](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) જુઓ.

## પરીક્ષણ

- યુનિટ પરીક્ષણો: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- જાહેર અલાઉલિસ્ટ: `tests/unit/public-api-routes.test.ts`.
- કેન્દ્રિત પરીક્ષણ ચલાવો: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## ડીબગીંગ

પાઈપલાઈન હંમેશા પ્રતિસાદોને આની સાથે સ્ટેમ્પ કરે છે:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

અધિકૃત વિનંતીઓ માટે અપસ્ટ્રીમ (હેન્ડલર-સાઇડ) વિનંતી હેડરોમાં પણ સમાવેશ થાય છે:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

હેન્ડલર્સ — ની અંદર `assertAuth(req, expectedClass)` ઉપયોગ કરો જો મિડલવેરને બાયપાસ કરવામાં આવ્યું હોય તો તે કોડ `AUTHZ_NOT_INITIALIZED` સાથે `AuthzAssertionError` ફેંકે છે (પરીક્ષણોમાં રૂપરેખાંકન રીગ્રેસનને પકડવા માટે મદદરૂપ).

## આ પણ જુઓ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — દરેક એન્ડપોઇન્ટ દીઠ ઓથ માર્કર
- [COMPLIANCE.md](../security/COMPLIANCE.md) — ઓથ ઇવેન્ટ્સ માટે ઓડિટ લોગ
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — ત્રણ સ્કોપ નેમસ્પેસ અને MCP ટૂલ-સ્કોપ કેટલોગ
- સ્ત્રોત: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
