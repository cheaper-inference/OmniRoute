# Authorization Guide (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **সত্যের উত্স:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute একটি রুট-সচেতন অনুমোদন পাইপলাইন রয়েছে যা প্রতিটি API অনুরোধকে গেট করে। শ্রেণিবিন্যাস হল** নির্ধারক** এবং** ব্যর্থ-বন্ধ** — শ্রেণীবদ্ধ করা যায় না এমন কিছু `MANAGEMENT` হিসাবে শেষ হয় এবং একটি সেশন বা ম্যানেজমেন্ট-গ্রেড টোকেন দাবি করে। এই পৃষ্ঠাটি ইঞ্জিনিয়ারদের রুট রক্ষণাবেক্ষণ বা নতুন শেষ পয়েন্ট ডিজাইন করার মডেল ব্যাখ্যা করে।

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> সূত্র: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## দুটি প্রমাণীকরণ মোড

### 1. API কী (বাহক)

OpenAI/Anthropic/Gemini-compatible ক্লায়েন্ট APIs এবং কয়েকটি ম্যানেজমেন্ট রুটের জন্য ব্যবহৃত হয় যখন কীটির `manage` সুযোগ থাকে।

```
Authorization: Bearer <api-key>
```

`isValidApiKey()` / `extractApiKey()` দ্বারা `src/sse/services/auth.ts` এ বৈধ এবং `src/shared/utils/apiAuth.ts` মাধ্যমে পুনরায় রপ্তানি করা হয়েছে। যাচাইকারী `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars-কে ক্রমাগত পাসথ্রু কী (ইস্যু #1350) হিসাবে গ্রহণ করে।

### 2. ড্যাশবোর্ড সেশন (auth_token কুকি)

ড্যাশবোর্ড পেজ এবং অ্যাডমিন অপারেশনের জন্য।

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

একটি কুকি শুধুমাত্র একটি সেশন যখন JWT যাচাই করে** এবং** `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) বহন করে। কুকির প্রতিটি গ্রাহক (ড্যাশবোর্ড রুট গার্ড (`isDashboardSessionAuthenticated()`), authz পাইপলাইন রিফ্রেশ, WebSocket হ্যান্ডশেক, লাইভ সার্ভার, `/api/settings/require-login`, `/api/auth/status`) সেই সাহায্যকারীর মাধ্যমে যান৷ `JWT_SECRET` সাথে স্বাক্ষরিত অন্যান্য JWTs বিদ্যমান — Cursor CLI পাসথ্রু কী হোল্ডার — জন্য `iss "omniroute" / aud "cursor-cli"` টোকেন এবং কখনোই সেশন নয় (#13298)।

`src/shared/utils/apiAuth.ts` এ `isDashboardSessionAuthenticated()` দ্বারা যাচাই করা হয়েছে। পাইপলাইনটি JWT স্বয়ংক্রিয়ভাবে রিফ্রেশ করে যখন এটির 30 দিনের জীবনে 7 দিনেরও কম বাকি থাকে।

একটি সেশন তার 30 দিন শেষ হওয়ার আগেও শেষ হতে পারে, কারণ প্রতিটি মিনটার `mintDashboardSessionToken` (একটি ইস্যু সময় `iat` এবং একটি id `jti`) এর মধ্য দিয়ে যায় এবং যাচাইকারী দুটি সেটিংস পরীক্ষা করে: `sessionsValidAfter`, একটি পাসওয়ার্ড পরিবর্তন দ্বারা সেট করা হয় যাতে প্রতিটি সেশন যাচাই করা বন্ধ করার আগে জারি করা হয় (পাসওয়ার্ড পরিবর্তন করা ব্রাউজার একটি নতুন কুকি পায়), এবং যা `revokedDashboardSessions` `POST /api/auth/logout` সেশন সাইন আউট করে `jti` একটি পুরানো রিলিজ দ্বারা মিন্ট করা সেশনগুলি কোন দাবি বহন করে না এবং প্রথম পাসওয়ার্ড পরিবর্তন না হওয়া পর্যন্ত বৈধ থাকে। সেটিংস পড়া না গেলে, সেশনটি বিশ্বস্ত নয়।

কিছু ব্যবস্থাপনা রুট গ্রহণ** হয়** মোড: কুকি OR `Bearer <key>` যখন API কীটির `manage` (বা `admin`) সুযোগ থাকে। এটিই v3.8 এ যোগ করা " API কলের মাধ্যমে কনফিগারযোগ্য" কর্মপ্রবাহকে সক্ষম করে।

#### ঐচ্ছিক OIDC লগইন গেট (#6973)

ড্যাশবোর্ড অ্যাডমিন লগইন একটি সমর্থন করে** অপ্ট-ইন** ডিফল্ট পাসওয়ার্ড লগইনের পাশাপাশি OIDC (OpenID Connect) ফ্লো — পাসওয়ার্ড লগইন কখনও সরানো হয় না, শুধুমাত্র পরিপূরক:

- অক্ষম যদি না `settings.oidcEnabled === true`** এবং** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` সব কনফিগার করা হয়েছে (সেটিংস → প্রমাণ)। `GET /api/auth/oidc/login` অন্যথায় `400` ফেরত দেয়।
- `GET /api/auth/oidc/login` ইস্যুকারীর `/.well-known/openid-configuration` থেকে `authorization_endpoint` আবিষ্কার করে ( `<issuer>/authorize` তে ফিরে আসে), ইনকামিং রিকোয়েস্ট (`x-forwarded-proto` -aware) থেকে রিডাইরেক্ট URI তৈরি করে এবং `httpOnly` `oidc_state` কুকিতে সংরক্ষিত একটি এলোমেলো `state` দিয়ে IdP এ পুনঃনির্দেশ করে।
- `GET /api/auth/oidc/callback` `state` যাচাই করে, অনুমোদন কোড বিনিময় করে এবং `issuer`/`audience` চেকের মাধ্যমে ইস্যুকারীর JWKS (`jose`'s `createRemoteJWKSet`, ক্যাশে প্রতি JWKS URI) এর মাধ্যমে ID টোকেনের স্বাক্ষর যাচাই করে। ড্যাশবোর্ডে ভর্তির জন্য একটি খালি `oidcAllowedSubjects` তালিকা, একটি `oidcAdmissionClaim` নীতি বা উভয়ই প্রয়োজন। বিষয় তালিকা `sub` বা `email` সাথে মেলে শুধুমাত্র যখন `email_verified === true`। ঐচ্ছিক দাবি নীতি একটি ডট-বিচ্ছিন্ন আইডি-টোকেন দাবির পথ (উদাহরণস্বরূপ, `realm_access.roles`) এবং গৃহীত মানগুলির একটি অ্যারে নেয়; মীমাংসিত দাবি অন্তত একটি স্বীকৃত মান ধারণকারী স্ট্রিং একটি অ্যারে হতে হবে. উভয় নীতি কনফিগার করা হলে, উভয় পাস করতে হবে. Missing/malformed ক্লেইম বন্ধ হয়ে যায় এবং কোনো নীতি ছাড়াই কলব্যাক লগইন (`not_configured`) অস্বীকার করে। বিদ্যমান শুধুমাত্র বিষয় কনফিগারেশন অপরিবর্তিত অব্যাহত.
- কীক্লোক সাধারনত এক্সেস টোকেনে রাজ্যের ভূমিকা ম্যাপ করে, অগত্যা ID টোকেন নয়। রিয়েলম রোল `admin` প্রয়োজনের জন্য, এই ক্লায়েন্টের জন্য একটি প্রোটোকল ম্যাপার কনফিগার করুন যাতে এটির মধ্যে `realm_access.roles` অন্তর্ভুক্ত থাকে**ID টোকেন** , তারপর `oidcAdmissionClaim` কে `{ "path": "realm_access.roles", "values": ["admin"] }` এ সেট করুন। শুধুমাত্র ভূমিকায় ভর্তি চালু করার আগে এই ক্লায়েন্টের জন্য প্রকৃত আইডি-টোকেন দাবি চেক করুন; অ্যাপ্লিকেশন অ্যাক্সেস-টোকেন ভূমিকা পড়তে না. আইডিপি-সাইড টোকেন প্রত্যাখ্যান সম্পূরক হতে পারে কিন্তু এই অ্যাপ্লিকেশন-সাইড চেকটি প্রতিস্থাপন করে না।
- সাফল্যের পরে এটি একই 30-দিনের `auth_token` JWT পাসওয়ার্ড লগইন সমস্যাগুলি (`src/app/api/auth/login/route.ts`), এবং একটি `oidc: true` দাবি যা সেশনটি কীভাবে খোলা হয়েছিল তা চিহ্নিত করে৷ বাকি ড্যাশবোর্ড সেশন পাইপলাইন (স্বয়ংক্রিয়-রিফ্রেশ, কুকি ফ্ল্যাগ) অপরিবর্তিত — OIDC শুধুমাত্র কুকি কীভাবে মিন্ট করা হয় তা প্রতিস্থাপন করে, এটি যা দেয় তা নয়। ডিফল্টরূপে, IdP roles/groups তে পরিবর্তন বিদ্যমান OmniRoute সেশনগুলিকে বাতিল করে না; লগআউট, পাসওয়ার্ড ঘূর্ণন, বা সেশনের মেয়াদ এখনও তাদের জীবনকাল পরিচালনা করে। এটি পরিবর্তন করতে [OIDC অধিবেশন পুনর্বিন্যাস](#oidc-session-revalidation) দেখুন।
- প্রতিটি `oidc*` সেটিং (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) এ রয়েছে : `PATCH /api/settings` `400 PASSWORD_REQUIRED` উত্তর দেয় যদি না এটি পরিচালনার পাসওয়ার্ড হিসাবে `currentPassword` হয় (`401 PASSWORD_MISMATCH` পাসওয়ার্ডটি ভুল হয়)। `oidcDisablePasswordLogin` পাসওয়ার্ড _login_ (`POST /api/auth/login`) প্রত্যাখ্যান করে কিন্তু সঞ্চিত পাসওয়ার্ড হ্যাশ রাখে, এবং পুনরায় প্রমাণীকরণ এখনও এটির বিরুদ্ধে `currentPassword` পরীক্ষা করে।
- `corsOrigins` এবং `bruteForceProtection` `SECURITY_IMPACTING_SETTINGS_KEYS` তেও রয়েছে: শিথিল করা হয় লগইন প্রতিরক্ষাকে দুর্বল করে, তাই তারা একই `currentPassword` পুনরায় প্রমাণীকরণ করে (সিকিউরিটি ট্যাব এটির জন্য জিজ্ঞাসা করে) এবং JSON আমদানি সেগুলি বাদ দেয়।
- প্রতিটি নিরাপত্তা-নীতি কী — `SECURITY_IMPACTING_SETTINGS_KEYS` এন্ট্রি, প্রতিটি `oidc*` কী এবং ড্যাশবোর্ড সেশনের অবস্থা — হয়** শুধুমাত্র অপারেটর** `PATCH /api/settings` এ: একটি ম্যানেজ-স্কোপড API কী বা একটি `oma_` অ্যাক্সেস টোকেন `403` দিয়ে প্রত্যাখ্যান করা হয় এমনকি যখন এটি সঠিক `currentPassword` পাঠায়, এবং প্রত্যাখ্যানটি `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` এ `src/lib/api/operatorCredential.ts`) এর সাথে `settings.update_failed` হিসাবে নিরীক্ষিত হয়। সাধারণ সেটিংস (থিম, প্রদর্শন পছন্দ) একটি `manage` কী বা একটি `admin` অ্যাক্সেস টোকেনের জন্য লেখার যোগ্য থাকে। `/api/settings` এর প্রতিটি মিউটেশনের (এবং `/api/settings/require-login` এর) জন্যও `admin` অ্যাক্সেস-টোকেন স্কোপ প্রয়োজন ( `src/server/authz/accessScopes.ts` এ `ADMIN_MUTATION_EXACT_PATHS`, সঠিক-পাথ মিল); `GET` থাকে `read`, এবং অন্যান্য `/api/settings/*` সাব-রুটগুলি (প্রক্সি, কম্বো ডিফল্ট, মডেল উপনাম, কম্প্রেশন, শুদ্ধকরণ...) পদ্ধতি-অনুমানিত `write` স্কোপ রাখে, একটি প্রক্সি ব্যতীত যেটি একটি নতুন ঠিকানা পায় এবং এর সংরক্ষিত শংসাপত্র (`src/lib/api/savedCredentialAddress.ts`) রাখে, যার প্রয়োজন হয় `admin`
- `POST /api/settings/import-json` পুনরায় প্রমাণীকরণ এড়িয়ে যায়, তাই এটি লেখার আগে `IMPORT_STRIPPED_SETTINGS_KEYS` (একই ফাইল) এর প্রতিটি কী ড্রপ করে: পাসওয়ার্ড এবং `currentPassword`, প্রতিটি `SECURITY_IMPACTING_SETTINGS_KEYS` এন্ট্রি এবং ড্যাশবোর্ড সেশন স্টেট (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`)। তাই একটি পুরানো ব্যাকআপ আমদানি করা একটি সেশনকে পুনরুজ্জীবিত করতে পারে না যা একটি পাসওয়ার্ড পরিবর্তন বা সাইন-আউট ইতিমধ্যেই শেষ হয়ে গেছে৷

#### OIDC অধিবেশন পুনর্বিন্যাস

`oidcSessionRevalidationMinutes` (ডিফল্ট `0` = বন্ধ, সর্বাধিক `1440`) OmniRoute পরিচয় প্রদানকারীকে আবার জিজ্ঞাসা করে যে একটি OIDC ড্যাশবোর্ড সেশন চলতে পারে কিনা। `15` একটি যুক্তিসঙ্গত শুরু। `PATCH /api/settings` দিয়ে সেট করুন। এটা `STORAGE_ENCRYPTION_KEY` প্রয়োজন; একটি ছাড়া অনুরোধ `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` এর সাথে ব্যর্থ হয়। `/v1/*` এ পাসওয়ার্ড এবং পাসকি সেশন এবং OIDC টোকেন প্রভাবিত হয় না।

**এটা কিভাবে কাজ করে.** সাইন-ইন করার সময় রিফ্রেশ টোকেনটি সেই সেশনের রেকর্ডে এনক্রিপ্ট করা সার্ভারে সংরক্ষণ করা হয়। এটি কখনই একটি কুকি, একটি লগ বা একটি API প্রতিক্রিয়াতে রাখা হয় না৷ একবার ব্যবধান পার হয়ে গেলে, ড্যাশবোর্ড ব্যবহার করে একজন ব্যক্তির পরবর্তী অনুরোধ একটি স্ট্যান্ডার্ড `grant_type=refresh_token` কল (`src/lib/auth/oidcSessionRevalidation.ts`) ট্রিগার করে। সমান্তরাল অনুরোধগুলি একটি কল শেয়ার করে এবং সেশনটি চালিয়ে যাওয়ার আগে একটি ঘোরানো রিফ্রেশ টোকেন সংরক্ষণ করা হয়।

| প্রদানকারীর উত্তর                                                                       | ফলাফল                                                                                                                                          |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| সাফল্য, একই `iss` এবং `sub` এর জন্য একটি ID টোকেন সহ যা ভর্তির নিয়ম পাস করে              | অধিবেশন চলতে থাকে                                                                                                                              |
| একটি ID টোকেন ছাড়া সাফল্য                                                              | যদি বর্তমান অনুমোদিত তালিকাটি এখনও সাইন-ইন করার সময় সংরক্ষিত বিষয় বা যাচাইকৃত ইমেলের সাথে মেলে তবে সেশনটি চলতে থাকবে;** ভূমিকা আবার চেক করা হয় না** |
| একটি অবৈধ ID টোকেন, অন্য ব্যবহারকারী, বা একজন ব্যবহারকারী যিনি আর ভর্তি হন না             | অধিবেশন শেষ হয়                                                                                                                                 |
| `invalid_grant`                                                                       | অধিবেশন শেষ হয়                                                                                                                                 |
| সময়সীমা, নেটওয়ার্ক ত্রুটি, 5xx, বা অন্য ত্রুটি যেমন `invalid_client` (একটি ভুল ক্লায়েন্ট গোপন) | প্রতি মিনিটে পুনরায় চেষ্টা করা হয়েছে; অধিবেশন আরো 10 মিনিট পরে শেষ হয়                                                                             |

যেখানে কুকি গৃহীত হয় সেখানে একটি সমাপ্ত অধিবেশন প্রত্যাখ্যান করা হয় এবং একটি `reason` এবং `sessionFingerprint` সহ `auth.oidc.session_ended` হিসাবে নিরীক্ষিত হয়। যখন একটি সেটিংস পরিবর্তন একবারে বেশ কয়েকটি সেশন শেষ করে, তখন একটি সারি আঙ্গুলের ছাপের পরিবর্তে তাদের `count` বহন করে।

**প্রত্যাহার বিলম্ব।** প্রদানকারীতে সরানো একজন ব্যবহারকারী পরবর্তী চেক না হওয়া পর্যন্ত ড্যাশবোর্ড ব্যবহার চালিয়ে যেতে পারে, তাই ব্যবধান পর্যন্ত। যদি প্রদানকারীর কাছে পৌঁছানো না যায়, বা ট্যাবটি শুধুমাত্র ভোট প্রদান করে, সীমাটি হল ব্যবধান এবং 10 মিনিট। সাধারণ সেশনের জীবনকাল এখনও প্রযোজ্য: এই মোড শুধুমাত্র একটি সেশন আগে শেষ করতে পারে।

**সীমা এবং পার্শ্ব প্রতিক্রিয়া:**

- **রিফ্রেশ টোকেন প্রয়োজন.** যদি প্রদানকারী কোনোটিই ফেরত না দেয়, তাহলে সাইন-ইন একটি সেশন খোলার পরিবর্তে `oidc_error=no_refresh_token` দিয়ে ব্যর্থ হয় যা চেক করা যায় না। কিছু প্রদানকারীর `oidcScopes` এ `offline_access` প্রয়োজন। এই ধরনের একটি টোকেন প্রদানকারীর নিজস্ব SSO সেশনের বাইরে থাকতে পারে, তাই সেখানে সাইন আউট করলে OmniRoute সেশন শেষ নাও হতে পারে। প্রদানকারীর রিফ্রেশ টোকেনের জীবনকালের চেয়ে ছোট `oidcSessionRevalidationMinutes` সেট করুন; অন্যথায় প্রতিটি চেক একটি মেয়াদোত্তীর্ণ টোকেন পূরণ করে এবং সেশন শেষ করে।
- **ভূমিকাগুলির জন্য একটি রিফ্রেশ করা ID টোকেন প্রয়োজন৷** OpenID Connect একটি প্রদানকারীকে এটি বাদ দিতে দেয়। তারপরে অনুদানের শেষটি এখনও চেক করা হয় এবং বর্তমান subject/verified-email অনুমোদিত তালিকাটি বিষয়ের উপর প্রয়োগ করা হয় এবং সাইন-ইন করার সময় সংরক্ষিত ইমেল যাচাই করা হয়, কিন্তু একটি সরানো ভূমিকা লক্ষ্য করা যায় না। একটি রিফ্রেশ করা ID টোকেন যাতে আপনার ভর্তির নিয়ম পড়া দাবি বা যাচাইকৃত ইমেলের অভাব থাকে তা পাস করে না এবং সেশন শেষ হয়।
- **নিষ্ক্রিয় ট্যাব।** একটি রিফ্রেশ প্রদানকারীর কার্যকলাপ হিসাবে গণনা করতে পারে। শুধুমাত্র একটি পৃষ্ঠা খোলা, বা পয়েন্টার বা কীবোর্ড ইনপুটের এক মিনিটের মধ্যে একটি অনুরোধ, একটি ট্রিগার করে। ড্যাশবোর্ড স্বল্পস্থায়ী `omniroute_active` কুকির সাথে ইনপুট সংকেত দেয়, যা কিছুই দেয় না। একটি ট্যাব খোলা রেখে ভোটদান করা হয়, কিন্তু 10 মিনিটের ব্যবধানের পরে তা প্রত্যাখ্যান করা হয়। যখন ব্যক্তি ফিরে আসে, তখন চেক করা হয় এবং যদি এটি পাস হয় তবে সেশন চলতে থাকে। একটি ব্যর্থ চেক পরে যে সময়সীমা চূড়ান্ত হয়.
- **মোড চালু করা হচ্ছে** বিদ্যমান OIDC সেশন শেষ করে, কারণ তাদের কাছে কোনো সঞ্চিত রিফ্রেশ টোকেন নেই। এই বৈশিষ্ট্য ব্যতীত রিলিজ দ্বারা খোলা সেশনগুলিতে কোনও `oidc` চিহ্ন নেই এবং পাসওয়ার্ড সেশনগুলি ছাড়া বলা যায় না: এগুলি সাইন-আউট, পাসওয়ার্ড পরিবর্তন বা মেয়াদ শেষ না হওয়া পর্যন্ত স্থায়ী হয়। যখন একটি ব্যবহারে রাখা হয়, তখন স্লাইডিং সেশন পুনর্নবীকরণ তার মেয়াদ শেষ হয়ে যায়, যদি না `DASHBOARD_SESSION_MAX_AGE_HOURS` একটি সংক্ষিপ্ত পরম সীমা সেট করে। একবারে শেষ করতে ম্যানেজমেন্ট পাসওয়ার্ড পরিবর্তন করুন। পাসওয়ার্ড সাইন-ইন অক্ষম থাকা অবস্থায় মোড চালু করা প্রত্যাখ্যান করা হয়, কারণ বিদ্যমান OIDC সেশন শেষ হয় এবং পরবর্তী সাইন-ইন প্রদানকারী একটি রিফ্রেশ টোকেন ফেরত দেওয়ার উপর নির্ভর করবে।
- **মোড বন্ধ করা হচ্ছে** সমস্ত সঞ্চিত রিফ্রেশ টোকেন মুছে দেয়। সাইন-আউট, একটি পাসওয়ার্ড পরিবর্তন এবং একটি সেশনের শেষে সেগুলিও মুছে দিন। একটি মেয়াদোত্তীর্ণ রেকর্ড পরবর্তী সেশন লিখতে বা নির্ধারিত ক্লিনআপে (প্রতি 6 ঘন্টা), যেটি প্রথমে আসে তা সরানো হয়।
- **`oidcIssuer` বা `oidcClientId` পরিবর্তন করা** তাদের পরবর্তী পরীক্ষায় প্রভাবিত সেশনগুলি শেষ করে। টোকেনটি কখনই নতুন প্রদানকারীর কাছে পাঠানো হয় না।
- **পরিচালনার পাসওয়ার্ড পরিবর্তন করা হচ্ছে** একটি OIDC সেশন থেকে সেই ব্রাউজারটিকেও সাইন আউট করে। এটি আবার প্রদানকারীর মাধ্যমে সাইন ইন করতে হবে।
- **সাইন-আউট স্থানীয়।** এটি সঞ্চিত টোকেন মুছে দেয় কিন্তু প্রদানকারীতে এটি প্রত্যাহার করে না।
- **ব্যাকআপ** একটি সম্পূর্ণ ডাটাবেস ব্যাকআপে অন্যান্য সঞ্চিত শংসাপত্রের মতো এনক্রিপ্ট করা টোকেন থাকে। একটি রপ্তানির JSON অংশ না.

#### ঐচ্ছিক TOTP টু-ফ্যাক্টর লগইন (#16619)

সেটিংস → সিকিউরিটি থেকে নথিভুক্ত করা হয়েছে; অপারেটর এটি চালু না করা পর্যন্ত বন্ধ (`src/server/auth/dashboardMfa.ts`)।

- **এটি কি কভার করে:** পাসওয়ার্ড লগইন (`POST /api/auth/login`, যার পরে `POST /api/auth/mfa/verify` প্রয়োজন) এবং `omniroute connect` (`POST /api/cli/connect`, যা একটি পাসওয়ার্ড-শুধু বিনিময় প্রত্যাখ্যান করে এবং কোডটিকে `totp` হিসাবে নেয়)।
- **এটি যা কভার করে না:** OIDC / SSO সাইন-ইন (`/api/auth/oidc/callback`) OmniRoute TOTP এর জন্য জিজ্ঞাসা করে না। এটি পরিচয় প্রদানকারীর নিজস্ব দ্বিতীয় ফ্যাক্টরের উপর নির্ভর করে, তাই OIDC সক্ষম হলে IdP এ MFA প্রয়োগ করুন।
- **পুনরুদ্ধার** (হারানো ডিভাইস, কোন পুনরুদ্ধার কোড অবশিষ্ট নেই, বা একটি ফ্যাক্টর যা আর যাচাই করা যাবে না, উদাহরণস্বরূপ `STORAGE_ENCRYPTION_KEY` পরিবর্তনের পরে):
  1. `OMNIROUTE_DISABLE_MFA=true` দিয়ে সার্ভার রিস্টার্ট করুন।
  2. হোস্টেই (লুপব্যাক পিয়ার এবং লুপব্যাক `Host`, যেমন `http://localhost:20128`), পাসওয়ার্ড দিয়ে সাইন ইন করুন। দ্বিতীয় ফ্যাক্টরটি শুধুমাত্র সেই উৎপত্তির জন্য বাদ দেওয়া হয়েছে; প্রতিটি অন্য উত্স এখনও কোড প্রয়োজন.
  3. সেটিংসে → Security → নিষ্ক্রিয় করুন, পাসওয়ার্ড লিখুন এবং কোডটি ফাঁকা রাখুন। `POST /api/auth/mfa/disable` শুধুমাত্র `code` ছাড়া একটি বডি গ্রহণ করে যখন ভেরিয়েবল সেট করা থাকে এবং হোস্ট থেকে অনুরোধ আসে; এটি এখনও ড্যাশবোর্ড সেশন এবং বর্তমান পাসওয়ার্ড প্রয়োজন, এবং `secondFactor: "recovery_switch"` এর সাথে `auth.mfa.disabled` হিসাবে নিরীক্ষিত হয়।
  4. `OMNIROUTE_DISABLE_MFA` আনসেট করুন, পুনরায় চালু করুন এবং প্রয়োজনে আবার নথিভুক্ত করুন।

## রুট ক্লাস

`src/server/authz/types.ts` তিনটি শ্রেণী সংজ্ঞায়িত করে; যেকোন রুটকে নির্ধারকভাবে শ্রেণীবদ্ধ করা যায় না তা `MANAGEMENT` এ ফিরে আসে।

| ক্লাস         | বর্ণনা                                                                                                                                           | প্রমাণ প্রয়োজন                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `PUBLIC`     | স্পষ্টভাবে নিরাপদ রুট — লগইন, লগআউট, স্থিতি, স্বাস্থ্য, অনবোর্ডিং বুটস্ট্র্যাপ।                                                                             | কোনোটিই নয়                                                       |
| `CLIENT_API` | মডেল-সার্ভিং এন্ডপয়েন্ট — `/api/v1/*`, `/api/v1beta/*`, প্লাস উপনাম `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`। | কার্যকরী `REQUIRE_API_KEY` বৈশিষ্ট্য পতাকা সক্রিয় করা হলে বহনকারী কী |
| `MANAGEMENT` | ড্যাশবোর্ড পৃষ্ঠা, সেটিংস, প্রদানকারী, কী, অ্যাডমিন এবং ডায়াগনস্টিকস এন্ডপয়েন্ট।                                                                         | `manage` সুযোগ সহ ড্যাশবোর্ড সেশন OR বহনকারী                        |

কয়েকটি `MANAGEMENT` কর্ম হল** শুধুমাত্র অপারেটর** : একটি `manage` কী যথেষ্ট নয়। সঞ্চিত শংসাপত্র রপ্তানি করা (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), লাইভ ডেটার উপর একটি ব্যাকআপ পুনরুদ্ধার করা (`POST /api/db-backups/import` সহ `dryRun=true`, `POST /api/db-backups` id দ্বারা পুনরুদ্ধার করা , `POST /api/settings/import-json`), পুনরুদ্ধার পয়েন্টগুলি ধ্বংস করা (`DELETE /api/db-backups` ক্লিনআপ, এবং `PATCH /api/db-backups` কারণ এটি ধরে রাখা প্রতিটি সেশনের পরে স্বয়ংক্রিয়ভাবে ড্রাইভ করার জন্য ড্রাইভ করার জন্য স্থানীয় বোর্ডের প্রয়োজন হয়) CLI বিষয়, বা লগইন নিষ্ক্রিয়। একটি সিঙ্ক টোকেন (`POST /api/sync/tokens`) জারি করা এবং একটি `admin` CLI অ্যাক্সেস টোকেন (`POST /api/cli/tokens`) মিন্ট করার জন্য প্রতিটি লগইন মোডে একটি ড্যাশবোর্ড সেশন বা স্থানীয় CLI বিষয় প্রয়োজন৷ যেকোনো সুযোগের API কী এবং `oma_` অ্যাক্সেস টোকেনগুলি অপারেটর শংসাপত্র নয়: যখনই প্রয়োজন হয় তখনই তারা `403` পায়। চেকটি `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) এ থাকে। লগইন সেটিংস পরিবর্তন করা অপারেটর-ও শুধুমাত্র: `POST /api/settings/require-login` (ম্যানেজমেন্ট পাসওয়ার্ড সেট করুন / `requireLogin` টগল করুন) শুধুমাত্র সেই শংসাপত্রগুলি গ্রহণ করে যখন একটি পাসওয়ার্ড বিদ্যমান — প্রথম-চালিত বুটস্ট্র্যাপ উইন্ডো (এখনও কোন পাসওয়ার্ড নেই) অপরিবর্তিত — এবং একটি ড্যাশবোর্ড সেশন অবশ্যই `currentPassword` পাঠাতে হবে পাসওয়ার্ড প্রতিস্থাপন করতে বা ভুল লগইন বন্ধ করার জন্য (যখন ভুল লগইন বন্ধ করা হয়)`403` ) `settings.update_failed` স্থানীয় CLI এবং লগইন অক্ষম থাকা একটি উদাহরণ পুনরুদ্ধারের পথ রাখে এবং এটি ছাড়াই একটি পাসওয়ার্ড সেট করতে পারে, যেহেতু উভয়ই ডেটা ডিরেক্টরির মালিক হোস্টের সাথে আবদ্ধ।

একটি নতুন পাসওয়ার্ড ড্যাশবোর্ড সেশন এবং এর আগে ইস্যু করা সিঙ্ক টোকেন শেষ করে। একটি পুরানো ব্যাকআপ পুনরুদ্ধার করা পাসওয়ার্ড, সেশন এবং সিঙ্ক টোকেনগুলিকে ফিরিয়ে আনে যখন এটি তৈরি করা হয়েছিল।

## পাইপলাইন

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

বিশ্বস্ত অভ্যন্তরীণ শিরোনাম ( `src/server/authz/headers.ts` তে সংজ্ঞায়িত) হল** ইনকামিং অনুরোধ থেকে ছিনতাই** শ্রেণীবিভাগের আগে — ক্লায়েন্টরা একটি বিষয়ের ছদ্মবেশী করার জন্য `x-omniroute-auth-*` প্রাক-পপুলেট করতে পারে না।

### নীতি চুক্তি

প্রতিটি রুট ক্লাসের `src/server/authz/policies/` তে একটি নীতি রয়েছে:

- **`publicPolicy`** (`policies/public.ts`) — সবসময় `allow({ kind: "anonymous", id: "anonymous" })` ফেরত দেয়।
- **`clientApiPolicy`** (`policies/clientApi.ts`) — নির্যাস বহনকারী, `validateApiKey()` মাধ্যমে যাচাই করে। কার্যকরী `REQUIRE_API_KEY` বৈশিষ্ট্য পতাকা নিষ্ক্রিয় করা হলেই শুধুমাত্র বেনামে পড়ে। কার্যকরী পতাকাটি `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) এর মাধ্যমে সমাধান করা হয় তাই ড্যাশবোর্ড ফিচার ফ্ল্যাগ এবং এনভায়রনমেন্ট ভেরিয়েবল `/api/v1/*`, `/api/v1beta/*`, এবং উপনামগুলি ধারাবাহিকভাবে নিয়ন্ত্রণ করে; সমাধানকারী ব্যর্থতা ব্যর্থ বন্ধ. ক্লায়েন্ট API রুটে ড্যাশবোর্ড-সেশন অনুরোধের অনুমতি দেয় ( `/api/v1/models` সহ, ড্যাশবোর্ড মডেল ক্যাটালগ দ্বারা ব্যবহৃত)। যখন Entra ID SSO সক্ষম করা হয়, তখন একজন বহনকারী যা কাঠামোগতভাবে একটি Entra টোকেন (তিনটি base64url সেগমেন্ট, `RS*` alg, `kid`) SSO শাখা দ্বারা পরিচালিত হয়** আগে** `validateApiKey()` এবং এর রায় চূড়ান্ত — এটি কখনই API-কী পাথ বা ডিগ্রেড-টু-বেনামী শাখায় পড়ে না, তাই একটি পরিচয়-প্রদানকারী বিভ্রাট ওপেন অ্যাক্সেস হতে পারে না। স্ট্যাটিক API কীগুলি প্রভাবিত হয় না। [Entra ID SSO](../security/ENTRA_SSO.md) দেখুন।
- **`managementPolicy`** (`policies/management.ts`) — ড্যাশবোর্ড সেশন গ্রহণ করে, অভ্যন্তরীণ মডেল-সিঙ্ক অনুরোধ ( `/api/providers/[name]/(sync-models|models)` এর সাথে মিলে যায়), অথবা `isAuthRequired()` মিথ্যা প্রত্যাবর্তন করলে সম্পূর্ণভাবে এড়িয়ে যায়। 403 (`AUTH_001`) ফেরত দেয় যখন একটি Bearer টোকেন উপস্থিত থাকে কিন্তু অবৈধ, অন্যথায় 401। এছাড়াও কোনো প্রমাণীকরণ শাখা — [রুট গার্ড টিয়ার](../security/ROUTE_GUARD_TIERS.md) দেখার আগে রুট-গার্ড টিয়ারগুলি (LOCAL_ONLY / ALWAYS_PROTECTED) প্রয়োগ করে৷ `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (আজ: `/api/mcp/`)-এ LOCAL_ONLY পাথগুলি নন-লুপব্যাক থেকে অ্যাক্সেস করা যেতে পারে যখন Bearer কী `manage`/`admin` স্কোপ বা সংকীর্ণ `mcp:connect` স্কোপ (`hasMcpConnectOrManageScope`) বহন করে, অথবা একটি প্রমাণীকৃত ড্যাশবোর্ড সেশন সহ; অন্য সব LOCAL_ONLY পাথ কঠোর-লুপব্যাক থাকে সুযোগ নির্বিশেষে।

একটি সফল নীতি `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` দিয়ে `AuthSubject` ফেরত দেয়। ডাউনস্ট্রিম হ্যান্ডলাররা প্রমাণীকরণ যুক্তি পুনরায় চালু করার পরিবর্তে `src/server/authz/assertAuth.ts` এ `assertAuth(request, "CLIENT_API")` এর মাধ্যমে এটি পড়তে পারে।

## পাবলিক রুট তালিকা

`src/shared/constants/publicApiRoutes.ts` হল সুস্পষ্ট অনুমোদিত তালিকা:

তালিকা দ্বারা বিভক্ত করা হয়** আকৃতি** , এবং বিভাজন হল লোড-বেয়ারিং (GHSA-74g9-q8f6-793h): একটি উপসর্গ `startsWith()` এর সাথে মিলে যায়, তাই এটি প্রতিটি সংলগ্ন পাথের সাথে তার অগ্রণী অক্ষর ভাগ করে নেয়। `/api/usage/om-usage` একটি উপসর্গ হিসাবে চিহ্নিত `/api/usage/om-usage<anything>` PUBLIC, এবং পরবর্তী সমাধান করে যে `/api/usage/[connectionId]` — হ্যান্ডলারের নিজস্ব কোনো প্রমাণ নেই।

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

শুধুমাত্র-পঠন রুট সর্বজনীন** শুধুমাত্র** নিরাপদ পদ্ধতির জন্য। দ্রষ্টব্য: `classifyRoute()` ফল- — PUBLIC `/api/v1/*` এবং `/api/v1beta/*` বাদ দেয় সেগুলি সর্বদা `CLIENT_API` হয় তাই Bearer-key নীতি এখনও প্রযোজ্য।

## নতুন Route যোগ করা

### Pattern 1 — পাবলিক client API endpoint (Bearer-auth)

`/api/v1/` এবং `/api/v1beta/`-এর অধীন route-গুলো স্বয়ংক্রিয়ভাবে `CLIENT_API` হিসেবে শ্রেণিবদ্ধ হয়। Middleware Bearer যাচাই প্রয়োগ করে; route handler-গুলোকে এটি পুনরায় করতে হয় না, তবে প্রয়োজন হলে subject পড়তে পারে।

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler-এর logic
}
```

### Pattern 2 — Management endpoint (session অথবা Bearer + manage)

`src/lib/api/requireManagementAuth.ts` থেকে `requireManagementAuth()` ব্যবহার করুন:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler-এর logic
}
```

সফল হলে `requireManagementAuth()` `null` ফেরত দেয়, অন্যথায় একটি JSON error `Response` ফেরত দেয়:

- 401 `AUTH_001` "প্রমাণীকরণ প্রয়োজন" — কোনো credentials-ই নেই
- 403 — Bearer অবৈধ **অথবা** Bearer উপস্থিত, কিন্তু key-তে `manage` / `admin` scope নেই

`hasManageScope(scopes)` `"manage"` অথবা `"admin"`-এর জন্য true ফেরত দেয়।

### Pattern 3 — পাবলিক অনুমোদন-তালিকায় যোগ করা

সুবিধা অনুযায়ী নয়, আকৃতি অনুযায়ী set নির্বাচন করুন। একটি route `PUBLIC_API_ROUTES_EXACT`-এ যায় (অথবা শুধুমাত্র GET হলে `PUBLIC_READONLY_CORS_API_ROUTES`-এ); কেবল একটি প্রকৃত subtree `PUBLIC_API_ROUTE_PREFIXES`-এ যায়, এবং সেটি **অবশ্যই `/` দিয়ে শেষ হতে হবে**। Prefix তালিকায় একটি একক route রাখলে একই প্রারম্ভিক অক্ষরবিশিষ্ট প্রতিটি সংলগ্ন path-ও প্রকাশিত হয়ে যায় — এমনকি পরে যোগ করা dynamic-segment sibling-ও (GHSA-74g9-q8f6-793h)। `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` এবং `tests/unit/authz/classify.test.ts`-এ unit test হালনাগাদ করুন।

## স্কোপ

তিনটি নামস্থান। প্রতিটি চেকার শুধুমাত্র তার নিজস্ব স্ট্রিং পড়ে। কেন `manage` `read:compression` জন্য `scopeMatches` ব্যর্থ হয় এবং কেন একটি `read` অ্যাক্সেস টোকেন `PATCH /api/keys/{id}` করতে পারে না, সহ পাশে-পাশে, [তিনটি স্কোপ নেমস্পেস](../frameworks/MCP-SERVER.md#three-scope-namespaces) ।

API কীগুলি একটি `scopes` অ্যারে বহন করে ( `api_keys.scopes` এ JSON হিসাবে সংরক্ষিত, `src/lib/db/apiKeys.ts` দেখুন)।

### ব্যবস্থাপনার সুযোগ

- `manage` / `admin` — `hasManageScope`. ব্যবস্থাপনা API রুট বহনকারী অ্যাক্সেস.
- `mcp:connect`, `self:usage`, `self:account-quota`, এবং `policy:bypass-provider-quota` হল সংযোজনকারী সঠিক-ম্যাচ স্কোপ। তারা `MANAGEMENT_API_KEY_SCOPES` বাইরে বসে। `mcp:connect` শুধুমাত্র `/api/mcp/` নন-লুপব্যাক কার্ভ-আউট খোলে।

### MCP টুল স্কোপ

ক্যাটালগ এবং ম্যাচিং নিয়ম (অভিন্ন স্ট্রিং, বা `*` তে শেষ হওয়া একটি মঞ্জুর সুযোগ): [MCP টুল স্কোপ](../frameworks/MCP-SERVER.md#mcp-tool-scopes) । `src/shared/constants/mcpScopes.ts` এ `MCP_SCOPE_LIST` হল আসল টাইপ করা উপসেট, সম্পূর্ণ ক্যাটালগ নয়। `resolveCallerScopeContext()` MCP প্রমাণীকরণ তথ্য, অনুরোধ মেটাডেটা বা `OMNIROUTE_MCP_SCOPES` থেকে স্কোপ সমাধান করার পরে এনফোর্সমেন্ট `open-sse/mcp-server/scopeEnforcement.ts` এ চলে। `OMNIROUTE_MCP_ENFORCE_SCOPES=true` এটিকে বিশ্বব্যাপী চালু করে (ডিফল্ট `false`), কিন্তু এটি সর্বদা একজন HTTP/SSE কলারের জন্য প্রয়োগ করা হয় যার API কীটিতে `manage`/`admin` নেই ( `open-sse/mcp-server/scopeEnforcement.ts` এ `shouldForceScopeEnforcement()` দেখুন), পতাকা যাই হোক না কেন।

### অ্যাক্সেস-টোকেন স্কোপ

`read` / `write` / `admin` `oma_live_…` টোকেনে, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) দ্বারা র্যাঙ্ক করা হয়েছে। এই র্যাঙ্কটি শুধুমাত্র অ্যাক্সেস-টোকেন শংসাপত্রের ক্ষেত্রে প্রযোজ্য। [ব্যবস্থাপনা প্রমাণীকরণ](../guides/MANAGEMENT-AUTH.md) দেখুন।

## প্রমাণীকরণ প্রয়োজনীয় টগল

`src/shared/utils/apiAuth.ts` তে`isAuthRequired()` সিদ্ধান্ত নেয় কিনা** যেকোনো** একটি অনুরোধের জন্য auth প্রয়োগ করা হয়েছে:

- `settings.requireLogin === false` → auth বিশ্বব্যাপী অক্ষম, সর্বদা-সুরক্ষিত স্তর ( [রুট গার্ড টিয়ার](../security/ROUTE_GUARD_TIERS.md) দেখুন) এবং কল যা এটি গ্রহণ করে এমন একটি শংসাপত্র প্রদান করে, যার লগইন অনের মতো একই শংসাপত্র প্রয়োজন: সিঙ্ক টোকেন জারি করা, যেকোন স্কোপে CLI অ্যাক্সেস টোকেনগুলি মিন্ট করা, এবং API `manage` সাথে একটি কী তৈরি করা একটি কীকে সেই সুযোগ প্রদান করা, বা এই জাতীয় কী পুনরায় তৈরি করা বা প্রকাশ করা ( `src/lib/api/requireManagementAuth.ts` তে`requireCredentialForManagementScopedKey()` )`admin` শুধুমাত্র অনুমান-কীগুলি খোলা থাকে। একটি সুরক্ষিত বৈশিষ্ট্য পতাকা (`REQUIRE_API_KEY`, অন্যান্য নিরাপত্তা পতাকা এবং SSRF / TLS / MCP-স্কোপ / স্যান্ডবক্স পতাকাগুলি [ফিচার ফ্ল্যাগে](../reference/FEATURE_FLAGS.md#rest-api) তালিকাভুক্ত) লেখা এবং PII মাস্কিং সেটিংস (`PUT /api/settings/pii`) সংরক্ষণ করার জন্যও একটি শংসাপত্রের প্রয়োজন থাকে৷
- কোন পাসওয়ার্ড কনফিগার করা নেই** এবং** কোন `INITIAL_PASSWORD` env var → বুটস্ট্র্যাপ মোড অনবোর্ডিং উইজার্ড এবং লুপব্যাক অনুরোধগুলিকে অনুমতি দেয়, তবে উন্মুক্ত নেটওয়ার্ক অনুরোধগুলির এখনও শংসাপত্রের প্রয়োজন হয়৷ ব্যতিক্রম: একটি সুরক্ষিত বৈশিষ্ট্য পতাকা লেখা এবং PII মাস্কিং সেটিংস (`PUT /api/settings/pii`) সংরক্ষণ করার জন্য এমনকি লুপব্যাক থেকেও একটি প্রমাণপত্রের প্রয়োজন, তাই সেখানে লুপব্যাক যথেষ্ট নয়।
- যেকোনো DB ত্রুটি → বন্ধ হয়ে যায় (সুরক্ষিত-বাই-ডিফল্ট)।

ক্লায়েন্ট API কী এনফোর্সমেন্ট `src/shared/utils/featureFlags.ts` এ `isRequireApiKeyEnabled()` ব্যবহার করে, সরাসরি `process.env.REQUIRE_API_KEY` রিড নয়। এটি স্থাপন করা উদাহরণগুলির জন্য গুরুত্বপূর্ণ: ড্যাশবোর্ডে `REQUIRE_API_KEY` টগল করা → বৈশিষ্ট্য ফ্ল্যাগ একটি DB ওভাররাইড সঞ্চয় করে এবং অবিলম্বে `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` এবং অন্যান্য ক্লায়েন্ট-এপিআই প্রমাণীকরণ চেকগুলিকে প্রভাবিত করে যা এই সাহায্যকারীকে ভাগ করে। ফিচার ফ্ল্যাগ স্টোর পড়া না গেলে, ক্লায়েন্ট API auth বন্ধ হয়ে যায় এবং একটি কী প্রয়োজন।

## ব্রেকিং পরিবর্তন — v3.8.0

`/api/v1/agents/tasks/*` এবং `/api/resilience/model-cooldowns` এন্ডপয়েন্টগুলোর জন্য **এখন ম্যানেজমেন্ট auth আবশ্যক** (commit `588a0333`)। আগে `manage` স্কোপ ছাড়া একটি সাধারণ API কী পাঠানো ক্লায়েন্টগুলো এখন `403` পায়। মাইগ্রেশন: API Keys dashboard-এ কীটিকে `manage` স্কোপ দিন, অথবা লগইন করা dashboard session ব্যবহার করুন।

## আচরণগত পরিবর্তন — v3.8.2

`/api/mcp/*` (রিমোট MCP server) এখনও ডিফল্টভাবে LOCAL_ONLY, তবে `Authorization: Bearer <api-key>` header-এ `manage` স্কোপ থাকলে এখন non-loopback রিকোয়েস্ট গ্রহণ করে। এই ব্যতিক্রমটি `src/server/authz/routeGuard.ts`-এর `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`-এর মাধ্যমে প্রতিটি path-এর জন্য স্পষ্টভাবে নিয়ন্ত্রিত; পাশাপাশি থাকা LOCAL_ONLY prefix `/api/cli-tools/runtime/*` ইচ্ছাকৃতভাবে bypass করা যায় না, কারণ এটি যেকোনো subprocess চালু করতে পারে। non-loopback থেকে `/api/mcp/*`-এ আসা anonymous রিকোয়েস্টগুলো এখনও `403 LOCAL_ONLY` ফেরত দেয়—যেকোনো নতুন LOCAL_ONLY path-এর ডিফল্ট কঠোর loopback-ই থাকে। দেখুন [রুট গার্ড স্তরসমূহ](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)।

## টেস্টিং

- ইউনিট টেস্ট: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`।
- পাবলিক allowlist: `tests/unit/public-api-routes.test.ts`।
- নির্দিষ্ট টেস্ট চালান: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`।

## ডিবাগিং

পাইপলাইন সর্বদা এর সাথে প্রতিক্রিয়াগুলি স্ট্যাম্প করে:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

প্রমাণীকৃত অনুরোধের জন্য আপস্ট্রিম (হ্যান্ডলার-সাইড) অনুরোধ শিরোনামগুলিও অন্তর্ভুক্ত করে:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

মিডলওয়্যারটি বাইপাস করা হলে — হ্যান্ডলারের ভিতরে `assertAuth(req, expectedClass)` ব্যবহার করুন এটি `AUTHZ_NOT_INITIALIZED` কোড সহ `AuthzAssertionError` ছুঁড়ে দেয় (পরীক্ষায় কনফিগারেশন রিগ্রেশন ধরার জন্য সহায়ক)।

## আরও দেখুন

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — প্রতিটি এন্ডপয়েন্টের auth মার্কার
- [COMPLIANCE.md](../security/COMPLIANCE.md) — auth ইভেন্টগুলোর জন্য অডিট লগ
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — তিনটি scope namespace এবং MCP tool-scope ক্যাটালগ
- সোর্স: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
