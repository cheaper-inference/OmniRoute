# Chaos Mode (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **ড্যাশবোর্ড:**** বিশৃঙ্খলা মোড** (সাইডবার) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (ড্যাশবোর্ড সেশন) · `POST /api/skills/collect/chaos` (API কী)** সূত্র:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

বিশৃঙ্খলা মোড পাঠায়** একবারে একাধিক প্রদানকারীর জন্য একটি কাজ** — প্রত্যেক অংশগ্রহণকারী প্রদানকারী একটি মডেল উদাহরণ অবদান রাখে, এবং আপনি পাশাপাশি সব উত্তর পাবেন (বা শৃঙ্খলিত)। এটি একটি মাল্টি-মডেল এক্সিকিউশন সারফেস, একটি রাউটিং কৌশল নয়: আপনার স্বাভাবিক `/v1/chat/completions` ট্র্যাফিক এটি দ্বারা প্রভাবিত হয় না।

**দ্ব্যর্থতা নিরসন — নামের মধ্যে "বিশৃঙ্খলা" সহ তিনটি ভিন্ন জিনিস জাহাজ:**

| জিনিস                   | এটা কি                                                                                                                                          | যেখানে নথিভুক্ত                                |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **বিশৃঙ্খলা মোড**         | ড্যাশবোর্ড পৃষ্ঠা + API এখানে বর্ণনা করা হয়েছে: অনেক প্রদানকারীর (সমান্তরাল বা সহযোগী) জন্য একটি কাজকে ফ্যান করুন৷                                        | এই গাইড                                      |
| `auto/chaos`            | অটো-কম্বো মডেল আইডি: সমান্তরাল ফ্যান-আউট, প্রদানকারী প্রতি একটি মডেল, প্রতিটি আপস্ট্রিম কল। দোষ নয় ইনজেকশন ( [বিস্তারিত](#autochaos-parallel-fan-out) )। | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| বিশৃঙ্খলা কম্বো কনফিগারেশন | একইভাবে `config.chaos.enabled` ভক্তদের সাথে একটি স্থায়ী কম্বো (শুধুমাত্র API); `judgeModel` শুধুমাত্র চূড়ান্ত উত্তর বাছাই করে, কোন সংশ্লেষণ কল নেই।          | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: সমান্তরাল ফ্যান-আউট

`auto/chaos` হয়** না** একটি ফল্ট-ইনজেকশন বা স্থিতিস্থাপকতা-পরীক্ষার গাঁট। `/v1/chat/completions` এ `model: "auto/chaos"` অনুরোধ করা হচ্ছে:

1. এর একটি প্যানেল তৈরি করে** প্রদানকারী প্রতি একটি মডেল** : প্রতিটি সংযুক্ত প্রদানকারীর প্রথম প্রার্থী, প্রার্থী-পুল ক্রমে, 5 সদস্য পর্যন্ত (`OMNIROUTE_CHAOS_MAX_PANEL`, 10 এ ক্যাপড) (`open-sse/services/autoCombo/virtualFactory.ts`)। `chaos-mode` ওজন প্যাক শুধুমাত্র প্রতিটি সদস্যের `weight` সেট করে; ফ্যান-আউট এটা পড়তে না.
2. প্রত্যেক প্যানেল সদস্যকে একই অনুরোধ পাঠায়** সমান্তরালভাবে** , তাই একটি অনুরোধের জন্য প্যানেল সদস্য প্রতি একটি আপস্ট্রিম কল খরচ হয় (`open-sse/services/autoCombo/chaosEngine.ts`, `open-sse/services/combo.ts` থেকে প্রেরিত)।
3. প্যানেল সদস্য প্রতি একটি স্ট্যাটাস লাইন স্ট্রীম করে যখন এটি অবতরণ করে: একটি SSE মন্তব্য (`: chaos <index> ok|fail <model>`) ডিফল্টরূপে, প্লাস একটি `omni-chaos-part` ইভেন্ট (`model`, `index`, `ok`, `error`) যখন অনুরোধটি `stream_options.include_chaos_parts: true` সেট করে। এগুলো কোন উত্তর টেক্সট বহন করে না।
4. পাঠায়** এক** চূড়ান্ত OpenAI-স্টাইল অংশ হিসাবে প্যানেলের উত্তর: প্রথম প্যানেল সদস্যের (`auto/chaos` এটিকে `judgeModel` হিসাবে সেট করে) যখন এটি সফল হয়, অন্যথায় শেষ সফল সদস্যের। অন্যান্য প্যানেলের উত্তর ফেরত দেওয়া হয় না, তাই আপনি N কলগুলির জন্য অর্থ প্রদান করেন এবং একটি সম্পূর্ণ গ্রহণ করেন।

## সেটআপ

1. খোলা** ড্যাশবোর্ড → বিশৃঙ্খলা মোড** (`/dashboard/chaos`)
2. ঘুরিয়ে দাও** অন** — ক্যাওস মোড জাহাজ** ডিফল্টরূপে নিষ্ক্রিয়** (`enabled: false` in `src/lib/chaos/chaosConfig.ts`)। অক্ষম থাকাকালীন, `POST /api/chaos/run` `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."` উত্তর দেয়।
3. অংশগ্রহণকারী এবং ডিফল্টগুলি চয়ন করুন (সেটিংস স্টোরের মাধ্যমে প্রতি দৃষ্টান্তে অব্যাহত):

   | মাঠ                 | অর্থ                                                                | ডিফল্ট/সীমা                                |
   | ------------------- | ------------------------------------------------------------------ | ----------------------------------------- |
   | `enabled`           | মাস্টার সুইচ                                                         | `false`                                   |
   | `defaultMode`       | `parallel` বা `collaborative` (নীচে দেখুন)                          | `parallel`                                |
   | `providerOverrides` | প্রতি-প্রদানকারীর অংশগ্রহণ (`providerId`, ঐচ্ছিক `modelId`, `enabled`) | খালি = প্রতিটি সক্রিয় প্রদানকারী, সর্বোচ্চ 200 |
   | `systemPrompt`      | বিল্ট-ইন ক্যাওস সিস্টেম প্রম্পটের জন্য ওভাররাইড করুন                      | ঐচ্ছিক, সর্বোচ্চ 10 000 অক্ষর                 |
   | `timeoutMs`         | মডেল কল প্রতি সর্বোচ্চ সময়                                            | `120000` (5 000–600 000)                  |
   | `maxTokens`         | মডেল কল প্রতি`max_tokens`                                           | `4096` (256–128 000)                      |

4. প্রত্যেক অংশগ্রহণকারী প্রদানকারীকে দিন a** মডেল** . একটি প্রদানকারীর মডেল হল ক্যাওস মোড পৃষ্ঠায় তার সক্ষম ওভাররাইডের `modelId` (এটি জিতেছে), অন্যথায়** ডিফল্ট মডেল** এর সংযোগের। একটি প্রদানকারী আইডি একটি মডেল নাম হিসাবে ব্যবহার করা হয় না. কোনটিরই সাথে একটি প্রদানকারী নেই৷** বলা হয় না** : এটি ফলাফলে `status: "error"` হিসাবে বার্তা সহ দেখায় _"এই প্রদানকারীর জন্য কোন মডেল সেট করা নেই। ক্যাওস মোড পৃষ্ঠায় এটির জন্য একটি মডেল সেট করুন বা সংযোগে একটি ডিফল্ট মডেল।"_ এবং একটি খালি `modelId`, যখন অন্যান্য প্রদানকারীরা স্বাভাবিকভাবে চলে। যদি কোনও নির্বাচিত প্রদানকারীর একটি মডেল না থাকে, তাহলে _"কোনও প্রদানকারীর একটি মডেল সেট নেই। …"_ ( উভয় প্রান্তেHTTP 500) সহ যেকোনো আপস্ট্রিম অনুরোধের আগে রান ব্যর্থ হয়।
5. রান a** পৃষ্ঠা থেকে নিজেই পরীক্ষা** — ফলাফল প্যানেল প্রতিটি প্রদানকারীর উত্তর, অবস্থা এবং সময়কাল দেখায়।

## এক্সিকিউশন মোড

- **`parallel`** — প্রতিটি মডেল একই সময়ে একই কাজ পায়; আপনি সব উত্তর
  স্বাধীনভাবে পান।
- **`collaborative`** — মডেলগুলো **একটি শৃঙ্খলে** চলে: প্রতিটি মডেল আগের মডেলের আউটপুট দেখে এবং
  সেটিকে পরিমার্জন, সম্প্রসারণ, সমালোচনা করতে বা একটি বিকল্প দিতে বলা হয়। রেসপন্সের `summary` ফিল্ড
  শৃঙ্খলের ক্রমানুসারে সফল আউটপুটগুলো একত্রিত করে (`parallel` রানে কোনো `summary` থাকে না)।

## API

### `POST /api/chaos/run` — ড্যাশবোর্ড সেশন

কুকি-প্রমাণিত (ব্যবস্থাপনা অধিবেশন — [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) দেখুন); ড্যাশবোর্ড পৃষ্ঠা দ্বারা ব্যবহৃত।

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### `POST /api/skills/collect/chaos` — API কী

বহিরাগত কলারদের জন্য বহনকারী-টোকেন বৈকল্পিক। চাবি বহন করতে হবে** বিশৃঙ্খলা মোড অনুমতি** (`chaosModeEnabled`), যা** ডিফল্টরূপে বন্ধ** — প্রতি কী ইন এটি সক্ষম করুন** ড্যাশবোর্ড → API ম্যানেজার → সম্পাদনা কী → অনুমতি → ক্যাওস মোড** . উপরের মত একই শরীর।

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

উভয় শেষ পয়েন্ট একই আকৃতি প্রদান করে:

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## সমস্যা সমাধান

- **`400 Chaos Mode is not enabled`** উপরে — ধাপ 2: বিশ্বব্যাপী সুইচ বন্ধ আছে।
- **API কী `/api/skills/collect/chaos` এ প্রত্যাখ্যাত হয়** — কীটিতে প্রতি-কী `chaosModeEnabled` অনুমতি নেই (ডিফল্টরূপে বন্ধ; এটি একটি সেটিং, একটি ত্রুটি নয়)।
- **একজন প্রদানকারী `No model set for this provider` দেখায়** — তার মডেল কেওস মোড পৃষ্ঠায় সেট করে বা তার সংযোগে একটি ডিফল্ট মডেল সেট করে (সেটআপ, ধাপ 4 দেখুন)।
- **আপনি প্রত্যাশিত একটি প্রদানকারী ফলাফল থেকে অনুপস্থিত** — ক্যাওস মোড পৃষ্ঠায় `providerOverrides` চেক করুন (একটি অক্ষম ওভাররাইড এটি বাদ দেয়) এবং প্রদানকারী সংযোগ সক্রিয় কিনা।
