# ACP registry and registered CLI launchers (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute **CLI আবিষ্কার**, **নেটিভ Agent Client Protocol**, এবং
**লিগ্যাসি stdio অ্যাডাপ্টার** আলাদা রাখে। ইনস্টল করা কোনো বাইনারি খুঁজে পাওয়া
তার প্রমাণীকরণ, মডেল সামঞ্জস্যতা, বা কোনো প্রম্পট পরিচালনার প্রস্তুতি প্রমাণ করে না।

ড্যাশবোর্ড ইনভেন্টরি এবং কাস্টম-এজেন্ট নিবন্ধনের জন্য `GET /api/acp/agents` এবং
`POST /api/acp/agents` ব্যবহার করে। এগুলো শুধুমাত্র লোকাল ব্যবস্থাপনা রুট, প্রসেস
চালু করা বা প্রম্পট জমা দেওয়ার জন্য কোনো পাবলিক API নয়। অভ্যন্তরীণ
`AcpManager` স্বয়ংক্রিয়ভাবে কোনো HTTP প্রোভাইডার ফলব্যাকে পরিণত হয় না।

## নিবন্ধিত চুক্তি

`config/cli-tools-manifest.json` হল বিল্ট-ইন লঞ্চ বাইনারি, আর্গুমেন্ট এবং ব্যাকএন্ড মোডের জন্য সত্যের উৎস। রেজিস্ট্রি সেই ম্যানিফেস্ট থেকে তার সংজ্ঞা প্রাপ্ত করে। সনাক্তকরণ 60 সেকেন্ডের জন্য ক্যাশে করা হয়।

- `acp`: Gemini চুক্তিটি `gemini --acp` চালু করেছে। পৃথক Antigravity CLI এন্ট্রি (`agy`) `agy --version` প্রোব করে এবং `agy acp` চালু করে। উভয়ই অফিসিয়াল TypeScript SDK মাধ্যমে নতুন লাইন-ডিলিমিটেড ACP JSON-RPC ব্যবহার করে।
- `stdio-adapter`: অন্যান্য নিবন্ধিত চুক্তিগুলি লিগ্যাসি নিউলাইন-ইনপুট, stdout-আউটপুট অ্যাডাপ্টার ধরে রাখে। একটি দুই-সেকেন্ডের আউটপুট নিষ্ক্রিয় সময় তার প্রতিক্রিয়া শেষ করে। এই অ্যাডাপ্টার করে** না** সেই CLIs জন্য নেটিভ ACP সমর্থন প্রত্যয়িত করুন।

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) এবং [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) এর অফিসিয়াল লঞ্চ ডকুমেন্টেশন দেখুন। ক্লায়েন্ট সূচনা, সেশন তৈরি, প্রম্পট অনুরোধ, বিজ্ঞপ্তি এবং বাতিলকরণের জন্য [অফিসিয়াল ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) ব্যবহার করে।

কাস্টম-এজেন্ট সংজ্ঞা প্রশাসক-নিয়ন্ত্রিত লঞ্চ চুক্তি থেকে যায়। একটি বাইনারি নিবন্ধন করা এবং আর্গুমেন্টস মঞ্জুরি দেয় যা সার্ভার ব্যবহারকারীর স্থানীয় কার্যকরী সুবিধাগুলি প্রক্রিয়া করে; নিবন্ধন একটি স্যান্ডবক্স নয়. সংস্করণ প্রোব শুধুমাত্র নিবন্ধিত এক্সিকিউটেবল এবং একটি স্বীকৃত সংস্করণ পতাকা গ্রহণ করে।

## অভ্যন্তরীণ লঞ্চ API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` নিবন্ধিত সংজ্ঞা থেকে এক্সিকিউটেবল এবং আর্গুমেন্টের সমাধান করে এবং `cwd` এবং `env` এর লঞ্চ বিকল্প হিসাবে গ্রহণ করে। বিশ্বস্ত অ্যাপ্লিকেশন কোড `httpMcpServers` সাথে একটি পৃথক তৃতীয় আর্গুমেন্ট এবং একটি নেটিভ সেশনের জন্য একটি টুল আপডেট কলব্যাক পাস করতে পারে। ডিফল্ট অনুদান খালি। `session/new` এ কোনো সার্ভার বর্ণনাকারী পাওয়ার আগে এজেন্টকে অবশ্যই HTTP MCP সমর্থনের বিজ্ঞাপন দিতে হবে। ম্যানেজার লঞ্চের সময় অনুদান ক্যাপচার করে এবং সেশন তৈরির জন্য একই মান ব্যবহার করে। Antigravity এর লঞ্চ এই ধরনের অনুদানের জন্য `--process-per-session` ব্যবহার করে।

শিশুটি CLI লঞ্চারের মতো একই অপারেটিং-সিস্টেম, টার্মিনাল, লোকেল এবং শংসাপত্রের অনুমতি তালিকার উত্তরাধিকারী হয়। Server/provider গোপনীয়তাগুলি মূল পরিবেশ থেকে অনুলিপি করা হয় না। নির্বাচিত CLI দ্বারা প্রয়োজনীয় শংসাপত্রগুলি অবশ্যই স্পষ্টভাবে পাস করতে হবে বা সেই CLI এর নিজস্ব স্থানীয় প্রমাণীকরণের মাধ্যমে সরবরাহ করতে হবে। শিশুটির কাছে এখনও স্থানীয় ব্যবহারকারীর ফাইল সিস্টেমের অনুমতি রয়েছে এবং সে তার নিজস্ব কনফিগারেশন পড়তে পারে।

## নেটিভ জীবনচক্র এবং সীমা

1. রেজিস্টার্ড বাইনারি তৈরি করুন, ACP শুরু করুন এবং নির্বাচিত ওয়ার্কিং ডিরেক্টরিতে রুট করা একটি সেশন তৈরি করুন। প্রারম্ভিকতার দশ সেকেন্ডের সীমা আছে।
2. একটি প্রম্পট জমা দিন এবং শুধুমাত্র সেই সেশনের জন্য পাঠ্য বিজ্ঞপ্তি সংগ্রহ করুন। `sendPromptResult` ক্যাপচার করা টেক্সট ফেরত দেয় এবং নেটিভ প্রম্পট RPC প্রতিক্রিয়াতে রিপোর্ট করা কারণ। `sendPrompt` উভয় ব্যাকএন্ডের জন্য টেক্সট প্রদান করে।
3. একটি প্রম্পট সময়সীমা ব্যবহার করুন, কোনো অসমাপ্ত সূচনা সহ; ডিফল্ট হল 120 সেকেন্ড। একই প্রক্রিয়ার সমবর্তী প্রম্পট প্রত্যাখ্যান করা হয়।
4. নেটিভ টাইমআউট হলে, `session/cancel` চেষ্টা করুন এবং প্রক্রিয়াটি বন্ধ করুন। একটি বাউন্ডেড 100 ms উইন্ডো নোটিফিকেশন বন্ধ করার আগে ফ্লাশ করতে দেয়।
5. ট্রান্সপোর্ট স্টেট বন্ধ করুন এবং সেশন অপসারণ করুন যখন আরম্ভ করা ব্যর্থ হয়, সংযোগ বন্ধ হয়ে যায়, প্রক্রিয়াটি প্রস্থান করে বা কলকারী এটিকে মেরে ফেলে।

টুল অনুমতি অনুরোধ অস্বীকার করা হয়. কোন ফাইল সিস্টেম বা টার্মিনাল ক্লায়েন্ট ক্ষমতার বিজ্ঞাপন দেওয়া হয় না। এই নিষেধাজ্ঞাগুলি শিশু বাইনারি নিজেই স্যান্ডবক্স করে না বা CLI এর নিজস্ব অনুমোদন সেটিংস প্রতিস্থাপন করে না।

নেটিভ টেক্সট এবং লিগ্যাসি stdout/stderr উভয়ই সর্বাধিক 1 MiB অক্ষর ধরে রাখে, একটি ছাঁটাই নোটিশ সহ নতুন আউটপুট রাখে। একটি পৃথক নেটিভ তারের ফ্রেম SDK পার্সিংয়ের আগে 2 MiB বাইটে সীমাবদ্ধ। বাফার প্রতি প্রম্পট রিসেট.

`kill(sessionId)` SIGTERM পাঠায়, তারপর SIGKILL পাঁচ সেকেন্ড পরে যদি প্রক্রিয়াটি প্রস্থান না হয়। লিগ্যাসি প্রম্পট টাইমআউট শ্রোতা এবং টাইমার প্রকাশ করে কিন্তু সেশনটি অন্য প্রম্পটের জন্য উপলব্ধ রেখে দেয়; সমাপ্ত হলে কলকারীরা `kill()` বা `killAll()` জন্য দায়ী থাকবে।

## ইভেন্ট এবং পরিদর্শন

ম্যানেজার `stdout`, `stderr` এবং `exit` নির্গত করে, প্রতিটি `sessionId` সহ। `sessionError` একটি স্যানিটাইজড ট্রান্সপোর্ট ত্রুটি রিপোর্ট করে। সামঞ্জস্যপূর্ণ `error` ইভেন্টটি তখনই নির্গত হয় যখন এটির একজন গ্রাহক থাকে, তাই একটি অনুপস্থিত বাইনারি একটি আন-হ্যান্ডেলড EventEmitter ত্রুটির কারণ হতে পারে না।

ঐচ্ছিক টুল আপডেট কলব্যাক `tool_call` এবং `tool_call_update` সূচনা সেশনের বর্তমান পালা পর্যবেক্ষণ করে। প্রতিটি আপডেট টুল কল ID বহন করে এবং ফলাফল বা ত্রুটি ডেটা অন্তর্ভুক্ত করতে পারে। কর্মী টুল কল সঞ্চালন এবং সরাসরি তার ফলাফল গ্রহণ. সমস্ত পর্যবেক্ষণ করা পেলোডকে অবিশ্বস্ত ডেটা হিসাবে বিবেচনা করুন।

- `getSession(sessionId)` একটি পরিচালিত সেশন বা `undefined` ফেরত দেয়।
- `getActiveSessions()` থামানো বা বন্ধ করা সেশনগুলি বাদ দেয়।
- `sendInput(sessionId, input)` শুধুমাত্র একটি লাইভ লিগ্যাসি অ্যাডাপ্টারের জন্য উপলব্ধ; নেটিভ ACP তার JSON-RPC স্ট্রীম রক্ষা করতে কাঁচা ইনপুট প্রত্যাখ্যান করে।
- `killAll()` সেই দৃষ্টান্ত দ্বারা পরিচালিত প্রতিটি সেশন সমাপ্ত করে।

## যাচাইকরণের সীমানা

নির্ধারিত ফিক্সচারগুলো নেটিভ হ্যান্ডশেক, টেক্সট আউটপুট, প্রত্যাখ্যাত অনুমতি,
বাতিলকরণ, সমসাময়িক প্রম্পট, ব্যর্থ ইনিশিয়ালাইজেশন, প্রসেস এক্সিট, আউটপুট সীমা
এবং সিক্রেট আইসোলেশন কভার করে। বিদ্যমান লিগ্যাসি বাফার/লিসেনার রিগ্রেশনও
কভার করা থাকে। এই টেস্টগুলো কোনো লাইভ Gemini লগইন বা সফল প্রোভাইডার ইনফারেন্স
প্রদর্শন করে না; সেগুলোর জন্য লক্ষ্য এনভায়রনমেন্টে আলাদাভাবে অনুমোদিত একটি
স্মোক টেস্ট প্রয়োজন।

## সম্পর্কিত ডকুমেন্টেশন

- [এজেন্ট প্রোটোকল](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI লঞ্চ কনট্র্যাক্ট](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI টুল](../reference/CLI-TOOLS.md)
- [A2A সার্ভার](./A2A-SERVER.md)
- [ক্লাউড এজেন্ট](./CLOUD_AGENT.md)
