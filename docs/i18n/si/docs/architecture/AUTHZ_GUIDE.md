# Authorization Guide (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **සත්‍ය මූලාශ්‍රය:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute සතුව සෑම API ඉල්ලීමක් සඳහාම පිවිසෙන මාර්ග-දැනුවත් අවසර නල මාර්ගයක් ඇත. වර්ගීකරණය වේ** නියතිවාදී** සහ** අසාර්ථක-වසා ඇත** — වර්ගීකරණය කළ නොහැකි ඕනෑම දෙයක් `MANAGEMENT` ලෙස අවසන් වන අතර සැසියක් හෝ කළමනාකරණ ශ්‍රේණියේ ටෝකනයක් ඉල්ලා සිටී. මාර්ග නඩත්තු කරන හෝ නව අන්ත ලක්ෂ්‍ය සැලසුම් කරන ඉංජිනේරුවන්ගේ ආකෘතිය මෙම පිටුව පැහැදිලි කරයි.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> මූලාශ්රය: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Aut Modes දෙකක්

### 1. API යතුර (දරන්නා)

යතුරට `manage` විෂය පථය ඇති විට OpenAI/Anthropic/Gemini-compatible සේවාලාභියා APIs සහ කළමනාකරණ මාර්ග කිහිපයක් සඳහා භාවිතා වේ.

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts` හි `isValidApiKey()` / `extractApiKey()` මගින් වලංගු කර `src/shared/utils/apiAuth.ts` හරහා ප්‍රති අපනයනය කෙරේ. වලංගුකාරකය `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ස්ථීර පාස්ත්‍රෝ යතුරු ලෙස ද පිළිගනී (නිකුතුව #1350).

### 2. උපකරණ පුවරු සැසිය (auth_token කුකිය)

උපකරණ පුවරු පිටු සහ පරිපාලක මෙහෙයුම් සඳහා.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

කුකියක් සැසියක් වන්නේ JWT සත්‍යාපනය කරන විට පමණි** සහ** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) දරයි. කුකියේ සෑම පාරිභෝගිකයෙක්ම (උපකරණ පුවරුවේ මාර්ග ආරක්ෂකයා (`isDashboardSessionAuthenticated()`), authz නල මාර්ග නැවුම් කිරීම, WebSocket අතට අත දීම, සජීවී සේවාදායකය, `/api/settings/require-login`, `/api/auth/status`) එම සහායකයා හරහා ගමන් කරයි. `JWT_SECRET` සමඟ අත්සන් කර ඇති අනෙකුත් JWTs පවතිනුයේ — Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` යතුරු දරන්නන් සඳහා — ටෝකන වන අතර ඒවා කිසිදා සැසි නොවේ (#13298).

`src/shared/utils/apiAuth.ts` හි `isDashboardSessionAuthenticated()` මගින් සත්‍යාපනය කර ඇත. එහි දින 30ක ජීවිත කාලය තුළ දින 7කට වඩා අඩු කාලයක් ඉතිරිව ඇති විට නල මාර්ගය JWT ස්වයංක්‍රීයව නැවුම් කරයි.

සැසියක් එහි දින 30 අවසන් වීමට පෙර අවසන් විය හැක, මන්ද සෑම minter එකක්ම `mintDashboardSessionToken` (නිකුත් කිරීමේ වේලාවක් `iat` සහ id `jti`) හරහා යන නිසා සහ සත්‍යාපකය විසින් සිටුවම් දෙකක් පරීක්ෂා කරයි: `sessionsValidAfter`, මුරපද වෙනස් කිරීමකින් සකසා ඇති නිසා එය සත්‍යාපනය කිරීම නැවැත්වීමට පෙර නිකුත් කරන ලද සෑම සැසියකටම (මුරපදය වෙනස් කළ බ්‍රවුසරයට නැවුම් කුකියක් ලැබේ), සහ `revokedDashboardSessions` අත්සන් කළ සැසිය `jti` කිරීමට `POST /api/auth/logout` පැරණි නිකුතුවක් මඟින් සකස් කරන ලද සැසිවලට හිමිකම් පෑමක් සිදු නොවන අතර පළමු මුරපදය වෙනස් වන තෙක් වලංගු වේ. සැකසුම් කියවිය නොහැකි නම්, සැසිය විශ්වාස නොවේ.

සමහර කළමනාකරණ මාර්ග පිළිගනී** එක්කෝ** මාදිලිය: API යතුරෙහි `manage` (හෝ `admin`) විෂය පථය ඇති විට කුකී OR `Bearer <key>`. v3.8 හි එකතු කරන ලද " API ඇමතුම් හරහා වින්‍යාසගත කළ හැකි" කාර්ය ප්‍රවාහය සක්‍රීය කරන්නේ මෙයයි.

#### විකල්ප OIDC පිවිසුම් දොරටුව (#6973)

උපකරණ පුවරු පරිපාලක පිවිසුම ද සහාය දක්වයි** තේරීම** OIDC (OpenID Connect) ප්‍රවාහය පෙරනිමි මුරපද ලොගින් — මුරපද පිවිසුම කිසිවිටක ඉවත් නොකෙරේ, අතිරේකව පමණක්:

- `settings.oidcEnabled === true` නම් හැර ආබාධිතයි** සහ** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` සියල්ල වින්‍යාස කර ඇත (සැකසීම් → Auth). `GET /api/auth/oidc/login` වෙනත් ආකාරයකින් `400` ලබා දෙයි.
- `GET /api/auth/oidc/login` නිකුත් කරන්නාගේ `/.well-known/openid-configuration` වෙතින් `authorization_endpoint` සොයා ගනී (ආපසු `<issuer>/authorize` වෙත වැටේ), ලැබෙන ඉල්ලීමෙන් (`x-forwarded-proto` -aware) යළි-යොමුවීම් URI ගොඩනඟයි, සහ `httpOnly` `oidc_state` කුකියක ගබඩා කර ඇති අහඹු `state` සමඟ IdP වෙත යළි-යොමු කරයි.
- `GET /api/auth/oidc/callback` `state` වලංගු කරයි, අවසර කේතය හුවමාරු කරයි, සහ `issuer`/`audience` චෙක්පත් සමඟ නිකුත් කරන්නාගේ JWKS (`jose`'s `createRemoteJWKSet`, JWKS URI සඳහා හැඹිලිගත කර ඇත) හරහා ID ටෝකනයේ අත්සන සත්‍යාපනය කරයි. උපකරණ පුවරු ඇතුළත් කිරීම සඳහා හිස් නොවන `oidcAllowedSubjects` ලැයිස්තුවක්, `oidcAdmissionClaim` ප්‍රතිපත්තියක් හෝ දෙකම අවශ්‍ය වේ. විෂය ලැයිස්තුව `sub` හෝ `email` සමඟ ගැළපෙන්නේ `email_verified === true` විට පමණි. විකල්ප හිමිකම් ප්‍රතිපත්තිය තිත්-වෙන් වූ ID-ටෝකන හිමිකම් මාර්ගයක් (උදාහරණයක් ලෙස, `realm_access.roles`) සහ පිළිගත් අගයන් අරාවක් ගනී; විසඳන ලද හිමිකම් පෑම අවම වශයෙන් එක් පිළිගත් අගයක් අඩංගු තන්තු මාලාවක් විය යුතුය. ප්‍රතිපත්ති දෙකම වින්‍යාස කර ඇත්නම්, දෙකම සමත් විය යුතුය. Missing/malformed හිමිකම් අසාර්ථක වන අතර, ප්‍රතිපත්ති දෙකකින් තොරව ආපසු ඇමතුම ප්‍රතික්ෂේප කරයි (`not_configured`). පවතින විෂය-පමණි වින්‍යාසයන් නොවෙනස්ව පවතී.
- Keycloak සාමාන්‍යයෙන් ක්ෂේත්‍ර භූමිකාවන් ප්‍රවේශ ටෝකන බවට සිතියම්ගත කරයි, අවශ්‍යයෙන්ම ID ටෝකන නොවේ. ප්‍රදේශයේ භූමිකාව `admin` අවශ්‍ය කිරීමට, මෙම සේවාදායකයා සඳහා එහි `realm_access.roles` ඇතුළත් ප්‍රොටෝකෝල සිතියම්කරුවෙකු වින්‍යාස කරන්න**ID ටෝකනය** , ඉන්පසු `oidcAdmissionClaim` `{ "path": "realm_access.roles", "values": ["admin"] }` ලෙස සකසන්න. භූමිකාව-පමණක් ඇතුළත් කිරීම සබල කිරීමට පෙර මෙම සේවාදායකයා සඳහා සැබෑ ID-ටෝකන හිමිකම් පෑම පරීක්ෂා කරන්න; යෙදුම ප්‍රවේශ-ටෝකන් භූමිකාවන් කියවන්නේ නැත. IdP-පාර්ශවීය ටෝකන් ප්‍රතික්ෂේප කිරීම අතිරේක කළ හැකි නමුත් මෙම යෙදුම-පැති පරීක්ෂාව ප්‍රතිස්ථාපනය නොකරයි.
- සාර්ථකත්වය මත එය දින 30 `auth_token` JWT මුරපද පිවිසුම් ගැටළු (`src/app/api/auth/login/route.ts`), සහ සැසිය විවෘත කළ ආකාරය සලකුණු කරන `oidc: true` හිමිකම් පෑමක් කරයි. උපකරණ පුවරු සැසි නල මාර්ගයේ ඉතිරි කොටස (ස්වයං-නැවුම්, කුකී කොඩි) නොවෙනස්ව පවතී — OIDC ප්‍රතිස්ථාපනය කරන්නේ කුකිය මින්ට් කරන ආකාරය මිස එය ලබා දෙන දේ නොවේ. පෙරනිමියෙන්, IdP roles/groups හි වෙනස්කම් පවතින OmniRoute සැසි අවලංගු නොකරයි; පිටවීම, මුරපද භ්‍රමණය හෝ සැසිය කල් ඉකුත්වීම තවමත් ඔවුන්ගේ ජීවිත කාලය පාලනය කරයි. එය වෙනස් කිරීමට [OIDC සැසිය නැවත වලංගු කිරීම](#oidc-session-revalidation) බලන්න.
- සෑම `oidc*` සැකසුමක්ම (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) හි ඇත ): `PATCH /api/settings` `400 PASSWORD_REQUIRED` පිළිතුරු දෙන්නේ නම් එය කළමනාකරණය වැරදි ලෙස භාවිත කළහොත්`401 PASSWORD_MISMATCH` `currentPassword`. `oidcDisablePasswordLogin` මුරපදය _login_ ප්‍රතික්ෂේප කරයි (`POST /api/auth/login`) නමුත් ගබඩා කර ඇති මුරපද හැෂ් තබා ගන්නා අතර නැවත සත්‍යාපනය තවමත් `currentPassword` පරීක්ෂා කරයි.
- `corsOrigins` සහ `bruteForceProtection` `SECURITY_IMPACTING_SETTINGS_KEYS` හි ද ඇත: ලිහිල් කිරීම එක්කෝ පිවිසුම් ආරක්‍ෂාව දුර්වල කරයි, එබැවින් ඔවුන් එකම `currentPassword` නැවත සත්‍යාපනය ලබා ගනී (ආරක්ෂක පටිත්ත එය ඉල්ලයි) සහ JSON ආයාත කිරීම ඒවා පහත හෙළයි.
- සෑම ආරක්ෂක-ප්‍රතිපත්ති යතුරක්ම — `SECURITY_IMPACTING_SETTINGS_KEYS` ඇතුළත් කිරීම්, සෑම `oidc*` යතුරක්ම සහ උපකරණ පුවරු සැසි රාජ්‍ය — වේ** ක්රියාකරු-පමණි** `PATCH /api/settings` මත : කළමනාකරණය-පථය සහිත API යතුරක් හෝ `oma_` ප්‍රවේශ ටෝකනයක් එය නිවැරදි `currentPassword` යවන විට පවා `403` සමඟ ප්‍රතික්ෂේප කරනු ලබන අතර, ප්‍රතික්ෂේප කිරීම `reason: OPERATOR_REQUIRED` සමඟ `settings.update_failed` ලෙස විගණනය කරනු ලැබේ ( `src/lib/api/operatorCredential.ts` හි`requireOperatorCredential()` ). සාමාන්‍ය සැකසුම් (තේමාව, සංදර්ශක මනාප) `manage` යතුරක් හෝ `admin` ප්‍රවේශ ටෝකනයක් සඳහා ලිවිය හැකිව පවතී. `/api/settings` හි සෑම විකෘතියකටම (සහ `/api/settings/require-login` හි) `admin` ප්‍රවේශ-ටෝකන විෂය පථය ද අවශ්‍ය වේ ( `src/server/authz/accessScopes.ts` හි`ADMIN_MUTATION_EXACT_PATHS`, නියම-මාර්ග ගැලපීම); `GET` රැඳී සිටින්නේ `read`, සහ අනෙකුත් `/api/settings/*` උප මාර්ග (ප්‍රොක්සි, කොම්බෝ පෙරනිමි, ආකෘති අන්වර්ථ, සම්පීඩනය, පවිත්‍ර කිරීම්...) ක්‍රම-අනුමාන කළ `write` විෂය පථය තබා ගන්න.
- `POST /api/settings/import-json` එම නැවත සත්‍යාපනය මඟ හරියි, එබැවින් එය ලිවීමට පෙර `IMPORT_STRIPPED_SETTINGS_KEYS` (එකම ගොනුව) හි ඇති සෑම යතුරක්ම පහත දමයි: මුරපදය සහ `currentPassword`, සෑම `SECURITY_IMPACTING_SETTINGS_KEYS` ප්‍රවේශයක්ම සහ උපකරණ පුවරු සැසි තත්ත්වය (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). පැරණි උපස්ථයක් ආයාත කිරීමෙන් මුරපදය වෙනස් කිරීමක් හෝ වරනයක් දැනටමත් අවසන් වූ සැසියක් නැවත පණ ගැන්වීමට නොහැක.

#### OIDC සැසිය නැවත වලංගු කිරීම

`oidcSessionRevalidationMinutes` (පෙරනිමි `0` = අක්‍රිය, බොහෝ විට `1440`) OmniRoute විසින් OIDC උපකරණ පුවරු සැසියක් දිගටම කරගෙන යා හැකිද යන්න නැවත අනන්‍යතා සපයන්නාගෙන් විමසයි. `15` යනු සාධාරණ ආරම්භයකි. එය `PATCH /api/settings` සමඟ සකසන්න. එය අවශ්ය වේ `STORAGE_ENCRYPTION_KEY`; එකක් නොමැතිව `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` සමඟ ඉල්ලීම අසාර්ථක වේ. `/v1/*` මත මුරපද සහ මුරපද සැසි සහ OIDC ටෝකන බලපාන්නේ නැත.

**එය ක්රියා කරන ආකාරය.** පුරනය වීමේදී, නැවුම් ටෝකනය සේවාදායකයේ, සංකේතනය කර, එම සැසියේ වාර්තාවේ ගබඩා වේ. එය කිසි විටෙක කුකියක, ලොගයක හෝ API ප්‍රතිචාරයක දමා නැත. විරාමය පසු වූ පසු, උපකරණ පුවරුව භාවිතා කරන පුද්ගලයෙකුගේ ඊළඟ ඉල්ලීම සම්මත `grant_type=refresh_token` ඇමතුමක් (`src/lib/auth/oidcSessionRevalidation.ts`) ක්‍රියාරම්භ කරයි. සමාන්තර ඉල්ලීම් එක් ඇමතුමක් බෙදා ගන්නා අතර, සැසිය දිගටම කරගෙන යාමට පෙර කරකවන ලද නැවුම් ටෝකනයක් සුරැකේ.

| සපයන්නාගේ පිළිතුර                                                                    | ප්රතිඵලය                                                                                                                         |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| ඇතුළත් වීමේ නීති සම්මත කරන එකම `iss` සහ `sub` සඳහා ID ටෝකනයක් සමඟ සාර්ථකත්වය              | සැසිය දිගටම පවතී                                                                                                                  |
| ID ටෝකනයක් නොමැතිව සාර්ථකත්වය                                                        | වත්මන් අවසර ලැයිස්තුව තවමත් විෂයයට ගැළපේ නම් හෝ පුරනය වීමේ දී සුරකින ලද සත්‍යාපිත විද්‍යුත් තැපෑල සමඟ සැසිය දිගටම පවතී;** භූමිකාවන් නැවත පරීක්ෂා නොකෙරේ** |
| වලංගු නොවන ID ටෝකනයක්, වෙනත් පරිශීලකයෙක්, හෝ තවදුරටත් ප්‍රවේශය සමත් නොවන පරිශීලකයෙක්          | සැසිය අවසන් වේ                                                                                                                   |
| `invalid_grant`                                                                  | සැසිය අවසන් වේ                                                                                                                   |
| කල් ඉකුත්වීම, ජාල දෝෂය, 5xx, හෝ `invalid_client` වැනි වෙනත් දෝෂයක් (වැරදි සේවාදායක රහසක්) | සෑම මිනිත්තුවකම නැවත උත්සාහ කළා; සැසිය තවත් විනාඩි 10 කට පසුව අවසන් වේ                                                                    |

කුකිය පිළිගන්නා සෑම තැනකම අවසන් වූ සැසියක් ප්‍රතික්ෂේප කරනු ලබන අතර, `reason` සහ `sessionFingerprint` සමඟ `auth.oidc.session_ended` ලෙස විගණනය කෙරේ.

**අවලංගු කිරීමේ ප්‍රමාදය.** සපයන්නා වෙතින් ඉවත් කරන ලද පරිශීලකයෙකුට ඊළඟ පරීක්ෂාව තෙක් උපකරණ පුවරුව භාවිතා කළ හැක, එම නිසා පරතරය දක්වා. සපයන්නා වෙත ළඟා විය නොහැකි නම්, හෝ ටැබය ඡන්ද විමසීමක් පමණක් නම්, සීමාව වන්නේ පරතරය සහ විනාඩි 10යි. සාමාන්‍ය සැසි ආයු කාලය තවමත් අදාළ වේ: මෙම ප්‍රකාරයට සැසියක් අවසන් කළ හැක්කේ කලින් පමණි.

**සීමාවන් සහ අතුරු ආබාධ:**

- **ටෝකනය නැවුම් කිරීමට අවශ්‍යයි.** සපයන්නා කිසිවක් ආපසු නොදුන්නේ නම්, පරීක්ෂා කළ නොහැකි සැසියක් විවෘත කිරීම වෙනුවට `oidc_error=no_refresh_token` සමඟින් පුරනය වීම අසාර්ථක වේ. සමහර සැපයුම්කරුවන්ට `oidcScopes` හි `offline_access` අවශ්‍ය වේ. එවැනි ටෝකනයක් සපයන්නාගේම SSO සැසියට වඩා වැඩි කාලයක් පවතිනු ඇත, එබැවින් එතැනින් ඉවත් වීම OmniRoute සැසිය අවසන් නොවිය හැක. සපයන්නාගේ නැවුම් ටෝකනයේ ආයු කාලයට වඩා `oidcSessionRevalidationMinutes` කෙටි කරන්න; එසේ නොමැතිනම් සෑම චෙක්පතක්ම කල් ඉකුත් වූ ටෝකනයක් සපුරාලන අතර සැසිය අවසන් කරයි.
- **භූමිකාවන්ට නැවුම් කළ ID ටෝකනයක් අවශ්‍ය වේ.** OpenID Connect සපයන්නෙකුට එය මග හැරීමට ඉඩ දෙයි. එවිට ප්‍රදානයේ අවසානය තවමත් පරීක්ෂා කර ඇති අතර වත්මන් subject/verified-email අවසර ලැයිස්තුව විෂයට යොදනු ලබන අතර පුරනය වීමේදී සත්‍යාපිත විද්‍යුත් තැපෑල සුරකින නමුත් ඉවත් කළ භූමිකාවක් දක්නට නොලැබේ. ඔබේ ඇතුළත් වීමේ රීතිය කියවන හිමිකම් පෑම හෝ සත්‍යාපිත විද්‍යුත් තැපෑල නොමැති නැවුම් කළ ID ටෝකනයක් එය සම්මත නොවන අතර සැසිය අවසන් වේ.
- **නිෂ්ක්‍රීය ටැබ්.** නැවුම් කිරීමක් සපයන්නාගේ ක්‍රියාකාරකම් ලෙස ගණන් ගත හැක. පිටුවක් විවෘත කිරීම හෝ පොයින්ටරය හෝ යතුරුපුවරු ආදානයෙන් විනාඩියක් ඇතුළත ඉල්ලීමක් පමණක් ප්‍රේරණය කරයි. උපකරණ පුවරුව කිසිවක් ලබා නොදෙන කෙටි කාලීන `omniroute_active` කුකිය සමඟ ආදානය සංඥා කරයි. විවෘතව තබා ඇති ටැබයක් ඡන්ද විමසීම පවත්වා ගෙන යන නමුත්, පරතරය සහ මිනිත්තු 10 ට පසුව ප්‍රතික්ෂේප කරනු ලැබේ. පුද්ගලයා ආපසු පැමිණි විට, චෙක්පත සිදු කරනු ලබන අතර එය සමත් වුවහොත් සැසිය දිගටම පවතී. අසාර්ථක පරීක්ෂාවකින් පසුව අවසාන දිනය අවසන් බව.
- **මාදිලිය මාරු කිරීම** පවතින OIDC සැසි අවසන් කරයි, මන්ද ඒවාට ගබඩා කර ඇති නැවුම් ටෝකනයක් නොමැත. මෙම විශේෂාංගය නොමැතිව නිකුතුවක් මඟින් විවෘත කරන ලද සැසිවලට `oidc` ලකුණක් නොමැති අතර මුරපද සැසි හැර පැවසිය නොහැක: ඒවා වරනය වීම, මුරපදය වෙනස් කිරීම හෝ කල් ඉකුත් වන තෙක් පවතී. එකක් භාවිතයේ තබා ඇති අතර, `DASHBOARD_SESSION_MAX_AGE_HOURS` කෙටි නිරපේක්ෂ සීමාවක් සකසන්නේ නම් මිස, ස්ලයිඩින් සැසි අලුත් කිරීම එහි කල් ඉකුත්වීම ඉදිරියට ගෙන යයි. ඒවා එකවර අවසන් කිරීමට කළමනාකරණ මුරපදය වෙනස් කරන්න. දැනට පවතින OIDC සැසි අවසන් වන අතර මීළඟ පුරනය වීම රඳා පවතින්නේ සැපයුම්කරු නැවුම් ටෝකනයක් ලබා දීම මත බැවින් මුරපද පුරනය අක්‍රිය කර ඇති අතරතුර මාදිලිය ක්‍රියාත්මක කිරීම ප්‍රතික්ෂේප වේ.
- **මාදිලිය අක්රිය කිරීම** ගබඩා කර ඇති සියලුම නැවුම් ටෝකන් මකා දමයි. වරනය, මුරපද වෙනස් කිරීම සහ සැසියක අවසානය ඒවා ද මකා දමන්න. කල් ඉකුත් වූ වාර්තාවක් ඊළඟ සැසියේදී ලිවීමේදී හෝ නියමිත පිරිසිදු කිරීමේදී (සෑම පැය 6කට වරක්) ඉවත් කරනු ලැබේ.
- **`oidcIssuer` හෝ `oidcClientId` වෙනස් කිරීම** බලපෑමට ලක් වූ සැසි ඔවුන්ගේ ඊළඟ චෙක්පතේදී අවසන් කරයි. ටෝකනය කිසි විටෙකත් නව සැපයුම්කරු වෙත යවනු නොලැබේ.
- **කළමනාකරණ මුරපදය වෙනස් කිරීම** OIDC සැසියකින් බ්‍රවුසරය ද ඉවත් වේ. එය නැවත සැපයුම්කරු හරහා පුරනය විය යුතුය.
- **වරනය දේශීය වේ.** එය ගබඩා කර ඇති ටෝකනය මකා දමන නමුත් සැපයුම්කරුගෙන් එය අවලංගු නොකරයි.
- **උපස්ථ.** සම්පූර්ණ දත්ත සමුදා උපස්ථයක අනෙකුත් ගබඩා කර ඇති අක්තපත්‍ර මෙන් සංකේතාත්මක ටෝකන අඩංගු වේ. අපනයනයක JSON කොටස එසේ නොවේ.

#### විකල්ප TOTP ද්වි-සාධක පිවිසුම (#16619)

සැකසීම් → ආරක්‍ෂාවෙන් ලියාපදිංචි විය; ක්‍රියාකරු එය ක්‍රියාත්මක කරන තුරු අක්‍රිය කරන්න (`src/server/auth/dashboardMfa.ts`).

- **එය ආවරණය කරන දේ:** මුරපද පිවිසුම (`POST /api/auth/login`, එවිට `POST /api/auth/mfa/verify` අවශ්‍ය වේ) සහ `omniroute connect` (`POST /api/cli/connect`, මුරපදය පමණක් හුවමාරු කිරීම ප්‍රතික්ෂේප කරන අතර කේතය `totp` ලෙස ගනී).
- **එය ආවරණය නොකරන දේ:** OIDC / SSO පුරනය වීම (`/api/auth/oidc/callback`) OmniRoute TOTP ඉල්ලන්නේ නැත. එය අනන්‍යතා සපයන්නාගේම දෙවන සාධකය මත රඳා පවතී, එබැවින් OIDC සක්‍රීය කර ඇත්නම් IdP තුළ MFA බලාත්මක කරන්න.
- **ප්රකෘතිමත් වීම** (අහිමි වූ උපාංගය, ප්‍රතිසාධන කේත ඉතිරිව නැත, හෝ තවදුරටත් සත්‍යාපනය කළ නොහැකි සාධකයක්, උදාහරණයක් ලෙස `STORAGE_ENCRYPTION_KEY` වෙනස් වූ පසු):
  1. `OMNIROUTE_DISABLE_MFA=true` සමඟ සේවාදායකය නැවත ආරම්භ කරන්න.
  2. ධාරකයේදීම (loopback peer සහ loopback `Host`, `http://localhost:20128` වැනි), මුරපදය සමඟින් පුරනය වන්න. දෙවන සාධකය මඟ හැරෙන්නේ එම සම්භවය සඳහා පමණි; අනෙක් සෑම සම්භවයක්ම තවමත් කේතය අවශ්‍ය වේ.
  3. සැකසීම් තුළ → Security → Disable, මුරපදය ඇතුළත් කර කේතය හිස්ව තබන්න. `POST /api/auth/mfa/disable` `code` නොමැති ශරීරයක් පිළිගනු ලබන්නේ විචල්‍යය සකසා ඇති අතර ඉල්ලීම සත්කාරකයෙන් ලැබෙන විට පමණි; එයට තවමත් උපකරණ පුවරුවේ සැසිය සහ වත්මන් මුරපදය අවශ්‍ය වන අතර `auth.mfa.disabled` ලෙස විගණනය කෙරේ `secondFactor: "recovery_switch"`.
  4. `OMNIROUTE_DISABLE_MFA` සැකසීම ඉවත් කරන්න, නැවත ආරම්භ කරන්න, සහ අවශ්‍ය නම් නැවත ලියාපදිංචි වන්න.

## මාර්ග පන්ති

`src/server/authz/types.ts` පන්ති තුනක් නිර්වචනය කරයි; නිශ්චිතව වර්ගීකරණය කළ නොහැකි ඕනෑම මාර්ගයක් `MANAGEMENT` වෙත ආපසු වැටේ.

| පන්තිය         | විස්තරය                                                                                                                                        | සත්‍යාපනය අවශ්‍යයි                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `PUBLIC`     | පැහැදිලිවම ආරක්ෂිත මාර්ග — පුරනය, පිටවීම, තත්ත්‍වය, සෞඛ්‍යය, ඇතුල්වීමේ බූට්ස්ට්‍රැප්.                                                                           | කිසිවක් නැත                                                   |
| `CLIENT_API` | ආදර්ශ-සේවා අන්ත ලක්ෂ්‍ය — `/api/v1/*`, `/api/v1beta/*`, සහ අන්වර්ථ `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | ඵලදායි `REQUIRE_API_KEY` විශේෂාංග ධජය සබල කර ඇති විට දරන්නා යතුර |
| `MANAGEMENT` | උපකරණ පුවරු පිටු, සැකසීම්, සපයන්නන්, යතුරු, පරිපාලක සහ රෝග විනිශ්චය අන්ත ලක්ෂ්‍ය.                                                                             | `manage` විෂය පථය සහිත උපකරණ පුවරු සැසිය OR දරන්නා               |

`MANAGEMENT` ක්‍රියා කිහිපයක් වේ** ක්රියාකරු-පමණි** : `manage` යතුරක් මදි. ගබඩා කර ඇති අක්තපත්‍ර අපනයනය කිරීම (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), සජීවී දත්ත හරහා උපස්ථයක් ප්‍රතිසාධනය කිරීම (`POST /api/db-backups/import` ඇතුළුව `dryRun=true`, `POST /api/db-backups` id මගින් ප්‍රතිසාධනය කිරීම, `POST /api/settings/import-json`), ප්‍රතිස්ථාපන ලක්ෂ්‍ය විනාශ කිරීම (`DELETE /api/db-backups` පිරිසිදු කිරීම සහ `PATCH /api/db-backups` එය රඳවා තබා ගැනීම සෑම විටම ස්වයංක්‍රීය CLI සැසියකින් පසු එය පවත්වාගෙන යාම, dash පුවරුවක් ධාවනය කිරීම අවශ්‍ය වන බැවින් විෂය, හෝ පුරනය වීම අබල කර ඇත. සමමුහුර්ත ටෝකනයක් (`POST /api/sync/tokens`) නිකුත් කිරීම සහ `admin` CLI ප්‍රවේශ ටෝකනයක් (`POST /api/cli/tokens`) සකස් කිරීම සඳහා උපකරණ පුවරු සැසියක් හෝ සෑම පිවිසුම් මාදිලියකම දේශීය CLI විෂය අවශ්‍ය වේ. ඕනෑම විෂය පථයක API යතුරු සහ `oma_` ප්‍රවේශ ටෝකන ක්‍රියාකරු අක්තපත්‍ර නොවේ: ඒවා අවශ්‍ය විටෙක `403` ලබා ගනී. චෙක්පත `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) හි ජීවත් වේ. පිවිසුම් සැකසීම් වෙනස් කිරීම ක්‍රියාකරුට පමණක් ද වේ: `POST /api/settings/require-login` (කළමනාකරණ මුරපදය සකසන්න / `requireLogin` ටොගල් කරන්න) එම අක්තපත්‍ර පමණක් පිළිගන්නේ මුරපදයක් පවතින විට — පළමු ධාවන බූට්ස්ට්‍රැප් කවුළුව (තවමත් මුරපදයක් නොමැත) — නොවෙනස්ව පවතින අතර ඩෑෂ්බෝඩ් සැසියකින් එය `currentPassword` යැවිය යුතු අතර මුරපදය ප්‍රතිස්ථාපනය කිරීමට හෝ වැරදී ඇති විට `settings.update_failed` `403` දේශීය CLI සහ පුරනය වීම අක්‍රිය කර ඇති අවස්ථාවක් ප්‍රතිසාධන මාර්ගය තබා ගන්නා අතර එය නොමැතිව මුරපදයක් සැකසිය හැක, මන්ද දෙකම දත්ත නාමාවලිය හිමි ධාරකයට බැඳී ඇත.

## නල මාර්ගය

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

විශ්වාසදායක අභ්‍යන්තර ශීර්ෂ ( `src/server/authz/headers.ts` හි අර්ථ දක්වා ඇත) වේ** එන ඉල්ලීම් වලින් ඉවත් කර ඇත** — වර්ගීකරණයට පෙර සේවාලාභීන්ට විෂයයක් ලෙස පෙනී සිටීම සඳහා `x-omniroute-auth-*` පූර්ව-ජනනය කළ නොහැක.

### ප්රතිපත්ති ගිවිසුම්

සෑම මාර්ග පන්තියකටම `src/server/authz/policies/` හි ප්‍රතිපත්තියක් ඇත:

- **`publicPolicy`** (`policies/public.ts`) — සෑම විටම `allow({ kind: "anonymous", id: "anonymous" })` ලබා දෙයි.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — උපුටා ගැනීම් දරන්නා, `validateApiKey()` හරහා වලංගු වේ. ඵලදායි `REQUIRE_API_KEY` විශේෂාංග ධජය අබල කළ විට පමණක් නිර්නාමික වෙත වැටේ. ඵලදායී ධජය `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) හරහා විසඳනු ලැබේ, එබැවින් උපකරණ පුවරුව විශේෂාංග කොඩි සහ පරිසර විචල්යයන් `/api/v1/*`, `/api/v1beta/*`, සහ අන්වර්ථ පාලනය කරයි; විසදුම් අසාර්ථක අසාර්ථක වසා ඇත. සේවාලාභී API මාර්ගවල උපකරණ පුවරු-සැසි ඉල්ලීම්වලට ඉඩ දෙන්න ( `/api/v1/models` ඇතුළුව, උපකරණ පුවරු ආකෘති නාමාවලිය මගින් භාවිතා කරනු ලැබේ). Entra ID SSO සබල කර ඇති විට, ව්‍යුහාත්මකව Entra ටෝකනයක් වන Bearer එකක් (base64url කොටස් තුනක්, `RS*` alg, `kid`) SSO ශාඛාව මගින් හසුරුවනු ලැබේ.** පෙර** `validateApiKey()` සහ එහි තීන්දුව අවසාන — වේ, එය කිසි විටෙක API-key මාර්ගයට හෝ degrade-to-anonymous ශාඛාව වෙතට වැටෙන්නේ නැත, එබැවින් අනන්‍යතා සපයන්නාගේ ඇනහිටීම විවෘත ප්‍රවේශයක් බවට පත්විය නොහැක. ස්ථිතික API යතුරු බලපාන්නේ නැත. [Entra ID SSO](../security/ENTRA_SSO.md) බලන්න.
- **`managementPolicy`** (`policies/management.ts`) — උපකරණ පුවරු සැසිය, අභ්‍යන්තර ආකෘති-සමමුහුර්ත ඉල්ලීම් ( `/api/providers/[name]/(sync-models|models)` ට එරෙහිව ගැලපේ) හෝ `isAuthRequired()` අසත්‍යයක් ලබා දෙන්නේ නම් සම්පූර්ණයෙන්ම මඟ හරියි. Bearer ටෝකනයක් පවතින නමුත් වලංගු නොවන විට 403 (`AUTH_001`) ලබා දෙයි, එසේ නොමැති නම් 401. ඕනෑම auth ශාඛාවකට පෙර මාර්ග ආරක්ෂක ස්ථර (LOCAL_ONLY / ALWAYS_PROTECTED) බලාත්මක කරයි — [මාර්ග ආරක්ෂක ස්ථර](../security/ROUTE_GUARD_TIERS.md) බලන්න. `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` හි LOCAL_ONLY මාර්ග (අද: `/api/mcp/`) Bearer යතුර `manage`/`admin` විෂය පථය හෝ පටු `mcp:connect` විෂය පථය (`hasMcpConnectOrManageScope`) දරන විට හෝ සත්‍යාපනය කළ උපකරණ පුවරු සැසියක් සමඟින් ලූප්බැක් නොවන වෙතින් ප්‍රවේශ විය හැක; අනෙකුත් සියලුම LOCAL_ONLY මාර්ග විෂය පථය නොසලකා දැඩි-ලූප්බැක් ලෙස පවතී.

සාර්ථක ප්‍රතිපත්තියක් `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` සමඟ `AuthSubject` ලබා දෙයි. auth logic නැවත ක්‍රියාත්මක කිරීම වෙනුවට `src/server/authz/assertAuth.ts` හි `assertAuth(request, "CLIENT_API")` හරහා පහළ ප්‍රවාහ හසුරුවන්නන්ට එය කියවිය හැක.

## පොදු මාර්ග ලැයිස්තුව

`src/shared/constants/publicApiRoutes.ts` යනු පැහැදිලි අවසර ලැයිස්තුවයි:

ලැයිස්තුව බෙදී ඇත** හැඩය** , සහ බෙදීම බර දරයි (GHSA-74g9-q8f6-793h): උපසර්ගයක් `startsWith()` සමඟ ගැලපේ, එබැවින් එය එහි ප්‍රමුඛ අක්ෂර බෙදා ගන්නා සෑම යාබද මාර්ගයකටම ගැලපේ. `/api/usage/om-usage` උපසර්ගයක් ලෙස `/api/usage/om-usage<anything>` PUBLIC ලෙස සලකුණු කර ඇති අතර, මීලඟට තමන්ගේම සත්‍යාපනයක් නොමැති හසුරුවන්නක් `/api/usage/[connectionId]` — ලෙස විසඳයි.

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

කියවීමට පමණක් මාර්ග පොදු වේ** පමණි** ආරක්ෂිත ක්රම සඳහා. සටහන: `classifyRoute()` `/api/v1/*` සහ `/api/v1beta/*` PUBLIC drop-through — වෙතින් බැහැර කරයි, ඒවා සැමවිටම `CLIENT_API` වේ, එබැවින් Bearer-key ප්‍රතිපත්තිය තවමත් අදාළ වේ.

## නව මාර්ගයක් එක් කිරීම

### රටාව 1 — පොදු සේවාලාභී API අන්ත ලක්ෂ්යය (Bearer-auth)

`/api/v1/` සහ `/api/v1beta/` යටතේ ඇති මාර්ග ස්වයංක්රීයව `CLIENT_API` ලෙස වර්ගීකරණය කෙරේ. Middleware එක Bearer පරීක්ෂාව බලාත්මක කරයි; මාර්ග හසුරුවනවලට එය නැවත සිදු කිරීමට අවශ්ය නැත, නමුත් ප්රයෝජනවත් නම් subject එක කියවිය හැක.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... හසුරුවන තර්කනය
}
```

### රටාව 2 — කළමනාකරණ අන්ත ලක්ෂ්යය (session හෝ Bearer + manage)

`src/lib/api/requireManagementAuth.ts` වෙතින් `requireManagementAuth()` භාවිත කරන්න:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... හසුරුවන තර්කනය
}
```

`requireManagementAuth()` සාර්ථක වූ විට `null` හෝ JSON දෝෂ `Response` එකක් ආපසු ලබා දෙයි:

- 401 `AUTH_001` "සත්යාපනය අවශ්යයි" — කිසිදු අක්තපත්රයක් නොමැත
- 403 — වලංගු නොවන Bearer එකක් **හෝ** Bearer එකක් තිබුණත් යතුරට `manage` / `admin` විෂය පථය නොමැත

`hasManageScope(scopes)` විසින් `"manage"` හෝ `"admin"` සඳහා true ලබා දෙයි.

### රටාව 3 — පොදු අවසර ලැයිස්තුවට එක් කිරීම

පහසුව අනුව නොව, හැඩය අනුව කට්ටලය තෝරන්න. එක් මාර්ගයක් `PUBLIC_API_ROUTES_EXACT` තුළට යයි (නැතහොත් GET සඳහා පමණක් නම් `PUBLIC_READONLY_CORS_API_ROUTES` තුළට); සැබෑ උපවෘක්ෂයක් පමණක් `PUBLIC_API_ROUTE_PREFIXES` තුළට යන අතර, එය **`/` අක්ෂරයෙන් අවසන් විය යුතුය**. තනි මාර්ගයක් උපසර්ග ලැයිස්තුවට දැමීමෙන්, පසුව එක් කරන ගතික-ඛණ්ඩ සහෝදර මාර්ග ඇතුළුව, එහි ආරම්භක අක්ෂර බෙදාගන්නා සෑම යාබද මාර්ගයක්ම ද ප්රකාශයට පත් වේ (GHSA-74g9-q8f6-793h). `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` සහ `tests/unit/authz/classify.test.ts` හි ඒකක පරීක්ෂණ යාවත්කාලීන කරන්න.

## විෂය පථයන්

නාම අවකාශ තුනක්. සෑම පරීක්ෂකයෙක්ම කියවන්නේ තමන්ගේම නූල් පමණි. `read:compression` සඳහා `manage` `scopeMatches` වන්නේ ඇයි සහ `read` ප්‍රවේශ ටෝකනයකට `PATCH /api/keys/{id}` කළ නොහැක්කේ ඇයි දැයි ඇතුළුව පැත්තකින් පැත්ත, [විෂය පථ නාම අවකාශයන් තුනකි](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API යතුරු `scopes` අරාවක් දරයි ( `api_keys.scopes` හි JSON ලෙස ගබඩා කර ඇත, `src/lib/db/apiKeys.ts` බලන්න).

### කළමනාකරණ විෂය පථය

- `manage` / `admin` — `hasManageScope`. කළමනාකරණ API මාර්ග වෙත දරන්නා ප්‍රවේශය.
- `mcp:connect`, `self:usage`, `self:account-quota`, සහ `policy:bypass-provider-quota` යනු ආකලන නිශ්චිත-ගැලපෙන විෂය පථයන් වේ. ඔවුන් `MANAGEMENT_API_KEY_SCOPES` පිටත වාඩි වී සිටිති. `mcp:connect` විවෘත කරන්නේ `/api/mcp/` නොවන loopback carve-out එක පමණි.

### MCP මෙවලම් විෂය පථයන්

නාමාවලිය සහ ගැළපෙන රීති (සමාන තන්තුව, හෝ `*` වලින් අවසන් වන ලබා දී ඇති විෂය පථය): [MCP මෙවලම් විෂය පථයන්](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `src/shared/constants/mcpScopes.ts` හි `MCP_SCOPE_LIST` යනු මුල් ටයිප් කළ උපකුලකය මිස එම සම්පූර්ණ නාමාවලිය නොවේ. `resolveCallerScopeContext()` MCP සත්‍යාපන තොරතුරු, ඉල්ලීම් පාර-දත්ත හෝ `OMNIROUTE_MCP_SCOPES` වෙතින් විෂය පථයන් නිරාකරණය කිරීමෙන් පසුව බලාත්මක කිරීම `open-sse/mcp-server/scopeEnforcement.ts` තුළ ක්‍රියාත්මක වේ. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` එය ගෝලීයව ක්‍රියාත්මක කරයි (පෙරනිමි `false`), නමුත් කොඩිය කුමක් වුවත් API යතුරෙහි `manage`/`admin` නොමැති ( `open-sse/mcp-server/scopeEnforcement.ts` හි `shouldForceScopeEnforcement()` බලන්න) HTTP/SSE ඇමතුම්කරුවෙකු සඳහා එය සැමවිටම බලාත්මක වේ.

### ප්‍රවේශ-ටෝකන විෂය පථයන්

`read` / `write` / `admin` `oma_live_…` ටෝකන මත, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) මගින් ශ්‍රේණිගත කර ඇත. මෙම ශ්‍රේණිය ප්‍රවේශ-ටෝකන් අක්තපත්‍රයට පමණක් අදාළ වේ. [කළමනාකරණය සත්‍යාපනය](../guides/MANAGEMENT-AUTH.md) බලන්න.

## Auth Toggle අවශ්‍යයි

`src/shared/utils/apiAuth.ts` හි`isAuthRequired()` යන්න තීරණය කරයි** ඕනෑම** ඉල්ලීමක් සඳහා auth බලාත්මක කර ඇත:

- `settings.requireLogin === false` → auth ගෝලීය වශයෙන් අබල කර ඇත, සෑම විටම-ආරක්ෂිත ස්ථරය ( [මාර්ග ආරක්ෂක ටියර්](../security/ROUTE_GUARD_TIERS.md) බලන්න) සහ එය පිළිගන්නා අක්තපත්‍රයක් ලබා දෙන ඇමතුම් හැර, ප්‍රවිෂ්ට වීමේදී සමාන අක්තපත්‍රයක් අවශ්‍ය වේ: සමමුහුර්ත ටෝකන නිකුත් කිරීම, ඕනෑම විෂය පථයකින් CLI ප්‍රවේශ ටෝකන සකස් කිරීම, API `manage` යතුරු නිර්මාණය, සහ යතුරකට එම විෂය පථය ලබා දීම හෝ එවැනි යතුරක් නැවත උත්පාදනය කිරීම හෝ හෙළිදරව් කිරීම (`requireCredentialForManagementScopedKey()` `src/lib/api/requireManagementAuth.ts` `admin`. අනුමාන-පමණක් යතුරු විවෘතව පවතී. ආරක්ෂිත විශේෂාංග ධජයක් ලිවීම (`REQUIRE_API_KEY`, අනෙකුත් ආරක්ෂක කොඩි, සහ [විශේෂාංග කොඩිවල](../reference/FEATURE_FLAGS.md#rest-api) ලැයිස්තුගත කර ඇති SSRF / TLS / MCP-scope / sandbox කොඩි) සහ PII ආවරණ සැකසුම් සුරැකීම (`PUT /api/settings/pii`) ද අක්තපත්‍රයක් අවශ්‍ය වේ.
- මුරපදයක් වින්‍යාස කර නැත** සහ** `INITIAL_PASSWORD` env var → bootstrap ප්‍රකාරය onboarding wizard සහ loopback ඉල්ලීම් වලට ඉඩ සලසයි, නමුත් නිරාවරණය වූ ජාල ඉල්ලීම් සඳහා තවමත් අක්තපත්‍ර අවශ්‍ය වේ. ව්‍යතිරේකය: ආරක්ෂිත විශේෂාංග ධජයක් ලිවීමට සහ PII ආවරණ සැකසුම් සුරැකීමට (`PUT /api/settings/pii`) loopback වෙතින් වුවද අක්තපත්‍රයක් අවශ්‍ය වේ, එබැවින් loopback එයම ප්‍රමාණවත් නොවේ.
- ඕනෑම DB දෝෂයක් → වසා දැමීම අසාර්ථක වේ (සුරක්ෂිතව පෙරනිමියෙන්).

සේවාලාභී API යතුර බලාත්මක කිරීම සෘජු `process.env.REQUIRE_API_KEY` කියවීමක් නොව `src/shared/utils/featureFlags.ts` හි `isRequireApiKeyEnabled()` භාවිතා කරයි. යොදවා ඇති අවස්ථා සඳහා මෙය වැදගත් වේ: උපකරණ පුවරුවේ `REQUIRE_API_KEY` ටොගල් කිරීම විශේෂාංග කොඩි → අභිබවා යාමක් ගබඩා කරන අතර `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, සහ වෙනත් සේවාලාභී-API සත්‍යාපන පරීක්‍ෂණ බෙදාහදා ගැනීම DB වහාම බලපායි. විශේෂාංග ධජ ගබඩාව කියවිය නොහැකි නම්, සේවාදායක API auth වසා දැමීමට අසමත් වන අතර යතුරක් අවශ්‍ය වේ.

## පසුගාමී අනුකූලතාව බිඳ දමන වෙනස — v3.8.0

`/api/v1/agents/tasks/*` සහ `/api/resilience/model-cooldowns` අන්ත ලක්ෂ්ය සඳහා **දැන් කළමනාකරණ සත්යාපනය අවශ්ය වේ** (`588a0333` commit එක). මීට පෙර `manage` විෂය පථය නොමැති සාමාන්ය API යතුරක් යැවූ සේවාලාභීන්ට `403` ලැබේ. සංක්රමණය: API Keys dashboard එකෙන් යතුරට `manage` විෂය පථය නිකුත් කරන්න, නැතහොත් පුරනය වූ dashboard සැසියක් භාවිත කරන්න.

## හැසිරීම් වෙනස — v3.8.2

`/api/mcp/*` (දුරස්ථ MCP සේවාදායකය) පෙරනිමියෙන් තවමත් LOCAL_ONLY වන නමුත්, `Authorization: Bearer <api-key>` ශීර්ෂය තුළ `manage` විෂය පථය තිබේ නම් එය දැන් loopback නොවන ඉල්ලීම් පිළිගනී. මෙම ව්යතිරේකය `src/server/authz/routeGuard.ts` තුළ ඇති `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` හරහා එක් එක් මාර්ගය අනුව පැහැදිලිව පාලනය කෙරේ; එයට සම මට්ටමේ LOCAL_ONLY උපසර්ගය වන `/api/cli-tools/runtime/*` මඟ හැරිය නොහැකි ලෙස හිතාමතා සකසා ඇත, මන්ද එයට අභිමත උපක්රියාවලි ආරම්භ කළ හැකි බැවිනි. loopback නොවන ස්ථානවලින් `/api/mcp/*` වෙත එන නිර්නාමික ඉල්ලීම් දිගටම `403 LOCAL_ONLY` ආපසු ලබා දෙයි — ඕනෑම නව LOCAL_ONLY මාර්ගයක් සඳහා පෙරනිමිය දැඩි-loopback ලෙසම පවතී. [මාර්ග ආරක්ෂක ස්ථර](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) බලන්න.

## පරීක්ෂණ

- ඒකක පරීක්ෂණ: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- පොදු අවසර ලැයිස්තුව: `tests/unit/public-api-routes.test.ts`.
- ඉලක්කගතව ධාවනය කරන්න: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## දෝෂ නිදොස්කරණය

Pipeline එක සෑම ප්රතිචාරයකටම පහත ඒවා එක් කරයි:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

සත්යාපනය කළ ඉල්ලීම් සඳහා upstream (handler-side) ඉල්ලීම් headers තුළ පහත ඒවා ද ඇතුළත් වේ:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Handlers තුළ `assertAuth(req, expectedClass)` භාවිත කරන්න — middleware එක මඟහැරී ඇත්නම්, එය `AUTHZ_NOT_INITIALIZED` code එක සහිත `AuthzAssertionError` එකක් throw කරයි (tests තුළ configuration regressions හඳුනා ගැනීමට මෙය උපකාරී වේ).

## තවදුරටත් බලන්න

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — එක් එක් අන්ත ලක්ෂ්යය සඳහා සත්යාපන සලකුණ
- [COMPLIANCE.md](../security/COMPLIANCE.md) — සත්යාපන සිදුවීම් සඳහා විගණන ලොගය
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — විෂය පථ නාම අවකාශ තුනක් සහ MCP මෙවලම්-විෂය පථ නාමාවලිය
- මූලාශ්රය: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
