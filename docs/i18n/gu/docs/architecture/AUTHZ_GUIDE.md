# Authorization Guide (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **સત્યનો સ્ત્રોત:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute પાસે રૂટ-અવેર અધિકૃતતા પાઇપલાઇન છે જે દરેક API વિનંતીને ગેટ કરે છે. વર્ગીકરણ છે** નિર્ધારિત** અને** નિષ્ફળ-બંધ** — જે કંઈપણ વર્ગીકૃત કરી શકાતું નથી તે `MANAGEMENT` તરીકે સમાપ્ત થાય છે અને સત્ર અથવા મેનેજમેન્ટ-ગ્રેડ ટોકનની માંગ કરે છે. આ પેજ રૂટ જાળવતા અથવા નવા એન્ડપોઇન્ટ ડિઝાઇન કરતા ઇજનેરો માટેનું મોડેલ સમજાવે છે.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> સ્ત્રોત: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## બે પ્રમાણીકરણ મોડ્સ

### 1. API કી (Bearer)

OpenAI/Anthropic/Gemini-સુસંગત ક્લાયન્ટ API અને કેટલીક મેનેજમેન્ટ રૂટ્સ માટે વપરાય છે, જ્યારે કી પાસે `manage` સ્કોપ હોય.

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts` માં `isValidApiKey()` / `extractApiKey()` દ્વારા માન્ય કરવામાં આવે છે અને `src/shared/utils/apiAuth.ts` દ્વારા ફરીથી નિકાસ કરવામાં આવે છે. વેલિડેટર `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ને પર્સિસ્ટન્ટ પાસથ્રૂ કી તરીકે પણ સ્વીકારે છે (issue #1350).

### 2. Dashboard સત્ર (auth_token cookie)

ડેશબોર્ડ પેજ અને એડમિન ઑપરેશન્સ માટે.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

JWT વેરિફાય થાય **અને** તેમાં `authenticated: true` હોય ત્યારે જ cookie સત્ર ગણાય છે
(`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). cookie ના દરેક ઉપભોક્તા (ડેશબોર્ડ રૂટ ગાર્ડ (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) તે helper મારફતે જ જાય છે.
`JWT_SECRET` સાથે સાઇન થયેલા અન્ય JWTs પણ અસ્તિત્વમાં છે — Cursor CLI passthrough કી ધારકો માટે
`iss "omniroute" / aud "cursor-cli"` ટોકન્સ બનાવે છે — અને તે ક્યારેય સત્રો નથી
(#13298).

`src/shared/utils/apiAuth.ts` માં `isDashboardSessionAuthenticated()` દ્વારા વેરિફાય કરવામાં આવે છે. 30-દિવસના lifetime માં 7 દિવસથી ઓછો સમય બાકી હોય ત્યારે pipeline JWT ને આપમેળે રિફ્રેશ કરે છે.

સત્ર તેના 30 દિવસ પૂરા થાય તે પહેલાં પણ સમાપ્ત થઈ શકે છે, કારણ કે દરેક minter `mintDashboardSessionToken` મારફતે જાય છે (issue time `iat` અને id `jti` સાથે) અને verifier બે સેટિંગ્સ તપાસે છે: `sessionsValidAfter`, જે પાસવર્ડ બદલવાથી સેટ થાય છે જેથી તે પહેલાં જારી કરાયેલા દરેક સત્રનું વેરિફિકેશન બંધ થઈ જાય (પાસવર્ડ બદલનાર બ્રાઉઝરને નવી cookie મળે છે), અને `revokedDashboardSessions`, જેમાં `POST /api/auth/logout` સાઇન-આઉટ કરાયેલા સત્રનું `jti` ઉમેરે છે. જૂની release દ્વારા mint કરાયેલા સત્રોમાં બંનેમાંથી કોઈ claim હોતો નથી અને પ્રથમ પાસવર્ડ બદલાય ત્યાં સુધી માન્ય રહે છે. સેટિંગ્સ વાંચી ન શકાય તો સત્ર પર વિશ્વાસ કરવામાં આવતો નથી.

કેટલીક મેનેજમેન્ટ રૂટ્સ **બંનેમાંથી કોઈપણ** મોડ સ્વીકારે છે: cookie અથવા `manage` (અથવા `admin`) સ્કોપ ધરાવતી API કી સાથેનું `Bearer <key>`. v3.8 માં ઉમેરાયેલા "configurable via API calls" વર્કફ્લોને આ સક્ષમ બનાવે છે.

#### વૈકલ્પિક OIDC લૉગિન ગેટ (#6973)

ડેશબોર્ડ એડમિન લૉગિન ડિફૉલ્ટ પાસવર્ડ લૉગિનની સાથે **opt-in** OIDC (OpenID Connect) ફ્લો પણ સપોર્ટ કરે છે
— પાસવર્ડ લૉગિન ક્યારેય દૂર કરવામાં આવતું નથી, માત્ર
તેમાં ઉમેરવામાં આવે છે:

- `settings.oidcEnabled === true` **અને** `oidcIssuer` /
  `oidcClientId` / `oidcClientSecret` બધાં ગોઠવેલા હોય ત્યારે જ સક્રિય (Settings → Auth).
  અન્યથા `GET /api/auth/oidc/login` `400` પરત કરે છે.
- `GET /api/auth/oidc/login` ઇશ્યુઅરની `/.well-known/openid-configuration` પરથી
  `authorization_endpoint` શોધે છે (`<issuer>/authorize` પર fallback કરે છે), આવતી
  વિનંતી પરથી redirect URI બનાવે છે (`x-forwarded-proto` ને ધ્યાનમાં રાખીને), અને
  `httpOnly` `oidc_state` cookie માં સંગ્રહિત રૅન્ડમ `state` સાથે IdP પર redirect કરે છે.
- `GET /api/auth/oidc/callback` `state` ને માન્ય કરે છે, authorization
  code exchange કરે છે અને ઇશ્યુઅરના JWKS દ્વારા ID token ની signature ચકાસે છે
  (`jose` નું `createRemoteJWKSet`, JWKS URI દીઠ cached), સાથે `issuer`/`audience`
  ચકાસણીઓ કરે છે. Dashboard પ્રવેશ માટે ખાલી ન હોય એવી `oidcAllowedSubjects` યાદી,
  `oidcAdmissionClaim` નીતિ અથવા બંને જરૂરી છે. Subject list `sub` અથવા
  `email` સાથે ત્યારે જ મેળ ખાય છે જ્યારે `email_verified === true` હોય. વૈકલ્પિક
  claim નીતિ dot-separated ID-token claim path (ઉદાહરણ તરીકે,
  `realm_access.roles`) અને સ્વીકાર્ય મૂલ્યોની array લે છે; ઉકેલાયેલ claim એ
  strings ની array હોવી જોઈએ જેમાં ઓછામાં ઓછું એક સ્વીકાર્ય મૂલ્ય હોય. બંને નીતિઓ
  ગોઠવેલી હોય તો બંને સફળ થવી આવશ્યક છે. ગેરહાજર/ખોટી રીતે બનેલા claims ને
  સુરક્ષિત રીતે નિષ્ફળ ગણવામાં આવે છે અને બંને નીતિઓ વિના callback login
  (`not_configured`) નકારી દે છે. હાલની subject-only ગોઠવણીઓમાં કોઈ ફેરફાર થતો નથી.
- Keycloak સામાન્ય રીતે realm roles ને access tokens માં map કરે છે, ID tokens માં
  જરૂરી નથી. `admin` realm role જરૂરી બનાવવા માટે, આ client માટે એવો protocol
  mapper ગોઠવો જે `realm_access.roles` ને તેના **ID token** માં સામેલ કરે, પછી
  `oidcAdmissionClaim` ને `{ "path": "realm_access.roles", "values": ["admin"] }`
  પર સેટ કરો. Role-only admission સક્રિય કરતાં પહેલાં આ client માટેનું વાસ્તવિક
  ID-token claim તપાસો; application access-token roles વાંચતી નથી. IdP-તરફનું
  token refusal પૂરક બની શકે છે, પરંતુ તે application-તરફની આ ચકાસણીનું સ્થાન
  લઈ શકતું નથી.
- સફળતા પર તે password login દ્વારા આપવામાં આવતા **બરાબર એ જ** 30-દિવસના
  `auth_token` JWT ને mint કરે છે (`src/app/api/auth/login/route.ts`), તેથી
  dashboard session pipeline નો બાકીનો ભાગ (auto-refresh, cookie flags) બદલાતો નથી —
  OIDC માત્ર cookie કેવી રીતે mint થાય છે તે બદલે છે, તેને શું મંજૂરી મળે છે તે નહીં.
  IdP roles/groups માં થયેલા ફેરફારો હાલના OmniRoute sessions ને અમાન્ય કરતા નથી;
  logout, password rotation અથવા session expiry હજુ પણ તેમનું આયુષ્ય નક્કી કરે છે.
- દરેક `oidc*` setting (`oidcEnabled`, `oidcDisablePasswordLogin`,
  `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`,
  `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`)
  `SECURITY_IMPACTING_SETTINGS_KEYS` માં છે
  (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings`
  `400 PASSWORD_REQUIRED` પરત કરે છે, સિવાય કે body માં management password ને
  `currentPassword` તરીકે મોકલવામાં આવ્યો હોય (`401 PASSWORD_MISMATCH` જ્યારે તે
  ખોટો હોય). `oidcDisablePasswordLogin` password _login_
  (`POST /api/auth/login`) નકારે છે, પરંતુ સંગ્રહિત password hash જાળવી રાખે છે,
  અને re-auth હજુ પણ તેની સામે `currentPassword` ચકાસે છે.
- `corsOrigins` અને `bruteForceProtection` પણ
  `SECURITY_IMPACTING_SETTINGS_KEYS` માં છે: બંનેમાંથી કોઈને ઢીલું કરવાથી login
  defenses નબળાં પડે છે, તેથી તેમને પણ એ જ `currentPassword` re-auth જરૂરી છે
  (Security tab તે માંગે છે) અને JSON import તેમને દૂર કરે છે.
- દરેક security-policy key — `SECURITY_IMPACTING_SETTINGS_KEYS` ની entries,
  દરેક `oidc*` key અને dashboard session state — `PATCH /api/settings` પર
  **માત્ર operator માટે** છે: manage-scoped API key અથવા `oma_` access token ને,
  યોગ્ય `currentPassword` મોકલ્યું હોય તોય, `403` સાથે નકારી દેવામાં આવે છે અને
  આ નકારને `settings.update_failed` તરીકે `reason: OPERATOR_REQUIRED` સાથે audit
  કરવામાં આવે છે (`requireOperatorCredential()` in
  `src/lib/api/operatorCredential.ts`). સામાન્ય settings (theme, display
  preferences) `manage` key અથવા `admin` access token માટે લખી શકાય તેવી રહે છે.
  `/api/settings` પોતે (અને `/api/settings/require-login`) માં થતી દરેક mutation
  માટે `admin` access-token scope પણ જરૂરી છે
  (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`,
  exact-path match); `GET` માટે `read` જળવાય છે, અને અન્ય
  `/api/settings/*` sub-routes (proxies, combo defaults, model aliases,
  compression, purges…) method-inferred `write` scope જાળવે છે.
- `POST /api/settings/import-json` તે re-auth છોડે છે, તેથી લખતા પહેલાં
  `IMPORT_STRIPPED_SETTINGS_KEYS` (એ જ file) માંની દરેક key દૂર કરે છે:
  password અને `currentPassword`, દરેક `SECURITY_IMPACTING_SETTINGS_KEYS` entry
  અને dashboard session state (`sessionsValidAfter`, `revokedDashboardSessions`).
  તેથી જૂના backup ને import કરવાથી password change અથવા sign-out દ્વારા પહેલેથી
  સમાપ્ત થયેલું session ફરી સક્રિય થઈ શકતું નથી.

#### વૈકલ્પિક TOTP બે-પરિબળ login (#16619)

Settings → Security માં નોંધણી કરવામાં આવે છે; operator તેને સક્રિય કરે ત્યાં સુધી
બંધ રહે છે (`src/server/auth/dashboardMfa.ts`).

- **તેમાં શું આવરી લેવામાં આવે છે:** પાસવર્ડ લૉગિન (`POST /api/auth/login`, જેના પછી
  `POST /api/auth/mfa/verify` જરૂરી બને છે) અને `omniroute connect` (`POST /api/cli/connect`,
  જે માત્ર પાસવર્ડવાળા વિનિમયને નકારે છે અને કોડને `totp` તરીકે લે છે).
- **તેમાં શું આવરી લેવામાં આવતું નથી:** OIDC / SSO સાઇન-ઇન (`/api/auth/oidc/callback`) માટે
  OmniRoute TOTP પૂછવામાં આવતું નથી. તે ઓળખ પ્રદાતાના પોતાના બીજા પરિબળ પર આધાર રાખે છે,
  તેથી OIDC સક્ષમ હોય ત્યારે IdP માં MFA લાગુ કરો.
- **પુનઃપ્રાપ્તિ** (ઉપકરણ ખોવાઈ ગયું હોય, કોઈ પુનઃપ્રાપ્તિ કોડ બાકી ન હોય, અથવા કોઈ પરિબળ
  ચકાસી શકાતું ન હોય, ઉદાહરણ તરીકે `STORAGE_ENCRYPTION_KEY` બદલાયા પછી):
  1. `OMNIROUTE_DISABLE_MFA=true` સાથે સર્વર પુનઃશરૂ કરો.
  2. હોસ્ટ પર જ (લૂપબેક પીઅર અને લૂપબેક `Host`, જેમ કે
     `http://localhost:20128`) પાસવર્ડ વડે સાઇન ઇન કરો. બીજા પરિબળને માત્ર તે origin માટે
     અવગણવામાં આવે છે; અન્ય દરેક origin માટે હજી પણ કોડ જરૂરી રહેશે.
  3. Settings → Security → Disable માં પાસવર્ડ દાખલ કરો અને કોડ ખાલી રાખો.
     `POST /api/auth/mfa/disable` માત્ર ત્યારે `code` વિના body સ્વીકારે છે જ્યારે
     variable સેટ હોય અને વિનંતી હોસ્ટ પરથી આવી હોય; તેના માટે હજી પણ dashboard session
     અને વર્તમાન પાસવર્ડ જરૂરી છે, અને તેનું ઑડિટ `auth.mfa.disabled` તરીકે
     `secondFactor: "recovery_switch"` સાથે થાય છે.
  4. `OMNIROUTE_DISABLE_MFA` અનસેટ કરો, સર્વર પુનઃશરૂ કરો અને જરૂર હોય તો ફરીથી નોંધણી કરો.

## રૂટ વર્ગો

`src/server/authz/types.ts` ત્રણ વર્ગો વ્યાખ્યાયિત કરે છે; કોઈપણ માર્ગ કે જેનું વર્ગીકરણ નિશ્ચિત રીતે કરી શકાતું નથી તે `MANAGEMENT` પર પાછા આવે છે.

| વર્ગ         | વર્ણન                                                                                                                                                  | પ્રમાણીકરણ જરૂરી છે                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `PUBLIC`     | સ્પષ્ટ રીતે સુરક્ષિત રૂટ્સ — લોગિન, લોગઆઉટ, સ્ટેટસ, હેલ્થ, ઓનબોર્ડિંગ બુટસ્ટ્રેપ.                                                                      | કોઈ નહિ                                                               |
| `CLIENT_API` | મોડલ-સર્વિંગ એન્ડપોઇન્ટ્સ — `/api/v1/*`, `/api/v1beta/*`, વત્તા ઉપનામો `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | જ્યારે અસરકારક `REQUIRE_API_KEY` લક્ષણ ફ્લેગ સક્ષમ હોય ત્યારે બેરર કી |
| `MANAGEMENT` | ડેશબોર્ડ પૃષ્ઠો, સેટિંગ્સ, પ્રદાતાઓ, કી, એડમિન અને ડાયગ્નોસ્ટિક્સ એન્ડપોઇન્ટ્સ.                                                                        | `manage` સ્કોપ સાથે ડેશબોર્ડ સત્ર OR બેરર                             |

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

દ્વારા યાદી વિભાજિત કરવામાં આવી છે** આકાર** , અને વિભાજન લોડ-બેરિંગ છે (GHSA-74g9-q8f6-793h): ઉપસર્ગ `startsWith()` સાથે મેળ ખાય છે, તેથી તે તેના અગ્રણી અક્ષરોને શેર કરતા દરેક અડીને આવેલા પાથ સાથે પણ મેળ ખાય છે. `/api/usage/om-usage` ઉપસર્ગ તરીકે `/api/usage/om-usage<anything>` PUBLIC ચિહ્નિત કરે છે, અને આગળ તેની પોતાની કોઈ અધિકૃતતા વિના હેન્ડલરને `/api/usage/[connectionId]` — કરવાનું નક્કી કરે છે.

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
