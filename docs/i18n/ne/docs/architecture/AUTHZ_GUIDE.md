# Authorization Guide (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **सत्यको स्रोत:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute सँग प्रत्येक API अनुरोधलाई गेट गर्ने मार्ग-सचेत प्राधिकरण पाइपलाइन छ। वर्गीकरण छ** नियतात्मक** र** असफल बन्द** — वर्गीकरण गर्न नसकिने कुनै पनि कुरा `MANAGEMENT` को रूपमा समाप्त हुन्छ र सत्र वा व्यवस्थापन-ग्रेड टोकन माग्छ। यस पृष्ठले इन्जिनियरहरूका लागि मार्गहरू कायम गर्ने वा नयाँ अन्तिम बिन्दुहरू डिजाइन गर्ने मोडेलको व्याख्या गर्दछ।

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> स्रोत: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## दुई प्रमाणीकरण मोडहरू

### 1. API कुञ्जी (वाहक)

OpenAI/Anthropic/Gemini-compatible क्लाइन्ट APIs र केही व्यवस्थापन मार्गहरूको लागि प्रयोग गरिन्छ जब कुञ्जीमा `manage` स्कोप हुन्छ।

```
Authorization: Bearer <api-key>
```

`isValidApiKey()` / `extractApiKey()` द्वारा `src/sse/services/auth.ts` मा मान्य र `src/shared/utils/apiAuth.ts` मार्फत पुन: निर्यात गरियो। मान्यकर्ताले `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars लाई निरन्तर पासथ्रु कुञ्जीहरू ( #1350 मुद्दा) को रूपमा स्वीकार गर्दछ।

### 2. ड्यासबोर्ड सत्र (auth_token कुकी)

ड्यासबोर्ड पृष्ठहरू र प्रशासक सञ्चालनहरूको लागि।

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

कुकी एक सत्र हो जब JWT प्रमाणित हुन्छ** र** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) बोक्छ। कुकी (ड्यासबोर्ड रुट गार्ड (`isDashboardSessionAuthenticated()`), authz पाइपलाइन रिफ्रेस, WebSocket ह्यान्डशेक, लाइभ सर्भर, `/api/settings/require-login`, `/api/auth/status`) को प्रत्येक उपभोक्ता त्यो सहायक मार्फत जान्छ। `JWT_SECRET` सँग हस्ताक्षर गरिएका अन्य JWTs — Cursor CLI पासथ्रु mints `iss "omniroute" / aud "cursor-cli"` टोकनहरू — धारकहरूको लागि अवस्थित छन् र कहिल्यै सत्रहरू छैनन् (#13298)।

`src/shared/utils/apiAuth.ts` मा `isDashboardSessionAuthenticated()` द्वारा प्रमाणित। 30-दिनको जीवनकालमा 7 दिन भन्दा कम बाँकी हुँदा पाइपलाइनले JWT लाई स्वत: रिफ्रेस गर्छ।

एक सत्र यसको 30 दिन पूरा हुनु अघि पनि समाप्त हुन सक्छ, किनभने प्रत्येक minter `mintDashboardSessionToken` (एक मुद्दा समय `iat` र एक id `jti`) मार्फत जान्छ र प्रमाणिकरणकर्ताले दुई सेटिङहरू जाँच गर्दछ: `sessionsValidAfter`, पासवर्ड परिवर्तनद्वारा सेट गरिएको छ त्यसैले यो प्रमाणीकरण बन्द हुनु अघि जारी गरिएको प्रत्येक सत्र (पासवर्ड परिवर्तन गर्ने ब्राउजरले ताजा कुकी प्राप्त गर्दछ), र `revokedDashboardSessions`'s signout सत्र थप्न `jti` `POST /api/auth/logout` पुरानो रिलिज द्वारा मिन्ट गरिएको सत्रहरूले कुनै दाबी गर्दैन र पहिलो पासवर्ड परिवर्तन नभएसम्म मान्य रहन्छ। यदि सेटिङहरू पढ्न सकिँदैन भने, सत्र विश्वसनीय छैन।

केही व्यवस्थापन मार्गहरू स्वीकार्छन्** या त** मोड: कुकी OR `Bearer <key>` जब API कुञ्जीमा `manage` (वा `admin`) स्कोप हुन्छ। यसले v3.8 मा थपिएको " API कलहरू मार्फत कन्फिगर गर्न मिल्ने" कार्यप्रवाहलाई सक्षम बनाउँछ।

#### वैकल्पिक OIDC लगइन गेट (#6973)

ड्यासबोर्ड प्रशासक लगइनले पनि समर्थन गर्दछ** अप्ट-इन** OIDC (OpenID जडान) पूर्वनिर्धारित पासवर्ड लगइनको साथ प्रवाह — पासवर्ड लगइन कहिल्यै हटाइँदैन, केवल पूरक:

- `settings.oidcEnabled === true` बाहेक असक्षम** र** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` सबै कन्फिगर गरिएका छन् (सेटिङहरू → Auth)। `GET /api/auth/oidc/login` अन्यथा `400` फर्काउँछ।
- `GET /api/auth/oidc/login` जारीकर्ताको `/.well-known/openid-configuration` बाट `authorization_endpoint` पत्ता लगाउँदछ ( `<issuer>/authorize` मा फर्कन्छ), आगमन अनुरोध (`x-forwarded-proto` -aware) बाट URI पुनर्निर्देशित बनाउँछ, र `httpOnly` `oidc_state` कुकीमा भण्डार गरिएको अनियमित `state` संग IdP मा रिडिरेक्ट गर्दछ।
- `GET /api/auth/oidc/callback` `state` प्रमाणित गर्दछ, प्राधिकरण कोड आदानप्रदान गर्दछ, र जारीकर्ताको JWKS (`jose`'s `createRemoteJWKSet`, क्यास प्रति JWKS URI) मार्फत `issuer`/`audience` जाँचहरू मार्फत ID टोकनको हस्ताक्षर प्रमाणित गर्दछ। ड्यासबोर्ड भर्नाको लागि कुनै खाली `oidcAllowedSubjects` सूची, एक `oidcAdmissionClaim` नीति, वा दुबै आवश्यक पर्दछ। `email_verified === true` हुँदा मात्र विषय सूची `sub` वा `email` सँग मेल खान्छ। वैकल्पिक दावी नीतिले डट-पृथक ID-टोकन दावी मार्ग (उदाहरणका लागि, `realm_access.roles`) र स्वीकृत मानहरूको एर्रे लिन्छ; समाधान गरिएको दावी कम्तिमा एउटा स्वीकृत मान समावेश भएको स्ट्रिङको एर्रे हुनुपर्छ। यदि दुवै नीतिहरू कन्फिगर गरिएको छ भने, दुवै पास हुनुपर्छ। Missing/malformed दावी असफल बन्द, र कुनै पनि नीति बिना कलब्याक लगइन अस्वीकार गर्दछ (`not_configured`)। अवस्थित विषय-मात्र कन्फिगरेसनहरू अपरिवर्तित जारी छन्।
- किक्लोकले सामान्य रूपमा पहुँच टोकनहरूमा क्षेत्र भूमिकाहरू नक्सा गर्दछ, आवश्यक रूपमा ID टोकनहरू होइन। रियल्म रोल `admin` आवश्यक गर्न, यो क्लाइन्टको लागि प्रोटोकल म्यापर कन्फिगर गर्नुहोस् जसले यसमा `realm_access.roles` समावेश गर्दछ।**ID टोकन** , त्यसपछि `oidcAdmissionClaim` लाई `{ "path": "realm_access.roles", "values": ["admin"] }` मा सेट गर्नुहोस्। भूमिका-मात्र प्रवेश सक्षम गर्नु अघि यस ग्राहकको लागि वास्तविक आईडी-टोकन दावी जाँच गर्नुहोस्; अनुप्रयोगले पहुँच-टोकन भूमिकाहरू पढ्दैन। IdP-साइड टोकन अस्वीकारले पूरक हुन सक्छ तर यो अनुप्रयोग-साइड जाँचलाई प्रतिस्थापन गर्दैन।
- सफलतामा यसले उही 30-दिनको `auth_token` JWT पासवर्ड लगइन समस्याहरू (`src/app/api/auth/login/route.ts`), साथै एक `oidc: true` दाबी गर्दछ जसले सत्र कसरी खोलियो भनेर चिन्ह लगाउँछ। बाँकी ड्यासबोर्ड सत्र पाइपलाइन (स्वत: रिफ्रेस, कुकी फ्ल्यागहरू) अपरिवर्तित छ — OIDC ले कुकी कसरी मिन्ट हुन्छ भनेर मात्र बदल्छ, यसले के दिन्छ भनेर होइन। पूर्वनिर्धारित रूपमा, IdP roles/groups मा परिवर्तनहरू अवस्थित OmniRoute सत्रहरू अमान्य गर्दैनन्; लगआउट, पासवर्ड रोटेशन, वा सत्र समाप्ति अझै पनि तिनीहरूको जीवनकाल शासन गर्दछ। त्यो परिवर्तन गर्न [OIDC सत्र पुन: प्रमाणीकरण](#oidc-session-revalidation) हेर्नुहोस्।
- प्रत्येक `oidc*` सेटिङ् (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) मा छ : `PATCH /api/settings` `400 PASSWORD_REQUIRED` जवाफ दिन्छ जबसम्म व्यवस्थापनले पासवर्डको रूपमा गलत हो भने `currentPassword` `401 PASSWORD_MISMATCH`। `oidcDisablePasswordLogin` पासवर्ड _login_ (`POST /api/auth/login`) लाई अस्वीकार गर्दछ तर भण्डार गरिएको पासवर्ड ह्यास राख्छ, र पुन: प्रमाणीकरणले अझै पनि यसको विरुद्ध `currentPassword` जाँच गर्दछ।
- `corsOrigins` र `bruteForceProtection` पनि `SECURITY_IMPACTING_SETTINGS_KEYS` मा छन्: ढिलो गर्दा कि त लगइन प्रतिरक्षा कमजोर हुन्छ, त्यसैले तिनीहरूले समान `currentPassword` पुन: प्रमाणीकरण लिन्छन् (सुरक्षा ट्याबले यसको लागि सोध्छ) र JSON आयातले तिनीहरूलाई छोड्छ।
- प्रत्येक सुरक्षा-नीति कुञ्जी — `SECURITY_IMPACTING_SETTINGS_KEYS` प्रविष्टिहरू, प्रत्येक `oidc*` कुञ्जी र ड्यासबोर्ड सत्र अवस्था — हो।** अपरेटर मात्र** `PATCH /api/settings` मा: एक प्रबन्ध-स्कोप गरिएको API कुञ्जी वा `oma_` पहुँच टोकनलाई `403` सँग अस्वीकार गरिन्छ जब यसले सही `currentPassword` पठाउँछ, र अस्वीकारलाई `reason: OPERATOR_REQUIRED` ( `src/lib/api/operatorCredential.ts` मा`requireOperatorCredential()` ) को रूपमा `settings.update_failed` को रूपमा लेखिएको हुन्छ। साधारण सेटिङहरू (विषयवस्तु, प्रदर्शन प्राथमिकताहरू) `manage` कुञ्जी वा `admin` पहुँच टोकनको लागि लेख्न योग्य रहन्छन्। `/api/settings` को प्रत्येक उत्परिवर्तन (र `/api/settings/require-login` को) लाई पनि `admin` पहुँच-टोकन स्कोप चाहिन्छ ( `src/server/authz/accessScopes.ts` मा`ADMIN_MUTATION_EXACT_PATHS`, सटीक-पथ मिल्दो); `GET` `read` रहन्छ, र अन्य `/api/settings/*` उप-मार्गहरू (प्रोक्सीहरू, कम्बो पूर्वनिर्धारितहरू, मोडेल उपनामहरू, कम्प्रेसन, purges...) विधि-अनुमानित `write` स्कोप राख्छन्, प्रोक्सी बाहेक जसले नयाँ ठेगाना प्राप्त गर्दछ र यसको सुरक्षित गरिएको प्रमाण (`src/lib/api/savedCredentialAddress.ts`) राख्छ, जसलाई `admin` आवश्यक हुन्छ।
- `POST /api/settings/import-json` त्यो पुन: प्रमाणीकरण छोड्छ, त्यसैले यसले लेख्नु अघि `IMPORT_STRIPPED_SETTINGS_KEYS` (एउटै फाइल) मा प्रत्येक कुञ्जी छोड्छ: पासवर्ड र `currentPassword`, प्रत्येक `SECURITY_IMPACTING_SETTINGS_KEYS` प्रविष्टि, र ड्यासबोर्ड सत्र अवस्था (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`)। पुरानो ब्याकअप आयात गर्नाले पासवर्ड परिवर्तन वा साइन आउट पहिले नै समाप्त भएको सत्रलाई पुनर्जीवित गर्न सक्दैन।

#### OIDC सत्र पुन: प्रमाणीकरण

`oidcSessionRevalidationMinutes` (पूर्वनिर्धारित `0` = बन्द, धेरैमा `1440`) ले OmniRoute पहिचान प्रदायकलाई OIDC ड्यासबोर्ड सत्र जारी रहन सक्छ कि भनेर सोध्न बनाउँछ। `15` एक उचित सुरुवात हो। यसलाई `PATCH /api/settings` सँग सेट गर्नुहोस्। यसलाई `STORAGE_ENCRYPTION_KEY` चाहिन्छ; एक बिना अनुरोध `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` को साथ असफल हुन्छ। पासवर्ड र पासकुञ्जी सत्रहरू र `/v1/*` मा OIDC टोकनहरू प्रभावित छैनन्।

**यसले कसरी काम गर्छ।** साइन इन गर्दा रिफ्रेस टोकन सर्भरमा भण्डार गरिएको छ, इन्क्रिप्टेड, त्यो सत्रको रेकर्डमा। यसलाई कुकी, लग वा API प्रतिक्रियामा कहिल्यै राखिएको छैन। अन्तराल बितिसक्दा, ड्यासबोर्ड प्रयोग गर्ने व्यक्तिको अर्को अनुरोधले मानक `grant_type=refresh_token` कल (`src/lib/auth/oidcSessionRevalidation.ts`) ट्रिगर गर्छ। समानान्तर अनुरोधहरूले एक कल साझा गर्दछ, र सत्र जारी हुनु अघि घुमाइएको रिफ्रेस टोकन बचत हुन्छ।

| प्रदायक जवाफ                                                                 | नतिजा                                                                                                                            |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| सफलता, प्रवेश नियमहरू पास गर्ने समान `iss` र `sub` को लागि ID टोकनको साथ         | सत्र जारी छ                                                                                                                       |
| ID टोकन बिना सफलता                                                          | यदि हालको अनुमति सूची अझै पनि विषय वा साइन-इनमा सुरक्षित गरिएको प्रमाणित इमेलसँग मेल खान्छ भने सत्र जारी रहन्छ;** भूमिकाहरू फेरि जाँच गरिएको छैन** |
| एक अवैध ID टोकन, अर्को प्रयोगकर्ता, वा अब प्रवेश पास नगर्ने प्रयोगकर्ता               | सत्र समाप्त हुन्छ                                                                                                                    |
| `invalid_grant`                                                             | सत्र समाप्त हुन्छ                                                                                                                    |
| टाइमआउट, नेटवर्क त्रुटि, 5xx, वा अन्य त्रुटि जस्तै `invalid_client` (गलत ग्राहक गोप्य) | प्रत्येक मिनेट पुन: प्रयास गरियो; सत्र थप 10 मिनेट पछि समाप्त हुन्छ                                                                         |

कुकी स्वीकार गरिएको सबै ठाउँमा समाप्त भएको सत्रलाई अस्वीकार गरिएको छ, र `reason` र `sessionFingerprint` सँग `auth.oidc.session_ended` रूपमा अडिट गरिन्छ। जब सेटिङ परिवर्तनले एकै पटक धेरै सत्रहरू समाप्त हुन्छ, एउटा पङ्क्तिले फिंगरप्रिन्टको सट्टा तिनीहरूको `count` बोक्छ।

**खारेज ढिलाइ।** प्रदायकमा हटाइएका प्रयोगकर्ताले अर्को जाँच नभएसम्म ड्यासबोर्ड प्रयोग गरिराख्न सक्छन्, त्यसैले अन्तरालसम्म। यदि प्रदायकमा पुग्न सकिँदैन, वा ट्याब मात्र मतदान हो भने, सीमा अन्तराल प्लस 10 मिनेट हो। सामान्य सत्र जीवनकाल अझै पनि लागू हुन्छ: यो मोडले पहिले मात्र सत्र समाप्त गर्न सक्छ।

**सीमा र साइड इफेक्ट:**

- **ताजा टोकन आवश्यक छ।** यदि प्रदायकले कुनै पनि फिर्ता गर्दैन भने, साइन-इन जाँच गर्न नसकिने सत्र खोल्नुको सट्टा `oidc_error=no_refresh_token` सँग असफल हुन्छ। केही प्रदायकहरूलाई `oidcScopes` मा `offline_access` चाहिन्छ। यस्तो टोकन प्रदायकको आफ्नै SSO सत्र भन्दा बाहिर रहन सक्छ, त्यसैले त्यहाँ साइन आउट गर्दा OmniRoute सत्र समाप्त नहुन सक्छ। प्रदायकको ताजा टोकनको जीवनकाल भन्दा छोटो `oidcSessionRevalidationMinutes` सेट गर्नुहोस्; अन्यथा प्रत्येक चेकले म्याद सकिएको टोकन भेट्छ र सत्र समाप्त हुन्छ।
- **भूमिकाहरूलाई ताजा गरिएको ID टोकन चाहिन्छ।** OpenID Connect ले प्रदायकलाई यसलाई छोड्न दिन्छ। त्यसपछि अनुदानको अन्त्य अझै पनि जाँच गरिएको छ र हालको subject/verified-email अनुमत सूची विषय र प्रमाणित इमेल साइन-इनमा सुरक्षित गरिएकोमा लागू गरिएको छ, तर हटाइएको भूमिका याद गरिएको छैन। तपाईंको भर्ना नियमले पढेको दाबी वा प्रमाणित इमेल नभएको रिफ्रेस गरिएको ID टोकनले यसलाई पास गर्दैन, र सत्र समाप्त हुन्छ।
- **निष्क्रिय ट्याबहरू।** रिफ्रेसलाई प्रदायकमा गतिविधिको रूपमा गणना गर्न सकिन्छ। केवल एक पृष्ठ खोल्दा, वा सूचक वा किबोर्ड इनपुटको एक मिनेट भित्र अनुरोधले, एक ट्रिगर गर्दछ। ड्यासबोर्डले छोटो अवधिको `omniroute_active` कुकीसँग इनपुट संकेत गर्दछ, जसले केही पनि दिँदैन। खुला छोडिएको ट्याबले मतदान जारी राख्छ, तर अन्तराल प्लस १० मिनेट पछि अस्वीकार गरिन्छ। जब व्यक्ति फर्कन्छ, चेक त्यसपछि बनाइन्छ र यदि यो पास भयो भने सत्र जारी रहन्छ। असफल जाँच पछि त्यो म्याद अन्तिम हो।
- **मोड अन गर्दै** अवस्थित OIDC सत्रहरू समाप्त हुन्छ, किनभने तिनीहरूसँग कुनै भण्डार गरिएको रिफ्रेस टोकन छैन। यो सुविधा बिना रिलीज द्वारा खोलिएको सत्रहरूमा कुनै `oidc` चिन्ह छैन र पासवर्ड सत्रहरू बाहेक भन्न सकिँदैन: तिनीहरू साइन-आउट, पासवर्ड परिवर्तन वा म्याद समाप्त नभएसम्म रहन्छन्। एक प्रयोगमा राखिएको बेला, `DASHBOARD_SESSION_MAX_AGE_HOURS` छोटो निरपेक्ष सीमा सेट नगरेसम्म स्लाइडिङ सत्र नवीकरणले यसको म्याद समाप्त हुन्छ। तिनीहरूलाई एकै पटक अन्त्य गर्न व्यवस्थापन पासवर्ड परिवर्तन गर्नुहोस्। पासवर्ड साइन-इन असक्षम हुँदा मोड अन गर्न अस्वीकार गरिएको छ, किनभने अवस्थित OIDC सत्रहरू समाप्त हुन्छन् र अर्को साइन-इन प्रदायकले रिफ्रेस टोकन फिर्ता गर्नेमा निर्भर गर्दछ।
- **मोड बन्द गर्दै** सबै भण्डारित ताजा टोकनहरू मेटाउँछ। साइन-आउट, पासवर्ड परिवर्तन र सत्रको अन्त्य तिनीहरूलाई पनि मेटाउनुहोस्। म्याद सकिएको रेकर्ड अर्को सत्र लेख्न वा निर्धारित सफाई (प्रत्येक 6 घण्टा) मा हटाइन्छ, जुन पहिले आउँछ।
- **`oidcIssuer` वा `oidcClientId` परिवर्तन गर्दै** तिनीहरूको अर्को जाँचमा प्रभावित सत्रहरू समाप्त हुन्छ। टोकन नयाँ प्रदायकलाई कहिल्यै पठाइँदैन।
- **व्यवस्थापन पासवर्ड परिवर्तन गर्दै** OIDC सत्रबाट त्यो ब्राउजरलाई पनि साइन आउट गर्दछ। यसलाई फेरि प्रदायक मार्फत साइन इन गर्नुपर्छ।
- **साइन-आउट स्थानीय हो।** यसले भण्डार गरिएको टोकन मेटाउँछ तर प्रदायकमा रद्द गर्दैन।
- **ब्याकअपहरू।** पूर्ण डाटाबेस ब्याकअपमा अन्य भण्डारण गरिएका प्रमाणहरू जस्तै ईन्क्रिप्टेड टोकनहरू समावेश हुन्छन्। निर्यातको JSON अंश छैन।

#### वैकल्पिक TOTP दुई-कारक लगइन (#16619)

सेटिङ्हरू → सुरक्षाबाट नामांकन गरिएको; अपरेटरले यसलाई सक्रिय नगरेसम्म बन्द गर्नुहोस् (`src/server/auth/dashboardMfa.ts`)।

- **यसले के समावेश गर्दछ:** पासवर्ड लगइन (`POST /api/auth/login`, जसलाई त्यसपछि `POST /api/auth/mfa/verify` चाहिन्छ ) र `omniroute connect` (`POST /api/cli/connect`, जसले पासवर्ड-मात्र आदानप्रदानलाई अस्वीकार गर्दछ र कोडलाई `totp` को रूपमा लिन्छ)।
- **यसले के कभर गर्दैन:** OIDC / SSO साइन-इन (`/api/auth/oidc/callback`) ले OmniRoute TOTP को लागि सोध्दैन। यो पहिचान प्रदायकको आफ्नै दोस्रो कारकमा निर्भर गर्दछ, त्यसैले OIDC सक्षम छ भने IdP मा MFA लागू गर्नुहोस्।
- **रिकभरी** (हराएको उपकरण, कुनै रिकभरी कोडहरू बाँकी छैनन्, वा एक कारक जुन अब प्रमाणित गर्न सकिँदैन, उदाहरणका लागि `STORAGE_ENCRYPTION_KEY` परिवर्तन पछि):
  1. `OMNIROUTE_DISABLE_MFA=true` सँग सर्भर पुन: सुरु गर्नुहोस्।
  2. होस्टमा नै (loopback peer र loopback `Host`, जस्तै `http://localhost:20128`), पासवर्डको साथ साइन इन गर्नुहोस्। दोस्रो कारक त्यो मूलको लागि मात्र छोडिएको छ; प्रत्येक अन्य मूल अझै पनि कोड चाहिन्छ।
  3. सेटिङ्हरूमा → Security → असक्षम गर्नुहोस्, पासवर्ड प्रविष्ट गर्नुहोस् र कोड खाली छोड्नुहोस्। `POST /api/auth/mfa/disable` `code` बिना शरीर स्वीकार गर्दछ जब चर सेट हुन्छ र अनुरोध होस्टबाट आउँछ; यसलाई अझै पनि ड्यासबोर्ड सत्र र हालको पासवर्ड चाहिन्छ, र `secondFactor: "recovery_switch"` सँग `auth.mfa.disabled` को रूपमा अडिट गरिन्छ।
  4. `OMNIROUTE_DISABLE_MFA` अनसेट गर्नुहोस्, पुन: सुरु गर्नुहोस्, र आवश्यक भएमा पुन: दर्ता गर्नुहोस्।

## रुट कक्षाहरू

`src/server/authz/types.ts` तीन वर्गहरू परिभाषित गर्दछ; निश्चित रूपमा वर्गीकृत गर्न नसकिने कुनै पनि मार्ग `MANAGEMENT` मा फर्किन्छ।

| कक्षा         | विवरण                                                                                                                                               | प्रमाणीकरण आवश्यक छ                                           |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `PUBLIC`     | स्पष्ट रूपमा सुरक्षित मार्गहरू — लगइन, लगआउट, स्थिति, स्वास्थ्य, अनबोर्डिङ बुटस्ट्र्याप।                                                                            | कुनै पनि छैन                                                   |
| `CLIENT_API` | मोडेल-सर्भिङ्ग अन्तिम बिन्दुहरू — `/api/v1/*`, `/api/v1beta/*`, प्लस उपनामहरू `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*` | प्रभावकारी `REQUIRE_API_KEY` सुविधा झण्डा सक्षम हुँदा Bearer कुञ्जी |
| `MANAGEMENT` | ड्यासबोर्ड पृष्ठहरू, सेटिङहरू, प्रदायकहरू, कुञ्जीहरू, प्रशासक र निदान समाप्ति बिन्दुहरू।                                                                             | ड्यासबोर्ड सत्र OR बेयरर `manage` स्कोपको साथ                    |

केही `MANAGEMENT` कार्यहरू छन्** अपरेटर मात्र** : एक `manage` कुञ्जी पर्याप्त छैन। भण्डारण गरिएका प्रमाणहरू (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`) निर्यात गर्दै, लाइभ डाटामा ब्याकअप पुनर्स्थापना गर्दै (`POST /api/db-backups/import` सहित `dryRun=true`, `POST /api/db-backups` id द्वारा पुनर्स्थापना, `POST /api/settings/import-json`), पुनर्स्थापना पोइन्टहरू नष्ट गर्दै (`DELETE /api/db-backups` क्लिनअप, र `PATCH /api/db-backups` किनभने रिटेन्सनले यसलाई प्रत्येक स्थानीय सत्र पछि ड्राइभ गर्न आवश्यक हुन्छ)। CLI विषय, वा लगइन अक्षम। सिंक टोकन (`POST /api/sync/tokens`) जारी गर्न र `admin` CLI पहुँच टोकन (`POST /api/cli/tokens`) मिन्ट गर्नको लागि प्रत्येक लगइन मोडमा ड्यासबोर्ड सत्र वा स्थानीय CLI विषय आवश्यक पर्दछ। कुनै पनि स्कोपको API कुञ्जीहरू र `oma_` पहुँच टोकनहरू अपरेटर प्रमाणहरू होइनन्: तिनीहरूले आवश्यक हुँदा `403` प्राप्त गर्छन्। चेक `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) मा रहन्छ। लगइन सेटिङ्हरू परिवर्तन गर्नु भनेको अपरेटर मात्र हो: `POST /api/settings/require-login` (व्यवस्थापन पासवर्ड सेट गर्नुहोस् / `requireLogin` टगल गर्नुहोस्) एक पटक पासवर्ड अवस्थित भएपछि मात्र ती प्रमाणहरू स्वीकार गर्दछ — पहिलो रन बुटस्ट्र्याप विन्डो (अहिलेसम्म कुनै पासवर्ड छैन) अपरिवर्तित — र ड्यासबोर्ड सत्रले पासवर्ड बदल्न वा`403` लगइन बन्द गर्दा `currentPassword` पठाउनु पर्छ वा गलत लगइन बन्द गर्दा। `settings.update_failed`)। स्थानीय CLI र लगइन असक्षम भएको उदाहरणले रिकभरी मार्ग राख्छ र यसलाई बिना पासवर्ड सेट गर्न सक्छ, किनकि दुबै डेटा डाइरेक्टरीको स्वामित्वमा रहेको होस्टमा बाँधिएको हुन्छ।

नयाँ पासवर्डले ड्यासबोर्ड सत्रहरू र यसअघि जारी गरिएका सिङ्क टोकनहरूलाई समाप्त गर्छ। पुरानो ब्याकअपलाई पुनर्स्थापना गर्दा पासवर्ड, सत्रहरू र सिङ्क टोकनहरू जसरी बनाइएको थियो त्यसै गरी फिर्ता ल्याउँछ।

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

विश्वसनीय आन्तरिक हेडरहरू ( `src/server/authz/headers.ts` मा परिभाषित) हुन्** आगमन अनुरोधहरूबाट हटाइयो** वर्गीकरण अघि — ग्राहकहरूले विषयको प्रतिरूपण गर्न `x-omniroute-auth-*` प्रि-पपुलेट गर्न सक्दैनन्।

### नीति सम्झौताहरू

प्रत्येक मार्ग वर्गको `src/server/authz/policies/` मा नीति छ:

- **`publicPolicy`** (`policies/public.ts`) — सधैं `allow({ kind: "anonymous", id: "anonymous" })` फर्काउँछ।
- **`clientApiPolicy`** (`policies/clientApi.ts`) — बेयरर निकाल्छ, `validateApiKey()` मार्फत मान्य हुन्छ। जब प्रभावकारी `REQUIRE_API_KEY` सुविधा झण्डा असक्षम हुन्छ तब मात्र अज्ञातमा जान्छ। प्रभावकारी झण्डा `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) मार्फत समाधान गरिएको छ त्यसैले ड्यासबोर्ड फिचर फ्ल्यागहरू र वातावरण चरहरूले `/api/v1/*`, `/api/v1beta/*` र उपनामहरूलाई निरन्तर रूपमा शासन गर्दछ; समाधानकर्ता विफलताहरू असफल बन्द। ग्राहक API मार्गहरूमा ड्यासबोर्ड-सत्र अनुरोधहरूलाई अनुमति दिन्छ ( `/api/v1/models` सहित, ड्यासबोर्ड मोडेल क्याटलगद्वारा प्रयोग गरिएको)। जब Entra ID SSO सक्षम हुन्छ, संरचनात्मक रूपमा Entra टोकन (तीन base64url खण्डहरू, `RS*` alg, `kid`) को वाहक SSO शाखाद्वारा ह्यान्डल गरिन्छ।** अघि** `validateApiKey()` र यसको निर्णय अन्तिम — हो यो कहिले पनि एपीआई-कुञ्जी मार्ग वा डिग्रेड-टु-अनाम शाखामा जाँदैन, त्यसैले पहिचान-प्रदायक आउटेज खुला पहुँच हुन सक्दैन। स्थिर API कुञ्जीहरू अप्रभावित छन्। [Entra ID SSO](../security/ENTRA_SSO.md) ।
- **`managementPolicy`** (`policies/management.ts`) — ड्यासबोर्ड सत्र, आन्तरिक मोडेल-सिंक अनुरोधहरू स्वीकार गर्दछ ( `/api/providers/[name]/(sync-models|models)` सँग मेल खान्छ), वा यदि `isAuthRequired()` गलत फर्काउँछ भने पूर्ण रूपमा छोड्छ। 403 (`AUTH_001`) फर्काउँछ जब एक बेयरर टोकन उपस्थित छ तर अमान्य छ, अन्यथा 401। कुनै पनि प्रमाणिकरण शाखा — [रुट गार्ड टियरहरू](../security/ROUTE_GUARD_TIERS.md) हेर्नु अघि मार्ग-गार्ड टियरहरू (LOCAL_ONLY / ALWAYS_PROTECTED) लागू गर्दछ। `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (आज: `/api/mcp/`) मा LOCAL_ONLY पथहरू गैर-लूपब्याकबाट पहुँच गर्न सकिन्छ जब बेयरर कुञ्जीले `manage`/`admin` स्कोप वा साँघुरो `mcp:connect` स्कोप (`hasMcpConnectOrManageScope`), वा प्रमाणीकृत ड्यासबोर्ड सत्रको साथमा हुन्छ; अन्य सबै LOCAL_ONLY मार्गहरू स्कोपको पर्वाह नगरी कडा-लूपब्याक रहन्छन्।

सफल नीतिले `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` सँग `AuthSubject` फर्काउँछ। डाउनस्ट्रीम ह्यान्डलरहरूले यसलाई पुन: चलाउने प्रमाणीकरण तर्कको सट्टा `src/server/authz/assertAuth.ts` मा `assertAuth(request, "CLIENT_API")` मार्फत पढ्न सक्छन्।

## सार्वजनिक रुटहरूको सूची

`src/shared/constants/publicApiRoutes.ts` स्पष्ट रूपमा अनुमति दिइएका रुटहरूको सूची हो:

यो सूची **आकार** अनुसार विभाजित गरिएको छ, र यो विभाजन अत्यन्त महत्त्वपूर्ण छ (GHSA-74g9-q8f6-793h): प्रिफिक्सलाई
`startsWith()` मार्फत मिलाइन्छ, त्यसैले यसले उही सुरुआती अक्षरहरू साझा गर्ने प्रत्येक नजिकको पथलाई पनि मिलाउँछ।
`/api/usage/om-usage` लाई प्रिफिक्सका रूपमा `/api/usage/om-usage<anything>` PUBLIC का रूपमा चिन्ह लगाइन्छ, र Next ले
त्यसलाई `/api/usage/[connectionId]` मा resolve गर्छ — आफ्नै auth नभएको handler।

```ts
// वास्तविक subtrees। प्रत्येक entry "/" मा अनिवार्य रूपमा अन्त्य हुनुपर्छ (unit test द्वारा assert गरिएको)।
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // classify मा CLIENT_API का रूपमा व्यवहार गरिन्छ, "no-auth public" का रूपमा होइन
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// एकल रुटहरू, trailing slash भए पनि नभए पनि EXACT रूपमा मिलाइन्छ।
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // opt-in TOTP का लागि login चरण २; MFA-pending cookie आवश्यक हुन्छ
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// CORS origin relaxation पनि लागू हुने read-only एकल रुटहरू।
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// CORS relaxation लागू नहुने read-only एकल रुट।
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Read-only रुटहरू सुरक्षित विधिहरूका लागि मात्र सार्वजनिक हुन्छन्। ध्यान दिनुहोस्: `classifyRoute()` ले PUBLIC fall-through बाट `/api/v1/*` र `/api/v1beta/*` लाई हटाउँछ — ती सधैँ `CLIENT_API` हुन्छन्, त्यसैले Bearer-key नीति अझै लागू हुन्छ।

## नयाँ रुट थप्ने

### ढाँचा 1 — सार्वजनिक client API endpoint (Bearer-auth)

`/api/v1/` र `/api/v1beta/` अन्तर्गतका route हरू स्वतः `CLIENT_API` का रूपमा वर्गीकृत हुन्छन्। middleware ले Bearer जाँच लागू गर्छ; route handler हरूले त्यसलाई फेरि दोहोर्याउनुपर्दैन, तर उपयोगी भएमा subject पढ्न सक्छन्।

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler को तर्क
}
```

### ढाँचा 2 — व्यवस्थापन endpoint (session वा Bearer + manage)

`src/lib/api/requireManagementAuth.ts` बाट `requireManagementAuth()` प्रयोग गर्नुहोस्:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler को तर्क
}
```

`requireManagementAuth()` ले सफल हुँदा `null` वा JSON error `Response` फर्काउँछ:

- 401 `AUTH_001` "प्रमाणीकरण आवश्यक छ" — कुनै credential नै छैन
- 403 — अमान्य Bearer **वा** Bearer उपस्थित छ तर key मा `manage` / `admin` scope छैन

`hasManageScope(scopes)` ले `"manage"` वा `"admin"` का लागि true फर्काउँछ।

### ढाँचा 3 — सार्वजनिक अनुमति-सूचीमा थप्ने

सुविधाका आधारमा होइन, आकारका आधारमा set छान्नुहोस्। एउटा route लाई `PUBLIC_API_ROUTES_EXACT` मा राखिन्छ (वा GET-only का लागि `PUBLIC_READONLY_CORS_API_ROUTES` मा); वास्तविक subtree लाई मात्र `PUBLIC_API_ROUTE_PREFIXES` मा राखिन्छ, र त्यो **`/` मा अन्त्य हुनैपर्छ**। prefix सूचीमा एउटै route राख्दा त्यसका प्रारम्भिक अक्षरहरू साझा गर्ने प्रत्येक छेउछाउको path पनि सार्वजनिक हुन्छ — पछि थपिएका dynamic-segment sibling हरूसमेत (GHSA-74g9-q8f6-793h)। `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` र `tests/unit/authz/classify.test.ts` मा रहेका unit test हरू अद्यावधिक गर्नुहोस्।

## स्कोपहरू

तीन नेमस्पेस। प्रत्येक परीक्षकले आफ्नै स्ट्रिङहरू मात्र पढ्छ। `manage` किन `read:compression` को लागि `scopeMatches` असफल हुन्छ र `read` पहुँच टोकनले `PATCH /api/keys/{id}` किन गर्न सक्दैन भन्ने सहितको छेउ-छेउ, [तीन स्कोप नेमस्पेस](../frameworks/MCP-SERVER.md#three-scope-namespaces) हो।

API कुञ्जीहरूले `scopes` array बोक्छ ( `api_keys.scopes` मा JSON को रूपमा भण्डारण गरिएको छ, `src/lib/db/apiKeys.ts` हेर्नुहोस्)।

### व्यवस्थापन दायरा

- `manage` / `admin` — `hasManageScope`। व्यवस्थापन API मार्गहरूमा वाहक पहुँच।
- `mcp:connect`, `self:usage`, `self:account-quota`, र `policy:bypass-provider-quota` additive सटीक-मिलान स्कोपहरू हुन्। उनीहरु बाहिर बस्छन् `MANAGEMENT_API_KEY_SCOPES` `mcp:connect` `/api/mcp/` गैर-लूपब्याक नक्काशी-आउट मात्र खोल्छ।

### MCP उपकरण दायरा

क्याटलग र मिल्दो नियमहरू (समान स्ट्रिङ, वा `*` मा समाप्त हुने अनुमति दिइएको स्कोप): [MCP उपकरण स्कोपहरू](../frameworks/MCP-SERVER.md#mcp-tool-scopes) । `src/shared/constants/mcpScopes.ts` मा `MCP_SCOPE_LIST` मूल टाइप गरिएको सबसेट हो, त्यो पूर्ण क्याटलग होइन। `resolveCallerScopeContext()` MCP प्रमाणीकरण जानकारी, अनुरोध मेटाडेटा, वा `OMNIROUTE_MCP_SCOPES` बाट स्कोपहरू समाधान गरेपछि प्रवर्तन `open-sse/mcp-server/scopeEnforcement.ts` मा चल्छ। `OMNIROUTE_MCP_ENFORCE_SCOPES=true` यसलाई विश्वव्यापी रूपमा सक्रिय गर्दछ (पूर्वनिर्धारित `false`), तर यो सधैं HTTP/SSE कलरको लागि लागू हुन्छ जसको API कुञ्जीमा `manage`/`admin` ( `open-sse/mcp-server/scopeEnforcement.ts` मा `shouldForceScopeEnforcement()` हेर्नुहोस्), झण्डा जस्तोसुकै भए पनि।

### पहुँच-टोकन स्कोपहरू

`read` / `write` / `admin` टोकनहरूमा `oma_live_…`, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) द्वारा श्रेणीबद्ध। यो श्रेणी पहुँच-टोकन प्रमाण पत्र मात्र लागू हुन्छ। [व्यवस्थापन प्रमाणीकरण](../guides/MANAGEMENT-AUTH.md) हेर्नुहोस्।

## प्रमाणीकरण आवश्यक टगल

`src/shared/utils/apiAuth.ts` मा रहेको `isAuthRequired()` ले अनुरोधका लागि **कुनै पनि प्रमाणीकरण** लागू गरिएको छ कि छैन भन्ने निर्धारण गर्छ:

- `settings.requireLogin === false` → सधैँ-सुरक्षित
  टियर ([रुट गार्ड टियरहरू](../security/ROUTE_GUARD_TIERS.md) हेर्नुहोस्) र यसले स्वीकार गर्ने प्रमाण-पत्र प्रदान गर्ने कलहरूबाहेक, प्रमाणीकरण विश्वव्यापी रूपमा बन्द हुन्छन्। यी कलहरूलाई लगइन सक्रिय हुँदाको जस्तै प्रमाण-पत्र आवश्यक पर्छ: सिंक टोकन जारी गर्ने, जुनसुकै स्कोपमा CLI पहुँच टोकन बनाउने, र `manage`/`admin` स्कोपसहित API key सिर्जना गर्ने, त्यो स्कोप key लाई दिने, वा त्यस्तो key पुनः सिर्जना गर्ने वा देखाउने
  (`src/lib/api/requireManagementAuth.ts` मा `requireCredentialForManagementScopedKey()`)। अनुमान-मात्रका key हरू खुला नै रहन्छन्। सुरक्षित feature flag लेख्दा (`REQUIRE_API_KEY`, अन्य Security flags, र
  [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) मा सूचीबद्ध SSRF / TLS / MCP-scope / sandbox flags) र PII masking सेटिङहरू बचत गर्दा
  (`PUT /api/settings/pii`) पनि प्रमाण-पत्र आवश्यक रहन्छ।
- पासवर्ड कन्फिगर गरिएको छैन **र** `INITIAL_PASSWORD` env var पनि छैन → bootstrap मोडले onboarding wizard र loopback अनुरोधहरूलाई अनुमति दिन्छ, तर बाह्य नेटवर्क अनुरोधहरूलाई अझै प्रमाण-पत्र आवश्यक पर्छ। अपवाद: सुरक्षित feature flag लेख्दा र PII masking सेटिङहरू बचत गर्दा (`PUT /api/settings/pii`) loopback बाट समेत प्रमाण-पत्र आवश्यक पर्छ, त्यसैले त्यहाँ loopback मात्र पर्याप्त हुँदैन।
- कुनै पनि DB त्रुटि → सुरक्षितताका लागि पूर्वनिर्धारित रूपमा बन्द हुन्छ।

Client API key प्रवर्तनले `src/shared/utils/featureFlags.ts` मा रहेको `isRequireApiKeyEnabled()` प्रयोग गर्छ, प्रत्यक्ष `process.env.REQUIRE_API_KEY` पढ्दैन। डिप्लोय गरिएका इन्स्ट्यान्सहरूका लागि यो महत्त्वपूर्ण छ: ड्यासबोर्ड → Feature Flags मा `REQUIRE_API_KEY` टगल गर्दा DB override भण्डारण हुन्छ र `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*`, तथा यही helper साझा गर्ने अन्य client-API प्रमाणीकरण जाँचहरूमा तुरुन्तै प्रभाव पर्छ। Feature flag store पढ्न नसकिएमा client API प्रमाणीकरण सुरक्षितताका लागि बन्द हुन्छ र key आवश्यक पर्छ।

## ब्रेकिङ परिवर्तन — v3.8.0

`/api/v1/agents/tasks/*` र `/api/resilience/model-cooldowns` एन्डपोइन्टहरूलाई **अब व्यवस्थापन प्रमाणीकरण आवश्यक पर्छ** (कमिट `588a0333`)। पहिले `manage` स्कोपबिनाको सामान्य API कुञ्जी पठाउने क्लाइन्टहरूले `403` प्राप्त गर्छन्। माइग्रेसन: API Keys ड्यासबोर्डमा कुञ्जीलाई `manage` स्कोप जारी गर्नुहोस्, वा लगइन गरिएको ड्यासबोर्ड सत्र प्रयोग गर्नुहोस्।

## व्यवहार परिवर्तन — v3.8.2

`/api/mcp/*` (रिमोट MCP सर्भर) अझै पनि पूर्वनिर्धारित रूपमा LOCAL_ONLY छ, तर `Authorization: Bearer <api-key>` हेडरमा `manage` स्कोप हुँदा अब यसले गैर-लूपब्याक अनुरोधहरू स्वीकार गर्छ। यो अपवादलाई `src/server/authz/routeGuard.ts` मा रहेको `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` मार्फत प्रत्येक पाथका लागि स्पष्ट रूपमा गेट गरिएको छ; सँगैको LOCAL_ONLY प्रिफिक्स `/api/cli-tools/runtime/*` लाई जानीजानी बाइपास गर्न नमिल्ने बनाइएको छ, किनभने यसले स्वेच्छाचारी सबप्रोसेसहरू सुरु गर्न सक्छ। गैर-लूपब्याकबाट `/api/mcp/*` मा आउने बेनामी अनुरोधहरूले अझै पनि `403 LOCAL_ONLY` फर्काउँछन् — कुनै पनि नयाँ LOCAL_ONLY पाथको पूर्वनिर्धारित अवस्था कडा-लूपब्याक नै रहन्छ। [रुट गार्ड तहहरू](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) हेर्नुहोस्।

## परीक्षण

- युनिट परीक्षणहरू: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`।
- सार्वजनिक अनुमति सूची: `tests/unit/public-api-routes.test.ts`।
- केन्द्रित रूपमा चलाउनुहोस्: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`।

## डिबग गर्दै

पाइपलाइनले सधैं निम्नसँग प्रतिक्रियाहरू छाप्छ:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

प्रमाणीकृत अनुरोधहरूको लागि अपस्ट्रीम (ह्यान्डलर-साइड) अनुरोध हेडरहरू पनि समावेश छन्:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

ह्यान्डलरहरू — भित्र `assertAuth(req, expectedClass)` प्रयोग गर्नुहोस् यदि मिडलवेयर बाइपास गरिएको थियो भने यसले `AuthzAssertionError` लाई कोड `AUTHZ_NOT_INITIALIZED` फ्याँक्छ (परीक्षणहरूमा कन्फिगरेसन रिग्रेसनहरू समात्नका लागि उपयोगी)।

## यो पनि हेर्नुहोस्

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — प्रति एन्डपोइन्ट प्रमाणीकरण मार्कर
- [COMPLIANCE.md](../security/COMPLIANCE.md) — प्रमाणीकरण घटनाहरूको लागि अडिट लग
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — तीन स्कोप नेमस्पेसहरू र MCP उपकरण-स्कोप क्याटलग
- स्रोत: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
