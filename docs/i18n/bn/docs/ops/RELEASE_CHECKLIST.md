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

## npm Trusted Publishing (v3.8.51 থেকে ডিফল্ট) — অনুরোধে staged, fallback হিসেবে direct

`npm-publish.yml` ডিফল্টভাবে **npm Trusted Publishing (OIDC)**-এর মাধ্যমে প্রকাশ করে:
`stage-npm` job (github-hosted) সেই রানটির জন্য GitHub-এর id-token-কে স্বল্পমেয়াদি npm
credential-এ বিনিময় করে — repository secrets-এ কোনো দীর্ঘমেয়াদি npm token নেই, কোনো 2FA prompt নেই, এবং provenance সংযুক্ত থাকে।
2FA এড়িয়ে চলা token অবসর নেওয়ার কারণে npm sanctions এড়ানোর এটিই এখন পদ্ধতি;
এটি WS1.3-এর নিশ্চয়তা বজায় রেখে প্রকল্পের v3.8.48 পর্যন্ত থাকা সম্পূর্ণ স্বয়ংক্রিয় প্রবাহ ফিরিয়ে আনে
(ফাঁস হওয়া token একা publish করতে পারে না — কোনো token-ই নেই)।

**একবারের setup (owner):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none)। এটি তৈরি না হওয়া পর্যন্ত স্বয়ংক্রিয় ধাপটি `ENEEDAUTH` দিয়ে ব্যর্থ হবে:
নিচের `publish_mode=staged` অথবা `direct` ব্যবহার করে পুনরায় dispatch করুন।

প্রকাশ না করেই এর tarball এবং install matrix যাচাই করতে candidate ref-এ `dry_run=true` দিয়ে
`npm-publish.yml` dispatch করুন। রান summary-তে SHA-256 সংরক্ষিত থাকে।

### Staged publishing (অনুরোধে — `publish_mode=staged`)

npm-publish workflow এখন আর সরাসরি publish করে না: এটি packed tarball
(`check:pack-boot`) দিয়ে boot করে এবং এরপর `npm stage publish` চালায় — নির্দিষ্ট bytes registry-তে
পার্ক করা থাকে, **owner অনুমোদন না করা পর্যন্ত install করা যায় না**। Human 2FA gate-টি
proof-এর পরে সরানো হয়েছে, আগে নয়।

**Workflow সবুজ হওয়ার পর owner-এর প্রবাহ:**

1. `npm stage list omniroute` — stage id খুঁজে নিন (এটি workflow summary-তেও মুদ্রিত হয়)।
2. Staged bytes যাচাই করুন (সুপারিশকৃত): `npm stage download <id>` চালান, এরপর ডাউনলোড করা
   tarball একটি অস্থায়ী prefix-এ install করে boot করুন (`npm run check:pack-boot` CI-তে
   একই pack→install→boot verdict স্বয়ংক্রিয়ভাবে চালায়)।
3. `npm stage approve <id>` — 2FA prompt-ই publish। `npm stage reject <id>` বাতিল করে।
4. Post-publish net: post-publish verifier (v3.8.49 plan-এর WS1.4) একটি clean container-এ
   public registry থেকে প্রকাশিত version install করে এবং boot করে।

**জরুরি fallback:** `publish_mode=direct` সহ `workflow_dispatch` পুরোনো তাৎক্ষণিক
`npm publish` পুনরুদ্ধার করে (শুধু staging নিজেই সমস্যাযুক্ত হলে ব্যবহার করুন; কারণটি নথিবদ্ধ করুন)।

**একবারের hardening (owner, npmjs.com):** `omniroute`-এর জন্য Trusted Publisher-কে
stage-only mode-এ configure করুন, যাতে ফাঁস হওয়া দীর্ঘমেয়াদি token যেকোনো স্থান থেকে
সরাসরি `npm publish` করতে না পারে — CI শুধু stage করতে পারে; কেবল owner-এর 2FA release করতে পারে।

**Broken-artifact playbook (অপরিবর্তিত):** ডিফল্ট প্রতিক্রিয়া হিসেবে
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ব্যবহার করুন
(মিনিটের মধ্যে কার্যকর, reversible); `npm unpublish` কেবল 72h/no-dependents
window-এর মধ্যে এবং কখনোই প্রথম পদক্ষেপ হিসেবে নয়। Docker: কোনো version tag কখনো rewrite করবেন না — rollback হলো
`latest`-কে সর্বশেষ ভালো digest-এ repoint করা।

**Docker Hub `latest` (প্রতিটি stable SemVer publish-এ আবশ্যক):** `docker-publish`
workflow-কে অবশ্যই **উভয়** `X.Y.Z` এবং, `should-promote-latest.sh` যদি সম্মতি দেয় যে এটি সর্বোচ্চ stable SemVer,
তাহলে একই digest দিয়ে `:latest`-ও tag করতে হবে। Job-এর পরে: Hub `latest` digest নতুন SemVer digest-এর সমান হবে এবং
`last_updated` পরিবর্তিত হবে। Git-এ থাকা অবস্থায় কেবল release notes-এ উল্লেখিত fix-গুলোসহ পুরোনো build-এ `:latest` রেখে দেবেন না।
Compose quickstarts `:latest` ব্যবহার করে; GitOps-এর `X.Y.Z` pin করা বজায় রাখা উচিত।
দেখুন
[Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) এবং #10317।

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub namespace-এর
মধ্যে repository সরাতে পারে না, তাই `diegosouzapw/omniroute` তার pull history এবং প্রতিটি release বজায় রাখে,
এবং `docker-publish`-এর `mirror-org-dockerhub` job প্রতিটি released version (এবং promote করা হলে `:latest`)
`ghcr.io/cheaper-inference/omniroute` থেকে organization repository-তে কপি করে। এর জন্য
`DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets প্রয়োজন; এগুলো না থাকলে job "Docker Hub org
mirror skipped" warning সহ সবুজ থাকে এবং অন্যান্য registries স্বাভাবিকভাবে publish করে।
পরে সেখানে কোনো released version publish করতে **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** চালান, যেখানে `version=X.Y.Z` (এবং সর্বোচ্চ stable version-এর জন্য
`promote_latest`) দিন: এটি বিদ্যমান images কপি করে, rebuild করে না।
ওই repository-এর Docker Hub overview হাতে সেট করা হয়:
Organization Access Tokens সম্পাদনা করা API এটি প্রত্যাখ্যান করে।

একই workflow 2027-06-30 পর্যন্ত প্রতিটি release পুরোনো GHCR package
`ghcr.io/diegosouzapw/omniroute`-এও কপি করে, যাতে এখনও সেখানে pinned থাকা installs আপডেট পেতে থাকে;
এর index-এ "moved to `ghcr.io/cheaper-inference/omniroute`" description রয়েছে। এর জন্য
`GHCR_LEGACY_TOKEN` secret প্রয়োজন (`diegosouzapw`-এর একটি classic personal access token,
যাতে `write:packages` আছে); এটি না থাকলে job "Legacy GHCR mirror skipped" warning সহ skip করে।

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

### রিলিজের আগে

- [ ] এই release-এর জন্য লক্ষ্য করা সব PR `release/vX.Y.0`-এ merge করা হয়েছে
- [ ] এই version-এর সব খোলা Linear/issue item বন্ধ করা হয়েছে অথবা পরবর্তী milestone-এ পাঠানো হয়েছে
- [ ] `release/vX.Y.0` branch-এ CI green
- [ ] code-এ কোনো `TODO(release)` marker নেই: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker base image আপ টু ডেট (বর্তমানে `node:24.15.0-trixie-slim`)

### Version ও Changelog

- [ ] `/version-bump-cc <patch|minor|major>` চালান (Claude Code skill)
  - `package.json`, `electron/package.json` bump করে
  - শেষ tag-এর পরের git commits থেকে `CHANGELOG.md` পুনরায় তৈরি করে
  - README.md badges আপডেট করে
- [ ] `CHANGELOG.md` ম্যানুয়ালি পর্যালোচনা করুন এবং প্রয়োজনে commit message পরিষ্কার করুন
- [ ] নিশ্চিত করুন `CHANGELOG.md`-এর সর্বশেষ semver section `package.json` version-এর সমান
- [ ] আসন্ন কাজের জন্য `## [Unreleased]`-কে প্রথম changelog section হিসেবে রাখুন
- [ ] `docs/openapi.yaml` আপডেট করুন → `info.version`-কে `package.json` version-এর সমান হতে হবে

### Code Quality

- [ ] `npm run lint` — 0 errors (warnings আগে থেকেই থাকতে পারে)
- [ ] `npm run typecheck:core` — clean
- [ ] `npm run typecheck:noimplicit:core` — clean (strict)
- [ ] `npm run check:cycles:ratchet` — frozen `metrics.cycles` ceiling-এর মধ্যে (bare `check:cycles` যেকোনো cycle-এ 1 exit করে, #15281)
- [ ] `npm run check:any-budget:t11` — budget-এর মধ্যে
- [ ] `npm run check:route-validation:t06` — clean
- [ ] `npm run check:node-runtime` — supported runtime floor পূরণ হয়েছে (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts`-এর `SUPPORTED_NODE_RANGE` অনুযায়ী; `package.json`-এর `engines`-এর সঙ্গে সামঞ্জস্যপূর্ণ)

### Testing

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 পূরণ হয়েছে (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (পরিবর্তন DB / handlers-এ প্রভাব ফেললে)
- [ ] `npm run test:combo:matrix` — pass (combo strategy matrix: 22টি public routing strategy-এর selection decision deterministicভাবে প্রমাণ করে; combo routing, strategy resolution, অথবা fallback logic-এ পরিবর্তন করলে চালান)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **ঐচ্ছিক/ম্যানুয়াল** (gated real-upstream smoke; VPS `root@192.168.0.15` থেকে read-only DB snapshot source করে; real provider-এ hit করে, credits খরচ হয়; CI-তে কখনো চলে না; gate ছাড়া cleanly skip করে)
- [ ] `npm run test:combo:live:vps` — **ঐচ্ছিক/ম্যানুয়াল** (Phase-3 VPS live smoke: plain Node ESM-এর মাধ্যমে live `.15` server-এর বিরুদ্ধে 7টি HTTP scenario; `ssh root@192.168.0.15` প্রয়োজন; কেবল `__live_test__*` combo তৈরি/মুছে; real provider-এ hit করে; CI-তে কখনো চলে না)
- [ ] `npm run test:e2e` — pass (UI পরিবর্তনের ক্ষেত্রে)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A পরিবর্তনের ক্ষেত্রে)
- [ ] `npm run test:ecosystem` — pass

### Hooks (Husky যাচাইকৃত)

Husky hooks `.husky/`-এ থাকে এবং git operation-এর সময় স্বয়ংক্রিয়ভাবে চলে।

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** দ্রুত deterministic gate — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13-এ সক্রিয়)। ইচ্ছাকৃতভাবে `test:unit` বাদ দেয় (ধীর; CI `test-unit` job-এ কভার করা হয়)।
  - release branch push করার আগে ম্যানুয়ালি `npm run test:unit` চালান।

কোনো hook ব্যর্থ হলে: underlying issue ঠিক করুন, `--no-verify` দিয়ে bypass করবেন না।

### Conventional Commits

Release-bound সব commit-কে `type(scope): subject` format অনুসরণ করতে হবে।

**বৈধ type:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**বৈধ scope:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Breaking change: `BREAKING CHANGE:` footer যোগ করুন অথবা scope-এর পরে `!` দিন (যেমন `feat(api)!: drop /v0`)।

### Documentation

- [ ] `npm run check:docs-sync` সফল (pre-commit দ্বারা স্বয়ংক্রিয়ভাবে চালিত)
- [ ] `npm run check:docs-all` সফল। এর advisory `check:deprecated-versions` OmniRoute-কে স্পষ্টভাবে আরোপিত সংস্করণগুলো (3.6.x এবং এর আগের) চিহ্নিত করে এবং তারিখ উপেক্ষা করে।
- [ ] `npm run check:env-doc-sync` 0 অবস্থায় প্রস্থান করে — code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env contract অক্ষত
- [ ] `npm run check:doc-links` 0 অবস্থায় প্রস্থান করে — পুনর্গঠনের পর কোনো ভাঙা অভ্যন্তরীণ markdown reference নেই
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime drift-এর জন্য পর্যালোচনা করা হয়েছে
- [ ] `docs/guides/TROUBLESHOOTING.md` env var এবং operational drift-এর জন্য পর্যালোচনা করা হয়েছে
- [ ] `.env.example` পরিবর্তিত হলে: `docs/reference/ENVIRONMENT.md` আপডেট করা হয়েছে
- [ ] নতুন feature-এ UI থাকলে: `docs/guides/USER_GUIDE.md`-এ এটি উল্লেখ করা হয়েছে
- [ ] নতুন feature-এ API থাকলে: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` আপডেট করা হয়েছে
- [ ] নতুন feature একটি module হলে: নিবেদিত `docs/<MODULE>.md` বিদ্যমান
- [ ] breaking change হলে: `docs/guides/TROUBLESHOOTING.md`-এ migration note রয়েছে

### i18n

- [ ] `npm run i18n:check` 0 অবস্থায় প্রস্থান করে — translation state (`.i18n-state.json`) source docs-এর সঙ্গে sync-এ আছে (strict mode-এ কোনো drifted source নেই; warn-mode advisory শেষ মুহূর্তের doc touch-up-এর জন্য গ্রহণযোগ্য, তবে tagging-এর আগে এটি 0 হওয়া উচিত)
- [ ] `npm run i18n:check-ui-coverage` 0 অবস্থায় প্রস্থান করে — প্রতিটি UI locale 80% coverage floor-এ বা তার ওপরে
- [ ] `npm run i18n:sync-ui:dry` সব 66টি target locale জুড়ে 0টি missing key report করে (`en` source ছাড়া প্রতিটি locale)
- [ ] source English docs পরিবর্তিত হলে, tagging-এর আগে `npm run i18n:run` চালান (`.env`-এ `OMNIROUTE_TRANSLATION_API_KEY` প্রয়োজন)
- [ ] Translation contributions minor হলে পরবর্তী release পর্যন্ত স্থগিত রাখা যেতে পারে (CHANGELOG-এ track করুন)

### Database Migrations

- [ ] `src/lib/db/migrations/`-এ নতুন file থাকলে:
  - [ ] প্রতিটি migration idempotent (`CREATE TABLE IF NOT EXISTS`, ইত্যাদি)
  - [ ] Migrations transaction-এর মধ্যে wrapped
  - [ ] সঠিকভাবে numbered (sequence-এ কোনো gap নেই)
- [ ] Fresh install-এ পরীক্ষা করুন: `~/.omniroute/omniroute.db` মুছে `npm run dev` চালান
- [ ] বিদ্যমান install-এ পরীক্ষা করুন: DB backup নিন, migration চালান, schema যাচাই করুন
- [ ] Migration table rewrite করলে WAL files (`-wal`, `-shm`) সঠিকভাবে পরিচালিত হয়

### Provider Catalog (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod schema load time-এ valid
  - [ ] সব provider-এর required field (`id`, `label`, `kind`, ইত্যাদি) আছে
  - [ ] নতুন free provider-এর জন্য `freeNote` দেওয়া হয়েছে
  - [ ] OAuth provider-এর `oauthConfig` `src/lib/oauth/constants/oauth.ts`-এ registered
- [ ] নতুন provider যোগ হলে: `open-sse/executors/`-এ সংশ্লিষ্ট executor আছে
- [ ] non-OpenAI format হলে: `open-sse/translator/`-এ translator আছে
- [ ] Models `open-sse/config/providerRegistry.ts`-এ registered
- [ ] Provider classification এবং routing কভার করে `tests/unit/`-এ unit tests আছে

### Desktop (Electron)

`electron/` পরিবর্তিত হলে:

- [ ] `npm run electron:smoke:packaged` সফল
- [ ] `:win`, `:mac`, `:linux`-এর মধ্যে অন্তত একটির জন্য builds পরীক্ষা করা হয়েছে
- [ ] Code signing certs মেয়াদোত্তীর্ণ নয় (signing করলে)
- [ ] `electron/package.json` version root `package.json`-এর সঙ্গে মিলে
- [ ] `stable`-এ release করলে auto-update channel pointer আপডেট করা হয়েছে

### Build Layout

Repository-টি তিনটি পৃথক output directory ব্যবহার করে — এগুলো কখনো গুলিয়ে ফেলবেন না:

| Directory | Purpose                                                  | Tracked?        |
| --------- | -------------------------------------------------------- | --------------- |
| `src/`    | Application source (TypeScript / TSX)                    | Yes             |
| `.build/` | Build intermediates — `next build` output (`distDir`)    | No (gitignored) |
| `dist/`   | Shippable npm bundle — assembled by `assembleStandalone` | No (gitignored) |

> **Operator note:** remote VPS image directory এখনও `/usr/lib/node_modules/omniroute/app/`।
> শুধু **in-repo** build output পরিবর্তিত হয়েছে (`app/` → `dist/`)। Deploy skills
> `dist/`-এর contents remote `app/` dir-এ rsync করে — কোনো VPS path পরিবর্তনের প্রয়োজন নেই।

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deploy-এর জন্য `npm run build` চালিয়ে তারপরে আলাদা করে `npm run build:cli` চালাবেন না — এক কমান্ডে clean rebuild + sentinel করার জন্য `npm run build:release` ব্যবহার করুন।

### Artifact Validation

- [ ] `npm run build:release` সফল এবং `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — কোনো `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, বা অন্য কোনো local residue নেই
- [ ] Build-এর পর `dist/server.js` বিদ্যমান
- [ ] ঐচ্ছিক local packaged-runtime smoke: `npm run dev:candidate -- build` চালানোর পর `npm run dev:candidate -- validate` isolated `DATA_DIR`-এ packed tarball boot করে এবং `/api/health` + `/v1/models` পরীক্ষা করে (দেখুন [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop))

### Tagging & Release

- [ ] `/generate-release-cc` চালান (Claude Code skill):
  - `vX.Y.Z` tag তৈরি করে
  - tag এবং branch push করে
  - changelog body-সহ GitHub Release খোলে
  - Electron installers attach করে (build করা হলে)
- [ ] অথবা manually:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills light rsync flow ব্যবহার করে — `npm pack` নয়, `npm i -g` নয়:

- [ ] লক্ষ্য অনুযায়ী মিলে যায় এমন ডিপ্লয় স্কিল ব্যবহার করুন:
  - `/deploy-vps-local-cc` — স্থানীয় VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — উভয়টি
- [ ] ডিপ্লয় করার আগে নিশ্চিত করুন `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] বিল্ড অবশ্যই এমন জায়গায় চালাতে হবে যেখানে `node_modules` বাস্তব (মূল চেকআউট বা `npm ci` চালানো worktree — symlink করা worktree নয়)
- [ ] ডিপ্লয় করা ইনস্ট্যান্সে স্মোক টেস্ট চালান:
  - `/dashboard/health` খুলুন → সংস্করণ স্ট্রিং রিলিজের সঙ্গে মেলে কিনা পরীক্ষা করুন
  - পরিচিত কোনো provider-এর বিরুদ্ধে একটি `/v1/chat/completions` অনুরোধ চালান
  - `/api/monitoring/health` `CLOSED` circuit breakers ফেরত দেয় কিনা যাচাই করুন
  - MCP transports সাড়া দেয় কিনা নিশ্চিত করুন (`/mcp` HTTP, `/mcp-sse` SSE)

### রিলিজ-পরবর্তী

- [ ] `/capture-release-evidences-cc` (Claude Code skill) চালান
  - নতুন ফিচারের WebP স্ক্রিনশট/রেকর্ডিং ধারণ করে
  - রিলিজ নোট / ব্লগ পোস্টে সংযুক্ত করে
- [ ] রিলিজ ঘোষণা সহ GitHub Discussions / Discord আপডেট করুন
- [ ] পরবর্তী সংস্করণের জন্য milestone খুলুন
- [ ] গুরুতর হলে: আলোচনাটি pin করুন অথবা ইন-অ্যাপ ব্যানারের জন্য `news.json`-এ পোস্ট করুন

### Radar পাবলিক-লঞ্চ গেট

Radar ঘোষণাটি ইচ্ছাকৃতভাবে `active: false` সহ কমিট করা হয়েছে। নিচের প্রতিটি বিষয়ের প্রমাণ পাওয়ার পর সক্রিয়করণ একটি পৃথক পরিবর্তন হিসেবে করতে হবে:

- [ ] সব স্ট্যাক করা Radar PR মার্জ হয়েছে এবং release-tip CI সবুজ
- [ ] ডিপ্লয় করে নিশ্চিত করুন যে Radar স্ক্রিনগুলো ডিফল্টভাবে দৃশ্যমান এবং opt-in না করা পর্যন্ত feed sync নিষ্ক্রিয় থাকে
- [ ] নামকরণ করা Radar host-এ `GET /planos`, `/termos`, `/privacidade`, এবং `/reembolso` স্মোক টেস্ট করুন
- [ ] অপারেটরের পরিচয়/যোগাযোগ/ঠিকানা এবং মালিক-অনুমোদিত আইনি পর্যালোচনা private service-এ রেকর্ড করুন
- [ ] শুধুমাত্র test mode-এ Stripe Checkout এবং signed webhook পরীক্ষা করুন
- [ ] অনুমোদিত sender/domain ব্যবহার করে একটি encrypted transactional-email delivery পরীক্ষা করুন
- [ ] backup restore এবং একটি supervised, budget-capped research run প্রমাণ করুন
- [ ] donation evidence গ্রহণের আগে BRL/PIX review policy অনুমোদন করুন
- [ ] পূর্ববর্তী গেটগুলো সম্পন্ন হওয়ার পরই public Checkout সক্ষম করুন, তারপর নতুন `news.json` ID সক্রিয় করুন
- [ ] যাচাই করুন যে Home banner-এ স্থানীয়কৃত কপি ব্যবহৃত হয়েছে এবং পুরোনো কোনো ID dismiss করার পর নতুন ID আবার প্রদর্শিত হয় কিনা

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
