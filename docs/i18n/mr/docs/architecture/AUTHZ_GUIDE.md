# Authorization Guide (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **सत्याचा स्रोत:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute कडे रूट-अवेअर ऑथोरायझेशन पाइपलाइन आहे जी प्रत्येक API विनंतीला गेट करते. वर्गीकरण आहे** निर्धारवादी** आणि** अयशस्वी-बंद** — ज्याचे वर्गीकरण करता येत नाही ते `MANAGEMENT` म्हणून संपते आणि सत्र किंवा व्यवस्थापन-दर्जाच्या टोकनची मागणी करते. हे पृष्ठ अभियंता मार्गांची देखभाल करण्यासाठी किंवा नवीन एंडपॉइंट डिझाईन करण्यासाठी मॉडेलचे वर्णन करते.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> स्रोत: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## दोन प्रमाणीकरण मोड

### 1. API की (वाहक)

जेव्हा की मध्ये `manage` स्कोप असतो तेव्हा OpenAI/Anthropic/Gemini-compatible क्लायंट APIs आणि काही व्यवस्थापन मार्गांसाठी वापरले जाते.

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts` मध्ये `isValidApiKey()` / `extractApiKey()` द्वारे प्रमाणित केले आणि `src/shared/utils/apiAuth.ts` द्वारे पुन्हा निर्यात केले. प्रमाणीकरणकर्ता `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ला पर्सिस्टंट पासथ्रू की ( #1350) म्हणून स्वीकारतो.

### 2. डॅशबोर्ड सत्र (auth_token कुकी)

डॅशबोर्ड पृष्ठे आणि प्रशासक ऑपरेशन्ससाठी.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

जेव्हा JWT सत्यापित करते तेव्हाच कुकी एक सत्र असते** आणि** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) वाहून नेतो. कुकीचा प्रत्येक ग्राहक (डॅशबोर्ड रूट गार्ड (`isDashboardSessionAuthenticated()`), authz पाइपलाइन रिफ्रेश, WebSocket हँडशेक, लाइव्ह सर्व्हर, `/api/settings/require-login`, `/api/auth/status`) त्या मदतनीसमधून जातो. `JWT_SECRET` सह स्वाक्षरी केलेले इतर JWTs — Cursor CLI पासथ्रू — की धारकांसाठी `iss "omniroute" / aud "cursor-cli"` टोकन अस्तित्वात आहेत आणि ते कधीही सत्र नाहीत (#13298).

`src/shared/utils/apiAuth.ts` मध्ये `isDashboardSessionAuthenticated()` द्वारे सत्यापित. 30 दिवसांच्या आयुष्यात 7 दिवसांपेक्षा कमी दिवस शिल्लक असताना पाइपलाइन JWT ला स्वयं-रिफ्रेश करते.

सत्र 30 दिवस पूर्ण होण्यापूर्वी देखील समाप्त होऊ शकते, कारण प्रत्येक मिंटर `mintDashboardSessionToken` (समस्या वेळ `iat` आणि id `jti`) मधून जातो आणि सत्यापनकर्ता दोन सेटिंग्ज तपासतो: `sessionsValidAfter`, पासवर्ड बदलाद्वारे सेट केला जातो म्हणून प्रत्येक सत्र सत्यापित करणे थांबवण्यापूर्वी जारी केले जाते (पासवर्ड बदललेल्या ब्राउझरला एक नवीन कुकी मिळते), आणि `revokedDashboardSessions`' सत्र जोडण्यासाठी साइन आउट `jti`. `POST /api/auth/logout` जुन्या रिलीझद्वारे मिंट केलेल्या सत्रांमध्ये कोणताही दावा केला जात नाही आणि पहिला पासवर्ड बदलेपर्यंत वैध राहतो. सेटिंग्ज वाचता येत नसल्यास, सत्र विश्वसनीय नाही.

काही व्यवस्थापन मार्ग स्वीकारतात** एकतर** मोड: API की मध्ये `manage` (किंवा `admin`) स्कोप असेल तेव्हा कुकी OR `Bearer <key>`. हे v3.8 मध्ये जोडलेले " API कॉलद्वारे कॉन्फिगर करण्यायोग्य" कार्यप्रवाह सक्षम करते.

#### पर्यायी OIDC लॉगिन गेट (#6973)

डॅशबोर्ड प्रशासक लॉगिन देखील समर्थन करते** निवड करा** OIDC (OpenID Connect) प्रवाह डीफॉल्ट पासवर्ड लॉगिनसह — पासवर्ड लॉगिन कधीही काढला जात नाही, फक्त पूरक आहे:

- `settings.oidcEnabled === true` शिवाय अक्षम** आणि** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` सर्व कॉन्फिगर केलेले आहेत (सेटिंग्ज → Auth). `GET /api/auth/oidc/login` अन्यथा `400` परत करते.
- `GET /api/auth/oidc/login` जारीकर्त्याच्या `/.well-known/openid-configuration` वरून `authorization_endpoint` शोधतो ( `<issuer>/authorize` वर परत येतो), येणाऱ्या विनंतीवरून URI पुनर्निर्देशित करतो (`x-forwarded-proto` -aware), आणि `httpOnly` `oidc_state` कुकीमध्ये संग्रहित यादृच्छिक `state` सह IdP वर पुनर्निर्देशित करतो.
- `GET /api/auth/oidc/callback` `state` प्रमाणित करते, अधिकृतता कोडची देवाणघेवाण करते आणि `issuer`/`audience` धनादेशांसह जारीकर्त्याच्या JWKS (`jose`'s `createRemoteJWKSet`, कॅश्ड प्रति JWKS URI) द्वारे ID टोकनची स्वाक्षरी सत्यापित करते. डॅशबोर्ड प्रवेशासाठी `oidcAllowedSubjects` यादी, `oidcAdmissionClaim` धोरण किंवा दोन्ही आवश्यक आहे. विषय सूची `sub` किंवा `email` शी जुळते तेव्हाच `email_verified === true`. पर्यायी हक्क धोरण डॉट-विभक्त आयडी-टोकन हक्क मार्ग (उदाहरणार्थ, `realm_access.roles`) आणि स्वीकारलेल्या मूल्यांचा ॲरे घेते; निराकरण केलेला दावा किमान एक स्वीकृत मूल्य असलेल्या स्ट्रिंगचा ॲरे असणे आवश्यक आहे. दोन्ही पॉलिसी कॉन्फिगर केली असल्यास, दोन्ही पास होणे आवश्यक आहे. Missing/malformed दावे अयशस्वी बंद झाले आणि कोणत्याही धोरणाशिवाय कॉलबॅक लॉगिन नाकारते (`not_configured`). विद्यमान केवळ-विषय कॉन्फिगरेशन अपरिवर्तित सुरू आहेत.
- कीक्लोक सामान्यत: ऍक्सेस टोकनमध्ये क्षेत्रीय भूमिकांचा नकाशा बनवतो, ID टोकन आवश्यक नाही. रिअलम रोल `admin` आवश्यक करण्यासाठी, या क्लायंटसाठी एक प्रोटोकॉल मॅपर कॉन्फिगर करा ज्यामध्ये `realm_access.roles` समाविष्ट आहे**ID टोकन** , नंतर `oidcAdmissionClaim` ला `{ "path": "realm_access.roles", "values": ["admin"] }` सेट करा. केवळ भूमिका प्रवेश सक्षम करण्यापूर्वी या क्लायंटसाठी वास्तविक ID-टोकन दावा तपासा; अनुप्रयोग प्रवेश-टोकन भूमिका वाचत नाही. आयडीपी-साइड टोकन नकार पूरक असू शकतो परंतु या ऍप्लिकेशन-साइड चेकची जागा घेत नाही.
- यशस्वी झाल्यावर ते त्याच 30-दिवसांच्या `auth_token` JWT पासवर्ड लॉगिन समस्या (`src/app/api/auth/login/route.ts`), तसेच सत्र कसे उघडले गेले हे चिन्हांकित करणारा `oidc: true` दावा टाकते. उर्वरित डॅशबोर्ड सेशन पाइपलाइन (ऑटो-रिफ्रेश, कुकी फ्लॅग) अपरिवर्तित आहे — OIDC केवळ कुकी कशी मिंट केली जाते ते बदलते, ते काय देते ते नाही. डीफॉल्टनुसार, IdP roles/groups मधील बदल विद्यमान OmniRoute सत्रे अवैध करत नाहीत; लॉगआउट, पासवर्ड रोटेशन किंवा सेशन एक्सपायरी अजूनही त्यांचे आयुष्य नियंत्रित करते. ते बदलण्यासाठी [OIDC सत्र पुनर्मूल्यांकन](#oidc-session-revalidation) पहा.
- प्रत्येक `oidc*` सेटिंग (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) हे `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) मध्ये आहे : `PATCH /api/settings` उत्तर देते `400 PASSWORD_REQUIRED` उत्तर देते जोपर्यंत व्यवस्थापन पासवर्ड `currentPassword` असेल (व्यवस्थापन पासवर्ड म्हणून चुकीचा`401 PASSWORD_MISMATCH` ). `oidcDisablePasswordLogin` पासवर्ड _login_ (`POST /api/auth/login`) नाकारतो परंतु संग्रहित पासवर्ड हॅश ठेवतो आणि पुन्हा-ऑथ अजूनही `currentPassword` तपासते.
- `corsOrigins` आणि `bruteForceProtection` देखील `SECURITY_IMPACTING_SETTINGS_KEYS` मध्ये आहेत: एकतर सैल केल्याने लॉगिन संरक्षण कमकुवत होते, म्हणून ते समान `currentPassword` री-ऑथ घेतात (सुरक्षा टॅब त्यासाठी विचारतो) आणि JSON आयात त्यांना ड्रॉप करते.
- प्रत्येक सुरक्षा-पॉलिसी की — the `SECURITY_IMPACTING_SETTINGS_KEYS` नोंदी, प्रत्येक `oidc*` की आणि डॅशबोर्ड सत्राची स्थिती — आहे** केवळ ऑपरेटर** `PATCH /api/settings` वर: मॅनेज-स्कोप्ड API की किंवा `oma_` ऍक्सेस टोकन योग्य `currentPassword` पाठवले तरीही `403` सह नकार दिला जातो आणि नकार `reason: OPERATOR_REQUIRED` ( `src/lib/api/operatorCredential.ts` मध्ये`requireOperatorCredential()` ) सह `settings.update_failed` म्हणून ऑडिट केला जातो. सामान्य सेटिंग्ज (थीम, प्रदर्शन प्राधान्ये) `manage` की किंवा `admin` प्रवेश टोकनसाठी लिहिण्यायोग्य राहतात. `/api/settings` च्या प्रत्येक उत्परिवर्तनासाठी (आणि `/api/settings/require-login` च्या) देखील `admin` ऍक्सेस-टोकन स्कोप आवश्यक आहे ( `src/server/authz/accessScopes.ts` मध्ये`ADMIN_MUTATION_EXACT_PATHS`, अचूक-पाथ जुळणे); `GET` राहते `read`, आणि इतर `/api/settings/*` उप-मार्ग (प्रॉक्सी, कॉम्बो डीफॉल्ट, मॉडेल उपनाम, कॉम्प्रेशन, पर्जेस...) पद्धत-अनुमानित `write` स्कोप ठेवतात.
- `POST /api/settings/import-json` ते पुन्हा-ऑथ वगळते, त्यामुळे ते लिहिण्यापूर्वी `IMPORT_STRIPPED_SETTINGS_KEYS` मधील प्रत्येक की (समान फाइल) टाकते: पासवर्ड आणि `currentPassword`, प्रत्येक `SECURITY_IMPACTING_SETTINGS_KEYS` एंट्री आणि डॅशबोर्ड सत्र स्थिती (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). त्यामुळे जुना बॅकअप आयात केल्याने पासवर्ड बदललेले किंवा साइन-आउट आधीच संपलेले सत्र पुन्हा चालू करू शकत नाही.

#### OIDC सत्र पुनर्प्रमाणीकरण

`oidcSessionRevalidationMinutes` (डिफॉल्ट `0` = बंद, जास्तीत जास्त `1440`) OmniRoute ओळख प्रदात्याला OIDC डॅशबोर्ड सत्र सुरू ठेवू शकते का हे पुन्हा विचारण्यास प्रवृत्त करते. `15` ही वाजवी सुरुवात आहे. ते `PATCH /api/settings` सह सेट करा. त्याला `STORAGE_ENCRYPTION_KEY` आवश्यक आहे; एक शिवाय विनंती `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` सह अयशस्वी होते. `/v1/*` वरील पासवर्ड आणि पासकी सत्रे आणि OIDC टोकन प्रभावित होत नाहीत.

**ते कसे कार्य करते.** साइन-इन करताना रीफ्रेश टोकन सर्व्हरवर संग्रहित केले जाते, एनक्रिप्ट केलेले, त्या सत्राच्या रेकॉर्डमध्ये. हे कधीही कुकी, लॉग किंवा API प्रतिसादात ठेवले जात नाही. एकदा मध्यांतर संपल्यानंतर, डॅशबोर्ड वापरणाऱ्या व्यक्तीची पुढील विनंती मानक `grant_type=refresh_token` कॉल (`src/lib/auth/oidcSessionRevalidation.ts`) ट्रिगर करते. समांतर विनंत्या एक कॉल सामायिक करतात आणि सत्र सुरू ठेवण्यापूर्वी एक फिरवलेला रीफ्रेश टोकन जतन केला जातो.

| प्रदाता उत्तर                                                                         | परिणाम                                                                                                                                |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| प्रवेशाचे नियम पास करणाऱ्या समान `iss` आणि `sub` साठी ID टोकनसह यश                      | सत्र सुरूच आहे                                                                                                                            |
| ID टोकनशिवाय यश                                                                     | सध्याची अनुमती यादी अद्याप विषयाशी किंवा साइन इन करताना सेव्ह केलेल्या सत्यापित ईमेलशी जुळत असल्यास सत्र सुरू राहील;** भूमिका पुन्हा तपासल्या जात नाहीत** |
| अवैध ID टोकन, दुसरा वापरकर्ता, किंवा एक वापरकर्ता जो यापुढे प्रवेश पास करणार नाही            | सत्र संपते                                                                                                                               |
| `invalid_grant`                                                                     | सत्र संपते                                                                                                                               |
| कालबाह्य, नेटवर्क त्रुटी, 5xx किंवा दुसरी त्रुटी जसे की `invalid_client` (एक चुकीचे क्लायंट रहस्य) | प्रत्येक मिनिटाला पुन्हा प्रयत्न केला; सत्र आणखी 10 मिनिटांनंतर संपेल                                                                              |

जिथे कुकी स्वीकारली जाते तिथे संपलेले सत्र नाकारले जाते आणि `reason` आणि `sessionFingerprint` सह `auth.oidc.session_ended` म्हणून ऑडिट केले जाते.

**रद्दीकरण विलंब.** प्रदात्यावर काढलेला वापरकर्ता पुढील तपासणी होईपर्यंत डॅशबोर्ड वापरत राहू शकतो, त्यामुळे मध्यांतरापर्यंत. प्रदात्यापर्यंत पोहोचणे शक्य नसल्यास, किंवा टॅब केवळ मतदान करत असल्यास, मर्यादा मध्यांतर अधिक 10 मिनिटे आहे. सामान्य सत्र आजीवन अद्याप लागू होते: हा मोड केवळ सत्र आधी समाप्त करू शकतो.

**मर्यादा आणि दुष्परिणाम:**

- **टोकन रिफ्रेश करणे आवश्यक आहे.** प्रदात्याने काहीही परत न केल्यास, तपासले जाऊ शकत नाही असे सत्र उघडण्याऐवजी `oidc_error=no_refresh_token` सह साइन-इन अयशस्वी होते. काही प्रदात्यांना `oidcScopes` मध्ये `offline_access` आवश्यक आहे. असे टोकन प्रदात्याच्या स्वतःच्या SSO सत्रापेक्षा जास्त काळ टिकू शकते, त्यामुळे तेथे साइन आउट केल्याने OmniRoute सत्र संपुष्टात येणार नाही. प्रदात्याच्या रीफ्रेश टोकनच्या आयुष्यापेक्षा लहान `oidcSessionRevalidationMinutes` सेट करा; अन्यथा प्रत्येक चेक कालबाह्य टोकन पूर्ण करतो आणि सत्र समाप्त करतो.
- **भूमिकांना रीफ्रेश केलेले ID टोकन आवश्यक आहे.** OpenID Connect प्रदात्याला ते वगळू देते. त्यानंतर अनुदानाची समाप्ती अद्याप तपासली जाते आणि वर्तमान subject/verified-email अनुमत सूची विषयावर लागू केली जाते आणि साइन इन करताना सेव्ह केलेला ईमेल सत्यापित केला जातो, परंतु काढलेली भूमिका लक्षात घेतली जात नाही. रीफ्रेश केलेले ID टोकन ज्यात दावा किंवा सत्यापित ईमेल नसलेला तुमचा प्रवेश नियम वाचतो तो पास होत नाही आणि सत्र संपते.
- **निष्क्रिय टॅब.** रिफ्रेश प्रदात्यावरील क्रियाकलाप म्हणून मोजले जाऊ शकते. फक्त एखादे पृष्ठ उघडणे, किंवा पॉइंटर किंवा कीबोर्ड इनपुटच्या एका मिनिटात विनंती, एक ट्रिगर करते. डॅशबोर्ड अल्पकालीन `omniroute_active` कुकीसह इनपुट सिग्नल करतो, जे काहीही देत नाही. उघडलेला टॅब मतदान चालू ठेवतो, परंतु मध्यांतर अधिक 10 मिनिटांनंतर नाकारला जातो. जेव्हा ती व्यक्ती परत येते, तेव्हा चेक बनवला जातो आणि तो पास झाल्यास सत्र चालू राहते. अयशस्वी तपासणीनंतर अंतिम मुदत आहे.
- **मोड चालू करत आहे** विद्यमान OIDC सत्र समाप्त करते, कारण त्यांच्याकडे कोणतेही संचयित रिफ्रेश टोकन नाही. या वैशिष्ट्याशिवाय रिलीझद्वारे उघडलेल्या सत्रांना कोणतेही `oidc` चिन्ह नसते आणि पासवर्ड सत्रांशिवाय ते सांगितले जाऊ शकत नाही: ते साइन-आउट, पासवर्ड बदलणे किंवा कालबाह्य होईपर्यंत टिकतात. एक वापरात असताना, स्लाइडिंग सत्र नूतनीकरण त्याची एक्सपायरी पुढे सरकते, जोपर्यंत `DASHBOARD_SESSION_MAX_AGE_HOURS` कमी पूर्ण मर्यादा सेट करत नाही. त्यांना एकाच वेळी समाप्त करण्यासाठी व्यवस्थापन पासवर्ड बदला. संकेतशब्द साइन-इन अक्षम असताना मोड चालू करण्यास नकार दिला जातो, कारण विद्यमान OIDC सत्रे संपतात आणि पुढील साइन-इन रिफ्रेश टोकन परत करणाऱ्या प्रदात्यावर अवलंबून असते.
- **मोड बंद करत आहे** सर्व संग्रहित रिफ्रेश टोकन हटवते. साइन-आउट, पासवर्ड बदलणे आणि सत्राच्या शेवटी ते देखील हटवा. कालबाह्य झालेले रेकॉर्ड पुढील सत्रात लिहून काढले जाते किंवा क्लीनअप (प्रत्येक 6 तासांनी), जे आधी येते ते काढून टाकले जाते.
- **`oidcIssuer` किंवा `oidcClientId` बदलणे** प्रभावित सत्र त्यांच्या पुढील तपासणीवर समाप्त करते. टोकन कधीही नवीन प्रदात्याला पाठवले जात नाही.
- **व्यवस्थापन पासवर्ड बदलणे** OIDC सत्रातून त्या ब्राउझरला देखील साइन आउट करते. प्रदात्याद्वारे पुन्हा साइन इन करावे लागेल.
- **साइन-आउट स्थानिक आहे.** ते संचयित टोकन हटवते परंतु प्रदात्याकडे ते रद्द करत नाही.
- **बॅकअप.** संपूर्ण डेटाबेस बॅकअपमध्ये इतर संचयित क्रेडेन्शियल्सप्रमाणे एनक्रिप्टेड टोकन्स असतात. निर्यातीचा JSON भाग नाही.

#### पर्यायी TOTP दोन-घटक लॉगिन (#16619)

सेटिंग्ज → सुरक्षा मधून नोंदणी केली; ऑपरेटरने ते चालू करेपर्यंत बंद करा (`src/server/auth/dashboardMfa.ts`).

- **यात काय समाविष्ट आहे:** पासवर्ड लॉगिन (`POST /api/auth/login`, ज्याला नंतर `POST /api/auth/mfa/verify` आवश्यकता असते ) आणि `omniroute connect` (`POST /api/cli/connect`, जे पासवर्ड-केवळ एक्सचेंज नाकारते आणि कोड `totp` म्हणून घेते).
- **यात काय समाविष्ट नाही:** OIDC / SSO साइन-इन (`/api/auth/oidc/callback`) OmniRoute TOTP साठी विचारत नाही. हे ओळख प्रदात्याच्या स्वतःच्या दुसऱ्या घटकावर अवलंबून असते, त्यामुळे OIDC सक्षम असल्यास IdP मध्ये MFA लागू करा.
- **पुनर्प्राप्ती** (हरवलेले डिव्हाइस, कोणतेही रिकव्हरी कोड शिल्लक नाहीत, किंवा यापुढे पडताळणी करता येणार नाही असा घटक, उदाहरणार्थ `STORAGE_ENCRYPTION_KEY` बदलल्यानंतर):
  1. `OMNIROUTE_DISABLE_MFA=true` सह सर्व्हर रीस्टार्ट करा.
  2. होस्टवरच (लूपबॅक पीअर आणि लूपबॅक `Host`, जसे की `http://localhost:20128`), पासवर्डसह साइन इन करा. दुसरा घटक फक्त त्या उत्पत्तीसाठी वगळला आहे; प्रत्येक इतर मूळ अजूनही कोड आवश्यक आहे.
  3. सेटिंग्जमध्ये → सुरक्षा → अक्षम करा, पासवर्ड प्रविष्ट करा आणि कोड रिक्त सोडा. `POST /api/auth/mfa/disable` `code` शिवाय बॉडी स्वीकारते जेव्हा व्हेरिएबल सेट केले जाते आणि होस्टकडून विनंती येते; त्याला अद्याप डॅशबोर्ड सत्र आणि वर्तमान पासवर्ड आवश्यक आहे, आणि `secondFactor: "recovery_switch"` सह `auth.mfa.disabled` म्हणून ऑडिट केले जाते.
  4. `OMNIROUTE_DISABLE_MFA` अनसेट करा, रीस्टार्ट करा आणि आवश्यक असल्यास पुन्हा नावनोंदणी करा.

## मार्ग वर्ग

`src/server/authz/types.ts` मध्ये तीन वर्ग परिभाषित केले आहेत; ज्या मार्गाचे निश्चितपणे वर्गीकरण करता येत नाही ते `MANAGEMENT` वर परततात.

| वर्ग          | वर्णन                                                                                                                                          | प्रमाणीकरण आवश्यक                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `PUBLIC`     | स्पष्टपणे सुरक्षित मार्ग — लॉगिन, लॉगआउट, स्थिती, आरोग्य, ऑनबोर्डिंग बूटस्ट्रॅप.                                                                            | काहीही नाही                                             |
| `CLIENT_API` | मॉडेल-सर्व्हिंग एंडपॉइंट्स — `/api/v1/*`, `/api/v1beta/*`, तसेच उपनावे `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | प्रभावी `REQUIRE_API_KEY` फीचर फ्लॅग सक्षम असल्यास Bearer की |
| `MANAGEMENT` | डॅशबोर्ड पृष्ठे, सेटिंग्ज, प्रदाते, कीज, प्रशासकीय आणि निदानात्मक एंडपॉइंट्स.                                                                                | डॅशबोर्ड सत्र किंवा `manage` स्कोपसह Bearer                  |

काही `MANAGEMENT` क्रिया **केवळ ऑपरेटरसाठी** आहेत: `manage` की पुरेशी नाही. साठवलेली
प्रमाणपत्रे निर्यात करणे (`GET /api/settings/export-json`, `GET /api/db-backups/export`,
`GET /api/db-backups/exportAll`), लाइव्ह डेटावर बॅकअप पुनर्संचयित करणे
(`POST /api/db-backups/import`, ज्यामध्ये `dryRun=true` देखील समाविष्ट आहे, `POST /api/db-backups` आयडीद्वारे पुनर्संचयित करणे,
`POST /api/settings/import-json`), पुनर्संचयित बिंदू हटवणे (`DELETE /api/db-backups` क्लीनअप,
आणि `PATCH /api/db-backups`, कारण त्याद्वारे जतन केलेला retention प्रत्येक बॅकअपनंतर होणाऱ्या
स्वयंचलित pruning ला नियंत्रित करतो) यासाठी डॅशबोर्ड सत्र, स्थानिक CLI subject किंवा लॉगिन अक्षम असणे आवश्यक आहे. सिंक टोकन जारी करणे (`POST /api/sync/tokens`) आणि `admin` CLI access token तयार करणे
(`POST /api/cli/tokens`) यासाठी प्रत्येक लॉगिन मोडमध्ये डॅशबोर्ड सत्र किंवा स्थानिक CLI subject आवश्यक आहे.
कोणत्याही स्कोपच्या API की आणि `oma_` access tokens ही ऑपरेटरची प्रमाणपत्रे नाहीत: जेव्हा त्यापैकी एक आवश्यक असते तेव्हा त्यांना `403`
मिळतो. ही तपासणी
`src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` /
`requireOperatorCredential()`) मध्ये आहे. लॉगिन सेटिंग्ज बदलणे देखील केवळ ऑपरेटरसाठी आहे:
`POST /api/settings/require-login` (व्यवस्थापन पासवर्ड सेट करणे / `requireLogin` टॉगल करणे) पासवर्ड अस्तित्वात आल्यानंतर
फक्त तीच प्रमाणपत्रे स्वीकारते — पहिल्यांदा चालू करण्याची बूटस्ट्रॅप विंडो (अद्याप पासवर्ड नसताना)
बदललेली नाही — आणि पासवर्ड बदलण्यासाठी डॅशबोर्ड सत्राने `currentPassword` पाठवणे आवश्यक आहे
(ते नसल्यास किंवा चुकीचे असल्यास `403`, आणि `settings.update_failed` म्हणून ऑडिट केले जाते). स्थानिक CLI आणि लॉगिन अक्षम असलेले इंस्टन्स पुनर्प्राप्ती मार्ग कायम ठेवतात आणि त्याशिवाय पासवर्ड सेट करू शकतात, कारण दोन्ही डेटा डिरेक्टरीच्या मालकीच्या होस्टशी जोडलेले आहेत.

## पाइपलाइन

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

विश्वसनीय अंतर्गत शीर्षलेख ( `src/server/authz/headers.ts` मध्ये परिभाषित) आहेत** येणाऱ्या विनंत्यांमधून काढून टाकले** वर्गीकरणापूर्वी — क्लायंट एखाद्या विषयाची तोतयागिरी करण्यासाठी `x-omniroute-auth-*` पूर्व-पॉप्युलेट करू शकत नाहीत.

### धोरण करार

प्रत्येक मार्ग वर्गाचे `src/server/authz/policies/` मध्ये धोरण आहे:

- **`publicPolicy`** (`policies/public.ts`) — नेहमी `allow({ kind: "anonymous", id: "anonymous" })` परत करतो.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — बेअरर काढतो, `validateApiKey()` द्वारे प्रमाणित करतो. जेव्हा प्रभावी `REQUIRE_API_KEY` वैशिष्ट्य ध्वज अक्षम केला जातो तेव्हाच निनावीवर पडतो. प्रभावी ध्वजाचे निराकरण `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) द्वारे केले जाते म्हणून डॅशबोर्ड वैशिष्ट्य ध्वज आणि पर्यावरण व्हेरिएबल्स `/api/v1/*`, `/api/v1beta/*`, आणि उपनामे सातत्याने नियंत्रित करतात; निराकरण अयशस्वी बंद. क्लायंट API मार्गांवर डॅशबोर्ड-सत्र विनंत्यांना अनुमती देते ( `/api/v1/models`, डॅशबोर्ड मॉडेल कॅटलॉगद्वारे वापरलेले). जेव्हा Entra ID SSO सक्षम केले जाते, तेव्हा एक वाहक जो संरचनात्मकदृष्ट्या एक Entra टोकन असतो (तीन बेस64url सेगमेंट, `RS*` alg, `kid`) SSO शाखेद्वारे हाताळला जातो.** आधी** `validateApiKey()` आणि त्याचा निर्णय अंतिम — आहे, तो कधीही API-की मार्ग किंवा डीग्रेड-टू-अनामिक शाखेत येत नाही, म्हणून ओळख-प्रदाता आउटेज ओपन ऍक्सेस होऊ शकत नाही. स्थिर API की अप्रभावित आहेत. [Entra ID SSO](../security/ENTRA_SSO.md) पहा.
- **`managementPolicy`** (`policies/management.ts`) — डॅशबोर्ड सत्र स्वीकारते, अंतर्गत मॉडेल-सिंक विनंत्या ( `/api/providers/[name]/(sync-models|models)` विरुद्ध जुळतात), किंवा `isAuthRequired()` खोटे परत आल्यास पूर्णपणे वगळते. 403 (`AUTH_001`) परत करते जेव्हा बेअरर टोकन उपस्थित असते परंतु अवैध असते, अन्यथा 401. कोणत्याही ऑथ ब्रांच — [रूट गार्ड टियर्स](../security/ROUTE_GUARD_TIERS.md) पाहण्यापूर्वी रूट-गार्ड टियर्स (LOCAL_ONLY / ALWAYS_PROTECTED) लागू करते. `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` मधील LOCAL_ONLY पथ (आज: `/api/mcp/`) नॉन-लूपबॅकमधून प्रवेश केला जाऊ शकतो जेव्हा बेअरर की `manage`/`admin` स्कोप किंवा अरुंद `mcp:connect` स्कोप (`hasMcpConnectOrManageScope`), किंवा प्रमाणीकृत डॅशबोर्ड सत्रासह असते; इतर सर्व LOCAL_ONLY मार्ग व्याप्तीची पर्वा न करता कठोर-लूपबॅक राहतात.

यशस्वी पॉलिसी `AuthSubject` सह `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` परत करते. डाउनस्ट्रीम हँडलर्स ऑथ लॉजिक पुन्हा चालवण्याऐवजी `src/server/authz/assertAuth.ts` मध्ये `assertAuth(request, "CLIENT_API")` द्वारे वाचू शकतात.

## सार्वजनिक मार्गांची यादी

`src/shared/constants/publicApiRoutes.ts` ही स्पष्ट allowlist आहे:

ही यादी **आकारानुसार** विभागलेली आहे आणि हा विभाग महत्त्वाचा आहे (GHSA-74g9-q8f6-793h): prefix चे जुळणारे परीक्षण
`startsWith()` वापरून केले जाते, त्यामुळे सुरुवातीची अक्षरे समान असलेला प्रत्येक संलग्न मार्गही जुळतो.
`/api/usage/om-usage` ला prefix म्हणून चिन्हांकित केल्याने `/api/usage/om-usage<anything>` PUBLIC होते आणि Next त्याचे निराकरण
`/api/usage/[connectionId]` वर करते — स्वतःचे प्रमाणीकरण नसलेला handler.

```ts
// वास्तविक उपवृक्ष. प्रत्येक नोंद "/" ने संपलीच पाहिजे (unit test द्वारे तपासले जाते).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // classify मध्ये CLIENT_API म्हणून हाताळले जाते, "no-auth public" म्हणून नाही
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// स्वतंत्र मार्ग, trailing slash असो वा नसो, EXACTLY जुळवले जातात.
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // opt-in TOTP साठी login ची पायरी 2; MFA-pending cookie आवश्यक
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// CORS origin सवलतही लागू होणारे केवळ-वाचन स्वतंत्र मार्ग.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// CORS सवलत लागू न होणारा केवळ-वाचन स्वतंत्र मार्ग.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

केवळ-वाचन मार्ग सुरक्षित पद्धतींसाठीच सार्वजनिक असतात. नोंद: `classifyRoute()` PUBLIC fall-through मधून `/api/v1/*` आणि `/api/v1beta/*` वगळते — त्यामुळे ते नेहमी `CLIENT_API` असतात आणि Bearer-की धोरण अद्याप लागू राहते.

## नवीन रूट जोडणे

### नमुना 1 — सार्वजनिक क्लायंट API एंडपॉइंट (Bearer-auth)

`/api/v1/` आणि `/api/v1beta/` अंतर्गत असलेले रूट्स स्वयंचलितपणे `CLIENT_API` म्हणून वर्गीकृत केले जातात. मिडलवेअर Bearer तपासणी लागू करते; रूट हँडलर्सना ती पुन्हा करण्याची आवश्यकता नसते, परंतु उपयुक्त असल्यास ते subject वाचू शकतात.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... हँडलरचे लॉजिक
}
```

### नमुना 2 — व्यवस्थापन एंडपॉइंट (session किंवा Bearer + manage)

`src/lib/api/requireManagementAuth.ts` मधील `requireManagementAuth()` वापरा:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... हँडलरचे लॉजिक
}
```

यशस्वी झाल्यास `requireManagementAuth()` हे `null` परत करते; अन्यथा JSON त्रुटी असलेला `Response` परत करते:

- 401 `AUTH_001` "Authentication required" — कोणतीही प्रमाणीकरण माहिती उपलब्ध नाही
- 403 — अवैध Bearer **किंवा** Bearer उपलब्ध आहे, पण कीमध्ये `manage` / `admin` स्कोप नाही

`hasManageScope(scopes)` हे `"manage"` किंवा `"admin"` साठी true परत करते.

### नमुना 3 — सार्वजनिक अनुमतीसूचीत भर घालणे

सोयीनुसार नव्हे, तर आकारानुसार संच निवडा. एक स्वतंत्र रूट `PUBLIC_API_ROUTES_EXACT` मध्ये जातो (किंवा फक्त GET साठी `PUBLIC_READONLY_CORS_API_ROUTES` मध्ये); केवळ वास्तविक उपवृक्षच `PUBLIC_API_ROUTE_PREFIXES` मध्ये जातो आणि तो **`/` ने संपलाच पाहिजे**. उपसर्ग सूचीमध्ये एक स्वतंत्र रूट ठेवल्यास, समान सुरुवातीची अक्षरे असलेला प्रत्येक लगतचा पथही सार्वजनिक होतो — यामध्ये नंतर जोडलेली dynamic-segment भावंडेही समाविष्ट असतात (GHSA-74g9-q8f6-793h). `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` आणि `tests/unit/authz/classify.test.ts` येथील युनिट चाचण्या अद्ययावत करा.

## व्याप्ती

तीन नेमस्पेस. प्रत्येक तपासक फक्त त्याचे स्वतःचे स्ट्रिंग वाचतो. `manage` `read:compression` साठी `scopeMatches` का अयशस्वी होते आणि `read` ऍक्सेस टोकन `PATCH /api/keys/{id}` का करू शकत नाही यासह शेजारी-बाजूचे, [तीन स्कोप नेमस्पेसेस](../frameworks/MCP-SERVER.md#three-scope-namespaces) आहेत.

API की `scopes` ॲरे घेऊन जातात ( `api_keys.scopes` मध्ये JSON म्हणून संग्रहित, `src/lib/db/apiKeys.ts` पहा).

### व्यवस्थापन व्याप्ती

- `manage` / `admin` — `hasManageScope`. व्यवस्थापन API मार्गांवर वाहक प्रवेश.
- `mcp:connect`, `self:usage`, `self:account-quota`, आणि `policy:bypass-provider-quota` हे ॲडिटीव्ह तंतोतंत जुळणारे स्कोप आहेत. ते `MANAGEMENT_API_KEY_SCOPES` बाहेर बसतात. `mcp:connect` फक्त `/api/mcp/` नॉन-लूपबॅक कोरीव-आउट उघडते.

### MCP टूल स्कोप

कॅटलॉग आणि जुळणारे नियम (समान स्ट्रिंग, किंवा `*` मध्ये समाप्त होणारा मंजूर स्कोप): [MCP टूल स्कोप](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `src/shared/constants/mcpScopes.ts` मधील `MCP_SCOPE_LIST` हा मूळ टाइप केलेला उपसंच आहे, तो पूर्ण कॅटलॉग नाही. `resolveCallerScopeContext()` MCP प्रमाणीकरण माहिती, विनंती मेटाडेटा किंवा `OMNIROUTE_MCP_SCOPES` मधील स्कोपचे निराकरण केल्यानंतर अंमलबजावणी `open-sse/mcp-server/scopeEnforcement.ts` मध्ये चालते. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` हे जागतिक स्तरावर चालू करते (डिफॉल्ट `false`), परंतु हे नेहमी HTTP/SSE कॉलरसाठी लागू केले जाते ज्याच्या API कीमध्ये `manage`/`admin` नसतो ( `open-sse/mcp-server/scopeEnforcement.ts` मध्ये `shouldForceScopeEnforcement()` पहा), ध्वजाची पर्वा न करता.

### प्रवेश-टोकन स्कोप

`scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) द्वारे रँक केलेले, `oma_live_…` टोकन्सवर `read` / `write` / `admin`. ही रँक फक्त ऍक्सेस-टोकन क्रेडेंशियलवर लागू होते. [व्यवस्थापन प्रमाणीकरण](../guides/MANAGEMENT-AUTH.md) पहा.

## प्रमाणीकरण आवश्यक टॉगल

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` विनंतीसाठी **कोणतेही प्रमाणीकरण** लागू आहे की नाही हे ठरवते:

- `settings.requireLogin === false` → प्रमाणीकरण जागतिक स्तरावर अक्षम केले जाते; मात्र नेहमी-संरक्षित
  स्तर (पहा [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md)) आणि ते स्वीकारणारे क्रेडेन्शियल
  वितरित करणाऱ्या कॉल्सना अपवाद आहे. अशा कॉल्सना लॉगिन सुरू असताना लागणारेच क्रेडेन्शियल आवश्यक असते:
  सिंक टोकन जारी करणे, कोणत्याही स्कोपवर CLI अॅक्सेस टोकन तयार करणे, आणि `manage`/`admin` स्कोपसह
  API की तयार करणे, तो स्कोप एखाद्या कीला देणे, किंवा अशी की पुन्हा तयार करणे अथवा उघड करणे
  (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`).
  केवळ inference साठीच्या की खुल्या राहतात. संरक्षित फीचर फ्लॅग लिहिणे (`REQUIRE_API_KEY`, इतर
  Security फ्लॅग्स, तसेच [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) मध्ये सूचीबद्ध
  SSRF / TLS / MCP-scope / sandbox फ्लॅग्स) आणि PII masking सेटिंग्ज जतन करणे
  (`PUT /api/settings/pii`) यांसाठीही क्रेडेन्शियल आवश्यक राहते.
- कोणताही पासवर्ड कॉन्फिगर केलेला नाही **आणि** `INITIAL_PASSWORD` env var देखील नाही → बूटस्ट्रॅप मोड
  onboarding wizard आणि loopback विनंत्यांना अनुमती देतो, परंतु उघड्या नेटवर्कवरील विनंत्यांसाठी
  अजूनही क्रेडेन्शियल आवश्यक असते. अपवाद: संरक्षित फीचर फ्लॅग लिहिणे आणि PII masking सेटिंग्ज जतन करणे
  (`PUT /api/settings/pii`) यांसाठी loopback वरूनही क्रेडेन्शियल आवश्यक असते; त्यामुळे केवळ loopback
  पुरेसे नाही.
- कोणतीही DB त्रुटी → प्रवेश नाकारला जातो (secure-by-default).

क्लायंट API कीची अंमलबजावणी `src/shared/utils/featureFlags.ts` मधील `isRequireApiKeyEnabled()` वापरते,
थेट `process.env.REQUIRE_API_KEY` वाचत नाही. डिप्लॉय केलेल्या इन्स्टन्ससाठी हे महत्त्वाचे आहे:
Dashboard → Feature Flags मध्ये `REQUIRE_API_KEY` टॉगल केल्यास DB override साठवला जातो आणि
`/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` तसेच हा helper
सामायिक करणाऱ्या इतर client-API प्रमाणीकरण तपासण्यांवर त्वरित परिणाम होतो. फीचर फ्लॅग स्टोअर वाचता
न आल्यास, क्लायंट API प्रमाणीकरण सुरक्षिततेच्या दृष्टीने प्रवेश नाकारते आणि की आवश्यक ठरवते.

## ब्रेकिंग बदल — v3.8.0

`/api/v1/agents/tasks/*` आणि `/api/resilience/model-cooldowns` एंडपॉइंट्सना **आता व्यवस्थापन प्रमाणीकरण आवश्यक आहे** (कमिट `588a0333`). पूर्वी `manage` स्कोपशिवाय सामान्य API की पाठवणाऱ्या क्लायंटना `403` मिळतो. स्थलांतर: एकतर API Keys डॅशबोर्डमध्ये कीला `manage` स्कोप द्या किंवा लॉग-इन केलेले डॅशबोर्ड सत्र वापरा.

## वर्तनातील बदल — v3.8.2

`/api/mcp/*` (रिमोट MCP सर्व्हर) अजूनही डीफॉल्टनुसार LOCAL_ONLY आहे, परंतु `Authorization: Bearer <api-key>` हेडरमध्ये `manage` स्कोप असल्यास तो आता लूपबॅक नसलेल्या विनंत्या स्वीकारतो. हा अपवाद `src/server/authz/routeGuard.ts` मधील `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` द्वारे प्रत्येक पाथसाठी स्पष्टपणे नियंत्रित केला जातो; संबंधित LOCAL_ONLY प्रीफिक्स `/api/cli-tools/runtime/*` हेतुपुरस्सर बायपास करता येत नाही, कारण तो कोणत्याही प्रकारच्या सबप्रोसेसेस सुरू करू शकतो. लूपबॅक नसलेल्या स्त्रोतांकडून `/api/mcp/*` कडे येणाऱ्या अनामिक विनंत्यांना पुढेही `403 LOCAL_ONLY` मिळतो — कोणत्याही नवीन LOCAL_ONLY पाथसाठी डीफॉल्ट नियम कठोर-लूपबॅकच राहतो. [रूट गार्ड स्तर](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) पहा.

## चाचणी

- युनिट चाचण्या: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- सार्वजनिक अनुमतसूची: `tests/unit/public-api-routes.test.ts`.
- लक्ष केंद्रित करून चालवा: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## डीबगिंग

पाइपलाइन नेहमी प्रतिसादांवर शिक्का मारते:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

प्रमाणीकृत विनंत्यांसाठी अपस्ट्रीम (हँडलर-साइड) विनंती शीर्षलेखांमध्ये हे देखील समाविष्ट आहे:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

जर मिडलवेअर बायपास केले गेले असेल तर — हँडलर्सच्या आत `assertAuth(req, expectedClass)` वापरा ते `AUTHZ_NOT_INITIALIZED` कोडसह `AuthzAssertionError` टाकते (चाचण्यांमध्ये कॉन्फिगरेशन रीग्रेशन्स पकडण्यासाठी उपयुक्त).

## हे देखील पहा

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — प्रत्येक एंडपॉइंटसाठी प्रमाणीकरण मार्कर
- [COMPLIANCE.md](../security/COMPLIANCE.md) — प्रमाणीकरण घटनांसाठी ऑडिट लॉग
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — तीन स्कोप नेमस्पेस आणि MCP टूल-स्कोप कॅटलॉग
- स्रोत: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
