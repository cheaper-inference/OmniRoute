# Authorization Guide (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Foinse na fírinne:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

Tá píblíne údaraithe feasach ar bhealaí OmniRoute a thugann geata do gach iarratas API. Tá rangú** cinntitheach** agus** teip-dúnta** — aon rud nach féidir a rangú a chríochnaíonn suas mar `MANAGEMENT` agus éilíonn seisiún nó comhartha de ghrád bainistíochta. Mínítear ar an leathanach seo an tsamhail d'innealtóirí a dhéanann cothabháil ar bhealaí nó ag dearadh críochphointí nua.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Foinse: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dhá Mhodh Údar

### 1. API Eochair (Iompróir)

Úsáidtear é don OpenAI/Anthropic/Gemini-compatible cliant APIs agus cúpla bealach bainistíochta nuair a bhíonn an raon feidhme `manage` ag an eochair.

```
Authorization: Bearer <api-key>
```

Bailíochtaithe ag `isValidApiKey()` / `extractApiKey()` in `src/sse/services/auth.ts` agus ath-onnmhairithe trí `src/shared/utils/apiAuth.ts`. Glacann an bailíochtóir freisin leis na `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars mar eochracha leanúnacha pastrí (eisiúint #1350).

### 2. Seisiún Deais ( fianán auth_token )

Le haghaidh leathanaigh deais agus oibríochtaí riaracháin.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Ní seisiún é fianán ach amháin nuair a fhíoraíonn an JWT** agus** iompraíonn `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Téann gach tomhaltóir den fhianán (garda bealaigh painéal (`isDashboardSessionAuthenticated()`), athnuachan píblíne authz, croitheadh láimhe WebSocket, freastalaí beo, `/api/settings/require-login`, `/api/auth/status`) tríd an gcúntóir sin. Tá JWTs eile sínithe le `JWT_SECRET` ann — an Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` comharthaí do shealbhóirí eochrach — agus ní seisiúin iad riamh (#13298).

Deimhnithe ag `isDashboardSessionAuthenticated()` in `src/shared/utils/apiAuth.ts`. Déanann an phíblíne an JWT a athnuachan go huathoibríoch nuair a bhíonn níos lú ná 7 lá fágtha aige ina shaolré 30 lá.

Is féidir le seisiún críochnú freisin sula mbeidh a 30 lá suas, mar go dtéann gach minter trí `mintDashboardSessionToken` (am eisiúna `iat` agus id `jti`) agus seiceálann an fíoraitheoir dhá shocrú: `sessionsValidAfter`, socraithe ag athrú pasfhocal agus mar sin gach seisiún a eisítear sula stopann sé ag fíorú (faigheann an brabhsálaí a d'athraigh an focal faire fianán úr), agus `revokedDashboardSessions`, a gcuireann `POST /api/auth/logout` na seisiúin sínithe- `jti` leis. Ní bhíonn éileamh ar sheisiúin a mbíonn eisiúint níos sine acu agus ní fhanann siad bailí go dtí go n-athraítear an chéad phasfhocal. Mura féidir na socruithe a léamh, ní chuirtear muinín sa seisiún.

Glacann roinnt bealaí bainistíochta** ach an oiread** mód: fianán OR `Bearer <key>` nuair a bhíonn an scóip `manage` (nó `admin`) ag an eochair API. Is é seo a chuireann ar chumas an sreabhadh oibre “configurable via API calls” a chuirtear leis in v3.8.

#### Geata logáil isteach roghnach OIDC (#6973)

Tacaíonn logáil isteach admin an deais freisin le** rogha an diúltaithe** sreabhadh OIDC (OpenID Connect) taobh le logáil isteach an phasfhocail réamhshocraithe ní bhaintear logáil isteach pasfhocail — riamh, ní chuirtear leis ach:

- Díchumasaithe mura `settings.oidcEnabled === true`** agus** Tá `oidcIssuer` / `oidcClientId` / `oidcClientSecret` uile cumraithe (Socruithe → Auth). filleann `GET /api/auth/oidc/login` `400` ar shlí eile.
- aimsíonn `GET /api/auth/oidc/login` an `authorization_endpoint` ó `/.well-known/openid-configuration` an eisitheora (titeann sé ar ais go `<issuer>/authorize`), tógann sé an URI athsheolaidh ón iarratas isteach (`x-forwarded-proto` -aware), agus atreoraíonn sé chuig an IdP le `state` randamach atá stóráilte i bhfianán `httpOnly` `oidc_state`.
- bailíochtaíonn `GET /api/auth/oidc/callback` `state`, malartaíonn sé an cód údaraithe, agus fíoraíonn sé síniú an chomhartha ID trí JWKS an eisitheora (`jose`'s `createRemoteJWKSet`, i dtaisce in aghaidh JWKS URI) le seiceálacha `issuer`/`audience`. Teastaíonn liosta `oidcAllowedSubjects` neamhfholamh, polasaí `oidcAdmissionClaim`, nó an dá cheann chun ligean isteach ar an bpainéal. Ní mheaitseálann an liosta ábhar `sub` nó `email` ach amháin nuair a `email_verified === true`. Glacann an beartas um éileamh roghnach cosán éilimh idirscartha poncanna aitheantais (mar shampla, `realm_access.roles`) agus raon de luachanna glactha; caithfidh an t-éileamh réitithe a bheith ina shraith teaghráin ina bhfuil luach inghlactha amháin ar a laghad. Má tá an dá pholasaí cumraithe, caithfidh an dá cheann pas a fháil. Teipeann ar éilimh Missing/malformed dúnta, agus gan ceachtar polasaí diúltóidh an glao ar ais logáil isteach (`not_configured`). Níl aon athrú ar na cumraíochtaí ábhair atá ann cheana féin.
- Go hiondúil mapálann Keycloak róil fearainn ina chomharthaí rochtana, ní gá gur comharthaí ID iad. Chun an ról fearainn `admin` a éileamh , cumraigh mapálaí prótacail don chliant seo a chuimsíonn `realm_access.roles` ina** comhartha ID** , ansin socraigh `oidcAdmissionClaim` go `{ "path": "realm_access.roles", "values": ["admin"] }`. Seiceáil an t-éileamh dearbhán aitheantais don chliant seo sula gceadaítear ligean isteach ról-amháin; ní léann an feidhmchlár róil chomhartha rochtana. Is féidir le diúltú comharthaí IdP-taobh a fhorlíonadh ach ní thagann sé in ionad an tseiceáil taobh iarratais seo.
- Nuair a éiríonn leis, déanann sé an 30 lá céanna `auth_token` JWT an focal faire logáil isteach (`src/app/api/auth/login/route.ts`) , chomh maith le héileamh `oidc: true` a léiríonn conas a osclaíodh an seisiún. Níl aon athrú ar an gcuid eile de phíblíne an tseisiúin ar an deais (uath-athnuachan, bratacha fianán) — ní thagann OIDC ach in ionad conas a dhéantar an fianán a bhualadh, agus ní mar a thugann sé. De réir réamhshocraithe, ní neamhbhailíonn athruithe ar IdP roles/groups na seisiúin OmniRoute atá ann cheana; rialaíonn logáil amach, rothlú pasfhocail, nó dul in éag seisiún a saolré fós. Féach [ar athbhailíochtú seisiúin OIDC](#oidc-session-revalidation) chun é sin a athrú.
- Tá gach socrú `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) i `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): freagraíonn `PATCH /api/settings` `400 PASSWORD_REQUIRED` mura n-iompraíonn an comhlacht an focal faire bainistíochta mar `currentPassword` (`401 PASSWORD_MISMATCH` nuair a bhíonn sé mícheart). diúltaíonn `oidcDisablePasswordLogin` do phasfhocal _login_ (`POST /api/auth/login`) ach coinníonn sé an hash phasfhocal stóráilte, agus seiceálann re-auth `currentPassword` ina choinne fós.
- Tá `corsOrigins` agus `bruteForceProtection` i `SECURITY_IMPACTING_SETTINGS_KEYS` freisin: má scaoiltear ceachtar lagaíonn sé na cosaintí logáil isteach, mar sin glacann siad an t-athúdar `currentPassword` céanna (iarrann an cluaisín Slándála é) agus titeann an t-allmhairiú JSON orthu.
- Tá gach eochair bheartais slándála — na hiontrálacha `SECURITY_IMPACTING_SETTINGS_KEYS`, gach eochair `oidc*` agus staid an tseisiúin deais —** oibreoir-amháin** ar `PATCH /api/settings`: diúltaítear eochair API bainistithe nó comhartha rochtana `oma_` le `403` fiú nuair a sheolann sé an `currentPassword` ceart , agus déantar iniúchadh ar an diúltú mar `settings.update_failed` le `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). Fanann gnáthshocruithe (téama, sainroghanna taispeána) inscríofa le haghaidh eochair `manage` nó comhartha rochtana `admin`. Ní mór do gach sóchán de `/api/settings` féin (agus de `/api/settings/require-login`) freisin an `admin` rochtain-chomhartha scóip (`ADMIN_MUTATION_EXACT_PATHS` i `src/server/authz/accessScopes.ts`, cruinn-cosán mheaitseáil); fanann `GET` `read`, agus na fobhealaí `/api/settings/*` eile (proxies, mainneachtainí teaglama, ailiasanna múnla, comhbhrú, purges ...) an raon feidhme `write` modh-tátal a choinneáil, ach amháin seachfhreastalaí a fhaigheann seoladh nua agus a choinníonn a dintiúir shábháilte (`src/lib/api/savedCredentialAddress.ts`), a bhfuil gá le `admin`.
- scipeann `POST /api/settings/import-json` go ath-auth, mar sin titeann sé gach eochair i `IMPORT_STRIPPED_SETTINGS_KEYS` (comhad céanna) roimh scríobh: an focal faire agus `currentPassword`, gach iontráil `SECURITY_IMPACTING_SETTINGS_KEYS`, agus an staid seisiún painéal (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Ní féidir, mar sin, má dhéantar cúltaca níos sine a iompórtáil, seisiún a tháinig deireadh le hathrú pasfhocal nó síniú amach cheana féin.

#### athbhailíochtú seisiúin OIDC

cuireann `oidcSessionRevalidationMinutes` (réamhshocraithe `0` = as, `1440` ar a mhéad) go gcuireann OmniRoute ceist ar an soláthraí aitheantais arís an féidir le seisiún deais OIDC leanúint ar aghaidh. Is tús réasúnta é `15`. Socraigh é le `PATCH /api/settings`. Caithfidh sé `STORAGE_ENCRYPTION_KEY`; gan ceann teipeann an t-iarratas le `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Ní chuirtear isteach ar sheisiúin pasfhocail agus pasfhocail agus ar chomharthaí OIDC ar `/v1/*`.

**Conas a oibríonn sé.** Ag síniú isteach stóráiltear an comhartha athnuachana ar an bhfreastalaí, criptithe, i dtaifead an tseisiúin sin. Ní chuirtear i bhfianán, i loga nó i bhfreagra API riamh é. Nuair a bheidh an t-eatramh caite, cuireann an chéad iarratas eile ó dhuine a úsáideann an painéal tús le glao caighdeánach `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Comhroinneann iarratais chomhthreomhara glao amháin, agus sábháiltear comhartha athnuachana rothlaithe sula leanann an seisiún ar aghaidh.

| Freagra soláthraí                                                                                    | Toradh                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rath, le comhartha ID don `iss` agus `sub` céanna a sháraíonn na rialacha iontrála                   | Leanann an seisiún ar aghaidh                                                                                                                                                                |
| Rath gan comhartha ID                                                                                | Leanann an seisiún ar aghaidh má tá an liosta ceadaithe reatha fós ag teacht leis an ábhar nó le ríomhphost fíoraithe a shábháiltear ag síniú isteach;** ní dhéantar róil a sheiceáil arís** |
| Comhartha ID neamhbhailí, úsáideoir eile, nó úsáideoir nach n-éiríonn leis cead isteach a thuilleadh | Críochnaíonn an seisiún                                                                                                                                                                      |
| `invalid_grant`                                                                                      | Críochnaíonn an seisiún                                                                                                                                                                      |
| Teorainn ama, earráid líonra, 5xx, nó earráid eile ar nós `invalid_client` (rún mícheart cliaint)    | Atriail gach nóiméad; críochnaíonn an seisiún tar éis 10 nóiméad eile                                                                                                                        |

Diúltaítear seisiún dar críoch gach áit a nglactar leis an bhfianán, agus déantar é a iniúchadh mar `auth.oidc.session_ended` le `reason` agus `sessionFingerprint`. Nuair a chríochnaíonn athrú socruithe roinnt seisiún ag an am céanna, iompraíonn ró amháin a `count` in ionad méarloirg.

**Moill ar chúlghairm.** Is féidir le húsáideoir a bhaintear as an soláthraí leanúint ar aghaidh ag baint úsáide as an deais go dtí an chéad seiceáil eile, mar sin go dtí an t-eatramh. Mura féidir an soláthraí a bhaint amach, nó mura bhfuil sa chluaisín ach vótaíocht, is é an teorainn ná an t-eatramh móide 10 nóiméad. Tá feidhm fós ag gnáthshaolré an tseisiúin: ní féidir leis an modh seo ach deireadh a chur le seisiún níos luaithe.

**Teorainneacha agus fo-iarmhairtí:**

- **Comhartha athnuachana ag teastáil.** Mura bhfilleann an soláthraí aon cheann ar ais, teipeann ar an síniú isteach le `oidc_error=no_refresh_token` seachas seisiún a oscailt nach féidir a sheiceáil. Teastaíonn `offline_access` i `oidcScopes` ó roinnt soláthraithe. D'fhéadfadh go mbeadh comhartha den sórt sin níos faide ná seisiún SSO an tsoláthraí féin, agus mar sin ní fhéadfaidh síniú amach ann deireadh a chur leis an seisiún OmniRoute. Socraigh `oidcSessionRevalidationMinutes` níos giorra ná saolré chomhartha athnuachana an tsoláthraí; ar shlí eile buaileann gach seic le comhartha imithe in éag agus críochnaíonn an seisiún.
- **Teastaíonn comhartha ID athnuaite ó róil.** Ligeann OpenID Connect do sholáthraí é a fhágáil ar lár. Ansin déantar deireadh an deontais a sheiceáil go fóill agus cuirtear an liosta ceadaithe subject/verified-email reatha i bhfeidhm ar an ábhar agus sábhálfar an ríomhphost fíoraithe ag síniú isteach, ach ní thugtar faoi deara ról bainte. Ní shásaíonn comhartha ID athnuaite nach bhfuil an t-éileamh ann nó an ríomhphost fíoraithe a léann do riail iontrála é, agus cuirtear deireadh leis an seisiún.
- **Cluaisíní díomhaoin.** Is féidir athnuachan a áireamh mar ghníomhaíocht ag an soláthraí. Ní osclaíonn ach leathanach, nó iarratas laistigh de nóiméad tar éis ionchur an phointeora nó an mhéarchláir, ceann amháin a spreagadh. Comharthaíonn an painéal ionchur leis an bhfianán `omniroute_active` gearrshaolach, nach dtugann aon rud. Coinníonn cluaisín a fhágtar ar oscailt an vótaíocht, ach diúltaítear dó tar éis an eatraimh móide 10 nóiméad. Nuair a fhilleann an duine, déantar an tseiceáil ansin agus leanann an seisiún má éiríonn leis. Tar éis seiceáil theip beidh an spriocdháta sin críochnaitheach.
- **Ag cur an mód ar siúl** críochnaíonn seisiúin OIDC atá ann cheana féin, toisc nach bhfuil aon chomhartha athnuachana stóráilte acu. Níl aon mharc `oidc` ag seisiúin arna n-oscailt le heisiúint gan an ghné seo agus ní féidir iad a insint seachas seisiúin pasfhocail: maireann siad go dtí go sínítear amach, go n-athraítear pasfhocal nó go rachaidh siad in éag. Cé go gcoimeádtar ceann in úsáid, bogann an athnuachan seisiún sleamhnáin a dhul in éag ar aghaidh, ach amháin má leagann `DASHBOARD_SESSION_MAX_AGE_HOURS` teorainn iomlán níos giorra. Athraigh an pasfhocal bainistíochta chun deireadh a chur leo láithreach. Diúltaítear an mód a chur ar siúl agus síniú isteach pasfhocail díchumasaithe, toisc go mbeadh deireadh leis na seisiúin OIDC atá ann cheana féin agus go mbeadh an chéad síniú isteach eile ag brath ar an soláthraí ag seoladh comhartha athnuachana.
- **An mód a mhúchadh** scriosann sé gach comhartha athnuachana atá stóráilte. Sínigh amach, athrú pasfhocail agus deireadh seisiúin scrios iad freisin. Baintear taifead atá imithe in éag ag an gcéad seisiún eile scríofa nó glantacháin sceidealta (gach 6 huaire), cibé acu is túisce.
- **Athrú `oidcIssuer` nó `oidcClientId`** críochnaíonn na seisiúin lena mbaineann ag a gcéad seiceáil eile. Ní sheoltar an comhartha chuig an soláthraí nua riamh.
- **Athrú ar an focal faire bainistíochta** comharthaí ó seisiún OIDC go brabhsálaí amach chomh maith. Caithfidh sé síniú isteach tríd an soláthraí arís.
- **Tá síniú amach áitiúil.** Scriosann sé an comhartha stóráilte ach ní chúlghairmeann sé ag an soláthraí.
- **Cúltacaí.** Cuimsíonn cúltaca bunachar sonraí iomlán na comharthaí criptithe, cosúil le dintiúir stóráilte eile. Ní dhéanann an chuid JSON d'onnmhairiú.

#### Logáil isteach roghnach dhá fhachtóir TOTP (#16619)

Arna chlárú ó Socruithe → Security; as go dtí go gcuireann an t-oibreoir ar siúl é (`src/server/auth/dashboardMfa.ts`).

- **Cad a chlúdaíonn sé:** logáil isteach pasfhocal (`POST /api/auth/login`, a bhfuil gá ansin `POST /api/auth/mfa/verify`) agus `omniroute connect` (`POST /api/cli/connect`, a dhiúltóidh malartú pasfhocal amháin agus a thógann an cód mar `totp`).
- **Rud nach gclúdaíonn sé:** Ní iarrann síniú isteach OIDC / SSO (`/api/auth/oidc/callback`) an OmniRoute TOTP. Braitheann sé ar dhara fachtóir an tsoláthraí aitheantais féin, mar sin cuir MFA i bhfeidhm sa IdP má tá OIDC cumasaithe.
- **Aisghabháil** (feiste caillte, gan aon cóid aisghabhála fágtha, nó fachtóir nach féidir a fhíorú a thuilleadh, mar shampla tar éis `STORAGE_ENCRYPTION_KEY` athrú):
  1. Atosaigh an freastalaí le `OMNIROUTE_DISABLE_MFA=true`.
  2. Ar an ósta féin ( piaraí loopback agus loopback `Host`, mar shampla `http://localhost:20128`), sínigh isteach leis an bhfocal faire. Léirítear an dara fachtóir don tionscnamh sin amháin; tá an cód fós ag teastáil ó gach tionscnamh eile.
  3. I Socruithe → Security → Díchumasaigh, cuir isteach an focal faire agus fág an cód bán. glacann `POST /api/auth/mfa/disable` comhlacht gan `code` ach amháin cé go bhfuil an athróg socraithe agus tagann an iarraidh ón ósta; tá an seisiún deais agus an pasfhocal reatha de dhíth air fós, agus déantar é a iniúchadh mar `auth.mfa.disabled` le `secondFactor: "recovery_switch"`.
  4. Díshocraigh `OMNIROUTE_DISABLE_MFA`, atosú, agus cláraigh arís más gá.

## Ranganna Bealaigh

sainmhíníonn `src/server/authz/types.ts` trí rang; Titeann aon bhealach nach féidir a rangú go cinntitheach ar ais go `MANAGEMENT`.

| Aicme        | Cur síos                                                                                                                                                              | Údar ag teastáil                                                                    |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `PUBLIC`     | Bealaí sábháilte go soiléir — logáil isteach, logáil amach, stádas, sláinte, bootstrap bordála.                                                                       | Dada                                                                                |
| `CLIENT_API` | Críochphointí múnla a fhreastalaíonn — `/api/v1/*`, `/api/v1beta/*`, móide ailiasanna `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Eochair iompróra nuair atá an bhratach gné `REQUIRE_API_KEY` éifeachtach cumasaithe |
| `MANAGEMENT` | Leathanaigh an phainéil, socruithe, soláthraithe, eochracha, críochphointí riaracháin agus diagnóisic.                                                                | Seisiún painéal OR Iompróir le scóip `manage`                                       |

Tá cúpla gníomh `MANAGEMENT`** oibreoir-amháin** : ní leor eochair `manage`. Easpórtáil dintiúir stóráilte (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), cúltaca thar na sonraí beo a athbhunú (`POST /api/db-backups/import` lena n-áirítear `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), scrios pointí athchóirithe (`DELETE /api/db-backups` glanta, agus `PATCH /api/db-backups` mar gheall ar a choinneáil go leanann sé thiomáineann an bearradh uathoibríoch tar éis gach cúltaca) a cheangal ar seisiún deais, an t-ábhar logála CLI áitiúil díchumasaithe. Teastaíonn seisiún deais nó an t-ábhar áitiúil CLI i ngach modh logála isteach chun comhartha sioncronaithe (`POST /api/sync/tokens`) a eisiúint agus comhartha rochtana `admin` CLI (`POST /api/cli/tokens`) a bhualadh. Ní dintiúir oibreora iad eochracha API d'aon scóip agus comharthaí rochtana `oma_` : faigheann siad `403` nuair a bhíonn ceann ag teastáil. Cónaíonn an tseic i `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Is oibreoir amháin a dhéantar na socruithe logáil isteach a athrú freisin: ní ghlacann `POST /api/settings/require-login` (socraigh an focal faire bainistíochta / scoránaigh `requireLogin`) ach leis na dintiúir sin a luaithe a bhíonn pasfhocal ann — níl an fhuinneog bootstrap den chéad rith (gan focal faire fós) gan athrú — agus ní mór do sheisiún deais `currentPassword` a sheoladh chun an focal faire a athsholáthar nó chun logáil isteach a mhúchadh (`403` nuair a bhíonn sé in easnamh nó `settings.update_failed`). Coinníonn an CLI áitiúil agus sampla le logáil isteach díchumasaithe an cosán athshlánaithe agus féadfaidh siad pasfhocal a shocrú gan é, ós rud é go bhfuil an dá cheann ceangailte leis an ósta ar leis an eolaire sonraí.

Críochnaíonn pasfhocal nua na seisiúin deais agus na comharthaí sioncronaithe a eisíodh roimhe. Má dhéantar cúltaca níos sine a athbhunú, tugtar an pasfhocal, na seisiúin agus na comharthaí sioncronaithe ar ais mar a bhí siad nuair a rinneadh é.

## Píblíne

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

Is iad ceanntásca inmheánacha iontaofa (arna sainmhíniú in `src/server/authz/headers.ts`).** bainte ó iarratais ag teacht isteach** roimh rangú ní féidir le cliaint — `x-omniroute-auth-*` a réamhdhaonra chun aithris a dhéanamh ar ábhar.

### Conarthaí beartais

Tá polasaí ag gach rang bealaigh i `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) Filleann — `allow({ kind: "anonymous", id: "anonymous" })` i gcónaí .
- **`clientApiPolicy`** (`policies/clientApi.ts`) sleachta — Iompróir, bailíochtaíonn sé trí `validateApiKey()`. Ní thagann sé gan ainm ach amháin nuair atá an bhratach gné `REQUIRE_API_KEY` éifeachtach díchumasaithe. Réitítear an bhratach éifeachtach trí `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) agus mar sin rialaíonn Bratacha Gné an Deais agus athróga timpeallachta `/api/v1/*`, `/api/v1beta/*`, agus ailiasanna go comhsheasmhach; teipeanna réititheora dúnta. Ceadaíonn sé iarratais ar sheisiúin deais ar bhealaí API cliant (lena n-áirítear `/api/v1/models`, a úsáideann catalóg mhúnla an deais). Nuair atá Entra ID SSO cumasaithe, láimhseálann an brainse SSO Iompróir atá ina chomhartha Entra go struchtúrach (trí dheighleog base64url, `RS*` alg, `kid`)** roimhe** `validateApiKey()` agus is é an fíorasc deiridh — ní thiteann sé riamh go dtí an cosán API-eochair nó an brainse díghrádaithe go anaithnid, mar sin ní féidir briseadh soláthraí aitheantais a bheith ina rochtain oscailte. Níl aon tionchar ar eochracha statach API. Féach [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) glacann — le seisiún deais, iarratais ar shioncronú múnla inmheánach (mar a mheaitseáiltear le `/api/providers/[name]/(sync-models|models)`), nó scipeann sé go hiomlán má fhilleann `isAuthRequired()` bréagach. Filleann sé 403 (`AUTH_001`) nuair a bhíonn comhartha Iompróra i láthair ach neamhbhailí, 401 murach é. Chomh maith leis sin cuireann sé i bhfeidhm na sraitheanna garda bealaigh (LOCAL_ONLY / ALWAYS_PROTECTED) roimh aon bhrainse údaráis — féach [Sraitheanna Garda Bealaigh](../security/ROUTE_GUARD_TIERS.md). Is féidir cosáin LOCAL_ONLY i `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (lá atá inniu ann: `/api/mcp/`) a rochtain ó neamh-lúb nuair a iompraíonn an eochair Iompróir an raon feidhme `manage`/`admin` nó an raon feidhme caol `mcp:connect` (`hasMcpConnectOrManageScope`), nó le seisiún fíordheimhnithe ar an deais; fanann gach cosán LOCAL_ONLY eile docht-lúb beag beann ar raon feidhme.

Tugann polasaí rathúil `AuthSubject` le `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Is féidir le láimhseálaithe iartheachtacha é a léamh trí `assertAuth(request, "CLIENT_API")` in `src/server/authz/assertAuth.ts` in ionad loighic an údair a athrith.

## Liosta Bealaí Poiblí

Is é `src/shared/constants/publicApiRoutes.ts` an ceadliosta sainráite:

Tá an liosta roinnte de réir** cruth** , agus tá an scoilt ualachiompartha (GHSA-74g9-q8f6-793h): déantar réimír a mheaitseáil le `startsWith()`, mar sin de réir mar a mheaitseálann sé gach cosán in aice láimhe agus na príomhcharachtair á roinnt aige. `/api/usage/om-usage` mar réimír marcáilte `/api/usage/om-usage<anything>` PUBLIC, agus socraíonn Next go `/api/usage/[connectionId]` — láimhseálaí gan aon údarás dá chuid féin.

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

Tá bealaí inléite amháin poiblí** amháin** le haghaidh modhanna sábháilte. Nóta: ní áirítear `classifyRoute()` `/api/v1/*` agus `/api/v1beta/*` ón PUBLIC titim-trí — iad siúd atá i gcónaí `CLIENT_API` agus mar sin tá feidhm fós ag an mbeartas Iompróra-eochair.

## Bealach Nua a Chur Leis

### Patrún 1 — Críochphointe poiblí API cliaint (fíordheimhniú Bearer)

Aicmítear bealaí faoi `/api/v1/` agus `/api/v1beta/` mar `CLIENT_API` go huathoibríoch. Forfheidhmíonn an lárearraí an tseiceáil Bearer; ní gá do láimhseálaithe bealaigh í a dhéanamh arís, ach is féidir leo an t-ábhar a léamh más úsáideach é.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... loighic an láimhseálaí
}
```

### Patrún 2 — Críochphointe bainistíochta (seisiún nó Bearer + manage)

Úsáid `requireManagementAuth()` ó `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... loighic an láimhseálaí
}
```

Filleann `requireManagementAuth()` `null` ar éirigh leis, nó `Response` earráide JSON:

- 401 `AUTH_001` "Authentication required" — níl aon dintiúir ann ar chor ar bith
- 403 — Bearer neamhbhailí **nó** Bearer i láthair ach níl an raon feidhme `manage` / `admin` ag an eochair

Filleann `hasManageScope(scopes)` true i gcás `"manage"` nó `"admin"`.

### Patrún 3 — Cur leis an liosta ceada poiblí

Roghnaigh an tacar de réir crutha, ní de réir áisiúlachta. Cuirtear bealach aonair in `PUBLIC_API_ROUTES_EXACT` (nó in `PUBLIC_READONLY_CORS_API_ROUTES` más bealach GET-amháin é); ní chuirtear ach fíorfhochraobh in `PUBLIC_API_ROUTE_PREFIXES`, agus **ní mór di críochnú le `/`**. Má chuirtear bealach aonair sa liosta réimíreanna, foilsítear gach cosán cóngarach a bhfuil na carachtair thosaigh chéanna aige freisin — lena n-áirítear siblíní deighleoige dinimiciúla a chuirfear leis níos déanaí (GHSA-74g9-q8f6-793h). Nuashonraigh na tástálacha aonaid ag `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` agus `tests/unit/authz/classify.test.ts`.

## Scóip

Trí spás ainm. Ní léann gach seiceálaí ach a chuid teaghráin féin. Is é an taobh le taobh, lena n-áirítear cén fáth a theipeann ar `manage` `scopeMatches` do `read:compression` agus cén fáth nach féidir le comhartha rochtana `read` `PATCH /api/keys/{id}`, ná [Trí ainmspás scóip](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Iompraíonn eochracha API eagar `scopes` (stóráilte mar JSON i `api_keys.scopes`, féach `src/lib/db/apiKeys.ts`).

### Raon feidhme bainistíochta

- `manage` / `admin` — `hasManageScope`. Rochtain iompróra ar bhealaí bainistíochta API.
- Is scóip bheacht-mheaitseála breisithe iad `mcp:connect`, `self:usage`, `self:account-quota`, agus `policy:bypass-provider-quota`. Suíonn siad lasmuigh `MANAGEMENT_API_KEY_SCOPES`. Ní osclaíonn `mcp:connect` ach an `/api/mcp/` neamh-lúb carve-out.

### scóip uirlisí MCP

Catalóg agus rialacha meaitseála (teaghrán comhionann, nó raon feidhme deonaithe a chríochnaíonn le `*`): [scopes uirlisí MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). Is `MCP_SCOPE_LIST` in `src/shared/constants/mcpScopes.ts` an fothacar clóscríofa bunaidh, ní an chatalóg iomlán sin. Ritheann forfheidhmiú i `open-sse/mcp-server/scopeEnforcement.ts` tar éis `resolveCallerScopeContext()` scóip ó MCP auth info a réiteach, meiteashonraí a iarraidh, nó `OMNIROUTE_MCP_SCOPES`. cuireann `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ar siúl ar fud an domhain é (réamhshocraithe `false`), ach cuirtear i bhfeidhm i gcónaí é do ghlaoiteoir HTTP/SSE a bhfuil easpa `manage`/`admin` ag a eochair API (féach `shouldForceScopeEnforcement()` i `open-sse/mcp-server/scopeEnforcement.ts`), beag beann ar an mbratach.

### Scóip chomhartha rochtana

`read` / `write` / `admin` ar chomharthaí `oma_live_…`, rangaithe de réir `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Ní bhaineann an céim seo ach leis an chomhartha rochtana amháin. Féach [Fíordheimhniú Bainistíochta](../guides/MANAGEMENT-AUTH.md).

## Údar ag Teastáil Scoránaigh

Cinneann `isAuthRequired()` in `src/shared/utils/apiAuth.ts` cé acu** ar bith** cuirtear an t-údar i bhfeidhm le haghaidh iarratais:

- tá `settings.requireLogin === false` → auth díchumasaithe ar fud an domhain, ach amháin an tsraith atá faoi chosaint i gcónaí (féach [Sraitheanna an Gharda Slí](../security/ROUTE_GUARD_TIERS.md) ) agus na glaonna a thugann dintiúr a nglacann sé leis, a bhfuil an dintiúir chéanna ag teastáil uathu agus atá le logáil isteach: ag eisiúint éarlaisí sioncronaithe, ag miontú comharthaí rochtana CLI ag aon scóip, agus ag cruthú eochair API leis an `manage`/`admin` key scope to regen scope a dheonú nó a nochtadh, ag nochtadh na heochrach sin chun raon feidhme a dheonú nó a nochtadh. eochair (`requireCredentialForManagementScopedKey()` i `src/lib/api/requireManagementAuth.ts`). Fanann eochracha tátail amháin ar oscailt. Bratach gné chosanta a scríobh (`REQUIRE_API_KEY`, na bratacha Slándála eile, agus na bratacha SSRF / TLS / MCP-scope / sandbox atá liostaithe i [Bratacha Gné](../reference/FEATURE_FLAGS.md#rest-api) ) agus na socruithe um chumhdach PII (`PUT /api/settings/pii`) a shábháil freisin, ní mór dintiúir i gcónaí.
- Níl aon phasfhocal cumraithe** agus** ní cheadaíonn modh bootstrap `INITIAL_PASSWORD` env var → an draoi bordála agus iarratais loopback, ach tá dintiúir fós ag teastáil ó iarratais líonra nochta. Eisceacht: scríobh bratach gné chosanta agus a shábháil ar na socruithe chumhdaigh PII (`PUT /api/settings/pii`) gá dintiúir fiú ó loopback, mar sin ní leor loopback ann féin.
- Theipeann ar aon earráid DB → dúnta (slán de réir réamhshocraithe).

Úsáideann cliant forfheidhmithe API key `isRequireApiKeyEnabled()` in `src/shared/utils/featureFlags.ts`, ní léamh `process.env.REQUIRE_API_KEY` díreach. Baineann sé seo le cásanna imlonnaithe: déanann scoránú `REQUIRE_API_KEY` i Deais → Feature Flags sáruithe DB a stóráil agus bíonn tionchar láithreach aige ar `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, agus seiceálacha údaráis cliant-API eile a roinneann an cúntóir seo. Murar féidir an stór brataí gné a léamh, ní dhúntar cliant API auth agus teastaíonn eochair.

## Athrú Bristeach — v3.8.0

Teastaíonn fíordheimhniú bainistíochta **anois** ó na críochphointí `/api/v1/agents/tasks/*` agus `/api/resilience/model-cooldowns` (tiomantas `588a0333`). Faigheann cliaint a sheol eochair API ghnáth gan an scóip `manage` roimhe seo freagra `403`. Aistriú: tabhair an scóip `manage` don eochair i ndeais na nEochracha API, nó úsáid seisiún deaise ina bhfuil tú logáilte isteach.

## Athrú Iompraíochta — v3.8.2

Tá `/api/mcp/*` (an cianfhreastalaí MCP) fós LOCAL_ONLY de réir réamhshocraithe, ach glacann sé anois le hiarratais neamh-loopback nuair a bhíonn an scóip `manage` sa cheanntásc `Authorization: Bearer <api-key>`. Geataítear an díolúine go sainráite de réir conair trí `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` in `src/server/authz/routeGuard.ts`; ní féidir dul timpeall ar an réimír ghaolmhar LOCAL_ONLY `/api/cli-tools/runtime/*` d’aon ghnó toisc gur féidir léi fophróisis threallacha a thosú. Leanann iarratais anaithnide chuig `/api/mcp/*` ó fhoinsí neamh-loopback de `403 LOCAL_ONLY` a thabhairt ar ais — is é dian-loopback an réamhshocrú i gcónaí d’aon chonair nua LOCAL_ONLY. Féach [Sraitheanna Garda Bealaigh](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Tástáil

- Tástálacha aonaid: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Liosta ceada poiblí: `tests/unit/public-api-routes.test.ts`.
- Rith dírithe: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Dífhabhtaithe

Stampálann an píblíne freagraí i gcónaí le:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

I gcás iarratais fhíordheimhnithe, áirítear na ceannteidil iarratais in aghaidh an tsrutha (taobh láimhseálaí):

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Bain úsáid as `assertAuth(req, expectedClass)` láimhseálaithe taobh istigh — caitheann sé `AuthzAssertionError` le cód `AUTHZ_NOT_INITIALIZED` má seachnaítear an lárearraí (cabhrach chun aischéimnithe cumraíochta a ghabháil i dtrialacha).

## Féach Freisin

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — marcóir fíordheimhnithe in aghaidh an cheannphointe
- [COMPLIANCE.md](../security/COMPLIANCE.md) — logáil iniúchta d'imeachtaí fíordheimhnithe
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — trí spásainm scóip agus catalóg scóip uirlise MCP
- Foinse: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
