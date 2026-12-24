# Release Checklist (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> অটোমেশনের জন্য Claude Code skills ব্যবহার করে সরলীকৃত রিলিজ প্রবাহ।
>
> **রিলিজগুলোর মধ্যে queue/branch সবুজ রাখুন:** দেখুন [RELEASE_GREEN.md](./RELEASE_GREEN.md)
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly)।
> এটি নিয়মিতভাবে — এবং বিশেষ করে **এই চেকলিস্টের আগে** — চালালে রিলিজ PR সবুজ অবস্থায় শুরু হবে।

## সংক্ষেপে

```bash
# 1. সংস্করণ বাড়ান + CHANGELOG তৈরি করুন (skill)
/version-bump-cc patch    # অথবা minor/major

# 2. স্থানীয়ভাবে গুণমান যাচাই চালান
npm run check              # lint + tests
npm run test:coverage      # full coverage gate (60/60/60/60)

# 3. Build ও smoke পরীক্ষা
npm run build
npm run test:e2e           # ঐচ্ছিক, তবে সুপারিশকৃত

# 4. রিলিজ তৈরি করুন (skill)
/generate-release-cc

# 5. Deploy করুন (skill)
/deploy-vps-both-cc        # অথবা akamai-cc / local-cc

# 6. রিলিজের প্রমাণ সংগ্রহ করুন (skill)
/capture-release-evidences-cc
```

## npm ট্রাস্টেড পাবলিশিং (v3.8.51 থেকে ডিফল্ট) — অনুরোধে মঞ্চস্থ হয়েছে, সরাসরি ফলব্যাক হিসাবে

`npm-publish.yml` এর মাধ্যমে প্রকাশ করে** npm ট্রাস্টেড পাবলিশিং (OIDC)** ডিফল্টরূপে: `stage-npm` জব (গিথুব-হোস্টেড) GitHub এর আইডি-টোকেন বিনিময় করে একটি স্বল্পস্থায়ী এনপিএম শংসাপত্রের জন্য — এটি হল বাইপাস এনপিএম নিষেধাজ্ঞা যা এখন টোকেন যা 2FA এড়িয়ে যায় অবসর দেওয়া হচ্ছে; এটি WS1.3 গ্যারান্টি রাখার সময় প্রকল্পের v3.8.48 পর্যন্ত সম্পূর্ণ স্বয়ংক্রিয় প্রবাহ পুনরুদ্ধার করে (কোনও টোকেন নেই একটি ফাঁস টোকেন একা — প্রকাশ করতে পারে না)।

**এককালীন সেটআপ (মালিক):** npmjs.com → প্যাকেজ `omniroute` → সেটিংস → _Trusted Publisher_ → GitHub: মালিক `diegosouzapw`, repo `OmniRoute`, ওয়ার্কফ্লো `npm-publish.yml` (পরিবেশ: কোনোটিই নয়)। এটি বিদ্যমান না হওয়া পর্যন্ত, স্বয়ংক্রিয় পদক্ষেপটি `ENEEDAUTH` এর সাথে ব্যর্থ হয় : `publish_mode=staged` (নীচে) বা `direct` দিয়ে পুনরায় প্রেরণ করুন।

তার টারবল যাচাই করতে এবং প্রকাশ না করেই ম্যাট্রিক্স ইনস্টল করতে `dry_run=true` সহ প্রার্থী রেফের উপর `npm-publish.yml` প্রেরণ করুন। রানের সারাংশ SHA-256 রেকর্ড করে।

### মঞ্চস্থ প্রকাশ (অনুরোধে — `publish_mode=staged`)

npm-publish workflow আর সরাসরি প্রকাশ করে না: এটি প্যাক করা টারবল (`check:pack-boot`) বুট করে এবং তারপর `npm stage publish` — চালায় সঠিক বাইটগুলি রেজিস্ট্রিতে পার্ক করা হয়,** ইনস্টলযোগ্য নয়** মালিক অনুমোদন না হওয়া পর্যন্ত। মানব 2FA গেট AFTER প্রমাণে সরানো হয়েছে, এর আগে নয়।

**ওয়ার্কফ্লো সবুজ হয়ে যাওয়ার পরে মালিকের প্রবাহ:**

1. `npm stage list omniroute` — স্টেজ আইডি খুঁজুন (ওয়ার্কফ্লো সারাংশেও মুদ্রিত)।
2. পর্যায়ভুক্ত বাইটগুলি যাচাই করুন (প্রস্তাবিত): `npm stage download <id>`, তারপরে ডাউনলোড করা টারবলটিকে একটি টেম্প প্রিফিক্সে ইনস্টল করুন এবং এটি বুট করুন (`npm run check:pack-boot` একই প্যাক স্বয়ংক্রিয় করে→CI তে→ বুট রায় ইনস্টল করুন)।
3. `npm stage approve <id>` — 2FA প্রম্পট IS প্রকাশ করুন। `npm stage reject <id>` বাতিল করে।
4. পোস্ট-প্রকাশ নেট: পোস্ট-প্রকাশ যাচাইকারী ( v3.8.49 পরিকল্পনার WS1.4) একটি পরিষ্কার পাত্রে পাবলিক রেজিস্ট্রি থেকে প্রকাশিত সংস্করণ ইনস্টল করে এবং বুট করে।

**জরুরী ফলব্যাক:** `publish_mode=direct` এর সাথে `workflow_dispatch` উত্তরাধিকার অবিলম্বে `npm publish` পুনরুদ্ধার করে (স্টেজিং নিজেই খারাপ আচরণ করলেই ব্যবহার করুন; কেন রেকর্ড করুন)।

**ওয়ান-টাইম হার্ডনিং (মালিক, npmjs.com):** শুধুমাত্র স্টেজ মোডে `omniroute` এর জন্য বিশ্বস্ত প্রকাশককে কনফিগার করুন যাতে একটি ফাঁস হওয়া দীর্ঘস্থায়ী টোকেন সরাসরি যেকোন জায়গা থেকে `npm publish` করতে পারে না — CI শুধুমাত্র স্টেজ করতে পারে; শুধুমাত্র মালিকের 2FA রিলিজ।

**ভাঙা-আর্টিফ্যাক্ট প্লেবুক (অপরিবর্তিত):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ডিফল্ট রিফ্লেক্স হিসাবে (মিনিট, বিপরীতমুখী); `npm unpublish` শুধুমাত্র 72h/no-dependents উইন্ডোর ভিতরে এবং প্রথম পদক্ষেপ হিসাবে কখনই নয়। Docker: কখনই একটি সংস্করণ ট্যাগ পুনরায় লিখবেন না — রোলব্যাক `latest` কে শেষ ভাল ডাইজেস্টে পুনরায় নির্দেশ করছে।

**Docker হাব `latest` (প্রতিটি স্থিতিশীল SemVer প্রকাশের জন্য প্রয়োজনীয়):** `docker-publish` ওয়ার্কফ্লো ট্যাগ করতে হবে** উভয়** `X.Y.Z` এবং, যখন `should-promote-latest.sh` সম্মত হয় এটি সর্বোচ্চ স্থিতিশীল SemVer, `:latest` এর সাথে** একই ডাইজেস্ট** . কাজের পরে: হাব `latest` ডাইজেস্ট নতুন SemVer ডাইজেস্টের সমান এবং `last_updated` সরানো হয়েছে। রিলিজ নোটগুলি কেবল গিট-এ বিদ্যমান ফিক্সগুলির বিষয়ে কথা বলার সময় একটি পুরানো বিল্ডে `:latest` ছেড়ে দেবেন না। কম্পোজ কুইকস্টার্ট `:latest` ব্যবহার করে; GitOps `X.Y.Z` পিন করা উচিত। [Docker রিলিজ চ্যানেল](../guides/DOCKER_GUIDE.md#release-channels) এবং #10317 দেখুন।

**Docker হাব অর্গানাইজেশন রিপোজিটরি (`cheaperinference/omniroute`):** Docker হাব নেমস্পেসের মধ্যে একটি সংগ্রহস্থল সরাতে পারে না, তাই `diegosouzapw/omniroute` তার পুল ইতিহাস এবং প্রতিটি রিলিজ রাখে, এবং `docker-publish` এর `mirror-org-dockerhub` জব প্রতিটি প্রকাশিত সংস্করণ (এবং `:latest` যখন প্রচারিত হয়) `ghcr.io/cheaper-inference/omniroute` থেকে প্রতিষ্ঠানের সংগ্রহস্থলে কপি করে। এটার প্রয়োজন `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` গোপনীয়তা; তাদের ছাড়া কাজটি "Docker Hub org mirror skipped" সতর্কতা সহ সবুজ থাকে এবং অন্যান্য রেজিস্ট্রিগুলি সাধারণত প্রকাশ করে৷ পরে সেখানে একটি প্রকাশিত সংস্করণ প্রকাশ করতে, চালান৷** অ্যাকশন → মিরর Docker ইমেজ Docker হাব org → রান ওয়ার্কফ্লোতে** `version=X.Y.Z` সহ (এবং সর্বোচ্চ স্থিতিশীল সংস্করণের জন্য `promote_latest` ): এটি বিদ্যমান চিত্রগুলি অনুলিপি করে, কোনও পুনর্নির্মাণ নয়। সেই রিপোজিটরির Docker হাব ওভারভিউ হাতে সেট করা হয়েছে: API যেগুলি এটি সম্পাদনা করে তারা অর্গানাইজেশন অ্যাক্সেস টোকেন প্রত্যাখ্যান করে। `deploy/dockerhub/README.md` এর বিষয়বস্তু পেস্ট করুন, একই ফাইল প্রকাশের কার্যপ্রবাহ `diegosouzapw/omniroute` এ পাঠায়।

একই ওয়ার্কফ্লো 2027-06-30 পর্যন্ত লিগ্যাসি GHCR প্যাকেজ `ghcr.io/diegosouzapw/omniroute` তে প্রতিটি রিলিজ কপি করে, তাই এটিতে পিন করা ইনস্টলগুলি আপডেট হতে থাকে; এর সূচক একটি " `ghcr.io/cheaper-inference/omniroute` এ সরানো" বর্ণনা বহন করে। এটির প্রয়োজন `GHCR_LEGACY_TOKEN` গোপন ( `write:packages` এর সাথে `diegosouzapw` এর একটি ক্লাসিক ব্যক্তিগত অ্যাক্সেস টোকেন); এটি ছাড়া যে কাজ একটি "লেগেসি GHCR মিরর এড়িয়ে গেছে" সতর্কতা সহ এড়িয়ে যায়৷

### হিমায়িত মুক্তির জন্য প্রার্থীর ছবি

ডিফল্ট শাখা হওয়া বন্ধ হয়ে গেলে`docker-publish` একটি রিলিজ শাখায় ঠেলে দেয়। ট্যাগ করার আগে, ম্যানুয়ালি চালান**Docker প্রার্থীর ছবি** `ref` হিমায়িত রিলিজ শাখা বা সম্পূর্ণ কমিট SHA এ সেট করে। ওয়ার্কফ্লো ইমেজ তৈরি করে, স্মোক-টেস্ট লগইন এবং পাসকি তৈরি করে এবং ডিফল্টভাবে ইমেজটিকে প্রকাশ না করেই 3-দিনের আর্টিফ্যাক্ট হিসেবে রাখে।

### DigitalOcean মার্কেটপ্লেস ইমেজ

ওয়ার্কফ্লো ডিফল্ট শাখায় পৌঁছে গেলে, [DigitalOcean মার্কেটপ্লেস ইমেজ ওয়ার্কফ্লো](../../.github/workflows/digitalocean-marketplace.yml) সফলভাবে অনুসরণ করতে পারে** Docker হাবে প্রকাশ করুন** একটি স্থিতিশীল ট্যাগের জন্য চালান। রিপোজিটরি ভেরিয়েবল `DO_MARKETPLACE_AUTO` শুধুমাত্র আনসেট বা `off` হলেই ম্যানুয়াল প্রেরণে ডিফল্ট হয়। স্ন্যাপশটের জন্য `build` এবং HTTPS স্মোক টেস্ট বা `submit` ব্যবহার করুন এবং পর্যালোচনার জন্য পরীক্ষিত স্ন্যাপশট পাঠান। একটি বিদ্যমান স্ন্যাপশট সহ স্বয়ংক্রিয়ভাবে স্কিপ সংস্করণগুলি চালায়৷

পুনর্নির্মাণের জন্য রিলিজ সংস্করণ সহ ম্যানুয়ালি প্রেরণ করুন। ডিফল্ট `submit=false` তৈরি এবং ধোঁয়া-পরীক্ষা; `submit=true` জমা দেয়। উভয় ট্রিগারের রিলিজ ট্যাগ এবং `cheaperinference/omniroute:latest` জন্য মিলিত ডাইজেস্ট প্রয়োজন। শংসাপত্র এবং তালিকা যাচাইকরণের জন্য [চিত্র কিট](../../deploy/digitalocean/README.md) দেখুন।

## হটফিক্স ফাস্ট-লেন (লেবেল `hotfix`)

`hotfix` লেবেলযুক্ত PR ভারী CI ম্যাট্রিক্স (9-shard E2E, coverage ratchet,
quality-gate, quality-extended) বাদ দেয় এবং দ্রুত, উচ্চ-সংকেতযুক্ত গেটগুলো চালু রাখে: build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
এবং tarball boot-smoke (`check:pack-boot`)। লক্ষ্য: প্রায় 33 মিনিটের পরিবর্তে ≤15 মিনিটে
green হওয়া।

**প্রবেশ নীতি — চারটিই আবশ্যক (Chromium/VS Code/Node emergency lane অনুসরণে):**

1. **গুরুতরতা**: production ভেঙে গেছে — প্রকাশিত artifact boot করার সময় crash করে / একটি
   security fix / release ব্যবহারকারী প্রত্যেকেই প্রভাবিত। "গুরুত্বপূর্ণ" মানেই "ভাঙা" নয়।
2. **কর্তৃত্ব**: কেবল repository owner `hotfix` লেবেল প্রয়োগ করেন। লেবেলটিই অনুমোদন —
   campaign PR-এ কখনো নিজে থেকে প্রয়োগ করবেন না।
3. **প্রমাণ**: PR body-তে আগের সম্পূর্ণ-green heavy run-এর লিংক থাকতে হবে (যে suite-টি
   বাদ দেওয়া jobs পুনরায় যাচাই করত), পাশাপাশি fix-এর নিজস্ব failing-then-passing test-এর
   লিংকও থাকতে হবে।
4. **পরিধি**: কেবল cherry-pick — ন্যূনতম fix, কোনো refactor নয়, কোনো ride-along নয়।

বাদ দেওয়া coverage/ratchet surface release branch-এ পরবর্তী full run দ্বারা পুনরায়
যাচাই করা হয় (continuous release-green) — lane কেবল WAITING বাদ দেয়, validation নয়।
শুধু tests-সংক্রান্ত diff (সব ফাইল `tests/`-এর অধীনে, `tests/e2e/`-এর অধীনে কোনো ফাইল
নয়) কোনো লেবেল ছাড়াই স্বয়ংক্রিয়ভাবে E2E ম্যাট্রিক্স বাদ দেয়।

## বিস্তারিত চেকলিস্ট

### প্রি-রিলিজ

- [ ] এই রিলিজের জন্য লক্ষ্য করা সমস্ত PRs `release/vX.Y.0` এ একত্রিত হয়েছে
- [ ] এই সংস্করণের জন্য সমস্ত খোলা Linear/issue আইটেম বন্ধ করা হয়েছে বা পরবর্তী মাইলফলকের দিকে ঠেলে দেওয়া হয়েছে৷
- [ ] `release/vX.Y.0` শাখায়CI সবুজ
- [ ] কোডে কোন `TODO(release)` মার্কার নেই: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` বেস ইমেজ আপ টু ডেট (বর্তমানে `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### সংস্করণ এবং চেঞ্জলগ

- [ ] `/version-bump-cc <patch|minor|major>` চালান (Claude কোড দক্ষতা)
  - বাম্পস `package.json`, `electron/package.json`
  - শেষ ট্যাগ থেকে গিট কমিট থেকে `CHANGELOG.md` পুনরায় তৈরি করে
  - README.md ব্যাজ আপডেট করে
- [ ] ম্যানুয়ালি CHANGELOG.md পর্যালোচনা করুন এবং প্রয়োজনে কমিট মেসেজ পরিষ্কার করুন
- [ ] `CHANGELOG.md` এর `package.json` সংস্করণে সর্বশেষ সেমভার বিভাগটি নিশ্চিত করুন
- [ ] আসন্ন কাজের জন্য প্রথম চেঞ্জলগ বিভাগ হিসাবে `## [Unreleased]` রাখুন
- [ ] আপডেট `docs/openapi.yaml` → `info.version` অবশ্যই `package.json` সংস্করণের সমান হবে

### কোড গুণমান

- [ ] `npm run lint` — 0 ত্রুটি (সতর্কতা আগে থেকে বিদ্যমান)
- [ ] `npm run typecheck:core` — পরিষ্কার
- [ ] `npm run typecheck:noimplicit:core` — পরিষ্কার (কঠোর)
- [ ] হিমায়িত `metrics.cycles` সিলিং এর মধ্যে`npm run check:cycles:ratchet` — (যেকোন সাইকেলে বেয়ার `check:cycles` 1 থেকে বের হয়, #15281)
- [ ] বাজেটের মধ্যে`npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — পরিষ্কার
- [ ] `npm run check:node-runtime` — সমর্থিত রানটাইম ফ্লোর মেট (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; `package.json` `engines` সাথে সারিবদ্ধ)

### টেস্টিং

- [ ] `npm run test:unit` — পাস
- [ ] `npm run test:vitest` — পাস (MCP সার্ভার, autoCombo, ক্যাশে)
- [ ] `npm run test:coverage` — গেট 60/60/60/60 সন্তুষ্ট (statements/lines/functions/branches)
- [ ] `npm run test:integration` — পাস (যদি পরিবর্তন হয় স্পর্শ DB / হ্যান্ডলার)
- [ ] `npm run test:combo:matrix` — পাস (কম্বো কৌশল ম্যাট্রিক্স: সমস্ত 22টি পাবলিক রাউটিং কৌশল নির্বাচনের সিদ্ধান্তকে নির্ধারকভাবে প্রমাণ করে; কম্বো রাউটিং, কৌশল রেজোলিউশন, বা ফলব্যাক লজিক স্পর্শ করার সময় চালান)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (গেটেড রিয়েল-আপস্ট্রিম ধোঁয়া; VPS `root@192.168.0.15` থেকে একটি পঠনযোগ্য DB স্ন্যাপশট উৎস; প্রকৃত প্রদানকারীদের আঘাত করে, ক্রেডিট খরচ হয়; কখনও CI এ চলে না; গেট ছাড়া পরিষ্কারভাবে এড়িয়ে যায়)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS লাইভ স্মোক: প্লেইন নোড ESM মাধ্যমে লাইভ `.15` সার্ভারের বিরুদ্ধে 7 HTTP পরিস্থিতি; `ssh root@192.168.0.15` প্রয়োজন; creates/deletes শুধুমাত্র `__live_test__*` কম্বোস; প্রকৃত প্রদানকারীদের হিট করে; CI এ কখনই চলে না)
- [ ] `npm run test:e2e` — পাস (UI পরিবর্তন)
- [ ] `npm run test:protocols:e2e` — পাস (MCP/A2A পরিবর্তন)
- [ ] `npm run test:ecosystem` — পাস

### হুকস (হাস্কি যাচাইকৃত)

হুস্কি হুক `.husky/` তে বাস করে এবং গিট অপারেশনে স্বয়ংক্রিয়ভাবে চলে।

- **প্রি-কমিট:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **প্রাক-ধাক্কা:** ফাস্ট ডিটারমিনিস্টিক গেটস — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (সক্রিয় 2026-06-13)। ইচ্ছাকৃতভাবে `test:unit` বাদ দেয় (ধীরে; CI `test-unit` কাজের দ্বারা আচ্ছাদিত)।
  - রিলিজ শাখা ঠেলে `npm run test:unit` নিজে চালান.

যদি একটি হুক ব্যর্থ হয়: অন্তর্নিহিত সমস্যাটি ঠিক করুন, `--no-verify` দিয়ে বাইপাস করবেন না।

### প্রচলিত প্রতিশ্রুতি

সমস্ত রিলিজ-বাউন্ড কমিট অবশ্যই `type(scope): subject` ফরম্যাট অনুসরণ করবে।

**বৈধ প্রকার:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**বৈধ সুযোগ:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

ব্রেকিং পরিবর্তন: স্কোপের পরে `BREAKING CHANGE:` ফুটার বা `!` যোগ করুন (যেমন `feat(api)!: drop /v0`)।

### ডকুমেন্টেশন

- [ ] `npm run check:docs-sync` পাস (প্রি-কমিট দ্বারা স্বয়ংক্রিয়ভাবে পরিচালিত)
- [ ] `npm run check:docs-all` পাস এর উপদেষ্টা `check:deprecated-versions` ফ্ল্যাগ সংস্করণগুলি স্পষ্টভাবে OmniRoute (3.6.x এবং পূর্ববর্তী) কে দায়ী করে এবং তারিখগুলি উপেক্ষা করে।
- [ ] `npm run check:env-doc-sync` প্রস্থান করে 0 — কোড ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env চুক্তি অক্ষত
- [ ] পুনর্গঠনের পরে`npm run check:doc-links` 0 — থেকে বেরিয়ে আসে কোন ভাঙা অভ্যন্তরীণ মার্কডাউন রেফারেন্স নেই
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime ড্রিফ্টের জন্য পর্যালোচনা করা হয়েছে
- [ ] `docs/guides/TROUBLESHOOTING.md` env var এবং অপারেশনাল ড্রিফ্টের জন্য পর্যালোচনা করা হয়েছে
- [ ] যদি `.env.example` পরিবর্তিত হয়: `docs/reference/ENVIRONMENT.md` আপডেট করা হয়েছে
- [ ] যদি নতুন বৈশিষ্ট্যের একটি UI থাকে: `docs/guides/USER_GUIDE.md` এটি উল্লেখ করে
- [ ] যদি নতুন বৈশিষ্ট্যে API থাকে : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` আপডেট করা হয়েছে
- [ ] যদি নতুন বৈশিষ্ট্য একটি মডিউল হয়: ডেডিকেটেড `docs/<MODULE>.md` বিদ্যমান
- [ ] পরিবর্তন হলে: `docs/guides/TROUBLESHOOTING.md` মাইগ্রেশন নোট আছে

### i18n

- [ ] `npm run i18n:check` সোর্স ডক্সের সাথে সিঙ্কে 0 — অনুবাদ অবস্থা (`.i18n-state.json`) থেকে প্রস্থান করে (কঠোর মোডে কোনও ড্রিফটেড সোর্স নেই; শেষ মিনিটের ডক টাচ-আপগুলির জন্য সতর্কতা-মোড পরামর্শ গ্রহণযোগ্য, কিন্তু ট্যাগ করার আগে 0 হওয়া উচিত)
- [ ] 80% কভারেজ ফ্লোরে বা তার উপরে`npm run i18n:check-ui-coverage` প্রতি UI লোকেলে 0 — থেকে প্রস্থান করে
- [ ] `npm run i18n:sync-ui:dry` সমস্ত 66টি টার্গেট লোকেলে 0টি অনুপস্থিত কী রিপোর্ট করেছে ( `en` উৎস ছাড়া প্রতিটি লোকেল)
- [ ] যদি উৎস ইংরেজি ডক্স পরিবর্তিত হয়, ট্যাগ করার আগে `npm run i18n:run` ( `.env` তে `OMNIROUTE_TRANSLATION_API_KEY` প্রয়োজন) চালান
- [ ] অপ্রাপ্তবয়স্ক হলে অনুবাদের অবদান পরবর্তী প্রকাশে স্থগিত করা যেতে পারে ( CHANGELOG তে ট্র্যাক)

### ডাটাবেস মাইগ্রেশন

- [ ] যদি `src/lib/db/migrations/` নতুন ফাইল থাকে:
  - [ ] প্রতিটি মাইগ্রেশন অদম্য (`CREATE TABLE IF NOT EXISTS`, ইত্যাদি)
  - [ ] লেনদেনে মোড়ানো মাইগ্রেশন
  - [ ] সঠিকভাবে গণনা করা হয়েছে (ক্রমের কোন ফাঁক নেই)
- [ ] নতুন ইনস্টলে পরীক্ষা করুন: `~/.omniroute/omniroute.db` মুছুন এবং `npm run dev` চালান
- [ ] বিদ্যমান ইনস্টলে পরীক্ষা করুন: ব্যাকআপ DB, মাইগ্রেশন চালান, স্কিমা যাচাই করুন৷
- [ ] WAL ফাইল (`-wal`, `-shm`) সঠিকভাবে পরিচালনা করা হয় যদি মাইগ্রেশন টেবিল পুনর্লিখন করে

### প্রদানকারীর ক্যাটালগ (জোড-প্রমাণিত)

- [ ] `src/shared/constants/providers.ts` Zod স্কিমা লোডের সময় বৈধ
  - [ ] সমস্ত প্রদানকারীর প্রয়োজনীয় ক্ষেত্র রয়েছে (`id`, `label`, `kind`, ইত্যাদি)
  - [ ] নতুন বিনামূল্যে প্রদানকারীদের জন্য `freeNote` প্রদান করা হয়েছে
  - [ ] OAuth প্রদানকারীদের `src/lib/oauth/constants/oauth.ts` এ `oauthConfig` নিবন্ধিত আছে
- [ ] যদি নতুন প্রদানকারী যোগ করা হয়: `open-sse/executors/` তে সংশ্লিষ্ট নির্বাহক
- [ ] যদি নন-ওপেনএআই ফর্ম্যাট: `open-sse/translator/` তে অনুবাদক
- [ ] মডেল `open-sse/config/providerRegistry.ts` নিবন্ধিত
- [ ] `tests/unit/` কভার প্রদানকারী শ্রেণীবিভাগ এবং রাউটিং ইউনিট পরীক্ষা

### ডেস্কটপ (Electron)

যদি `electron/` পরিবর্তিত হয়:

- [ ] `npm run electron:smoke:packaged` পাস
- [ ] `:win`, `:mac`, `:linux` এর মধ্যে অন্তত একটির জন্য বিল্ডগুলি পরীক্ষিত
- [ ] কোড সাইনিং শংসাপত্রের মেয়াদ শেষ হয়নি (যদি স্বাক্ষর করা হয়)
- [ ] `electron/package.json` সংস্করণ রুট `package.json` এর সাথে মেলে
- [ ] স্বয়ংক্রিয় আপডেট চ্যানেল পয়েন্টার আপডেট করা হয়েছে যদি `stable` তে রিলিজ করা হয়

### লেআউট তৈরি করুন

রিপোজিটরি তিনটি স্বতন্ত্র আউটপুট ডিরেক্টরি ব্যবহার করে — এগুলিকে কখনও মিশ্রিত করে না:

| ডিরেক্টরি | উদ্দেশ্য                                                   | ট্র্যাক?         |
| --------- | ---------------------------------------------------------- | ---------------- |
| `src/`    | আবেদনের উৎস (TypeScript / TSX)                             | হ্যাঁ            |
| `.build/` | মধ্যবর্তী — `next build` আউটপুট তৈরি করুন (`distDir`)      | না (অপেক্ষা করা) |
| `dist/`   | শিপযোগ্য npm বান্ডিল — `assembleStandalone` দ্বারা একত্রিত | না (অপেক্ষা করা) |

> **অপারেটর নোট:** দূরবর্তী VPS ইমেজ ডিরেক্টরি `/usr/lib/node_modules/omniroute/app/` থেকে যায়। শুধুমাত্র** ইন-রেপো** বিল্ড আউটপুট সরানো হয়েছে (`app/` → `dist/`)। দূরবর্তী `app/` dir — এ `dist/` বিষয়বস্তু rsync করার দক্ষতার জন্য কোনো VPS পাথ পরিবর্তনের প্রয়োজন নেই।

**একক-বিল্ড প্রবাহ:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT চালান `npm run build` পরে — মোতায়েন করার জন্য একটি পৃথক `npm run build:cli` ব্যবহার করুন `npm run build:release` ব্যবহার করুন যা একটি কমান্ডে একটি পরিষ্কার পুনর্নির্মাণ + সেন্টিনেল করে।

### আর্টিফ্যাক্ট বৈধতা

- [ ] `npm run build:release` সফল হয় এবং `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` ক্লিন — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, বা অন্যান্য স্থানীয় অবশিষ্টাংশ
- [ ] নির্মাণের পরে`dist/server.js` বিদ্যমান
- [ ] ঐচ্ছিক স্থানীয় প্যাকেজড-রানটাইম ধোঁয়া: `npm run dev:candidate -- validate` পরে `npm run dev:candidate -- build` প্যাক করা টারবলটিকে একটি বিচ্ছিন্ন `DATA_DIR` এ বুট করে এবং `/api/health` + `/v1/models` চেক করে ( [অবদান সোনার পথ](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) দেখুন)

### ট্যাগিং এবং রিলিজ

- [ ] `/generate-release-cc` চালান (Claude কোড দক্ষতা):
  - ট্যাগ `vX.Y.Z` তৈরি করে
  - ট্যাগ এবং শাখা pushs
  - চেঞ্জলগ বডি সহ GitHub রিলিজ খোলে
  - Electron ইনস্টলার সংযুক্ত করে (যদি নির্মিত হয়)
- [ ] অথবা ম্যানুয়ালি:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### স্থাপন করুন

নিয়োজিত দক্ষতা হালকা rsync ফ্লো ব্যবহার করুন — no `npm pack`, no `npm i -g`:

- [ ] লক্ষ্যের সাথে মেলে এমন নিয়োজিত দক্ষতা ব্যবহার করুন:
  - `/deploy-vps-local-cc` — স্থানীয় VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — আকমাই VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — উভয়
- [ ] স্থাপন করার আগে, `dist/BUILD_SHA` == `git rev-parse --short HEAD` নিশ্চিত করুন
- [ ] বিল্ড অবশ্যই চালাতে হবে যেখানে `node_modules` আসল (প্রধান চেকআউট বা `npm ci` worktree — NOT একটি সিমলিংক ওয়ার্কট্রি)
- [ ] স্মোক পরীক্ষা নিয়োজিত উদাহরণ:
  - খুলুন `/dashboard/health` → চেক সংস্করণ স্ট্রিং রিলিজ মেলে
  - একটি পরিচিত প্রদানকারীর বিরুদ্ধে একটি `/v1/chat/completions` অনুরোধ চালান৷
  - যাচাই করুন `/api/monitoring/health` `CLOSED` সার্কিট ব্রেকার প্রদান করে
  - MCP পরিবহনের প্রতিক্রিয়া নিশ্চিত করুন (`/mcp` HTTP, `/mcp-sse` SSE)

### রিলিজের পর

- [ ] `/capture-release-evidences-cc` চালান (Claude কোড দক্ষতা)
  - নতুন বৈশিষ্ট্যের WebP screenshots/recordings ক্যাপচার করে
  - রিলিজ নোট / ব্লগ পোস্ট সংযুক্ত
- [ ] রিলিজ ঘোষণার সাথে GitHub আলোচনা / Discord আপডেট করুন
- [ ] পরবর্তী সংস্করণের জন্য মাইলফলক খুলুন
- [ ] যদি সমালোচনামূলক হয়: ইন-অ্যাপ ব্যানারের জন্য `news.json` তে আলোচনা বা পোস্ট করুন

### রাডার পাবলিক-লঞ্চ গেট

রাডার ঘোষণাটি ইচ্ছাকৃতভাবে `active: false` এর সাথে প্রতিশ্রুতিবদ্ধ। নীচের প্রতিটি আইটেম প্রমাণিত হওয়ার পরে সক্রিয়করণ একটি পৃথক পরিবর্তন:

- [ ] সমস্ত স্ট্যাক করা রাডার PRs একত্রিত করা হয়েছে এবং রিলিজ-টিপ CI সবুজ
- [ ] স্থাপন করুন এবং নিশ্চিত করুন যে রাডার স্ক্রিনগুলি ডিফল্টরূপে দৃশ্যমান এবং অপ্ট-ইন না হওয়া পর্যন্ত ফিড সিঙ্ক নিষ্ক্রিয় থাকে
- [ ] নামযুক্ত রাডার হোস্টে `GET /planos`, `/termos`, `/privacidade`, এবং `/reembolso` ধোঁয়া
- [ ] ব্যক্তিগত পরিষেবাতে রেকর্ড অপারেটর identity/contact/address এবং মালিক-অনুমোদিত আইনি পর্যালোচনা
- [ ] শুধুমাত্র পরীক্ষা মোডে স্ট্রাইপ চেকআউট এবং স্বাক্ষরিত ওয়েবহুক অনুশীলন করুন
- [ ] অনুমোদিত sender/domain সহ একটি এনক্রিপ্ট করা লেনদেন-ইমেল বিতরণ অনুশীলন করুন
- [ ] ব্যাকআপ পুনরুদ্ধার এবং একটি তত্ত্বাবধানে, বাজেট-ক্যাপড গবেষণা চালানো প্রমাণ করুন
- [ ] দানের প্রমাণ গ্রহণ করার আগে BRL/PIX পর্যালোচনা নীতি অনুমোদন করুন
- [ ] শুধুমাত্র পূর্ববর্তী গেটগুলির পরে সর্বজনীন চেকআউট সক্ষম করুন, তারপর নতুন `news.json` ID সক্রিয় করুন
- [ ] হোম ব্যানার স্থানীয়কৃত অনুলিপি ব্যবহার করে যাচাই করুন এবং একটি পুরানো ID বরখাস্ত করার পরে একটি নতুন ID পুনরায় উপস্থিত হয়

## এমবেডেড সার্ভিস smoke (v3.8.4+)

এমবেডেড সার্ভিস-সংক্রান্ত পরিবর্তন অন্তর্ভুক্ত যেকোনো রিলিজ শিপ করার আগে যাচাই করুন:

### Fresh-DB boot (মাইগ্রেশন সংঘর্ষ শনাক্ত করে — v3.8.4 hotfix-এর পরে যোগ করা হয়েছে)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — বুটের জন্য 10 সেকেন্ড অপেক্ষা করুন
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` রিটার্ন করে (404 নয়, 500 নয়)। এটি নিশ্চিত করে যে `071_services.sql` মাইগ্রেশন প্রয়োগ হয়েছে এবং row seeded হয়েছে।
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3টি row রিটার্ন করে।
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2টি row রিটার্ন করে (`070_webhooks_kind_metadata.sql` প্রয়োগ হয়েছে কিনা যাচাই করে)।
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` পাস করে — ভবিষ্যৎ সংঘর্ষ প্রতিরোধ করে।

### 9Router

- [ ] `POST /api/services/9router/install` 2 মিনিটের মধ্যে `installedVersion` সহ 200 রিটার্ন করে
- [ ] `POST /api/services/9router/start` 30 সেকেন্ডের মধ্যে 200 এবং `state: "running"` রিটার্ন করে
- [ ] `GET /api/services/9router/status` `health: "healthy"` রিপোর্ট করে
- [ ] `"model": "9router/auto/..."` সহ `POST /v1/chat/completions` 200 রিটার্ন করে (9Router-এর মাধ্যমে end-to-end routing)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` proxy-এর ভেতরে 9Router-এর native UI রেন্ডার করে (সরাসরি `127.0.0.1:port` iframe নয়)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` রিটার্ন করে এবং সার্ভিস পরিষ্কারভাবে পুনরায় চালু হয়
- [ ] `POST /api/services/9router/stop` 200 এবং `state: "stopped"` রিটার্ন করে
- [ ] `GET /api/services/9router/logs?tail=50` সাম্প্রতিক লাইনসহ `snapshot` event ধারণকারী SSE stream রিটার্ন করে
- [ ] PATH-এ `npm` না থাকা environment-এ install করলে 500 এবং বন্ধুত্বপূর্ণ (stack trace-বিহীন) error message রিটার্ন করে

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 মিনিটের মধ্যে 200 রিটার্ন করে
- [ ] `POST /api/services/cliproxy/start` 30 সেকেন্ডের মধ্যে 200 এবং `state: "running"` রিটার্ন করে
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` রিপোর্ট করে
- [ ] `POST /api/services/cliproxy/stop` 200 এবং `state: "stopped"` রিটার্ন করে
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE stream রিটার্ন করে

### Security regression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` রিটার্ন করে
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` রিটার্ন করে
- [ ] `/api/services/*`-এর error response-এ `err.stack` বা absolute file path থাকে না

## v3.8.0+ যাচাই

যেকোনো v3.8.x রিলিজ শিপ করার আগে এই অতিরিক্ত বিষয়গুলো যাচাই করুন:

- [ ] `omniroute --tray` macOS-এ বুট হয় (`~/.omniroute/runtime/`-এ systray2 ইনস্টল করা আছে)
- [ ] `omniroute --tray` Linux-এ বুট হয় (DISPLAY প্রয়োজন; সেট না থাকলে graceful error দেখায়)
- [ ] `omniroute --tray` Windows-এ বুট হয় (PowerShell NotifyIcon, অতিরিক্ত binary ছাড়া)
- [ ] `omniroute config tray enable` autostart entry তৈরি করে; disable করলে তা সরিয়ে দেয়
- [ ] `npm install -g omniroute@<this-version>` fatal exit ছাড়াই postinstall চালায়
- [ ] Update path optional deps সংরক্ষণ করে: `omniroute update --apply` এবং auto-updater
      `npm install -g … --include=optional` চালায়, যাতে `optionalDependencies` (better-sqlite3,
      keytar, tls-client, এবং llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) update-এর পরেও অক্ষত থাকে। ultra `modelPath` SLM tier-এর জন্য
      tinybert model-ও প্রয়োজন, যা প্রথম ব্যবহারের সময় `${DATA_DIR}/models/llmlingua`-এ
      স্বয়ংক্রিয়ভাবে ডাউনলোড হয়। এরপর postinstall
      (`scripts/build/colocateOptionals.mjs`) SLM optional closure-কে
      `dist/node_modules`-এ co-locate করে, যাতে worker একটি SINGLE `@huggingface/transformers` ^4.2.0
      instance resolve করে — standalone trace bundle-এ শুধু transformers থাকে, dynamically-imported
      optional-গুলো থাকে না; তাই এটি না থাকলে worker root-এর transformers-এর বিরুদ্ধে llmlingua-2
      লোড করত এবং SLM tier নীরবে fail-open হয়ে যেত।
- [ ] `.env` ছাড়াই `omniroute status` কাজ করে (CLI token path, শুধু loopback)
- [ ] `curl http://localhost:20128/api/shutdown` 401 রিটার্ন করে (সবসময় সুরক্ষিত route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 রিটার্ন করে (loopback guard)
- [ ] প্রথম run-এ SQLite runtime `bundled` হিসেবে resolve হয় (bundled binary platform-এর জন্য বৈধ)
- [ ] `node_modules/better-sqlite3` মুছে ফেললে SQLite runtime `runtime`-এ fallback করে
- [ ] Smart MCP filter বাস্তব `playwright-mcp browser_snapshot` output compress করে (≥50% reduction)
- [ ] সব 10টি `skills/omniroute*/SKILL.md` file raw GitHub URL-এর মাধ্যমে publicly fetchable
- [ ] Fresh setup-এ onboarding wizard "How It Works" tier tour step দেখায়
- [ ] Home dashboard-এর tier coverage widget configured/active count দেখায়

---

## 3.9.0 LTS কাট (3.8.58-এ মহড়া করা হয়েছে)

v3.8.59-এর পরবর্তী সংস্করণ হলো 3.9.0, এবং এর টিপ থেকে দুটি দীর্ঘমেয়াদি ব্রাঞ্চ তৈরি হবে:
`stable/v3` (v3 LTS লাইন, npm `latest`) এবং `develop` (v4, 4.0.0-এ উন্নীত, npm
`nightly`)। ব্রাঞ্চ/চ্যানেল মডেল, ফরোয়ার্ড-পোর্ট এবং লেবেলসমূহ
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md)-এ রয়েছে; পরিকল্পনাটি [ROADMAP](../../ROADMAP.md)-এ
(Phase 3)। কাটটি একবারই চলে; 3.8.58 একটি ফর্কে শুরু থেকে শেষ পর্যন্ত এর মহড়া করে, এবং
3.8.59 [GO/NO-GO checklist](./LTS_GO_NO_GO.md)-এর মাধ্যমে সমাপ্ত হয়।

### ড্রাই-রান (শুধু-পাঠ, যেকোনো সময় নিরাপদ)

```bash
npm run release:dry-run-lts-cut                       # প্রকৃত কাট: HEAD থেকে 3.9.0, পূর্ববর্তী ট্যাগ v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # উৎস কমিট নির্দিষ্ট করুন
```

`scripts/release/dry-run-lts-cut.mjs` কিছুই সম্পাদন করে না: এটি git এবং `gh` পড়ে এবং
সম্পূর্ণ ক্রমটি প্রিন্ট করে — পূর্বশর্তসমূহ (উৎস সমাধান হয়, উৎস রিপোজিটরিতে সম্পূর্ণ ইতিহাস
আছে — একটি shallow clone `stable/v3` পুশ করতে পারে না, receiving side প্রথম grafted parent-এ
pack প্রত্যাখ্যান করে, তাই একটি full clone থেকে কাট করুন অথবা প্রথমে
`git fetch --unshallow origin` চালান — পূর্ববর্তী ট্যাগ বিদ্যমান, `package.json`-এ লক্ষ্য
সংস্করণ রয়েছে, একটি `release-freeze` issue খোলা আছে, বিদ্যমান release branch-এ কোনো খোলা
`Release branch not green` issue নেই
— কোনো branch বিদ্যমান না থাকলে `?` unknown দেখায়, কখনো green নয় — omni-queue release PR-গুলো
merge করে (G11: `config/merge-queue/config.json` বৈধ, এর
`bases` release branch পরিচালনা করে, `mode` `live`, এর label বিদ্যমান), `release/*` ruleset এখনও
deletion এবং force-push বন্ধ রাখে, এবং
`stable/v3` ও `develop` এখনও বিদ্যমান নেই), দুটি branch ধাপ, কোন dormant-workflow
triggers এবং `if:` conditions সত্য হয় (এবং কোনগুলো repository variable দ্বারা gated থাকে বা
canonical repository-তে pinned থাকে), প্রত্যাশিত dist-tags (`latest` → 3.9.0, `next` এবং
`nightly` খালি) এবং rollback। Exit `0` = `RESULT: READY`, `1` = একটি blocking precondition
ব্যর্থ (`✗`), `2` = usage error। `--advisory <id,...>` কোনো check-কে warning (`!`)-এ
downgrade করে, তবে সেটিকে আড়াল করে না।

3.9.0 release freeze এখনও খোলা থাকা অবস্থায় প্রকৃত কাটের dry-run চালান — tag তৈরি হওয়ার
পরে এবং Phase 12c freeze তুলে নেওয়ার আগে branches তৈরি হয়।

### 3.8.58 মহড়া (শুধু ফর্কে)

```bash
# 1. মহড়ার পরামিতি ব্যবহার করে বর্তমান টিপে dry-run চালান
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. একটি FORK remote-এর বিরুদ্ধে চালান (origin, অথবা যার URL canonical
#    repository, তা প্রত্যাখ্যাত হয়; প্রতিটি ধাপ টার্মিনালে নিশ্চিতকরণ চায়)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. ফর্কে dormant workflows চালান (যেখানে dry-run canonical-repository pin
#    রিপোর্ট করে সেখানে workflow_dispatch ব্যবহার করুন), তারপর rollback করুন
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit-টি git plumbing ব্যবহার করে তৈরি হয় (কোনো working tree স্পর্শ না করে) এবং
cycle-open commit-এর মতো একই পাঁচটি ফাইলের সংস্করণ বাড়ায়: `package.json`,
`open-sse/package.json`, `electron/package.json`, `package-lock.json` এবং
`docs/openapi.yaml`। `[4.0.0]`
CHANGELOG section এবং এর i18n mirrors পরে `develop`-এ খোলা হয়, এর প্রথম
PR-এর আগে। Script কখনো npm dist-tags পরিবর্তন করে না — সেগুলোর মহড়া একটি scratch package-এ করুন।

### PR preview artifact (একবার build করুন, একই bytes promote করুন)

`.github/workflows/preview-artifact.yml` একটি PR head থেকে একটি production tarball build করে এবং
সেই নির্দিষ্ট build যাচাই করে (#8084 slice (a))। শুধু একই-repository PR; কিছুই publish করা হয় না।

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # অথবা `preview-artifact` label যোগ করুন
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Run-টি `npm ci`, `npm run build:release`, `npm run check:pack-artifact` চালায়, tarball pack করে,
`npm run check:pack-boot` চালায় (fake secrets, ephemeral data dir), পুনরায় pack করে এবং
digest অভিন্ন না হলে ব্যর্থ হয়, এরপর `artifact-identity.json` রেকর্ড করে (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) এবং একটি পৃথক job-এ tarball-এ attestation যোগ করে।
একটি preview promote করার অর্থ হলো সেই tarball install করা: source থেকে কখনো পুনরায় build করবেন না।

### কাট (3.9.0, GO-এর পরে)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)-এ রেকর্ড করা হয়েছে।
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` প্রিন্ট করে।
3. dry-run যে commands প্রিন্ট করে সেগুলো হাতে ব্যবহার করে `origin`-এ branches তৈরি করুন —
   script `origin`-এ push করতে অস্বীকার করে। পর্যালোচিত develop commit পুনরায় ব্যবহার করতে,
   প্রথমে আপনার fork-এর বিরুদ্ধে 3.9.0 tip-এ `--execute` rehearsal চালান; এটি উভয় SHA প্রিন্ট করে,
   এবং একই commits push করা যাবে:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. প্রথম PR আসার আগে `stable/v3` এবং `develop` সুরক্ষিত করুন (রুলসেট + মার্জ কিউ)।
5. নিষ্ক্রিয় ওয়ার্কফ্লোগুলো ব্রাঞ্চের অস্তিত্বের ভিত্তিতে সক্রিয় হয়: `forward-port.yml` (`stable/v3`-এ
   push), `validate-stable-pr.yml` (`stable/v3`-এ PR) এবং `nightly-v4-build.yml`
   (`develop` বিল্ড করে)। গো-লাইভের আগে, রিপোজিটরি সিক্রেট `secrets.FORWARD_PORT_TOKEN` সেট করুন (যাতে
   forward-port PR-গুলোর জন্য CI চলে); owner রিপোজিটরি ভেরিয়েবল `vars.NIGHTLY_PUBLISH`-এর মান
   `true` সেট না করা পর্যন্ত এবং npm Trusted Publishing `nightly-v4-build.yml` গ্রহণ না করা পর্যন্ত
   nightly প্রকাশনা বন্ধ থাকবে। চ্যানেল নির্ধারণ করা হয় `scripts/release/dist-tag.mjs`-এ, একই
   resolver যা `npm-publish.yml` ব্যবহার করে।
6. চ্যানেলগুলো যাচাই করুন: `npm view omniroute dist-tags --json`-এ `latest` = 3.9.0 দেখাবে এবং v4
   প্রকাশিত না হওয়া পর্যন্ত কোনো `next` / `nightly` থাকবে না।
7. প্রয়োজন হলে রোলব্যাক করুন: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   এবং `npm dist-tag add omniroute@3.8.59 latest`।

---

## রোলব্যাক

রিলিজে গুরুতর সমস্যা থাকলে:

1. `gh release edit vX.Y.Z --prerelease` (এটিকে সর্বশেষ রিলিজ হিসেবে চিহ্নিত না করে)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (শুধুমাত্র ব্যবহারকারীরা গ্রহণ না করে থাকলে)
3. অথবা: `release/vX.Y.0`-এ হটফিক্স → প্যাচ রিলিজ `vX.Y.(Z+1)`
4. অবিলম্বে GitHub Discussions এবং Discord-এ জানাতে হবে

## কঠোর নিয়ম

- কখনোই সরাসরি `main`-এ কমিট করবেন না
- কখনোই `main` বা `release/*` ব্রাঞ্চে `git push --force` ব্যবহার করবেন না
- কখনোই Husky হুক এড়িয়ে যাবেন না (`--no-verify`)
- কখনোই সিক্রেট, ক্রেডেনশিয়াল বা `.env` ফাইল কমিট করবেন না
- কভারেজ ≥60/60/60/60 (স্টেটমেন্ট/লাইন/ফাংশন/ব্রাঞ্চ) বজায় রাখতে হবে
- `src/`, `open-sse/`, `electron/` বা `bin/`-এ প্রোডাকশন কোড পরিবর্তন করার সময় সবসময় টেস্ট যোগ বা আপডেট করতে হবে

## স্বয়ংক্রিয় সিঙ্ক পরীক্ষা

PR খোলার আগে স্থানীয়ভাবে ডকস সিঙ্ক গার্ড চালান:

```bash
npm run check:docs-sync
```

CI `.github/workflows/ci.yml`-এর (লিন্ট জব) মধ্যেও এই পরীক্ষা চালায়।
