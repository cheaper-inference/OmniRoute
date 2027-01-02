# Authorization Guide (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Orisun otitọ:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ni opo gigun ti epo-aṣẹ ti o mọ ipa-ọna ti o fa gbogbo ibeere API. Isọri jẹ** ipinnu** ati** kuna-ni pipade** — ohunkohun ti ko le wa ni classified pari soke bi `MANAGEMENT` ati ki o nbeere igba kan tabi isakoso-ite àmi. Oju-iwe yii ṣe alaye awoṣe fun awọn ẹlẹrọ ti n ṣetọju awọn ipa ọna tabi ṣe apẹrẹ awọn aaye ipari tuntun.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Orisun: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Awọn ipo Auth Meji

### 1. Bọtini API (Agbẹru)

Ti a lo fun OpenAI/Anthropic/Gemini-compatible onibara APIs ati awọn ipa ọna iṣakoso diẹ nigbati bọtini naa ni aaye `manage` naa.

```
Authorization: Bearer <api-key>
```

Ti fọwọsi nipasẹ `isValidApiKey()` / `extractApiKey()` ni `src/sse/services/auth.ts` ati tun gbejade nipasẹ `src/shared/utils/apiAuth.ts`. Olufọwọsi naa tun gba `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars bi awọn bọtini itọpa itẹramọṣẹ (ọrọ #1350).

### 2. Ikoni Dasibodu ( kuki auth_token )

Fun awọn oju-iwe dasibodu ati awọn iṣẹ abojuto.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Kuki jẹ igba kan nikan nigbati JWT jẹri** ati** gbe `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Gbogbo olumulo ti kuki ( oluso ipa ọna dasibodu (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, olupin laaye, `/api/settings/require-login`, `/api/auth/status`) lọ nipasẹ oluranlọwọ yẹn. JWTs miiran ti o fowo si pẹlu `JWT_SECRET` tẹlẹ — awọn Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` àmi fun bọtini dimu — ati ki o ko si awọn akoko (#13298).

Jẹrisi nipasẹ `isDashboardSessionAuthenticated()` ni `src/shared/utils/apiAuth.ts`. Opo opo gigun ti epo n ṣe atunṣe JWT nigba ti o kere ju awọn ọjọ 7 ti o ku ni igbesi aye ọgbọn-ọjọ rẹ.

Igba kan tun le pari ṣaaju ki awọn ọjọ 30 rẹ ti lọ, nitori pe gbogbo minter lọ nipasẹ `mintDashboardSessionToken` (akoko ọrọ kan `iat` ati id `jti`) ati oludaniloju ṣayẹwo awọn eto meji: `sessionsValidAfter`, ti a ṣeto nipasẹ iyipada ọrọ igbaniwọle kan ki gbogbo igba ti o jade ṣaaju ki o to daduro ijẹrisi ( ẹrọ aṣawakiri ti o yi ọrọ igbaniwọle pada gba kuki tuntun), ati `revokedDashboardSessions`, eyiti `POST /api/auth/logout` ṣe afikun igba `jti` jade. Awọn akoko ti a ṣe nipasẹ itusilẹ agbalagba ko ni ẹtọ ati duro wulo titi di iyipada ọrọ igbaniwọle akọkọ. Ti awọn eto ko ba le ka, igba naa ko ni igbẹkẹle.

Diẹ ninu awọn ipa ọna iṣakoso gba** boya** mode: kukisi OR `Bearer <key>` nigbati bọtini API ni aaye `manage` (tabi `admin`). Eyi ni ohun ti o jẹ ki “atunto nipasẹ awọn ipe API ” ṣiṣiṣẹsẹhin ti a ṣafikun ni v3.8.

#### Iyanfẹ ẹnu-ọna iwọle OIDC (#6973)

Ibuwọlu abojuto dasibodu tun ṣe atilẹyin ẹya** jáde** OIDC (Sopọ OpenID ) ṣiṣan lẹgbẹẹ iwọle aiyipada ọrọ igbaniwọle — iwọle ọrọ igbaniwọle ko yọkuro rara, ni afikun nikan:

- Alaabo ayafi ti `settings.oidcEnabled === true`** ati** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` gbogbo wa ni tunto (Eto → Auth). `GET /api/auth/oidc/login` pada `400` bibẹkọ ti.
- `GET /api/auth/oidc/login` ṣe awari `authorization_endpoint` lati `/.well-known/openid-configuration` olufun (ṣubu pada si `<issuer>/authorize`), ṣe atundari URI lati inu ibeere ti nwọle (`x-forwarded-proto` -aware), ati ki o ṣe itọsọna si IdP pẹlu `state` laileto ti a fipamọ sinu kuki `httpOnly` `oidc_state` kan.
- `GET /api/auth/oidc/callback` fọwọsi `state`, paarọ koodu aṣẹ, o si ṣe idaniloju ibuwọlu ami ID nipasẹ JWKS olufun (`jose`'s `createRemoteJWKSet`, cached per JWKS URI) pẹlu awọn sọwedowo `issuer`/`audience`. Gbigbawọle Dasibodu nilo atokọ `oidcAllowedSubjects` ti ko ṣofo, ilana `oidcAdmissionClaim` kan, tabi mejeeji. Akojọ koko-ọrọ ibaamu `sub` tabi `email` nikan nigbati `email_verified === true`. Eto imulo ẹtọ yiyan gba ọna ẹtọ ID-aami-aami-aami kan (fun apẹẹrẹ, `realm_access.roles`) ati titobi awọn iye itẹwọgba; ibeere ti o yanju gbọdọ jẹ opo ti awọn gbolohun ọrọ ti o ni o kere ju iye kan ti o gba. Ti awọn eto imulo mejeeji ba tunto, mejeeji gbọdọ kọja. awọn ẹtọ Missing/malformed kuna ni pipade, ati laisi boya eto imulo ipepada kọ buwolu wọle (`not_configured`). Awọn atunto koko-ọrọ nikan ti o wa tẹlẹ tẹsiwaju ko yipada.
- Keycloak deede maapu awọn ipa ijọba sinu awọn ami wiwọle, kii ṣe dandan awọn ami ID. Lati nilo ipo ijọba `admin`, tunto maapu ilana kan fun alabara yii ti o pẹlu `realm_access.roles` ninu rẹ**ID àmi** , lẹhinna ṣeto `oidcAdmissionClaim` si `{ "path": "realm_access.roles", "values": ["admin"] }`. Ṣayẹwo ibeere idanimọ ID gangan fun alabara yii ṣaaju ṣiṣe gbigba ipa-nikan; awọn ohun elo ko ni ka wiwọle-àmi ipa. Kiko tokini ẹgbẹ-IdP le ṣe afikun ṣugbọn ko rọpo ayẹwo-ẹgbẹ ohun elo yii.
- Ni aṣeyọri o min 30-ọjọ `auth_token` JWT kanna awọn ọran iwọle ọrọ igbaniwọle (`src/app/api/auth/login/route.ts`), pẹlu ẹtọ `oidc: true` kan ti o samisi bii igba ti ṣii. Iyoku ti opo gigun ti epo igba dasibodu (itura-laifọwọyi, awọn asia kuki) ko yipada — OIDC nikan ni o rọpo bi kuki naa ṣe gba minted, kii ṣe ohun ti o funni. Nipa aiyipada, awọn iyipada si IdP roles/groups ko ba awọn akoko OmniRoute to wa lọwọ; ijade jade, yiyi ọrọ igbaniwọle, tabi ipari igba ṣi ṣe akoso igbesi aye wọn. Wo [ifọwọsi igba OIDC](#oidc-session-revalidation) lati yi iyẹn pada.
- Gbogbo eto `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) wa ninu `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` dahun `400 PASSWORD_REQUIRED` ayafi ti ara ba gbe ọrọigbaniwọle isakoso bi `currentPassword` (`401 PASSWORD_MISMATCH` nigbati o jẹ aṣiṣe). `oidcDisablePasswordLogin` kọ ọrọ igbaniwọle _login_ (`POST /api/auth/login`) ṣugbọn o tọju hash ọrọ igbaniwọle ti o fipamọ, ati tun-i ṣe ayẹwo `currentPassword` sibẹ.
- `corsOrigins` ati `bruteForceProtection` wa ni `SECURITY_IMPACTING_SETTINGS_KEYS` paapaa: ṣiṣi silẹ boya o dinku awọn aabo iwọle, nitorinaa wọn tun gba `currentPassword` kanna (taabu Aabo beere fun) ati gbewọle JSON silẹ wọn.
- Gbogbo bọtini aabo-eto imulo — awọn titẹ sii `SECURITY_IMPACTING_SETTINGS_KEYS`, gbogbo bọtini `oidc*` ati igba dasibodu ipo — jẹ** onišẹ-nikan** lori `PATCH /api/settings`: bọtini API ti iṣakoso-scoped tabi ami iraye si `oma_` jẹ kọ pẹlu `403` paapaa nigba ti o ba fi `currentPassword` ọtun ranṣẹ, ati pe kiko naa jẹ ṣiṣayẹwo bi `settings.update_failed` pẹlu `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` ni `src/lib/api/operatorCredential.ts`). Awọn eto deede (akori, awọn ayanfẹ ifihan) duro ni kikọ fun bọtini `manage` tabi ami iraye si `admin`. Gbogbo iyipada ti `/api/settings` funrarẹ (ati ti `/api/settings/require-login`) tun nilo aaye-iwọle-àmi `admin` (`ADMIN_MUTATION_EXACT_PATHS` ni `src/server/authz/accessScopes.ts`, ibaamu-ọna gangan); `GET` duro `read`, ati awọn ọna-ọna `/api/settings/*` miiran (awọn aṣoju, awọn aiyipada konbo, inagijẹ awoṣe, funmorawon, purges…) tọju ọna-ọna `write` dopin, ayafi fun aṣoju ti o gba adirẹsi tuntun kan ti o tọju iwe-ẹri ti o fipamọ (`src/lib/api/savedCredentialAddress.ts`), eyiti o nilo `admin`.
- `POST /api/settings/import-json` fo ti o tun-ifọwọsi, nitorinaa o ju gbogbo bọtini silẹ ni `IMPORT_STRIPPED_SETTINGS_KEYS` (faili kanna) ṣaaju kikọ: ọrọ igbaniwọle ati `currentPassword`, gbogbo titẹ sii `SECURITY_IMPACTING_SETTINGS_KEYS`, ati ipo igba dasibodu (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Gbigbe afẹyinti agbalagba wọle nitorina ko le sọji igba ti ọrọ igbaniwọle yipada tabi ami-jade ti pari tẹlẹ.

#### OIDC igba isọdọtun

`oidcSessionRevalidationMinutes` (aiyipada `0` = pipa, ni julọ `1440`) jẹ ki OmniRoute beere lọwọ olupese idanimo boya igba dasibodu OIDC le tẹsiwaju. `15` ni a reasonable ibere. Ṣeto pẹlu `PATCH /api/settings`. O nilo `STORAGE_ENCRYPTION_KEY`; laisi ọkan ibeere naa kuna pẹlu `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Ọrọigbaniwọle ati awọn akoko bọtini iwọle ati awọn ami OIDC lori `/v1/*` ko ni kan.

**Bi o ṣe n ṣiṣẹ.** Ni ibuwolu wọle aami isọdọtun ti wa ni ipamọ sori olupin, ti paroko, ninu igbasilẹ igba yẹn. A ko fi sinu kuki kan, log tabi idahun API. Ni kete ti aarin ba ti kọja, ibeere atẹle lati ọdọ eniyan ti o nlo dasibodu nfa ipe `grant_type=refresh_token` boṣewa (`src/lib/auth/oidcSessionRevalidation.ts`). Awọn ibeere ti o jọra pin ipe kan, ati pe ami isọdọtun ti yiyi ti wa ni fipamọ ṣaaju ki igba to tẹsiwaju.

| Idahun olupese                                                                                       | Abajade                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Aṣeyọri, pẹlu ami ID kan fun `iss` kanna ati `sub` ti o kọja awọn ofin gbigba                        | Awọn igba tesiwaju                                                                                                                                     |
| Aṣeyọri laisi ami ID kan                                                                             | Apejọ naa tẹsiwaju ti atokọ iyọọda lọwọlọwọ ba baamu koko-ọrọ tabi imeeli ti o jẹrisi ti o fipamọ ni wiwole;** awọn ipa ti wa ni ko ẹnikeji lẹẹkansi** |
| Àmi ID ti ko tọ, olumulo miiran, tabi olumulo ti ko gba gbigba wọle mọ                               | Awọn igba pari                                                                                                                                         |
| `invalid_grant`                                                                                      | Awọn igba pari                                                                                                                                         |
| Ipari akoko, aṣiṣe nẹtiwọki, 5xx, tabi aṣiṣe miiran gẹgẹbi `invalid_client` (aṣiri onibara ti ko tọ) | Tun gbiyanju kọọkan iseju; igba naa pari lẹhin iṣẹju 10 diẹ sii                                                                                        |

Igba ti o pari ni a kọ nibikibi ti o ti gba kuki naa, o si ṣe ayẹwo bi `auth.oidc.session_ended` pẹlu `reason` ati `sessionFingerprint` kan. Nigbati iyipada eto ba pari ọpọlọpọ awọn akoko ni ẹẹkan, ila kan gbe `count` wọn dipo itẹka kan.

**Idaduro ifagile.** Olumulo ti a yọ kuro ni olupese le tẹsiwaju ni lilo dasibodu naa titi ti ayẹwo atẹle, nitorinaa titi di aarin. Ti olupese ko ba le de ọdọ, tabi taabu jẹ idibo nikan, opin ni aarin pẹlu iṣẹju mẹwa 10. Igbesi aye igba deede tun kan: ipo yii le pari igba kan nikan ni iṣaaju.

**Awọn idiwọn ati awọn ipa ẹgbẹ:**

- **Sọ àmi ti a beere.** Ti olupese ko ba da pada, ibuwolu wọle kuna pẹlu `oidc_error=no_refresh_token` dipo ṣiṣi igba ti a ko le ṣayẹwo. Diẹ ninu awọn olupese nilo `offline_access` ni `oidcScopes`. Iru aami bẹ le kọja igba SSO olupese ti ara rẹ, nitorina wíwọlé jade nibẹ le ma pari igba OmniRoute. Ṣeto `oidcSessionRevalidationMinutes` kuru ju igbesi aye ti ami isọdọtun olupese; bibẹẹkọ, ayẹwo kọọkan pade ami ti o pari ati pari igba naa.
- **Awọn ipa nilo isọdọtun ID àmi.** OpenID Connect jẹ ki olupese kan fi silẹ. Lẹhinna a tun ṣayẹwo ipari ẹbun naa ati pe atokọ iyọọda lọwọlọwọ subject/verified-email ti lo si koko-ọrọ naa ati imeeli ti o rii daju ti o fipamọ ni iwọle, ṣugbọn ipa ti o yọkuro ko ṣe akiyesi. Àmi ìtura ID ti ko ni ẹtọ tabi imeeli ijẹrisi ti ofin gbigba rẹ ko kọja, ati pe igba naa pari.
- **Awọn taabu ti ko ṣiṣẹ.** Itura le ka bi iṣẹ ṣiṣe ni olupese. Ṣii oju-iwe kan nikan, tabi ibeere laarin iṣẹju kan ti itọka tabi titẹ bọtini itẹwe, nfa ọkan. Dasibodu naa n ṣe afihan titẹ sii pẹlu kuki `omniroute_active` igba diẹ, eyiti ko funni ni nkankan. Taabu ti o wa ni ṣiṣi ntọju idibo, ṣugbọn o kọ lẹhin aarin pẹlu iṣẹju mẹwa 10. Nigbati eniyan ba pada, a ṣe ayẹwo naa lẹhinna ati pe igba naa tẹsiwaju ti o ba kọja. Lẹhin ayẹwo ti o kuna pe akoko ipari jẹ ipari.
- **Yiyipada awọn mode lori** pari awọn akoko OIDC ti o wa, nitori wọn ko ni ami isọdọtun ti o fipamọ. Awọn akoko ṣiṣi nipasẹ itusilẹ laisi ẹya ara ẹrọ yii ko ni ami `oidc` ati pe a ko le sọ fun yato si awọn akoko ọrọ igbaniwọle: wọn wa titi di ami-jade, iyipada ọrọ igbaniwọle tabi ipari. Lakoko ti ọkan wa ni lilo, isọdọtun igba sisun n gbe ipari rẹ siwaju, ayafi ti `DASHBOARD_SESSION_MAX_AGE_HOURS` ṣeto opin pipe kukuru. Yi ọrọ igbaniwọle iṣakoso pada lati pari wọn ni ẹẹkan. Titan ipo naa ni a kọ lakoko ti iwọle ọrọ igbaniwọle jẹ alaabo, nitori pe awọn akoko OIDC ti o wa tẹlẹ pari ati iwọle atẹle yoo da lori olupese ti o da ami isọdọtun pada.
- **Yiyipada ipo naa kuro** npa gbogbo awọn ami isọdọtun ti o fipamọ. Wọle jade, iyipada ọrọ igbaniwọle ati ipari igba kan paarẹ wọn paapaa. Igbasilẹ ti o pari ti yọkuro ni kikọ igba atẹle tabi isọdi ti a ṣeto (gbogbo wakati 6), eyikeyi ti o wa ni akọkọ.
- **Yiyipada `oidcIssuer` tabi `oidcClientId`** pari awọn akoko ti o kan ni ayẹwo atẹle wọn. A ko fi ami naa ranṣẹ si olupese titun.
- **Yiyipada awọn ọrọigbaniwọle isakoso** lati awọn ami igba OIDC ti aṣawakiri jade bi daradara. O ni lati wọle nipasẹ olupese lẹẹkansi.
- **Wọlé jade jẹ agbegbe.** O npa ami ti o fipamọ silẹ ṣugbọn ko ṣe fagilee ni olupese.
- **Awọn afẹyinti.** Afẹyinti data ni kikun ni awọn ami ti paroko, bii awọn iwe-ẹri miiran ti o fipamọ. Apa JSON ti okeere ko ṣe.

#### Iyan TOTP wiwọle-meji ifosiwewe (#16619)

Ti forukọsilẹ lati Eto → Aabo; pipa titi onišẹ yoo fi tan-an (`src/server/auth/dashboardMfa.ts`).

- **Ohun ti o bo:** wiwọle ọrọigbaniwọle (`POST /api/auth/login`, eyi ti o nilo `POST /api/auth/mfa/verify`) ati `omniroute connect` (`POST /api/cli/connect`, eyi ti o kọ paṣipaaro-ọrọ igbaniwọle nikan ti o gba koodu naa bi `totp`).
- **Ohun ti ko bo:** OIDC / SSO iwọle (`/api/auth/oidc/callback`) ko beere fun OmniRoute TOTP. O da lori ifosiwewe keji ti olupese idanimo, nitorina fi agbara mu MFA ninu IdP ti OIDC ba ti ṣiṣẹ.
- **Imularada** (Ẹrọ ti o sọnu, ko si awọn koodu imularada ti o ku, tabi ifosiwewe kan ti ko le ṣe idaniloju, fun apẹẹrẹ lẹhin iyipada `STORAGE_ENCRYPTION_KEY` ):
  1. Tun olupin bẹrẹ pẹlu `OMNIROUTE_DISABLE_MFA=true`.
  2. Lori agbalejo funrararẹ (loopback peer ati loopback `Host`, gẹgẹ bi `http://localhost:20128`), wọle pẹlu ọrọ igbaniwọle. Awọn keji ifosiwewe ti wa ni skipped fun awọn ti Oti nikan; gbogbo orisun miiran tun nilo koodu naa.
  3. Ninu Eto → Aabo → Muu ṣiṣẹ, tẹ ọrọ igbaniwọle sii ki o fi koodu naa silẹ ni ofifo. `POST /api/auth/mfa/disable` gba ara kan laisi `code` nikan nigba ti a ṣeto oniyipada ati pe ibeere wa lati ọdọ agbalejo; o tun nilo igba dasibodu ati ọrọ igbaniwọle lọwọlọwọ, ati pe a ṣe ayẹwo bi `auth.mfa.disabled` pẹlu `secondFactor: "recovery_switch"`.
  4. Yọ `OMNIROUTE_DISABLE_MFA` kuro, tun bẹrẹ, ati forukọsilẹ lẹẹkansi ti o ba nilo.

## Awọn kilasi ipa ọna

`src/server/authz/types.ts` asọye mẹta kilasi; eyikeyi ipa ọna ti ko le ṣe ipinpinpin ipinnu ṣubu pada si `MANAGEMENT`.

| Kilasi       | Apejuwe                                                                                                                                                     | Auth beere                                                               |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `PUBLIC`     | Awọn ipa-ọna ailewu taara — iwọle, ijade jade, ipo, ilera, bata bata inu.                                                                                   | Ko si                                                                    |
| `CLIENT_API` | Awọn aaye ipari iṣẹ awoṣe — `/api/v1/*`, `/api/v1beta/*`, pẹlu awọn inagijẹ `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bọtini agbateru nigbati asia ẹya `REQUIRE_API_KEY` ti o munadoko ti ṣiṣẹ |
| `MANAGEMENT` | Awọn oju-iwe Dasibodu, awọn eto, awọn olupese, awọn bọtini, abojuto ati awọn aaye ipari iwadii.                                                             | Dasibodu igba OR Bearer pẹlu `manage` dopin                              |

Awọn iṣe `MANAGEMENT` diẹ ni** onišẹ-nikan** : bọtini `manage` ko to. Gbigbe awọn iwe-ẹri ti a fipamọ sori okeere (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), mimu-pada sipo afẹyinti lori data laaye (`POST /api/db-backups/import` pẹlu `dryRun=true`, `POST /api/db-backups` mu pada nipasẹ id, `POST /api/settings/import-json`), iparun awọn aaye imupadabọ (`DELETE /api/db-backups` nu, ati `PATCH /api/db-backups` nitori idaduro ti o tẹsiwaju n ṣafẹri pruning laifọwọyi lẹhin gbogbo afẹyinti) nilo igba dasibodu, koko-ọrọ CLI agbegbe. Ipinfunni àmi ìsiṣẹpọ (`POST /api/sync/tokens`) ati mimuṣe ami ami wiwọle `admin` CLI (`POST /api/cli/tokens`) nilo igba dasibodu tabi koko-ọrọ CLI agbegbe ni gbogbo ipo iwọle. awọn bọtini API ti eyikeyi iwọn ati awọn ami iraye si `oma_` kii ṣe awọn iwe-ẹri oniṣẹ: wọn gba `403` nigbakugba ti o nilo ọkan. Ṣayẹwo naa ngbe ni `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Yiyipada awọn eto iwọle jẹ oniṣẹ-nikan paapaa: `POST /api/settings/require-login` (ṣeto ọrọ igbaniwọle iṣakoso / toggle `requireLogin`) gba awọn iwe-ẹri wọnyẹn nikan ni kete ti ọrọ igbaniwọle kan wa — window bootstrap akọkọ-ṣiṣe (ko si ọrọ igbaniwọle sibẹsibẹ) ko yipada — ati pe igba dashboard gbọdọ fi `currentPassword` ranṣẹ lati rọpo ọrọ igbaniwọle tabi lati pa iwọle kuro (`403` nigbati o ba sonu tabi aṣiṣe, ti ṣayẹwo `settings.update_failed`). CLI agbegbe ati apẹẹrẹ pẹlu alaabo iwọle tọju ọna imularada ati pe o le ṣeto ọrọ igbaniwọle kan laisi rẹ, nitori awọn mejeeji wa ni owun si agbalejo ti o ni itọsọna data.

Ọrọigbaniwọle tuntun kan dopin awọn akoko dasibodu ati awọn ami amuṣiṣẹpọ ti a gbejade ṣaaju rẹ. Mimu-pada sipo afẹyinti agbalagba mu ọrọ igbaniwọle pada, awọn akoko ati awọn ami amuṣiṣẹpọ bi wọn ṣe wa nigbati o ṣe.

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

Awọn akọle inu ti o gbẹkẹle (ti a ṣalaye ni `src/server/authz/headers.ts`) jẹ** yọ kuro lati awọn ibeere ti nwọle** ṣaaju ki ikasi — awọn alabara ko le ṣaju-gbejade `x-omniroute-auth-*` lati farawe koko-ọrọ kan.

### Awọn adehun imulo

Kilasi ipa ọna kọọkan ni eto imulo ni `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — nigbagbogbo da `allow({ kind: "anonymous", id: "anonymous" })` pada.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — ayokuro Bearer, sooto nipasẹ `validateApiKey()`. Ṣubu si alailorukọ nikan nigbati asia ẹya `REQUIRE_API_KEY` ti o munadoko jẹ alaabo. Asia ti o munadoko jẹ ipinnu nipasẹ `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) nitorinaa Awọn asia Ẹya Dasibodu ati awọn oniyipada ayika ṣe akoso `/api/v1/*`, `/api/v1beta/*`, ati awọn inagijẹ nigbagbogbo; awọn ikuna ipinnu ti kuna ni pipade. Faye gba awọn ibeere dasibodu-igba lori awọn ipa ọna API alabara (pẹlu `/api/v1/models`, ti a lo nipasẹ katalogi awoṣe dasibodu). Nigbati o ba mu Entra ID SSO ṣiṣẹ, Oluduro ti o jẹ apẹrẹ ti o jẹ ami Entra (awọn ipele base64url mẹta, `RS*` alg, `kid`) ni a ṣakoso nipasẹ ẹka SSO** ṣaaju ki o to** `validateApiKey()` ati idajo rẹ jẹ — ti o kẹhin kii yoo ṣubu si ọna bọtini API tabi ẹka ti o bajẹ-si-ailorukọ, nitorinaa ijade olupese idanimọ ko le di iwọle si ṣiṣi. Awọn bọtini API aimi ko ni ipa. Wo [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — gba igba dasibodu, awọn ibeere imuṣiṣẹpọ awoṣe inu (ti o baamu si `/api/providers/[name]/(sync-models|models)`), tabi fo patapata ti `isAuthRequired()` ba pada eke. Pada 403 (`AUTH_001`) nigbati ami Oluduro kan wa ṣugbọn ko wulo, 401 bibẹẹkọ. Paapaa fi agbara mu awọn ipele oluso ipa-ọna (LOCAL_ONLY / ALWAYS_PROTECTED) ṣaaju eyikeyi ẹka auth — wo [Awọn ipele Ẹṣọ Ipa-ọna](../security/ROUTE_GUARD_TIERS.md). awọn ọna LOCAL_ONLY ni `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (loni: `/api/mcp/`) le wọle lati ti kii ṣe loopback nigbati bọtini Bearer ba gbe aaye `manage`/`admin` tabi aaye `mcp:connect` dín (`hasMcpConnectOrManageScope`), tabi pẹlu igba idasibodu ti a fọwọsi; gbogbo awọn ọna LOCAL_ONLY miiran wa ti o muna-loopback laibikita iwọn.

Ilana aṣeyọri da `AuthSubject` pada pẹlu `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Awọn olutọju isalẹ le ka nipasẹ `assertAuth(request, "CLIENT_API")` ni `src/server/authz/assertAuth.ts` dipo ṣiṣiṣẹ auth kannaa.

## Akojọ Awọn ipa ọna gbangba

`src/shared/constants/publicApiRoutes.ts` jẹ atokọ ti o han gbangba:

Awọn akojọ ti wa ni pin nipa** apẹrẹ** , ati pipin jẹ fifuye-rù (GHSA-74g9-q8f6-793h): ìpele kan ti baamu pẹlu `startsWith()`, nitorina o tun baamu gbogbo ọna ti o wa nitosi pinpin awọn ohun kikọ asiwaju rẹ. `/api/usage/om-usage` gẹgẹbi ìpele ti samisi `/api/usage/om-usage<anything>` PUBLIC, ati Nigbamii ti pinnu pe lati `/api/usage/[connectionId]` — oluṣakoso kan ti ko ni ijẹrisi tirẹ.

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

Awọn ipa ọna kika-nikan jẹ ti gbogbo eniyan** nikan** fun awọn ọna ailewu. Akiyesi: `classifyRoute()` yọkuro `/api/v1/*` ati `/api/v1beta/*` kuro ninu isubu PUBLIC-nipasẹ — awọn wọn jẹ `CLIENT_API` nigbagbogbo nitorina eto imulo bọtini Bearer ṣi wa.

## Fífì Route Tuntun Kún Un

### Àpẹẹrẹ 1 — Endpoint API oníbàárà gbangba (Bearer-auth)

Àwọn route lábẹ́ `/api/v1/` àti `/api/v1beta/` ni a máa ń pín sí `CLIENT_API` láìfọwọ́ṣe. Middleware náà ń fipá mú àyẹ̀wò Bearer; àwọn route handler kò nílò láti tún un ṣe, ṣùgbọ́n wọ́n lè ka subject náà bí ó bá wúlò.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... ìlànà handler
}
```

### Àpẹẹrẹ 2 — Endpoint ìṣàkóso (session tàbí Bearer + manage)

Lo `requireManagementAuth()` láti `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... ìlànà handler
}
```

`requireManagementAuth()` máa ń dá `null` padà nígbà àṣeyọrí tàbí `Response` àṣìṣe JSON kan:

- 401 `AUTH_001` "A nílò ìfàṣẹsí" — kò sí credential rárá
- 403 — Bearer tí kò tọ́ **tàbí** Bearer wà ṣùgbọ́n key náà kò ní scope `manage` / `admin`

`hasManageScope(scopes)` máa ń dá true padà fún `"manage"` tàbí `"admin"`.

### Àpẹẹrẹ 3 — Fífì kún àtòjọ ìyọ̀ǹda gbangba

Yan set náà gẹ́gẹ́ bí ìrísí, kì í ṣe nítorí ìrọ̀rùn. Route kan ṣoṣo lọ sínú `PUBLIC_API_ROUTES_EXACT` (tàbí `PUBLIC_READONLY_CORS_API_ROUTES` fún GET-nìkan); subtree gidi nìkan ló yẹ kó lọ sínú `PUBLIC_API_ROUTE_PREFIXES`, ó sì **gbọdọ̀ parí pẹ̀lú `/`**. Fífi route kan ṣoṣo sínú àtòjọ prefix tún máa ń sọ gbogbo path tó wà lẹ́gbẹ̀ẹ́ tí wọ́n ní àwọn àmì ìbẹ̀rẹ̀ kan náà di gbangba — pẹ̀lú àwọn dynamic-segment sibling tí a bá fi kún un lọ́jọ́ iwájú (GHSA-74g9-q8f6-793h). Ṣàfikún àwọn unit test ní `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` àti `tests/unit/authz/classify.test.ts`.

## Awọn aaye

Awọn aaye orukọ mẹta. Oluyẹwo kọọkan n ka awọn okun tirẹ nikan. Ẹgbẹ-si-ẹgbẹ, pẹlu idi ti `manage` kuna `scopeMatches` fun `read:compression` ati idi ti ami wiwọle `read` ko le `PATCH /api/keys/{id}`, jẹ [awọn aaye orukọ agbegbe mẹta](../frameworks/MCP-SERVER.md#three-scope-namespaces).

awọn bọtini API gbe eto `scopes` kan (ti o tọju bi JSON ni `api_keys.scopes`, wo `src/lib/db/apiKeys.ts`).

### Ilana iṣakoso

- `manage` / `admin` — `hasManageScope`. Wiwọle ti nrù si awọn ọna iṣakoso API.
- `mcp:connect`, `self:usage`, `self:account-quota`, ati `policy:bypass-provider-quota` jẹ awọn aaye ibaamu deede. Won joko lode `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` ṣii nikan `/api/mcp/` ti kii ṣe loopback carve-jade.

### MCP ọpa scopes

Katalogi ati awọn ofin ibamu (okun kanna, tabi aaye ti a fifun ni ipari ni `*`): [awọn iwọn irinṣẹ MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` ni `src/shared/constants/mcpScopes.ts` ni atilẹba ti tẹ subset, ko pe ni kikun katalogi. Imudaniloju nṣiṣẹ ni `open-sse/mcp-server/scopeEnforcement.ts` lẹhin `resolveCallerScopeContext()` pinnu awọn aaye lati alaye MCP auth, beere metadata, tabi `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` tan-an ni agbaye (aiyipada `false`), ṣugbọn o jẹ imuṣẹ nigbagbogbo fun olupe HTTP/SSE ti bọtini API ko ni `manage`/`admin` (wo `shouldForceScopeEnforcement()` ni `open-sse/mcp-server/scopeEnforcement.ts`), laibikita asia.

### Wiwọle-àmi dopin

`read` / `write` / `admin` lori awọn ami `oma_live_…`, ni ipo nipasẹ `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Ipo yii kan si iwe-ẹri wiwọle-àmi nikan. Wo [Ijeri Isakoso](../guides/MANAGEMENT-AUTH.md).

## Auth Nilo Toggle

`isAuthRequired()` ni `src/shared/utils/apiAuth.ts` pinnu boya** eyikeyi** auth ti wa ni imuse fun ibeere kan:

- `settings.requireLogin === false` → auth jẹ alaabo agbaye, ayafi fun ipele ti o ni aabo nigbagbogbo (wo [Awọn Tiers Itọju Ipa ọna](../security/ROUTE_GUARD_TIERS.md) ) ati awọn ipe ti o fi iwe `admin` ẹri kan ti o gba, eyiti o nilo iwe-ẹri kanna gẹgẹbi pẹlu iwọle lori: ipinfunni awọn ami amuṣiṣẹpọ, Mining CLI awọn ami iraye si ni eyikeyi iwọn, ati ṣiṣẹda bọtini API `manage`, fifun zq dopin to dopin zq atunbi tabi ṣiṣafihan iru bọtini bẹ (`requireCredentialForManagementScopedKey()` ni `src/lib/api/requireManagementAuth.ts`). Awọn bọtini idawọle nikan wa ni sisi. Kikọ asia ẹya ti o ni aabo kan (`REQUIRE_API_KEY`, awọn asia Aabo miiran, ati SSRF / TLS / MCP-scope / awọn asia apoti iyanrin ti a ṣe akojọ si ni [Awọn asia Ẹya](../reference/FEATURE_FLAGS.md#rest-api) ) ati fifipamọ awọn eto boju-boju PII (`PUT /api/settings/pii`) tun tọju nilo ijẹrisi kan.
- Ko si ọrọ igbaniwọle tunto** ati** ko si `INITIAL_PASSWORD` env var → bootstrap mode faye gba awọn onboarding oluṣeto ati loopback ibeere, ṣugbọn fara nẹtiwọki ibeere tun nilo awọn iwe eri. Iyatọ: kikọ asia ẹya ti o ni aabo ati fifipamọ awọn eto boju-boju PII (`PUT /api/settings/pii`) nilo ijẹrisi paapaa lati loopback, nitorinaa loopback funrararẹ ko to nibẹ.
- Eyikeyi aṣiṣe DB → kuna ni pipade (ni aabo-nipasẹ-aiyipada).

Imudaniloju bọtini API onibara nlo `isRequireApiKeyEnabled()` ni `src/shared/utils/featureFlags.ts`, kii ṣe kika `process.env.REQUIRE_API_KEY` taara. Eyi ṣe pataki fun awọn iṣẹlẹ ti a fi ranṣẹ: toggling `REQUIRE_API_KEY` ni Dashboard → Awọn asia Ẹya ṣe ipamọ DB kan ati pe lẹsẹkẹsẹ yoo kan `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, ati awọn sọwedowo auth alabara-API miiran ti o pin oluranlọwọ yii. Ti ile itaja asia ẹya ko ba le ka, alabara API auth kuna ni pipade ati nilo bọtini kan.

## Àyípadà Tó Fọ́ Ìbámu — v3.8.0

Àwọn endpoint `/api/v1/agents/tasks/*` àti `/api/resilience/model-cooldowns` **ní báyìí nílò ìfàṣẹsí ìṣàkóso** (commit `588a0333`). Àwọn oníbàárà tí wọ́n ti ń fi kọ́kọ́rọ́ API àdáṣe ránṣẹ́ láìsí ìwọ̀n ààyè `manage` máa gba `403`. Ìṣílọ: yálà fún kọ́kọ́rọ́ náà ní ìwọ̀n ààyè `manage` nínú dashboard API Keys, tàbí lo session dashboard tí a ti wọlé sí.

## Àyípadà Ìhùwàsí — v3.8.2

`/api/mcp/*` (server MCP jíjìn) ṣì jẹ́ LOCAL_ONLY ní àiyípẹ̀, ṣùgbọ́n ní báyìí ó ń gba àwọn ìbéèrè tí kì í ṣe loopback nígbà tí header `Authorization: Bearer <api-key>` bá ní ìwọ̀n ààyè `manage`. Ààyè àkànṣe náà jẹ́ dídènà ní kedere fún path kọ̀ọ̀kan nípasẹ̀ `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` nínú `src/server/authz/routeGuard.ts`; prefix LOCAL_ONLY ẹlẹgbẹ́ rẹ̀ `/api/cli-tools/runtime/*` jẹ́ èyí tí a mọ̀ọ́mọ̀ ṣe pé a kò lè kọjá rẹ̀ nítorí pé ó lè dá àwọn subprocess aláìlópin sílẹ̀. Àwọn ìbéèrè aláìlórúkọ sí `/api/mcp/*` láti ibi tí kì í ṣe loopback ṣì ń dá `403 LOCAL_ONLY` padà — àiyípẹ̀ fún path LOCAL_ONLY tuntun èyíkéyìí ṣì jẹ́ loopback nìkan tó muna. Wo [Àwọn Ìpele Route Guard](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Ìdánwò

- Àwọn ìdánwò unit: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Àkójọ àṣẹ gbogbogbò: `tests/unit/public-api-routes.test.ts`.
- Ṣíṣe ìdánwò àfojúsùn: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## N ṣatunṣe aṣiṣe

Opo gigun ti epo nigbagbogbo n ṣe awọn idahun pẹlu:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Fun awọn ibeere ti o ni idaniloju awọn akọle ibeere ti oke (ẹgbẹ-aṣakoso) tun pẹlu:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Lo `assertAuth(req, expectedClass)` inu awọn olutọju — o jabọ `AuthzAssertionError` pẹlu koodu `AUTHZ_NOT_INITIALIZED` ti agbedemeji ti o ba kọja (ṣe iranlọwọ fun mimu awọn atunto iṣeto ni awọn idanwo).

## Wo Pẹ̀lú

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — àmì ìfọwọ́sí fún ojúami kọ̀ọ̀kan
- [COMPLIANCE.md](../security/COMPLIANCE.md) — àkọsílẹ̀ àyẹ̀wò fún àwọn ìṣẹ̀lẹ̀ ìfọwọ́sí
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — àwọn ààyè orúkọ ìpele mẹ́ta àti àtòjọ àwọn irinṣẹ́ MCP
- Orísun: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
