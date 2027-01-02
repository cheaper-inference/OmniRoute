# Authorization Guide (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Pinagmulan ng katotohanan:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ay may pipeline ng awtorisasyon na alam ang ruta na nag-ga-gate sa bawat kahilingan ng API. Ang pag-uuri ay** deterministiko** at** nabigo-sarado** — anumang bagay na hindi mauuri ay nagtatapos bilang `MANAGEMENT` at humihingi ng session o management-grade token. Ipinapaliwanag ng page na ito ang modelo para sa mga inhinyero na nagpapanatili ng mga ruta o pagdidisenyo ng mga bagong endpoint.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Pinagmulan: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dalawang Auth Mode

### 1. API Key (Tagapagdala)

Ginagamit para sa OpenAI/Anthropic/Gemini-compatible client APIs at ilang mga ruta ng pamamahala kapag ang susi ay may saklaw na `manage`.

```
Authorization: Bearer <api-key>
```

Na-validate ng `isValidApiKey()` / `extractApiKey()` sa `src/sse/services/auth.ts` at muling na-export sa pamamagitan ng `src/shared/utils/apiAuth.ts`. Tinatanggap din ng validator ang `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars bilang mga persistent passthrough key (isyu #1350).

### 2. Dashboard Session (auth_token cookie)

Para sa mga pahina ng dashboard at mga pagpapatakbo ng admin.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Ang cookie ay isang session lamang kapag nag-verify ang JWT** at** nagdadala ng `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Ang bawat consumer ng cookie (dashboard route guard (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) ay dumadaan sa helper na iyon. Ang iba pang JWTs na nilagdaan ng `JWT_SECRET` ay umiiral — ang Cursor CLI passthrough na minnts `iss "omniroute" / aud "cursor-cli"` token para sa mga may hawak ng key — at hindi kailanman mga session (#13298).

Na-verify ni `isDashboardSessionAuthenticated()` sa `src/shared/utils/apiAuth.ts`. Awtomatikong nire-refresh ng pipeline ang JWT kapag wala pang 7 araw ang natitira sa 30-araw na buhay nito.

Ang isang session ay maaari ding matapos bago matapos ang 30 araw nito, dahil ang bawat tagapagturo ay dumadaan sa `mintDashboardSessionToken` (isang oras ng isyu `iat` at isang id `jti`) at sinusuri ng verifier ang dalawang setting: `sessionsValidAfter`, itinakda ng pagbabago ng password upang ang bawat session na inilabas bago ito huminto sa pag-verify (ang browser na nagpapalitan ng password ay makakakuha ng bagong cookie), at `revokedDashboardSessions`, kung saan idinaragdag ng `POST /api/auth/logout` ang session na nilagdaan ng `jti`-out. Ang mga session na ginawa ng isang mas lumang release ay walang claim at mananatiling wasto hanggang sa unang pagbabago ng password. Kung hindi mabasa ang mga setting, hindi mapagkakatiwalaan ang session.

Tinatanggap ang ilang ruta ng pamamahala** alinman** mode: cookie OR `Bearer <key>` kapag ang API key ay may `manage` (o `admin`) na saklaw. Ito ang nagbibigay-daan sa workflow na "nako-configure sa pamamagitan ng mga API na tawag" na idinagdag sa v3.8.

#### Opsyonal OIDC login gate (#6973)

Sinusuportahan din ng dashboard admin login ang isang** mag-opt-in** OIDC (OpenID Connect) na daloy sa tabi ng default na password login — password login ay hindi kailanman inaalis, dinadagdagan lamang:

- Naka-disable maliban kung `settings.oidcEnabled === true`** at** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` ay na-configure lahat (Mga Setting → Auth). `GET /api/auth/oidc/login` ay nagbabalik `400` kung hindi man.
- Natuklasan `GET /api/auth/oidc/login` ang `authorization_endpoint` mula sa `/.well-known/openid-configuration` ng issuer (bumabalik sa `<issuer>/authorize`), binubuo ang redirect URI mula sa papasok na kahilingan (`x-forwarded-proto` -aware), at nagre-redirect sa IdP na may random `state` na nakaimbak sa isang `httpOnly` `oidc_state` cookie.
- bini-validate `GET /api/auth/oidc/callback` `state`, pinapalitan ang authorization code, at bini-verify ang pirma ng ID token sa pamamagitan ng JWKS ng issuer (`jose` ng `createRemoteJWKSet`, naka-cache sa bawat JWKS URI) gamit ang `issuer`/`audience` na tseke. Nangangailangan ang pagpasok sa dashboard ng walang laman na listahan `oidcAllowedSubjects`, patakaran `oidcAdmissionClaim`, o pareho. Ang listahan ng paksa ay tumutugma `sub` o `email` kapag `email_verified === true`. Ang opsyonal na patakaran sa pag-claim ay tumatagal ng isang tuldok na pinaghihiwalay ng ID-token na landas ng claim (halimbawa, `realm_access.roles`) at isang hanay ng mga tinatanggap na halaga; ang nalutas na claim ay dapat na isang hanay ng mga string na naglalaman ng hindi bababa sa isang tinatanggap na halaga. Kung ang parehong mga patakaran ay na-configure, ang parehong ay dapat pumasa. Ang mga claim Missing/malformed ay nabigo sa pagsasara, at nang walang alinman sa patakaran ang callback ay tumanggi sa pag-login (`not_configured`). Ang mga kasalukuyang configuration na paksa lamang ay patuloy na hindi nagbabago.
- Ang Keycloak ay karaniwang nagmamapa ng mga tungkulin sa realm sa mga token ng pag-access, hindi kinakailangang mga ID token. Upang hingin ang realm role `admin`, i-configure ang isang protocol mapper para sa client na ito na may kasamang `realm_access.roles` sa nito**ID token** , pagkatapos ay itakda `oidcAdmissionClaim` sa `{ "path": "realm_access.roles", "values": ["admin"] }`. Suriin ang aktwal na ID-token claim para sa kliyenteng ito bago i-enable ang role-only admission; ang application ay hindi nagbabasa ng mga tungkulin ng access-token. Ang pagtanggi sa token sa panig ng IdP ay maaaring dagdagan ngunit hindi pinapalitan ang pagsusuri sa panig ng application na ito.
- Sa tagumpay, ibinibigay nito ang parehong 30-araw `auth_token` JWT ang mga isyu sa pag-login ng password (`src/app/api/auth/login/route.ts`), kasama ang isang `oidc: true` claim na nagmamarka kung paano binuksan ang session. Ang natitirang bahagi ng pipeline ng session ng dashboard (auto-refresh, mga flag ng cookie) ay hindi nagbabago. — ay pinapalitan lamang ng OIDC kung paano nagagawa ang cookie, hindi kung ano ang ibinibigay nito. Bilang default, ang mga pagbabago sa IdP roles/groups ay hindi nagpapawalang-bisa sa mga kasalukuyang OmniRoute session; Ang pag-logout, pag-ikot ng password, o pag-expire ng session ay namamahala pa rin sa kanilang buhay. Tingnan ang [OIDC session revalidation](#oidc-session-revalidation) para baguhin iyon.
- Ang bawat setting `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) ay nasa `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): sinasagot `PATCH /api/settings` `400 PASSWORD_REQUIRED` maliban kung ang katawan ay nagdadala ng password ng pamamahala bilang `currentPassword` (`401 PASSWORD_MISMATCH` kapag mali). Tinatanggihan `oidcDisablePasswordLogin` ang password _login_ (`POST /api/auth/login`) ngunit pinapanatili ang nakaimbak na hash ng password, at sinusuri pa rin ng re-auth `currentPassword` laban dito.
- `corsOrigins` at `bruteForceProtection` ay nasa `SECURITY_IMPACTING_SETTINGS_KEYS` din: ang pag-loosening ay nagpapahina sa mga panlaban sa pag-login, kaya't sila ay kukuha ng parehong `currentPassword` re-auth (hinihiling ito ng tab na Seguridad) at ang JSON import ay bumababa sa kanila.
- Bawat security-policy key — ang `SECURITY_IMPACTING_SETTINGS_KEYS` entries, bawat `oidc*` key at ang dashboard session state — ay** operator-lamang** on `PATCH /api/settings`: ang isang API key na nasasakupan ng pamamahala o isang token ng pag-access `oma_` ay tinanggihan ng `403` kahit na ipinadala nito ang tamang `currentPassword`, at ang pagtanggi ay na-audit bilang `settings.update_failed` na may `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` sa `src/lib/api/operatorCredential.ts`). Ang mga karaniwang setting (tema, mga kagustuhan sa display) ay mananatiling maisusulat para sa isang `manage` key o isang `admin` access token. Ang bawat mutation ng `/api/settings` mismo (at ng `/api/settings/require-login`) ay nangangailangan din ng `admin` access-token scope (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, exact-path match); `GET` ay nananatiling `read`, at ang iba pang mga sub-ruta `/api/settings/*` (mga proxy, mga default ng combo, mga alias ng modelo, compression, mga paglilinis...) ay pinapanatili ang saklaw `write` na hinuha ng pamamaraan, maliban sa isang proxy na nakakakuha ng bagong address at pinapanatili ang naka-save na kredensyal nito (`src/lib/api/savedCredentialAddress.ts`), na nangangailangan ng `admin`.
- Nilaktawan `POST /api/settings/import-json` ang muling pag-auth na iyon, kaya ibinabagsak nito ang bawat key sa `IMPORT_STRIPPED_SETTINGS_KEYS` (parehong file) bago isulat: ang password at `currentPassword`, bawat `SECURITY_IMPACTING_SETTINGS_KEYS` entry, at ang estado ng session ng dashboard (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Ang pag-import ng mas lumang backup samakatuwid ay hindi maaaring muling buhayin ang isang session na ang isang pagbabago ng password o isang pag-sign out ay natapos na.

#### OIDC session revalidation

`oidcSessionRevalidationMinutes` (default `0` = naka-off, pinakamaraming `1440`) ay ginagawang magtanong muli OmniRoute sa identity provider kung ang isang OIDC dashboard session ay maaaring magpatuloy. `15` ay isang makatwirang simula. Itakda ito ng `PATCH /api/settings`. Ito ay nangangailangan `STORAGE_ENCRYPTION_KEY`; walang isa ang kahilingan ay nabigo sa `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Hindi apektado ang mga password at passkey session at OIDC token sa `/v1/*`.

**Paano ito gumagana.** Sa pag-sign-in ang refresh token ay nakaimbak sa server, naka-encrypt, sa talaan ng session na iyon. Hindi ito kailanman inilalagay sa isang cookie, isang log o isang tugon API. Kapag lumipas na ang agwat, ang susunod na kahilingan mula sa isang taong gumagamit ng dashboard ay magti-trigger ng karaniwang `grant_type=refresh_token` na tawag (`src/lib/auth/oidcSessionRevalidation.ts`). Ang mga parallel na kahilingan ay nagbabahagi ng isang tawag, at isang naka-rotate na refresh token ang ise-save bago magpatuloy ang session.

| Sagot ng provider                                                                                            | Resulta                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tagumpay, na may ID token para sa parehong `iss` at `sub` na pumasa sa mga panuntunan sa pagpasok            | Tuloy ang session                                                                                                                                                                    |
| Tagumpay nang walang ID token                                                                                | Magpapatuloy ang session kung ang kasalukuyang allowlist ay tumutugma pa rin sa paksa o na-verify na email na na-save sa pag-sign-in;** hindi na muling sinusuri ang mga tungkulin** |
| Isang di-wastong ID token, isa pang user, o isang user na hindi na pumasa sa admission                       | Natapos ang session                                                                                                                                                                  |
| `invalid_grant`                                                                                              | Natapos ang session                                                                                                                                                                  |
| Timeout, error sa network, 5xx, o isa pang error gaya ng `invalid_client` (isang maling sikreto ng kliyente) | Muling sinubukan bawat minuto; matatapos ang session pagkatapos ng 10 minuto                                                                                                         |

Tinatanggihan ang isang natapos na session saanman tinatanggap ang cookie, at sinusuri bilang `auth.oidc.session_ended` na may `reason` at `sessionFingerprint`. Kapag ang isang pagbabago sa mga setting ay nagtatapos ng ilang session nang sabay-sabay, ang isang row ay nagdadala ng kanilang `count` sa halip na isang fingerprint.

**Pagkaantala ng pagbawi.** Ang isang user na inalis sa provider ay maaaring patuloy na gumamit ng dashboard hanggang sa susunod na pagsusuri, kaya hanggang sa pagitan. Kung ang provider ay hindi maabot, o ang tab ay botohan lamang, ang limitasyon ay ang pagitan at 10 minuto. Nalalapat pa rin ang normal na tagal ng session: ang mode na ito ay maaari lamang magtapos ng isang session nang mas maaga.

**Mga limitasyon at epekto:**

- **Kailangan ng refresh token.** Kung walang ibinalik ang provider, mabibigo ang pag-sign in gamit ang `oidc_error=no_refresh_token` sa halip na magbukas ng session na hindi masusuri. Ang ilang mga provider ay nangangailangan `offline_access` sa `oidcScopes`. Ang ganitong token ay maaaring lumampas sa sariling SSO session ng provider, kaya ang pag-sign out doon ay maaaring hindi matapos ang OmniRoute session. Itakda ang `oidcSessionRevalidationMinutes` na mas maikli kaysa sa buhay ng token ng pag-refresh ng provider; kung hindi, ang bawat tseke ay nakakatugon sa isang nag-expire na token at nagtatapos sa session.
- **Ang mga tungkulin ay nangangailangan ng na-refresh ID token.** Hinahayaan ng OpenID Connect ang isang provider na alisin ito. Pagkatapos ang dulo ng grant ay sinusuri pa rin at ang kasalukuyang subject/verified-email allowlist ay inilapat sa paksa at na-verify na email na na-save sa pag-sign-in, ngunit ang isang inalis na tungkulin ay hindi napansin. Ang na-refresh ID token na walang claim o na-verify na email na nabasa ng iyong admission rule ay hindi pumasa dito, at ang session ay matatapos.
- **Mga idle na tab.** Ang pag-refresh ay mabibilang bilang aktibidad sa provider. Ang pagbubukas lamang ng isang pahina, o isang kahilingan sa loob ng isang minuto ng pointer o keyboard input, ang magti-trigger ng isa. Ang dashboard ay nagse-signal ng input gamit ang panandaliang `omniroute_active` cookie, na walang ibinibigay. Ang tab na naiwang bukas ay nagpapanatili ng botohan, ngunit tinanggihan pagkatapos ng agwat at 10 minuto. Kapag ang tao ay bumalik, ang tseke ay ginawa pagkatapos at ang session ay magpapatuloy kung ito ay pumasa. Pagkatapos ng isang nabigong suriin na ang huling araw ay pinal.
- **Pag-on sa mode** tinatapos ang mga kasalukuyang OIDC session, dahil wala silang nakaimbak na refresh token. Ang mga session na binuksan sa pamamagitan ng isang release nang walang feature na ito ay walang `oidc` mark at hindi masasabi bukod sa mga session ng password: tumatagal ang mga ito hanggang sa pag-sign out, pagbabago ng password o pag-expire. Habang ang isa ay pinananatiling ginagamit, ang pag-renew ng sliding session ay naglilipat ng pag-expire nito, maliban kung `DASHBOARD_SESSION_MAX_AGE_HOURS` ay nagtatakda ng mas maikling ganap na limitasyon. Baguhin ang password ng pamamahala upang tapusin ang mga ito nang sabay-sabay. Ang pag-on sa mode ay tinatanggihan habang ang pag-sign in sa password ay hindi pinagana, dahil ang mga umiiral OIDC session ay magtatapos at ang susunod na pag-sign-in ay depende sa provider na nagbabalik ng refresh token.
- **Ini-off ang mode** tinatanggal ang lahat ng nakaimbak na refresh token. Mag-sign out, isang pagbabago ng password at ang pagtatapos ng isang session ay tanggalin din ang mga ito. Ang isang nag-expire na tala ay aalisin sa susunod na pagsulat ng session o nakaiskedyul na paglilinis (bawat 6 na oras), alinman ang mauna.
- **Pagbabago ng `oidcIssuer` o `oidcClientId`** tatapusin ang mga apektadong session sa kanilang susunod na tseke. Ang token ay hindi kailanman ipinadala sa bagong provider.
- **Pagbabago ng password sa pamamahala** mula sa isang OIDC session ay nag-sign out din ang browser na iyon. Kailangan nitong mag-sign in muli sa pamamagitan ng provider.
- **Lokal ang pag-sign out.** Tinatanggal nito ang nakaimbak na token ngunit hindi nito binabawi sa provider.
- **Mga backup.** Ang isang buong backup ng database ay naglalaman ng mga naka-encrypt na token, tulad ng iba pang mga naka-imbak na kredensyal. Ang JSON bahagi ng isang pag-export ay hindi.

#### Opsyonal TOTP two-factor login (#16619)

Naka-enroll mula sa Mga Setting → Security; patayin hanggang sa i-on ito ng operator (`src/server/auth/dashboardMfa.ts`).

- **Ano ang saklaw nito:** password login (`POST /api/auth/login`, na pagkatapos ay nangangailangan ng `POST /api/auth/mfa/verify`) at `omniroute connect` (`POST /api/cli/connect`, na tumatanggi sa isang password-only exchange at kinuha ang code bilang `totp`).
- **Ano ang hindi saklaw nito:** OIDC / SSO sign-in (`/api/auth/oidc/callback`) ay hindi humihingi ng OmniRoute TOTP. Umaasa ito sa sariling pangalawang salik ng tagapagbigay ng pagkakakilanlan, kaya ipatupad MFA sa IdP kung pinagana ang OIDC.
- **Pagbawi** (nawalang device, walang natitirang code sa pagbawi, o isang salik na hindi na ma-verify, halimbawa pagkatapos baguhin `STORAGE_ENCRYPTION_KEY` ):
  1. I-restart ang server gamit ang `OMNIROUTE_DISABLE_MFA=true`.
  2. Sa mismong host (loopback peer at loopback `Host`, gaya ng `http://localhost:20128`), mag-sign in gamit ang password. Ang pangalawang salik ay nilaktawan para sa pinanggalingan lamang; kailangan pa rin ng code ang bawat ibang pinanggalingan.
  3. Sa Mga Setting → Security → I-disable, ipasok ang password at iwanang blangko ang code. `POST /api/auth/mfa/disable` ay tumatanggap ng isang katawan na walang `code` lamang habang ang variable ay nakatakda at ang kahilingan ay mula sa host; kailangan pa rin nito ang session ng dashboard at ang kasalukuyang password, at sinusuri bilang `auth.mfa.disabled` na may `secondFactor: "recovery_switch"`.
  4. I-unset `OMNIROUTE_DISABLE_MFA`, i-restart, at mag-enroll muli kung kinakailangan.

## Mga Klase ng Ruta

Tinutukoy `src/server/authz/types.ts` ang tatlong klase; anumang ruta na hindi maaaring uriin nang deterministikong bumabalik sa `MANAGEMENT`.

| Klase        | Paglalarawan                                                                                                                                                              | Kinakailangan ang pagpapatunay                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `PUBLIC`     | Mga tahasang ligtas na ruta — login, logout, status, kalusugan, onboarding bootstrap.                                                                                     | wala                                                                       |
| `CLIENT_API` | Mga endpoint sa paghahatid ng modelo — `/api/v1/*`, `/api/v1beta/*`, kasama ang mga alias `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bearer key kapag naka-enable ang epektibong `REQUIRE_API_KEY` feature flag |
| `MANAGEMENT` | Mga pahina ng dashboard, setting, provider, key, admin at mga diagnostic na endpoint.                                                                                     | Dashboard session OR Bearer na may `manage` scope                          |

Ang ilang mga `MANAGEMENT` aksyon ay** operator-lamang** : hindi sapat ang `manage` key. Pag-e-export ng mga naka-imbak na kredensyal (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), pag-restore ng backup sa live na data (`POST /api/db-backups/import` kasama `dryRun=true`, `POST /api/db-backups` restore sa pamamagitan ng id, `POST /api/settings/import-json`), pagsira ng mga restore point (`DELETE /api/db-backups` cleanup, at `PATCH /api/db-backups` dahil ang pagpapanatili nito ay nagtutulak ng awtomatikong pruning pagkatapos ng bawat backup, o nangangailangan ng lokal na CLI sa pag-disable ng session, ang lokal na session ng pag-log in. Ang pag-isyu ng isang sync token (`POST /api/sync/tokens`) at paggawa ng isang `admin` CLI access token (`POST /api/cli/tokens`) ay nangangailangan ng isang dashboard session o ang lokal CLI na paksa sa bawat login mode. Ang mga API key ng anumang saklaw at `oma_` access token ay hindi mga kredensyal ng operator: nakakakuha sila `403` sa tuwing kinakailangan ang isa. Ang tseke ay nakatira sa `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Ang pagpapalit ng mga setting sa pag-log in ay operator-only din: `POST /api/settings/require-login` (itakda ang management password / toggle `requireLogin`) tumatanggap lang ng mga kredensyal na iyon kapag may password — ang unang-run na bootstrap window (wala pang password) ay hindi nababago — at ang isang dashboard session ay dapat magpadala ng `currentPassword` upang palitan ang password o upang i-off ang login (`403` kapag ito ay nawawala o mali, na `settings.update_failed` audit). Ang lokal na CLI at isang instance na may hindi pinagana sa pag-login ay nagpapanatili sa path ng pagbawi at maaaring magtakda ng password nang wala ito, dahil pareho silang nakatali sa host na nagmamay-ari ng direktoryo ng data.

Tinatapos ng bagong password ang mga session ng dashboard at ang mga token sa pag-sync na ibinigay bago nito. Ibinabalik ng pagpapanumbalik ng mas lumang backup ang password, ang mga session at ang mga token ng pag-sync tulad ng dati noong ginawa ito.

## Pipeline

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

Ang mga pinagkakatiwalaang panloob na header (tinukoy sa `src/server/authz/headers.ts`) ay** inalis sa mga papasok na kahilingan** bago ang pag-uuri ng — na kliyente ay hindi maaaring pre-populate `x-omniroute-auth-*` upang magpanggap bilang isang paksa.

### Mga kontrata sa patakaran

Ang bawat klase ng ruta ay may patakaran sa `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) palaging nagbabalik ng `allow({ kind: "anonymous", id: "anonymous" })` —.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extracts Bearer, nagpapatunay sa pamamagitan ng `validateApiKey()`. Nahulog lang sa anonymous kapag ang epektibong `REQUIRE_API_KEY` feature flag ay hindi pinagana. Ang epektibong flag ay nareresolba sa pamamagitan ng `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) kaya ang Dashboard Feature Flags at environment variable ay patuloy na namamahala `/api/v1/*`, `/api/v1beta/*`, at mga alias; Ang mga pagkabigo sa solver ay nabigo na sarado. Pinapayagan ang mga kahilingan sa dashboard-session sa mga ruta API ng kliyente (kabilang ang `/api/v1/models`, na ginagamit ng catalog ng modelo ng dashboard). Kapag ang Entra ID SSO ay pinagana, ang isang Bearer na structurally ay isang Entra token (tatlong base64url segment, `RS*` alg, `kid`) ay pinangangasiwaan ng SSO branch** dati** `validateApiKey()` at ang hatol nito ay pangwakas na — hindi ito nahuhulog sa API-key path o sa degrade-to-anonymous na sangay, kaya hindi maaaring maging bukas na access ang pagkawala ng identity-provider. Ang mga static API key ay hindi naaapektuhan. Tingnan [ang Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) tumatanggap ang — ng sesyon ng dashboard, mga kahilingan sa panloob na pag-sync ng modelo (itinugma laban sa `/api/providers/[name]/(sync-models|models)`), o ganap na lumalaktaw kung nagbabalik ng false `isAuthRequired()`. Ibinabalik ang 403 (`AUTH_001`) kapag may Bearer token ngunit invalid, 401 kung hindi. Ipinapatupad din ang mga tier ng route-guard (LOCAL_ONLY / ALWAYS_PROTECTED) bago ang anumang auth branch — tingnan [ang Mga Tier ng Route Guard](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY path sa `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (ngayon: `/api/mcp/`) ay maaaring ma-access mula sa non-loopback kapag ang Bearer key ay nagdadala ng `manage`/`admin` scope o ang makitid `mcp:connect` scope (`hasMcpConnectOrManageScope`), o gamit ang isang authenticated na session ng dashboard; lahat ng iba pang mga LOCAL_ONLY path ay nananatiling mahigpit-loopback anuman ang saklaw.

Ang isang matagumpay na patakaran ay nagbabalik `AuthSubject` na may `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Mababasa ito ng mga humahawak sa downstream sa pamamagitan ng `assertAuth(request, "CLIENT_API")` sa `src/server/authz/assertAuth.ts` sa halip na muling patakbuhin ang logic ng auth.

## Listahan ng mga Pampublikong Ruta

Ang `src/shared/constants/publicApiRoutes.ts` ang tahasang allowlist:

Hinahati ang listahan ayon sa **hugis**, at mahalaga ang paghahating ito (GHSA-74g9-q8f6-793h): ang isang prefix ay
tinitugma gamit ang `startsWith()`, kaya tinutugma rin nito ang bawat katabing path na nagsisimula sa parehong mga character.
Ang `/api/usage/om-usage` bilang prefix ay minamarkahan ang `/api/usage/om-usage<anything>` bilang PUBLIC, at nireresolba iyon ng Next
sa `/api/usage/[connectionId]` — isang handler na walang sariling authentication.

```ts
// Mga tunay na subtree. DAPAT magtapos sa "/" ang bawat entry (sinusuri ito ng isang unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // itinuturing bilang CLIENT_API sa classify, hindi bilang "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Mga iisang ruta, eksaktong tinutugma (may trailing slash man o wala).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // hakbang 2 ng pag-login para sa opt-in na TOTP; kailangan ang MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Mga iisang read-only na ruta na gumagamit din ng pagpapaluwag sa origin ng CORS.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Iisang read-only na ruta NA WALANG pagpapaluwag sa CORS.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Pampubliko lamang ang mga read-only na ruta para sa mga ligtas na method. Paalala: ibinubukod ng `classifyRoute()` ang `/api/v1/*` at `/api/v1beta/*` mula sa PUBLIC fall-through — palagi silang `CLIENT_API`, kaya nalalapat pa rin ang patakaran para sa Bearer key.

## Pagdaragdag ng Bagong Route

### Pattern 1 — Pampublikong client API endpoint (Bearer-auth)

Awtomatikong inuuri bilang `CLIENT_API` ang mga route sa ilalim ng `/api/v1/` at `/api/v1beta/`. Ipinapatupad ng middleware ang Bearer check; hindi na ito kailangang ulitin ng mga route handler, ngunit maaari nilang basahin ang subject kung kapaki-pakinabang.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... lohika ng handler
}
```

### Pattern 2 — Management endpoint (session o Bearer + manage)

Gamitin ang `requireManagementAuth()` mula sa `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... lohika ng handler
}
```

Nagbabalik ang `requireManagementAuth()` ng `null` kapag matagumpay, o ng JSON error na `Response`:

- 401 `AUTH_001` "Kailangan ang pagpapatotoo" — walang anumang credential
- 403 — hindi wastong Bearer **o** may Bearer ngunit walang `manage` / `admin` scope ang key

Nagbabalik ng true ang `hasManageScope(scopes)` para sa `"manage"` o `"admin"`.

### Pattern 3 — Pagdaragdag sa pampublikong allowlist

Piliin ang set ayon sa hugis, hindi ayon sa kaginhawaan. Ang isang route ay inilalagay sa `PUBLIC_API_ROUTES_EXACT` (o sa `PUBLIC_READONLY_CORS_API_ROUTES` kung GET-only); isang tunay na subtree lamang ang inilalagay sa `PUBLIC_API_ROUTE_PREFIXES`, at **dapat itong magtapos sa `/`**. Kapag naglagay ng isang indibidwal na route sa listahan ng prefix, nailalantad din sa publiko ang bawat katabing path na may kaparehong mga panimulang character — kabilang ang mga kapatid na dynamic-segment na idadagdag sa hinaharap (GHSA-74g9-q8f6-793h). I-update ang mga unit test sa `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts`, at `tests/unit/authz/classify.test.ts`.

## Saklaw

Tatlong namespaces. Ang bawat checker ay nagbabasa lamang ng sarili nitong mga string. Ang magkatabi, kasama kung bakit nabigo `manage` `scopeMatches` para sa `read:compression` at kung bakit hindi maaaring `PATCH /api/keys/{id}` ang isang `read` access token , ay [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Ang mga API key ay nagdadala ng `scopes` array (naka-imbak bilang JSON sa `api_keys.scopes`, tingnan `src/lib/db/apiKeys.ts`).

### Saklaw ng pamamahala

- `manage` / `admin` — `hasManageScope`. Access ng maydala sa mga ruta ng pamamahala API.
- `mcp:connect`, `self:usage`, `self:account-quota`, at `policy:bypass-provider-quota` ay mga additive exact-match na saklaw. Umupo sila sa labas `MANAGEMENT_API_KEY_SCOPES`. Binubuksan lang `mcp:connect` ang `/api/mcp/` non-loopback carve-out.

### mga saklaw ng MCP tool

Catalog at pagtutugma ng mga panuntunan (magkaparehong string, o isang ibinigay na saklaw na nagtatapos sa `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` sa `src/shared/constants/mcpScopes.ts` ay ang orihinal na na-type na subset, hindi ang buong catalog. Tumatakbo ang pagpapatupad sa `open-sse/mcp-server/scopeEnforcement.ts` pagkatapos malutas `resolveCallerScopeContext()` ang mga saklaw mula MCP auth info, humiling ng metadata, o `OMNIROUTE_MCP_SCOPES`. Ino-on ito ng `OMNIROUTE_MCP_ENFORCE_SCOPES=true` sa buong mundo (default `false`), ngunit ito ay palaging ipinapatupad para sa isang HTTP/SSE na tumatawag na ang API key ay walang `manage`/`admin` (tingnan `shouldForceScopeEnforcement()` sa `open-sse/mcp-server/scopeEnforcement.ts`), anuman ang flag.

### Mga saklaw ng access-token

`read` / `write` / `admin` sa mga `oma_live_…` token, niraranggo ayon sa `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Nalalapat lang ang ranggo na ito sa kredensyal ng access-token. Tingnan [ang Management Authentication](../guides/MANAGEMENT-AUTH.md).

## Toggle ng Kinakailangang Auth

Tinutukoy ng `isAuthRequired()` sa `src/shared/utils/apiAuth.ts` kung ipinapatupad ang **anumang auth** para sa isang request:

- `settings.requireLogin === false` → pandaigdigang naka-disable ang auth, maliban sa palaging pinoprotektahang tier (tingnan ang [Mga Tier ng Route Guard](../security/ROUTE_GUARD_TIERS.md)) at sa mga tawag na namimigay ng credential na tinatanggap nito, na nangangailangan ng parehong credential gaya kapag naka-on ang login: pag-isyu ng mga sync token, pag-mint ng mga CLI access token sa anumang scope, at paggawa ng API key na may scope na `manage`/`admin`, pagbibigay ng scope na iyon sa isang key, o muling pag-generate o paglalantad ng naturang key (`requireCredentialForManagementScopedKey()` sa `src/lib/api/requireManagementAuth.ts`).
  Nananatiling bukas ang mga inference-only key. Kailangan pa rin ng credential ang pagsusulat ng protected feature flag (`REQUIRE_API_KEY`, iba pang Security flag, at mga SSRF / TLS / MCP-scope / sandbox flag na nakalista sa [Mga Feature Flag](../reference/FEATURE_FLAGS.md#rest-api)) at ang pag-save ng mga setting ng PII masking (`PUT /api/settings/pii`).
- Walang naka-configure na password **at** walang `INITIAL_PASSWORD` env var → pinapahintulutan ng bootstrap mode ang onboarding wizard at mga loopback request, ngunit kailangan pa rin ng credential ang mga exposed network request. Eksepsyon: kailangan ng credential kahit mula sa loopback ang pagsusulat ng protected feature flag at pag-save ng mga setting ng PII masking (`PUT /api/settings/pii`), kaya hindi sapat ang loopback lamang sa mga ito.
- Anumang error sa DB → awtomatikong tumatanggi (secure-by-default).

Ginagamit ng pagpapatupad ng client API key ang `isRequireApiKeyEnabled()` sa `src/shared/utils/featureFlags.ts`, hindi ang direktang pagbasa sa `process.env.REQUIRE_API_KEY`. Mahalaga ito para sa mga naka-deploy na instance: ang pag-toggle sa `REQUIRE_API_KEY` sa Dashboard → Feature Flags ay nagse-save ng DB override at agad na nakaaapekto sa `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, at iba pang client-API auth check na gumagamit ng helper na ito. Kung hindi mabasa ang feature flag store, awtomatikong tumatanggi ang client API auth at nangangailangan ng key.

## Breaking Change — v3.8.0

Ang mga endpoint na `/api/v1/agents/tasks/*` at `/api/resilience/model-cooldowns` ay **nangangailangan na ngayon ng management auth** (commit `588a0333`). Ang mga client na dati ay nagpapadala ng karaniwang API key na walang `manage` scope ay makatatanggap ng `403`. Pag-migrate: italaga sa key ang `manage` scope sa API Keys dashboard, o gumamit ng naka-log-in na dashboard session.

## Pagbabago sa Gawi — v3.8.2

Ang `/api/mcp/*` (ang remote MCP server) ay LOCAL_ONLY pa rin bilang default ngunit tumatanggap na ngayon ng mga non-loopback request kapag ang `Authorization: Bearer <api-key>` header ay may `manage` scope. Tahasang nililimitahan ang eksepsiyon sa bawat path sa pamamagitan ng `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` sa `src/server/authz/routeGuard.ts`; sadyang HINDI maaaring i-bypass ang kapatid na LOCAL_ONLY prefix na `/api/cli-tools/runtime/*` dahil maaari itong magsimula ng anumang subprocess. Patuloy na magbabalik ng `403 LOCAL_ONLY` ang mga anonymous na request sa `/api/mcp/*` mula sa non-loopback — nananatiling strict-loopback ang default para sa anumang bagong LOCAL_ONLY path. Tingnan ang [Mga Antas ng Route Guard](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Pagsubok

- Mga unit test: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Pampublikong allowlist: `tests/unit/public-api-routes.test.ts`.
- Patakbuhin nang nakatuon: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Pag-debug

Palaging tinatatak ng pipeline ang mga tugon ng:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Para sa mga napatunayang kahilingan, kasama rin sa upstream (handler-side) na mga header ng kahilingan ang:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Gumamit `assertAuth(req, expectedClass)` inside handlers — it throws `AuthzAssertionError` with code `AUTHZ_NOT_INITIALIZED` if the middleware was bypassed (helpful for catching configuration regressions in tests).

## Tingnan Din

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — pananda ng pagpapatunay bawat endpoint
- [COMPLIANCE.md](../security/COMPLIANCE.md) — audit log para sa mga kaganapan ng pagpapatunay
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tatlong scope namespace at MCP tool-scope catalog
- Pinagmulan: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
