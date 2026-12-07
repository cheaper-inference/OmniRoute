# Quality Gates Reference (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

এই নথিটি OmniRoute-এর সব CI গুণমান গেটের প্রামাণ্য রেফারেন্স।
এতে প্রতিটি গেট, সেটি কী যাচাই করে, কোন CI জবে চলে, এটি র্যাচেট বেসলাইন নাকি
পাস/ফেল নীতি ব্যবহার করে এবং এটি বিল্ড ব্লক করে নাকি কেবল পরামর্শমূলক—এসব বর্ণনা করা হয়েছে।

সংক্ষিপ্ত সারাংশ এবং অনুমোদন-তালিকা নীতির জন্য `AGENTS.md`-এর "Quality Gates & Ratchets"
বিভাগটি দেখুন। একই সিস্টেমের সমালোচনামূলক মূল্যায়ন, পরিপক্বতার শ্রেণিবিন্যাস এবং
টুল-স্বাধীন পুনরাবৃত্তি পরিকল্পনার জন্য
[গুণমান গেট প্লেবুক](../ops/QUALITY_GATE_PLAYBOOK.md) দেখুন।

---

## গেট ইনভেন্টরি এবং এক্সিকিউশন প্রোফাইল

### প্রার্থী গ্রহণ

CI এবং Quality Gates ওয়ার্কফ্লো প্রতিটি একটি স্থিতিশীল verdict নির্গত করে: `Gate / CI` এবং
`Gate / Quality`। তাদের versioned admission policy প্রতিটি upstream job-কে required অথবা advisory
হিসেবে তালিকাভুক্ত করে। প্রযোজ্য required job-কে সফল হতে হবে: অনুপস্থিত, বাতিল, এড়িয়ে যাওয়া,
pending এবং অজানা ফলাফল PASS প্রতিষ্ঠা করতে পারে না। বৈধ docs-only অথবা catalog-only classification
একটি code lane-কে অপ্রযোজ্য করতে পারে;
code ছাড়া একটি PR-এর ক্ষেত্রে তার বদলে `test-doc-pinned` job (condition `pr-without-code`) প্রয়োজন;
draft PR গ্রহণযোগ্য candidate নয়। `hotfix` label evidence মওকুফ করে না।

উভয় workflow-ই main/release branch-এ PR, `main`-এ push, manual dispatch
এবং merge-group event কভার করে। Push, dispatch এবং merge-group সম্পূর্ণ selection চালায়।
`release/**`-এ push হলে এগুলো শুরু হয় না (2026-10-18): প্রতিটি change ইতিমধ্যে তার PR-এ matrix চালিয়েছে
এবং merged combination-এর দায়িত্ব Release-Green-এর (`docs/ops/RUNNER_BOX.md` → Hosted lane)।
Fork এবং merge group সেই job-গুলোর জন্য hosted runner ব্যবহার করে যেগুলো অন্যথায় self-hosted
runner বেছে নেয়; rollout-এর আগে পর্যাপ্ত hosted capacity যাচাই করতে হবে।

একটি সাধারণ PR fast selection চালায়। admission policy-এর `full-code` lane-গুলো
(package artifact, Electron smoke, Bun SQLite, ecosystem এবং protocol clients) কেবল Mergify queue draft-এ
অথবা সম্পূর্ণ run-এ চলে:
`gh workflow run ci.yml --ref <branch>`। Integration suite (`test-integration`, দুটি shard)
2026-11-28-এ সেই lane-গুলো ছেড়ে এসেছে এবং এখন প্রতিটি ready code PR-এ চলে: এটি যখন কেবল
omni-queue batch-এ চলত, তখন integration test ভাঙা একটি PR নিজে green কিন্তু batch-এ red ছিল।

Browser E2E (`test-e2e`, নয়টি shard, condition `e2e-surface`) একই কারণে 2026-11-29-এ সেগুলো
ছেড়ে এসেছে: #21442 একটি dashboard modal পরিবর্তন করেছিল, নিজস্ব CI-এ E2E এড়িয়ে গিয়েছিল এবং
omni-queue batch-এ একটি spec ব্যর্থ করেছিল। Full run এখনও tests-only নয় এমন code-যুক্ত প্রতিটি
diff-এর জন্য এটি চালায়। একটি ready PR-এ এটি চলে এবং `Gate / CI` এটি required করে, যখন diff
E2E surface-এ স্পর্শ করে; অন্যান্য PR এটি এড়িয়ে যায়। Surface হলো একটি classifier output, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs`-এ `touchesE2eSurface()`), যা job-এর
`if` এবং admission condition উভয়ই পড়ে। এটি base tip-এর উপরে PR কী পরিবর্তন করে তা পড়ে: run যে
merge commit checkout করে তার files, তার first parent-এর বিপরীতে
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` দিয়ে pass করা হয়)। অন্যান্য flag
`base.sha..head.sha` পড়ে, এবং base-এর পিছনে থাকা PR-এ সেই diff branch point থেকে base যে
পরিবর্তন করেছে তা উল্টোভাবে তালিকাভুক্ত করে (#21344, base থেকে 103 commits পিছনে: 8টির বিপরীতে 333টি
file)। Merge commit-এর list পড়া না গেলে `e2eSurface` হলো `true`। Surface:

- interface: `ui` change domain (`src/app/(dashboard)/**` এবং
  `src/shared/components/**`), `src/app/api/**` ছাড়া এবং route handler ছাড়া
  `src/app/**`-এর বাকি অংশ (dashboard-এর বাইরের pages, layouts, `globals.css`, error
  pages) এবং vendored kit `packages/ui-kit/**`; প্রতিটি ক্ষেত্রেই তাদের tests এবং
  documents বাদে;
- প্রতিটি page যে entries-এর মধ্য দিয়ে যায়: `src/proxy.ts` এবং `src/server/authz/**` (authz
  pipeline প্রতিটি page-এ access নির্ধারণ করে, `/login`-এ যাওয়ার পথসহ), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (`next`, `react` অথবা `@playwright/test`-এর bump app
  অথবা suite-এর নিজস্ব runner পরিবর্তন করে), `src/i18n/request.ts` এবং
  `src/i18n/routeNamespaces.generated.json`, তাদের tests এবং documents বাদে;
- suite-এর নিজস্ব files: `tests/e2e/**`, সেখানকার `*.test.*` files বাদে (`ecosystem`,
  `protocol-clients` এবং `system-failover` অন্যান্য job-এর অন্তর্ভুক্ত; Playwright-এর `testMatch`
  হলো `**/*.spec.ts`, তাই গণ্য হয় specs এবং সেগুলোর পাশে থাকা, সেগুলো যে modules import করে),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` এবং `scripts/dev/run-next-playwright.mjs` (যে server
  Playwright শুরু করে)।

ইচ্ছাকৃতভাবে বাদ রাখা হয়েছে, যাতে এমন একটি PR-ও omni-queue batch-এ আগে E2E specs পূরণ করে:

- একমাত্র `package.json`: এর scripts প্রায়ই পরিবর্তিত হয় এবং app পরিবর্তন করে না (dependency bump
  `package-lock.json`-ও পরিবর্তন করে, যা গণ্য হয়);
- `public/**`: server যেভাবে আছে সেভাবেই serve করে এমন static files;
- `src/i18n/messages/**`: catalog-only diff code নয়, তাই এর জন্য E2E job-এর প্রয়োজনীয় build
  চলে না, এবং translation wave release-এর অন্তর্ভুক্ত;
- ঐ paths-এর বাইরের shared hooks এবং stores: import graph ছাড়া কোনো path prefix এগুলোকে
  সীমাবদ্ধ করে না;
- backend code: `src/app/api/**` এবং `src/app/**`-এর অধীনে অন্যত্র থাকা প্রতিটি Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`), যেমন `src/app/a2a/route.ts`
  এবং `src/app/healthz/route.ts`। `src/app/(dashboard)/**`-এর অধীনে থাকা একটি handler
  `ui` domain-এই থাকে।

এই condition-এর কারণে `Gate / CI`-এর আগে নয়টি shard দিতে হয় এমন PR, surface-এ থাকা feature PR ছাড়াও:

- `main`-এর release PR, draft অবস্থা ছাড়ার পর: এর merge commit পুরো cycle বহন করে;
- sync-back PR (`main` থেকে পরবর্তী `release/vX.Y.Z`)-গুলো, যেগুলোর merge একটি interface
  file অথবা উপরের কোনো entry নিয়ে আসে;
- `chore/derived-refresh` থেকে robot PR, যখন এটি `config/quality/e2e-timings.json` পরিবর্তন করে।

প্রতিটি JSON receipt checked-out SHA, workflow run এবং attempt শনাক্ত করে।
CLI checkout/event SHA mismatch প্রত্যাখ্যান করে। Workflow tests verdict job-এর `needs` list-এর সঙ্গে
policy membership bind করে, যাতে নতুন বা সরানো lane নীরবে অদৃশ্য হয়ে যেতে না পারে।
Receipt-গুলো তাদের নিজস্ব workflow কভার করে, publication, deployment অথবা বিদ্যমান advisory scanner-এর
internals নয়। Branch rules-এ উভয় check name সক্রিয় করা একটি পৃথক administrative change;
এই job-গুলো যোগ করলেই কোনো branch নিজে থেকে protected হয় না।

### Merge queue

> **2026-11-19: Mergify merge queue অবসরপ্রাপ্ত** (মালিকের সিদ্ধান্ত)। `.mergify.yml` এখন আর
> কোনো queue সংজ্ঞায়িত করে না এবং pull request merge বা rewrite করে এমন Mergify কমান্ড প্রত্যাখ্যান করে।
> omni-queue live mode-এ চলা শুরু না করা পর্যন্ত রিলিজ PR-গুলো রিপোজিটরির "Require green gates on the active
> release" ruleset (`Gate / CI` + `Gate / Quality`) অনুসারে হাতে merge করা হয়, এবং তার পর
> omni-queue-এর মাধ্যমে ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))। নিচে বর্ণিত Mergify draft পরিচালনার
> workflow এখনও `ci.yml` এবং `quality.yml`-এ আছে, কিন্তু এখন আর কোনো Mergify draft খোলা হয় না।

`queue` label একটি PR-কে Mergify queue-তে (`.mergify.yml`) পাঠায়। Mergify একটি
`mergify/merge-queue/` branch-এ একটি draft PR খোলে, সেখানে CI সম্পূর্ণ selection চালায়, এবং
`Gate / CI`, `Gate / Quality` ও `Merge integrity (changelog + generated skills)` পাস করলে মূল PR merge হয়।

dequeue হওয়ার পর একটি push সবসময় PR-টিকে পুনরায় queue-তে পাঠায় না। সেটিতে `@mergifyio queue` comment করুন।

### PR title/body edits and retargets

`ci.yml`, `quality.yml` এবং `api-route-typecheck.yml` `pull_request`-এর `edited`
event শোনে, যা GitHub দুটি ভিন্ন বিষয়ের জন্য পাঠায়:

- **একটি base change** (একটি retarget, যেমন প্রতিটি release-freeze-এ হয়)। Event-এ
  `changes.base` থাকে। Run-টি তার নতুন base-এ head-কে `synchronize`-এর মতোই যাচাই করে,
  shared concurrency group-এ, তাই পুরোনো base-এর stale run বাতিল করে।
- **একটি title বা body edit** (`changes.title` অথবা `changes.body`, `changes.base` নেই)। Bot-গুলো
  প্রতি pull request-এ একাধিকবার এটি করে: Mergify তার draft-এ queue summary লেখে, CodeRabbit তার
  summary লেখে, Blacksmith app তার footer লেখে। এমন run নিজের concurrency group
  (`-metadata-edit-<run_id>`) গ্রহণ করে, তাই একই head-এর আসল run বাতিল করতে পারে না, এবং
  `Merge integrity`-সহ প্রতিটি job skip হয়। Run-টির ফলাফল `skipped` হয়।

যে `edited` event-এ কোনো change-এর নাম নেই, সেটি সবকিছু চালায়।

একটি skipped job-এর নাম তার unevaluated `name:` expression দিয়ে নির্ধারিত হয়, তাই যে job-গুলোর
check কোনো consumer নাম ধরে পড়ে (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), প্রতিটির একটি expression name থাকে। ফলে একটি edit run-এর skipped
job কখনও প্রয়োজনীয় নামটি গ্রহণ করে না, এবং branch rules, Mergify ও omni-queue-এর জন্য আসল run-এর
check সেই branch-এর ওই নামের সর্বশেষ check হিসেবে থেকে যায়। প্রয়োজনীয় নাম-সহ একটি skipped check
branch rules-এর কাছে passed এবং Mergify-এর কাছে failed হিসেবে পড়ত, যার কারণে একটি ক্ষেত্রে (2026-11-04)
#18961 dequeue হয়েছিল। omni-queue এমন কোনো run-কে, যার ফলাফল `skipped`, সেই head-এর আসল
run-গুলোর ওপর প্রাধান্য দিতে দেয় না
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))।
এই contract-টি `tests/unit/ci-mergify-candidate.test.mjs` এবং
`tests/unit/merge-queue/workflows.test.mjs`-এ স্থির করা আছে।

### Retained evidence in the acceptance reducer

`scripts/quality/validate-release-acceptance.mjs` সরবরাহ করা একটি plan ও তার
manifests reduce করে; plan-টি সম্পূর্ণ release pipeline কভার করে কিনা তা এটি নির্ধারণ করে না।
এটির report-গুলো স্পষ্টভাবে `releaseAcceptance: false` সেট করে, এমনকি সেই plan
`VERIFIED` হলেও। `release-acceptance.yml` workflow এখনও প্রকৃত build, package, boot বা promotion
receipt-এর পরিবর্তে shadow fixture ব্যবহার করে।

Retained evidence যাচাই করতে CLI-এর `--evidence-root` প্রয়োজন। File-গুলো
`<evidence-root>/<artifact_id>/<member>` হিসেবে resolve করা হয় এবং SHA-256 দিয়ে hash করা হয়।
Evidence-বিহীন একটি PASS record, অনুপস্থিত বা পরিবর্তিত file, একটি অনিরাপদ path অথবা একটি symlink
verification প্রতিরোধ করে। অনুপস্থিত file-কে খালি successful log-এর সমতুল্য ধরা হয় না।
বিদ্যমান SHA/run/attempt check-গুলো স্বাধীনভাবেই থাকে: মিলে যাওয়া byte কোনো stale receipt-কে
বৈধ করতে পারে না। File integrity execution authenticity বা artifact promotion-এর প্রমাণ নয়।

### Static scan inventory

Versioned npm-alias inventory এবং static-scan membership
`config/quality/gate-manifest.json`-এ থাকে। `npm run check:gate-manifest` চালিয়ে
`package.json`-এর বিরুদ্ধে script name ও exact command যাচাই করুন; addition, removal এবং
command drift—সবই local hook ও CI-এর change-classification job দুটিতেই ব্যর্থতা ঘটায়।
একটি alias workflow job, matrix instance বা test case নয়: এই count-গুলোকে
পরস্পরের বিনিমেয় হিসেবে উপস্থাপন করা যাবে না।

Selected alias-গুলো execute না করে দেখতে `npm run quality:scan -- --list` অথবা
`npm run quality:scan:fast -- --list` ব্যবহার করুন। Runner npm entrypoint invoke করে, তাই
এর runtime (configured থাকলে Bun-সহ) অক্ষুণ্ণ থাকে। Manifest ওই profile-গুলোর বাইরে থাকা
alias-গুলোকে আলাদাভাবে invoke করা হিসেবে record করে, এবং read-only scan profile-এ
maintenance command নিষিদ্ধ।

এই profile-গুলো কেবল static scan কভার করে। এগুলো product test, coverage, packaging, external
check অথবা candidate-এর সম্পূর্ণ release acceptance certify করে না। Workflow admission linked
`config/quality/admission-policy.json` এবং `scripts/quality/admission-verdict.mjs` ব্যবহার করে।
Release-observer profile-গুলো আলাদা থাকে; প্রযোজ্য check ও receipt স্বাধীনভাবে inspect করুন।
সম্পূর্ণ observer-এর static command-গুলো `config/quality/release-green-static-profile.json`-এ
ঘোষিত আছে, যার মধ্যে `audit:deps`, mutation-test selection এবং translation check অন্তর্ভুক্ত।
Loader package.json-এর বিরুদ্ধে npm command এবং modeled CI/Quality declaration যাচাই করে;
shell token-গুলো argument হিসেবে execute না করে drift প্রত্যাখ্যান করে। প্রয়োজনীয় scanner
SKIP/INCOMPLETE output PASS প্রতিষ্ঠা করতে পারে না। Profile তার external exclusion record করে
এবং hosted coverage, test matrix, package বা deployment evidence-এর বিকল্প নয়। নিচের prose
inventory একটি reference, কোনো gate বাস্তবে চলেছে—তার প্রমাণ নয়।

Script-গুলো `scripts/check/` (policy gate) এবং `scripts/quality/` (ratchet engine)-এর অধীনে থাকে।
CI-এর source of truth হলো `.github/workflows/ci.yml`।

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` মূল/release PR, `main`-এ push,
dispatch এবং merge group-এর ক্ষেত্রে CI-এর পরিপূরক হিসেবে কাজ করে। PR-গুলো path-filtered দ্রুত যাচাই ব্যবহার করে। স্থায়ীভাবে
নিষ্ক্রিয় থাকা সদৃশ build সরিয়ে ফেলা হয়েছে; প্রকৃত build/package/boot যাচাইগুলো CI-তে রয়ে গেছে।
unit suite এবং vitest শুধু CI-তেই চলে (`Unit Tests (N/16)` এবং `Vitest`)।

| Job                                              | পরিধি                                                                                                                       | বাধ্যতামূলক    |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | Docs/code PR; API docs-এর রেফারেন্স এবং docs-all                                                                            | হ্যাঁ          |
| `Fast Quality Gates`                             | Code PR; যেসব static check কোনো ci.yml job চালায় না, new-code ratchet, TS7 ratchet, ভুলে যাওয়া sibling test (পরামর্শমূলক) | হ্যাঁ          |
| `Impacted unit tests (TIA shadow)`               | Code PR; পরিবর্তনটি যেসব unit test-কে প্রভাবিত করে, #8084-এর প্রমাণ হিসেবে (`Gate / Quality`-এর বাইরে)                      | না             |
| `Merge integrity (changelog + generated skills)` | Non-draft PR; changelog এবং generated skill-এর সমন্বয়                                                                      | হ্যাঁ, fork-সহ |

#### ভুলে যাওয়া sibling test-এর প্রতিবেদন

`npm run check:forgotten-sibling-tests` `Fast Quality Gates`-এর একটি পরামর্শমূলক ধাপ হিসেবে চলে এবং
test-impact map-এর অন্তর্নিহিত import resolver পুনরায় ব্যবহার করে।
পরিবর্তিত প্রতিটি production module-এর জন্য, candidate
test-টি pull-request diff-এ অনুপস্থিত থাকলে এটি নির্ধারিত
`changed module/symbol -> static consumer -> candidate sibling test` chain-এর প্রতিবেদন দেয়। যেকোনো বাধ্যতামূলক rollout-এর আগে calibration-এর জন্য Markdown summary এবং JSON result
`forgotten-sibling-tests` workflow artifact হিসেবে সংরক্ষণ করা হয়।

Barrel re-export এবং dynamic import কেবল resolution diagnostic; এগুলো কখনোই কোনো
বাধ্যতামূলক finding তৈরি করে না। পর্যালোচিত exception-গুলো
`config/quality/forgotten-sibling-allowlist.json`-এ থাকে। প্রতিটি entry-তে consumer এবং candidate
test-এর নাম, একটি সুনির্দিষ্ট rationale এবং একটি GitHub issue বা pull request-এর link থাকতে হবে। Malformed entry
fail-closed হয়। কোনো exception মুছে ফেলা candidate test অথবা `.skip`/`.todo` যোগ করা diff-কে suppress করতে পারে না;
assertion দুর্বল করা এবং অন্যান্য masking স্বাধীনভাবে বাধ্যতামূলক
`check:test-masking` gate-এর আওতায় থাকে।

### Job: `lint`

`main` বা `release/**`-এ গৃহীত PR-গুলোর code change-এর জন্য চলে। ব্যর্থ হলে merge আটকে দেয়।

| স্ক্রিপ্ট (`npm run ...`)         | যাচাই করে                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ব্লকিং                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `check:node-runtime`              | Node.js সংস্করণ সমর্থিত পরিসরের মধ্যে রয়েছে                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | হ্যাঁ                                       |
| `check:cycles`                    | `src/` + `open-sse/`-এর সবগুলোতে সার্কুলার ইমপোর্ট (AST-ভিত্তিক, tsconfig `paths` সমাধান করা হয়েছে)। যেকোনো সাইকেল থাকলেই Bare 1 দিয়ে প্রস্থান করে ( #15281 থেকে fail-closed) এবং SCC-গুলো তালিকাভুক্ত করে। `check:cycles:ratchet` (CI-তে যা চলে) `quality-baseline.json`-এর `metrics.cycles` ceiling ছাড়িয়ে গেলে ব্লক করে — বর্তমানে 14, `direction: down`, তাই এটি কেবল কমতে পারে (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | হ্যাঁ (ratchet)                             |
| `check:boundary`                  | `open-sse → src` coupling: engine থেকে app-এ unique file-to-file imports (`scripts/quality/measure-boundary.mjs`; edge list-টি v4 core/module-split remediation backlog)। Bare = advisory report (`quality:boundary`-এর মতোই)। `check:boundary:ratchet` (CI-তে যা চলে, `quality.yml` fast-gates ratchet loop-এও রয়েছে) `quality-baseline.json`-এর `metrics.boundaryOpenSseToSrc` ceiling ছাড়িয়ে গেলে ব্লক করে — পরিমাপ করা 771 দিয়ে seeded, `direction: down`; `--update` কেবল এটি কমাতে পারে; PR-গুলোর ক্ষেত্রে base-relative (`--base-ref`, নিচে দেখুন)                                                                                                                                                                                                                                                                                                                                                                                                                                          | হ্যাঁ (ratchet)                             |
| `check:route-validation:t06`      | সব রুটে Zod schema উপস্থিত রয়েছে (Tier 6 policy)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | হ্যাঁ                                       |
| `check:any-budget:t11`            | `@ts-expect-error // any`-এর সংখ্যা বাজেট অতিক্রম করে না (টিয়ার ১১ ক্যাটরাকা)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | হ্যাঁ                                       |
| `check:provider-consistency`      | `providers.ts`-এর প্রতিটি provider-এর জন্য `providerRegistry.ts`-এ একটি মিলে যাওয়া এন্ট্রি আছে (এবং উল্টোটিও, allowlist-এর আওতায়)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | হ্যাঁ                                       |
| `check:model-lifecycle`           | হাতে রক্ষণাবেক্ষণ করা তিনটি routing table চেক-ইন করা lifecycle snapshot (#11503)-এর সঙ্গে সামঞ্জস্যপূর্ণ থাকে: `FITNESS_TABLE` (`taskFitness.ts`) এমন কোনো retired id-এর স্কোর নির্ধারণ করে না যেটি `REGISTRY` route করতে পারে; প্রতিটি `BUILT_IN_ALIASES` target `REGISTRY`-তে উপস্থিত এবং retired-id snapshot-এ অনুপস্থিত; `REGISTRY`-তে থাকা প্রতিটি retired id forward করা হয় অথবা `allowedRetiredInCatalog`-এ তালিকাভুক্ত থাকে; এবং `DEFAULT_DEGRADATION_MAP`-এর কোনো source বা target ওই snapshot-এ retired হিসেবে উপস্থিত নয়। এটি প্রমাণ করে না যে কোনো model বর্তমানে একটি live upstream দ্বারা পরিবেশিত হচ্ছে। Offline — `config/quality/model-lifecycle.json`-এর সঙ্গে তুলনা করে, যা হাতে `npm run quality:refresh-model-lifecycle` (network; CI-তে সংযুক্ত নয়) দিয়ে refresh করা হয়। `allowedRetiredInCatalog` হলো একটি burn-down ratchet: tracking issue ছাড়া কোনো entry যোগ করবেন না।                                                                                                | হ্যাঁ                                       |
| `check:fetch-targets`             | client-side `src/`-এর প্রতিটি `fetch("/api/...")` একটি বাস্তব `route.ts`-এ resolve হয়                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | হ্যাঁ                                       |
| `check:deps`                      | repo-র প্রতিটি `package.json`-জুড়ে `npm install`-যোগ্য সব dependency `dependency-allowlist.json`-এ রয়েছে; নতুন unpinned বা slopsquatted package চিহ্নিত করা হয়                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | হ্যাঁ                                       |
| `audit:deps`                      | পাঁচটি স্বতন্ত্র lockfile-এর (root, Electron, OpenCode plugins v1/v2 এবং provider) ওপর npm audit করা হয়। High এবং critical advisory-গুলো ওই root-গুলোর কোনো `package.json` বা `package-lock.json` পরিবর্তনকারী pull request-কে, এবং প্রতিটি non-PR run-কে (nightly Release-Green base-red খোলে), বাধা দেয়; অন্যান্য pull request একটি warning পায়। `config/quality/dependency-audit-exceptions.json`-এ পর্যালোচিত, মেয়াদোত্তীর্ণ হওয়া-নির্ধারিত exception-গুলো (`check:vuln-ratchet`-এর সঙ্গে শেয়ার করা) একটি dev-only package-এর তালিকাভুক্ত, non-critical advisory কভার করতে পারে; নিচের "Dependency advisory exceptions" দেখুন। অনুপস্থিত বা ব্যর্থ audit-গুলো INCOMPLETE এবং বাধা সৃষ্টি করে। প্রতিটি scope-এর lock hash ও report সংরক্ষণ করা হয়।                                                                                                                                                                                                                                           | হ্যাঁ                                       |
| `check:lockfile`                  | `package-lock.json` অখণ্ডতা — https রেজিস্ট্রি, integrity হ্যাশ, কোনো host override নয়                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | হ্যাঁ                                       |
| `check:licenses`                  | উৎপাদন নির্ভরতার জন্য SPDX লাইসেন্সের অনুমোদিত তালিকা                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | হ্যাঁ                                       |
| `check:tracked-artifacts`         | কোনো build artifact / committed `node_modules` symlink নয় (এটি husky pre-commit-এও চলে; pre-push ইচ্ছাকৃতভাবে হালকা — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | হ্যাঁ                                       |
| `check:ai-attribution`            | PR commit, title বা body-তে কোনো AI/bot `Co-Authored-By` trailer বা AI-generation footer নয় — কঠোর নিয়ম #16 (`quality.yml`-এর fast-gates loop-এ PR→`release/**`-এর জন্য — event payload পড়ে, PR-এর বাইরে no-op — এবং PR→`main`-এর জন্য `ci.yml` lint-এ শুধু PR-সংক্রান্ত একটি ধাপ; এছাড়াও husky `commit-msg` hook; মানব co-author অনুমোদিত; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | প্রতিটি Vitest exclusion-এ একটি tracking issue-এর নাম থাকতে হবে এবং সেটি `config/quality/vitest-exclusions.json`-এ উপস্থিত থাকতে হবে (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | হ্যাঁ                                       |
| `check:file-size`                 | Source file (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap`-এর সীমার মধ্যে এবং test file (`*.test.ts(x)`) `testCap`-এর মধ্যে থাকতে হবে; `file-size-baseline.json`-এ (`frozen` / `testFrozen`) হিমায়িত file-গুলো তাদের নথিভুক্ত আকারের চেয়ে বড় হতে পারবে না                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | হ্যাঁ                                       |
| `check:error-helper`              | এক্সিকিউটর/হ্যান্ডলারগুলোর ত্রুটি-প্রতিক্রিয়ায় `buildErrorBody()` / `sanitizeErrorMessage()` ব্যবহার করা হয় (কঠোর নিয়ম #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | হ্যাঁ                                       |
| `check:migration-numbering`       | মাইগ্রেশন ফাইলের নাম: পুরোনো `001`–`241` সিরিজটি অপরিবর্তনীয় এবং নতুন ফাইলগুলোর নাম `YYYYMMDDHHMMSS_<description>.sql`। PR-এর বেসের বিপরীতে এটি মুছে ফেলা মাইগ্রেশন, সামঞ্জস্যের এন্ট্রি ছাড়া নাম পরিবর্তন করা মাইগ্রেশন, এবং এমন ভুল-ক্রমের বা সম্পাদিত মাইগ্রেশন প্রত্যাখ্যান করে যার চূড়ান্ত স্কিমা কমিউট করে না। কমিটে `src/lib/db/migrations/`-এর অধীনে কোনো ফাইল স্টেজ করা হলে এটি husky pre-commit হুকেও চলে (শুধু নাম, ডুপ্লিকেট এবং অপরিবর্তনীয় সিরিজ পরীক্ষা করে; বেসের সঙ্গে তুলনা CI-তেই থাকে — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:public-creds`              | `publicCreds.ts`-এর বাইরে কোনো লিটারাল OAuth `client_id`/`client_secret` বা Firebase Web কী নেই (কঠোর নিয়ম #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | হ্যাঁ                                       |
| `check:db-rules`                  | `src/lib/db/` মডিউলের বাইরে কোনো raw SQL নেই; `localDb.ts` থেকে কোনো barrel-import নেই (কঠোর নিয়ম #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | হ্যাঁ                                       |
| `check:known-symbols`             | তাদের dispatch table-এ নিবন্ধিত provider executor, routing strategy এবং translator-গুলো ডিস্কের ফাইলগুলোর সঙ্গে মেলে — কোনো অনাথ বা অনির্ধারিত symbol নেই                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | হ্যাঁ                                       |
| `check:route-guard-membership`    | child process চালু করে এমন প্রতিটি route-কে `isLocalOnlyPath()` দ্বারা শ্রেণিবদ্ধ করা হয়েছে (কঠোর নিয়ম #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | হ্যাঁ                                       |
| `check:test-discovery`            | রিপোর প্রতিটি `*.test.ts` / `*.spec.ts` ফাইল অন্তত একজন টেস্ট রানার দ্বারা সংগ্রহ করা হয় (র্যাচেট: `test-discovery-baseline.json`-এর অনাথ তালিকা কেবল ছোট হতে পারে)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | হ্যাঁ                                       |
| `check:test-tla-order`            | `tests/unit`-এর কোনো `node:test` ফাইল টেস্ট রেজিস্টার করে, টপ-লেভেল `await`-এ পৌঁছায়, তারপর আরও টেস্ট রেজিস্টার করে না (#18045; র্যাচেট: `test-tla-order-allowlist.json` কেবল ছোট হতে পারে)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | হ্যাঁ                                       |
| `check:agent-skills-sync`         | জেনারেট করা agent-skills আর্টিফ্যাক্টগুলো তাদের সোর্স ক্যাটালগের সঙ্গে মিলে যায় (কোনো ড্রিফট নেই)। রিলিজ মোডে প্রতিটি স্কিল পরীক্ষা করা হয়; একটি ফিচার PR (`pr` মোডে) কেবল সেই স্কিলগুলো পরীক্ষা করে যেগুলোর জেনারেট করা টেক্সট এটি সম্পাদনা করে — দেখুন [জেনারেট করা ফাইল এবং ডেরাইভড বেসলাইন](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:provider-asset-provenance` | প্রোভাইডারের লোগো/অ্যাসেটগুলোর সঙ্গে রেকর্ড করা প্রোভেন্যান্স এন্ট্রি থাকে                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `lint:json`                       | JSON কনফিগারেশন ফাইলগুলো পার্স হয় এবং রিপোর লিন্ট নিয়ম মেনে চলে                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `typecheck:core`                  | কোনো ত্রুটি ছাড়া TypeScript কম্পাইলেশন (শুধু পরামর্শমূলক সতর্কতা)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | হ্যাঁ                                       |
| `typecheck:noimplicit:core`       | কঠোর `noImplicitAny` — ভবিষ্যৎমুখী; অনেক পূর্ব-বিদ্যমান কল সাইটে এখনও অ্যানোটেশন প্রয়োজন                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **পরামর্শমূলক** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` শুধুমাত্র `src/app/(dashboard)/**`-এর জন্য প্রযোজ্য (#7033) — `typecheck:core`-এর বাছাইকৃত 27-ফাইলের অনুমোদিত তালিকায় কোনো dashboard TSX অন্তর্ভুক্ত নেই, এবং `next build`-ও কখনও এটির টাইপ-চেক করে না (`next.config.mjs`-এ `ignoreBuildErrors: true` সেট করা আছে), তাই সেখানে orphaned-identifier regression (#6625/#6909) CI-এর কাছে অদৃশ্য ছিল। একটি স্থির per-file/per-TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`-এর মতো একই stale-enforcement প্যাটার্ন)-এর সঙ্গে পার্থক্য নির্ণয় করে — baselined count-এর অতিরিক্ত শুধুমাত্র নতুন ত্রুটিগুলোই gate ব্যর্থ করে; কোনো পূর্ব-বিদ্যমান ত্রুটি ঠিক হলে `--update` দিয়ে ratchet down করুন।                                                                                                                                                                                                                                                                                             | হ্যাঁ                                       |
| `check:build-typecheck`           | `tsconfig.build.json`-এর ওপর সম্পূর্ণ-অ্যাপ production type check (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), যে surface-গুলো `typecheck:core`-এর 27-ফাইলের অনুমোদিত তালিকা এবং dashboard gate কভার করে না। `config/quality/build-typecheck-baseline.json`-এর সঙ্গে পার্থক্য নির্ণয় করে; প্রতি-(file, code) count নতুন বা বৃদ্ধি পেলে ব্যর্থ হয়, count কমলে আপনাকে ratchet করতে বলে। রানটিতে নতুন বা বৃদ্ধি পাওয়া কোনো pair থাকলে `--force-regressions` না দেওয়া পর্যন্ত `--update` প্রত্যাখ্যান করে, এবং কোনো file নতুন করে নীরব হয়ে গেলে `--force-nocheck` না দেওয়া পর্যন্ত প্রত্যাখ্যান করে; তাই green পাওয়ার জন্য baseline বিস্তৃত করা এবং স্থায়ী silence অনুমোদন করা দুটি পৃথক, ইচ্ছাকৃত কাজ। সাধারণ `--force` প্রত্যাখ্যাত হয়। এছাড়াও `config/quality/ts-nocheck-baseline.json`-এর বিরুদ্ধে build scope-এ `@ts-nocheck` স্ক্যান করে, কারণ এটি ব্যবহারকারী কোনো file মোটেও কোনো diagnostic রিপোর্ট করে না এবং অন্যথায় প্রতিটি gate-এর কাছেই অদৃশ্য থাকবে। | হ্যাঁ                                       |

#### দুটি typecheck program ভিন্নভাবে উত্তর দেয়

`typecheck:core` এবং `check:build-typecheck` ভিন্ন options-এর অধীনে ভিন্ন
program compile করে, এবং একই file একটিতে ত্রুটিমুক্ত হলেও অন্যটিতে ত্রুটিতে পূর্ণ
হতে পারে।

`tsconfig.build.json`-এ `"strict": false` সেট করা আছে, তাই `noImplicitAny` বন্ধ। Core
config আরও কঠোর options-সহ বাছাইকৃত 27-ফাইলের অনুমোদিত তালিকা compile করে এবং প্রতিটি
entry-র import graph অনুসরণ করে, তাই build program-এ কখনও উপস্থিত হয় না এমন
file-ও সেখানে চেক হয়।

কোনো file typed কি না তা বিচার করার সময় এর ফলাফল গুরুত্বপূর্ণ: **`check:build-typecheck`-এর
অধীনে শূন্য diagnostic মানে শূন্য নয়**। 26টি file থেকে
`@ts-nocheck` সরিয়ে দেখা গেছে, build program-এ এর মধ্যে 23টি ত্রুটিমুক্ত; এদের
মধ্যে ষোলোটি strict program-এ প্রায় 120টি implicit-any ত্রুটি প্রকাশ করেছে। কোনো
file-কে ত্রুটিমুক্ত বলার আগে উভয়টিই পরীক্ষা করুন।

### Job: `quality-gate`

`lint`-এর পরে চলে (এটি lint job-এর ESLint report পড়ে), unit shard-গুলো এবং
`test-coverage`-এর সঙ্গে সমান্তরালে: এটি coverage-এর জন্য অপেক্ষা করে না।
ব্যর্থ হলে merge আটকে দেয়।

| স্ক্রিপ্ট                    | যাচাই করে                                                                                                                                                                        | ব্লকিং                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | `quality-metrics.json` তৈরি করে (lint job-এর রিপোর্ট থেকে ESLint warning/error গণনা, OpenAPI এবং i18n UI coverage; এই job-এ কোনো coverage রিপোর্ট নেই)                           | হ্যাঁ (ratchet-এর upstream) |
| `quality:ratchet`            | `quality-baseline.json`-এর `coverage.*` ছাড়া প্রতিটি metric-এ regression হয়নি (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)                               | হ্যাঁ                       |
| `check:duplication`          | Code duplication (jscpd@4) `quality-baseline.json`-এর baseline অতিক্রম করে না                                                                                                    | হ্যাঁ                       |
| `check:complexity`           | ফাইল-স্তরের cyclomatic complexity cap অতিক্রম করে না (core ESLint `complexity` + `max-lines-per-function`)                                                                       | হ্যাঁ                       |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — আলাদা ESLint pass; CI দুটিকে একত্র করে একক `check:complexity-ratchets` ধাপ হিসেবে চালায়                                | হ্যাঁ                       |
| `check:dead-code`            | অব্যবহৃত exports / files-এর ratchet (knip) baseline-এর তুলনায় regression করে না                                                                                                 | হ্যাঁ                       |
| `check:compression-budget`   | Compression benchmark budget — প্রতি-engine token-savings floor-এ regression হয় না                                                                                              | হ্যাঁ                       |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`)-এ regression হয় না; এটি মূলত `typecheck:noimplicit:core`-কে অন্তর্ভুক্ত করে                                                             | হ্যাঁ                       |
| `check:codeql-ratchet`       | Open CodeQL alert count-এ regression হয় না (`gh api` ব্যবহার করে পড়ে; token ছাড়া graceful-skip করে) — refresh cadence এবং manual trigger-এর জন্য নিচের "CodeQL ratchet" দেখুন | হ্যাঁ                       |
| `check:type-scale-ratchet`   | Kit type scale: `src/`-এর ভিতরে 12 px-এর কম sizes এবং `font-bold` কেবল কমতে পারে (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook-এও আছে                         | হ্যাঁ                       |

#### `test-coverage`-এ coverage ratchet চলে

`quality-baseline.json`-এর `coverage.*` metrics `quality-gate`-এ বিচার করা হয় না। `test-coverage` job ("Coverage") নিজেই সেগুলো বিচার করে, merged রিপোর্ট (`coverage/coverage-summary.json`) তৈরি করা ধাপের ঠিক পরেই:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` এমন metrics রাখে যাদের নাম prefix দিয়ে শুরু হয়, আর `--except <prefix>` বাকি সব metric রাখে (`scripts/quality/lib/metric-filter.mjs`)। `--only coverage.` ব্যবহার করলে collector coverage summary পড়ে এবং অন্য কিছু নয়: কোনো ESLint walk নয় এবং কোনো lint artifact নয়, তাই `test-coverage` `lint`-এর ওপর নির্ভর করে না।
- `test-coverage`-এর run কঠোর: এতে `--allow-missing` নেই, তাই রিপোর্টে না থাকা baseline-এর কোনো `coverage.*` metric job-টিকে ব্যর্থ করে। কোনো filter baseline metric নির্বাচন না করলে (prefix-এ typo হলে) শূন্য metric নিয়ে pass না করে exit 2 হয়।
- Baseline-এর প্রতিটি metric ঠিক দুটি job-এর একটির দ্বারা বিচার করা হয়; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline এবং `ci.yml` পড়ে, তারপর দুই slice overlap করলে বা কোনো metric বাদ পড়লে ব্যর্থ হয়।

এই বিভাজনের কারণ: আগে `quality-gate` শুধু coverage summary পড়ার জন্য `test-coverage` শেষ হওয়া পর্যন্ত অপেক্ষা করত, ফলে পুরো job-টি CI critical path-এর শেষে চলে যেত, এবং এর `--allow-missing` অনুপস্থিত coverage report-কে skipped coverage ratchet-এ পরিণত করত। এখন deterministic ratchet-গুলো unit shard বা coverage job—যেটি ঘটুক না কেন—সেখানেই চলে। Coverage regression হলে `test-coverage` job ("Coverage") ব্যর্থ হয়, আর "Quality Ratchet" নয়।

#### Unit coverage: প্রতি shard-এ merged

প্রতিটি `test-unit` shard নিজস্ব raw V8 coverage fold করে, আর `test-coverage` সিদ্ধান্ত নেওয়া রিপোর্টে 16টি ফলাফল fold করে। প্রতিটি event-এ (pull request, push, omni-queue candidate, `merge_group`, dispatch):

- প্রতিটি shard raw V8 coverage-সহ suite চালায়, সেটি seal করে (`prepare-v8-coverage.mjs pack`), sealed artifact-টি একটি আংশিক aggregate-এ fold করে (`prepare-v8-coverage.mjs merge-shard`, admission, verification এবং fold-এর জন্য `prepare` যে প্রক্রিয়া ব্যবহার করে), এবং `coverage-partial-<attempt>-<shard>` হিসেবে upload করে। যে sealed raw manifest থেকে partial তৈরি হয়েছে, partial-এ সেটিও থাকে (`pack-manifest.json`, byte for byte)। সফল shard অন্য কিছু upload করে না; ব্যর্থ shard এখনও raw files `failed-unit-coverage-<attempt>-<shard>` হিসেবে upload করে;
- `test-coverage` `select-v8-coverage.mjs <receipt> 16 partial` দিয়ে প্রতিটি shard-এর producer নির্বাচন করে (shard-এর সর্বশেষ attempt, সফল, যার packaging, merge এবং upload ধাপ সম্পন্ন: raw artifacts যে নিয়ম অনুসরণ করেছে, নিজস্ব receipt policy `v8-shard-partial-provenance-v1` অনুযায়ী), artifact id দিয়ে ওই 16টি partial download করে, সেগুলো fold করে (`prepare-v8-coverage.mjs combine`) এবং উপরের thresholds ও coverage ratchet-সহ c8 report তৈরি করে।

এটি ব্যর্থ হলে নিরাপদ অবস্থায় বন্ধ হয়। কোনো partial অনুপস্থিত হলে, অন্য attempt, run বা candidate-এর হলে, পরিবর্তিত হলে (এর packed বা raw hash), partial-এর নামে raw artifact হলে, receipt যেটি নির্বাচন করেছে সেটি না হলে, অন্যগুলোর তুলনায় ভিন্ন checkout root-এর অধীনে merge করা হলে, অথবা এটি যে sealed manifest বহন করে তার বাইরের raw inputs, bytes বা candidate sources উল্লেখ করলে `combine`, c8 চালানোর আগেই job থামিয়ে দেয়। `prepare` এবং `merge-shard` কোনো raw artifact-এর নামে থাকা partial প্রত্যাখ্যান করে, এবং প্রত্যাশিত প্রতিটি shard-কে instrumented coverage দিতে হয়। Sealed manifest-এর বিরুদ্ধে পরীক্ষা declarative: এটি প্রমাণ করে যে partial এবং এটি বহন করা manifest পরস্পরের সঙ্গে একমত, partial-টি ওই raw files থেকে তৈরি হয়েছিল তা নয়। তাই matching manifest দিয়ে আবার forge ও seal করা partial পাস করে, যেমন আগে forged raw artifact পাস করত। `tests/unit/build/v8-shard-partials.test.mjs` এবং `tests/unit/build/v8-partial-selection.test.mjs` প্রত্যাখ্যানগুলো নির্ধারণ করে;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow নির্ধারণ করে এবং এর ধাপগুলো end to end চালায়।

বাস্তব run-এ (46251359087 এবং 46277472990) পরিমাপ করে দেখা গেছে: একটি partial-এর আকার 25–29 MB, যেখানে shard-এর raw artifact-এর আকার ছিল 2.6–2.8 GB। একটি shard 40–70 s বেশি সময় নেয়: `merge-shard` 55–90 s সময় নেয় এবং এটি যে raw upload-কে প্রতিস্থাপন করেছে সেটি 15–26 s সময় নিত। merge অন্তর্ভুক্ত অবস্থায় পরিমাপ করা সবচেয়ে ধীর shard-টি 27.8 মিনিট নিয়েছে, যা `test-unit`-এর 35 মিনিটের limit-এর তুলনায় প্রায় 7 মিনিট কম (প্রতিটি event-এ)। Merge step-এর দুটি ceiling আছে, তাই hung merge হলে step ব্যর্থ হয় এবং shard তার raw files রেখেই দেয়: job-এর shell-এর ভেতরে command-টি `timeout --kill-after=30s 300`-এর অধীনে চলে, এবং step-এর 6-minute `timeout-minutes` runner agent-এর backstop হিসেবে বহাল থাকে। shard 3 of candidate b156 hang করার সময় agent-এর ceiling একাই কার্যকর হয়নি (job 142010779551, job limit-এর 30 মিনিট পরে বাতিল করা হয়েছিল)। প্রতিটি V8 isolate-এর জন্য এর heap 2048 MB: main thread এবং সর্বোচ্চ 4টি verification thread runner-এর 16 GB-এর মধ্যে থাকে, যেখানে প্রতিটির জন্য 8192 MB বরাদ্দ করলে মোট 40 GB লাগত। সময়টি `test-coverage`-এ ফিরে আসে: এটি আর raw artifacts download করে না (126–259 s; 21.8 GB-এর বদলে 211 MB partials), আগে runner disk খালি করে না (52–147 s; ওই step চলার আগে একটি hosted runner-এ 87 GB খালি ছিল), এবং raw fold-ও চালায় না, যার ফলে Merge + report + gate-এ 711–764 s লাগত; `combine` নিয়েছে 26–29 s।

**সংখ্যাগুলোতে একটি পরিবর্তন।** প্রতি-shard fold প্রতিটি function-এর প্রতিটি offset-এ execution count-এর ক্ষেত্রে প্রতিটি raw input-এর full fold-এর সঙ্গে একমত (ওই run-এ 87,079টি function তুলনা করা হয়েছে, একটিরও count ভিন্ন ছিল না), এবং statements, lines ও functions-এর ক্ষেত্রেও, যেগুলো অভিন্ন ছিল। কিন্তু সংলগ্ন range কীভাবে nested হবে, সে বিষয়ে এটি একমত নয়: merge library প্রতিটি ধাপে সমান count-এর সংলগ্ন range জোড়ে, তাই samples যে ক্রমে মিলিত হয় তার ওপর nesting নির্ভর করে, এবং c8 প্রতি range-এ একটি branch গণনা করে। ওই run-এ প্রতি-shard fold 1,360টি বেশি covered branch এবং মোট 1,359টি বেশি branch গণনা করেছে: 84.86% হয়েছে 84.93% (+0.07 point)। এটি method-এর এককালীন পরিবর্তন, noise নয়: full fold-এর একই inputs-এর ক্রম বদলালে 159টি raw file-এর sample-এ 10,838টির মধ্যে branch count সর্বোচ্চ 5টি বদলেছে। Coverage ratchet-এর অবস্থান এর কারণে বদলায় না: `coverage.branches` (baseline 65.08, direction up) কেবল drop হলে ব্যর্থ হয়, এবং `_policy.requireTighten` `false` থাকা অবস্থায় `--require-tighten` advisory (velocity phase)। Baseline release দ্বারা পুনরায় মাপা হয়, এই পরিবর্তনের দ্বারা নয়।

**Switch কীভাবে সিদ্ধান্ত নেওয়া হয়েছিল।** Switch-এর আগে pull request-এ full fold-এর পাশাপাশি per-shard merge shadow mode-এ চলত, এবং `scripts/ci/compare-v8-coverage-shadow.mjs` দুটিকে তুলনা করত (artifact `coverage-shadow-compare`, 14 দিন রাখা হতো)। এর `acceptable`-এর জন্য branch totals-কে measured order noise-এর (reference-এর 0.05%) মধ্যে থাকাও আবশ্যক ছিল, যা উপরের nesting difference-এর কারণে স্বভাবতই অতিক্রান্ত হয়। তাই switch-এর criterion হলো `equivalent`: একই inputs, scripts, functions এবং source maps, প্রতিটি offset-এ একই count, এবং statements, lines ও functions অভিন্ন। Full fold
(`prepare`, যখন কোনো kind-এর নাম দেওয়া না হয় তখনও `select-v8-coverage.mjs` যেটি serve করে) এবং comparison local use-এর জন্য রয়ে গেছে: একই sealed raw artifacts দু’ভাবে fold করে তুলনা করুন।

**পরিচিত সীমা।** একটি partial কোনো transform evidence বহন করে না, তাই `combine` একটি source-এর এক shard-এর layout অন্য shard-এ project করতে পারে না: এটি শুরুতেই ভিন্ন checkout root-এর অধীনে merge করা partial প্রত্যাখ্যান করে (`partial-checkout-roots-differ`)। Hosted runner-গুলো একটি path-এর অধীনে checkout করে, তাই সেখানে shard-গুলোর মধ্যে কখনও পার্থক্য হয় না। যে repository variable একটি pull request-এর test shard-গুলোকে self-hosted slot-এ পাঠায় (2026-10-28 থেকে বন্ধ), সেটি shard-গুলোকে ভিন্ন path-এর অধীনে চালায়: চালু করা হলে, এমন প্রতিটি pull request-এর Coverage job ওই refusal-এর কারণে ব্যর্থ হবে, যতক্ষণ না partial-গুলো সেই evidence বহন করে (`docs/ops/RUNNER_BOX.md`)।

একটি case execution count পরিবর্তন করতে পারে বলে জানা আছে: function-level sample (কোনো block detail নেই) যা একটি count বহন করে। V8 block detail ছাড়া function কেবল তখনই report করে যখন সেটি কখনও run করেনি, এবং 171 হাজার বাস্তব function sample-এ count-সহ একটিও দেখা যায়নি; incremental merge এমন প্রথম দুটি sample-এর count ধরে রাখবে, তাই কোন sample আগে মিলিত হয় তার ওপর result নির্ভর করবে।

### Job: `quality-extended`

Job-level `continue-on-error` ছাড়া mixed job: `--ratchet` pass করা কোনো step `quality-baseline.json`-এর তুলনায় measured regression হলে job ব্যর্থ করে। কেবল `check:circular-deps` এবং scanner install step advisory (step-level `continue-on-error: true`)। External scanner-গুলো `gh release download` ব্যবহার করে install হয়; gitleaks অনুপস্থিত থাকলে `check:secrets` নিজে skip করে (exit 0), আর measurement অনুপস্থিত থাকলে `check:vuln-ratchet`, `check:workflows` এবং `check:openapi-breaking` নিরাপদ অবস্থায় বন্ধ হয়ে ব্যর্থ হয়।

| স্ক্রিপ্ট                | যাচাই করে                                                                                                                                                                                                                  | ব্লকিং                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:circular-deps`    | কোনো সার্কুলার ডিপেন্ডেন্সি নেই (dpdm)                                                                                                                                                                                     | **পরামর্শমূলক**                                 |
| `check:bundle-size`      | বান্ডেলের আকার নির্ধারিত সীমা অতিক্রম করে না; পরিমাপ করা সম্ভব না হলে সেটিও ব্যর্থ হিসেবে গণ্য হয়                                                                                                                         | **`--ratchet` সহ ব্লকিং**                       |
| `check:secrets`          | সিক্রেট স্ক্যানিং (gitleaks) — বাইনারি অনুপস্থিত হলে এড়িয়ে যায়                                                                                                                                                          | **`--ratchet` সহ ব্লকিং**                       |
| `check:vuln-ratchet`     | ডিপেন্ডেন্সির দুর্বলতাগুলো (osv-scanner) অবনতি ঘটায় না — পরিমাপ করা না হলে `--ratchet` INCOMPLETE হিসেবে ব্যর্থ হয় (exit 2)                                                                                              | **`--ratchet` সহ ব্লকিং**                       |
| `check:workflows`        | ওয়ার্কফ্লো লিন্ট (actionlint + zizmor); স্ক্যানার অনুপস্থিত/ত্রুটিপূর্ণ হলে, রিপোর্ট অবৈধ হলে বা ratchet baseline অনুপস্থিত হলে INCOMPLETE হিসেবে ব্যর্থ হয়। বৈধ ফলাফল নির্বাচিত strict/advisory/ratchet নীতি অনুসরণ করে | কার্যকর করা আবশ্যক; CI-তে zizmor ratchet ব্লকিং |
| `check:openapi-breaking` | পিন করা ইভেন্ট কমিটের বিপরীতে পাবলিক API কনট্র্যাক্ট (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); প্রয়োজনীয় পরিমাপ ব্যর্থ হলে নিরাপদভাবে ব্যর্থ হয়                           | **`--ratchet` সহ ব্লকিং**                       |

### জব: `docs-sync-strict`

`main` বা `release/**`-এ গৃহীত PR-এ ডকস বা কোড পরিবর্তন হলে এটি চলে। ব্যর্থ হলে মার্জ ব্লক করে।
`quality.yml`-এর `docs-gates` জবও ওই পরিবর্তনগুলোর জন্য `check:docs-all` চালায়।

| স্ক্রিপ্ট                      | যাচাই করে                                                                                                                                         | ব্লকিং                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `check:docs-all`               | নিচের ৬টি সাব-গেট ধারাবাহিকভাবে চালানো মেটা-গেট                                                                                                   | হ্যাঁ                             |
| ↳ `check:docs-sync`            | CHANGELOG এবং OpenAPI সংস্করণের সামঞ্জস্য, PR-এ রুট সম্পাদনা করা হলে কঠোর `llm.txt` মিরর, এবং রিলিজ মোডে সম্পূর্ণ মিরর যাচাই                      | হ্যাঁ                             |
| ↳ `check:docs-counts`          | গদ্যে থাকা সংখ্যা (প্রোভাইডার সংখ্যা, মাইগ্রেশন সংখ্যা ইত্যাদি)। দুটি মোড: ফিচার PR-এ `pr`, অন্যত্র `release` — নিচের "উদ্ভূত মান" দেখুন          | হ্যাঁ                             |
| ↳ `check:env-doc-sync`         | `.env.example`-এর প্রতিটি env var ডকসের একটি টেবিলে নথিবদ্ধ আছে এবং উল্টোটিও সত্য                                                                 | হ্যাঁ                             |
| ↳ `check:deprecated-versions`  | OmniRoute-কে স্পষ্টভাবে আরোপ করা সংস্করণগুলো ফ্ল্যাগ করে (3.6.x এবং তার আগেরগুলো)। তারিখ উপেক্ষা করে।                                             | শুধু `--strict` সহ                |
| ↳ `check:doc-links`            | ডকসে থাকা অভ্যন্তরীণ markdown লিংকগুলো প্রকৃত ফাইলে রেজলভ হয় (`[text]`/`(path)` ফর্ম)                                                            | হ্যাঁ                             |
| ↳ `check:fabricated-docs`      | ডকসে উল্লেখিত রুট, env var, CLI কমান্ড, হুকের নাম এবং ফাইল পাথ কোডবেসে বিদ্যমান। `--strict`-এর মাধ্যমে কঠোর গেট; ফ্ল্যাগ ছাড়া সফট-ফেল।           | CI-তে `--strict`-এর মাধ্যমে হ্যাঁ |
| `check:cli-i18n`               | CLI `t()` কীগুলো `bin/cli/locales/en.json`-এ বিদ্যমান (উভয় মোডে); শুধুমাত্র রিলিজ মোডে `en.json`-এর সঙ্গে pt-BR / zh-CN / zh-TW সমতা             | হ্যাঁ                             |
| `check:openapi-coverage`       | OpenAPI স্পেক প্রকৃত রুটগুলোর অন্তত ratchet করা নিম্নসীমা কভার করে                                                                                | হ্যাঁ                             |
| `check:openapi-security-tiers` | `openapi.yaml`-এর নিরাপত্তা স্তরের অ্যানোটেশনগুলো `routeGuard.ts`-এর শ্রেণিবিভাগের সঙ্গে সামঞ্জস্যপূর্ণ                                           | **পরামর্শমূলক**                   |
| `check:openapi-routes`         | `openapi.yaml`-এর প্রতিটি পাথ একটি প্রকৃত `route.ts`-এ রেজলভ হয় (অ্যান্টি-হ্যালুসিনেশন)                                                          | হ্যাঁ                             |
| `check:docs-symbols`           | `docs/**/*.md`-এর প্রতিটি `/api/...` রেফারেন্স একটি প্রকৃত `route.ts`-এ রেজলভ হয় (অ্যান্টি-হ্যালুসিনেশন)                                         | হ্যাঁ                             |
| `i18n translation drift`       | `.i18n-state.json`-এর বিপরীতে `docs/i18n/**` মিরর — PR-এ পরামর্শমূলক (মিররগুলো translation wave দ্বারা রিফ্রেশ করা হয়), push এবং nightly-তে কঠোর | PR-এ **পরামর্শমূলক**              |

#### অনুবাদ মিররগুলো ডেরাইভড ফাইল (PR মোড বনাম রিলিজ মোড)

অনুবাদ তরঙ্গ (`docs/i18n-*` / `chore/i18n-*`, যার মধ্যে নির্ধারিত
`i18n-mirror-refresh.yml`-ও রয়েছে) এবং রিলিজ রিফ্রেশ অনূদিত মিরর ও `.i18n-state.json` পুনর্লিখন করে।
রুট `llm.txt` পরিবর্তনকারী ফিচার PR-গুলো এর যান্ত্রিক কপিগুলোও কমিট করে। মিরর গেটগুলো
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, তারপর Actions ইভেন্ট—এই ক্রমে
`scripts/check/lib/gateMode.mjs`-এর মাধ্যমে তাদের মোড নির্ধারণ করে। লোকাল রান ডিফল্টভাবে `release`।

- `check:docs-sync` রিলিজ মোডে প্রতিটি চেক চালায়। PR মোডে package.json/OpenAPI
  সংস্করণ, রুট CHANGELOG-এর শিরোনাম এবং অপ্রচলিত ডকুমেন্ট পরীক্ষা করা হয়। `config/quality/derived-paths/*.json`-এ অনুবাদ
  লেখক হিসেবে ঘোষিত হেড শাখা উভয় মিরর চেক কঠোরভাবে চালায়। যে PR `llm.txt` বা এর কপিগুলো
  সম্পাদনা করে, সেটি কঠোর `llm.txt` চেক চালায়; আর যে PR অনূদিত CHANGELOG
  মিরর সম্পাদনা করে, সেটি কঠোর CHANGELOG চেক চালায়। উভয় ডকস জবই diff base হিসেবে Actions PR
  merge commit-এর প্রথম parent ব্যবহার করে। কোনো PR রুট `llm.txt` পরিবর্তন করলে
  `node scripts/i18n/sync-llm-mirrors.mjs` চালিয়ে রুট পরিবর্তনের সঙ্গে এর আউটপুট কমিট করুন। অন্যান্য
  PR-এর ক্ষেত্রে, প্রতিটি মিরর উপস্থিত থাকলে consistency check উত্তরাধিকারসূত্রে পাওয়া
  `llm.txt` drift গ্রহণ করে, এর `---` separator বজায় রাখে এবং রুটের body অথবা অধিকাংশ মিররে
  অভিন্ন body—এ দুটির যেকোনো একটি বহন করে।
- `check:pr-derived-paths` রুট `llm.txt` পরিবর্তনের পাশে এই যান্ত্রিক কপিগুলো অনুমোদন করে, যদি
  কমিট করা কপিগুলো base সংস্করণ থেকে copier-এর আউটপুটের সঙ্গে মেলে, তাদের locale
  header-সহ। অন্যান্য অনুবাদ বিদ্যমান derived-family নিয়ম অনুসরণ করে।
- pre-commit hook `check-docs-sync.mjs --mode=pr` চালায়, কারণ সাধারণ লোকাল রান ডিফল্টভাবে
  release মোডে চলে; সেখানে base থেকে উত্তরাধিকারসূত্রে পাওয়া একটি পুরোনো মিরর পরবর্তী প্রতিটি কমিট
  আটকে দিত, যতক্ষণ না অনুবাদ তরঙ্গ চলে। Husky hook দ্বারা চালিত যেকোনো mode-aware gate-এর ক্ষেত্রেও
  একই নিয়ম প্রযোজ্য: hook `--mode=pr` পাস করবে এবং release-mode রান কঠোর ফলাফল দেবে।
- মিরর-সামগ্রী ইউনিট পরীক্ষা (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode প্রতিটি locale যাচাই করে। PR mode কেবল সেই মিররগুলো যাচাই করে, যেগুলো
  `.i18n-state.json` অনুযায়ী ইংরেজি source-এর সঙ্গে বর্তমান (সম্পূর্ণ ফাইলের hash, অথবা পরীক্ষায়
  pin করা section-এর recorded section hash), এবং কারণ উল্লেখ করে পুরোনোগুলো বাদ দেয়। `target_hash` provenance
  চেক উভয় মোডেই প্রতিটি locale-এর জন্য চলে। Freshness প্রতি `## ` section অনুযায়ী নির্ধারিত, unit
  `run-translation.mjs` hash করে; একটি দীর্ঘ section (এই ফাইলের gate inventory তার প্রায় অর্ধেক)
  বোঝায় যে এতে যেকোনো সম্পাদনা সংশ্লিষ্ট মিররগুলোকে পুরোনো করে দেয়, এবং পরবর্তী তরঙ্গ না আসা পর্যন্ত
  PR-mode assertion সেগুলো বাদ দেয়। ইংরেজি source-এ আর নেই এমন কোনো anchor পুরো ফাইলের
  তুলনায় fallback করে।
- `i18n translation drift` — PR-এ advisory, push, nightly এবং release cut-এ কঠোর; ফলে
  পুরোনো মিরর কোনো রিলিজে প্রকাশিত হতে পারে না।

`scripts/i18n/sync-llm-mirrors.mjs` (এটি `syncLlmMirrors()` হিসেবেও export করা হয়েছে, `--dry-run`-সহ)
যে PR-এ source পরিবর্তিত হয়, সেই PR-এ `llm.txt` মিররগুলো পুনর্লিখন করে। রিলিজ রিফ্রেশ,
অনুবাদ তরঙ্গ এবং নির্ধারিত `i18n-mirror-refresh.yml`-ও এটি চালায়। নির্ধারিত রিফ্রেশ dry run-এর মাধ্যমে
উত্তরাধিকারসূত্রে পাওয়া drift শনাক্ত করে এবং `check:docs-all`-এর আগে কপিগুলো sync করে।

`docs/diagrams/`-এর অধীনে থাকা বারোটি README SVG generated (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` সবগুলো পুনরায় generate করে)। প্রতিটির একটি byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) রয়েছে, যা release mode-এ কমিট করা ফাইল
পুরোনো হলে ব্যর্থ হয়; PR-এ `check:generated-artifacts` PR-এ সম্পাদিত SVG-কে মূল্যায়ন করে এবং base-এর
drift release refresh-এর জন্য রেখে দেয় (দেখুন [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — আর `check:docs-counts` তাদের `<text>` node থেকে canonical সংখ্যা পড়ে — যে কারণে
outlining ধাপটি প্রতিটি outlined string-কে ফাইলে অদৃশ্য `<text>` হিসেবে রেখে দেয়। SVG canonical-numbers চেক
`SVG_DIAGRAM_FILES`-এ তালিকাভুক্ত ফাইলগুলো পড়ে (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, পাশাপাশি `public/images/tier-flow-dark.svg` এবং `tier-flow-light.svg`;
free-forever, catalog-entry, recurring-pool এবং scoring-factors দাবিগুলো `promise-pillars.svg`,
`free-tier-budget.svg` এবং `strategies-grid.svg`-ও পড়ে। এই generator-গুলো যে সংখ্যা আঁকে (provider total, MCP tools,
routing strategies, free-forever providers, …), সেগুলো literal থেকে নয়, `scripts/docs/readmeFacts.mjs`-এর মাধ্যমে
facts snapshot `docs/reference/derived-facts.json` থেকে আসে; তাই যেকোনো শাখায় একটি diagram পুনরায় generate করলে
কমিট করা ফাইলই পুনরুৎপাদিত হয়। `free-tier-budget.svg` একই snapshot থেকে (`code.freeTierBudget`, facts probe-এ
record করা catalog summary) তার row আঁকে, তাই `FREE_MODEL_BUDGETS`-এ পরিবর্তন পরবর্তী refresh-এ card-এ পৌঁছায়,
CI-কে লাল না করে।

### Derived values: the `pr` and `release` gate modes

একটি feature PR কখনো তার base-এর অবস্থার ওপর নির্ভরশীল কোনো value লেখে না: provider, migration,
MCP-tool এবং strategy count, README SVG-এর সংখ্যা, facts snapshot। একটি ধাপ এগুলোর সব পুনর্গণনা করে,
`npm run release:refresh-derived` দিয়ে; এটি release এবং nightly
derived-refresh PR উভয়ই চালায়। তাই **রিলিজগুলোর মধ্যবর্তী সময়ে base ইচ্ছাকৃতভাবেই live code-এর তুলনায় পিছিয়ে থাকে**,
এবং কোনো gate বা test যদি tree-কে live code-এর সঙ্গে তুলনা করত, কোনো sibling provider যোগ করার পর প্রতিটি PR-এই
ব্যর্থ হতো। তাই derived value যাচাইকারী gate-গুলো দুটি মোডের একটিতে চলে, যা
`scripts/check/lib/gateMode.mjs` দ্বারা নির্ধারিত হয় (প্রথম মিল কার্যকর):

1. কমান্ড লাইনে `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` এনভায়রনমেন্ট ভেরিয়েবল (`pr` বা `release`);
3. GitHub Actions ইভেন্ট থেকে স্বয়ংক্রিয়ভাবে: `release/v*` নয় এমন head-সহ একটি
   `pull_request`, একটি `merge_group`, অথবা `omni-queue/**`-তে push → `pr`; অন্য সবকিছু (push, schedule,
   dispatch, রিলিজ PR `release/v* → main`, যেকোনো লোকাল রান) → `release`।

প্রতিটি মোডে `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) যেসব ক্ষেত্রে ব্যর্থ হয়:

| মোড       | ব্যর্থ হয়                                                                                                                                                                                                                                                                                                                                                                                                                                   | লাইভ তথ্য প্রয়োজন |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `release` | প্রতিটি চেক, tree থেকে সংগৃহীত তথ্যের সঙ্গে strict equality (gate-এর শুরু থেকেই চলে আসা আচরণ): কোনো পুরোনো count, version, coverage floor বা SVG number হলো একটি STRICT drift                                                                                                                                                                                                                                                                | হ্যাঁ              |
| `pr`      | শুধু পরিবর্তনটি যা করেছে, একই claim extractor ব্যবহার করে PR base-এর সঙ্গে diff করা: (1) সেই check ও file-এর জন্য base-এ বিদ্যমান ছিল না এমন একটি managed value (যেমন, "PR edited a managed number — restore the line to the base text"); (2) base-এ থাকা একটি required claim যা head-এ হারিয়ে গেছে। কোনো তথ্যের প্রয়োজন নেই এমন content invariant-গুলো release mode-এর মতোই চলে; release-only check-গুলো তালিকাভুক্ত ও এড়িয়ে যাওয়া হয় | না                 |

Agent-instruction ফাইলগুলোতে কোনো derived count নেই: `AGENTS.md`, `llm.txt` (এবং এর
`docs/i18n/*/llm.txt` কপিগুলো), bs `AGENTS.md` fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` এবং প্রতিটি `skills/*/SKILL.md` সোর্সের দিকে (উদাহরণস্বরূপ,
`src/shared/constants/routingStrategies.ts`-এ থাকা `ROUTING_STRATEGY_VALUES`) এবং
`npm run facts`-এর দিকে নির্দেশ করে। "No derived counts (agent-instruction file …)" invariant
উভয় মোডেই সেখানে কোনো count (providers, migrations, MCP tools এবং scopes,
routing strategies, scoring factors, mode packs) পাওয়া গেলে ব্যর্থ হয়, তাই release refresh-কে
কখনো instruction file পুনরায় লিখতে হয় না।

`pr` mode-এ writer branch-গুলো managed value সম্পাদনা করতে পারে: `chore/derived-*` (nightly refresh
PR), `release/v*`, এবং translation wave-গুলো `docs/i18n-*` ও `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`)। Queue batch (`merge_group`, Mergify draft,
`omni-queue/**`)-গুলো আবার যাচাই করা হয় না: gate ইতিমধ্যেই PR-গুলোকে একে একে যাচাই করেছে।

Exit code: `0` clean · `1` STRICT drift (অথবা `--strict` সহ soft drift) বা managed-value
violation · `2` infrastructure — code facts সংগ্রহ করা যায়নি (tsx probe ব্যর্থ হয়েছে বা
timeout হয়েছে; timeout হলো `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) অথবা CI-তে PR diff
base resolve করা যায়নি। Exit 2 কখনো documentation divergence নয়: job পুনরায় চালান অথবা
environment ঠিক করুন।

প্রতিটি মোড যেখানে চলে:

| কোথায়                                                                                       | মোড                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ফিচার PR — `ci.yml` জব `docs-sync-strict`, `quality.yml` ধাপ "Docs accuracy"                 | `pr` (স্বয়ংক্রিয়); জবটি বেসকে `BASE_SHA` হিসেবে পাঠায় এবং `fetch-depth: 2` দিয়ে চেকআউট করে                                                                                                         |
| `merge_group`, `omni-queue/**` প্রার্থী, মার্জ ট্রেনের সম্পূর্ণ গেট তালিকা                   | `pr`                                                                                                                                                                                                   |
| রিলিজ PR (`release/v* → main`), পুশ, নির্ধারিত ও ম্যানুয়াল রান                              | `release`                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                 | HARD আইটেমগুলো `OMNIROUTE_GATE_MODE=pr` দিয়ে চলে ("বেসটি কি সমস্যা তৈরি করেছে?"); DRIFT আইটেম `derived-refresh` `npm run release:refresh-derived -- --check` চালায় (কঠোর ভিউ, কখনও base-red খোলে না) |
| Release (`/generate-release` ধাপ 0a এবং 1; স্কিলের ওয়্যারিং আলাদা মালিক-অনুমোদিত পরিবর্তন)  | `npm run release:refresh-derived` ডেরাইভড ফাইলগুলো লেখে; এরপর রিলিজ PR-এর নিজস্ব চেকগুলো `release` মোডে চলে                                                                                            |
| `nightly-derived-refresh.yml` (দৈনিক, সর্বোচ্চ `release/vX.Y.Z`, release-freeze-এর সময় বাদ) | `npm run release:refresh-derived -- --profile=nightly`; পার্থক্য থাকলে `chore/derived-refresh` থেকে একটি PR খোলা রাখে; কখনও মার্জ করে না                                                               |

এর পেছনের কমান্ডগুলো:

- `npm run facts` প্রতিটি ডেরাইভড সংখ্যাকে JSON হিসেবে প্রিন্ট করে (`scripts/release/facts.mjs`)।
  `--key=code.mcpTools` একটি মান প্রিন্ট করে, `--snapshot` লাইভ ট্রির পরিবর্তে কমিট করা স্ন্যাপশট পড়ে। facts সংগ্রহ করা না গেলে এক্সিট 2।
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) একবারে ডেরাইভড
  ফাইলগুলো পুনর্গণনা করে, এই ক্রমে ( `--only=`-এর জন্য ধাপের আইডি): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (স্ন্যাপশট), `docker-pulls`, `numbers`
  (counts gate-এর পুনর্লিখন পরিকল্পনা ডকুমেন্টেশনে প্রয়োগ করে, তারপর তাদের
  `docs/i18n/` মিররে বহন করে), `readme-diagrams`, `skills` (জেনারেট করা `SKILL.md`), `e2e-timings` (ট্রি
  `syncE2eTimings` পাঠানো পর্যন্ত বাদ থাকে), `ui-keys` (`en.json` থেকে বাদ পড়া কীগুলো ছাঁটাই করে এবং
  `--rewritten-since=<ref>` — ডিফল্ট `origin/main` — দিয়ে শেষ রিলিজের পর পুনর্লিখিত
  ইংরেজি মানগুলোকে আবার কিউতে পাঠায়; একই রানেই পরিবেশে বা `.env`-এ কনফিগার করা ব্যাকএন্ড
  (`OMNIROUTE_TRANSLATION_*`, শুধু এই কীগুলো পড়া হয়) অথবা Google ইঞ্জিন দিয়ে মানগুলো অনুবাদ করা হয়।
  কোনো ব্যাকএন্ড না থাকলে এটি কখনও `__MISSING__` মার্কার লেখে না: রিলিজ প্রোফাইল ব্যর্থ হয়,
  nightly কীগুলো বাদ দেয়, এবং `--allow-untranslated` ইচ্ছাকৃতভাবে সেগুলো লেখে), `llm-mirrors` এবং `verify-generated`
  (লেখার পরে, release মোডে `check:generated-artifacts`
  এবং `check:agent-skills-sync` পাস করতেই হবে; `--check`-এ এবং `--only`
  এগুলো বাদ দিলে ধাপটি এড়িয়ে যায়; ব্যর্থ হলে এক্সিট 2)। `changelog`
  ধাপটি opt-in (`--with-changelog`, শুধু release প্রোফাইলে)। `--profile=nightly`
  কখনও কোনো সংস্করণ দাবি স্পর্শ করে না। `-- --check` দিয়ে এটি কিছু লেখে না এবং কোনো ফাইল
  পরিবর্তিত হওয়ার সম্ভাবনা থাকলে বা কোনো managed মানে ম্যানুয়াল সম্পাদনা প্রয়োজন হলে এক্সিট 1 দেয়
  (উভয়ই তালিকাভুক্ত করে); অবকাঠামোগত ব্যর্থতায় এক্সিট 2। `--json` ফলাফলটি JSON হিসেবে প্রিন্ট করে। `docker-pulls` ধাপটি
  Docker Hub-এ `diegosouzapw/omniroute` এবং `cheaperinference/omniroute`-এর পুলের সংখ্যা যোগ করে এবং
  ফরম্যাট করা ব্যাজটি `docs/badges/docker-pulls.json`-এ লেখে। `--check`-এ ধাপটি বাদ থাকে, এবং
  Docker Hub-এর অনুরোধ ব্যর্থ হলেও বিদ্যমান ব্যাজ ফাইল অক্ষত রেখে রিফ্রেশ চলতে থাকে।
- `docs/reference/derived-facts.json` হলো সর্বশেষ রিফ্রেশে ব্যবহৃত facts-এর স্ন্যাপশট। শুধু
  রিফ্রেশই এটি লেখে। README SVG জেনারেটরগুলো এটি পড়ে, এবং PR-সময়ের ইউনিট টেস্টগুলো
  লাইভ কোডের সঙ্গে নয়, এর সঙ্গে কমিট করা ডকুমেন্ট ও জেনারেট করা ফাইলের তুলনা করে। স্যুটের একমাত্র
  লাইভ তুলনাটি হলো `tests/unit/check-docs-counts-sync.test.ts`-এ "রিলিজ রিফ্রেশ চক্রটি সম্পূর্ণ করে":
  লাইভ facts দিয়ে, রিফ্রেশের পুনর্লিখন পরিকল্পনা মেমরিতে প্রয়োগ করলে এমন কোনো STRICT ড্রিফট থাকে না
  যা এটি রিপোর্ট করে না, এবং পুনরায় পরিকল্পনা করলে কোনো পরিবর্তন হয় না।

স্থানীয়ভাবে পুনরুৎপাদন করতে (স্থানীয় রান ডিফল্টভাবে `release` ব্যবহার করে):

```bash
npm run check:docs-counts                                       # release: কঠোর, লাইভ facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # একটি ফিচার PR-কে যে ভিত্তিতে বিচার করা হয়
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # রিলিজে যা পুনর্লিখিত হবে
```

সমাধানযোগ্য বেস না থাকলে (`BASE_SHA`/`BASE_REF` নেই, স্থানীয় `origin/release/v<version>` নেই) স্থানীয়
`pr` রান একটি সতর্কবার্তা প্রিন্ট করে এবং ব্যর্থ হওয়ার পরিবর্তে ডিফটি বাদ দেয়।

### জব: `i18n-ui-coverage`

| স্ক্রিপ্ট                         | যাচাই করে                                                                                                                                                                                                | ব্লকিং                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (ইনলাইন) | UI i18n কী কভারেজ ≥ 65%                                                                                                                                                                                  | হ্যাঁ (উভয় মোডে)         |
| `check:ui-icu`                    | প্রতিটি UI ক্যাটালগের প্রতিটি মেসেজ `IntlMessageFormat` দিয়ে কম্পাইল হয়                                                                                                                                | হ্যাঁ (উভয় মোডে)         |
| `check-ui-value-drift` (ইনলাইন)   | পুনর্লিখিত ইংরেজি **মান** কোনো পুরোনো অনুবাদ অবশিষ্ট রাখে না                                                                                                                                             | হ্যাঁ (শুধু release মোডে) |
| `check-new-key-coverage` (ইনলাইন) | একটি **নতুন** ইংরেজি কী প্রতিটি লোকেলে অনূদিত হয় — একটি `__MISSING__:` মার্কার প্রত্যাখ্যাত হয়                                                                                                         | হ্যাঁ (শুধু release মোডে) |
| `check-key-completeness` (ইনলাইন) | প্রতিটি UI ক্যাটালগ (এবং, `--catalog=cli` সহ, প্রতিটি CLI ক্যাটালগ) তার `en.json`-এর ঠিক একই কী সেট বহন করে; `pr` মোডে, PR যে ক্যাটালগ পরিবর্তন করেছে, মার্জ বেসে নিজের সেই ক্যাটালগের বিপরীতে যাচাই হয় | হ্যাঁ (উভয় মোডে)         |
| `check-translation-ratio`         | প্রতি লোকেলের প্রকৃত-অনুবাদ অনুপাত (ইংরেজির সঙ্গে অভিন্ন / প্লেসহোল্ডার / অনুপস্থিত অনুবাদ, allowlist-এর বাইরে) অবশ্যই `config/quality/i18n-translation-baseline.json` + slack অতিক্রম করবে না           | হ্যাঁ (শুধু release মোডে) |

`fetch-depth: 0` প্রয়োজন — value-drift গেটটি মার্জ বেসের বিপরীতে `en.json`-এর diff তৈরি করে।

**দুটি মোড (2026-11-13 থেকে)।** একটি feature PR `en.json` (এবং
`bin/cli/locales/en.json`)-এ কী যোগ করে বা পুনর্লিখন করে এবং অন্য কোনো লোকেল স্পর্শ করে না;
`check:pr-derived-paths` (`pr-test-policy` জব, `config/quality/derived-paths/translation.json`
family) এমন feature PR ব্যর্থ করে যা তা করে। অন্যান্য লোকেল প্রতি release-এ একবার
`release:refresh-derived` দ্বারা সম্পূর্ণ হয়, যা `scripts/i18n/sync-ui-keys.mjs`-এর
`syncUiKeys()` কল করে (অনুপস্থিত কী যোগ করে, বাদ পড়া কী ছাঁটাই করে, পুনর্লিখিত ইংরেজির
অনুবাদগুলোকে `rewrittenSinceRef` দিয়ে চিহ্নিত করে, অনুবাদ করে), অথবা একটি translation wave-এর
মাধ্যমে। গেটগুলো `scripts/check/lib/gateMode.mjs` থেকে মোড পড়ে: `pr` মোডে (feature PRs,
`merge_group`, `omni-queue/**`) উপরের release-mode গেটগুলো `SKIP reason=pr-mode` প্রিন্ট করে এবং
0 কোডে প্রস্থান করে; `release` মোডে (release PR, `main`-এ push, `workflow_dispatch`, local runs)
এগুলো আগের মতো কঠোর থাকে, এবং release PR-এ diff-aware গেটগুলো `BASE_REF=origin/main` পায়, ফলে
cycle-এ যোগ করা বা পুনর্লিখিত প্রতিটি কী তারা বিচার করে। `--mode=pr` দিয়ে স্থানীয়ভাবে
feature-PR verdict-এর preview দেখুন।

`pr` মোডে কোনো PR যদি এখনও locale catalog পরিবর্তন করে (translation wave, release refresh,
translation-only fix), তা এড়িয়ে যাওয়া হয় না: `check-key-completeness` মার্জ বেসে একই
ক্যাটালগের বিপরীতে পরিবর্তিত প্রতিটি ক্যাটালগকে বিচার করে (`scripts/i18n/lib/touched-catalogs.mjs`)
এবং নিম্নলিখিত ক্ষেত্রে ব্যর্থ হয়: ক্যাটালগটি হারানো কোনো কী, `en.json`-এ নেই এমন কোনো কী,
প্রকৃত অনুবাদ `__MISSING__:` মার্কারে বা ইংরেজি টেক্সটে পরিণত হওয়া, অথবা PR স্পর্শ না করা কোনো
ইংরেজি স্ট্রিংয়ের প্লেসহোল্ডার/ট্যাগ আর interpolate না করা কোনো মান। PR-এ নতুন কোনো ক্যাটালগকে
সম্পূর্ণ `en.json` কী সেট বহন করতে হবে। PR যে ক্যাটালগগুলো স্পর্শ করে, সেগুলোর ক্ষেত্রে ratio
এবং CLI-parity গেটগুলো যা দেখত, এটি তা কভার করে।

Locale-parity unit test-গুলো (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) একই মোড অনুসরণ করে `tests/_helpers/localeParityMode.ts`-এর মাধ্যমে:
`pr` মোডে তারা key-parity assertion এড়িয়ে যায় এবং মার্জ বেসের পর থেকে যেসব কী-এর ইংরেজি
পরিবর্তিত হয়েছে, সেগুলোর placeholder parity release refresh-এর জন্য ছেড়ে দেয় (unit-test job-এর
shallow checkout তা পড়তে না পারলে প্রতিটি কী)। এই helper-ই একমাত্র অনুমোদিত
mode-conditional skip:
`check:test-masking` `.skip(` এবং `{ skip: true }` গণনা করে, কিন্তু এটি ফেরত দেওয়া
computed `{ skip: "<reason>" }` গণনা করে না; তাই `tests/unit/locale-parity-mode.test.ts`
এটি ব্যবহার করতে অনুমোদিত test-গুলোর তালিকা নির্দিষ্ট করে — তালিকায় নতুন কিছু যোগ করা একটি
পর্যালোচিত edit।

#### `check-ui-value-drift` — পুরোনো-অনুবাদ গেট

অন্য গেটগুলো কাঠামোগতভাবে যে একমাত্র i18n regression দেখতে পারে না, সেটি শনাক্ত করে: একটি
ইংরেজি মান পুনর্লিখিত হয় এবং _আগের_ ইংরেজি থেকে উদ্ভূত অনুবাদগুলো পিছনে পড়ে থাকে, ফলে
অ-ইংরেজি ব্যবহারকারীরা আত্মবিশ্বাস জাগানো, কিন্তু এখন ভুল copy পড়তে থাকেন।

এটি বাস্তবে চালু হয়েছে। Antigravity login helper যুক্ত হওয়ার সময়
`oauthModal.googleOAuthWarning` পুনর্লিখিত হয়েছিল (#5203); **43টির মধ্যে 39টি লোকেল**
operator-দের বলার মতো টেক্সট রেখে দিয়েছিল যে "full URL কপি করে নিচে paste করুন" — এমন একটি
flow যা ওই provider-এর জন্য সম্পূর্ণ করা সম্ভব নয়। #8463 পর্যন্ত এটি নজরে আসেনি, কারণ:

- `sync-ui-keys` কেবল **অনুপস্থিত** কী backfill করে, কখনও **পুরোনো** কী নয়;
- `check-ui-keys-coverage` কী _উপস্থিতি_ গণনা করে, তাই পুরোনো অনুবাদও covered হিসেবে স্কোর করে;
- `check-translation-drift` `docs/i18n/<locale>/**.md` documentation mirror ট্র্যাক করে —
  এটি কখনও `src/i18n/messages/*.json` পড়ে না। এটি `docs-sync-strict` job-এ চলে: PR-এ advisory,
  push এবং nightly-তে strict; translation wave mirror-গুলো refresh করে, feature PR-কে নয়।

**বেসলাইনের ওপর নির্ভরশীল নয়, ডিফট-সচেতন।** এটি merge base-এর `en.json`-কে working tree-এর
সঙ্গে তুলনা করে; যেসব কীর English value পরিবর্তিত হয়েছে, সেসবের জন্য যে locale-এ এখনও
অপরিবর্তিত translation রয়েছে, সেটি stale হিসেবে গণ্য হয়। এটি ইচ্ছাকৃতভাবে **পূর্ব-বিদ্যমান
দায় জমাট রাখে** — একটি diff থেকে দীর্ঘদিনের কোনো translation কোন পুরোনো English value
থেকে এসেছে তা জানা যায় না, তাই gate কেবল বর্তমান পরিবর্তনটি যা স্পর্শ করে তা-ই বিচার করে।
বিকল্পটি (প্রতি-কীর hash baseline) প্রায় ৬০০ KB-এর একটি generated file তৈরি করবে, যা
বিদ্যমান বৃহত্তম baseline-এর ৩ গুণ এবং প্রতিটি i18n PR-এ পরিবর্তিত হবে।

এটি পূরণ করার দুটি উপায়:

1. প্রভাবিত translation আপডেট করুন, অথবা
2. সেগুলোকে `__MISSING__:<new english>` হিসেবে সেট করুন — runtime তখন সংশোধিত English
   পরিবেশন করবে (`src/i18n/request.ts::deepMergeFallback`, #7258) এবং key-টি translation-এর
   জন্য queue-তে যাবে।

যদি string-এর **অর্থ** পরিবর্তিত হয়ে থাকে, **key-এর নাম পরিবর্তন করাই** পছন্দনীয়:
নতুন key কোনো stale translation উত্তরাধিকারসূত্রে পেতে পারে না। #8463-এ এই pattern-টিই
ব্যবহার করা হয়েছিল।

```bash
npm run i18n:check-value-drift          # strict (CI-তে যা চলে)
npm run i18n:check-value-drift:warn     # শুধু রিপোর্ট করে
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Base catalog পড়া না গেলে (base ref ছাড়া shallow clone) `SKIP reason=base-unresolved` সহ
0 exit করে, যা `check-openapi-breaking`-এর আচরণের অনুরূপ। শুধু release mode-এ: feature PR
English value rewrite করে সেখানেই থামে; release refresh তার রেখে যাওয়া translation-গুলো
চিহ্নিত করে (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, একই
`findStaleTranslations`)।

### Job: `i18n`

সম্পূর্ণ i18n validation matrix (প্রতি locale-এর জন্য একটি job)। পুরো job-টি advisory।

| Script                          | কী যাচাই করে                          | Blocking                                            |
| ------------------------------- | ------------------------------------- | --------------------------------------------------- |
| `validate_translation.py quick` | প্রতি locale-এ translation সম্পূর্ণতা | **Advisory** (`continue-on-error: true` পুরো job-এ) |

### Job: `pr-test-policy`

শুধু pull request-এ চলে।

| Script                 | কী যাচাই করে                                                                                                                                 | Blocking |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, অথবা `bin/`-এ production code পরিবর্তন করা PR-এ test যোগ বা আপডেট করা হয়েছে কি না (Hard Rule #8)          | Yes      |
| `check:test-masking`   | পরিবর্তিত test file-গুলো net assert count কমায় না বা `assert.ok(true)` tautology যোগ করে না                                                 | Yes      |
| `check:pr-evidence`    | পরিবর্তনের জন্য PR body-তে test/VPS evidence উল্লেখ করা হয়েছে কি না (PR prose-এ grep করে Hard Rule #18 কার্যকর করে — ভঙ্গুর, Backlog দেখুন) | Yes      |

### Job: `test-vitest`

`build`-এর পরে চলে। ব্যর্থ হলে merge আটকে দেয়।

| Suite            | কী যাচাই করে                                             | Blocking                                                                                                                     |
| ---------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | Yes                                                                                                                          |
| `test:vitest:ui` | UI component tests — vitest runner                       | **Blocking** — `vitest.config.ts`-এ পূর্ব-বিদ্যমান ব্যর্থতাগুলো স্পষ্টভাবে বাদ দেওয়া হয়েছে; নতুন ব্যর্থতায় job ব্যর্থ হবে |

### Job: `test-doc-pinned`

এমন pull request-এ চলে যাতে documents বা message catalogs পরিবর্তনকারী code নেই
(`code != 'true'` এবং `docs == 'true'` বা `i18n == 'true'`)। ব্যর্থ হলে merge আটকে দেয়
(admission condition `pr-without-code`, যা job-এর `if`-এর অনুরূপ)।

এমন PR unit, Vitest এবং integration job এড়িয়ে যায়, কিন্তু কিছু test কোনো document বা
catalog-কে file হিসেবে পড়ে (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`)। 2026-11-28 পর্যন্ত এগুলো কেবল omni-queue batch-এ চলত, যেখানে
কোনো docs PR-এর কারণে একটি test ব্যর্থ হলে পুরো batch red হয়ে যেত।

| Script                                        | কী করে                                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | পরিবর্তিত document বা catalog-এর নাম উল্লেখ করা, অথবা সেটি ধারণকারী directory উল্লেখ করা tracked test file-গুলোর তালিকা দেয়                      |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` থেকে পড়া `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` এবং `test:vitest:ui`-এর command ব্যবহার করে সেই তালিকা চালায় |

পরিবর্তিত file-গুলো pull request-এর merge commit থেকে পড়া হয়, merge-এর বিরুদ্ধে first parent
(`git diff --name-only --no-renames HEAD^1 HEAD`): base tip-এর ওপর PR-টি কী পরিবর্তন করেছে,
rename-এর উভয় path-সহ। Job কোনো event SHA-র নাম দেয় না এবং কিছু fetch করে না; checkout
two-parent merge না হলে এটি ব্যর্থ হয়।

একটি test কোনো file-কে path literal, import (relative, অথবা `@/` এবং
`@omniroute/open-sse/` alias-এর মাধ্যমে), অথবা interpolation-সহ এমন template দিয়ে নাম
উল্লেখ করতে পারে যার static directory গণনা করা হয় (`docs/i18n/${locale}/...` নামটি
`docs/i18n`-কে নির্দেশ করে)। এক স্তরের helper অনুসরণ করা হয়: `tests/` বা `scripts/`-এর
একটি non-test module যদি পরিবর্তিত file-টির নাম উল্লেখ করে, তাহলে সেটি import করা বা তার
path-টির নাম উল্লেখ করা প্রতিটি test pinned হয়। নির্বাচনটি test চালানোর দিকেই ঝুঁকে থাকে।
এই job-এর কোনো suite যে file সংগ্রহ করে না (একটি e2e spec, কোনো sub-package-এর test), তা
job summary-তে তালিকাভুক্ত হয় এবং চালানো হয় না।

একটি খালি নির্বাচন কোনো ইনস্টল করার আগেই কাজটি শেষ করে। diff-এ কোড থাকলে job এড়িয়ে যায়: unit, Vitest এবং integration job প্রতিটি test চালায়।

নির্বাচনটি এখনও যা দেখতে পারে না, তাই যা এখনও শুধু batch-এ চলে:

- দুই বা ততোধিক helper module-এর মাধ্যমে পৌঁছানো document (একটি helper-এর helper);
- এমন কোনো script দ্বারা পড়া document, যেটি test চালু করে কিন্তু script-এর path-কে literal হিসেবে উল্লেখ করে না, অথবা `src/` বা `open-sse/`-এর কোনো module দ্বারা, যেটি test import করে।

### Nightly workflows (scheduled, advisory)

এগুলো cron schedule (এবং `workflow_dispatch`)-এ চলে, কখনও PR-এ নয়। সবগুলোই advisory।

| Workflow               | Validates                                                                                                                                                         | Blocking     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | random seed + high run count সহ fast-check property test                                                                                                          | **Advisory** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                             | **Advisory** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probe (provider secret ছাড়া এড়িয়ে যায়)                                                                         | **Advisory** |
| `nightly-schemathesis` | `docs/openapi.yaml` ব্যবহার করে একটি live OmniRoute-এর বিরুদ্ধে OpenAPI contract fuzzing (schemathesis) — spec violation / unhandled 500s শনাক্ত করে (Fase 8 B.4) | **Advisory** |
| `nightly-mutation`     | fast unit lane জুড়ে Stryker mutation-testing score — surviving mutant দুর্বল assert শনাক্ত করে                                                                   | **Advisory** |
| `nightly-compat`       | সমর্থিত `engines.node` range জুড়ে Node engine compatibility matrix                                                                                               | **Advisory** |

Performance baseline (heap, TTFB, build time) রেকর্ড করা হয়, gate করা হয় না: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) দেখুন (`npm run perf:lts-baseline`)।

---

## বেগ ফেজ (2026-08-30 → v4.0 LTS): প্রতিটি বেসলাইন 20% দ্বারা শিথিল

মালিকের সিদ্ধান্ত (2026-08-30): v4.0 মডুলারাইজেশন পর্যন্ত, শিপিং গতি ঋণের লাইন ধরে রাখার চেয়ে বেশি গুরুত্বপূর্ণ। প্রতিটি** সংখ্যাসূচক** র্যাচেট বেসলাইন একটি নিরীক্ষণযোগ্য পাসে 20% দ্বারা শিথিল করা হয়েছিল, এবং ফেজটি `config/quality/quality-baseline.json` তে ঘোষণা করা হয়েছে:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| কি পরিবর্তন                                                                                                                                                                | যেখানে                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — নিম্ন-ই-ভাল-উন্নত গণনা × 1.2, উচ্চ-এ-ভাল শতাংশ ÷ 1.2 (কভারেজ ফ্লোর 60 রাখা হয়েছে, `eslintErrors` থাকে 0, `eslintWarnings` 0 → হিমায়িত দমন গণনার 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` নোট প্রতিটি → পরে তালিকা করে)                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                           | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, প্রতি `frozen[*]` / `testFrozen[*]` লাইন ক্যাপ × 1.2                                                                                                     | `file-size-baseline.json`                                                                              |
| প্রতি-ফাইল / প্রতি-টিএস-কোড গণনা × 1.2                                                                                                                                     | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                        | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` উপদেষ্টা হয়ে ওঠে যখন `_policy.requireTighten === false`                                                                                               | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| রাত্রিকালীন `bank-ratchet-shrinks` বিরতি (এটি পরিমাপ করা সঙ্কুচিত হবে এবং হেডরুমকে পূর্বাবস্থায় ফিরিয়ে আনবে)                                                             | `.github/workflows/nightly-release-green.yml`                                                          |

অনুমোদিত তালিকা (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) হল৷** না** বাজেট এবং স্পর্শ করা হয়নি. Pass/fail পলিসি গেটস (গোপন, SQL নিয়ম, docs/env চুক্তি, i18n প্যারিটি, ইউনিট পরীক্ষা) অপরিবর্তিত — একটি লাল পরীক্ষা এখনও একটি লাল পরীক্ষা।

**টুলিং**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — এক-শট শিথিলকরণ (`scripts/quality/relax-baselines.mjs`); একই নোট দিয়ে দুবার চালাতে অস্বীকার করে।
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — প্রতিটি সাংখ্যিক গেট পরিমাপ করে যেভাবে CI করে এবং বাকি হেডরুম প্রতি গেটে (`scripts/quality/baseline-headroom.mjs`) প্রিন্ট করে। রাত্রিকালীন `baseline-headroom` জব ওয়ার্কফ্লো রান সারাংশে টেবিলটি প্রকাশ করে এবং 90 দিনের জন্য ধরে রাখা `baseline-headroom-<run_id>` হিসাবে তার JSON/Markdown রিপোর্ট আপলোড করে। সতর্কতা এবং সমালোচনামূলক সারিগুলি তাদের ক্যাপের 10% এর মধ্যে বা ইতিমধ্যে এটির উপরে গেট সনাক্ত করে। বাজেটের খরচের জন্য প্রাথমিক সতর্কতা হিসাবে এই প্রতিবেদনগুলি পর্যালোচনা করুন; আপত্তিকর গেটের `_rebaseline_*` নোটগুলি পরিদর্শন করুন। চাকরি আর স্থায়ী সমস্যা তৈরি বা আপডেট করে না; #12149 আগের প্রতিবেদনের ইতিহাস সংরক্ষণ করে।

**2026-08-30 থেকে নতুন-কোড মোড (ক্লিন-এজ-ইউ-কোড) —, শুধুমাত্র PR ফাস্ট-পাথ**

`pull_request` ইভেন্টে `quality.yml` `--base-ref <PR base SHA>` থেকে `check:file-size`, `check:complexity-ratchets` এবং `check:dead-code` পাস করে। `check:complexity-ratchets` এবং `check:dead-code` জন্য গেটটি HEAD মার্জ-বেসের সাথে তুলনা করে** PR স্পর্শ করা ফাইলগুলিতে সীমাবদ্ধ** (`scripts/check/newCodeMode.mjs`: মার্জ-বেসটি একটি নিক্ষেপযোগ্য `git worktree` এ বাস্তবায়িত হয়, ESLint/knip সেখানে চালানো হয় এবং HEAD এ, প্রতি-ফাইলের সংখ্যা ভিন্ন হয়):

- **ব্লক করা** — PR ফাইলে cyclomatic/cognitive লঙ্ঘন বা মৃত রপ্তানি যোগ করেছে এটি পরিবর্তিত হয়েছে (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` লগে);
- **উপদেশ** — গ্লোবাল টোটাল বনাম হিমায়িত বেসলাইন। উত্তরাধিকারসূত্রে প্রাপ্ত ড্রিফ্ট কখনোই নির্দোষ PR লাল করে না; ড্রিফট রিলিজ মিলন এ পুনরায় হিমায়িত করা হয় এবং হেডরুম কাজ দ্বারা প্রেক্ষিত.

`check:file-size` তার নিজস্ব শর্তে বেস রেফ ব্যবহার করে (`scripts/check/check-file-size.mjs`, #8522): এটি গাছের প্রতিটি উত্স এবং পরীক্ষার ফাইল পরীক্ষা করে, `git show` দিয়ে PR বেসে প্রতিটির লাইন গণনা পড়ে এবং একটি ফাইল শুধুমাত্র তখনই ব্যর্থ হয় যখন এটি তার বেসলাইন সিলিং (`frozen` / `testFrozen` `cap` `testCap` লাইনের বাইরে) এবং ফাইলের বেস লাইনের বাইরে চলে যায়। আকার একটি ফাইল যা ইতিমধ্যে ভিত্তির উপর প্রবাহিত হয়েছে তাই কখনও একটি নির্দোষ PR লাল করে না।

`check:boundary:ratchet` তার একক সংখ্যার জন্য একই নিয়ম প্রয়োগ করে (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR ইভেন্টে `quality.yml` ফাস্ট-গেট এবং `ci.yml` lint জব উভয়ই PR বেস SHA পাস করে, বেস কমিট একটি `git archive` রপ্তানি থেকে পরিমাপ করা হয়, এবং PR শুধুমাত্র তখনই ব্যর্থ হয় যখন এর `open-sse → src` প্রান্ত গণনা `metrics.boundaryOpenSseToSrc` এর বৃহৎ সংখ্যার উপর নির্ভর করে। ছাদের উপরে বেস ড্রিফ্ট রিপোর্ট করা হয়েছে (`base drift herdado`) কিন্তু কখনোই একটি নির্দোষ PR লাল করে না; push → main পরম সিলিং রাখে, এবং একটি অমীমাংসিত ভিত্তি SHA একটি সতর্কতা সহ এটিতে ফিরে আসে। আপেক্ষিক ব্যর্থতার ক্ষেত্রে, গেটটি রায়ের আগে `[boundary] new edge: <from> → <to>` হিসাবে বেস থেকে অনুপস্থিত দশটি আমদানি প্রান্ত তালিকাভুক্ত করে এবং কতগুলি বাদ দেওয়া হয়েছে তা রিপোর্ট করে৷ GitHub অ্যাকশনে, প্রতিটি তালিকাভুক্ত প্রান্ত একটি ত্রুটি টীকাও তৈরি করে, যখন এটির পাথ 200-অক্ষরের প্রদর্শনের সীমার মধ্যে ফিট করে এবং কোন লিগ্যাসি `##[` ওয়ার্কফ্লো-কমান্ড মার্কার থাকে না তখন আমদানি করা ফাইলের সাথে লিঙ্ক করা হয়।

একজন ওমনি-কিউ প্রার্থী ( `omni-queue/**` এ একটি ধাক্কা, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) দেখুন) একটি টান অনুরোধের মতো একই আচরণ পায়: উভয় কর্মপ্রবাহ প্রার্থীর ভিত্তি (`needs.changes.outputs.candidateBase`) `--base-ref` হিসাবে পাস করে এবং `check:ts7-diagnostics-ratchet` এর বিরুদ্ধেও চলে। দুটি নতুন-কোড গেটের জন্য তুলনামূলক ভিত্তি হল যে SHA নিজেই, শীর্ষ মার্জ কমিটের প্রথম প্যারেন্ট নয়, তাই ব্যাচের প্রতিটি পুল অনুরোধ বিচার করা হয়।

`workflow_dispatch` রান, রিলিজ-গ্রিন সুইপ এবং রাতের হেডরুম কাজের কোন PR বেস নেই এবং পরম (গ্লোবাল) তুলনা রাখুন। কভারেজ, ডুপ্লিকেশন এবং টাইপ-কভারেজ আপাতত বিশ্বব্যাপী থাকবে (তাদের সরঞ্জামগুলি সস্তায় প্রতি-ফাইলের পার্থক্য তৈরি করে না) একই চিকিত্সার জন্য — প্রার্থীরা।

**v4.0-এ ফেজ বন্ধ করা হচ্ছে (LTS = আগের চেয়ে শক্ত, "স্বাভাবিক অবস্থায় ফিরে" নয়)**

1. বিশুদ্ধ `release/v4.0.0` টিপে: রেকর্ডের জন্য `npm run quality:headroom --json`, তারপর `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, প্রতিটি টাইপচেক গেটের `--update` — প্রতিটি বেসলাইন পরিমাপ করা মানতে নেমে যায়।
2. `quality-baseline.json` থেকে `_policy` মুছুন (পুনরায় অস্ত্র `--require-tighten` এবং রাতের ব্যাঙ্কিং), `check-openapi-coverage.mjs` এ `THRESHOLD = 36` (বা উচ্চতর) পুনরুদ্ধার করুন।
3. যেখানে মডুলারাইজেশন অর্থ প্রদান করেছে তা পরিমাপের বাইরে শক্ত করুন: ফাইলের আকার `cap` 1000 (বা 800), কভারেজ ফ্লোর + 5, মডুলারাইজড প্যাকেজের জন্য মৃত রপ্তানি 0।

## র্যাচেট বেসলাইন (`quality-baseline.json`)

র্যাচেট ইঞ্জিন (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` পড়ে
এবং সদ্য সংগৃহীত `quality-metrics.json`-এর সঙ্গে তুলনা করে। কোনো মেট্রিক তার epsilon-এর
চেয়ে বেশি অবনতি হলে বিল্ড ব্যর্থ হয়। `ci.yml`-এ ইঞ্জিনটি বেসলাইনের পরস্পর-বিচ্ছিন্ন দুটি
স্লাইসে দুবার চলে: `test-coverage`-এ `--only coverage.` এবং `quality-gate`-এ
`--except coverage.` (দেখুন
[কভারেজ র্যাচেট `test-coverage`-এ চলে](#the-coverage-ratchet-runs-in-test-coverage))।

বর্তমানে ট্র্যাক করা মেট্রিকগুলো:

| মেট্রিক               | দিক    | অর্থ                                 |
| --------------------- | ------ | ------------------------------------ |
| `eslintWarnings`      | `down` | ESLint সতর্কতার সংখ্যা বাড়া যাবে না |
| `coverage.statements` | `up`   | স্টেটমেন্ট কভারেজ কমা যাবে না        |
| `coverage.lines`      | `up`   | লাইন কভারেজ কমা যাবে না              |
| `coverage.functions`  | `up`   | ফাংশন কভারেজ কমা যাবে না             |
| `coverage.branches`   | `up`   | ব্রাঞ্চ কভারেজ কমা যাবে না           |

প্রকৃত উন্নতির পর বেসলাইন আপডেট করতে:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` ফ্ল্যাগ বর্তমান পরিমাপ করা মানগুলো `quality-baseline.json`-এ লিখে। উন্নতি
ব্যাংক করা রিলিজ/নাইটলি কাজ, ফিচার PR-এর কাজ নয়: `--require-tighten`
(পর্ব 6A.5) কেবল রিলিজ মোডে (push, schedule, release PR, স্থানীয় রান)
ব্যাংক না-করা উন্নতিকে ব্যর্থ করে। ফিচার PR-এ (`pr` gate mode) এটি উন্নতিকে তথ্য হিসেবে
প্রিন্ট করে এবং পাস করে; উভয় মোডেই রিগ্রেশন ব্যর্থ হয়। velocity পর্বে এটি সর্বত্র
পরামর্শমূলক (`_policy.requireTighten: false`)। দেখুন
[জেনারেট করা ফাইল এবং রিলিজে লেখা derived baseline](#generated-files-and-derived-baselines-written-at-release)।

### CodeQL র্যাচেট: রিফ্রেশের সময়সূচি এবং ম্যানুয়াল ট্রিগার

**পরিধি।** একটি pull request-এ (`ci.yml` → `quality-gate` এবং
`quality.yml` → `lint-guard`-এ `CODEQL_RATCHET_SCOPE: auto`) গেটটি PR যে পরিবর্তন
আনছে তা যাচাই করে: PR-এর নিজস্ব বিশ্লেষণের খোলা CodeQL সতর্কতা
(`refs/pull/N/head`, head commit-এ), যেগুলোর সতর্কতা নম্বর base branch-এ খোলা নেই।
PR অন্তত একটি সতর্কতা আনলে এবং base count-এর সঙ্গে নতুন সতর্কতাগুলোর যোগফল
`metrics.codeqlAlerts.value` পেরোলে তবেই এটি ব্যর্থ হয়। এটি head-এর বিশ্লেষণের জন্য
`CODEQL_RATCHET_WAIT_SECONDS` (উভয় workflow-তেই 900; `--wait` এর ওপর অগ্রাধিকার পায়)
পর্যন্ত অপেক্ষা করে এবং প্রতি 60 সেকেন্ডে polling করে। 5xx হলে একবার পুনরায় চেষ্টা করা হয়।
কোনো বিশ্লেষণ না থাকলে, অথবা অন্য কোনো API ত্রুটি হলে, এটি নিচের release scope-এ ফিরে যায়
এবং লগে তা জানায়। Base ইতিমধ্যে ceiling-এর ওপরে থাকলে PR scope ব্যর্থ না করেই PR check-এ
একটি `::warning` annotation ("release over the CodeQL ceiling: N > M") প্রিন্ট করে।
স্থানীয়ভাবে একটি PR verdict পুনরুৎপাদন করুন:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`।

**Release scope কোথায় ব্লক করে।** Release scope default branch-এর খোলা সতর্কতাগুলো
ceiling-এর বিপরীতে গণনা করে। এটি কেবল `main`-এ push হলে ব্লক করে: `ci.yml` এবং
`quality.yml` কেবল `main` এবং `omni-queue/**`-এ push-এর সময় চলে, omni-queue candidate-এ
ধাপটি `continue-on-error`, এবং Release-Green এটিকে একটি DRIFT item হিসেবে রেকর্ড করে,
যা কখনো base-red খোলে না। তাই `main`-এর আগে release ceiling-এর ওপরে থাকলেও কিছু ব্লক হয়
না: 5-এর base-এ দুটি PR প্রত্যেকে একটি করে সতর্কতা যোগ করলেও দুটিই পাস করে, এবং release
কোনো red check ছাড়াই 7-এ পৌঁছায়; পরবর্তী PR-গুলোতে কেবল `::warning` থাকে। ঐচ্ছিকভাবে
চালু করা `validate-release-green.mjs --codeql-hard` (ডিফল্টে বন্ধ; মালিকের সিদ্ধান্ত)
ceiling-এর ওপরে পরিমাপ করা count-কে HARD করে, ফলে merge আটকে রাখে এমন base-red issue
খোলে। কোনো measurement বাদ পড়লে তা DRIFT থাকে। এটি
`nightly-release-green.yml`-এ চালু করতেও validation ধাপে `security-events: read` এবং
`GH_TOKEN` দরকার। এগুলো না থাকলে র্যাচেট এড়িয়ে যায় এবং item-এ "not
measured" জানায়।

Release scope **প্রতি PR-এ নয়, একটি schedule অনুযায়ী রিফ্রেশ করা repo state পড়ে।**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` জানায়
`state: configured`, `schedule: weekly`: এটি GitHub-এর default-setup scan, প্রতি-push
analysis নয়। এর ফল: সতর্কতা FIX করা কোনো PR merge হওয়ার পর release scope পরবর্তী
scheduled scan না চলা পর্যন্ত পুরোনো, বেশি count পড়তে থাকে। খোলা PR-গুলো PR scope-এ
বিচার করা হয়, তাই পুরোনো release count আর সেগুলোকে red করে না।

**ম্যানুয়াল রিফ্রেশ**: `gh workflow run codeql.yml --ref release/vX.Y.Z` বিশ্লেষণটি
আবার চালায় এবং কয়েক মিনিটের মধ্যে সতর্কতাগুলো পুনঃপ্রকাশ করে। আগে
`.github/workflows/codeql.yml` পড়ুন — এর header-এ ব্যাখ্যা করা আছে যে এটি শুধুমাত্র
`workflow_dispatch`, **কারণ এটি GitHub-এর "default setup"-এর সঙ্গে বিরোধ করে**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)।
`push`/`pull_request`/`schedule` trigger পুনরুদ্ধারের জন্য প্রথমে একটি **owner action
প্রয়োজন**: Settings → Code security → CodeQL: Default → Advanced। ওই switch ছাড়া
` schedule:` trigger যোগ করবেন না — এতে শুধু ব্যর্থ রান তৈরি হবে।

**Count কমার পর বেসলাইন tighten করুন** — `node scripts/check/check-codeql-ratchet.mjs
--update` নতুন পরিমাপ করা count-টি `quality-baseline.json` →
`metrics.codeqlAlerts.value`-এ লেখে, যাতে র্যাচেট নীরবে পুরোনো ceiling-এ ফিরে যাওয়া
রিগ্রেশন অনুমোদন না করে। কার্যকর উদাহরণ (2026-09-02/03): PR #12502 7টি প্রকৃত সতর্কতা
সংশোধন করেছে (13 → 6 measured open); PR #12530 মিলিয়ে frozen baseline 11 → 6
tighten করেছে; এরপর অবশিষ্ট 6টি প্রতি-alert justification সহ dismiss করে 0 open-এ নামানো
হয়েছে।

**Dismissal অপারেটরের সিদ্ধান্ত (Hard Rule #14)** — dismissal comment-এ technical
justification রেকর্ড না করে কখনো কোনো CodeQL সতর্কতা dismiss করবেন না: upstream-protocol
requirement হলে `won't fix`, test fixture হলে `used in tests`, এবং এমন sanitizer হলে
`false positive` যা CodeQL দেখতে পারে না (precedent:
`docs/security/ERROR_SANITIZATION.md`)।

---

## টেস্ট রিট্রাই নীতি (WS5.4, v3.8.49)

রিট্রাই প্রতি রানারের জন্য প্রযোজ্য, কখনোই বৈশ্বিকভাবে সব ক্ষেত্রে নয় — নির্বিচারে রিট্রাই করলে প্রকৃত রিগ্রেশন
অদৃশ্য ফ্লেকে পরিণত হয়:

| রানার            | নীতি                                                                                                                             | কারণ                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | শুধুমাত্র CI-তে `retries: 2`, সঙ্গে `trace: on-first-retry`                                                                      | ব্রাউজার/নেটওয়ার্কের সময় নির্ধারণ সত্যিই অনির্ধারিত; ট্রেসসহ যেকোনো রিট্রাই ফ্লেককে নির্ণয়যোগ্য আর্টিফ্যাক্টে পরিণত করে |
| Vitest           | কোনো বৈশ্বিক রিট্রাই নয়। প্রমাণিতভাবে-ফ্লেকি টেস্টে স্পষ্ট প্রতি-টেস্ট রিট্রাই ব্যবহার করা হয় (ডিফে দৃশ্যমান, PR-এ পর্যালোচিত) | কোয়ারেন্টাইন তালিকা রিপোজিটরিতে রাখা হয়, কখনোই অস্পষ্ট থাকে না                                                           |
| node:test (unit) | কখনোই রিট্রাই নয়                                                                                                                | ফ্লেকি ইউনিট টেস্ট টেস্টের একটি বাগ — এটি ঠিক করুন, পুনরায় চালাবেন না                                                     |

ফ্লেক টেলিমেট্রি (WS5.2/5.3) চালু হলে লক্ষ্যমাত্রার SLO: প্রতি টেস্টে ফ্লেকের হার <1%
("এখনই ঠিক করুন" সীমা), প্রতি পাইপলাইনে পাসের হার ≥95%। শিল্পক্ষেত্রের রেফারেন্স মান —
আমাদের নিজস্ব পরিমাপের ভিত্তিতে পুনঃসমন্বয় করুন।

## রিলিজ-স্তরের র্যাচেট ড্রিফট (WS5.5, v3.8.49)

যখন কোনো র্যাচেট (ফাইলের আকার, জটিলতা, eslint সতর্কতা) বিশুদ্ধ রিলিজ
টিপে রিগ্রেস করে — অর্থাৎ মার্জগুলোর সমন্বয় এটিকে রিগ্রেস করেছে, কিন্তু কোনো একক PR-এর
নিজস্ব ব্রাঞ্চে রিগ্রেশনটি পুনরুৎপাদিত হয় না — তখন সমাধানের দায়িত্ব **একবার, রিলিজ
ব্রাঞ্চে, রিলিজ ক্যাপ্টেনের**: এক্সট্রাকশন/রিফ্যাক্টরকে অগ্রাধিকার দিন; শুধু নথিভুক্ত
যৌক্তিকতার এন্ট্রিসহ পুনরায় বেসলাইন নির্ধারণ করুন। সমন্বয়জনিত ড্রিফট কখনোই কোনো অবদানকারীর PR-এর ওপর
চাপিয়ে দেবেন না এবং প্রতি-PR-এ কখনোই পুনরায় বেসলাইন নির্ধারণ করবেন না (এটি প্রকৃত রিগ্রেশন লুকিয়ে ফেলে)। প্রথমে পার্থক্য নির্ণয় করুন: আপনার PR-কে কারণ ধরে নেওয়ার আগে
একটি প্রোব ওয়ার্কট্রিতে বিশুদ্ধ টিপের বিপরীতে ব্যর্থতা পুনরুৎপাদন করুন।

## জেনারেট করা ফাইল এবং ডেরাইভড বেসলাইন (রিলিজের সময় লেখা হয়)

পরিকল্পনা 2026-11-13 ("ডেরাইভড সংখ্যা এবং টেক্সট শুধু রিলিজের সময় সমাধান করা হবে"): একটি ফিচার PR
**উৎস** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, স্কিল ক্যাটালগ, ফ্রি-টিয়ার ক্যাটালগ এবং
একটি নতুন e2e স্পেক — পরিবর্তন করে। এটি সেই উৎস থেকে গণনা করা ফাইলগুলো পুনরায় জেনারেট করে না এবং কোনো
পরিমাপ করা উন্নতিও বেসলাইনে সংরক্ষণ করে না। এই ফাইলগুলো একবার, রিলিজ রিফ্রেশ
(`release:refresh-derived`) অথবা একটি নাইটলি রিফ্রেশ PR দ্বারা পুনরায় লেখা হয়। এর আগে প্রতিটি সিবলিং
PR নিজস্ব পুনরায় জেনারেট করা কপি বহন করত এবং পরবর্তী মার্জের সঙ্গে সংঘাতে জড়াত (2026-11-13: 321টি
ওপেন PR-এর মধ্যে 30টি `PROVIDER_REFERENCE.md` পুনরায় লিখেছিল, 26–28টি README ডায়াগ্রাম পুনরায় লিখেছিল)।

**গার্ড।** `check:pr-derived-paths` (`pr-test-policy` জব) এমন একটি ফিচার PR ব্যর্থ করে যা
`config/quality/derived-paths/`-এর কোনো পরিবারের একটি ফাইল স্পর্শ করে:

| পরিবার      | ফাইল                                                                                                                                                                                                                                                 | যার দ্বারা পুনরায় লেখা হয়                                                                                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; বারোটি জেনারেট করা README SVG; `skills/*/references/**`; যেসব `SKILL.md` ফাইলে কোনো কাস্টম ব্লক নেই | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                    | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

রাইটার (`release/v*`, `chore/derived-*`, এবং বেসলাইনের জন্য `chore/bank-ratchet-*`) ছাড়প্রাপ্ত; একইভাবে
এমন একটি PR-ও ছাড়প্রাপ্ত যা কেবল একটি পরিবার এবং তার সহগামী ফাইলগুলো পরিবর্তন করে (`generated`-এর জন্য:
জেনারেটর স্ক্রিপ্ট, সেগুলোর টেস্ট, এজেন্ট-স্কিল ইনপুট — `src/shared/constants/agentSkills.ts`, হাতে লেখা
`skills/**` ডকুমেন্টেশন, `docs/openapi.yaml` — এবং `changelog.d/**`)। উদাহরণস্বরূপ, একটি হিরো লেআউট
পরিবর্তনের সঙ্গে তার পুনরায় জেনারেট করা SVG, অথবা এমন একটি স্কিল সংশোধন যার টেস্ট পুনরায় জেনারেট করা
`SKILL.md` ফাইলগুলো পড়ে। হাতে লেখা `<!-- skill:custom-start -->` ব্লকসহ একটি `SKILL.md` এই পরিবারের
অন্তর্ভুক্ত নয়: এর কাস্টম ব্লকটি একটি ফিচারের পাশে সম্পাদনাযোগ্য থাকে।

অরফ্যান পরিষ্কারকরণও পরিবারগুলোর ভিত্তিতে বিচার করা হয় না: মার্জ বেসে যদি সেই মিররটি থাকে এবং PR-এর
হেডে `<doc>` আর বিদ্যমান না থাকে, তবে একটি PR `docs/i18n/<locale>/<doc>` মুছে ফেলতে পারে, এবং
শুধু `sources` থেকে এমন ডকুমেন্ট বাদ দেওয়ার জন্য `.i18n-state.json` সম্পাদনা করতে পারে। গার্ড
`orphan-cleanup`-এর অধীনে ওই ফাইলগুলো তালিকাভুক্ত করে। কোনো ডকুমেন্ট এখনও বিদ্যমান থাকা অবস্থায়
তার মিরর মুছে ফেলা এখনও লঙ্ঘন হিসেবে গণ্য হবে: অন্য কোনো পাইপলাইন ওই অবস্থা ট্র্যাক করে না, এবং
`llm.txt` ও `CHANGELOG.md` মিররের নিজস্ব রাইটার রয়েছে।

**প্রতিটি গেট মোডে চেকগুলো** (`scripts/check/lib/gateMode.mjs`; সহায়ক
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                             | `pr` (feature PR, queue batch)                                                                                                                                                                                                  |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | প্রতিটি skill-কে generator-এর output-এর সমান হতে হবে                                                      | শুধুমাত্র যেসব skill-এর generated text (custom block-এর বাইরের) অথবা `references/` PR-এ সম্পাদনা করা হয়েছে; অন্যথায় `SKIP reason=pr-mode`                                                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | প্রতিটি SVG-কে তার generator-এর output-এর সমান হতে হবে; প্রতিটি spec-এর জন্য একটি timings entry থাকতে হবে | শুধুমাত্র PR-এ সম্পাদিত artifacts; বাকিগুলো `SKIP reason=pr-mode`; diff base না থাকলে → প্রতিটি artifact মূল্যায়ন করা হয় (fail-closed)                                                                                        |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | প্রতিটি SVG                                                                                               | base resolve হলে শুধুমাত্র PR-এ সম্পাদিত একটি SVG; `test-unit`-এর shallow PR checkout-এ কোনো base নেই, তাই সেখানে test `SKIP reason=base-unresolved` দিয়ে skip হয় এবং `check:generated-artifacts` comparison-এর দায়িত্ব নেয় |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | প্রতিটি spec-এর জন্য একটি entry থাকতে হবে                                                                 | SVG test-গুলোর মতো একই নিয়ম (একটি নতুন spec median weight নিয়ে চলে)                                                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                               | bank করা না থাকা improvement ব্যর্থ হয় (যদি না `_policy` হয়)                                            | improvement রিপোর্ট করা হয়, কখনো failure নয়; regression হলে এখনও ব্যর্থ হয়                                                                                                                                                   |

Release mode split-এর আগেও এই check-গুলোর যে verdict, exit code এবং message ছিল সেগুলোই বজায় রাখে; সর্বাধিক
একটি line যোগ হয়, যেখানে resolved mode-এর নাম থাকে (`[agent-skills-sync] mode=release (auto: local run)`)।
test-গুলো node:test-এর `{ skip: releaseOnlyUnlessTouched(...) }` option-এর মাধ্যমে skip হয়, যা
`check:test-masking` report-only block-এ তালিকাভুক্ত করে (এটি `.skip(` বা `{ skip: true }` কোনোটিই নয়, তাই
এটি hard skip হিসেবে গণ্য হয় না)। `check:generated-artifacts` যেখানে base resolve করা যায় সেখানে চলে:
job `lint` (`fetch-depth: 0`)-এ, `check:agent-skills-sync`-এর ঠিক পরে। Locally,
`npm run check:generated-artifacts -- --mode=pr` দেখায় PR-এ ওই step কী বিচার করে। `check:docs-counts`-এর
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate-এর অংশ এবং
ওই gate-এর নিজস্ব modes অনুসরণ করে।

ইচ্ছাকৃতভাবে কোনো family-তে নয়: মানুষের সিদ্ধান্ত নেওয়া policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) এবং এমন ceilings যা
feature PR-কে code-এর সঙ্গে একসাথে সম্পাদনা করতে হতে পারে (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — কোনো PR frozen violation ঠিক করলে
pre-commit ESLint run দ্বারা pruned হয়)। `src/i18n/routeNamespaces.generated.json`-ও generated, কিন্তু
feature PR-গুলোর মধ্যেই থাকে: app এটি run time-এ import করে, তাই এটি refresh না হওয়া পর্যন্ত অপেক্ষা করতে পারে না।

## র্যাচেট সংকোচন সঞ্চয় — নিম্নমুখী দিক (#8584)

র্যাচেটটি কেবল অর্ধেক স্বয়ংক্রিয়, আর সেটি ভুল অর্ধেক। কোনো সর্বোচ্চ সীমা **বাড়াতে**
দশ সেকেন্ডের একটি ম্যানুয়াল JSON সম্পাদনা লাগে এবং এটি ব্যর্থ PR আনব্লক করার দ্রুততম উপায়।
কোনো সীমা **কমাতে** কাউকে `--update` চালিয়ে ফলাফল কমিট করতে হয় — এবং
`bank-ratchet-shrinks` জবটি আসার আগে পর্যন্ত কোনো ওয়ার্কফ্লো এটি চালাত না। পরিমাপকৃত ফলাফল
(2026-07-25): 18টি ফ্রোজেন ফাইল ইতিমধ্যেই নতুন ফাইলের 800-লাইনের সীমায় বা তার নিচে, সবচেয়ে খারাপটি
132× (`src/shared/validation/schemas.ts`, 19 লাইনের জন্য 2,523 সীমা); প্রায় 37টি পুনঃবেসলাইন নোটজুড়ে
জটিলতার সর্বোচ্চ সীমা `1794 → 2169`-এ পৌঁছেছে, যেখানে কমেছে ঠিক একবার (−1);
এবং "পরবর্তী চক্রে `--update` দিয়ে কঠোর করুন" 31 বার লেখা হলেও মানা হয়েছে
একবার। যে সীমা তার কারণ হওয়া কোডের চেয়েও বেশি সময় টিকে থাকে, সেটি নীরবে প্রতিটি সম্পন্ন
বিভাজনকে পরবর্তীবার ফাইলটি সম্পাদনকারী ব্যক্তির জন্য বৃদ্ধির অনুমতিতে পরিণত করে।

`nightly-release-green.yml` → জব **`bank-ratchet-shrinks`** সেই চক্রটি সম্পূর্ণ করে:

|            |                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------ |
| চলে        | `schedule` (দিনে 3×) + `workflow_dispatch`-এ — ইচ্ছাকৃতভাবেই `push`-এ **নয়**                          |
| পরিমাপ করে | সর্বোচ্চ `release/vX.Y.Z`, `release-green`-এর মতো একই রেজোলিউশন + ইনজেকশন গার্ড                        |
| লেখে       | `check:file-size --update` এবং `check:complexity-ratchets --update` (দুটিই নকশাগতভাবে শুধু সংকোচনশীল)  |
| যাচাই করে  | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                               |
| সরবরাহ করে | রিলিজ ব্রাঞ্চের বিপরীতে সর্বদা-হালনাগাদ একটি PR — জোরপূর্বক হালনাগাদ করা হয়, কখনোই স্প্যাম করা হয় না |

প্রতি-পুশের বদলে ব্যাচে সঞ্চয় করা হয়, কারণ এর কোনো ল্যাটেন্সির প্রয়োজন নেই (8 ঘণ্টার মধ্যে
সংকোচন সঞ্চিত হলেই যথেষ্ট), অন্যদিকে প্রতি-মার্জ রান মার্জ ক্যাম্পেইনের সময় বারবার
PR ব্রাঞ্চ পুনর্নির্মাণ করত এবং প্রতিবার সম্পূর্ণ ESLint স্ক্যানের খরচ বহন করত। শনাক্তকরণ
`push`-এ (`release-green`) থাকে; শুধু সঞ্চয় ব্যাচে করা হয়।

### নিরাপত্তা যাচাইকারী

জবটি তত্ত্বাবধান ছাড়াই বেসলাইনগুলোতে লেখে, তাই `verify-ratchet-bank.mjs`-ই এটিকে
গ্রহণযোগ্য করে। এটি `HEAD`-এর বিপরীতে `--update`-পরবর্তী ট্রির ডিফ করে এবং প্রতিটি পরিবর্তন নিচের
কোনো একটি না হলে **কোনো কমিট তৈরি হওয়ার আগেই জবটি বাতিল করে** — কোনো PR খোলে না:

- কোনো `frozen` / `testFrozen` সংখ্যাসূচক এন্ট্রি **কমানো** বা **সরানো**
- `complexity-baseline.json` → `count` **কমানো**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **কমানো**

অন্য যেকোনো কিছু ব্যর্থ হয়: কোনো সংখ্যা বাড়ানো, এন্ট্রি যোগ করা, `cap`/`testCap` পরিবর্তন করা, অথবা
কোনো `_rebaseline_*` নোট মুছে ফেলা/পুনর্লিখন করা (এই নোটগুলো প্রতিটি সর্বোচ্চ সীমা কেন রয়েছে তার অডিট ট্রেইল
এবং ফাইল এন্ট্রিগুলোর মতো একই `frozen` অবজেক্টে সংরক্ষিত থাকে)।
যে বট সীমা বাড়াতে পারে, সেটি বর্তমান অবস্থার চেয়ে নিশ্চিতভাবেই খারাপ হবে। রিগ্রেশন
গার্ড: `tests/unit/verify-ratchet-bank.test.ts`।

জবটি কখনোই `release/*`-এ পুশ করে না — একজন মানুষ PR মার্জ করেন, তাই ভুল পরিমাপ
পর্যালোচনা ছাড়া অন্তর্ভুক্ত হতে পারে না।

## অনুমোদিত নীতি

প্রাক-বিদ্যমান লঙ্ঘনের ক্ষেত্রে ব্যর্থ হতে পারে না এমন প্রতিটি গেট একটি হিমায়িত অনুমোদিত তালিকা ব্যবহার করে (যেমন, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`)। নীতি হল:

**মূল কারণ ঠিক করুন; লঙ্ঘন পূর্ব-বিদ্যমান এবং একই PR তে ঠিক করা না গেলেই অনুমোদন তালিকা ব্যবহার করুন।**

অনুমতি তালিকায় একটি এন্ট্রি যোগ করার সময়:

1. যুক্তি সহ একটি মন্তব্য অন্তর্ভুক্ত করুন.
2. ট্র্যাকিং সমস্যা উল্লেখ করুন (যেমন, `// #3498 — Phase 2 feature, not yet implemented`)।
3. একই PR তে এন্ট্রিটি সরান যা লঙ্ঘন — একটি স্থির এন্ট্রি যা আর একটি সক্রিয় লঙ্ঘনকে দমন করে না তা নিজেই একটি ত্রুটি (6A.3 বাসি-প্রবর্তন একবার প্রয়োগ করা হলে অনাথ অনুমোদন তালিকাভুক্ত এন্ট্রির গেটটি ব্যর্থ হবে)৷

করবেন** না** পরীক্ষাগুলি দ্রুত পাস করার জন্য অনুমোদিত তালিকার এন্ট্রি যোগ করুন। একটি ক্রমবর্ধমান অনুমোদিত তালিকা সহ একটি সবুজ গেট মানের একটি মিথ্যা ধারণা।

### যখন একটি গেট আপনার PR উপর ব্যর্থ হয়

1. **গেট আউটপুট সাবধানে পড়ুন** — এটি আপনাকে বলে যে কোন ফাইল বা প্রতীকটি নিয়ম লঙ্ঘন করেছে।
2. **লঙ্ঘন ঠিক করুন** — বেশিরভাগ গেট হল ডিটারমিনিস্টিক ফাইল সিস্টেম চেক যা কোড সঠিক হওয়ার সাথে সাথে পাস করে।
3. **যদি লঙ্ঘন পূর্ব থেকে বিদ্যমান থাকে** (অর্থাৎ, আপনি এটি প্রবর্তন করেননি কিন্তু গেট এখন এটিকে কভার করে): একটি ন্যায্যতা মন্তব্য এবং একটি ট্র্যাকিং সমস্যা সহ একটি অনুমোদন তালিকা এন্ট্রি যোগ করুন।
4. **যদি গেট একটি র্যাচেট হয়** (কভারেজ, ESLint সতর্কতা, সদৃশতা, জটিলতা): আপনার পরিবর্তন মেট্রিককে আরও খারাপ করেছে। অন্তর্নিহিত সমস্যাটি ঠিক করুন, অথবা (কদাচিৎ) `npm run quality:ratchet -- --update` চালান যদি পরিবর্তনটি ইচ্ছাকৃত হয় এবং মেট্রিক অবক্ষয় — গ্রহণযোগ্য হয় তবে কেন PR বিবরণে নথিভুক্ত করুন।
5. **উপদেষ্টা গেট** (`continue-on-error: true`) হল তথ্যমূলক — তারা একত্রীকরণকে ব্লক করে না কিন্তু CI সারাংশে উপস্থিত হয়। যেভাবেই হোক তাদের ঠিক করুন।

---

## নতুন গেট যোগ করা

1. `scripts/check/check-<name>.mjs` (অথবা `.ts`) তৈরি করুন। নীতি-ভিত্তিক গেটগুলো 0/1 দিয়ে প্রস্থান করে।
   র্যাচেট-ধাঁচের গেটগুলো `collect-metrics.mjs`-এর মাধ্যমে `quality-metrics.json`-এ একটি মেট্রিক নির্গত করে।
2. `package.json`-এ `"check:<name>": "node scripts/check/check-<name>.mjs"` যোগ করুন।
3. উপযুক্ত জবের অধীনে `.github/workflows/ci.yml`-এ এটিকে সংযুক্ত করুন
   (নীতি → `lint` অথবা `docs-sync-strict`; র্যাচেট → `quality-gate`)।
4. এতে অনুমোদিত তালিকা থাকলে, `scripts/check/lib/allowlist.mjs` থেকে
   `reportStaleEntries()` প্রয়োগ করুন, যাতে অচল এন্ট্রিগুলো স্বয়ংক্রিয়ভাবে শনাক্ত হয়।
5. গেটটির শনাক্তকরণ লজিক কভার করে `tests/unit/build/`-এ একটি পরীক্ষা লিখুন।
6. এই নথিটি হালনাগাদ করুন (প্রাসঙ্গিক জব টেবিলে একটি সারি যোগ করুন)।

---

## এজেন্ট টুলিং: LSP-in-the-loop (ঐচ্ছিক)

CI গেটগুলোর পাশাপাশি, OmniRoute একটি **ঐচ্ছিক** `agent-lsp` স্ক্যাফোল্ড সরবরাহ করে
(একটি প্রকল্প-স্তরের `.mcp.json`, Fase 7 Task 15)। কোডিং এজেন্টগুলোর কাছে একটি TypeScript
ল্যাঙ্গুয়েজ সার্ভার উন্মুক্ত করতে `.mcp.json` তৈরি করুন, যাতে তারা কোড লেখার **আগেই** সিম্বল /
ডায়াগনস্টিক সমাধান করতে পারে—এটি `typecheck:core`-এর একটি কম্পাইল-বিফোর-ক্লেইম সহযোগী,
যা উৎসেই "উদ্ভাবিত সিম্বল" ত্রুটি কমায়। এটি ইচ্ছাকৃতভাবে স্বয়ংক্রিয়ভাবে লোড করা হয় না
(আপনিই MCP↔LSP ব্রিজ বেছে নেবেন এবং যাচাই করবেন); কোনো ত্রুটিপূর্ণ এন্ট্রি শুধু একটি
সংযোগ-ত্রুটি লগ করে এবং কখনোই সেশন ব্যাহত করে না।

---

## Rationalization Backlog (ROI review — পর্যায় ৯ তরঙ্গ ৩)

এই তালিকাটি 2026-06-17 তারিখে `ci.yml`-এর সঙ্গে মিলিয়ে দেখা হয়েছে (আগের সংস্করণে
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` অন্তর্ভুক্ত ছিল না)। মিলিয়ে নেওয়া সেটটির ROI
পর্যালোচনায় নিম্নলিখিত rationalization প্রার্থী শনাক্ত হয়েছে। **Merge-গুলো যান্ত্রিক CI
পরিবর্তন; flip/drop-গুলো অপারেটরের জন্য সংরক্ষিত নীতিগত সিদ্ধান্ত।** নিচের কিছুই এখনও
প্রয়োগ করা হয়নি।

**উপরের অংশে আরও নথিবদ্ধ নয়** (পরামর্শমূলক, কম signal): `docs-lint` job
(markdownlint + Vale, পুরো job-এ `continue-on-error`) এবং স্বতন্ত্র scanner workflow
`semgrep.yml` / `codeql.yml` / `scorecard.yml`। `semgrepFindings: 0` `quality-baseline.json`-এ
আছে, কিন্তু `ci.yml`-এ কোনো blocking ratchet-এর সঙ্গে সংযুক্ত নয় — metric-টি বর্তমানে
অনাথ অবস্থায় আছে।

### Merge / dedup (যান্ত্রিক, তুলনামূলক কম ঝুঁকি)

প্রতিটি প্রার্থীকে 2026-06-17 তারিখে সক্রিয় gate state-এর সঙ্গে যাচাই করা হয়েছে (বিশ্বাস করুন, তবে যাচাই করুন);
বেশ কয়েকটি "স্পষ্ট" merge-এর আড়ালে debt পাওয়া গেছে এবং সেগুলো **পরিষ্কার drop-in নয়**।

- **`check:docs-sync` দুবার চলে** — `lint` job-এ স্বতন্ত্রভাবে এবং আবার `check:docs-all`-এর ভিতরে (`docs-sync-strict`) ও husky pre-commit hook-এ। ✅ **সম্পন্ন** — স্বতন্ত্র `lint` invocation সরিয়ে দেওয়া হয়েছে।
- **CVE scanning** — ❌ **পরিষ্কার merge নয়।** `audit:deps` high ও critical advisory ব্লক করে (non-PR run-এ এবং dependency manifest পরিবর্তনকারী pull request-এ) এবং পাঁচটি lockfile জুড়ে অসম্পূর্ণ audit ব্লক করে। `check:vuln-ratchet` (osv) checked-in baseline-এর তুলনায় _regression_ হলে ব্যর্থ হয় এবং প্রয়োজনের সময় অনুপস্থিত measurement প্রত্যাখ্যান করে। নির্দিষ্ট npm severity threshold, স্বতন্ত্র package audit receipt এবং OSV baseline check বজায় রাখতে দুটিই রাখুন।

### Dependency advisory exceptions

`config/quality/dependency-audit-exceptions.json`-এ সেই advisory-গুলো রাখা আছে যেগুলো
`audit:deps` এবং `check:vuln-ratchet` কোনো fix আসা সম্ভব না হওয়া পর্যন্ত বাদ দেয়
(`scripts/lib/dependency-audit-exceptions.mjs`)।
একটি entry-তে fix-এর আগের একটি version-এর অধীনে থাকা একটি package, সেটি যে GHSA id-গুলো
আবৃত করে, যেসব dev parent সেটিকে require করতে পারবে, একটি `expiresAt`, একটি tracking issue
এবং কারণ উল্লেখ থাকে। একটি entry কেবল তখনই প্রযোজ্য যখন:

- ওই lockfile-এ fix-এর আগের package-এর প্রতিটি copy `dev: true` এবং কেবল তালিকাভুক্ত dev parent-দের দ্বারাই required (কোনো production path থাকলে gate ব্যর্থ হবে);
- advisory-টি তালিকাভুক্ত এবং critical নয় (নতুন বা critical advisory এখনও ব্লক করবে);
- এটি মেয়াদোত্তীর্ণ হয়নি এবং `retireWhenLatest`-এর সর্বশেষ release-গুলো এখনও fixed major-এর ওপর নির্ভর করে না।

কোনো entry যোগ বা বাড়ানো মালিকের সিদ্ধান্ত। বর্তমান entry: 8.0.0-এর নিচে `tar` (#21921)।

- **Cycle detection** — ✅ **সম্পন্ন** (#15159 G-01/G-02)। আগের লেখায় `check:cycles`-কে "green, curated" gate বলা হয়েছিল এবং এটিকে blocking রাখার কারণ হিসেবে বলা হয়েছিল যে `check:circular-deps` (dpdm) 91টি cycle report করেছে। সেই green ছিল একটি **false green**: `check:cycles` 5টি subdirectory (450টি file) scan করত, কেবল static `import|export … from` match করত এবং প্রতিটি `@/` ও `@omniroute/open-sse/` specifier বাদ দিত, ফলে repo-তে প্রাধান্য পাওয়া dynamic-import + alias cycle-গুলো এটি দেখতে পারত না। সংশোধন করা হয়েছে: gate এখন `src` + `open-sse` (5023টি file) পরিদর্শন করে, TypeScript AST থেকে specifier সংগ্রহ করে (তাই `import("…")` গণনা হয় এবং type-position `typeof import("…")` হয় না) এবং tsconfig `paths` resolve করে। এটি 0 নয়, **14**টি cycle খুঁজে পায়। Gate PR-এ আগে থেকেই থাকা 14টি cycle ঠিক করা সম্ভব নয় বলে `check:cycles` এখন একটি **ratchet** (`--ratchet`, `quality-baseline.json`-এ ceiling `metrics.cycles.value = 14`, `direction: down`) — এটি যেকোনো _regression_ ব্লক করে এবং count কেবল কমতে পারে। CI `npm run check:cycles:ratchet` চালায়। Burn-down **A-01**-এর সঙ্গে চলবে। `check:circular-deps` (dpdm) আরও বিস্তৃত second opinion হিসেবে advisory থাকবে।
- **Complexity** — ✅ **সম্পন্ন** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): একটি ESLint walk, ruleId অনুযায়ী count করে, তাই cyclomatic+max-lines এবং cognitive baseline স্বাধীন থাকে; পৃথক `check:complexity` / `check:cognitive-complexity` স্থানীয় `--update`-এর জন্য থাকবে।
- **`/api` anti-hallucination** — ✅ **সম্পন্ন** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`-এর একটি FS inventory, openapi-routes + docs-symbols এখনও স্বাধীনভাবে report করে; পৃথকগুলো স্থানীয় run-এর জন্য থাকবে।
- **`check:node-runtime` 11টি job-এ চলে** — ⚠️ **কম ROI।** প্রতিটি একটি পৃথক runner এবং check-টি <1s; সস্তা per-job guard হারানোর বিপরীতে মোট সাশ্রয় প্রায় ~10s। এই churn-এর মূল্য নেই।
- **CI lint-এ `typecheck:noimplicit:core`** — ✅ `lint` job থেকে **সরানো হয়েছে** (এটি advisory `continue-on-error` ছিল); blocking type surface হলো `typecheck:core` + `check:type-coverage`। Local script রাখা হয়েছে।

### Flip / decide (অপারেটরের নীতি)

- `check:openapi-security-tiers` (advisory) — ❌ **পরিষ্কারভাবে flip করা যায় না।** এটি 0 exit করে, কিন্তু সতর্ক করে যে `LOCAL_ONLY_API_PREFIXES`-এর অধীনে থাকা কয়েকটি `traffic-inspector` route-এ `x-loopback-only: true` annotation নেই। এটি enforce করতে হলে আগে `openapi.yaml`-এ ওই annotation যোগ করতে হবে।
- `typecheck:noimplicit:core` (advisory) — blocking `check:type-coverage` ratchet এটি অনেকাংশে প্রতিস্থাপন করেছে। এটিকে ratchet-এ flip করুন অথবা redundant দ্বিতীয় `tsc` pass বাদ দিন।
- `test:vitest:ui` (এখন **blocking**) — আগে থেকেই থাকা failure-গুলো `vitest.config.ts`-এ `// #8618` tracking comment দিয়ে স্পষ্টভাবে বাদ দেওয়া হয়েছে; নতুন failure job ব্যর্থ করবে।
- `check:secrets` (gitleaks, 3টি documented false-positive-এ frozen blocking ratchet) — 0-তে পৌঁছাতে 3টিকে allowlist করুন, অথবা advisory-তে demote করুন। GitHub native secret-scanning + `check:public-creds`-এর সঙ্গে overlap রয়েছে।
- `check:pr-evidence` (blocking, PR-body prose grep করে) — false-positive-এর ঝুঁকি বেশি; এটি বাদ দিলে Hard Rule #18 enforcement দুর্বল হয়, তাই এটি প্রকৃত policy call।
- `semgrep` (advisory standalone) — OWASP family-গুলোর জন্য CodeQL-এর সঙ্গে overlap করে; এর baseline-কে ratchet-এর সঙ্গে wire করুন অথবা বাদ দিন।

## সম্পর্কিত ডকুমেন্টেশন

- সাপ্লাই-চেইন (প্রোভেনেন্স, SBOM, Trivy, স্কোরকার্ড): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — কী-সেট প্যারিটি গেট

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, জব `i18n-ui-coverage`)। প্রতিটি `src/i18n/messages/<locale>.json` এর লিফ কী সেটকে `en.json` সাথে তুলনা করে এবং কোন অনুপস্থিত বা অতিরিক্ত পাতায় ব্যর্থ হয়, চাবিটি কখন যোগ করা হয়েছিল তা নির্বিশেষে। `__MISSING__:` স্থানধারক উপস্থিত হিসাবে গণনা করে (তাদের বিষয়বস্তু হল অনুপাত গেটের ব্যবসা)। এটি দুটি diff-based/percentage গেটের পরম পরিপূরক: `check-ui-keys-coverage` প্রতি লোকেলে একটি 80% ফ্লোর প্রয়োগ করে ( ~ 13,000 এর মধ্যে 43টি অনুপস্থিত কী এখনও 99.7 % পড়ে) এবং `check-new-key-coverage` শুধুমাত্র একটি PR `en.json` এ যোগ করা কীগুলি বিচার করে। একটি লোকেল ব্যাচ তৈরি করা হয় যেদিনের `en.json` থেকে এর শাখা কাটা হয় এবং কয়েক দিনের জন্য অনুবাদ করা হয় যখন বেস কী যোগ করতে থাকে; ব্যাচ PR নিজেই কোন চাবি যোগ করে না, তাই উভয় ভাইবোন নীরব ছিলেন যখন ব্যাচ 1 (#13044) নয়টি লোকেলে 43 কী শর্ট এবং ব্যাচ 2 (#13660) 10 কী আটটিতে ছোট (2026-09-15)। `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` দিয়ে একটি লাল ঠিক করুন; একটি `extra` পাতা মানে উৎস এটি — `sync-ui-keys` ড্রপ এটি (`--prune-extra`, ডিফল্ট)। `--warn` ব্যর্থ না হয়ে রিপোর্ট করে। `--catalog=cli` একই তুলনা চালায় `bin/cli/locales` (`npm run i18n:check-keys:cli`); উভয় ধাপই জব `i18n-ui-coverage` এ বাস করে। সম্পূর্ণ চেক শুধুমাত্র রিলিজ মোড: একটি বৈশিষ্ট্য PR `SKIP reason=pr-mode` দেখে এবং ফিক্সটি রিলিজ রিফ্রেশ বা অনুবাদ তরঙ্গে চলে, কখনও PR বৈশিষ্ট্যে নয়; একটি PR যা লোকেল ক্যাটালগ পরিবর্তন করে তাদের প্রত্যেকের পরিবর্তে মার্জ বেসের বিরুদ্ধে বিচার করা হয়েছে (জব `i18n-ui-coverage` অধীনে "দুটি মোড" দেখুন)।

#### `check-new-key-coverage` — নতুন-কী i18n গেট

`check-ui-value-drift` এর ভাইবোন। যে এক একটি ইংরেজি মান ধরা যে ছিল** পুনরায় লিখিত** যদিও এর অনুবাদগুলি পিছনে ফেলে রাখা হয়েছিল; এই এক একটি ইংরেজি কী ধরা যে ছিল** যোগ করা হয়েছে** যখন কিছু লোকেল এটা পায়নি।

`check-ui-keys-coverage` এই শ্রেণীটি দেখতে পারে না: এটি প্রতি লোকেলে একটি শতাংশ ফ্লোর প্রয়োগ করে এবং 99.9% এ ~ 13,000 পাতার কভারেজের মধ্যে এগারোটি অনুপস্থিত কী। ভাষা প্রতি শতাংশে "এই বৈশিষ্ট্যটি অনুবাদ ছাড়াই পাঠানো হয়েছে" প্রকাশ করতে পারে না — একটি সম্পূর্ণ বৈশিষ্ট্য একটি নতুন লোকেলে কোনও পাঠ্য ছাড়াই অবতরণ করতে পারে এবং সংখ্যাটি কখনই সরাতে পারে না।

ঘটনাটি এটি এনকোড করে: অর্কেস্ট্রেশন ক্যানভাসের ফেজ 3টি সেই সময়ে বিদ্যমান 42টি লোকেলে এর এগারোটি কী অনুবাদ করেছে। কয়েক ঘন্টা পরে ইইউ-ভাষা ব্যাচ (#13044) রেপোটিকে 51 টি লোকেলে নিয়ে যায় এবং নয়জন নতুনরা (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) তাদের কখনই গ্রহণ করেনি৷ `deepMergeFallback` একটি অনুপস্থিত কী-এর জন্য ইংরেজিকে প্রতিস্থাপন করে, তাই ব্যর্থতার মোডটি ফাঁকা UI — বাস্তবের পরিবর্তে অঅনুবাদিত UI ছিল এবং নির্মাণের মাধ্যমে নীরব।

এটি তার ভাইবোনের মতো** diff-সচেতন** , কার্যকারী গাছের সাথে মার্জ বেসে ইংরাজী তুলনা করে, তাই পূর্ব-বিদ্যমান ফাঁকগুলি হিমায়িত থাকে এবং গেটটি চালু করার জন্য কোন স্থানান্তরের প্রয়োজন হয় না।

**একটি `__MISSING__:<english>` চিহ্নিতকারী এটিকে সন্তুষ্ট করে না (2026-09-17 থেকে)।** 2026-09-16 তারিখে আটটি বৈশিষ্ট্য PRs পর্যন্ত 61টি কী যোগ করে এবং মার্কারটিকে অনুবাদের পরিবর্তে সমস্ত 65টি লোকেলে স্ট্যাম্প করা পর্যন্ত রানটাইমটি ইংরেজি — সংশোধনের জন্য ডকুমেন্টেড ডিফারাল — হিসাবে ব্যবহৃত হত: এই গেটটি প্রত্যেককে গ্রহণ করেছে, কিছুই PRs কে ব্লক করেনি, এবং ব্লক করা ব্যর্থ হয়েছে তারপরে প্রতি BR রিলিজের জন্য টিআইপিটিও ট্রান্সলেশন ব্যর্থ হয়েছে। 3.2 % > 2.5 % + 0.5)। একটি চিহ্নিতকারীকে এখন অনুপস্থিত অনুবাদ হিসাবে বিচার করা হয়। রিলিজ মোড শুধুমাত্র 2026-11-13 থেকে: একটি বৈশিষ্ট্য PR `SKIP reason=pr-mode` দেখে, এবং রিলিজ PR (`BASE_REF=origin/main`) এ গেট চক্রের যোগ করা প্রতিটি কী বিচার করে। রিলিজ রিফ্রেশে একটি লাল বা `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` এর সাথে একটি অনুবাদ তরঙ্গ, বা `npm run i18n:translate-new-keys` এর সমান্তরালে সমস্ত লোকেল ঠিক করুন (`scripts/i18n/translate-new-keys.sh`, বিচ্ছিন্ন-নিরাপদ, `OMNIROUTE_TRANSLATION_*` env ছাড়া শুরু করতে অস্বীকার করে)। একটি কী যা অবশ্যই ইংরেজিতে থাকতে হবে (একটি পিন করা product/engine/flag নাম) `scripts/i18n/untranslatable-keys.json` এর অন্তর্গত, কখনও মার্কারের পিছনে নয়। `vi` সরাসরি মার্কার নিষিদ্ধ করে (`tests/unit/i18n-vi-completeness.test.ts`)।

#### `check-vitest-exclusions` — পার্ক করা-পরীক্ষার গেট

`vitest.config.ts` এর `exclude` তালিকার একটি ফাইল হল একটি পরীক্ষা যা চালানো হয় না, এবং যে কেউ গাছটি পড়ে তার জন্য এটি কভারেজের মতো দেখায়। `// #8618 — pre-existing failure; remove this exclusion when fixed` মন্তব্যের পেছনে বাষট্টিটি ফাইল জমে আছে। ইস্যু #8618 2026-08-11 তারিখে বন্ধ করা হয়েছিল যখন এটি ট্র্যাক করা তালিকাটি 45 এন্ট্রি থেকে 62 এ বেড়েছে, প্রতিটি নতুন একটি মৃত সমস্যার দিকে ইঙ্গিত করে একটি মন্তব্য উত্তরাধিকারসূত্রে পেয়েছে। যখন তালিকাটি অবশেষে ফাইল দ্বারা ফাইল পরিমাপ করা হয়েছিল (#13204),** 62 টির মধ্যে 51টি কোন উৎস পরিবর্তন ছাড়াই বর্তমান গাছের বিপরীতে পাস করেছে** .

গেটটির জন্য প্রতিটি বর্জন প্রয়োজন যা একটি বাস্তব ফাইলের সমাধান করে (a) একটি ট্র্যাকিং সমস্যা নামকরণ এবং (b) `config/quality/vitest-exclusions.json` তে তার পরিমাপিত স্থিতি সহ প্রদর্শিত হয়, তাই একটি 60-এন্ট্রি অ্যারেতে আরও একটি লাইনের পরিবর্তে একটি ডেডিকেটেড ফাইলে একটি পর্যালোচনাযোগ্য পার্থক্য। এটি ইচ্ছাকৃতভাবে বাদ দেওয়া পরীক্ষাগুলি পুনরায় চালায় না যে — ~ মিনিট খরচ করে এবং একটি পর্যায়ক্রমিক কাজের অন্তর্গত; জায় রেকর্ড যখন প্রতিটি শেষ পরিমাপ করা হয়েছিল.
