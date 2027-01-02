# Authorization Guide (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **ସତ୍ୟର ଉତ୍ସ:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ଏକ ମାର୍ଗ-ସଚେତନ ପ୍ରାଧିକରଣ ପାଇପଲାଇନ ଅଛି ଯାହା ପ୍ରତ୍ୟେକ API ଅନୁରୋଧକୁ ଗେଟ୍ କରେ। ବର୍ଗୀକରଣ ହେଉଛି।** ନିର୍ଣ୍ଣୟବାଦୀ।** ଏବଂ** ବିଫଳ-ବନ୍ଦ।** — ଯାହାକିଛି ଶ୍ରେଣୀଭୁକ୍ତ ହୋଇପାରିବ ନାହିଁ `MANAGEMENT` ଭାବରେ ଶେଷ ହୁଏ ଏବଂ ଏକ ଅଧିବେଶନ କିମ୍ବା ପରିଚାଳନା-ଗ୍ରେଡ୍ ଟୋକେନ୍ ଆବଶ୍ୟକ କରେ। ଏହି ପୃଷ୍ଠା ଇଞ୍ଜିନିୟର୍ମାନଙ୍କ ପାଇଁ ମାର୍ଗ ପରିଚାଳନା କିମ୍ବା ନୂତନ ଏଣ୍ଡପଏଣ୍ଟ ଡିଜାଇନ୍ କରିବା ପାଇଁ ମଡେଲ୍ ବ୍ୟାଖ୍ୟା କରେ।

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> ଉତ୍ସ: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## ଦୁଇଟି Auth ମୋଡ୍।

### 1। API କି (ଧାରକ)

OpenAI/Anthropic/Gemini-compatible କ୍ଲାଏଣ୍ଟ APIs ଏବଂ କିଛି ପରିଚାଳନା ମାର୍ଗ ପାଇଁ ବ୍ୟବହୃତ ହୁଏ ଯେତେବେଳେ ଚାବିର `manage` ପରିସର ଥାଏ।

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts` ରେ `isValidApiKey()` / `extractApiKey()` ଦ୍ୱାରା ବ Val ଧ ଏବଂ `src/shared/utils/apiAuth.ts` ମାଧ୍ୟମରେ ପୁନ export ରପ୍ତାନି। ବ valid ଧତାକାରୀ `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars କୁ ସ୍ଥାୟୀ ପାସ୍ ଚାବି ଭାବରେ ଗ୍ରହଣ କରେ ( #1350 ଇସ୍ୟୁ)।

### 2। ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ (auth_token କୁକି)

ଡ୍ୟାସବୋର୍ଡ ପୃଷ୍ଠା ଏବଂ ଆଡମିନି ଅପରେସନ୍ ପାଇଁ।

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

JWT ଯାଞ୍ଚ କଲାବେଳେ ଏକ କୁକି ହେଉଛି ଏକ ଅଧିବେଶନ।** ଏବଂ** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) ବହନ କରେ। କୁକିର ପ୍ରତ୍ୟେକ ଗ୍ରାହକ (ଡ୍ୟାସବୋର୍ଡ ରୁଟ୍ ଗାର୍ଡ (`isDashboardSessionAuthenticated()`), authz ପାଇପଲାଇନ ସତେଜ, WebSocket ହ୍ୟାଣ୍ଡସେକ, ଲାଇଭ ସର୍ଭର, `/api/settings/require-login`, `/api/auth/status`) ସେହି ହେଲପର ଦେଇ ଯାଆନ୍ତି। `JWT_SECRET` ସହିତ ସ୍ signed ାକ୍ଷରିତ ଅନ୍ୟ JWTs ବିଦ୍ୟମାନ ଅଛି — Cursor ପାସ୍ଟ୍ରୋ ମାଇନ୍ସ `iss "omniroute" / aud "cursor-cli"` ପ୍ରମୁଖ ଧାରକମାନଙ୍କ ପାଇଁ — ଟୋକେନ୍ ଏବଂ କଦାପି ଅଧିବେଶନ ନୁହେଁ (#13298) CLI

`src/shared/utils/apiAuth.ts` ରେ `isDashboardSessionAuthenticated()` ଦ୍ୱାରା ଯାଞ୍ଚ କରାଯାଇଛି। ପାଇପଲାଇନ JWT କୁ ସ୍ auto ତ - ସତେଜ କରେ ଯେତେବେଳେ ଏହାର 30 ଦିନର ଜୀବନକାଳରେ 7 ଦିନରୁ କମ୍ ସମୟ ରହିଥାଏ।

ଏହାର 30 ଦିନ ଶେଷ ହେବା ପୂର୍ବରୁ ଏକ ଅଧିବେଶନ ମଧ୍ୟ ଶେଷ ହୋଇପାରେ, କାରଣ ପ୍ରତ୍ୟେକ ମିନିଟର `mintDashboardSessionToken` (ଏକ ଇସୁ ଟାଇମ୍ `iat` ଏବଂ ଏକ id `jti`) ଦେଇ ଯାଆନ୍ତି ଏବଂ ଯାଞ୍ଚକାରୀ ଦୁଇଟି ସେଟିଂ ଯାଞ୍ଚ କରନ୍ତି: `sessionsValidAfter`, ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ ଦ୍ set ାରା ସେଟ୍ ହୋଇଛି ତେଣୁ ଯାଞ୍ଚ ବନ୍ଦ ହେବା ପୂର୍ବରୁ ଜାରି କରାଯାଇଥିବା ପ୍ରତ୍ୟେକ ଅଧିବେଶନ (ପାସୱାର୍ଡ ବଦଳାଇଥିବା ବ୍ରାଉଜର୍ ଏକ ନୂତନ କୁକି ପାଇଥାଏ), ଏବଂ `revokedDashboardSessions`, ଯେଉଁଥିରେ `POST /api/auth/logout` ସାଇନ୍-ଆଉଟ୍ ଅଧିବେଶନ `jti` କରିଥାଏ। ପୁରାତନ ପ୍ରକାଶନ ଦ୍ int ାରା ପ୍ରସ୍ତୁତ ଅଧିବେଶନଗୁଡ଼ିକ କ claim ଣସି ଦାବି ବହନ କରେ ନାହିଁ ଏବଂ ପ୍ରଥମ ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ ନହେବା ପର୍ଯ୍ୟନ୍ତ ବ valid ଧ ରହିଥାଏ। ଯଦି ସେଟିଂସମୂହ ପ read ିହେବ ନାହିଁ, ଅଧିବେଶନ ବିଶ୍ୱାସଯୋଗ୍ୟ ନୁହେଁ।

କିଛି ପରିଚାଳନା ମାର୍ଗ ଗ୍ରହଣ କରେ।** କିମ୍ବା** ମୋଡ୍: କୁକି OR `Bearer <key>` ଯେତେବେଳେ API କିରେ `manage` (କିମ୍ବା `admin`) ପରିସର ଥାଏ। ଏହା ହେଉଛି v3.8 ରେ ଯୋଗ କରାଯାଇଥିବା “ API କଲ୍ ମାଧ୍ୟମରେ ବିନ୍ୟାସଯୋଗ୍ୟ” ୱାର୍କଫ୍ଲୋକୁ ସକ୍ଷମ କରିଥାଏ।

#### ବ tion କଳ୍ପିକ OIDC ଲଗଇନ୍ ଗେଟ୍ (#6973)

ଡ୍ୟାସବୋର୍ଡ ଆଡମିନି ଲଗଇନ୍ ମଧ୍ୟ ଏକ ସମର୍ଥନ କରେ।** ଅପ୍ଟ-ଇନ୍** OIDC (OpenID ସଂଯୋଗ) ଡିଫଲ୍ଟ ପାସୱାର୍ଡ ଲଗଇନ୍ ସହିତ ପ୍ରବାହ — ପାସୱାର୍ଡ ଲଗଇନ୍ କେବେବି ଅପସାରିତ ହୁଏ ନାହିଁ, କେବଳ ସପ୍ଲିମେଣ୍ଟ ହୋଇଛି:

- `settings.oidcEnabled === true` ନହେବା ପର୍ଯ୍ୟନ୍ତ ଅକ୍ଷମ।** ଏବଂ** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` ସମସ୍ତ ବିନ୍ୟାସିତ ହୋଇଛି (ସେଟିଂସମୂହ → Auth)। `GET /api/auth/oidc/login` ଅନ୍ୟଥା `400` ରିଟର୍ନ କରେ।
- `GET /api/auth/oidc/login` ପ୍ରଦାନକାରୀଙ୍କ `/.well-known/openid-configuration` ରୁ `authorization_endpoint` ଆବିଷ୍କାର କରେ ( `<issuer>/authorize` କୁ ଫେରିଯାଏ), ଆସୁଥିବା ଅନୁରୋଧ (`x-forwarded-proto` -aware) ରୁ ପୁନ ir ନିର୍ଦ୍ଦେଶ URI ନିର୍ମାଣ କରେ, ଏବଂ `httpOnly` `oidc_state` କୁକିରେ ସଂରକ୍ଷିତ ଏକ `state` ସହିତ IdP କୁ ପୁନ ir ନିର୍ଦ୍ଦେଶ କରେ।
- `GET /api/auth/oidc/callback` `state` ID JWKS `jose` `createRemoteJWKSet` JWKS URI `issuer` `audience` ଡ୍ୟାସବୋର୍ଡ ଆଡମିଶନ ଏକ ଅଣମୁକ୍ତ `oidcAllowedSubjects` ତାଲିକା, ଏକ `oidcAdmissionClaim` ନୀତି କିମ୍ବା ଉଭୟ ଆବଶ୍ୟକ କରେ। ବିଷୟ ତାଲିକା `sub` କିମ୍ବା `email` ସହିତ ମେଳ ହୁଏ ଯେତେବେଳେ `email_verified === true` ବ option କଳ୍ପିକ ଦାବି ନୀତି ଏକ ବିନ୍ଦୁ-ପୃଥକ ID- ଟୋକେନ୍ ଦାବି ପଥ (ଉଦାହରଣ ସ୍ୱରୂପ, `realm_access.roles`) ଏବଂ ଗ୍ରହଣୀୟ ମୂଲ୍ୟଗୁଡ଼ିକର ଏକ ଆରେ ନେଇଥାଏ। ସମାଧାନ ହୋଇଥିବା ଦାବି ଅତିକମରେ ଗୋଟିଏ ଗ୍ରହଣୀୟ ମୂଲ୍ୟ ଧାରଣ କରିଥିବା ଷ୍ଟ୍ରିଙ୍ଗଗୁଡିକର ଏକ ଆରେ ହେବା ଜରୁରୀ। ଯଦି ଉଭୟ ନୀତି ବିନ୍ୟାସିତ ହୋଇଛି, ଉଭୟ ନିଶ୍ଚିତ ଭାବରେ ପାସ୍ କରିବେ। Missing/malformed ଦାବି ବନ୍ଦ ବିଫଳ ହୋଇଛି, ଏବଂ କ policy ଣସି ନୀତି ବିନା କଲବ୍ୟାକ୍ ଲଗଇନ୍ (`not_configured`) କୁ ପ୍ରତ୍ୟାଖ୍ୟାନ କରେ। ବିଦ୍ୟମାନ ବିଷୟ-କେବଳ ବିନ୍ୟାସଗୁଡ଼ିକ ଅପରିବର୍ତ୍ତିତ ରହିଛି।
- କୀକ୍ଲୋକ୍ ସାଧାରଣତ real ଆକ୍ସେସ୍ ଟୋକେନ୍ରେ କ୍ଷେତ୍ର ଭୂମିକା ମାନଚିତ୍ର କରେ, ଅବଶ୍ୟ ID ଟୋକେନ୍ ନୁହେଁ। `admin` ଭୂମିକା ଆବଶ୍ୟକ କରିବାକୁ, ଏହି କ୍ଲାଏଣ୍ଟ ପାଇଁ ଏକ ପ୍ରୋଟୋକଲ୍ ମ୍ୟାପର୍ ବିନ୍ୟାସ କରନ୍ତୁ ଯେଉଁଥିରେ `realm_access.roles` ଅନ୍ତର୍ଭୂକ୍ତ କରେ।**ID ଟୋକେନ୍।** , ତାପରେ `oidcAdmissionClaim` କୁ `{ "path": "realm_access.roles", "values": ["admin"] }` ରେ ସେଟ୍ କରନ୍ତୁ। କେବଳ ଭୂମିକା ଆଡମିଶନ ସକ୍ଷମ କରିବା ପୂର୍ବରୁ ଏହି କ୍ଲାଏଣ୍ଟ ପାଇଁ ପ୍ରକୃତ ID- ଟୋକେନ୍ ଦାବି ଯାଞ୍ଚ କରନ୍ତୁ। ଅନୁପ୍ରୟୋଗ ଆକ୍ସେସ୍-ଟୋକେନ୍ ଭୂମିକା ପ read େ ନାହିଁ। IdP- ପାର୍ଶ୍ୱ ଟୋକେନ୍ ପ୍ରତ୍ୟାଖ୍ୟାନ ସପ୍ଲିମେଣ୍ଟ କରିପାରିବ କିନ୍ତୁ ଏହି ପ୍ରୟୋଗ-ପାର୍ଶ୍ୱ ଯାଞ୍ଚକୁ ବଦଳାଇବ ନାହିଁ।
- ସଫଳତା ଉପରେ ଏହା ସମାନ 30 ଦିନର `auth_token` JWT ପାସୱାର୍ଡ ଲଗଇନ୍ ଇସୁ (`src/app/api/auth/login/route.ts`), ଏବଂ ଏକ `oidc: true` ଦାବି ଯାହା ଅଧିବେଶନ କିପରି ଖୋଲାଗଲା ତାହା ଚିହ୍ନିତ କରେ। ବାକି ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ପାଇପଲାଇନ (ଅଟୋ-ସତେଜ, କୁକି ଫ୍ଲାଗ୍ସ) ଅପରିବର୍ତ୍ତିତ — OIDC କେବଳ କୁକି କିପରି ମେଣ୍ଟ ହୋଇଯାଏ ତାହା ବଦଳାଇଥାଏ, ଯାହା ତାହା ପ୍ରଦାନ କରେ ନାହିଁ। ଡିଫଲ୍ଟ ଭାବରେ, IdP roles/groups ରେ ପରିବର୍ତ୍ତନ ବିଦ୍ୟମାନ OmniRoute ଅଧିବେଶନକୁ ଅବ ate ଧ କରେ ନାହିଁ; ଲଗଆଉଟ୍, ପାସୱାର୍ଡ ଘୂର୍ଣ୍ଣନ, କିମ୍ବା ଅଧିବେଶନ ସମାପ୍ତି ଏପର୍ଯ୍ୟନ୍ତ ସେମାନଙ୍କ ଜୀବନକାଳକୁ ନିୟନ୍ତ୍ରଣ କରେ। ଏହାକୁ ପରିବର୍ତ୍ତନ କରିବା ପାଇଁ [OIDC ଅଧିବେଶନ ବ al ଧତା](#oidc-session-revalidation) ଦେଖନ୍ତୁ।
- ପ୍ରତ୍ୟେକ `oidc*` ସେଟିଂ (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) ରେ ଅଛି: `PATCH /api/settings` `400 PASSWORD_REQUIRED` ଉତ୍ତର ଦେଇଥାଏ ଯଦି ଶରୀର ପରିଚାଳନା ପାସୱାର୍ଡକୁ `currentPassword` (`401 PASSWORD_MISMATCH` ଭୁଲ) ଭାବରେ ବହନ କରେ ନାହିଁ। `oidcDisablePasswordLogin` ପାସୱାର୍ଡ _login_ (`POST /api/auth/login`) କୁ ପ୍ରତ୍ୟାଖ୍ୟାନ କରେ କିନ୍ତୁ ଗଚ୍ଛିତ ପାସୱାର୍ଡ ହ୍ୟାଶ୍ ରଖେ, ଏବଂ ପୁନ aut- auth ତଥାପି ଏହା ବିରୁଦ୍ଧରେ `currentPassword` ଯାଞ୍ଚ କରେ।
- `corsOrigins` ଏବଂ `bruteForceProtection` ମଧ୍ୟ `SECURITY_IMPACTING_SETTINGS_KEYS` ରେ ଅଛି: ଖୋଲିବା ଲଗଇନ୍ ପ୍ରତିରକ୍ଷାକୁ ଦୁର୍ବଳ କରିଥାଏ, ତେଣୁ ସେମାନେ ସମାନ `currentPassword` re-auth ନିଅନ୍ତି (ସୁରକ୍ଷା ଟ୍ୟାବ୍ ଏହା ମାଗେ) ଏବଂ JSON ଆମଦାନୀ ସେମାନଙ୍କୁ ଡ୍ରପ୍ କରେ।
- ପ୍ରତ୍ୟେକ ସୁରକ୍ଷା-ନୀତି କି — `SECURITY_IMPACTING_SETTINGS_KEYS` ପ୍ରବିଷ୍ଟ, ପ୍ରତ୍ୟେକ `oidc*` କି ଏବଂ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ସ୍ଥିତି — ହେଉଛି।** କେବଳ ଅପରେଟର୍।** `PATCH /api/settings` ରେ: ଏକ ପରିଚାଳନା-ସ୍କୋପିଡ୍ API କି କିମ୍ବା ଏକ `oma_` ଆକ୍ସେସ୍ ଟୋକନ୍ `403` ସହିତ ସଠିକ୍ `currentPassword` ପଠାଇଲେ ମଧ୍ୟ ପ୍ରତ୍ୟାଖ୍ୟାନ କରାଯାଏ, ଏବଂ ପ୍ରତ୍ୟାଖ୍ୟାନ `reason: OPERATOR_REQUIRED` ସହିତ `settings.update_failed` ( `src/lib/api/operatorCredential.ts` ରେ`requireOperatorCredential()` ) ସହିତ ଅଡିଟ୍ କରାଯାଏ। ସାଧାରଣ ସେଟିଂସମୂହ (ଥିମ୍, ପ୍ରଦର୍ଶନ ପସନ୍ଦ) ଏକ `manage` କି କିମ୍ବା ଏକ `admin` ଆକସେସ୍ ଟୋକେନ୍ ପାଇଁ ଲେଖାଯିବ। `/api/settings` ର ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନ (ଏବଂ `/api/settings/require-login` ର) ମଧ୍ୟ `admin` ଆକ୍ସେସ୍-ଟୋକେନ୍ ପରିସର ଆବଶ୍ୟକ କରେ ( `src/server/authz/accessScopes.ts` ରେ`ADMIN_MUTATION_EXACT_PATHS`, ସଠିକ୍ ପଥ ମ୍ୟାଚ୍); `GET` `read` ରୁହେ, ଏବଂ ଅନ୍ୟ `/api/settings/*` ଉପ-ରୁଟ୍ (ପ୍ରକ୍ସି, କମ୍ବୋ ଡିଫଲ୍ଟ, ମଡେଲ୍ ଛଦ୍ମନାମ, ସଙ୍କୋଚନ, ଶୁଦ୍ଧ…) ପଦ୍ଧତି-ଅନୁମାନିତ `write` ପରିସରକୁ ରଖେ, ଏକ ପ୍ରକ୍ସି ବ୍ୟତୀତ ଯାହା ଏକ ନୂତନ ଠିକଣା ପାଇଥାଏ ଏବଂ ଏହାର ସଞ୍ଚିତ ପ୍ରମାଣପତ୍ର (`src/lib/api/savedCredentialAddress.ts`) ରଖେ, ଯାହାକି `admin` ଆବଶ୍ୟକ କରେ।
- `POST /api/settings/import-json` ଯାହା ପୁନର୍ବାର ଲେଖାଏ, ତେଣୁ ଏହା ଲେଖିବା ପୂର୍ବରୁ `IMPORT_STRIPPED_SETTINGS_KEYS` (ସମାନ ଫାଇଲ) ରେ ଥିବା ପ୍ରତ୍ୟେକ ଚାବିକୁ ଛାଡିଦିଏ: ପାସୱାର୍ଡ ଏବଂ `currentPassword`, ପ୍ରତ୍ୟେକ `SECURITY_IMPACTING_SETTINGS_KEYS` ପ୍ରବେଶ, ଏବଂ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ସ୍ଥିତି (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`)। ଏକ ପୁରାତନ ବ୍ୟାକଅପ୍ ଆମଦାନୀ କରିବା ତେଣୁ ଏକ ଅଧିବେଶନକୁ ପୁନର୍ଜୀବିତ କରିପାରିବ ନାହିଁ ଯାହା ଏକ ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ କିମ୍ବା ଏକ ସାଇନ୍ ଆଉଟ୍ ପୂର୍ବରୁ ସମାପ୍ତ ହୋଇଛି।

#### OIDC ଅଧିବେଶନ ବ alid ଧତା।

`oidcSessionRevalidationMinutes` (ଡିଫଲ୍ଟ `0` = ବନ୍ଦ, ଅଧିକାଂଶ `1440`) OmniRoute ପରିଚୟ ପ୍ରଦାନକାରୀଙ୍କୁ ପୁନର୍ବାର ପଚାରିଥାଏ ଯେ ଏକ OIDC ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ଜାରି ରହିପାରେ କି? `15` ଏକ ଯୁକ୍ତିଯୁକ୍ତ ଆରମ୍ଭ। ଏହାକୁ `PATCH /api/settings` ସହିତ ସେଟ୍ କରନ୍ତୁ। ଏହା `STORAGE_ENCRYPTION_KEY` ଆବଶ୍ୟକ କରେ; ଗୋଟିଏ ବିନା ଅନୁରୋଧ `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` ସହିତ ବିଫଳ ହୁଏ। ପାସୱାର୍ଡ ଏବଂ ପାସ୍କି ଅଧିବେଶନ ଏବଂ `/v1/*` ଉପରେ OIDC ଟୋକେନ୍ ପ୍ରଭାବିତ ହୁଏ ନାହିଁ।

**ଏହା କିପରି କାମ କରେ।** ସାଇନ-ଇନ୍ ରେ ରିଫ୍ରେସ୍ ଟୋକନ୍ ସେହି ଅଧିବେଶନର ରେକର୍ଡରେ ଏନକ୍ରିପ୍ଟ ହୋଇଥିବା ସର୍ଭରରେ ଗଚ୍ଛିତ। ଏହା କଦାପି କୁକିଜ୍, ଲଗ୍ କିମ୍ବା API ପ୍ରତିକ୍ରିୟାରେ ରଖାଯାଏ ନାହିଁ। ଥରେ ବ୍ୟବଧାନ ଅତିକ୍ରମ କଲା ପରେ, ଡ୍ୟାସବୋର୍ଡ ବ୍ୟବହାର କରୁଥିବା ବ୍ୟକ୍ତିଙ୍କ ପରବର୍ତ୍ତୀ ଅନୁରୋଧ ଏକ ମାନକ `grant_type=refresh_token` କଲ (`src/lib/auth/oidcSessionRevalidation.ts`) କୁ ଟ୍ରିଗର କରିଥାଏ। ସମାନ୍ତରାଳ ଅନୁରୋଧ ଗୋଟିଏ କଲ୍ ଅଂଶୀଦାର କରେ, ଏବଂ ଅଧିବେଶନ ଜାରି ହେବା ପୂର୍ବରୁ ଏକ ଘୂର୍ଣ୍ଣିତ ସତେଜ ଟୋକନ୍ ସଞ୍ଚୟ ହୁଏ।

| ପ୍ରଦାନକାରୀ ଉତ୍ତର।                                                                      | ଫଳାଫଳ                                                                                                                     |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| ସମାନ `iss` ଏବଂ `sub` ପାଇଁ ଏକ ID ଟୋକେନ୍ ସହିତ ସଫଳତା, ଯାହା ଆଡମିଶନ ନିୟମ ପାସ୍ କରେ।              | ଅଧିବେଶନ ଜାରି ରହିଛି।                                                                                                           |
| ID ଟୋକେନ୍ ବିନା ସଫଳତା।                                                                  | ଯଦି ସାମ୍ପ୍ରତିକ ଅନୁମତି ତାଲିକା ସାଇନ-ଇନ୍ ରେ ସେଭ୍ ହୋଇଥିବା ଯା ified ୍ଚ ଇମେଲ ସହିତ ମେଳ ଖାଏ ତେବେ ଅଧିବେଶନ ଜାରି ରହିବ;** ଭୂମିକା ଆଉ ଯାଞ୍ଚ କରାଯାଏ ନାହିଁ।** |
| ଏକ ଅବ alid ID ଟୋକେନ୍, ଅନ୍ୟ ଉପଭୋକ୍ତା, କିମ୍ବା ଜଣେ ଉପଭୋକ୍ତା ଯିଏ ଆଉ ଆଡମିଶନ ପାସ୍ କରନ୍ତି ନାହିଁ।         | ଅଧିବେଶନ ଶେଷ ହେବ।                                                                                                           |
| `invalid_grant`                                                                      | ଅଧିବେଶନ ଶେଷ ହେବ।                                                                                                           |
| ସମୟ ସମାପ୍ତ, ନେଟୱର୍କ ତ୍ରୁଟି, 5xx, କିମ୍ବା ଅନ୍ୟ ଏକ ତ୍ରୁଟି ଯେପରିକି `invalid_client` (ଏକ ଭୁଲ ଗ୍ରାହକ ଗୁପ୍ତ) | ପ୍ରତ୍ୟେକ ମିନିଟ୍ ଚେଷ୍ଟା; ଅଧିବେଶନ ଆଉ 10 ମିନିଟ୍ ପରେ ଶେଷ ହେବ।                                                                           |

କୁକି ଗ୍ରହଣ କରାଯାଉଥିବା ସ୍ଥାନରେ ଏକ ସମାପ୍ତ ଅଧିବେଶନ ପ୍ରତ୍ୟାଖ୍ୟାନ କରାଯାଏ, ଏବଂ `reason` ଏବଂ `sessionFingerprint` ସହିତ `auth.oidc.session_ended` ଭାବରେ ଅଡିଟ୍ କରାଯାଏ। ଯେତେବେଳେ ଏକ ସେଟିଙ୍ଗ୍ ପରିବର୍ତ୍ତନ ଏକାଧିକ ଅଧିବେଶନକୁ ସମାପ୍ତ କରେ, ଗୋଟିଏ ଧାଡି ଫିଙ୍ଗର ପ୍ରିଣ୍ଟ ବଦଳରେ ସେମାନଙ୍କର `count` ବହନ କରେ।

**ପ୍ରତ୍ୟାହାର ବିଳମ୍ବ** ପ୍ରଦାନକାରୀରେ ଅପସାରିତ ହୋଇଥିବା ଜଣେ ଉପଭୋକ୍ତା ପରବର୍ତ୍ତୀ ଯାଞ୍ଚ ପର୍ଯ୍ୟନ୍ତ ଡ୍ୟାସବୋର୍ଡ ବ୍ୟବହାର କରିପାରିବେ, ତେଣୁ ବ୍ୟବଧାନ ପର୍ଯ୍ୟନ୍ତ। ଯଦି ପ୍ରଦାନକାରୀଙ୍କ ପାଖରେ ପହ cannot ୍ଚିପାରିବ ନାହିଁ, କିମ୍ବା ଟ୍ୟାବ୍ କେବଳ ମତଦାନ କରୁଛି, ସୀମା ହେଉଛି ଇଣ୍ଟରଭାଲ୍ ପ୍ଲସ୍ 10 ମିନିଟ୍। ସାଧାରଣ ଅଧିବେଶନ ଜୀବନକାଳ ମଧ୍ୟ ପ୍ରଯୁଜ୍ୟ: ଏହି ମୋଡ୍ କେବଳ ଏକ ଅଧିବେଶନ ପୂର୍ବରୁ ଶେଷ କରିପାରିବ।

**ସୀମା ଏବଂ ପାର୍ଶ୍ୱ ପ୍ରତିକ୍ରିୟା:**

- **ଆବଶ୍ୟକ ଟୋକନ୍ ସତେଜ କରନ୍ତୁ।** ଯଦି ପ୍ରଦାନକାରୀ କିଛି ଫେରସ୍ତ କରନ୍ତି ନାହିଁ, ଚେକ୍ ହୋଇପାରିବ ନାହିଁ ଏକ ଅଧିବେଶନ ଖୋଲିବା ପରିବର୍ତ୍ତେ `oidc_error=no_refresh_token` ସହିତ ସାଇନ୍-ଇନ୍ ବିଫଳ ହୁଏ। କିଛି ପ୍ରଦାନକାରୀ `oidcScopes` ରେ `offline_access` ଆବଶ୍ୟକ କରନ୍ତି। ଏହିପରି ଏକ ଟୋକେନ୍ ପ୍ରଦାନକାରୀଙ୍କର ନିଜସ୍ୱ SSO ଅଧିବେଶନକୁ ବଞ୍ଚାଇପାରେ, ତେଣୁ ସେଠାରେ ସାଇନ୍ ଆଉଟ୍ କରିବା OmniRoute ଅଧିବେଶନକୁ ଶେଷ କରିନପାରେ। ପ୍ରଦାନକାରୀଙ୍କ ସତେଜ ଟୋକନର ଜୀବନକାଳ ଅପେକ୍ଷା `oidcSessionRevalidationMinutes` ଛୋଟ ସେଟ୍ କରନ୍ତୁ; ଅନ୍ୟଥା ପ୍ରତ୍ୟେକ ଚେକ୍ ଏକ ମିଆଦ ପୂର୍ଣ୍ଣ ଟୋକେନ୍ ପୂରଣ କରେ ଏବଂ ଅଧିବେଶନ ଶେଷ କରେ।
- **ଭୂମିକା ଏକ ସତେଜ ID ଟୋକେନ୍ ଆବଶ୍ୟକ କରେ।** OpenID ସଂଯୋଗ ଏକ ପ୍ରଦାନକାରୀଙ୍କୁ ଏହାକୁ ଛାଡିବାକୁ ଦିଏ। ତା’ପରେ ଅନୁଦାନର ଶେଷ ଯାଞ୍ଚ କରାଯାଇଥାଏ ଏବଂ ସାମ୍ପ୍ରତିକ subject/verified-email ଅନୁମତି ତାଲିକା ବିଷୟ ଉପରେ ପ୍ରୟୋଗ କରାଯାଏ ଏବଂ ସାଇନ୍-ଇନ୍ରେ ସେଭ୍ ହୋଇଥିବା ଯାଞ୍ଚ ହୋଇଥିବା ଇମେଲ୍, କିନ୍ତୁ ଏକ ଅପସାରିତ ଭୂମିକା ଲକ୍ଷ୍ୟ କରାଯାଇନଥାଏ। ଏକ ସତେଜ ID ଟୋକେନ୍ ଯେଉଁଥିରେ ଆପଣଙ୍କର ଆଡମିଶନ ନିୟମ ପ read ଼ାଯାଇଥିବା ଦାବି କିମ୍ବା ଯାଞ୍ଚ ହୋଇଥିବା ଇମେଲର ଅଭାବ ଏହା ପାସ୍ କରେ ନାହିଁ, ଏବଂ ଅଧିବେଶନ ସମାପ୍ତ ହୁଏ।
- **ନିଷ୍କ୍ରିୟ ଟ୍ୟାବଗୁଡ଼ିକ।** ଏକ ସତେଜ ପ୍ରଦାନକାରୀରେ କାର୍ଯ୍ୟକଳାପ ଭାବରେ ଗଣନା କରିପାରିବ। କେବଳ ଏକ ପୃଷ୍ଠା ଖୋଲିବା, କିମ୍ବା ସୂଚକ କିମ୍ବା କୀବୋର୍ଡ୍ ଇନପୁଟ୍ ର ଏକ ମିନିଟ୍ ମଧ୍ୟରେ ଏକ ଅନୁରୋଧ, ଗୋଟିଏକୁ ଟ୍ରିଗର କରିଥାଏ। ସ୍ୱଳ୍ପ ସମୟର `omniroute_active` କୁକି ସହିତ ଡ୍ୟାସବୋର୍ଡ ଇନପୁଟ୍ ସଙ୍କେତ କରେ, ଯାହା କିଛି ଦିଏ ନାହିଁ। ଖୋଲା ଥିବା ଏକ ଟ୍ୟାବ୍ ମତଦାନ ଜାରି ରଖେ, କିନ୍ତୁ ବ୍ୟବଧାନ ପରେ 10 ମିନିଟ୍ ପରେ ମନା କରାଯାଏ। ଯେତେବେଳେ ବ୍ୟକ୍ତି ଫେରି ଆସନ୍ତି, ସେତେବେଳେ ଚେକ୍ କରାଯାଏ ଏବଂ ଯଦି ଏହା ପାସ୍ ହୁଏ ତେବେ ଅଧିବେଶନ ଜାରି ରହିବ। ଏକ ବିଫଳ ଯାଞ୍ଚ ପରେ ସମୟସୀମା ଚୂଡାନ୍ତ ଅଟେ।
- **ମୋଡ୍ ଅନ୍ କରିବା।** ବିଦ୍ୟମାନ OIDC ଅଧିବେଶନ ସମାପ୍ତ କରେ, କାରଣ ସେମାନଙ୍କର କ stored ଣସି ଗଚ୍ଛିତ ସତେଜ ଟୋକେନ୍ ନାହିଁ। ଏହି ବ feature ଶିଷ୍ଟ୍ୟ ବିନା ରିଲିଜ୍ ଦ୍ opened ାରା ଖୋଲାଯାଇଥିବା ଅଧିବେଶନଗୁଡ଼ିକର କ `oidc` ମାର୍କ ନାହିଁ ଏବଂ ପାସୱାର୍ଡ ଅଧିବେଶନ ବ୍ୟତୀତ ସେମାନଙ୍କୁ କୁହାଯାଇପାରିବ ନାହିଁ: ସେଗୁଡ଼ିକ ସାଇନ୍ ଆଉଟ୍, ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ କିମ୍ବା ସମାପ୍ତି ପର୍ଯ୍ୟନ୍ତ ରହିଥାଏ। ଯେତେବେଳେ ଗୋଟିଏ ବ୍ୟବହାରରେ ରଖାଯାଏ, ସ୍ଲାଇଡିଂ ଅଧିବେଶନ ନବୀକରଣ ଏହାର ସମାପ୍ତିକୁ ଆଗକୁ ବ moves ାଇଥାଏ, ଯଦି `DASHBOARD_SESSION_MAX_AGE_HOURS` ଏକ ଛୋଟ ସଂପୂର୍ଣ୍ଣ ସୀମା ସ୍ଥିର କରେ ନାହିଁ। ସେଗୁଡ଼ିକୁ ଥରେ ଶେଷ କରିବାକୁ ପରିଚାଳନା ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ କରନ୍ତୁ। ପାସୱାର୍ଡ ସାଇନ୍-ଇନ୍ ଅକ୍ଷମ ଥିବାବେଳେ ମୋଡ୍ ଅନ୍ କରିବା ମନା କରାଯାଇଥାଏ, କାରଣ ବିଦ୍ୟମାନ OIDC ଅଧିବେଶନ ସମାପ୍ତ ହୁଏ ଏବଂ ପରବର୍ତ୍ତୀ ସାଇନ୍-ଇନ୍ ଏକ ସତେଜ ଟୋକେନ୍ ଫେରସ୍ତ କରୁଥିବା ପ୍ରଦାନକାରୀ ଉପରେ ନିର୍ଭର କରେ।
- **ମୋଡ୍ ବନ୍ଦ କରିବା।** ସମସ୍ତ ଗଚ୍ଛିତ ସତେଜ ଟୋକେନ୍ ବିଲୋପ କରେ। ସାଇନ୍-ଆଉଟ୍, ଏକ ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ ଏବଂ ଏକ ଅଧିବେଶନର ଶେଷ ମଧ୍ୟ ସେଗୁଡ଼ିକୁ ବିଲୋପ କରନ୍ତୁ। ପରବର୍ତ୍ତୀ ଅଧିବେଶନରେ ଲେଖିବା କିମ୍ବା ନିର୍ଦ୍ଧାରିତ କ୍ଲିନଅପ୍ (ପ୍ରତି 6 ଘଣ୍ଟାରେ) ଏକ ମିଆଦ ପୂର୍ଣ୍ଣ ରେକର୍ଡ ଅପସାରିତ ହୁଏ, ଯାହା ପ୍ରଥମେ ଆସେ।
- **`oidcIssuer` କିମ୍ବା `oidcClientId` ପରିବର୍ତ୍ତନ କରିବା।** ସେମାନଙ୍କର ପରବର୍ତ୍ତୀ ଯାଞ୍ଚରେ ପ୍ରଭାବିତ ଅଧିବେଶନ ସମାପ୍ତ କରେ। ଟୋକେନ୍ କେବେବି ନୂତନ ପ୍ରଦାନକାରୀଙ୍କୁ ପଠାଯାଏ ନାହିଁ।
- **ପରିଚାଳନା ପାସୱାର୍ଡ ପରିବର୍ତ୍ତନ କରିବା।** ଏକ OIDC ଅଧିବେଶନରୁ ବ୍ରାଉଜର୍ ମଧ୍ୟ ବାହାରିଥାଏ। ଏହା ପୁଣି ପ୍ରଦାନକାରୀଙ୍କ ମାଧ୍ୟମରେ ସାଇନ୍ ଇନ୍ କରିବାକୁ ପଡିବ।
- **ସାଇନ୍-ଆଉଟ୍ ସ୍ଥାନୀୟ ଅଟେ।** ଏହା ଗଚ୍ଛିତ ଟୋକେନ୍ ଡିଲିଟ୍ କରେ କିନ୍ତୁ ପ୍ରଦାନକାରୀରେ ଏହାକୁ ପ୍ରତ୍ୟାହାର କରେ ନାହିଁ।
- **ନକଲ ସଂରକ୍ଷଣ** ଅନ୍ୟ ଏକ ଗଚ୍ଛିତ ପରିଚୟପତ୍ର ପରି ଏକ ସମ୍ପୂର୍ଣ୍ଣ ଡାଟାବେସ୍ ବ୍ୟାକଅପ୍ ଏନକ୍ରିପ୍ଟ ଟୋକେନ୍ ଧାରଣ କରେ। ଏକ ରପ୍ତାନୀର JSON ଅଂଶ ନୁହେଁ।

#### ବ z କଳ୍ପିକ TOTP ଦୁଇ-ଫ୍ୟାକ୍ଟର୍ ଲଗଇନ୍ (#16619)

ସେଟିଂସମୂହରୁ ନାମଲେଖା → ସୁରକ୍ଷା; ଅପରେଟର୍ ଏହାକୁ (`src/server/auth/dashboardMfa.ts`) ଟର୍ନ୍ ଅନ୍ କରିବା ପର୍ଯ୍ୟନ୍ତ ବନ୍ଦ।

- **ଏହା କଭର୍ କରେ:** ପାସୱାର୍ଡ ଲଗଇନ୍ (`POST /api/auth/login`, ଯାହା ପରେ `POST /api/auth/mfa/verify` ଆବଶ୍ୟକ କରେ) ଏବଂ `omniroute connect` (`POST /api/cli/connect`, ଯାହା କେବଳ ପାସୱାର୍ଡ ବିନିମୟକୁ ପ୍ରତ୍ୟାଖ୍ୟାନ କରେ ଏବଂ କୋଡ୍ କୁ `totp` ଭାବରେ ନେଇଥାଏ)।
- **ଏହା କ’ଣ ଆଚ୍ଛାଦନ କରେ ନାହିଁ:** OIDC / SSO ସାଇନ୍-ଇନ୍ (`/api/auth/oidc/callback`) OmniRoute TOTP ମାଗେ ନାହିଁ। ଏହା ପରିଚୟ ପ୍ରଦାନକାରୀଙ୍କର ନିଜସ୍ୱ ଦ୍ୱିତୀୟ କାରକ ଉପରେ ନିର୍ଭର କରେ, ତେଣୁ OIDC ସକ୍ଷମ ହେଲେ IdP ରେ MFA ବାଧ୍ୟତାମୂଳକ କର।
- **ପୁନରୁଦ୍ଧାର** (ହଜିଯାଇଥିବା ଉପକରଣ, କ recovery ଣସି ପୁନରୁଦ୍ଧାର ସଂକେତ ବାକି ନାହିଁ, କିମ୍ବା ଏକ କାରକ ଯାହା ଆଉ ଯାଞ୍ଚ ହୋଇପାରିବ ନାହିଁ, ଉଦାହରଣ ସ୍ୱରୂପ `STORAGE_ENCRYPTION_KEY` ପରିବର୍ତ୍ତନ ହେବା ପରେ):
  1. `OMNIROUTE_DISABLE_MFA=true` ସହିତ ସର୍ଭରକୁ ପୁନ Rest ଆରମ୍ଭ କରନ୍ତୁ।
  2. ହୋଷ୍ଟ ନିଜେ (ଲୁପବ୍ୟାକ୍ ସାଥି ଏବଂ ଲୁପ୍ ବ୍ୟାକ୍ `Host`, ଯେପରିକି `http://localhost:20128`), ପାସୱାର୍ଡ ସହିତ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ। ଦ୍ୱିତୀୟ କାରକ କେବଳ ସେହି ଉତ୍ପତ୍ତି ପାଇଁ ଏଡ଼ାଇ ଦିଆଯାଏ; ଅନ୍ୟ ସମସ୍ତ ଉତ୍ପତ୍ତି ତଥାପି କୋଡ୍ ଆବଶ୍ୟକ କରେ।
  3. ସେଟିଂସମୂହରେ → ସୁରକ୍ଷା → ଅକ୍ଷମ କରନ୍ତୁ, ପାସୱାର୍ଡ ପ୍ରବେଶ କରନ୍ତୁ ଏବଂ କୋଡ୍ ଖାଲି ରଖନ୍ତୁ। `POST /api/auth/mfa/disable` କେବଳ `code` ବିନା ଏକ ଶରୀର ଗ୍ରହଣ କରେ ଯେତେବେଳେ ଭେରିଏବଲ୍ ସେଟ୍ ହୁଏ ଏବଂ ଅନୁରୋଧ ହୋଷ୍ଟରୁ ଆସେ। ଏହା ତଥାପି ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ଏବଂ ସାମ୍ପ୍ରତିକ ପାସୱାର୍ଡ ଆବଶ୍ୟକ କରେ, ଏବଂ `secondFactor: "recovery_switch"` ସହିତ `auth.mfa.disabled` ଭାବରେ ଅଡିଟ୍ କରାଯାଏ।
  4. `OMNIROUTE_DISABLE_MFA` ସେଟ୍ କରନ୍ତୁ, ପୁନ art ଆରମ୍ଭ କରନ୍ତୁ ଏବଂ ଆବଶ୍ୟକ ହେଲେ ପୁନର୍ବାର ନାମ ଲେଖାନ୍ତୁ।

## ମାର୍ଗ ଶ୍ରେଣୀଗୁଡିକ।

`src/server/authz/types.ts` ତିନୋଟି ଶ୍ରେଣୀକୁ ବ୍ୟାଖ୍ୟା କରେ; ଯେକ any ଣସି ମାର୍ଗ ଯାହା ନିର୍ଦ୍ଦିଷ୍ଟ ଭାବରେ ବର୍ଗୀକୃତ ହୋଇପାରିବ ନାହିଁ `MANAGEMENT` କୁ ଫେରିଯାଏ।

| କ୍ଲାସ୍         | ବର୍ଣ୍ଣନା                                                                                                                                           | Auth ଆବଶ୍ୟକ।                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `PUBLIC`     | ସ୍ପଷ୍ଟ ଭାବରେ ସୁରକ୍ଷିତ ମାର୍ଗ — ଲଗଇନ୍, ଲଗଆଉଟ୍, ସ୍ଥିତି, ସ୍ୱାସ୍ଥ୍ୟ, ଅନ୍ବୋର୍ଡିଂ ବୁଟ୍ ଷ୍ଟ୍ରାପ୍।                                                                              | କିଛି ନୁହେଁ।                                                                |
| `CLIENT_API` | ମଡେଲ୍-ସର୍ଭିସିଂ ଏଣ୍ଡପଏଣ୍ଟଗୁଡିକ — `/api/v1/*`, `/api/v1beta/*`, ପ୍ଲସ୍ ଛଦ୍ମନାମ `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`। | ପ୍ରଭାବଶାଳୀ `REQUIRE_API_KEY` feature ଶିଷ୍ଟ୍ୟ ପତାକା ସକ୍ଷମ ହେଲେ ଧାରଣକାରୀ ଚାବି। |
| `MANAGEMENT` | ଡ୍ୟାସବୋର୍ଡ ପୃଷ୍ଠାଗୁଡ଼ିକ, ସେଟିଂସମୂହ, ପ୍ରଦାନକାରୀ, କି, ଆଡମିନି ଏବଂ ଡାଇଗ୍ନୋଷ୍ଟିକ୍ ଏଣ୍ଡପଏଣ୍ଟ।                                                                             | `manage` ପରିସର ସହିତ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ OR ଧାରକ।                             |

କିଛି `MANAGEMENT` କାର୍ଯ୍ୟଗୁଡ଼ିକ ହେଉଛି।** କେବଳ ଅପରେଟର୍।** : ଏକ `manage` କି ଯଥେଷ୍ଟ ନୁହେଁ। ଗଚ୍ଛିତ ପରିଚୟପତ୍ର (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`) ରପ୍ତାନି କରିବା, ଲାଇଭ ଡାଟା ଉପରେ`POST /api/db-backups/import` ( `dryRun=true`, `POST /api/db-backups` ପୁନ id ପୁନ id ସ୍ଥାପନ, `POST /api/settings/import-json` ଅନ୍ତର୍ଭୂକ୍ତ କରି), ପୁନ restore ସ୍ଥାପନ ପଏଣ୍ଟଗୁଡ଼ିକୁ ନଷ୍ଟ କରିବା (`DELETE /api/db-backups` କ୍ଲିନଅପ୍, ଏବଂ `PATCH /api/db-backups` କାରଣ ପ୍ରତ୍ୟେକ ବ୍ୟାକଅପ୍ ପରେ ସ୍ୱୟଂଚାଳିତ ଛେଦନକୁ ଡ୍ରାଇଭ୍ କରିଥାଏ) ଏକ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ, କିମ୍ବା ସ୍ଥାନୀୟ CLI ବିଷୟ ଆବଶ୍ୟକ କରେ। ଏକ ସିଙ୍କ ଟୋକେନ୍ (`POST /api/sync/tokens`) ପ୍ରଦାନ କରିବା ଏବଂ ଏକ `admin` CLI ଆକସେସ୍ ଟୋକେନ୍ (`POST /api/cli/tokens`) ମେଣ୍ଟ କରିବା ପ୍ରତ୍ୟେକ ଲଗଇନ୍ ମୋଡ୍ ରେ ଏକ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ କିମ୍ବା ସ୍ଥାନୀୟ CLI ବିଷୟ ଆବଶ୍ୟକ କରେ। ଯେକ scope ଣସି ପରିସରର API କି ଏବଂ `oma_` ଆକ୍ସେସ୍ ଟୋକେନ୍ ଅପରେଟର ପରିଚୟପତ୍ର ନୁହେଁ: ଯେତେବେଳେ ବି ଆବଶ୍ୟକ ହୁଏ ସେମାନେ `403` ପାଆନ୍ତି। ଚେକ୍ `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) ରେ ରୁହେ। ଲଗଇନ୍ ସେଟିଂସମୂହକୁ ପରିବର୍ତ୍ତନ କରିବା କେବଳ ଅପରେଟର୍ ଅଟେ: `POST /api/settings/require-login` (ମ୍ୟାନେଜମେଣ୍ଟ ପାସୱାର୍ଡ ସେଟ୍ କରନ୍ତୁ / `requireLogin` ଟୋଗଲ୍ କରନ୍ତୁ) କେବଳ ସେହି ପରିଚୟପତ୍ର ଗ୍ରହଣ କରେ — ପ୍ରଥମ ଚାଲୁଥିବା ବୁଟ୍ ଷ୍ଟ୍ରାପ୍ ୱିଣ୍ଡୋ (ଏପର୍ଯ୍ୟନ୍ତ କ password ଣସି ପାସୱାର୍ଡ) ଅପରିବର୍ତ୍ତିତ ନୁହେଁ — ଏବଂ ଏକ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ନିଶ୍ଚିତ ଭାବରେ `currentPassword` ପଠାଇବା ଉଚିତ କିମ୍ବା `settings.update_failed` ଅଡିଟ୍ ହେବାବେଳେ (`403` ) ସ୍ଥାନୀୟ CLI ଏବଂ ଲଗଇନ୍ ଅକ୍ଷମ ଥିବା ଏକ ଉଦାହରଣ ପୁନରୁଦ୍ଧାର ପଥ ରଖେ ଏବଂ ଏହା ବିନା ପାସୱାର୍ଡ ସେଟ୍ କରିପାରେ, ଯେହେତୁ ଉଭୟ ଡାଟା ଡିରେକ୍ଟୋରୀର ମାଲିକ ସହିତ ବନ୍ଧା।

ଏକ ନୂତନ ପାସୱାର୍ଡ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ଏବଂ ଏହା ପୂର୍ବରୁ ଦିଆଯାଇଥିବା ସିଙ୍କ ଟୋକେନ୍ ସମାପ୍ତ କରେ। ଏକ ପୁରାତନ ବ୍ୟାକଅପ୍ ପୁନରୁଦ୍ଧାର କରିବା ପାସୱାର୍ଡ, ଅଧିବେଶନ ଏବଂ ସିଙ୍କ ଟୋକେନ୍ଗୁଡ଼ିକୁ ଫେରାଇ ଆଣିଥାଏ ଯେତେବେଳେ ଏହା ତିଆରି ହୋଇଥିଲା।

## ପାଇପଲାଇନ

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

ବିଶ୍ୱସ୍ତ ଆଭ୍ୟନ୍ତରୀଣ ଶୀର୍ଷଲେଖଗୁଡ଼ିକ ( `src/server/authz/headers.ts` ରେ ବ୍ୟାଖ୍ୟା କରାଯାଇଛି)।** ଆସୁଥିବା ଅନୁରୋଧରୁ ଛଡ଼ାଯାଇଛି।** ବର୍ଗୀକରଣ ପୂର୍ବରୁ — ଗ୍ରାହକମାନେ ଏକ ବିଷୟର ଛଦ୍ମନାମ କରିବାକୁ `x-omniroute-auth-*` ପୂର୍ବ-ଜନସଂଖ୍ୟା କରିପାରିବେ ନାହିଁ।

### ନୀତି ଚୁକ୍ତି

ପ୍ରତ୍ୟେକ ରୁଟ୍ ଶ୍ରେଣୀର `src/server/authz/policies/` ରେ ଏକ ନୀତି ଅଛି:

- **`publicPolicy`** (`policies/public.ts`) — ସର୍ବଦା `allow({ kind: "anonymous", id: "anonymous" })` ଫେରସ୍ତ କରେ।
- **`clientApiPolicy`** (`policies/clientApi.ts`) — ନିର୍ବାହକାରୀ, `validateApiKey()` ମାଧ୍ୟମରେ ବ valid ଧ କରେ। ପ୍ରଭାବଶାଳୀ `REQUIRE_API_KEY` feature ଶିଷ୍ଟ୍ୟ ପତାକା ଅକ୍ଷମ ହେଲେ ହିଁ ଅଜ୍ଞାତ ହୋଇଯାଏ। ପ୍ରଭାବଶାଳୀ ପତାକା `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) ମାଧ୍ୟମରେ ସମାଧାନ ହୋଇଛି ତେଣୁ ଡ୍ୟାସବୋର୍ଡ ବ ature ଶିଷ୍ଟ୍ୟ ଫ୍ଲାଗ ଏବଂ ପରିବେଶ ଭେରିଏବଲ୍ `/api/v1/*`, `/api/v1beta/*`, ଏବଂ ଛଦ୍ମନାମକୁ କ୍ରମାଗତ ଭାବରେ ପରିଚାଳନା କରେ। ସମାଧାନକାରୀ ବିଫଳତା ବନ୍ଦ ହୋଇଯାଏ। କ୍ଲାଏଣ୍ଟ API ରୁଟରେ ଡ୍ୟାସବୋର୍ଡ-ଅଧିବେଶନ ଅନୁରୋଧକୁ ଅନୁମତି ଦେଇଥାଏ ( `/api/v1/models` ଅନ୍ତର୍ଭୂକ୍ତ କରି, ଡ୍ୟାସବୋର୍ଡ ମଡେଲ କାଟାଲଗ୍ ଦ୍ୱାରା ବ୍ୟବହୃତ)। ଯେତେବେଳେ ଏଣ୍ଟ୍ରା ID SSO ସକ୍ଷମ ହୁଏ, ଏକ ବିୟର ଯାହାକି ଗଠନମୂଳକ ଭାବରେ ଏକ ଏଣ୍ଟ୍ରା ଟୋକେନ୍ (ତିନୋଟି ଆଧାର 64url ସେଗମେଣ୍ଟ, `RS*` alg, `kid`) SSO ଶାଖା ଦ୍ୱାରା ପରିଚାଳିତ ହୋଇଥାଏ।** ପୂର୍ବରୁ** `validateApiKey()` — ଷ୍ଟାଟିକ୍ API କିଗୁଡ଼ିକ ପ୍ରଭାବିତ ନୁହେଁ। [Entra ID SSO](../security/ENTRA_SSO.md) ଦେଖନ୍ତୁ।
- **`managementPolicy`** (`policies/management.ts`) — ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ, ଆଭ୍ୟନ୍ତରୀଣ ମଡେଲ-ସିଙ୍କ ଅନୁରୋଧ ( `/api/providers/[name]/(sync-models|models)` ସହିତ ମେଳ) ଗ୍ରହଣ କରେ, କିମ୍ବା ଯଦି `isAuthRequired()` ମିଥ୍ୟା ଫେରସ୍ତ କରେ ତେବେ ସଂପୂର୍ଣ୍ଣ ଛାଡିଦିଏ। 403 (`AUTH_001`) ଫେରସ୍ତ କରେ ଯେତେବେଳେ ଏକ ବିୟର ଟୋକନ୍ ଉପସ୍ଥିତ କିନ୍ତୁ ଅବ alid ଧ, 401 ଅନ୍ୟଥା। ଯେକ any ଣସି auth ଶାଖା — [ରୁଟ୍ ଗାର୍ଡ ଟାୟର୍](../security/ROUTE_GUARD_TIERS.md) ଦେଖିବା ପୂର୍ବରୁ ରୁଟ୍-ଗାର୍ଡ ସ୍ତରଗୁଡିକ (LOCAL_ONLY / ALWAYS_PROTECTED) କୁ ମଧ୍ୟ କାର୍ଯ୍ୟକାରୀ କରିଥାଏ। `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ରେ LOCAL_ONLY ପଥ (ଆଜି: `/api/mcp/`) ଅଣ-ଲୁପବ୍ୟାକ୍ ରୁ ପ୍ରବେଶ କରାଯାଇପାରେ ଯେତେବେଳେ ବିୟର ଚାବି `manage`/`admin` ପରିସର କିମ୍ବା ସଂକୀର୍ଣ୍ଣ `mcp:connect` ପରିସର (`hasMcpConnectOrManageScope`), କିମ୍ବା ଏକ ପ୍ରାମାଣିକ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ସହିତ; ଅନ୍ୟ ସମସ୍ତ LOCAL_ONLY ପଥଗୁଡିକ ପରିସରକୁ ଖାତିର ନକରି କଠୋର-ଲୁପବ୍ୟାକ୍ ରହିଥାଏ।

ଏକ ସଫଳ ନୀତି `AuthSubject` ସହିତ `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` ଫେରସ୍ତ କରେ। ଡାଉନ୍ଷ୍ଟ୍ରିମ୍ ହ୍ୟାଣ୍ଡେଲର୍ମାନେ auth ତର୍କକୁ ପୁନ running ଚଲାଇବା ପରିବର୍ତ୍ତେ `src/server/authz/assertAuth.ts` ରେ `assertAuth(request, "CLIENT_API")` ମାଧ୍ୟମରେ ପ read ିପାରିବେ।

## ସର୍ବସାଧାରଣ ମାର୍ଗ ତାଲିକା।

`src/shared/constants/publicApiRoutes.ts` ହେଉଛି ସ୍ପଷ୍ଟ ଅନୁମତି ତାଲିକା:

ତାଲିକା ଦ୍ୱାରା ବିଭକ୍ତ।** ଆକୃତି।** , ଏବଂ ବିଭାଜନ ହେଉଛି ଭାର ଧାରଣକାରୀ (GHSA-74g9-q8f6-793h): ଏକ ଉପସର୍ଗ `startsWith()` ସହିତ ମେଳ ହୋଇଛି, ତେଣୁ ଏହା ଏହାର ଅଗ୍ରଣୀ ଅକ୍ଷରଗୁଡ଼ିକୁ ଅଂଶୀଦାର କରୁଥିବା ପ୍ରତ୍ୟେକ ସଂଲଗ୍ନ ପଥ ସହିତ ମଧ୍ୟ ମେଳ ଖାଉଛି। `/api/usage/om-usage` ଏକ ଉପସର୍ଗ ଭାବରେ `/api/usage/om-usage<anything>` PUBLIC ଚିହ୍ନିତ ହୋଇଛି, ଏବଂ ପରବର୍ତ୍ତୀ ସମାଧାନ କରେ ଯେ `/api/usage/[connectionId]` — କୁ ଏକ ହ୍ୟାଣ୍ଡେଲର୍ ନିଜର କ aut ଣସି auth ବିନା।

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

କେବଳ ପଠନ ମାର୍ଗଗୁଡ଼ିକ ସର୍ବସାଧାରଣ ଅଟେ।** କେବଳ** ସୁରକ୍ଷିତ ପଦ୍ଧତି ପାଇଁ। ଟିପନ୍ତୁ: `classifyRoute()` `/api/v1/*` ଏବଂ `/api/v1beta/*` PUBLIC fall-through — ରୁ ବାଦ ଦେଇଥାଏ ଯାହା ସର୍ବଦା `CLIENT_API` ଅଟେ ତେଣୁ ବିୟର-କି ନୀତି ପ୍ରଯୁଜ୍ୟ।

## ଏକ ନୂତନ ରୁଟ୍ ଯୋଡ଼ିବା

### ପ୍ୟାଟର୍ନ 1 — ସାର୍ବଜନୀନ କ୍ଲାଏଣ୍ଟ API ଏଣ୍ଡପଏଣ୍ଟ (Bearer-ପ୍ରମାଣୀକରଣ)

`/api/v1/` ଏବଂ `/api/v1beta/` ଅଧୀନରେ ଥିବା ରୁଟ୍ଗୁଡ଼ିକୁ ସ୍ୱୟଂଚାଳିତ ଭାବରେ `CLIENT_API` ଭାବେ ବର୍ଗୀକୃତ କରାଯାଏ। ମିଡଲ୍ୱେର୍ Bearer ଯାଞ୍ଚକୁ ବାଧ୍ୟତାମୂଳକ କରେ; ରୁଟ୍ ହ୍ୟାଣ୍ଡଲର୍ଗୁଡ଼ିକୁ ଏହା ପୁନର୍ବାର କରିବାର ଆବଶ୍ୟକତା ନାହିଁ, କିନ୍ତୁ ଉପଯୋଗୀ ହେଲେ ସବ୍ଜେକ୍ଟକୁ ପଢ଼ିପାରିବେ।

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... ହ୍ୟାଣ୍ଡଲର୍ ତର୍କ
}
```

### ପ୍ୟାଟର୍ନ 2 — ପରିଚାଳନା ଏଣ୍ଡପଏଣ୍ଟ (ସେସନ୍ କିମ୍ବା Bearer + manage)

`src/lib/api/requireManagementAuth.ts`ରୁ `requireManagementAuth()` ବ୍ୟବହାର କରନ୍ତୁ:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... ହ୍ୟାଣ୍ଡଲର୍ ତର୍କ
}
```

ସଫଳ ହେଲେ `requireManagementAuth()` `null` ଫେରାଏ, ନଚେତ୍ ଏକ JSON ତ୍ରୁଟି `Response` ଫେରାଏ:

- 401 `AUTH_001` "ପ୍ରମାଣୀକରଣ ଆବଶ୍ୟକ" — ଆଦୌ କୌଣସି ପରିଚୟପତ୍ର ନାହିଁ
- 403 — ଅବୈଧ Bearer **କିମ୍ବା** Bearer ଉପସ୍ଥିତ ଅଛି, କିନ୍ତୁ କୀ ପାଖରେ `manage` / `admin` ସ୍କୋପ୍ ନାହିଁ

`"manage"` କିମ୍ବା `"admin"` ପାଇଁ `hasManageScope(scopes)` true ଫେରାଏ।

### ପ୍ୟାଟର୍ନ 3 — ସାର୍ବଜନୀନ ଅନୁମୋଦିତ ତାଲିକାରେ ଯୋଡ଼ିବା

ସୁବିଧା ଅନୁସାରେ ନୁହେଁ, ଆକୃତି ଅନୁସାରେ ସେଟ୍ ବାଛନ୍ତୁ। ଗୋଟିଏ ରୁଟ୍ `PUBLIC_API_ROUTES_EXACT`ରେ ଯାଏ (କିମ୍ବା କେବଳ-GET ପାଇଁ `PUBLIC_READONLY_CORS_API_ROUTES`ରେ); କେବଳ ଏକ ପ୍ରକୃତ ଉପବୃକ୍ଷ `PUBLIC_API_ROUTE_PREFIXES`ରେ ଯାଏ, ଏବଂ ଏହା **`/`ରେ ଶେଷ ହେବା ଆବଶ୍ୟକ**। ଉପସର୍ଗ ତାଲିକାରେ ଗୋଟିଏ ଏକକ ରୁଟ୍ ରଖିବା ଦ୍ୱାରା ଏହାର ପ୍ରାରମ୍ଭିକ ଅକ୍ଷରଗୁଡ଼ିକ ସମାନ ଥିବା ପ୍ରତ୍ୟେକ ସଂଲଗ୍ନ ପଥ ମଧ୍ୟ ସାର୍ବଜନୀନ ହୋଇଯାଏ — ଏଥିରେ ପରେ ଯୋଡ଼ାଯାଇଥିବା ଡାଇନାମିକ୍-ସେଗମେଣ୍ଟ ସହୋଦର ରୁଟ୍ଗୁଡ଼ିକ ମଧ୍ୟ ଅନ୍ତର୍ଭୁକ୍ତ (GHSA-74g9-q8f6-793h)। `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` ଏବଂ `tests/unit/authz/classify.test.ts`ରେ ଥିବା ୟୁନିଟ୍ ପରୀକ୍ଷାଗୁଡ଼ିକୁ ଅଦ୍ୟତନ କରନ୍ତୁ।

## ପରିସର

ତିନୋଟି ନାମ ସ୍ଥାନ ପ୍ରତ୍ୟେକ ଚେକର୍ କେବଳ ନିଜର ଷ୍ଟ୍ରିଙ୍ଗ୍ ପ read ନ୍ତି। `manage` କାହିଁକି `read:compression` ପାଇଁ `scopeMatches` ବିଫଳ ହୁଏ ଏବଂ କାହିଁକି `read` ଆକ୍ସେସ୍ ଟୋକେନ୍ `PATCH /api/keys/{id}` କରିପାରିବ ନାହିଁ, ପାର୍ଶ୍ୱରେ, [ତିନୋଟି ପରିସର ନାମ ସ୍ଥାନ](../frameworks/MCP-SERVER.md#three-scope-namespaces) ଅଟେ।

API କିଗୁଡ଼ିକ ଏକ `scopes` ଆରେ ଧାରଣ କରିଥାଏ ( `api_keys.scopes` ରେ JSON ଭାବରେ ଗଚ୍ଛିତ, `src/lib/db/apiKeys.ts` ଦେଖନ୍ତୁ)।

### ପରିଚାଳନା ପରିସର

- `manage` / `admin` — `hasManageScope`। ପରିଚାଳନା API ମାର୍ଗଗୁଡିକ ପାଇଁ ଧାରଣକାରୀ ପ୍ରବେଶ।
- `mcp:connect`, `self:usage`, `self:account-quota`, ଏବଂ `policy:bypass-provider-quota` ହେଉଛି ଯୋଗୀ ସଠିକ୍ ମେଳକ ପରିସର। ସେମାନେ `MANAGEMENT_API_KEY_SCOPES` ବାହାରେ ବସନ୍ତି। `mcp:connect` କେବଳ `/api/mcp/` non-loopback carve-out ଖୋଲିବ।

### MCP ଟୁଲ୍ ସ୍କୋପ୍।

କାଟାଲଗ୍ ଏବଂ ମେଳଣ ନିୟମ (ସମାନ ଷ୍ଟ୍ରିଙ୍ଗ୍, କିମ୍ବା `*` ରେ ସମାପ୍ତ ଏକ ମଞ୍ଜୁର ପରିସର): [MCP ଟୁଲ୍ ସ୍କୋପ୍](../frameworks/MCP-SERVER.md#mcp-tool-scopes)। `src/shared/constants/mcpScopes.ts` ରେ `MCP_SCOPE_LIST` ହେଉଛି ମୂଳ ଟାଇପ୍ ହୋଇଥିବା ସବ୍ସେଟ୍, ସେହି ପୂର୍ଣ୍ଣ କାଟାଲଗ୍ ନୁହେଁ। `resolveCallerScopeContext()` MCP auth ସୂଚନା, ମେଟାଡାଟା ଅନୁରୋଧ, କିମ୍ବା `OMNIROUTE_MCP_SCOPES` ରୁ ସ୍କୋପ୍ ସମାଧାନ କରିବା ପରେ `open-sse/mcp-server/scopeEnforcement.ts` ରେ ଏନଫୋର୍ସମେଣ୍ଟ ଚାଲିଥାଏ। `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ଏହାକୁ ସର୍ବଭାରତୀୟ ସ୍ତରରେ ଟର୍ନ୍ କରେ (ଡିଫଲ୍ଟ `false`), କିନ୍ତୁ ଏହା ସର୍ବଦା ଏକ HTTP/SSE କଲ୍ ପାଇଁ ବାଧ୍ୟତାମୂଳକ ହୋଇଥାଏ ଯାହାର API ଚାବିରେ `manage`/`admin` ଅଭାବ ଥାଏ ( `open-sse/mcp-server/scopeEnforcement.ts` ରେ `shouldForceScopeEnforcement()` ଦେଖନ୍ତୁ), ପତାକାକୁ ଖାତିର ନକରି।

### ଆକ୍ସେସ୍-ଟୋକନ୍ ସ୍କୋପ୍।

`oma_live_…` ଟୋକେନ୍ ଉପରେ`read` / `write` / `admin`, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) ଦ୍ୱାରା ସ୍ଥାନିତ। ଏହି ମାନ୍ୟତା କେବଳ ଆକ୍ସେସ୍-ଟୋକେନ୍ ପ୍ରମାଣପତ୍ର ପାଇଁ ପ୍ରଯୁଜ୍ୟ। [ପରିଚାଳନା ପ୍ରାମାଣିକିକରଣ](../guides/MANAGEMENT-AUTH.md) ଦେଖନ୍ତୁ।

## Auth ଟୋଗଲ୍ ଆବଶ୍ୟକ।

`src/shared/utils/apiAuth.ts` ରେ`isAuthRequired()` ସ୍ଥିର କରେ କି ନାହିଁ।** ଯେକ any ଣସି** ଏକ ଅନୁରୋଧ ପାଇଁ auth ବାଧ୍ୟତାମୂଳକ:

- `settings.requireLogin === false` → auth ସର୍ବଦା ସୁରକ୍ଷିତ ସ୍ତର ( [ରୁଟ୍ ଗାର୍ଡ ଟାୟର୍ସ](../security/ROUTE_GUARD_TIERS.md) ଦେଖନ୍ତୁ) ଏବଂ କଲ୍ ଗ୍ରହଣ କରୁଥିବା ଏକ ପ୍ରମାଣପତ୍ର ବ୍ୟତୀତ, ସର୍ବଭାରତୀୟ ସ୍ତରରେ ଅକ୍ଷମ ହୋଇଛି, ଯାହାକି ଲଗ୍ ଇନ୍ ସହିତ ସମାନ ପ୍ରମାଣପତ୍ର ଆବଶ୍ୟକ କରେ: ସିଙ୍କ ଟୋକେନ୍ ପ୍ରଦାନ, CLI ଆକ୍ସେସ୍ ଟୋକେନ୍ଗୁଡ଼ିକୁ ମେଣ୍ଟ କରିବା, କିମ୍ବା `manage`/`admin` ପରିସର ସହିତ ଏକ API ଚାବି ସୃଷ୍ଟି କରିବା। `src/lib/api/requireManagementAuth.ts` ରେ`requireCredentialForManagementScopedKey()` ) ସୂଚନା-କେବଳ ଚାବିଗୁଡ଼ିକ ଖୋଲା ରହିଥାଏ। ଏକ ସଂରକ୍ଷିତ ବ feature ଶିଷ୍ଟ୍ୟ ପତାକା ଲେଖିବା (`REQUIRE_API_KEY`, ଅନ୍ୟାନ୍ୟ ସୁରକ୍ଷା ପତାକା, ଏବଂ ବ [q ଶିଷ୍ଟ୍ୟ ଫ୍ଲାଗରେ](../reference/FEATURE_FLAGS.md#rest-api) ତାଲିକାଭୁକ୍ତ SSRF / TLS / MCP- ପରିସର / ସ୍ୟାଣ୍ଡବକ୍ସ ଫ୍ଲାଗ୍) ଏବଂ PII ମାସ୍କିଂ ସେଟିଂସମୂହ (`PUT /api/settings/pii`) ସଂରକ୍ଷଣ କରିବା ମଧ୍ୟ ଏକ ପ୍ରମାଣପତ୍ରର ଆବଶ୍ୟକତା ରଖେ।
- କ password ଣସି ପାସୱାର୍ଡ ବିନ୍ୟାସ ହୋଇନାହିଁ।** ଏବଂ** କ z `INITIAL_PASSWORD` env var → ବୁଟ୍ ଷ୍ଟ୍ରାପ୍ ମୋଡ୍ ଅନ୍ବୋର୍ଡିଂ ୱିଜାର୍ଡ ଏବଂ ଲୁପ୍ ବ୍ୟାକ୍ ଅନୁରୋଧକୁ ଅନୁମତି ଦିଏ, କିନ୍ତୁ ଉନ୍ମୋଚିତ ନେଟୱାର୍କ ଅନୁରୋଧଗୁଡ଼ିକ ତଥାପି ପ୍ରମାଣପତ୍ର ଆବଶ୍ୟକ କରେ। ବ୍ୟତିକ୍ରମ: ଏକ ସଂରକ୍ଷିତ ବ feature ଶିଷ୍ଟ୍ୟ ପତାକା ଲେଖିବା ଏବଂ PII ମାସ୍କିଂ ସେଟିଂସମୂହ (`PUT /api/settings/pii`) କୁ ଲୁପବ୍ୟାକ୍ ଠାରୁ ମଧ୍ୟ ଏକ ପ୍ରମାଣପତ୍ର ଆବଶ୍ୟକ କରେ, ତେଣୁ ନିଜେ ଲୁପ୍ ବ୍ୟାକ୍ ଯଥେଷ୍ଟ ନୁହେଁ।
- ଯେକ Any ଣସି DB ତ୍ରୁଟି → ବନ୍ଦ ହୋଇଯାଏ (ସୁରକ୍ଷିତ-ବାଇ-ଡିଫଲ୍ଟ)।

କ୍ଲାଏଣ୍ଟ API କି ପ୍ରୟୋଗ `src/shared/utils/featureFlags.ts` ରେ `isRequireApiKeyEnabled()` ବ୍ୟବହାର କରେ, ସିଧାସଳଖ `process.env.REQUIRE_API_KEY` ପଠନ ନୁହେଁ। ନିୟୋଜିତ ଉଦାହରଣଗୁଡିକ ପାଇଁ ଏହା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ: ଡ୍ୟାସବୋର୍ଡରେ `REQUIRE_API_KEY` ଟୋଗଲ୍ କରିବା → ବ ature ଶିଷ୍ଟ୍ୟ ଫ୍ଲାଗଗୁଡିକ ଏକ DB ଓଭରଡାଇଡ୍ ଗଚ୍ଛିତ କରେ ଏବଂ ତୁରନ୍ତ `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, ଏବଂ ଅନ୍ୟ କ୍ଲାଏଣ୍ଟ- API auth ଯାଞ୍ଚଗୁଡ଼ିକୁ ଏହି ହେଲପର ଅଂଶୀଦାର କରିଥାଏ। ଯଦି ବ feature ଶିଷ୍ଟ୍ୟ ଫ୍ଲାଗ୍ ଷ୍ଟୋର୍ ପ read ିହେବ ନାହିଁ, କ୍ଲାଏଣ୍ଟ API auth ବନ୍ଦ ହୋଇଯାଏ ଏବଂ ଏକ ଚାବି ଆବଶ୍ୟକ କରେ।

## ବ୍ରେକିଂ ପରିବର୍ତ୍ତନ — v3.8.0

`/api/v1/agents/tasks/*` ଏବଂ `/api/resilience/model-cooldowns` ଏଣ୍ଡପଏଣ୍ଟଗୁଡ଼ିକ ପାଇଁ **ବର୍ତ୍ତମାନ ପରିଚାଳନା ପ୍ରମାଣୀକରଣ ଆବଶ୍ୟକ** (commit `588a0333`)। ପୂର୍ବରୁ `manage` ସ୍କୋପ୍ ବିନା ଏକ ସାଧାରଣ API କୀ ପଠାଉଥିବା କ୍ଲାଏଣ୍ଟଗୁଡ଼ିକ `403` ପାଇବେ। ମାଇଗ୍ରେସନ୍: API Keys ଡ୍ୟାସ୍ବୋର୍ଡ୍ରେ କୀକୁ `manage` ସ୍କୋପ୍ ଦିଅନ୍ତୁ, କିମ୍ବା ଏକ ଲଗ୍ଇନ୍ ହୋଇଥିବା ଡ୍ୟାସ୍ବୋର୍ଡ୍ ସେସନ୍ ବ୍ୟବହାର କରନ୍ତୁ।

## ଆଚରଣ ପରିବର୍ତ୍ତନ — v3.8.2

`/api/mcp/*` (ରିମୋଟ୍ MCP ସର୍ଭର୍) ଏବେ ମଧ୍ୟ ଡିଫଲ୍ଟ ଭାବେ LOCAL_ONLY ଅଟେ, କିନ୍ତୁ `Authorization: Bearer <api-key>` ହେଡର୍ରେ `manage` ସ୍କୋପ୍ ଥିଲେ ଏହା ବର୍ତ୍ତମାନ ଅଣ-ଲୁପ୍ବ୍ୟାକ୍ ଅନୁରୋଧଗୁଡ଼ିକୁ ଗ୍ରହଣ କରେ। ଏହି ବିଶେଷ ଛାଡ଼ `src/server/authz/routeGuard.ts`ରେ ଥିବା `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ମାଧ୍ୟମରେ ପ୍ରତ୍ୟେକ ପଥ ପାଇଁ ସ୍ପଷ୍ଟ ଭାବେ ନିୟନ୍ତ୍ରିତ; ସମାନ ସ୍ତରର LOCAL_ONLY ପ୍ରିଫିକ୍ସ `/api/cli-tools/runtime/*`କୁ ଉଦ୍ଦେଶ୍ୟମୂଳକ ଭାବେ ବାଇପାସ୍ଯୋଗ୍ୟ କରାଯାଇନାହିଁ, କାରଣ ଏହା ଇଚ୍ଛାମୁତାବକ ସବ୍ପ୍ରୋସେସ୍ଗୁଡ଼ିକୁ ସୃଷ୍ଟି କରିପାରେ। ଅଣ-ଲୁପ୍ବ୍ୟାକ୍ରୁ `/api/mcp/*`କୁ ଆସୁଥିବା ଅଜ୍ଞାତ ଅନୁରୋଧଗୁଡ଼ିକ `403 LOCAL_ONLY` ଫେରାଇବା ଜାରି ରଖେ — ଯେକୌଣସି ନୂତନ LOCAL_ONLY ପଥ ପାଇଁ ଡିଫଲ୍ଟ ନୀତି କଠୋର-ଲୁପ୍ବ୍ୟାକ୍ ହୋଇ ରହେ। [ରୁଟ୍ ଗାର୍ଡ୍ ସ୍ତରଗୁଡ଼ିକ](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) ଦେଖନ୍ତୁ।

## ପରୀକ୍ଷଣ

- ୟୁନିଟ୍ ପରୀକ୍ଷଣଗୁଡ଼ିକ: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`।
- ସାର୍ବଜନୀନ ଅନୁମୋଦିତ ତାଲିକା: `tests/unit/public-api-routes.test.ts`।
- କେନ୍ଦ୍ରିତ ଭାବେ ଚଲାନ୍ତୁ: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`।

## ତ୍ରୁଟି ନିବାରଣ

ପାଇପଲାଇନ ସର୍ବଦା ପ୍ରତିକ୍ରିୟାଗୁଡ଼ିକୁ ଷ୍ଟାମ୍ପ କରିଥାଏ:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

ପ୍ରାମାଣିକ ଅନୁରୋଧ ପାଇଁ ଅପଷ୍ଟ୍ରିମ୍ (ହ୍ୟାଣ୍ଡେଲର୍-ସାଇଡ୍) ଅନୁରୋଧ ହେଡର୍ ଗୁଡିକ ମଧ୍ୟ ଅନ୍ତର୍ଭୁକ୍ତ କରେ:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

ହ୍ୟାଣ୍ଡଲର୍ ଭିତରେ `assertAuth(req, expectedClass)` ବ୍ୟବହାର କରନ୍ତୁ — ଏହା `AuthzAssertionError` `AUTHZ_NOT_INITIALIZED` ସହିତ ଫୋପାଡିଥାଏ ଯଦି ମଧ୍ୟମ ସଫ୍ଟୱେର୍ ବାଇପାସ୍ ହୋଇଥଲା (ପରୀକ୍ଷଣରେ ବିନ୍ୟାସକରଣ ରିଗ୍ରେସନ୍ ଧରିବାରେ ସାହାଯ୍ୟକାରୀ) \|

## ଏହା ମଧ୍ୟ ଦେଖନ୍ତୁ

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ପ୍ରତି ଏଣ୍ଡପଏଣ୍ଟ ପାଇଁ ଅଥ୍ ମାର୍କର୍
- [COMPLIANCE.md](../security/COMPLIANCE.md) — ଅଥ୍ ଇଭେଣ୍ଟଗୁଡ଼ିକ ପାଇଁ ଅଡିଟ୍ ଲଗ୍
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — ତିନୋଟି ସ୍କୋପ୍ ନେମସ୍ପେସ୍ ଏବଂ MCP ଟୁଲ୍-ସ୍କୋପ୍ କାଟାଲଗ୍
- ଉତ୍ସ: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
