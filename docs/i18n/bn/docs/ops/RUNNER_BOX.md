# Self-Hosted Runner Box Operations (.113 pool) (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RUNNER_BOX.md) · 🇪🇹 [am](../../../am/docs/ops/RUNNER_BOX.md) · 🇸🇦 [ar](../../../ar/docs/ops/RUNNER_BOX.md) · 🇦🇿 [az](../../../az/docs/ops/RUNNER_BOX.md) · 🇧🇬 [bg](../../../bg/docs/ops/RUNNER_BOX.md) · 🇧🇦 [bs](../../../bs/docs/ops/RUNNER_BOX.md) · 🇨🇿 [cs](../../../cs/docs/ops/RUNNER_BOX.md) · 🇩🇰 [da](../../../da/docs/ops/RUNNER_BOX.md) · 🇩🇪 [de](../../../de/docs/ops/RUNNER_BOX.md) · 🇬🇷 [el](../../../el/docs/ops/RUNNER_BOX.md) · 🇪🇸 [es](../../../es/docs/ops/RUNNER_BOX.md) · 🇪🇪 [et](../../../et/docs/ops/RUNNER_BOX.md) · 🇮🇷 [fa](../../../fa/docs/ops/RUNNER_BOX.md) · 🇫🇮 [fi](../../../fi/docs/ops/RUNNER_BOX.md) · 🇫🇷 [fr](../../../fr/docs/ops/RUNNER_BOX.md) · 🇮🇪 [ga](../../../ga/docs/ops/RUNNER_BOX.md) · 🇮🇳 [gu](../../../gu/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ha](../../../ha/docs/ops/RUNNER_BOX.md) · 🇮🇱 [he](../../../he/docs/ops/RUNNER_BOX.md) · 🇮🇳 [hi](../../../hi/docs/ops/RUNNER_BOX.md) · 🇭🇷 [hr](../../../hr/docs/ops/RUNNER_BOX.md) · 🇭🇺 [hu](../../../hu/docs/ops/RUNNER_BOX.md) · 🇦🇲 [hy](../../../hy/docs/ops/RUNNER_BOX.md) · 🇮🇩 [id](../../../id/docs/ops/RUNNER_BOX.md) · 🇳🇬 [ig](../../../ig/docs/ops/RUNNER_BOX.md) · 🇮🇹 [it](../../../it/docs/ops/RUNNER_BOX.md) · 🇯🇵 [ja](../../../ja/docs/ops/RUNNER_BOX.md) · 🇬🇪 [ka](../../../ka/docs/ops/RUNNER_BOX.md) · 🇰🇭 [km](../../../km/docs/ops/RUNNER_BOX.md) · 🇮🇳 [kn](../../../kn/docs/ops/RUNNER_BOX.md) · 🇰🇷 [ko](../../../ko/docs/ops/RUNNER_BOX.md) · 🇱🇹 [lt](../../../lt/docs/ops/RUNNER_BOX.md) · 🇱🇻 [lv](../../../lv/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ml](../../../ml/docs/ops/RUNNER_BOX.md) · 🇮🇳 [mr](../../../mr/docs/ops/RUNNER_BOX.md) · 🇲🇾 [ms](../../../ms/docs/ops/RUNNER_BOX.md) · 🇲🇹 [mt](../../../mt/docs/ops/RUNNER_BOX.md) · 🇲🇲 [my](../../../my/docs/ops/RUNNER_BOX.md) · 🇳🇵 [ne](../../../ne/docs/ops/RUNNER_BOX.md) · 🇳🇱 [nl](../../../nl/docs/ops/RUNNER_BOX.md) · 🇳🇴 [no](../../../no/docs/ops/RUNNER_BOX.md) · 🇮🇳 [or](../../../or/docs/ops/RUNNER_BOX.md) · 🇮🇳 [pa](../../../pa/docs/ops/RUNNER_BOX.md) · 🇵🇭 [phi](../../../phi/docs/ops/RUNNER_BOX.md) · 🇵🇱 [pl](../../../pl/docs/ops/RUNNER_BOX.md) · 🇵🇹 [pt](../../../pt/docs/ops/RUNNER_BOX.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RUNNER_BOX.md) · 🇷🇴 [ro](../../../ro/docs/ops/RUNNER_BOX.md) · 🇷🇺 [ru](../../../ru/docs/ops/RUNNER_BOX.md) · 🇱🇰 [si](../../../si/docs/ops/RUNNER_BOX.md) · 🇸🇰 [sk](../../../sk/docs/ops/RUNNER_BOX.md) · 🇸🇮 [sl](../../../sl/docs/ops/RUNNER_BOX.md) · 🇷🇸 [sr](../../../sr/docs/ops/RUNNER_BOX.md) · 🇸🇪 [sv](../../../sv/docs/ops/RUNNER_BOX.md) · 🇰🇪 [sw](../../../sw/docs/ops/RUNNER_BOX.md) · 🇮🇳 [ta](../../../ta/docs/ops/RUNNER_BOX.md) · 🇮🇳 [te](../../../te/docs/ops/RUNNER_BOX.md) · 🇹🇭 [th](../../../th/docs/ops/RUNNER_BOX.md) · 🇹🇷 [tr](../../../tr/docs/ops/RUNNER_BOX.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RUNNER_BOX.md) · 🇵🇰 [ur](../../../ur/docs/ops/RUNNER_BOX.md) · 🇺🇿 [uz](../../../uz/docs/ops/RUNNER_BOX.md) · 🇻🇳 [vi](../../../vi/docs/ops/RUNNER_BOX.md) · 🇳🇬 [yo](../../../yo/docs/ops/RUNNER_BOX.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RUNNER_BOX.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RUNNER_BOX.md)

---

স্ব-হোস্টেড পুল উপর সঞ্চালিত হয়** .113** বাক্স (`tomni-proxmox-113`)। 2026-10-18 থেকে প্রতিটি OmniRoute রানার আছে** একটি ভূমিকা** , একটি লেবেল, এবং একটি memory/CPU বাজেট তার কাজের চাপের পরিমাপ অনুযায়ী। Turbopack স্লট বিল্ডের যা প্রয়োজন তা পায়; অন্যান্য স্লট তাদের পরিমাপ শিখর মাপ করা হয়. বক্সটি তখনই ওভারকমিট করে যখন একটি Turbopack বিল্ড একটি রিলিজ-গ্রিন ওয়েবপ্যাক বিল্ড এবং একটি লিন্ট কাজের সাথে মিলে যায়; হোস্ট সোয়াপ (16 GB) এটি শোষণ করে, এবং যেহেতু পুল-অনুরোধ বিল্ডগুলি হোস্ট করা হয়, Turbopack স্লট বেশিরভাগ সময় নিষ্ক্রিয় থাকে:

| রানার                | লেবেল          | ভূমিকা                                                                                                                                                | `MemoryHigh` / `MemoryMax` | `CPUQuota`   |
| -------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------ |
| `omniroute-113-5`    | `omni-build`   | Turbopack বিল্ডস: `ci.yml` `Build` ( শুধুমাত্র push/dispatch ), Docker amd64, `npm-publish`, `nightly-v4-build`, `preview-artifact`, রাতের A11y বিল্ড | 56 GB / 60 GB (swap 0)     | 1600 %       |
| `omniroute-113-6`    | `omni-release` | রিলিজ-সবুজ (`release-green` + `main-green`), ওয়েবপ্যাক বিল্ড                                                                                         | 20 GB / 24 GB (swap 4 GB)  | 800 %        |
| `omniroute-113-2`    | `omni-light`   | নাইটলিস (স্কিম্যাথিসিস, প্রম্পটফু, গারাক, কে6)                                                                                                        | 12 GB / 16 GB (swap 4 GB)  | 600 %        |
| `omniroute-113`      | `omni-light`   | উপরের মত একই পুল                                                                                                                                      | 8 GB / 12 GB               | 400 %        |
| OmniHeuris, OmniMind | (তাদের রিপোজ)  | শুধুমাত্র ডিপেন্ডাবট (প্রতিটি সর্বোচ্চ 155 MB, 2026-10-18)                                                                                            | 4 GB / 6 GB                | 200% প্রতিটি |

পরিমাপ 2026-10-18:

| সম্পদ     | মান                                  | সময়সূচীর জন্য এর মানে কি                                                                                                                                                                                                                                                                                                                      |
| --------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RAM / CPU | **78 GB / 32 কোর**                   | একটি Turbopack উৎপাদন বিল্ড 49 GB আনক্যাপড (`tests/unit/ci-build-bundler-webpack.test.ts`); আগামী 16.3.8 এ কম্পাইল ফেজ একাই ~ 40 GB ( `next-build` এ 36 GB RSS প্লাস 3 GB তে 17 লোডার কর্মী, 2026-10-18 পরিমাপ করা হয়েছে); ~ 14–16 GB এ একটি ওয়েবপ্যাক তৈরি করুন। এক Turbopack + এক ওয়েবপ্যাক বিল্ড একসাথে ফিট; দুটি Turbopack বিল্ড করে না |
| অদলবদল    | 16 GB                                | `omniroute-113-5` সোয়াপ অফ (`MemorySwapMax=0`) দিয়ে চলে তাই বাক্সটি অদলবদল করার পরিবর্তে একটি পলাতক বিল্ড তার ক্যাপে কাটা হয়                                                                                                                                                                                                                |
| `/tmp`    | **12 GB tmpfs = RAM**                | সেখানে পার্ক করা কিছু স্মৃতি আছে; অবশিষ্টাংশ 3 ঘন্টা পরে ঝাড়া হয়                                                                                                                                                                                                                                                                             |
| CPU       | 32 কোরে লোড 60 পর্যবেক্ষণ করা হয়েছে | কোটার আগে, একটি Turbopack বিল্ড (~ 1166 % CPU) এবং একই বাক্সে একটি কভারেজ স্যুট অন্যান্য শ্রোতাদের হৃদস্পন্দনকে ক্ষুধার্ত করে (`The self-hosted runner lost communication`, #16853)                                                                                                                                                            |
| দৌড়বিদ   | **7 জন শ্রোতা** (2026-10-28)         | 5 OmniRoute + OmniHeuris + OmniMind; `omniroute-113-7` এছাড়াও `omni-build` বহন করে; `omniroute-113-3/-4/-8` রেপো থেকে মুছে ফেলা হয়েছে (2026-10-28)                                                                                                                                                                                           |

সীমাগুলি প্রতিটি ইউনিটের `/etc/systemd/system/actions.runner.<…>.service.d/override.conf` তে থাকে (আগের মানগুলি `override.conf.bak-20261018` হিসাবে রাখা হয়েছিল) এবং `systemctl set-property --runtime … MemoryHigh=… MemoryMax=… CPUQuota=…` — নো রিস্টার্টের সাথে লাইভ প্রয়োগ করা হয়েছিল, তাই কোনও চলমান কাজ স্পর্শ করা হয়নি। রানার API (`gh api -X DELETE repos/<repo>/actions/runners/<id>/labels/<label>` / `gh api -X POST repos/<repo>/actions/runners/<id>/labels -f 'labels[]=<label>'`) এর মাধ্যমে লেবেল পরিবর্তন করা হয়, এছাড়াও লাইভ।

## janitor ইনস্টল করুন (একবার, মেশিনটিতে)

```bash
scp scripts/ops/runner-janitor.sh root@192.168.0.113:/opt/omniroute-ops/runner-janitor.sh
ssh root@192.168.0.113 'chmod +x /opt/omniroute-ops/runner-janitor.sh; apt-get install -y lsof'
# cron (root): প্রতি 30 মিনিটে, /var/log/runner-janitor.log-এ লগ করুন
*/30 * * * * MAX_ACTIVE_RUNNERS=8 /opt/omniroute-ops/runner-janitor.sh >> /var/log/runner-janitor.log 2>&1
```

`lsof` আবশ্যক: কোনো পাথ সরানোর আগে janitor খোলা ফাইলগুলোর একটি স্ন্যাপশট নিয়ে
নিশ্চিত করে যে সেটি নিষ্ক্রিয়; টুলটি না থাকলে এটি কিছুই সরায় না এবং তা জানিয়ে দেয়
(exit 1)। যেকোনো পরিবর্তন প্রথমে `--dry-run` দিয়ে পরীক্ষা করুন — এটি ঠিক কী করত
তা প্রিন্ট করে এবং কিছুই পরিবর্তন করে না।

প্রতিবার চালানোর সময় এটি যা করে: আমাদের নিজস্ব অবশিষ্ট ফাইল (`runner-*`, `omniroute-*`,
`next-build*`, `e2e-build.tar.gz`) **tmpfs-এ 3 ঘণ্টা** এবং ডিস্কের
`_work/_temp`-এ 24 ঘণ্টা পর পরিষ্কার করে; 75 মিনিটের বেশি পুরোনো `next-build`
বন্ধ করে (কোনো job এত দীর্ঘ সময় চলে না — 2026-08-27 তারিখে GitHub একটি job-কে
হারিয়ে গেছে ঘোষণা করার পরও সেটি 70 মিনিট চলেছিল); যেসব runner-এর unit **stopped**,
সেগুলোর 48 ঘণ্টার পুরোনো checkout সরিয়ে দেয়; ডিস্ক ≥ 85 %, memory PSI
`full/avg60` ≥ 10 %, এবং listener-এর সংখ্যা `MAX_ACTIVE_RUNNERS`-এর চেয়ে বেশি হলে
(omniroute/other বিভাজনসহ) সতর্ক করে। Exit 1 = মনোযোগ প্রয়োজন; লগ পড়ুন।

GitHub ইতিমধ্যে ছেড়ে দিয়েছে এমন কোনো build-কে 75-মিনিটের নিয়ম শনাক্ত করে না।
`Runner.Listener` যখন তার job renew করতে পারে না, তখন `_diag/Runner_*.log`-এ
`POST request to …/renewjob timed out after 100 seconds` দেখা যায়, সর্বশেষ সফল
renewal-এর প্রায় দশ মিনিট পর API job-টিকে `completed` (failure) হিসেবে দেখায়, এবং
কোনো job সংযুক্ত না থাকা অবস্থায়ও `next-build` চলতে থাকে (2026-10-18: #17066-এর
Build 19:43-এ ব্যর্থ হয়েছিল এবং পাঁচ মিনিট পরও এর build 40 GB দখল করে রেখেছিল)।
সবচেয়ে নতুন `_diag/Worker_*.log`-এ ref নিশ্চিত করুন, তারপর PID অনুযায়ী শুধু build
tree-তে SIGTERM পাঠান — `next-build`, `npm run build`, `build-next-isolated.mjs` এবং
`_work` worker-গুলোতে। কখনোই `Runner.Listener`, `RunnerService.js` বা
`Runner.Worker` স্পর্শ করবেন না: worker job-টিকে cancelled হিসেবে রিপোর্ট করে এবং
listener নিজে থেকেই আবার online হয়ে যায়।

## Runner unit: KillMode

Runner-এর ডিফল্ট `KillMode=process` কোনো unit stop বা restart করা হলে
`Runner.Worker → npm → next-build` চালু রেখে দেয় — কোনো job সংযুক্ত না থাকা অবস্থায়
একটি orphan build RAM এবং CPU ব্যবহার করতে থাকে। প্রতিটি OmniRoute unit-এ
(`/etc/systemd/system/actions.runner.diegosouzapw-OmniRoute.<name>.service.d/10-killmode.conf`)
পাথে `KillMode=mixed`-সহ একটি drop-in রয়েছে: প্রথমে listener-কে SIGTERM পাঠায়,
এরপর `TimeoutStop`-এ পুরো cgroup-কে SIGKILL পাঠায়। এটি unit-এর পরবর্তী restart-এ
কার্যকর হয় — **একবারে একটি runner, এবং শুধু সেটি idle থাকলেই** restart করুন; idle
check এবং restart একই command-এ রাখুন।

## অপারেটিং নিয়ম

- **একটি Turbopack বিল্ড এক সময়ে — লেবেল দ্বারা প্রয়োগ করা হয়।** একটি সম্পূর্ণ Turbopack `next build` চালিত প্রতিটি কাজ শুধুমাত্র `[self-hosted, omni-build]` লক্ষ্য করে**`omniroute-113-5`** সেই লেবেলটি বহন করে: `ci.yml` `Build`, `npm-publish.yml` `publish`, `nightly-v4-build`, `preview-artifact`, the nightly a11y build (#16853) এবং `docker-publish.yml`** amd64** ( BuildKit — Turbopack ভিতরের ওয়েবপ্যাকটি সেখানে আতঙ্কিত, 33253576569 চালান)। আর্ম64 Docker পা `ubuntu-24.04-arm` এ থাকে। `docker-publish` amd64 `ci.yml` `Build` (`cancel-in-progress: false`) এর সাথে `heavy-build-main` কনকারেন্সি গ্রুপ শেয়ার করে। Docker ইঞ্জিন অবশ্যই `omniroute-113-5` এ থাকতে হবে। একটি দ্বিতীয় Turbopack স্লট 78 GB (2 × 33–37 GB প্লাস বাক্সের বাকি অংশ) ফিট করে না; একটি দ্বিতীয় স্লট শুধুমাত্র ওয়েবপ্যাক তৈরির জন্য নিরাপদ।
- **পুল-অনুরোধ বিল্ডগুলি হোস্ট করা হয় (2026-10-18)।** `ci.yml` `Build` শুধুমাত্র `push` এবং `workflow_dispatch` জন্য `omni-build` এ পৌঁছায়; প্রতিটি `pull_request` (নিজের-অরিজিন বা কাঁটা) এবং `merge_group` বিল্ড ওয়েবপ্যাক সহ `ubuntu-latest` এ চলে। প্রতিটি নিজস্ব-অরিজিন PR স্লটে রুট করে, একটি Turbopack বিল্ড এটিকে 29-58 মিনিট ধরে রাখে, 18টি বিল্ডস 18 ঘন্টা পর্যন্ত সারিবদ্ধ থাকে এবং রিলিজ লাইনের নিজস্ব পুশ বিল্ড 40টি কাজের মধ্যে একবার স্লট পেয়েছে। হোস্ট করা, একই PR বিল্ডটি PR এর অন্যান্য কাজের পাশে 8-12 মিনিট সময় নেয়। Turbopack, বান্ডলার `npm-publish` জাহাজ, ডিফল্ট শাখার রাত্রিকালীন a11y বিল্ড (04:41 UTC) দ্বারা রিলিজ লাইনে অনুশীলন করে, স্লটে পৌঁছানো প্রতিটি পুশ বা ডিসপ্যাচ বিল্ড দ্বারা এবং `npm-publish` নিজেই। `tests/unit/build/heavy-build-queue.test.ts` চার ধারার গেট পিন করে।
- **Turbopack স্লটকে কখনই তার পরিমাপ করা প্রয়োজনের নিচে সাইজ করবেন না।** 2026-10-18 তারিখে 18:06 এ স্লটটি 56G/60G থেকে 40G/44G এ নামিয়ে `omni-release` জন্য জায়গা তৈরি করা হয়েছিল। কম্পাইল ফেজটি পুরো রানের জন্য `MemoryHigh` এ বসেছিল (মেমরি PSI `full` 30–43 %), এবং `Runner.Listener`, যা cgroup ভাগ করে, তার কাজ পুনর্নবীকরণ করতে পারেনি। 2026-10-17 এর মালিকের 56G/60G একই দিনে পুনরুদ্ধার করা হয়েছিল। সেই মানের নীচে বিল্ড ব্যর্থ হয় না; এটা থ্রাশ, এবং কাজ হারিয়ে গেছে.
- **রিলিজ-সবুজ এর নিজস্ব স্লট আছে (2026-10-18)।** ততক্ষণ পর্যন্ত উভয় রিলিজ-সবুজ বৈধতা `omni-build` তে চলত: প্রতিটি ধাক্কায় (~10/hour, 100টি পুশ রানের মধ্যে 97টি একদিনে মধ্য-কাজ বাতিল হয়েছে) এবং দিনে তিনটি ~ 2 ঘন্টা পূর্ণ সুইপ (05:29 সুইপ অপেক্ষা করা হয়েছিল) 6 ঘন্টার — একক নির্মাণের জন্য বেশ কয়েকটি ইউবস্ক্রাইব করা হয়েছিল বার বার এবং নিজস্ব-উৎস PR বিল্ডস ঘন্টার জন্য অপেক্ষা করেছে. `release-green` এবং `main-green` এখন `OMNIROUTE_USE_TURBOPACK=0` সাথে `omni-release` (শুধুমাত্র `omniroute-113-6` ) টার্গেট করে, এবং একটি শুরু হওয়া রান একটি নতুন ধাক্কার মাধ্যমে আর বাতিল করা হয় না (মুলতুবি স্লটটি এখনও ঝড়ে ভেঙে পড়ে)। `tests/unit/build/runner-capacity-routing.test.ts` রাউটিং, ওয়েবপ্যাক সুইচ পিন করে এবং `omni-release` এর কোনো কিছুই Turbopack দিয়ে তৈরি হয় না।
- **হালকা পুল: `omni-light`।** `omniroute-113` এবং `omniroute-113-2` নাইটলি চালায় যেগুলির জন্য একটি ব্যাকএন্ড-শুধু `next build` প্রয়োজন (~ 5–6 GB; ওয়েবপ্যাক)। `omniroute-113` 2026-10-18 — পর্যন্ত `MemoryHigh=4G` ছিল প্রম্পটফু বিল্ড সেখানে 54 মিনিটের মাধ্যমে পুনরায় দাবি করেছে; 8 GB থ্রটলিং সরিয়ে দেয়।
- **উদ্দেশ্যমূলকভাবে কম শ্রোতা।** 2026-08-29 — এ চারটি OmniRoute ইউনিট নিষ্ক্রিয় করা হয়েছে প্রতিটি অতিরিক্ত শ্রোতা উপরের মেমরি বাজেটের জন্য অন্য ভাড়াটে। দারোয়ানের সিলিং হল 8 (`MAX_ACTIVE_RUNNERS=8` in cron): এটি বাক্সের প্রতিটি `Runner.Listener` গণনা করে এবং OmniHeuris + OmniMind আমাদের পাঁচটিতে দুটি যোগ করে।
- **ইউনিট এবং Vitest চাকরি হোস্টেড থাকে।** `ci.yml` তার ইউনিট শার্ড এবং Vitest কাজটি `[self-hosted, omni-ci]` এ পাঠায় যখন রিপোজিটরি ভেরিয়েবল `vars.USE_VPS_TEST_RUNNER` `true` হয়, এবং তারপর শুধুমাত্র একই-রিপোজিটরি `pull_request` রানের জন্য; forks, `merge_group` এবং pushes `ubuntu-latest` (`tests/unit/vps-runner-variable-scope.test.ts`) এ থাকে। পরিবর্তনশীল হল `false`। 2026-10-28 তারিখে তিনটি 4-কোর `omni-ci` শ্রোতারা `npm ci` জন্য 250-270 সেকেন্ড নিয়েছিল এবং প্রতিটি ইউনিট শার্ড 30-মিনিটের কাজের সীমাতে আঘাত করেছিল, একটি হোস্টেড শার্ডের জন্য ~ 634 s এর বিপরীতে, বক্সটি 17-24 লোড ছিল। শ্রোতাদের মুছে ফেলা হয়েছিল। একটি ইউনিট শার্ডের জন্য শ্রোতাদের আকার ছাড়া ভেরিয়েবলটিকে আবার চালু করবেন না।
- **ইউনিট কভারেজ একটি চেকআউট পথে প্রতিটি শার্ড প্রয়োজন.** প্রতিটি ইউনিট শার্ড তার নিজস্ব V8 কভারেজকে একটি আংশিকভাবে একত্রিত করে এবং `Coverage` জব 16টি আংশিককে ভাঁজ করে (`docs/architecture/QUALITY_GATES.md`, "ইউনিট কভারেজ: প্রতি শার্ড একত্রিত করা")। একটি আংশিক কোন রূপান্তর প্রমাণ বহন করে না, তাই `prepare-v8-coverage.mjs combine` বিভিন্ন চেকআউট রুট (`partial-checkout-roots-differ`) এর অধীনে একত্রিত আংশিকগুলিকে অস্বীকার করে। ভেরিয়েবল চালু থাকলে, একই-রিপোজিটরি পুল অনুরোধের শার্ডগুলি তাদের নিজস্ব `_work` পাথের অধীনে স্ব-হোস্ট করা স্লটে চলে এবং এই ধরনের প্রতিটি পুল অনুরোধের `Coverage` চেক সেই প্রত্যাখ্যানের সাথে ব্যর্থ হয়। ভেরিয়েবল চালু করার আগে, হয় `ci.yml` পরিবর্তন করুন যাতে ইউনিট শার্ডগুলি হোস্টেড থাকে (ভেরিয়েবলটি Vitest কাজকেও সরিয়ে দেয়), অথবা আংশিকগুলিকে রূপান্তর প্রমাণ বহন করে যা `combine` একটি লেআউটকে অন্য লেআউটে প্রজেক্ট করতে হবে।
- **যেকোন রানার ব্যস্ত থাকাকালীন হাত দিয়ে `/tmp` বা `_work` পরিষ্কার করবেন না।** দুটির মধ্যে একটি ফাঁক দিয়ে একটি চেক-এরপর-মুছে ফেলা হল কিভাবে একটি লাইভ বিল্ড কাজ 2026-08-27 তারিখে তার `_work` হারিয়েছে। দারোয়ান এক ধাপে চেক এবং অপসারণ করে; যাক
- একজন রানার মিড-জব বন্ধ করলে কাজটি বাতিল হয়ে যায় (লাইভ পর্যবেক্ষণ করা হয়): `systemctl stop` শুধুমাত্র তখনই যখন এর শ্রোতার কোন `Runner.Worker` চাইল্ড — না থাকে এবং এটি একটি কমান্ডে করে।
- ওয়ার্কফ্লো অবশ্যই `/tmp` তে প্রত্নবস্তু পার্ক করবে না (এটি RAM)। `$RUNNER_TEMP` এ ডাউনলোড করুন (ডিস্কে, প্রতি রানার) — 1.3 GB `next-build` আর্টিফ্যাক্টটি টিএমপিএফ-এ ল্যান্ড করতে 27-32 মিনিট এবং ডিস্ক থেকে আপলোড করতে 2 মিনিট সময় নেয়।
- `.15` VPS হল হোমোলজেশন-শুধু — কখনও CI রানার্স চালায় না।

## হোস্টেড লেন (GitHub-হোস্টেড রানার)

ভান্ডারটি `cheaper-inference` সংস্থার অন্তর্গত** দল** পরিকল্পনা:** 60টি সমসাময়িক হোস্ট করা চাকরি** , সংস্থার প্রতিটি সংগ্রহস্থল, প্রতিটি PR চেক, প্রতিটি পুশ-ট্রিগার করা ওয়ার্কফ্লো এবং CodeQL এর ডিফল্ট সেটআপ দ্বারা ভাগ করা হয়েছে। নীচের পরিসংখ্যান পরিমাপ করা হয়েছে** প্রো** পরিকল্পনা (40 সমসাময়িক হোস্টেড কাজ)। 2026-10-18 তারিখে একটি মার্জ ক্যাম্পেইনের সময় পরিমাপ করা হয়েছে (~ 10 merges/hour on `release/v3.8.52`):** 24 ঘন্টায় 2,500 ওয়ার্কফ্লো চলে** , 44টি 6 ঘন্টার মধ্যে শাখায় ধাক্কা দেয়,** 106টি হোস্ট করা চাকরি সারিবদ্ধ** যখন PR চেকগুলি ঘন্টার জন্য অপেক্ষা করেছিল এবং PRs তাদের ছাড়াই একত্রিত হয়েছিল৷ শাখায় প্রতিটি ধাক্কায় নয়টি কর্মপ্রবাহ গুলি করা হয়েছে:

| `release/v*` প্রতি ধাক্কা                   | হোস্ট করা চাকরি | ঝড় অধীনে ফলাফল                                                    | 2026-10-18 থেকে                                                                    |
| ------------------------------------------- | --------------: | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `ci.yml` (সম্পূর্ণ ম্যাট্রিক্স)             |      30 পর্যন্ত | পরবর্তী ধাক্কায় বাতিল করা হয়েছে, একদিনে 24টির মধ্যে 24টি৷        | `release/**` pushes এ শুরু হয়নি (PR রান + রিলিজ-সবুজ)                             |
| `quality.yml`                               |              ~6 | বাতিল করা হয়েছে, 23টির মধ্যে 23টি                                 | `release/**` pushes শুরু হয়নি                                                     |
| `Release-Green` `--quick`                   |               0 | `omni-build` তে চলেছিল, 100টির মধ্যে 97টি বাতিল হয়েছে             | `omni-release` স্লট, কখনই বাতিল হয়নি, মুলতুবি রান ধসে                             |
| `Lock released branch`, `OpenSSF Scorecard` |               2 | প্রতি ধাক্কায় এক সারিবদ্ধ রান                                     | রেফ প্রতি এক রান (`tests/unit/build/hosted-lane-concurrency.test.ts`)              |
| `Release acceptance` (ছায়া রিপোর্ট)        |               1 | প্রতি ধাক্কায় একটি হোস্টেড `npm ci`, কখনই বাতিল হয় না            | একটি `paths:` ফিল্টারের জন্য অপরিবর্তিত — প্রার্থী                                 |
| `Publish to Docker Hub` → `Deploy to VPS`   |               2 | ধাক্কা প্রতি বাতিল; amd64 leg `omni-build` তে প্রতিদ্বন্দ্বিতা করে | অপরিবর্তিত — মালিকের স্থাপন চ্যানেল                                                |
| CodeQL ডিফল্ট সেটআপ (`dynamic`)             |               4 | `javascript-typescript`, `actions`, `c-cpp`, `python` প্রতি ধাক্কা | অপরিবর্তিত — সেটিংস → কোড নিরাপত্তা; `c-cpp`/`python` এখানে কিছুই স্ক্যান করবেন না |

`tests/unit/build/push-storm-diet.test.ts` `ci.yml` এবং `quality.yml` এর `main` -only পুশ ট্রিগার পিন করে। পার্শ্ব প্রতিক্রিয়া: কোডকভ আর রিলিজ পুশ প্রতি একটি বেস আপলোড পায় না (পদক্ষেপটি তথ্যমূলক এবং `continue-on-error`); ইন-রেপো কভারেজ গেট এবং PR মন্তব্য প্রভাবিত হয় না।

**বেশি স্ব-হোস্টেড ক্ষমতা হোস্ট করা সারি ঠিক করে না।** ডেভবক্স (`devbox-vm-06-dev002`, 24 vCPU / 54 GB) একজন রানারকে হোস্ট করতে পারে, কিন্তু এজেন্ট সেশনগুলি ইতিমধ্যেই এর লোড 20-26 এ রাখে, এজেন্ট কন্টেইনারে কোন Docker ডেমন নেই, এবং স্যাচুরেটেড লেন হোস্ট করা হয়। `.113` বক্সে 71 GB বিনামূল্যে এবং একই মুহূর্তে 5-8 লোড ছিল; এর সীমাবদ্ধতা হল প্রতি-শ্রোতার মেমরি বাজেট উপরে (সিলিং 6 শ্রোতা), CPU নয়। অবশিষ্ট লিভারগুলি হল প্রক্রিয়া: মার্জিফাই সারির মাধ্যমে ল্যান্ড ক্যাম্পেইন PRs (`label=queue`, ব্যাচগুলি শেয়ার করে এক `merge_group` CI রান প্রতি PR প্লাস প্রতি ধাক্কায় এক রানের পরিবর্তে), CodeQL ডিফল্ট-সেটআপ ল্যাঙ্গুয়েজগুলি ট্রিম করুন এবং এটি পড়া ফাইলগুলির দ্বারা `release-acceptance.yml` ফিল্টার করুন৷

> **2026-11-19: মার্জিফাই মার্জ কিউ অবসরপ্রাপ্ত** (মালিকের সিদ্ধান্ত)। `.mergify.yml` আর একটি সারি সংজ্ঞায়িত করে না এবং Mergify কমান্ডগুলিকে প্রত্যাখ্যান করে যা একটি পুল অনুরোধকে একত্রিত করে বা পুনর্লিখন করে। রিলিজ PRs রিপোজিটরি রুলসেট "সক্রিয় রিলিজে সবুজ গেটস প্রয়োজন" (`Gate / CI` + `Gate / Quality`) এর অধীনে হাত দ্বারা মার্জ করা হয় যতক্ষণ না ওমনি-কিউ লাইভ মোডে চলে এবং তার পরে ওমনি-কিউয়ের মাধ্যমে ( [OMNI_QUEUE.md](./OMNI_QUEUE.md) )। উপরের Mergify লিভারটি আর বিদ্যমান নেই।
