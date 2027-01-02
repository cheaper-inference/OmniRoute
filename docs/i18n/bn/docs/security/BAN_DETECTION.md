# Account-Ban / Banned-Keyword Detection (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute একটি প্রদানকারীকে নির্দেশ করে এমন সংকেতের জন্য আপস্ট্রিম ত্রুটির প্রতিক্রিয়া স্ক্যান করে** অ্যাকাউন্ট স্থায়ীভাবে মৃত** (স্থগিত / নিষ্ক্রিয় / ToS-নিষিদ্ধ) এবং, যখন মিলিত হয়, তখন সেই সংযোগটিকে একটি এ নিয়ে যায়** টার্মিনাল `banned` অবস্থা** তাই এটি আর অনুরোধের জন্য নির্বাচিত হয় না। এই কি** সেটিংস → স্থিতিস্থাপকতা → নিষিদ্ধ কীওয়ার্ড** সেটিংস কার্ড কনফিগার করে ("অতিরিক্ত কীওয়ার্ড যা স্থায়ী অ্যাকাউন্ট নিষিদ্ধ সনাক্তকরণকে ট্রিগার করে। অন্তর্নির্মিত কীওয়ার্ড সর্বদা প্রযোজ্য হয়।")।

এই পৃষ্ঠাটি অন্তর্নির্মিত তালিকা, সনাক্তকরণ প্রবাহ, এর সুযোগ, কীভাবে কাস্টম কীওয়ার্ডগুলি নিরাপদে যুক্ত করতে হয় এবং কীভাবে একটি পতাকাঙ্কিত সংযোগ পুনরুদ্ধার করতে হয় তা নথিভুক্ত করে। টার্মিনাল স্টেট নিজেই স্থিতিস্থাপক মডেল — see [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("টার্মিনাল স্টেটস") এর অংশ।

**সত্যের উত্স:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), প্লাস `open-sse/services/errorClassifier.ts` অ-টার্মিনাল যাচাইকরণ ক্লাসের জন্য (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) এবং 403 শাখার জন্য যা এটি ব্যবহার করে।

## অন্তর্নির্মিত কীওয়ার্ড

এই 7টি সাবস্ট্রিং সর্বদা প্রযোজ্য (কেস-সংবেদনশীল), কোনো কাস্টম তালিকা নির্বিশেষে:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> প্রদানকারীরা তাদের নিষেধাজ্ঞার শব্দ পরিবর্তন করার সাথে সাথে এই তালিকাটি বিকশিত হয়। প্রামাণিক অনুলিপি `open-sse/services/accountFallback.ts` তে `ACCOUNT_DEACTIVATED_SIGNALS` ; উপরের ব্লকটিকে একটি স্ন্যাপশট হিসাবে বিবেচনা করুন।

### নিষেধাজ্ঞা নয়: অপারেটর-অ্যাকশনযোগ্য যাচাইকরণের অনুরোধ

`verify your account to continue`** হতে ব্যবহৃত** উপরের তালিকায়। এটি একটি নিষেধাজ্ঞার সংকেত নয় এবং এখন `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` তে বাস করে, যা সংযোগটি বন্ধ করার পরিবর্তে পুনরুদ্ধারযোগ্য `PROJECT_ROUTE_ERROR` হিসাবে শ্রেণীবদ্ধ করে।

Google ক্লাউড কোড / Antigravity এটি `403 VALIDATION_REQUIRED` হিসাবে ফেরত দিন। এটা** ক্ষণস্থায়ী এবং সুস্থ, সম্পূর্ণ কোটাযুক্ত অ্যাকাউন্টে আগুন** একটি লাইভ স্থাপনার উপর — পরিমাপ করা হয়েছে (2026-09-25, `proxy_logs`): একটি Antigravity সংযোগ 10 মিনিটের মধ্যে এই 403টির মধ্যে 33টি ফেরত দিয়েছে এবং `active` থেকে গেছে, যখন একটি ভাইবোন সংযোগ 17টি উইন্ডোতে এর 100% কোটা ধারণ করে স্থায়ীভাবে নিষিদ্ধ করেছে** একক** এক শুধুমাত্র পার্থক্য ছিল যে প্রচেষ্টা পরিবেশিত করা হয়েছে.

পার্থক্যটি গুরুত্বপূর্ণ কারণ একটি টার্মিনাল ম্যাচ হল `permanent: true` (1-বছরের কুলডাউন, কখনই স্বয়ংক্রিয়-পুনরুদ্ধার হয় না), যেখানে অপারেটর একটি ব্রাউজারে একটি যাচাইকরণ প্রম্পট সাফ করে। নিষেধাজ্ঞার তালিকায় শব্দবন্ধটি রাখা `classifyProviderError` এ পুনরুদ্ধারযোগ্য ক্লাউড-কোড 403 শাখাটিকে এই শব্দের জন্য অপাগ্য করে তুলেছে, কারণ `accountDeactivated` প্রথম — মূল্যায়ন করা হয় তাই [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) এবং [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) এ Gemini কোড সহায়তার জন্য প্রকল্প-রুট পুনরুদ্ধার যোগ করা কখনই চলতে পারে না।

তিন পাশে,** পৃথক** সংকেত টেবিল নিষিদ্ধ-কীওয়ার্ড সনাক্তকরণের _not_ অংশ:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota ক্ষয়প্রাপ্ত (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → টার্মিনাল `credits_exhausted`
- `OAUTH_INVALID_TOKEN_SIGNALS` —** অ-টার্মিনাল** ; একটি টোকেন রিফ্রেশ পুনরুদ্ধার করতে পারেন.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** অ-টার্মিনাল** ; অপারেটরকে অ্যাকাউন্ট আপস্ট্রিম পুনরায় যাচাই করতে হবে। `open-sse/services/errorClassifier.ts` তে বাস করে (অন্য দুজন `accountFallback.ts` তে থাকে)। উপরের বিভাগটি দেখুন।

দ্রষ্টব্য: সাধারণ ক্ষণস্থায়ী বাক্যাংশের মতো**`rate limit`** / `429` হার-সীমা / সংযোগ-কুলডাউন পথ দ্বারা পরিচালিত হয় এবং হয়** না** সংকেত নিষিদ্ধ করুন।

## সনাক্তকরণ প্রবাহ

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- ম্যাচটি হল ক** কেস-সংবেদনশীল সাবস্ট্রিং** প্রতিক্রিয়া অনুসন্ধান করুন** শরীর** (`isAccountDeactivated`, `accountFallback.ts`)।
- ক** অন্তর্নির্মিত** কীওয়ার্ড শুধুমাত্র প্রদানকারীর নিজস্ব শব্দে গণনা করা হয়। একটি HTML পৃষ্ঠা প্রদানকারীর সামনে একটি প্রক্সি বা একটি CDN থেকে আসে, তাই এটি একটি রায় নয়৷ একটি কীওয়ার্ড যে ত্রুটিটি শুধুমাত্র উদ্ধৃতিগুলির মধ্যে পুনরাবৃত্তি হয় (`Unknown value: '...'`) তাও একটি নয়৷** কাস্টম** কীওয়ার্ডের কোন ব্যতিক্রম নেই।
- স্থায়ী `banned` টার্মিনালাইজেশন যেকোন HTTP স্থিতিতে নিষিদ্ধ-সংকেত সংস্থায় আগুন দেয়** 408, 429 এবং 5xx ছাড়া** (একটি ক্ষণস্থায়ী অবস্থা যা শুধুমাত্র একটি নিষেধাজ্ঞার বাক্যাংশ উদ্ধৃত করে তা নিষেধাজ্ঞা নয়), `markAccountUnavailable` → `checkFallbackError` এর মাধ্যমে। সংকীর্ণ**`deactivated`** লেবেল ইনলাইন `chatCore.ts` পাথ দ্বারা লেখা হয়**HTTP 401/403** ( `classifyProviderError` → `ACCOUNT_DEACTIVATED` এর মাধ্যমে শ্রেণীবদ্ধ করা হয়) যখন সংযোগে কোন অতিরিক্ত API কী থাকে না এবং উপরের সেটিংটি এটি বন্ধ করে দেয়। সেটিং অফ হলে, বা এর সুযোগের বাইরে, সেই পথটি `banned` লিখে এবং `isActive` যেমন আছে তেমন ছেড়ে দেয়। মনে রাখবেন `markAccountUnavailable()` পাথ একটি _different_ টার্মিনাল স্ট্যাটাস — লিখে**`expired`** একই `ACCOUNT_DEACTIVATED` সংকেতের জন্য — ( `resolveTerminalConnectionStatus` এর মাধ্যমে), তাই কোন পাথ প্রতিক্রিয়া পরিচালনা করেছে তার উপর নির্ভর করে একই নিষেধাজ্ঞা `deactivated` বা `expired` হিসাবে প্রকাশ করতে পারে। (পুরনো কোডের মন্তব্যে বলা হয়েছে "যখন একটি 401 বডিতে এই স্ট্রিংগুলি থাকে" — যা বর্তমান আচরণকে ছোট করে।)
- যেখানে টার্মিনাল স্ট্যাটাস ফিল্টার করা হয় সেখানে একটি `banned` সংযোগ নির্বাচন থেকে বাদ দেওয়া হয় (`isTerminalConnectionStatus`, কম্বো `QUOTA_BLOCKING_CONNECTION_STATUSES`)।

## স্কোপ — যা প্রদানকারীদের স্ক্যান করা হয়

**সমস্ত প্রদানকারী.** চেকটি জেনেরিক ত্রুটি-হ্যান্ডলিং পাইপলাইনে চলে যে প্রতিটি ব্যর্থ আপস্ট্রিম অনুরোধ — এর মাধ্যমে প্রবাহিত হয়** না** OAuth/subscription স্ক্র্যাপারের জন্য গেটেড। ফলে টার্মিনাল অবস্থা প্রতি** সংযোগ** , প্রদানকারীর জন্য নয়।

তাতে বলা হয়েছে, অন্তর্নির্মিত _strings_ বাস্তব নিষেধাজ্ঞার ঝুঁকি (ChatGPT ওয়েব Codex, Claude Web, Codex, Muse Spark, Antigravity) সহ subscription/OAuth প্রদানকারীদের দিকে ভিত্তিক। একটি এপিআই-কী প্রদানকারী শুধুমাত্র ডিটেক্টরটিকে ট্রিপ করবে যদি এর ত্রুটির বডিতে আক্ষরিক অর্থে একটি সাবস্ট্রিং থাকে।

`autoDisableBannedScope` (`all` | `subscription`, ডিফল্ট `all`) একটি ম্যাচও `isActive=false` ফ্লিপ করে কিনা তা নিয়ন্ত্রণ করে। `subscription` মানে লগইন-স্টাইলের আসন (পেইড সাবস্ক্রিপশন এবং ফ্রি অ্যাকাউন্ট, ওয়েব-কুকি সেশন সহ)। এটি এখনও প্রিপেইড API কীগুলির জন্য `testStatus=banned` রেকর্ড করে কিন্তু সেগুলিকে রাউটিং পুলে রেখে দেয়। টেকসই নকশা একটি প্রতি-প্রদানকারী এবং প্রতি-অ্যাকাউন্ট ওভাররাইড; গ্লোবাল enum প্রথম কাটা হয়.

`autoDisableBannedAccounts` বন্ধ থাকলে (ডিফল্ট), বা সুযোগের বাইরে, একটি প্রত্যাখ্যান করা অ্যাকাউন্ট `isActive=true` রাখে। এটি এখনও কোনও ট্র্যাফিক পায় না, কারণ একা `banned` স্ট্যাটাস এটিকে নির্বাচন থেকে বাদ দেয় এবং পর্যায়ক্রমিক শংসাপত্র-স্বাস্থ্য পরীক্ষা এটিকে এড়িয়ে যায়: একটি পাস করা শংসাপত্র পরীক্ষা প্রমাণ করে না যে আপস্ট্রিম প্রত্যাখ্যানটি তুলে নিয়েছে। ব্যাকগ্রাউন্ড জবগুলি যেগুলি আপস্ট্রিমকে নিজেরাই কল করে (মডেল সিঙ্ক, মডেল হেলথ চেক, কোটা পিং এবং ওয়েকআপ, রিসেট ক্রেডিট, দৈনিক চেক-ইন) পাশাপাশি একটি `banned` অ্যাকাউন্ট এড়িয়ে যায়। একটি টোকেন রিফ্রেশ, একটি ব্যর্থ সংযোগ পরীক্ষা বা একটি নতুন কুলডাউন বাকি থাকা অ্যাকাউন্টের `banned` স্থিতি প্রতিস্থাপন করে না।

## কাস্টম নিষিদ্ধ কীওয়ার্ড

কিওয়ার্ড যোগ করুন বা সরান** সেটিংস → স্থিতিস্থাপকতা → নিষিদ্ধ কীওয়ার্ড** ( `PATCH /api/settings` এর মাধ্যমে গ্লোবাল `customBannedSignals` সেটিং হিসাবে টিকে থাকে)। তারা** যোগ করা হয়েছে** অন্তর্নির্মিত তালিকা — কখনই প্রতিস্থাপন করে না — এবং হট-রিলোড অন সেভ (এবং স্টার্টআপে) `setCustomBannedSignals()` এর মাধ্যমে। প্রতিটি কীওয়ার্ড 200 অক্ষরে সীমাবদ্ধ; কোন অ্যারে-দৈর্ঘ্য সীমা নেই।

**⚠ মিথ্যা-ইতিবাচক ঝুঁকি — নির্দিষ্ট বাক্যাংশ চয়ন করুন।** ডিটেকশন হল সম্পূর্ণ প্রতিক্রিয়া বডিতে একটি কাঁচা সাবস্ট্রিং মিল এবং একটি মিল** স্থায়ী** (1 বছরের কুলডাউন, ম্যানুয়াল পুনরুদ্ধার)। একটি বিস্তৃত কীওয়ার্ড একটি সম্পূর্ণ সুস্থ সংযোগ নিষিদ্ধ করতে পারে:

- **খারাপ:** `quota`, `limit`, `error`, `denied` — অনেক ক্ষণস্থায়ী ত্রুটির মধ্যে উপস্থিত হয়৷
- **ভালো:** সম্পূর্ণ নিষিদ্ধ বাক্য, যেমন `your account has been suspended for`, `account permanently banned`, `violation of our terms`।

একটি বাস্তব নিষেধাজ্ঞা প্রদানকারী ফেরত দেওয়া দীর্ঘতম দ্ব্যর্থহীন বাক্যাংশ পছন্দ করুন। সন্দেহ হলে, প্রথমে সংযোগের `lastError` দেখুন, তারপর সঠিক শব্দ যোগ করুন।

## একটি পতাকাঙ্কিত সংযোগ পুনরুদ্ধার করা হচ্ছে৷

টার্মিনাল `banned` / `deactivated` রাজ্য** কখনই স্বয়ংক্রিয়ভাবে পুনরুদ্ধার করুন না** (তারা সক্রিয়-পুনরুদ্ধার টিক — থেকে বাদ দেওয়া হয়েছে শুধুমাত্র `unavailable` কুলডাউনগুলি নিজেরাই পুনরুদ্ধার করে)। একজন অপারেটরকে অবশ্যই সেগুলি স্পষ্টভাবে পরিষ্কার করতে হবে:

1. **সংযোগটি পুনরায় পরীক্ষা করুন** ড্যাশবোর্ড —** পরীক্ষা** কর্ম (`POST /api/providers/{id}/test`); একটি সফল প্রোব `testStatus` `active` এ পুনরায় সেট করে এবং ত্রুটি ক্ষেত্রগুলি সাফ করে।
2. **শংসাপত্রগুলি পুনরায় প্রমাণীকরণ / সম্পাদনা করুন** OAuth প্রদানকারীদের জন্য —, আবার সাইন ইন করুন; API-কী প্রদানকারীদের জন্য, একটি নতুন কী সংরক্ষণ করুন। প্রদানকারী create/import রুট `isActive = true` সেট করে। শুধুমাত্র একটি টোকেন রিফ্রেশ একটি অ্যাকাউন্ট সাফ করে না যা বাকি ছিল।
3. **সংযোগ পুনরায় সক্রিয় করুন** — স্বয়ংক্রিয়ভাবে নিষ্ক্রিয় করা হলে `isActive = false` সেট করুন (স্কোপ `all`, বা OAuth/cookie/session সংযোগের জন্য `subscription` ), অ্যাকাউন্ট ঠিক করার পরে এটিকে আবার টগল করুন। যদি অ্যাকাউন্টটি চালু থাকে তবে এটিকে টগল করুন এবং আবার চালু করুন। যেভাবেই হোক পরবর্তী পর্যায়ক্রমিক শংসাপত্র পরীক্ষা স্ট্যাটাসটি পরিষ্কার করতে পারে, Kimi কোডিং অ্যাকাউন্টগুলি ছাড়া, যার প্রত্যাখ্যান কোনও সংযোগ পরীক্ষা সাফ হয় না।

কোন আলাদা "ক্লিয়ার ব্যান ফ্ল্যাগ" বোতাম নেই — পুনরুদ্ধারের জন্য [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) তে সাধারণ টার্মিনাল-স্টেট নিয়মের সাথে মেলে, পুনঃ-পরীক্ষা, পুনঃপ্রমাণ বা পুনরায়-সক্ষম।

## প্রোব আইসোলেশন (মডেল test-all)

একটি **প্রোব-উৎসের ব্যর্থতা** (`runAsProbe`-এর ভেতরে সম্পাদিত মডেল test-all /
হেলথ-চেক ডিসপ্যাচ) কখনোই পুল থেকে কোনো সংযোগ সরিয়ে দেয় না (#9817): এটি
**দৃশ্যমানতার জন্য রেকর্ড করা হয়** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), কিন্তু রাউটিংয়ের **প্রতিটি** পরিবর্তন এড়িয়ে যায় — কুলডাউন,
টার্মিনাল স্ট্যাটাস (`banned` / `deactivated` / `credits_exhausted`),
প্রতি-মডেল লকআউট, প্রোভাইডার সার্কিট ব্রেকার, 5-মিনিটের কোটা ক্যাশ, OAuth
টোকেন রিফ্রেশ এবং অটো-ডিজেবল। শুধু প্রকৃত রিকোয়েস্ট-পাথের ব্যর্থতাই নিষ্ক্রিয়
করে। রেকর্ড করা ত্রুটিটির কারণেই একটি ফ্ল্যাগ করা অ্যাকাউন্ট ট্র্যাফিক পরিবেশন
চালিয়ে যাওয়ার সময়ও ড্যাশবোর্ডে দৃশ্যমান থাকে।

একমাত্র সিদ্ধান্ত-বিন্দু হলো `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), যেটি প্রোব-উৎসের ব্যর্থতা থেকে রাউটিং স্টেট
পরিবর্তন করতে পারে এমন **প্রতিটি** স্থানে পরামর্শ করা হয়:

- `markAccountUnavailable` (`auth.ts`) — শুধু রেকর্ড করে (`lastError`-এ কাঁচা
  টেক্সট, `lastErrorType`, `errorCode`, `lastErrorAt`; ইচ্ছাকৃতভাবে
  `backoffLevel` **নেই**, কারণ এটি নির্বাচনকালীন অটো-ডিকে ট্রিগার করে রেকর্ডটি
  মুছে দিত)
- `maybeAutoDisableBannedAccount` — কোনো অটো-ডিজেবল নয়
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (শুধু রেকর্ড,
  কোনো টার্মিনাল `credits_exhausted` নয়), GEO_BLOCKED (কোনো 24h এক্সক্লুশন
  নয়), MODEL_NOT_FOUND (কোনো `lockModel` নয়), codex 429
  অ্যাকাউন্ট-রোটেশন ফেইলওভার (কোনো `markCodexScopeRateLimited` নয়, কোনো
  সংরক্ষিত `rate_limited_until` নয়, কোনো সেশন-অ্যাফিনিটি ক্লিয়ার নয়),
  `persistCodexQuotaState` (কোনো কোটা-স্টেট রাইট নয়, কোনো ক্যাশ ইনভ্যালিডেশন
  নয়), `recordKeyHealthStatus` (কী-হেলথ রোটেটর অপরিবর্তিত)
- OAuth রিফ্রেশ — এক্সিকিউটর বেসের প্রোঅ্যাকটিভ রিফ্রেশ (`base.ts`-এর
  `execute()`, কোনো রিফ্রেশ-টোকেন রোটেশন ব্যবহার করা হয় না) এবং `chatCore`-এর
  রিঅ্যাকটিভ 401/403 পাথ (কোনো `expired` ডিঅ্যাক্টিভেশন নয়), উভয়ই
- `chat.ts` — প্রোভাইডার সার্কিট ব্রেকার এবং 5-মিনিটের কোটা ক্যাশ
  (`markAccountExhaustedFrom429`) কখনোই অবনমিত হয় না

রেকর্ড করা ত্রুটিটির কারণেই একটি ফ্ল্যাগ করা অ্যাকাউন্ট ট্র্যাফিক পরিবেশন চালিয়ে
যাওয়ার সময়ও ড্যাশবোর্ডে দৃশ্যমান থাকে। দ্রষ্টব্য: প্রকৃত পাথের
`slice(0,100)` ট্রাঙ্কেশনের বিপরীতে, প্রোব রেকর্ডটি **কাঁচা** (না-কাটা) ত্রুটি
টেক্সট সংরক্ষণ করে।

যেসব অপারেটর test-all-কে রক্ষণাবেক্ষণ টুল হিসেবে ব্যবহার করেন, তাঁরা নিচের
যেকোনো একটির মাধ্যমে ঐতিহাসিক আচরণটি পুনরুদ্ধার করতে পারেন (প্রোবকে প্রকৃত
জেনারেশন হিসেবে গণ্য করা হবে):

- `probeCanDisable` সেটিং (`POST /api/settings`-এর সঙ্গে
  `{"probeCanDisable": true}`, অথবা সরাসরি `key_value` DB সম্পাদনা), অথবা
- ফিচার ফ্ল্যাগ **`PROBE_CAN_DISABLE=true`** (env বা DB ওভাররাইড; সেটিংয়ের
  ওপর এটি প্রাধান্য পায়)।

ফেইল-সেফ: ফ্ল্যাগ বা সেটিংস লুকআপে ব্যতিক্রম ঘটলে আইসোলেশন চালু থাকে।

## সোর্স ফাইলসমূহ

| সংশ্লিষ্ট বিষয়                         | ফাইল                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| সিগন্যাল টেবিলসমূহ + ম্যাচ              | `open-sse/services/accountFallback.ts`                                                                        |
| টার্মিনালাইজেশন / স্থায়ীকরণ            | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| স্বয়ংক্রিয় নিষ্ক্রিয়করণের পরিধি          | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| ইনলাইন শ্রেণিবিন্যাস                   | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| টার্মিনাল-স্টেট পুনরুদ্ধার থেকে বাদ দেওয়া | `src/lib/quota/connectionRecovery.ts`                                                                         |
| কাস্টম-কীওয়ার্ড রানটাইম লোড            | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| সেটিংস UI                            | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
