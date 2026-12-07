# Quality Gates Reference (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

यो दस्तावेज OmniRoute का सबै CI गुणस्तर गेटहरूको आधिकारिक सन्दर्भ हो।
यसले प्रत्येक गेट, त्यसले के प्रमाणीकरण गर्छ, त्यो कुन CI job मा चल्छ, त्यसले
ratchet baseline वा pass/fail नीति प्रयोग गर्छ कि गर्दैन, र त्यसले build रोक्छ वा केवल सल्लाहकारी हो भन्ने वर्णन गर्छ।

छोटो सारांश र allowlist नीतिका लागि `AGENTS.md` को "Quality Gates & Ratchets" खण्ड
हेर्नुहोस्। यही प्रणालीको महत्त्वपूर्ण मूल्याङ्कन, परिपक्वता वर्गीकरण, र उपकरण-निरपेक्ष
पुनरावृत्ति योजनाका लागि
[गुणस्तर गेट प्लेबुक](../ops/QUALITY_GATE_PLAYBOOK.md) हेर्नुहोस्।

---

## गेट सूची र कार्यान्वयन प्रोफाइलहरू

### उम्मेदवार स्वीकृति

CI र Quality Gates कार्यप्रवाहहरूले प्रत्येकले स्थिर निर्णय जारी गर्छन्: `Gate / CI` र
`Gate / Quality`। तिनको संस्करणयुक्त स्वीकृति नीतिले प्रत्येक अपस्ट्रीम कार्यलाई आवश्यक वा
सल्लाहकारका रूपमा सूचीबद्ध गर्छ। लागू हुने आवश्यक कार्य सफल हुनुपर्छ: हराएको,
रद्द गरिएको, छोडिएको, पेन्डिङ र अज्ञात परिणामहरूले PASS स्थापित गर्न सक्दैनन्। मान्य
docs-only वा catalog-only वर्गीकरणले code lane लाई लागू नहुने बनाउन सक्छ;
त्यस अवस्थामा code नभएको PR ले `test-doc-pinned` कार्य (शर्त `pr-without-code`) पूरा गर्नुपर्छ;
draft PR स्वीकृत उम्मेदवार मानिँदैन। `hotfix` लेबलले प्रमाणसम्बन्धी दायित्व हटाउँदैन।

दुवै कार्यप्रवाहले main/release शाखातर्फका PR, `main` मा हुने push, manual dispatch
र merge-group घटनाहरू समेट्छन्। Push, dispatch र merge-group ले पूर्ण चयन चलाउँछन्।
`release/**` तर्फका push ले तिनलाई सुरु गर्दैनन् (2026-10-18): प्रत्येक परिवर्तनले आफ्नो PR मा
matrix पहिले नै चलाइसकेको हुन्छ र मर्ज गरिएको संयोजन Release-Green को काम हो
(`docs/ops/RUNNER_BOX.md` → Hosted lane)। Fork र merge group ले अन्यथा self-hosted
runner चयन गर्ने कार्यहरूका लागि hosted runner प्रयोग गर्छन्; रोलआउटअघि पर्याप्त hosted क्षमता
प्रमाणित गर्नुपर्छ।

सामान्य PR ले द्रुत चयन चलाउँछ। स्वीकृति नीतिका `full-code` lane हरू (package artifact,
Electron smoke, Bun SQLite, ecosystem र protocol clients) Mergify queue draft मा वा पूर्ण
रनमा मात्र चल्छन्:
`gh workflow run ci.yml --ref <branch>`। Integration suite (`test-integration`, दुई
shard) ले ती lane हरू 2026-11-28 मा छोड्यो र अब तयार code PR प्रत्येकमा चल्छ: यो केवल
omni-queue batch मा चल्दा, integration test बिगार्ने PR आफ्नै रूपमा green तर batch मा
red हुन्थ्यो।

Browser E2E (`test-e2e`, नौ shard, शर्त `e2e-surface`) ले पनि यही कारणले 2026-11-29 मा
ती lane हरू छोड्यो: #21442 ले dashboard modal परिवर्तन गर्यो, आफ्नै CI मा E2E छोड्यो र
omni-queue batch मा एउटा spec असफल भयो। tests-only नभएको code सहितको प्रत्येक diff का लागि
पूर्ण रनले अझै यसलाई चलाउँछ। diff ले E2E surface छोएमा तयार PR ले यसलाई चलाउँछ र
`Gate / CI` ले आवश्यक ठान्छ; अन्य PR ले यसलाई छोड्छन्। Surface एउटा classifier output,
`e2eSurface` हो
(`scripts/quality/classify-pr-changes.mjs` मा `touchesE2eSurface()`), जसलाई job को
`if` र admission condition दुवैले पढ्छन्। यसले base tip माथि PR ले परिवर्तन गरेका कुरा
पढ्छ: run ले checkout गर्ने merge commit का फाइलहरू, यसको पहिलो parent विरुद्ध
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` सहित पठाइएको)। अन्य flag ले
`base.sha..head.sha` पढ्छन्, र base भन्दा पछाडि रहेको PR मा त्यस diff ले branch point पछि
base ले परिवर्तन गरेका कुराहरू उल्टो दिशामा पनि सूचीबद्ध गर्छ (#21344, 103 commits पछि:
8 विरुद्ध 333 फाइल)। Merge commit को सूची पढ्न नसकिएमा `e2eSurface` `true` हुन्छ। Surface:

- interface: `ui` change domain (`src/app/(dashboard)/**` र
  `src/shared/components/**`), `src/app/api/**` बाहेक र route handler बाहेक `src/app/**` को
  बाँकी भाग (dashboard बाहिरका pages, layouts, `globals.css`, error pages) र vendored kit
  `packages/ui-kit/**`; प्रत्येक अवस्थामा तिनका tests र documents बाहेक;
- प्रत्येक page जाने entries: `src/proxy.ts` र `src/server/authz/**` (authz
  pipeline ले `/login` सम्म जाने बाटोसमेत प्रत्येक page को पहुँच निर्धारण गर्छ),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` वा
  `@playwright/test` को bump ले app वा suite को आफ्नै runner परिवर्तन गर्छ),
  `src/i18n/request.ts` र `src/i18n/routeNamespaces.generated.json`; तिनका tests र
  documents बाहेक;
- suite का आफ्नै फाइलहरू: त्यहाँका `*.test.*` फाइलहरू बाहेक `tests/e2e/**`
  (`ecosystem`, `protocol-clients` र `system-failover` अन्य job का हुन्; Playwright को
  `testMatch` `**/*.spec.ts` हो, त्यसैले गनिने कुरा specs र तिनले import गर्ने छेउका
  modules हुन्), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` र `scripts/dev/run-next-playwright.mjs` (server
  जसलाई Playwright ले सुरु गर्छ)।

जानाजानी समावेश नगरिएका कुराहरू, ताकि यस्तो PR ले पनि omni-queue batch मा E2E specs
पहिले पूरा गर्न सकोस्:

- `package.json` मात्र: यसका scripts बारम्बार परिवर्तन हुन्छन् र app परिवर्तन गर्दैनन्
  (dependency bump ले `package-lock.json` पनि परिवर्तन गर्छ, जुन गनिन्छ);
- `public/**`: server ले जस्ताको तस्तै serve गर्ने static files;
- `src/i18n/messages/**`: catalog-only diff code होइन, त्यसैले E2E job लाई आवश्यक build
  यसका लागि चल्दैन, र translation wave release मा पर्छ;
- ती path बाहिरका shared hooks र stores: import graph बिना तिनलाई सीमित गर्ने path prefix
  छैन;
- backend code: `src/app/api/**` र `src/app/**` अन्तर्गत अन्यत्र रहेका प्रत्येक Next route
  handler (`route.ts`, `.tsx`, `.js`, `.mjs`), जस्तै `src/app/a2a/route.ts` र
  `src/app/healthz/route.ts`। `src/app/(dashboard)/**` अन्तर्गतको handler भने `ui`
  domain मै रहन्छ।

यो condition का कारण `Gate / CI` अघि नौ shard पूरा गर्नुपर्ने PR हरू, surface मा रहेका
feature PR बाहेक:

- `main` तर्फको release PR, draft बाट बाहिरिएपछि: यसको merge commit ले सम्पूर्ण cycle
  समेट्छ;
- sync-back PR हरू (`main` लाई अर्को `release/vX.Y.Z` मा मर्ज गर्ने), जसको merge ले
  interface फाइल वा माथिका entries मध्ये कुनै एक ल्याउँछ;
- `chore/derived-refresh` बाट आएको robot PR, जब यसले
  `config/quality/e2e-timings.json` परिवर्तन गर्छ।

प्रत्येक JSON receipt ले checkout गरिएको SHA, workflow run र attempt पहिचान गर्छ।
CLI ले checkout/event SHA नमिलेमा अस्वीकार गर्छ। Workflow tests ले verdict job को
`needs` सूचीमा policy membership बाँध्छन्, ताकि नयाँ वा हटाइएको lane चुपचाप हराउन
नसकोस्। Receipts ले आफ्नै workflow समेट्छन्, publication, deployment वा विद्यमान
advisory scanner का आन्तरिक भागहरू होइन। Branch rules मा दुवै check name सक्रिय गर्नु
छुट्टै प्रशासनिक परिवर्तन हो; यी job थप्दैमा branch सुरक्षित हुँदैन।

### Merge queue

> **2026-11-19: Mergify merge queue हटाइएको छ** (owner को निर्णय)। `.mergify.yml` ले
> अब queue परिभाषित गर्दैन र pull request merge वा rewrite गर्ने Mergify commands अस्वीकार गर्छ।
> Release PR हरू repository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) अन्तर्गत हातैले merge गरिन्छन्, omni-queue live mode मा
> नचलुञ्जेलसम्म, र त्यसपछि omni-queue मार्फत ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))। तल वर्णन गरिएको
> Mergify drafts को workflow handling अझै `ci.yml` र `quality.yml` मा छ, तर अब कुनै Mergify draft
> खोलिँदैन।

`queue` label ले PR लाई Mergify queue (`.mergify.yml`) मा पठाउँछ। Mergify ले
`mergify/merge-queue/` branch मा draft PR खोल्छ, त्यहाँ CI ले पूर्ण selection चलाउँछ, र
`Gate / CI`, `Gate / Quality` तथा `Merge integrity (changelog + generated skills)` पास भएपछि
मूल PR merge हुन्छ।

dequeue भएपछि push ले PR लाई सधैँ पुनः queue मा राख्दैन। त्यसमा `@mergifyio queue` comment गर्नुहोस्।

### PR title/body सम्पादन र retarget

`ci.yml`, `quality.yml` र `api-route-typecheck.yml` ले `pull_request` को `edited`
event सुन्छन्, जुन GitHub ले दुई फरक कुराका लागि पठाउँछ:

- **Base परिवर्तन** (retarget, प्रत्येक release-freeze मा जस्तै)। Event मा
  `changes.base` हुन्छ। Run ले नयाँ base मा head लाई `synchronize` जस्तै ठ्याक्कै validate गर्छ,
  shared concurrency group मा, त्यसैले पुरानो base को stale run रद्द हुन्छ।
- **Title वा body सम्पादन** (`changes.title` वा `changes.body`, `changes.base` हुँदैन)। Bots ले
  प्रत्येक pull request का लागि यस्ता धेरैवटा बनाउँछन्: Mergify ले आफ्ना drafts मा queue summary
  लेख्छ, CodeRabbit ले आफ्नो summary लेख्छ, Blacksmith app ले आफ्नो footer थप्छ। यस्तो run ले आफ्नै
  concurrency group (`-metadata-edit-<run_id>`) लिन्छ, त्यसैले उही head मा भएको वास्तविक run रद्द
  गर्न सक्दैन, र `Merge integrity` समेत प्रत्येक job skip हुन्छ। Run को निष्कर्ष `skipped` हुन्छ।

कुनै पनि change को नाम नदिएको `edited` event ले सबै कुरा चलाउँछ।

Skipped job लाई यसको unevaluated `name:` expression ले नाम दिइन्छ, त्यसैले जसको check consumer ले
नामबाट पढ्छ (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), त्यस्ता प्रत्येक job सँग expression name हुन्छ। त्यसपछि edit run को
skipped job ले आवश्यक name कहिल्यै लिँदैन, र वास्तविक run को check branch rules, Mergify र
omni-queue का लागि त्यो branch मा उक्त नामको सबैभन्दा नयाँ check नै रहन्छ। आवश्यक name भएको
skipped check ले branch rules का लागि passed र Mergify का लागि failed देखिने थियो, जसले
#18961 लाई एउटामा dequeue गरेको थियो (2026-11-04)। omni-queue ले `skipped` निष्कर्षमा पुगेको
run लाई त्यही head का वास्तविक runs लाई supersede गर्न दिँदैन
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))।
यो contract `tests/unit/ci-mergify-candidate.test.mjs` र
`tests/unit/merge-queue/workflows.test.mjs` द्वारा pinned छ।

### Acceptance reducer मा सुरक्षित राखिएको evidence

`scripts/quality/validate-release-acceptance.mjs` ले उपलब्ध गराइएको plan र त्यसका
manifests लाई reduce गर्छ; plan ले पूर्ण release pipeline समेट्छ भन्ने स्थापित गर्दैन।
यसका reports ले plan `VERIFIED` भए पनि स्पष्ट रूपमा `releaseAcceptance: false` सेट गर्छन्।
`release-acceptance.yml` workflow ले अझै वास्तविक build, package, boot वा promotion receipts
होइन, shadow fixtures प्रयोग गर्छ।

CLI लाई सुरक्षित राखिएको evidence verify गर्न `--evidence-root` आवश्यक हुन्छ। Files लाई
`<evidence-root>/<artifact_id>/<member>` का रूपमा resolve गरिन्छ र SHA-256 का रूपमा hash गरिन्छ।
Evidence बिनाको PASS record, हराएको वा परिवर्तन गरिएको file, असुरक्षित path वा symlink ले
verification रोक्छ। हराएका files खाली successful logs का बराबर होइनन्। विद्यमान
SHA/run/attempt checks स्वतन्त्र रहन्छन्: मिल्दो bytes ले stale receipt लाई बचाउन सक्दैन।
File integrity execution authenticity वा artifact promotion को प्रमाण होइन।

### Static scan inventory

Version गरिएको npm-alias inventory र static-scan membership
`config/quality/gate-manifest.json` मा रहन्छन्। `package.json` विरुद्ध script names र exact
commands validate गर्न `npm run check:gate-manifest` चलाउनुहोस्; additions, removals र
command drift ले local hook तथा CI का change-classification jobs दुवै fail गराउँछन्।
Alias workflow job, matrix instance वा test case होइन: यी counts लाई interchangeable का रूपमा
प्रस्तुत गर्नु हुँदैन।

तिनीहरूलाई execute नगरी selected aliases निरीक्षण गर्न `npm run quality:scan -- --list` वा
`npm run quality:scan:fast -- --list` प्रयोग गर्नुहोस्। Runner ले npm entrypoint invoke गर्छ,
त्यसैले यसको runtime (configured भएको ठाउँमा Bun समेत) सुरक्षित रहन्छ।
Manifest ले ती profiles बाहिरका aliases लाई separately invoked का रूपमा record गर्छ, र
read-only scan profiles मा maintenance commands निषेधित छन्।

यी profiles ले static scan मात्र समेट्छन्। तिनले product tests, coverage, packaging, external
checks वा candidate को पूर्ण release acceptance प्रमाणित गर्दैनन्। Workflow admission ले
linked `config/quality/admission-policy.json` र `scripts/quality/admission-verdict.mjs`
प्रयोग गर्छ। Release-observer profiles अलग रहन्छन्; तिनका लागू checks र receipts स्वतन्त्र रूपमा
निरीक्षण गर्नुहोस्। पूर्ण observer का static commands `config/quality/release-green-static-profile.json`
मा घोषित छन्, जसमा `audit:deps`, mutation-test selection र translation checks समावेश छन्।
Loader ले package.json विरुद्ध npm commands तथा modeled CI/Quality declarations validate गर्छ;
shell tokens लाई arguments का रूपमा execute गर्नुको सट्टा drift अस्वीकार गर्छ। आवश्यक scanner
SKIP/INCOMPLETE output ले PASS स्थापित गर्न सक्दैन। Profile ले आफ्ना external exclusions
record गर्छ र hosted coverage, test matrices, package वा deployment evidence लाई प्रतिस्थापन
गर्दैन। तलको prose inventory reference मात्र हो, कुनै gate वास्तवमै चलेको प्रमाण होइन।

Scripts `scripts/check/` (policy gates) र `scripts/quality/` (ratchet engine) अन्तर्गत छन्।
CI को source of truth `.github/workflows/ci.yml` हो।

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` ले main/release PRs, pushes to `main`,
डिस्प्याच र मर्ज समूहहरूमा CI लाई पूरक बनाउँछ। PR हरूले पाथ-फिल्टर गरिएका
द्रुत जाँचहरू प्रयोग गर्छन्। स्थायी रूपमा असक्षम गरिएको डुप्लिकेट बिल्ड हटाइएको छ;
वास्तविक बिल्ड/प्याकेज/बुट जाँचहरू CI मै कायम छन्। युनिट सुइट र vitest केवल CI मा
चल्छन् (`Unit Tests (N/16)` र `Vitest`)।

| Job                                              | Scope                                                                                                             | Blocking       |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | डक्स/कोड PR हरू; API डक्स रेफरेन्सहरू र docs-all                                                                  | हो             |
| `Fast Quality Gates`                             | कोड PR हरू; static checks no ci.yml job runs, नयाँ-कोड ratchets, TS7 ratchet, बिर्सिएका sibling tests (सल्लाहकार) | हो             |
| `Impacted unit tests (TIA shadow)`               | कोड PR हरू; परिवर्तनले प्रभाव पार्ने युनिट परीक्षणहरू, #8084 का प्रमाणका रूपमा (`Gate / Quality` बाहिर)           | होइन           |
| `Merge integrity (changelog + generated skills)` | गैर-ड्राफ्ट PR हरू; changelog र generated skill sync                                                              | हो, forks सहित |

#### बिर्सिएका sibling tests रिपोर्ट

`npm run check:forgotten-sibling-tests` ले `Fast Quality Gates` को सल्लाहकार चरणका रूपमा चल्छ र
test-impact map पछाडिको import resolver पुनः प्रयोग गर्छ।
परिवर्तन गरिएका प्रत्येक production module का लागि, candidate
test pull-request diff मा नभएको अवस्थामा यसले निर्धार्य
`changed module/symbol -> static consumer -> candidate sibling test` chain हरू रिपोर्ट गर्छ। Markdown summary र JSON result लाई
क्यालिब्रेसनका लागि `forgotten-sibling-tests` workflow artifact का रूपमा राखिन्छ,
कुनै पनि blocking rollout अघि।

Barrel re-exports र dynamic imports resolution diagnostics का लागि मात्र हुन्; तिनले कहिल्यै
blocking finding सिर्जना गर्दैनन्। समीक्षा गरिएका अपवादहरू
`config/quality/forgotten-sibling-allowlist.json` मा राखिन्छन्। प्रत्येक entry ले consumer र candidate
test को नाम दिनुपर्छ, स्पष्ट rationale प्रदान गर्नुपर्छ, र GitHub issue वा pull request मा
लिङ्क गर्नुपर्छ। गलत ढाँचाका entries ले सुरक्षित रूपमा असफल हुन्छन्। अपवादहरूले deleted candidate test वा `.skip`/`.todo` थपिएको
diff लाई दबाउन सक्दैनन्; assertion weakening र अन्य masking स्वतन्त्र रूपमा blocking हुने
`check:test-masking` gate को जिम्मामा रहन्छन्।

### Job: `lint`

`main` वा `release/**` का लागि स्वीकृत PR हरूमा कोड परिवर्तन हुँदा चल्छ। असफल भएमा
merge रोक्छ।

| स्क्रिप्ट (`npm run ...`)         | प्रमाणीकरण                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | अवरोधक                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | Node.js संस्करण समर्थित दायराभित्र छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हो                                        |
| `check:cycles`                    | `src/` + `open-sse/` का सम्पूर्ण भागमा भएका चक्रीय आयातहरू (AST-आधारित, tsconfig `paths` समाधान गरिएको)। कुनै पनि चक्र हुँदा Bare ले सधैँ 1 बाहिर निकाल्छ ( #15281 देखि fail-closed) र SCC हरू सूचीबद्ध गर्छ। `check:cycles:ratchet` (CI ले चलाउने) ले `quality-baseline.json` मा रहेको `metrics.cycles` सीमाभन्दा गणना बढी हुँदा रोक्छ — हाल 14, `direction: down`, त्यसैले यो घट्न मात्र सक्छ (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | हो (ratchet)                              |
| `check:boundary`                  | `open-sse → src` coupling: इन्जिनबाट एपमा हुने फाइल-देखि-फाइलसम्मका अद्वितीय आयातहरू (`scripts/quality/measure-boundary.mjs`; edge सूची v4 core/module-split सुधारसम्बन्धी बाँकी काम हो)। Bare = सल्लाहकार रिपोर्ट (`quality:boundary` जस्तै)। `check:boundary:ratchet` (CI ले चलाउने, `quality.yml` का fast-gates ratchet loop मा पनि) ले `quality-baseline.json` मा रहेको `metrics.boundaryOpenSseToSrc` सीमाभन्दा गणना बढी हुँदा रोक्छ — मापन गरिएको 771 मा सुरु गरिएको, `direction: down`; `--update` ले यसलाई घटाउन मात्र सक्छ; PR हरूमा base-relative (`--base-ref`, तल हेर्नुहोस्)                                                                                                                                                                                                                                                                                                                                                                                                             | हो (ratchet)                              |
| `check:route-validation:t06`      | सबै रुटहरूमा Zod schema हरू उपस्थित छन् (Tier 6 नीति)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | हो                                        |
| `check:any-budget:t11`            | `@ts-expect-error // any` गणना बजेटभन्दा बढी हुँदैन (Tier 11 क्याट्राका)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | हो                                        |
| `check:provider-consistency`      | `providers.ts` मा भएका प्रत्येक प्रदायकको `providerRegistry.ts` मा मिल्दो प्रविष्टि हुन्छ (र यसको उल्टो पनि, allowlist भित्र)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | हो                                        |
| `check:model-lifecycle`           | हातैले व्यवस्थापन गरिएका तीनवटा राउटिङ तालिकाहरू चेक-इन गरिएको lifecycle snapshot (#11503) सँग सुसंगत रहन्छन्: `FITNESS_TABLE` (`taskFitness.ts`) ले `REGISTRY` ले रुट गर्न सक्ने कुनै पनि retired id लाई स्कोर गर्दैन; प्रत्येक `BUILT_IN_ALIASES` लक्ष्य `REGISTRY` मा उपस्थित र retired-id snapshot बाट अनुपस्थित हुन्छ; `REGISTRY` मा अझै रहेका प्रत्येक retired id लाई forward गरिन्छ वा `allowedRetiredInCatalog` मा सूचीबद्ध गरिन्छ; र `DEFAULT_DEGRADATION_MAP` को कुनै पनि source वा target उक्त snapshot मा retired का रूपमा देखिँदैन। यसले कुनै model हाल live upstream द्वारा सेवा दिइरहेको छ भन्ने प्रमाणित गर्दैन। Offline — `config/quality/model-lifecycle.json` सँग तुलना गर्छ, जसलाई हातैले `npm run quality:refresh-model-lifecycle` (network; CI मा जोडिएको छैन) प्रयोग गरेर ताजा बनाइन्छ। `allowedRetiredInCatalog` भनेको burn-down ratchet हो: tracking issue सहित मात्र प्रविष्टि थप्नुहोस्।                                                                                   | हो                                        |
| `check:fetch-targets`             | client-side `src/` भित्रका प्रत्येक `fetch("/api/...")` वास्तविक `route.ts` मा resolve हुन्छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | हो                                        |
| `check:deps`                      | repo भित्रका प्रत्येक `package.json` मा रहेका `npm install` गर्न मिल्ने सबै deps `dependency-allowlist.json` मा हुन्छन्; नयाँ unpinned वा slopsquatted packages लाई flag गरिन्छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हो                                        |
| `audit:deps`                      | सबै पाँचवटा स्वतन्त्र lockfile (root, Electron, OpenCode plugins v1/v2 र provider) को npm audit। High र critical advisories ले ती root हरूका `package.json` वा `package-lock.json` परिवर्तन गर्ने pull request, साथै प्रत्येक non-PR run (nightly Release-Green ले base-red खोल्छ) लाई रोक्छन्; अन्य pull request हरूले warning पाउँछन्। `config/quality/dependency-audit-exceptions.json` मा रहेका समीक्षा गरिएका, म्याद सकिने exceptions (`check:vuln-ratchet` सँग साझा) ले dev-only package का सूचीबद्ध, non-critical advisories लाई समेट्न सक्छन्; तलको "Dependency advisory exceptions" हेर्नुहोस्। छुटेका वा असफल audits INCOMPLETE मानिन्छन् र रोक्छन्। प्रत्येक scope का lock hashes र reports सुरक्षित राखिन्छन्।                                                                                                                                                                                                                                                                            | हो                                        |
| `check:lockfile`                  | `package-lock.json` integrity — https registry, integrity hashes, no host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | हो                                        |
| `check:licenses`                  | SPDX license allowlist for production dependencies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | हो                                        |
| `check:tracked-artifacts`         | No build artifacts / committed `node_modules` symlinks (also runs in husky pre-commit; pre-push is intentionally light — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हो                                        |
| `check:ai-attribution`            | No AI/bot `Co-Authored-By` trailer or AI-generation footer in PR commits, title or body — Hard Rule #16 (in the `quality.yml` fast-gates loop for PR→`release/**` — reads the event payload, no-op off PRs — and a PR-only step in `ci.yml` lint for PR→`main`; also the husky `commit-msg` hook; human co-authors allowed; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `check:vitest-exclusions`         | Every Vitest exclusion names a tracking issue and appears in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | हो                                        |
| `check:file-size`                 | Source files (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) stay within `cap` and test files (`*.test.ts(x)`) within `testCap`; files frozen in `file-size-baseline.json` (`frozen` / `testFrozen`) must not grow past their recorded size                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                        |
| `check:error-helper`              | executors/handlers मा त्रुटि प्रतिक्रियाहरूले `buildErrorBody()` / `sanitizeErrorMessage()` प्रयोग गर्छन् (कठोर नियम #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | हो                                        |
| `check:migration-numbering`       | माइग्रेसन फाइलका नामहरू: पुरानो `001`–`241` शृङ्खला स्थिर गरिएको छ र नयाँ फाइलहरू `YYYYMMDDHHMMSS_<description>.sql` हुन्छन्। PR को आधारसँग तुलना गर्दा यसले हटाइएको माइग्रेसन, अनुकूलता प्रविष्टिबिना पुनःनामकरण गरिएको माइग्रेसन, र अन्तिम स्किमाले कम्युट नगर्ने गलत क्रमको वा सम्पादन गरिएको माइग्रेसन अस्वीकार गर्छ। कमिटले `src/lib/db/migrations/` अन्तर्गतको फाइल स्टेज गर्दा husky pre-commit hook मा पनि चल्छ (नामहरू, डुप्लिकेटहरू र स्थिर शृङ्खला मात्र; आधारसँगको तुलना CI मै रहन्छ — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:public-creds`              | `publicCreds.ts` बाहिर कुनै पनि शाब्दिक OAuth `client_id`/`client_secret` वा Firebase Web keys छैनन् (कठोर नियम #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हो                                        |
| `check:db-rules`                  | `src/lib/db/` मोड्युलबाहिर raw SQL छैन; `localDb.ts` बाट barrel-imports छैनन् (कठोर नियमहरू #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | हो                                        |
| `check:known-symbols`             | तिनका dispatch tables मा दर्ता गरिएका provider executors, routing strategies, र translators डिस्कमा भएका फाइलहरूसँग मेल खान्छन् — orphaned वा undeclared symbols छैनन्                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                        |
| `check:route-guard-membership`    | child process सुरु गर्ने प्रत्येक route लाई `isLocalOnlyPath()` द्वारा वर्गीकृत गरिएको छ (कठोर नियमहरू #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हो                                        |
| `check:test-discovery`            | रिपोका प्रत्येक `*.test.ts` / `*.spec.ts` फाइल कम्तीमा एउटा परीक्षण रनरद्वारा सङ्कलित हुन्छ (ratchet: `test-discovery-baseline.json` मा रहेको orphan सूची घट्न मात्र सक्छ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | हो                                        |
| `check:test-tla-order`            | `tests/unit` अन्तर्गतको कुनै पनि `node:test` फाइलले परीक्षण दर्ता गरेर, top-level `await` मा पुगेर, त्यसपछि थप परीक्षण दर्ता गर्दैन (#18045; ratchet: `test-tla-order-allowlist.json` घट्न मात्र सक्छ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                        |
| `check:agent-skills-sync`         | उत्पन्न agent-skills artifacts तिनको स्रोत catalog सँग मेल खान्छन् (कुनै drift छैन)। Release mode ले प्रत्येक skill जाँच गर्छ; feature PR (`pr` mode) ले यसले उत्पन्न पाठ सम्पादन गर्ने skills मात्र जाँच गर्छ — [उत्पन्न फाइलहरू र derived baselines](#generated-files-and-derived-baselines-written-at-release) हेर्नुहोस्                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:provider-asset-provenance` | Provider logos/assets मा अभिलेखित provenance entry हुन्छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `lint:json`                       | JSON config files पार्स हुन्छन् र रिपोका lint नियमहरू पूरा गर्छन्                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `typecheck:core`                  | त्रुटिविनाको TypeScript compilation (सल्लाहात्मक warnings मात्र)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | हो                                        |
| `typecheck:noimplicit:core`       | कडा `noImplicitAny` — भविष्यउन्मुख; धेरै पूर्व-अवस्थित कल साइटहरूमा अझै एनोटेसन आवश्यक छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **सल्लाहकार** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` लाई `src/app/(dashboard)/**` मा सीमित गरिएको छ (#7033) — `typecheck:core` को चयनित 27-फाइल allowlist मा कुनै पनि dashboard TSX समावेश छैन, र `next build` ले पनि यसको प्रकार जाँच गर्दैन (`next.config.mjs` ले `ignoreBuildErrors: true` सेट गर्छ), त्यसैले त्यहाँका अनाथ-identifier regression हरू (#6625/#6909) CI का लागि अदृश्य थिए। प्रति-फाइल/प्रति-TS-code को स्थिर baseline (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` जस्तै stale-enforcement pattern) सँग फरक तुलना गरिन्छ — baseline गरिएको गणनाभन्दा बाहिरका नयाँ त्रुटिहरूले मात्र gate असफल बनाउँछन्; पूर्व-अवस्थित त्रुटि समाधान भएपछि `--update` प्रयोग गरी ratchet down गर्नुहोस्।                                                                                                                                                                                                                                                                                                             | हो                                        |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) माथि सम्पूर्ण एपको production type check; `typecheck:core` को 27-फाइल allowlist र dashboard gate ले समेट्न नसक्ने सतह। `config/quality/build-typecheck-baseline.json` सँग फरक तुलना गरिन्छ; नयाँ वा बढेको प्रति-(file, code) गणनाले असफल बनाउँछ, घटेको गणनाले तपाईंलाई ratchet गर्न अनुरोध गर्छ। रनमा नयाँ वा बढेको pair समावेश हुँदा `--update` ले अस्वीकार गर्छ, जबसम्म `--force-regressions` पास गरिएको हुँदैन, र नयाँ रूपमा silenced गरिएको फाइललाई `--force-nocheck` पास नगरेसम्म अस्वीकार गर्छ; त्यसैले हरियो परिणाम प्राप्त गर्न baseline विस्तार गर्नु र स्थायी silence प्रदान गर्नु दुई छुट्टाछुट्टै जानाजानी गरिने कार्यहरू हुन्। साधारण `--force` अस्वीकार गरिन्छ। साथै `@ts-nocheck` प्रयोग गर्ने फाइलका लागि build scope लाई `config/quality/ts-nocheck-baseline.json` विरुद्ध स्क्यान गर्छ, किनकि यस्तो फाइलले कुनै पनि diagnostics रिपोर्ट गर्दैन र अन्यथा हरेक gate मा अदृश्य हुन्थ्यो। | हो                                        |

#### दुईवटा typecheck कार्यक्रमले फरक तरिकाले जवाफ दिन्छन्

`typecheck:core` र `check:build-typecheck` ले फरक options अन्तर्गत फरक
program compile गर्छन्, र एउटै फाइल एउटा program मा सफा तथा अर्कोमा त्रुटिले भरिएको हुन सक्छ।

`tsconfig.build.json` ले `"strict": false` सेट गर्छ, त्यसैले `noImplicitAny` बन्द हुन्छ। core
config ले अझ कडा options सहित चयनित 27-फाइल allowlist compile गर्छ र प्रत्येक
entry को import graph पछ्याउँछ, त्यसैले build program मा कहिल्यै नदेखिने फाइलहरू पनि त्यहाँ
जाँचिन्छन्।

फाइल typed छ कि छैन भन्ने मूल्याङ्कन गर्दा यसको परिणाम महत्त्वपूर्ण हुन्छ: **`check:build-typecheck`
अन्तर्गत zero diagnostics हुनुको अर्थ zero होइन**। 26
फाइलबाट `@ts-nocheck` हटाउँदा build program मा तीमध्ये 23 वटा सफा देखिए; तीमध्ये
सोह्रवटाले strict one मा करिब 120 वटा implicit-any त्रुटि देखाए। कुनै फाइललाई सफा भन्नुअघि
दुवै जाँच गर्नुहोस्।

### Job: `quality-gate`

`lint` पछि चल्छ (यसले lint job को ESLint report पढ्छ), unit shards र
`test-coverage` सँग समानान्तर रूपमा: यसले coverage को प्रतीक्षा गर्दैन। असफल भए merge रोक्छ।

| Script                       | Validates                                                                                                                                                                    | Blocking                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `quality:collect`            | `quality-metrics.json` उत्सर्जन गर्छ (lint job को रिपोर्टबाट ESLint चेतावनी/त्रुटि गणना, OpenAPI र i18n UI कभरेज; यस job मा कभरेज रिपोर्ट छैन)                               | हो (ratchet को upstream) |
| `quality:ratchet`            | `quality-baseline.json` मा रहेका `coverage.*` बाहेकका प्रत्येक मेट्रिकमा regression भएको छैन (`--allow-missing --except coverage.`; ESLint चेतावनी ≤ baseline)               | हो                       |
| `check:duplication`          | कोड duplication (jscpd@4) `quality-baseline.json` को baseline भन्दा बढी छैन                                                                                                  | हो                       |
| `check:complexity`           | फाइल-स्तरीय cyclomatic complexity cap भन्दा बढी छैन (core ESLint `complexity` + `max-lines-per-function`)                                                                    | हो                       |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — छुट्टै ESLint pass; CI ले दुवैलाई एउटै `check:complexity-ratchets` चरणका रूपमा चलाउँछ                               | हो                       |
| `check:dead-code`            | प्रयोग नगरिएका exports / files को ratchet (knip) baseline को तुलनामा regression गर्दैन                                                                                       | हो                       |
| `check:compression-budget`   | Compression benchmark budget — प्रत्येक engine का token-savings floor मा regression हुनु हुँदैन                                                                              | हो                       |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) मा regression हुँदैन; यसले धेरै हदसम्म `typecheck:noimplicit:core` लाई समेट्छ                                                        | हो                       |
| `check:codeql-ratchet`       | खुला CodeQL alert गणनामा regression हुँदैन (`gh api` मार्फत पढ्छ; token नभए graceful-skip हुन्छ) — refresh cadence र manual trigger का लागि तलको "CodeQL ratchet" हेर्नुहोस् | हो                       |
| `check:type-scale-ratchet`   | Kit type scale: 12 px भन्दा कम sizes र `src/` भित्रका `font-bold` मात्र घट्न सक्छन् (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook मा पनि लागू हुन्छ       | हो                       |

#### कभरेज ratchet `test-coverage` मा चल्छ

`quality-baseline.json` का `coverage.*` मेट्रिकहरू `quality-gate` मा मूल्याङ्कन गरिँदैनन्। `test-coverage` job ("कभरेज") ले merged
रिपोर्ट (`coverage/coverage-summary.json`) बनाउने चरणलगत्तै तिनको मूल्याङ्कन आफैँ गर्छ:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ले नाम prefix बाट सुरु हुने मेट्रिकहरू राख्छ, `--except <prefix>`
  ले अन्य सबै मेट्रिकहरू राख्छ (`scripts/quality/lib/metric-filter.mjs`)। `--only coverage.` का
  साथ collector ले कभरेज summary मात्र पढ्छ र अरू केही पढ्दैन: ESLint walk र lint
  artifact दुवै हुँदैनन्, त्यसैले `test-coverage` `lint` मा निर्भर हुँदैन।
- `test-coverage` मा चल्ने प्रक्रिया strict हुन्छ: यसमा `--allow-missing` हुँदैन, त्यसैले
  रिपोर्टमा नभएको baseline को `coverage.*` मेट्रिकले job असफल गराउँछ। कुनै baseline
  मेट्रिक चयन नगर्ने filter (prefix मा typo) ले शून्य मेट्रिकसहित सफल हुनुको सट्टा 2 exit गर्छ।
- baseline का प्रत्येक मेट्रिकलाई ठ्याक्कै दुईमध्ये एउटा job ले मूल्याङ्कन गर्छ;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` ले baseline र `ci.yml` पढेर
  दुई slice overlap भए वा कुनै मेट्रिक छुटेमा असफल गराउँछ।

विभाजनको कारण: `quality-gate` पहिले कभरेज summary पढ्नका लागि मात्र `test-coverage` समाप्त हुने
समय पर्खन्थ्यो, जसले सम्पूर्ण job लाई CI critical path को अन्त्यमा पुर्याउँथ्यो, र यसको
`--allow-missing` ले अनुपस्थित कभरेज रिपोर्टलाई skipped coverage ratchet मा परिणत गर्थ्यो। deterministic ratchet हरू
अब unit shards वा कभरेज job मा जे भए पनि चल्छन्। कभरेज regression ले `test-coverage` job ("कभरेज") असफल गराउँछ,
अब "Quality Ratchet" होइन।

#### Unit कभरेज: प्रत्येक shard अनुसार merged

प्रत्येक `test-unit` shard ले आफ्नै raw V8 कभरेज fold गर्छ, र `test-coverage` ले निर्णय गर्ने
रिपोर्टमा 16 वटा परिणाम fold गर्छ। प्रत्येक event (pull request, push, omni-queue
candidate, `merge_group`, dispatch) मा:

- प्रत्येक shard ले raw V8 कभरेजसहित suite चलाउँछ, त्यसलाई seal गर्छ (`prepare-v8-coverage.mjs pack`),
  sealed artifact लाई एउटा partial aggregate मा fold गर्छ (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification र fold का लागि `prepare` ले प्रयोग गर्ने प्रक्रियासहित) र
  `coverage-partial-<attempt>-<shard>` का रूपमा upload गर्छ। Partial मा fold गरिएको sealed raw manifest
  (`pack-manifest.json`, byte for byte) समावेश हुन्छ। सफल shard ले अरू केही upload गर्दैन; असफल
  shard ले आफ्ना raw files लाई `failed-unit-coverage-<attempt>-<shard>` का रूपमा upload गर्छ;
- `test-coverage` ले `select-v8-coverage.mjs <receipt> 16
partial` मार्फत प्रत्येक shard को producer चयन गर्छ (आफ्नो packaging, merge र upload
  steps पूरा भएको, सफल, त्यस shard को पछिल्लो attempt: आफ्नै receipt policy
  `v8-shard-partial-provenance-v1` अन्तर्गत raw artifacts ले पालना गरेको नियम), artifact id मार्फत
  ती 16 वटा partial download गर्छ, तिनलाई fold गर्छ (`prepare-v8-coverage.mjs combine`) र
  माथिका thresholds तथा कभरेज ratchet सहित c8 रिपोर्ट render गर्छ।

यसले बन्द अवस्थामा असफल हुन्छ। कुनै partial हराइरहेको, अर्को attempt, run वा candidate को भएको, परिवर्तन गरिएको (यसको packed वा raw hash), partial को नामअन्तर्गत raw artifact भएको, receipt ले रोजेकोमध्ये नभएको, अरू partial हरूभन्दा फरक checkout root अन्तर्गत merge गरिएको, वा आफूले बोकेको sealed manifest बाहेकका raw inputs, bytes वा candidate sources उल्लेख गरेको अवस्थामा `combine` ले c8 चल्नुअघि नै job रोक्छ। `prepare` र `merge-shard` ले raw artifact को नामअन्तर्गतको partial अस्वीकार गर्छन्, र अपेक्षित प्रत्येक shard ले instrumented coverage ल्याउनुपर्छ। sealed manifest विरुद्धको जाँच declarative हो: यसले partial र त्यसले बोकेको manifest एकअर्कासँग मिल्छन् भन्ने प्रमाणित गर्छ, partial ती raw files बाटै fold गरिएको थियो भन्ने होइन। त्यसैले matching manifest सहित फेरि forge गरी seal गरिएको partial पास हुन्छ, जसरी पहिले forged raw artifact पास हुन्थ्यो। `tests/unit/build/v8-shard-partials.test.mjs` र `tests/unit/build/v8-partial-selection.test.mjs` ले यी अस्वीकारहरू निश्चित गर्छन्;
`tests/unit/build/ci-coverage-per-shard.test.mjs` ले workflow निश्चित गरी यसका steps लाई सुरुदेखि अन्त्यसम्म चलाउँछ।

वास्तविक runs (46251359087 र 46277472990) मा मापन गर्दा: एउटा partial को आकार 25–29 MB हुन्छ, जबकि shard को raw
artifact 2.6–2.8 GB थियो। एउटा shard 40–70 s बढी चल्छ: `merge-shard` ले
55–90 s लिन्छ र यसले प्रतिस्थापन गरेको raw upload ले 15–26 s लिएको थियो। merge भित्रै राखेर मापन गरिएको सबैभन्दा ढिलो shard 27.8 मिनेट चल्यो, जुन हरेक event मा `test-unit` को 35 मिनेटको सीमाभन्दा करिब 7 मिनेट कम हो। merge step का दुईवटा ceilings छन्, त्यसैले अड्किएको merge ले step असफल बनाउँछ र shard ले अझै पनि आफ्ना raw files राख्छ: command job को shell भित्र `timeout --kill-after=30s 300` अन्तर्गत चल्छ, र step को 6-minute `timeout-minutes` runner agent को backstop का रूपमा रहन्छ। shard 3 of candidate b156 अड्किँदा agent को ceiling मात्रले काम गरेन (job 142010779551, job limit पुगेको 30 मिनेटपछि cancel गरिएको)। यसको heap प्रत्येक V8 isolate का लागि 2048 MB हो: मुख्य thread र बढीमा 4 verification threads runner को 16 GB भित्रै रहन्छन्, जहाँ प्रत्येकलाई 8192 MB दिँदा 40 GB पुग्थ्यो। समय `test-coverage` मा फिर्ता आउँछ: यसले अब raw artifacts download गर्दैन (126–259 s; 21.8 GB को सट्टा partials 211 MB), पहिले runner disk खाली गर्दैन (52–147 s; त्यो step चल्नुअघि hosted runner मा 87 GB खाली थियो), र raw fold पनि चलाउँदैन, जसका कारण Merge + report + gate ले 711–764 s लिने गर्थ्यो; `combine` ले 26–29 s लियो।

**संख्याहरूमा एउटा परिवर्तन।** प्रत्येक function को प्रत्येक offset मा execution count का आधारमा per-shard fold सबै raw input को full fold सँग मिल्छ (त्यो run मा 87,079 functions तुलना गरिए, एउटाको पनि count फरक थिएन), र statements, lines तथा functions मा पनि मिल्छ, जुन समान थिए। तर adjacent ranges कसरी nested हुन्छन् भन्नेमा यो मिल्दैन: merge library ले प्रत्येक step मा समान count भएका adjacent ranges जोड्छ, त्यसैले samples भेटिने क्रमअनुसार nesting निर्भर हुन्छ, र c8 ले प्रत्येक range का लागि एउटा branch गन्छ। त्यस run मा per-shard fold ले 1,360 बढी covered branches र कुलमा 1,359 बढी branches गन्यो: 84.86% बाट 84.93% (+0.07 point) भयो। यो noise होइन, method को एकपटकको shift हो: full fold का उही inputs लाई पुनः क्रमबद्ध गर्दा 159 raw files को sample मा यसको branch count बढीमा 5 मात्रले बदलियो, 10,838 मध्ये। Coverage ratchet यसका कारण सर्दैन:
`coverage.branches` (baseline 65.08, direction up) ले केवल drop हुँदा असफल हुन्छ, र `--require-tighten` advisory हो जबकि `_policy.requireTighten` `false` (velocity phase) छ। baseline लाई release ले पुनः मापन गर्छ, यो परिवर्तनले कहिल्यै गर्दैन।

**Switch कसरी तय गरियो।** switch हुनुअघिसम्म per-shard merge pull requests मा full fold को छेउमा shadow रूपमा चल्थ्यो, र `scripts/ci/compare-v8-coverage-shadow.mjs` ले दुवै तुलना गर्थ्यो
(artifact `coverage-shadow-compare`, 14 दिनसम्म राखिने)। यसको `acceptable` ले branch totals मापन गरिएको order noise (reference को 0.05%) भित्र रहनुपर्ने पनि माग्थ्यो, जुन माथिको nesting difference ले स्वभावतः नाघ्छ। त्यसैले switch को criterion `equivalent` हो: उही inputs, scripts, functions र source maps, प्रत्येक offset मा उही count, तथा statements, lines र functions समान। full fold
(`prepare`, कुनै kind को नाम नदिँदा `select-v8-coverage.mjs` ले अझै serve गर्ने) र comparison स्थानीय प्रयोगका लागि रहन्छन्: उही sealed raw artifacts लाई दुवै तरिकाले fold गरी तुलना गर्नुहोस्।

**ज्ञात सीमा।** partial ले कुनै transform evidence बोक्दैन, त्यसैले `combine` ले एउटा shard को source layout लाई अर्को shard मा project गर्न सक्दैन: फरक checkout roots अन्तर्गत merge गरिएका partial हरूलाई सुरुमै अस्वीकार गर्छ (`partial-checkout-roots-differ`)। Hosted runners ले एउटै path अन्तर्गत checkout गर्छन्, त्यसैले त्यहाँका shards कहिल्यै फरक हुँदैनन्। pull request का test shards लाई self-hosted slots मा पठाउने repository variable (2026-10-28 देखि बन्द) ले तिनलाई फरक paths अन्तर्गत चलाउँछ: सक्रिय गरिएमा, त्यस्तो प्रत्येक pull request को Coverage job उक्त refusal का कारण असफल हुन्छ, जबसम्म partial हरूले त्यो evidence बोक्न थाल्दैनन् (`docs/ops/RUNNER_BOX.md`)।

Execution counts परिवर्तन हुने एउटा case ज्ञात छ: block detail नभएको, count बोकेको function-level sample। V8 ले block detail नभएका functions कहिल्यै नचलेको अवस्थामा मात्र report गर्छ, र 171 हजार वास्तविक function samples मध्ये count भएको एउटा पनि देखा परेन; incremental merge ले त्यस्ता पहिलो दुई samples मध्ये पहिलोको count राख्नेछ, त्यसैले परिणाम कुन samples पहिले भेटिन्छन् भन्नेमा निर्भर हुनेछ।

### Job: `quality-extended`

job-level `continue-on-error` नभएको mixed job: `--ratchet` पास गर्ने step ले `quality-baseline.json` सँगको मापन गरिएको regression मा job असफल बनाउँछ। केवल `check:circular-deps` र scanner install step advisory हुन् (step-level `continue-on-error: true`)। बाह्य scanners `gh release download` मार्फत install हुन्छन्; gitleaks अनुपस्थित हुँदा `check:secrets` आफैँ skip हुन्छ (exit 0), जबकि तिनको measurement हराएको अवस्थामा `check:vuln-ratchet`, `check:workflows` र `check:openapi-breaking` बन्द अवस्थामा असफल हुन्छन्।

| Script                   | मान्य गर्छ                                                                                                                                                                                                                      | अवरोध गर्ने                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `check:circular-deps`    | कुनै पनि चक्रीय निर्भरता छैन (dpdm)                                                                                                                                                                                             | **सल्लाहमूलक**                                     |
| `check:bundle-size`      | बन्डलको आकार निर्धारित सीमाभन्दा बढी हुँदैन; मापन गर्न नसकिने आकारले पनि असफल गराउँछ                                                                                                                                            | **--ratchet सहित अवरोधकारी**                       |
| `check:secrets`          | गोप्य जानकारी स्क्यान (gitleaks) — बाइनरी अनुपस्थित भए छोडिन्छ                                                                                                                                                                  | **--ratchet सहित अवरोधकारी**                       |
| `check:vuln-ratchet`     | निर्भरता जोखिमहरू (osv-scanner) मा प्रतिगमन हुँदैन — मापन नगरिएको अवस्थामा `--ratchet` ले INCOMPLETE का रूपमा असफल गराउँछ (exit 2)                                                                                              | **--ratchet सहित अवरोधकारी**                       |
| `check:workflows`        | वर्कफ्लो lint (actionlint + zizmor); स्क्यानरहरू अनुपस्थित/बिग्रिएका, रिपोर्टहरू अमान्य वा ratchet baseline अनुपस्थित भए INCOMPLETE का रूपमा असफल हुन्छ। मान्य findings ले चयन गरिएको strict/advisory/ratchet नीति पालना गर्छन् | कार्यान्वयन आवश्यक; CI मा zizmor ratchet अवरोधकारी |
| `check:openapi-breaking` | पिन गरिएका event commits विरुद्ध सार्वजनिक API contract (PR merge-base, push अघि, merge-group base; scheduled/manual checkout मा first parent); आवश्यक मापन असफल भए बन्द हुन्छ                                                  | **--ratchet सहित अवरोधकारी**                       |

### Job: `docs-sync-strict`

`main` वा `release/**` मा समावेश गरिएका PR हरूमा docs वा code परिवर्तन भएमा चल्छ। असफल भए merge रोक्छ।
`quality.yml` को `docs-gates` job ले पनि ती परिवर्तनहरूका लागि `check:docs-all` चलाउँछ।

| Script                         | मान्य गर्छ                                                                                                                                           | अवरोध गर्ने                |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | तलका ६ वटा sub-gates क्रमशः चलाउने meta-gate                                                                                                         | हो                         |
| ↳ `check:docs-sync`            | CHANGELOG र OpenAPI version को सुसंगतता, PR ले root सम्पादन गर्दा strict `llm.txt` mirrors, र release mode मा पूर्ण mirror जाँच                      | हो                         |
| ↳ `check:docs-counts`          | prose मा भएका गणनाहरू (provider count, migration count आदि)। दुई mode: feature PR हरूमा `pr`, अन्यत्र `release` — तलको "Derived values" हेर्नुहोस्   | हो                         |
| ↳ `check:env-doc-sync`         | `.env.example` मा भएका प्रत्येक env var docs table मा दस्तावेजीकृत छन्, र यसको विपरीत पनि                                                            | हो                         |
| ↳ `check:deprecated-versions`  | OmniRoute लाई स्पष्ट रूपमा श्रेय दिइएका version हरू (3.6.x र त्यसभन्दा अघिका) को संकेत गर्छ। मितिहरूलाई बेवास्ता गर्छ।                               | `--strict` सहित मात्र      |
| ↳ `check:doc-links`            | docs भित्रका आन्तरिक markdown links वास्तविक files मा resolve हुन्छन् (`[text]`/`(path)` form)                                                       | हो                         |
| ↳ `check:fabricated-docs`      | docs मा उद्धृत routes, env vars, CLI commands, hook names र file paths codebase मा अस्तित्वमा छन्। `--strict` मार्फत hard gate; flag बिना soft-fail। | CI मा `--strict` मार्फत हो |
| `check:cli-i18n`               | CLI का `t()` keys `bin/cli/locales/en.json` मा अस्तित्वमा छन् (दुवै mode); release mode मा मात्र pt-BR / zh-CN / zh-TW को `en.json` सँग parity       | हो                         |
| `check:openapi-coverage`       | OpenAPI spec ले वास्तविक routes को कम्तीमा ratcheted floor समेट्छ                                                                                    | हो                         |
| `check:openapi-security-tiers` | `openapi.yaml` मा भएका security tier annotations `routeGuard.ts` का classifications सँग सुसंगत छन्                                                   | **सल्लाहमूलक**             |
| `check:openapi-routes`         | `openapi.yaml` को प्रत्येक path वास्तविक `route.ts` मा resolve हुन्छ (anti-hallucination)                                                            | हो                         |
| `check:docs-symbols`           | `docs/**/*.md` मा भएका प्रत्येक `/api/...` reference वास्तविक `route.ts` मा resolve हुन्छ (anti-hallucination)                                       | हो                         |
| `i18n translation drift`       | `docs/i18n/**` mirrors र `.i18n-state.json` बीचको अवस्था — PR हरूमा सल्लाहमूलक (translation wave ले mirrors refresh गर्छ), push र nightly मा strict  | PR हरूमा **सल्लाहमूलक**    |

#### Translation mirrors व्युत्पन्न files हुन् (PR mode बनाम release mode)

अनुवाद वेभ (`docs/i18n-*` / `chore/i18n-*`, निर्धारित
`i18n-mirror-refresh.yml` सहित) र रिलिज रिफ्रेसले अनुवाद गरिएका मिररहरू र `.i18n-state.json` पुनर्लेखन गर्छन्।
रूट `llm.txt` परिवर्तन गर्ने फिचर PR हरूले त्यसका मेकानिकल प्रतिलिपिहरू पनि कमिट गर्छन्। मिरर गेटहरूले
`--mode=pr|release`, त्यसपछि `OMNIROUTE_GATE_MODE`, र त्यसपछि Actions इभेन्टको क्रममा
`scripts/check/lib/gateMode.mjs` मार्फत आफ्नो मोड निर्धारण गर्छन्। स्थानीय रनहरू पूर्वनिर्धारित रूपमा `release` हुन्छन्।

- `check:docs-sync` ले हरेक जाँच release मोडमा चलाउँछ। PR मोडले package.json/OpenAPI
  संस्करणहरू, रूट CHANGELOG शीर्षकहरू र superseded docs जाँच गर्छ। `config/quality/derived-paths/*.json` मा
  translation writer का रूपमा घोषित head branch ले दुवै मिरर जाँच कडाइका साथ चलाउँछ। `llm.txt` वा त्यसका प्रतिलिपिहरू
  सम्पादन गर्ने PR ले कडा `llm.txt` जाँच चलाउँछ, र अनुवाद गरिएका CHANGELOG मिररहरू सम्पादन गर्ने PR ले कडा CHANGELOG
  जाँच चलाउँछ। दुवै docs job ले diff base का रूपमा Actions PR merge commit को पहिलो parent प्रयोग गर्छन्। PR ले रूट
  `llm.txt` परिवर्तन गर्दा `node scripts/i18n/sync-llm-mirrors.mjs` चलाएर त्यसको output रूट परिवर्तनसँगै कमिट गर्नुहोस्। अन्य
  PR हरूका लागि consistency जाँचले प्रत्येक मिरर अवस्थित हुँदा, त्यसमा `---` separator कायम हुँदा र त्यसले रूट body वा
  अधिकांश मिररले साझा गरेको body मध्ये कुनै एक बोकेको हुँदा base बाट आएको `llm.txt` drift सहन्छ।
- `check:pr-derived-paths` ले रूट `llm.txt` परिवर्तनसँगै यी मेकानिकल प्रतिलिपिहरूलाई अनुमति दिन्छ, यदि कमिट गरिएका प्रतिलिपिहरू
  base संस्करणहरूबाट बनेको copier output सँग, तिनका locale header सहित, मेल खान्छन्। अन्य अनुवादहरूले विद्यमान derived-family
  नियमहरू पालना गर्छन्।
- pre-commit hook ले `check-docs-sync.mjs --mode=pr` चलाउँछ, किनकि साधारण स्थानीय run पूर्वनिर्धारित रूपमा
  release मोडमा चल्छ, जहाँ base बाट विरासतमा आएको बासी मिररले translation wave नचलुञ्जेल त्यसपछिका हरेक commit रोक्नेछ।
  यही नियम Husky hook ले चलाउने कुनै पनि mode-aware gate मा लागू हुन्छ; hook ले `--mode=pr` पास गर्छ र release-mode run ले
  कडा verdict दिन्छ।
- मिरर-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release मोडले हरेक locale assert गर्छ। PR मोडले `.i18n-state.json` अनुसार English source सँग
  हालसम्म अद्यावधिक रहेका मिररहरू मात्र assert गर्छ (पूरै file hash वा test ले pin गरेको section को रेकर्ड गरिएको section hash)
  र बासीहरूलाई कारणसहित skip गर्छ। `target_hash` provenance checks दुवै मोडमा हरेक locale का लागि चल्छन्। Freshness प्रति `## `
  section हुन्छ, unit `run-translation.mjs` ले hash गर्छ; लामो section (यस file को gate inventory यसको करिब आधा भाग हो) को अर्थ
  त्यसमा भएको कुनै पनि edit ले ती मिररहरूलाई बासी बनाउँछ, र अर्को wave नआएसम्म तिनका PR-mode assertions skip हुन्छन्। English source मा
  अब नरहेको anchor ले पूरै file comparison मा fallback गर्छ।
- `i18n translation drift` — PR हरूमा advisory, push, nightly र release cut मा strict हुन्छ, त्यसैले बासी मिरर release मा
  ship हुन सक्दैन।

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` का रूपमा पनि export गरिएको, `--dry-run` सहित) ले source परिवर्तन गर्ने
PR मा `llm.txt` का मिररहरू पुनर्लेखन गर्छ। Release refresh, translation wave र निर्धारित `i18n-mirror-refresh.yml` ले पनि
यसलाई चलाउँछन्। निर्धारित refresh ले dry run मार्फत विरासतमा आएको drift पत्ता लगाउँछ र `check:docs-all` अघि प्रतिलिपिहरू
sync गर्छ।

`docs/diagrams/` अन्तर्गतका बाह्र README SVG हरू generated हुन् (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ले सबैलाई पुनः generate गर्छ)। प्रत्येकको byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) हुन्छ, जसले release मोडमा कमिट गरिएको file बासी हुँदा fail गर्छ; PR मा
`check:generated-artifacts` ले PR ले सम्पादन गरेको SVG लाई जाँच गर्छ र base को drift लाई release refresh का लागि छोडिन्छ
([Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release) हेर्नुहोस्) — र `check:docs-counts` ले canonical
numbers तिनका `<text>` nodes बाट पढ्छ — त्यसैले outlining step ले outline गरिएका हरेक string लाई invisible `<text>` का रूपमा
file मा राख्छ। SVG canonical-numbers check ले `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) मा सूचीबद्ध
files पढ्छ: `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, साथै `public/images/tier-flow-dark.svg` र `tier-flow-light.svg`; free-forever, catalog-entry,
recurring-pool र scoring-factors दाबीहरूले `promise-pillars.svg`, `free-tier-budget.svg` र `strategies-grid.svg` पनि पढ्छन्। यी
generators ले बनाउने counts (provider total, MCP tools, routing strategies, free-forever providers, …) literal बाट नभई
`scripts/docs/readmeFacts.mjs` मार्फत facts snapshot `docs/reference/derived-facts.json` बाट आउँछन्, त्यसैले कुनै पनि branch मा
diagram पुनः generate गर्दा कमिट गरिएको file पुनरुत्पादन हुन्छ। `free-tier-budget.svg` ले आफ्ना rows उही snapshot
(`code.freeTierBudget`, facts probe ले record गरेको catalog summary) बाट बनाउँछ, त्यसैले `FREE_MODEL_BUDGETS` मा भएको परिवर्तन
अर्को refresh मा card सम्म पुग्छ, CI लाई रातो बनाउने सट्टा।

### Derived values: `pr` र `release` gate modes

Feature PR ले आफ्नो base को state मा निर्भर हुने कुनै value लेख्दैन: provider, migration,
MCP-tool र strategy counts, README SVG numbers, facts snapshot। एउटा step ले यी सबै पुनः गणना गर्छ,
release र nightly derived-refresh PR ले चलाउने `npm run release:refresh-derived` मार्फत। त्यसैले **releases बीचमा base
live code भन्दा पछाडि हुनु डिजाइनअनुसार हो**, र sibling ले provider थपेपछि tree लाई live code सँग तुलना गर्ने gate वा test
हरेक PR मा red हुने थियो। Derived values को निर्णय गर्ने gates त्यसैले दुईमध्ये कुनै एक मोडमा चल्छन्,
जसको निर्धारण `scripts/check/lib/gateMode.mjs` ले गर्छ (पहिलो match लागू हुन्छ):

1. कमान्ड लाइनमा `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` वातावरण चर (`pr` वा `release`);
3. GitHub Actions घटनाबाट स्वचालित रूपमा: जसको head `release/v*` होइन त्यस्तो `pull_request`,
   `merge_group`, वा `omni-queue/**` मा push → `pr`; बाँकी सबै (push, schedule,
   dispatch, release PR `release/v* → main`, कुनै पनि स्थानीय रन) → `release`।

प्रत्येक मोडमा `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ले के असफल गराउँछ:

| मोड       | असफल हुने अवस्था                                                                                                                                                                                                                                                                                                                                                                                                    | प्रत्यक्ष तथ्यहरू आवश्यक |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | प्रत्येक जाँच, tree बाट सङ्कलन गरिएका तथ्यहरूसँग कडा समानता: stale count, version, coverage floor वा SVG number मध्ये कुनै पनि STRICT drift भएमा असफल (gate ले सधैँ अपनाउँदै आएको व्यवहार)                                                                                                                                                                                                                          | हो                       |
| `pr`      | परिवर्तनले गरेको कुरा मात्र, PR base सँग उही claim extractors प्रयोग गरेर तुलना गरिन्छ: (1) त्यो जाँच र फाइलका लागि base मा नभएको managed value थपिएमा ("PR ले managed number सम्पादन गर्यो — लाइनलाई base text मा पुनर्स्थापना गर्नुहोस्"); (2) base मा रहेको required claim head बाट हराएमा। तथ्यहरू आवश्यक नपर्ने content invariants release mode मै जस्तै चल्छन्; release-only जाँचहरू सूचीकृत गरेर skip गरिन्छ | होइन                     |

Agent-instruction फाइलहरूमा कुनै पनि derived count हुँदैन: `AGENTS.md`, `llm.txt` (र यसका
`docs/i18n/*/llm.txt` प्रतिहरू), bs `AGENTS.md` fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` र प्रत्येक `skills/*/SKILL.md` ले source (उदाहरणका लागि
`src/shared/constants/routingStrategies.ts` मा रहेको `ROUTING_STRATEGY_VALUES`) र त्यसको सट्टा
`npm run facts` तर्फ संकेत गर्छन्। "No derived counts (agent-instruction file …)" invariant ले
दुवै मोडमा त्यहाँको कुनै count (providers, migrations, MCP tools and scopes, routing strategies,
scoring factors, mode packs) भेटिएमा असफल गराउँछ, त्यसैले release refresh ले instruction file
पुनर्लेखन गर्नुपर्दैन।

`pr` मोडमा writer branches ले managed values सम्पादन गर्न सक्छन्: `chore/derived-*` (nightly refresh
PR), `release/v*`, र translation waves `docs/i18n-*` तथा `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`)। Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) लाई फेरि मूल्याङ्कन गरिँदैन: gate ले पहिले नै एक-एक गरी मूल्याङ्कन गरेका PR हरूको
योग मात्र गर्छन्।

Exit codes: `0` clean · `1` STRICT drift (वा `--strict` सहित soft drift) वा managed-value
violation · `2` infrastructure — code facts सङ्कलन गर्न नसकिएको (tsx probe असफल वा timeout भएको;
timeout `OMNIROUTE_FACTS_TIMEOUT_MS` हो, default 600000 ms) वा CI मा PR diff base resolve गर्न
नसकिएको। Exit 2 कहिल्यै documentation divergence होइन: job पुनः चलाउनुहोस् वा environment
ठीक गर्नुहोस्।

प्रत्येक मोड कहाँ चल्छ:

| कहाँ                                                                                            | मोड                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| फिचर PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                   | `pr` (स्वचालित); job ले base लाई `BASE_SHA` को रूपमा पास गर्छ र `fetch-depth: 2` सहित checkout गर्छ                                                                                                        |
| `merge_group`, `omni-queue/**` उम्मेदवारहरू, merge train को पूर्ण gate सूची                     | `pr`                                                                                                                                                                                                       |
| Release PR (`release/v* → main`), pushes, अनुसूचित र म्यानुअल runs                              | `release`                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                    | HARD items `OMNIROUTE_GATE_MODE=pr` सहित चल्छन् ("के base ले समस्या ल्यायो?"); DRIFT item `derived-refresh` ले `npm run release:refresh-derived -- --check` चलाउँछ (strict view, base-red कहिल्यै खोल्दैन) |
| Release (`/generate-release` phases 0a र 1; skill wiring छुट्टै owner-approved change हो)       | `npm run release:refresh-derived` ले derived files लेख्छ; release PR का आफ्नै checks त्यसपछि `release` मोडमा चल्छन्                                                                                        |
| `nightly-derived-refresh.yml` (दैनिक, उच्चतम `release/vX.Y.Z`, release-freeze अन्तर्गत छोडिन्छ) | `npm run release:refresh-derived -- --profile=nightly`; diff भएमा `chore/derived-refresh` बाट ONE PR खुला राख्छ; कहिल्यै merge गर्दैन                                                                      |

यसका पछाडिका commands:

- `npm run facts` ले प्रत्येक derived number लाई JSON को रूपमा प्रिन्ट गर्छ (`scripts/release/facts.mjs`)।
  `--key=code.mcpTools` ले एउटा value प्रिन्ट गर्छ, `--snapshot` ले live tree को सट्टा commit गरिएको snapshot पढ्छ। facts सङ्कलन गर्न नसकिएमा Exit 2 हुन्छ।
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ले derived
  files लाई एकै pass मा, यस क्रममा पुनः गणना गर्छ (`--only=` का लागि step ids): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate को rewrite plan docs मा लागू गरेर, त्यसपछि तिनका `docs/i18n/` mirrors मा लगिन्छ),
  `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (tree ले
  `syncE2eTimings` ship नगरेसम्म छोडिन्छ), `ui-keys` (`en.json` बाट हटाइएका keys prune गर्छ र
  `--rewritten-since=<ref>` — default `origin/main` — सहित, पछिल्लो release देखि पुनर्लेखन गरिएका
  English values लाई पुनः queue गर्छ; values लाई environment वा `.env` मा configured backend
  (`OMNIROUTE_TRANSLATION_*`, ती keys मात्र पढिन्छ) वा Google engine ले यही run मा अनुवाद गर्छ।
  backend बिना यसले `__MISSING__` markers कहिल्यै लेख्दैन: release profile असफल हुन्छ, nightly ले
  keys छोड्छ, र `--allow-untranslated` ले तिनलाई उद्देश्यपूर्वक लेख्छ), `llm-mirrors` र
  `verify-generated` (लेखिसकेपछि release mode मा `check:generated-artifacts`
  र `check:agent-skills-sync` पास हुनैपर्छ; `--check` मा र `--only` ले यसलाई
  बाहिर राख्दा छोडिन्छ; failure भए exit 2 हुन्छ)। `changelog` step opt-in हो
  (`--with-changelog`, release profile मा मात्र)। `--profile=nightly`
  ले version claim लाई कहिल्यै छुँदैन। `-- --check` सहित चलाउँदा यसले केही लेख्दैन र कुनै file
  परिवर्तन हुने वा managed value लाई manual edit आवश्यक पर्ने अवस्थामा exit 1 हुन्छ (दुवैको सूचीसहित);
  infrastructure failure मा exit 2 हुन्छ। `--json` ले result लाई JSON को रूपमा प्रिन्ट गर्छ।
  `docker-pulls` step ले Docker Hub मा `diegosouzapw/omniroute` र
  `cheaperinference/omniroute` का pull counts जोड्छ र formatted badge लाई
  `docs/badges/docker-pulls.json` मा लेख्छ। `--check` मा step छोडिन्छ, र Docker Hub request
  असफल भएमा refresh ले विद्यमान badge file लाई जस्ताको तस्तै राखेर अघि बढ्छ।
- `docs/reference/derived-facts.json` पछिल्लो refresh ले प्रयोग गरेको facts को snapshot हो। यसलाई
  refresh ले मात्र लेख्छ। README SVG generators ले यसलाई पढ्छन्, र PR-time unit tests ले
  live code सँग होइन, commit गरिएका docs र generated files लाई यससँग तुलना गर्छन्। suite को
  एकमात्र live comparison `tests/unit/check-docs-counts-sync.test.ts` मा रहेको
  "the release refresh closes the cycle" हो: live facts सहित refresh को rewrite plan लाई
  memory मा लागू गर्दा यसले report नगरेको कुनै STRICT drift बाँकी रहँदैन, र पुनः planning गर्दा
  केही परिवर्तन हुँदैन।

स्थानीय रूपमा पुनः उत्पादन गर्न (स्थानीय run को default `release` हुन्छ):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR लाई मूल्याङ्कन गरिने कुरा
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release ले rewrite गर्ने कुरा
```

समाधान गर्न सकिने base नभएमा (`BASE_SHA`/`BASE_REF` छैन, स्थानीय
`origin/release/v<version>` छैन) स्थानीय `pr` run ले warning प्रिन्ट गर्छ र असफल हुनुको
सट्टा diff लाई छोड्छ।

### Job: `i18n-ui-coverage`

| Script                            | मान्य गर्छ                                                                                                                                                                                                      | अवरोध गर्ने            |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n कुञ्जी कभरेज ≥ 65% छ                                                                                                                                                                                    | हो (दुवै मोड)          |
| `check:ui-icu`                    | प्रत्येक UI क्याटलगको प्रत्येक सन्देश `IntlMessageFormat` मार्फत कम्पाइल हुन्छ                                                                                                                                  | हो (दुवै मोड)          |
| `check-ui-value-drift` (inline)   | पुनर्लेखन गरिएको अङ्ग्रेजी **मान**ले कुनै पुरानो अनुवाद बाँकी राख्दैन                                                                                                                                           | हो (रिलिज मोडमा मात्र) |
| `check-new-key-coverage` (inline) | प्रत्येक **नयाँ** अङ्ग्रेजी कुञ्जी हरेक लोकेलमा अनुवाद गरिएको हुन्छ — `__MISSING__:` मार्कर अस्वीकार गरिन्छ                                                                                                     | हो (रिलिज मोडमा मात्र) |
| `check-key-completeness` (inline) | प्रत्येक UI क्याटलग (र, `--catalog=cli` सहित, प्रत्येक CLI क्याटलग) मा यसको `en.json` को ठ्याक्कै कुञ्जी-समूह हुन्छ; `pr` मोडमा, प्रत्येक क्याटलगले मर्ज बेसमा PR ले परिवर्तन गरेको आफ्नै संस्करणसँग तुलना गर्छ | हो (दुवै मोड)          |
| `check-translation-ratio`         | प्रत्येक लोकेलको वास्तविक-अनुवाद अनुपात (अङ्ग्रेजीसँग समान / प्लेसहोल्डर / अनुमति-सूचीबाहिर बाँकी रहेका हराएका अनुवाद) `config/quality/i18n-translation-baseline.json` + slack भन्दा बढी हुनु हुँदैन            | हो (रिलिज मोडमा मात्र) |

`fetch-depth: 0` आवश्यक छ — value-drift गेटले `en.json` लाई मर्ज बेससँग तुलना गर्छ।

**दुई मोड (2026-11-13 देखि)।** फिचर PR ले `en.json` (र
`bin/cli/locales/en.json`) मा कुञ्जीहरू थप्छ वा पुनर्लेखन गर्छ र अन्य कुनै लोकेललाई परिवर्तन गर्दैन;
`check:pr-derived-paths` (`pr-test-policy` job, `config/quality/derived-paths/translation.json`
family) ले त्यसो गर्ने फिचर PR असफल गराउँछ। अन्य लोकेलहरू प्रत्येक रिलिजमा
`release:refresh-derived` मार्फत एकपटक पूरा गरिन्छ, जसले
`scripts/i18n/sync-ui-keys.mjs` मा `syncUiKeys()` कल गर्छ (हराएका कुञ्जीहरू थप्ने, हटाइएका कुञ्जीहरू
हटाउने, पुनर्लेखन गरिएको अङ्ग्रेजीका अनुवादहरूलाई `rewrittenSinceRef` ले चिन्ह लगाउने, अनुवाद गर्ने),
वा अनुवाद वेभमार्फत पूरा गरिन्छ। गेटहरूले मोड
`scripts/check/lib/gateMode.mjs` बाट पढ्छन्: `pr` मोडमा (फिचर PR हरू,
`merge_group`, `omni-queue/**`) माथिका रिलिज-मोड गेटहरूले `SKIP reason=pr-mode` प्रिन्ट गर्छन् र
0 सहित बाहिरिन्छन्; `release` मोडमा (रिलिज PR, `main` मा push, `workflow_dispatch`, स्थानीय रनहरू)
तिनीहरू पहिलेझैँ कडा हुन्छन्, र रिलिज PR मा diff-aware गेटहरूले `BASE_REF=origin/main` पाउँछन्, त्यसैले
उनीहरूले चक्रले थपेका वा पुनर्लेखन गरेका प्रत्येक कुञ्जीको मूल्याङ्कन गर्छन्। फिचर-PR को निर्णय स्थानीय रूपमा
`--mode=pr` सहित पूर्वावलोकन गर्नुहोस्।

`pr` मोडमा पनि लोकेल क्याटलगहरू परिवर्तन गर्ने PR (अनुवाद वेभ, रिलिज refresh,
अनुवाद-मात्र सुधार) लाई skip गरिँदैन: `check-key-completeness` ले परिवर्तन गरिएको प्रत्येक क्याटलगलाई
मर्ज बेसमा रहेको त्यही क्याटलगसँग तुलना गर्छ (`scripts/i18n/lib/touched-catalogs.mjs`) र
क्याटलगबाट हराएको कुञ्जी, `en.json` मा नभएको कुञ्जी, वास्तविक अनुवाद `__MISSING__:` मार्करमा
वा अङ्ग्रेजी पाठमा परिणत भएको अवस्था, वा PR ले नछोएको अङ्ग्रेजी स्ट्रिङका प्लेसहोल्डर/ट्यागहरूलाई
अब interpolate नगर्ने मान भेटिएमा असफल हुन्छ। PR मा नयाँ क्याटलगले सम्पूर्ण `en.json` कुञ्जी-समूह
समेट्नुपर्छ। यसले PR ले छोएका क्याटलगहरूका लागि ratio र CLI-parity गेटहरूले देख्ने अवस्थालाई समेट्छ।

लोकेल-parity unit परीक्षणहरू (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) ले `tests/_helpers/localeParityMode.ts` मार्फत उही मोडहरू पालना गर्छन्:
`pr` मोडमा तिनीहरूले key-parity assertions skip गर्छन् र मर्ज बेसदेखि अङ्ग्रेजी परिवर्तन भएका
कुञ्जीहरूको placeholder parity रिलिज refresh का लागि छोड्छन् (unit-test job को shallow
checkout ले यसलाई पढ्न नसक्ने अवस्थामा प्रत्येक कुञ्जी)। त्यो helper नै मोड-आधारित skip का लागि
**एकमात्र स्वीकृत माध्यम** हो:
`check:test-masking` ले `.skip(` र `{ skip: true }` गन्छ, तर यसले फर्काउने गणना गरिएको
`{ skip: "<reason>" }` गन्दैन, त्यसैले `tests/unit/locale-parity-mode.test.ts` ले यसलाई प्रयोग गर्न
अनुमति दिइएका परीक्षणहरूको सूची निश्चित गर्छ — एउटा थप्नु भनेको समीक्षा गरिएको सूची-संशोधन हो।

#### `check-ui-value-drift` — पुरानो-अनुवाद गेट

अन्य गेटहरूले संरचनात्मक रूपमा देख्न नसक्ने एउटा i18n regression पत्ता लगाउँछ: अङ्ग्रेजी मान
पुनर्लेखन गरिन्छ र अघिल्लो अङ्ग्रेजीबाट व्युत्पन्न अनुवादहरू पुरानै रहन्छन्, त्यसैले
गैर-अङ्ग्रेजी प्रयोगकर्ताहरूले आत्मविश्वास जगाउने तर अहिले गलत प्रतिलिपि पढिरहन्छन्।

यो वास्तविक रूपमा डिप्लोय भइसकेको छ। Antigravity login helper आएपछि `oauthModal.googleOAuthWarning`
पुनर्लेखन गरिएको थियो (#5203); **43 मध्ये 39 लोकेल**ले अपरेटरहरूलाई "पूरा URL
कपी गरेर तल paste गर्नुहोस्" भन्ने पाठ नै राखे — जुन यस provider का लागि पूरा हुन नसक्ने
प्रवाह हो। #8463 सम्म यो थाहा भएन, किनभने:

- `sync-ui-keys` ले **अनुपस्थित** कुञ्जीहरू मात्र पछाडिबाट थप्छ, **पुराना** कुञ्जीहरू कहिल्यै थप्दैन;
- `check-ui-keys-coverage` ले कुञ्जीको _उपस्थिति_ गन्छ, त्यसैले पुरानो अनुवादलाई covered मानिन्छ;
- `check-translation-drift` ले `docs/i18n/<locale>/**.md` का documentation mirror हरू मात्र
  ट्र्याक गर्छ — यसले `src/i18n/messages/*.json` कहिल्यै पढ्दैन। यो `docs-sync-strict` job मा चल्छ:
  PR मा advisory, push र nightly मा strict; translation wave ले feature PR होइन, mirror हरूलाई refresh गर्छ।

**Diff-aware, not baseline-backed.** यसले merge base मा रहेको `en.json` लाई working tree सँग तुलना गर्छ; English मान परिवर्तन भएको प्रत्येक key का लागि, अझै पनि नछोइएको अनुवाद राख्ने locale stale मानिन्छ। यसले जानाजानी **पहिलेदेखिको debt स्थिर राख्छ** — लामो समयदेखि रहेको अनुवाद कुन पुरानो English बाट आएको हो भन्ने कुरा diff ले देखाउन सक्दैन, त्यसैले gate ले हालको परिवर्तनले छोएका कुराहरू मात्र जाँच्छ। यसको विकल्प (प्रत्येक key को hash baseline) का लागि ~600 KB को generated file चाहिन्थ्यो, जुन हालको सबैभन्दा ठूलो baseline भन्दा 3× ठूलो हुन्छ र प्रत्येक i18n PR मा अनावश्यक churn ल्याउँछ।

यसलाई पूरा गर्ने दुई तरिका छन्:

1. प्रभावित अनुवादहरू अद्यावधिक गर्नुहोस्, वा
2. तिनलाई `__MISSING__:<new english>` मा सेट गर्नुहोस् — त्यसपछि runtime ले सही English (`src/i18n/request.ts::deepMergeFallback`, #7258) देखाउँछ र key अनुवादका लागि queue हुन्छ।

यदि string को **अर्थ** परिवर्तन भएको छ भने, **key को नाम परिवर्तन गर्न** प्राथमिकता दिनुहोस्: नयाँ key ले stale अनुवाद inherit गर्न सक्दैन। #8463 ले यही pattern प्रयोग गरेको थियो।

```bash
npm run i18n:check-value-drift          # strict (CI ले चलाउने)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Base catalog पढ्न नसक्दा (base ref बिनाको shallow clone) `SKIP reason=base-unresolved` सहित 0 exit हुन्छ, जसले `check-openapi-breaking` को व्यवहारलाई अनुकरण गर्छ। Release mode मा मात्र: feature PR ले English पुनर्लेखन गरेर त्यहीँ रोकिन्छ; release refresh ले पछाडि छोडिएका अनुवादहरूलाई चिनो लगाउँछ (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, उही `findStaleTranslations`)।

### Job: `i18n`

पूर्ण i18n validation matrix (प्रत्येक locale का लागि एउटा job)। सम्पूर्ण job advisory हो।

| Script                          | Validates                                | Blocking                                                 |
| ------------------------------- | ---------------------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | प्रत्येक locale का लागि अनुवादको पूर्णता | **Advisory** (`continue-on-error: true` सम्पूर्ण job मा) |

### Job: `pr-test-policy`

Pull request मा मात्र चल्छ।

| Script                 | Validates                                                                                                                              | Blocking |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, वा `bin/` मा production code परिवर्तन गर्ने PR ले tests समावेश वा अद्यावधिक गर्नैपर्छ (Hard Rule #8) | Yes      |
| `check:test-masking`   | परिवर्तन गरिएका test files ले net assert count घटाउँदैनन् वा `assert.ok(true)` tautologies थप्दैनन्                                    | Yes      |
| `check:pr-evidence`    | PR body ले परिवर्तनका लागि test/VPS evidence उल्लेख गर्छ (PR prose मा grep गरेर Hard Rule #18 लाई mechanize गर्छ — Backlog हेर्नुहोस्) | Yes      |

### Job: `test-vitest`

`build` पछि चल्छ। असफल भए merge रोकिन्छ।

| Suite            | Validates                                                | Blocking                                                                                                                        |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | Yes                                                                                                                             |
| `test:vitest:ui` | UI component tests — vitest runner                       | **Blocking** — पहिलेदेखिका failures लाई `vitest.config.ts` मा स्पष्ट रूपमा exclude गरिएको छ; नयाँ failures ले job असफल बनाउँछन् |

### Job: `test-doc-pinned`

Documents वा message catalogs परिवर्तन गर्ने code बिना pull request मा चल्छ
(`code != 'true'` र `docs == 'true'` वा `i18n == 'true'`)। असफल भए merge रोकिन्छ
(admission condition `pr-without-code`, जसले job को `if` लाई अनुकरण गर्छ)।

यस्तो PR ले unit, Vitest र integration jobs skip गर्छ, तर केही tests ले document वा
catalog लाई file का रूपमा पढ्छन् (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`)। 2026-11-28 सम्म ती omni-queue batch मा मात्र चल्थे, जहाँ
एउटा docs PR ले कुनै test बिगारेमा सम्पूर्ण batch रातो हुन्थ्यो।

| Script                                        | Does                                                                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | परिवर्तन गरिएको document वा catalog, वा त्यसलाई समेट्ने directory को नाम उल्लेख गर्ने tracked test files को सूची बनाउँछ                          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` बाट पढिएका `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` र `test:vitest:ui` का commands प्रयोग गरेर उक्त सूची चलाउँछ |

परिवर्तन गरिएका files pull request को merge commit बाट पढिन्छन्, merge का विरुद्ध पहिलो parent
(`git diff --name-only --no-renames HEAD^1 HEAD`) प्रयोग गरेर: base tip माथि PR ले गरेको परिवर्तन,
rename का दुवै paths सहित। Job ले event SHA को नाम लिँदैन र केही fetch गर्दैन, तथा checkout
two-parent merge नभएमा असफल हुन्छ।

Test ले file लाई path literal, import (relative, वा `@/` र `@omniroute/open-sse/` aliases मार्फत),
वा interpolation भएको template मार्फत नाम दिन सक्छ, जसको static directory गनिन्छ
(`docs/i18n/${locale}/...` ले `docs/i18n` लाई नाम दिन्छ)। Helpers को एक तहसम्म follow गरिन्छ:
`tests/` वा `scripts/` अन्तर्गतको non-test module ले परिवर्तन गरिएको file को नाम दिएमा, त्यसलाई
import गर्ने वा यसको path नाम दिने प्रत्येक test pin हुन्छ। Selection ले test चलाउने पक्षमा
सावधानी अपनाउँछ। यस job का कुनै suite ले collect नगर्ने file (e2e spec, sub-package को test)
job summary मा सूचीबद्ध हुन्छ र चलाइँदैन।

खाली चयनले कुनै पनि इन्स्टल हुनुअघि नै कार्य समाप्त गर्छ। diff मा कोड भएमा कार्यले छोड्छ: unit, Vitest र integration कार्यहरूले प्रत्येक परीक्षण चलाउँछन्।

चयनले अझै देख्न नसक्ने, र त्यसैले अझै पनि ब्याचमा मात्र चल्ने कुराहरू:

- दुई वा त्यसभन्दा बढी सहायक मोड्युलमार्फत पुगेको document (सहायकको सहायक);
- परीक्षणले script को path लाई literal का रूपमा नाम नदिई spawn गरेको script, वा परीक्षणले import गर्ने `src/` वा `open-sse/` अन्तर्गतको मोड्युलले पढेको document।

### रात्रिकालीन workflows (निर्धारित, सल्लाहकारी)

यी cron schedule (र `workflow_dispatch`) मा चल्छन्, PR हरूमा कहिल्यै चल्दैनन्। सबै सल्लाहकारी हुन्।

| Workflow               | मान्य गर्छ                                                                                                                                           | Blocking       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | random seed + उच्च run count सहितका fast-check property tests                                                                                        | **सल्लाहकारी** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                | **सल्लाहकारी** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (provider secret बिना छोडिन्छ)                                                                 | **सल्लाहकारी** |
| `nightly-schemathesis` | live OmniRoute विरुद्ध `docs/openapi.yaml` प्रयोग गरी OpenAPI contract fuzzing (schemathesis) — spec violations / unhandled 500s देखाउँछ (चरण 8 B.4) | **सल्लाहकारी** |
| `nightly-mutation`     | fast unit lane माथिको Stryker mutation-testing score — बाँचेका mutants ले कमजोर asserts देखाउँछन्                                                    | **सल्लाहकारी** |
| `nightly-compat`       | समर्थित `engines.node` ranges भरि Node engine compatibility matrix                                                                                   | **सल्लाहकारी** |

Performance baselines (heap, TTFB, build time) रेकर्ड गरिन्छ, gate गरिँदैन: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) हेर्नुहोस् (`npm run perf:lts-baseline`)।

---

## वेग चरण (2026-08-30 → v4.0 LTS): प्रत्येक आधार रेखा 20% द्वारा ढीला

मालिकको निर्णय (2026-08-30): v4.0 मोड्युलराइजेसन सम्म, ढुवानी गति ऋण रेखा होल्ड गर्नु भन्दा बढी महत्त्वपूर्ण छ। हरेक** संख्यात्मक** र्याचेट आधाररेखा एक लेखा योग्य पासमा 20% द्वारा ढीला गरिएको थियो, र चरण `config/quality/quality-baseline.json` मा घोषित गरिएको छ:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| के परिवर्तन भयो                                                                                                                                                        | कहाँ                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — low-is-राम्रो गणना × 1.2, उच्च-is-राम्रो प्रतिशत ÷ 1.2 (कभरेज फ्लोर 60 राखिएको छ, `eslintErrors` रहन्छ 0, `eslintWarnings` 0 → 20% जमेको दमन गणना) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note lists every before → after)                 |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, हरेक `frozen[*]` / `testFrozen[*]` लाइन टोपी × 1.2                                                                                                   | `file-size-baseline.json`                                                                              |
| प्रति-फाइल / प्रति-TS-कोड गणना × 1.2                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` सल्लाहकार बन्छ जबकि `_policy.requireTighten === false`                                                                                             | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| राती `bank-ratchet-shrinks` पजहरू (यसले मापन गरिएको संकुचनलाई बैंक गर्नेछ र हेडरूमलाई पूर्ववत गर्नेछ)                                                                  | `.github/workflows/nightly-release-green.yml`                                                          |

अनुमति सूचीहरू (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) हुन्** होइन** बजेट र छोइएन। Pass/fail नीति गेट्स (गोप्य, SQL नियमहरू, docs/env अनुबंध, i18n समानता, एकाइ परीक्षणहरू) अपरिवर्तित — एक रातो परीक्षण अझै पनि रातो परीक्षण हो।

**उपकरण**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — एक-शट विश्राम (`scripts/quality/relax-baselines.mjs`); एउटै नोटको साथ दुई पटक चल्न अस्वीकार गर्दछ।
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — प्रत्येक संख्यात्मक गेटलाई CI जस्तै मापन गर्छ र बाँकी हेडरूम प्रति गेट (`scripts/quality/baseline-headroom.mjs`) छाप्छ। रातको `baseline-headroom` कार्यले कार्यप्रवाह रन सारांशमा तालिका प्रकाशित गर्दछ र `baseline-headroom-<run_id>` को रूपमा यसको JSON/Markdown रिपोर्ट अपलोड गर्दछ, 90 दिनको लागि राखिएको छ। चेतावनी र आलोचनात्मक पङ्क्तिहरूले तिनीहरूको क्यापको 10% भित्र वा पहिले नै माथि गेटहरू पहिचान गर्दछ। यी प्रतिवेदनहरूलाई बजेट खपत हुने प्रारम्भिक चेतावनीको रूपमा समीक्षा गर्नुहोस्; अपमानजनक गेटको `_rebaseline_*` नोटहरू निरीक्षण गर्नुहोस्। कामले अब स्थायी समस्या सिर्जना वा अद्यावधिक गर्दैन; #12149 अघिल्लो रिपोर्ट इतिहास सुरक्षित गर्दछ।

**नयाँ-कोड मोड (Clean-as-You-Code) — 2026-08-30 देखि, PR द्रुत-मार्ग मात्र**

`pull_request` घटनाहरूमा `quality.yml` `--base-ref <PR base SHA>` `check:file-size`, `check:complexity-ratchets` र `check:dead-code` पास गर्छ। `check:complexity-ratchets` र `check:dead-code` को लागि गेटले HEAD मर्ज-बेससँग तुलना गर्छ।** PR ले छुने फाइलहरूमा सीमित** (`scripts/check/newCodeMode.mjs`: मर्ज-बेस एक थ्रोअवे `git worktree` मा भौतिक बनाइन्छ, ESLint/knip त्यहाँ रन HEAD मा, प्रति-फाइल गणनाहरू भिन्न हुन्छन्):

- **अवरुद्ध** — PR ले cyclomatic/cognitive उल्लङ्घनहरू वा फाइलहरूमा मृत निर्यातहरू यसलाई परिवर्तन गर्यो (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` लगमा);
- **सल्लाहकार** — विश्वव्यापी कुल बनाम जमेको आधार रेखा। वंशाणुगत बहावले निर्दोष PR लाई कहिल्यै रातो गर्दैन; बहाव रिलिज मेलमिलापमा पुन: जमेको छ र हेडरूम कार्य द्वारा हेरिएको छ।

`check:file-size` आधार रेफलाई आफ्नै सर्तहरूमा प्रयोग गर्दछ (`scripts/check/check-file-size.mjs`, #8522): यसले रूखमा प्रत्येक स्रोत र परीक्षण फाइल जाँच गर्दछ, `git show` को साथ PR आधारमा प्रत्येकको लाइन गणना पढ्छ, र फाइल असफल हुन्छ जब यो यसको आधारभूत छतको ठूलो भन्दा अघि बढ्छ (`frozen` / `testFrozen`/ `cap` बाहिर आधारभूत फाइलको लागि)। आकार `testCap` एक फाइल जुन पहिले नै आधारमा बगेको छ त्यसैले निर्दोष PR कहिल्यै रातो गर्दैन।

`check:boundary:ratchet` यसको एकल संख्या (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) मा समान नियम लागू गर्दछ: PR घटनाहरूमा दुबै `quality.yml` फास्ट-गेट्स र `ci.yml` lint कार्यले PR आधार SHA पास गर्दछ, आधार कमिटलाई `git archive` निर्यातबाट मापन गरिन्छ, र PR असफल हुन्छ जब यसको `open-sse → src` किनारा गणना `metrics.boundaryOpenSseToSrc` मा ठूलो गणना हुन्छ। छत माथि आधार बहाव रिपोर्ट गरिएको छ (`base drift herdado`) तर एक निर्दोष PR कहिल्यै रातो गर्दैन; push → main ले निरपेक्ष छत राख्छ, र एक समाधान गर्न नसकिने आधार SHA चेतावनीको साथ फिर्ता आउँछ। सापेक्षिक विफलतामा, गेटले निर्णय अघि `[boundary] new edge: <from> → <to>` को रूपमा आधारबाट अनुपस्थित दश आयात किनारहरू सूचीबद्ध गर्दछ र कति मेटाइयो रिपोर्ट गर्दछ। GitHub कार्यहरूमा, प्रत्येक सूचीबद्ध किनाराले त्रुटि एनोटेसन पनि उत्पादन गर्दछ, आयात गर्ने फाइलमा लिङ्क गरिएको छ जब यसको मार्ग 200-क्यारेक्टर प्रदर्शन सीमा भित्र फिट हुन्छ र कुनै लिगेसी `##[` कार्यप्रवाह-कमान्ड मार्कर समावेश गर्दैन।

एक ओम्नी-क्यु उम्मेद्वार ( `omni-queue/**` लाई धक्का, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) हेर्नुहोस्) लाई पुल अनुरोधको रूपमा समान व्यवहार गरिन्छ: दुबै कार्यप्रवाहहरूले उम्मेद्वार आधार (`needs.changes.outputs.candidateBase`) लाई `--base-ref` को रूपमा पास गर्दछ, र `check:ts7-diagnostics-ratchet` यसको विरुद्धमा पनि चल्छ। दुई नयाँ-कोड गेटहरूको लागि तुलनाको आधार भनेको SHA आफैं हो, शीर्ष मर्ज कमिटको पहिलो अभिभावक होइन, त्यसैले ब्याचको प्रत्येक पुल अनुरोधलाई न्याय गरिन्छ।

`workflow_dispatch` रन, रिलिज-ग्रीन स्वीप र रातको हेडरूम कार्यको कुनै PR आधार छैन र निरपेक्ष (ग्लोबल) तुलना राख्नुहोस्। कभरेज, नक्कल र प्रकार-कभरेज अहिलेको लागि विश्वव्यापी रहन्छन् (उनीहरूको उपकरणले सस्तोमा प्रति-फाइल भिन्नता उत्पादन गर्दैन) समान उपचारको लागि — उम्मेद्वारहरू।

**चरण v4.0 मा बन्द गर्दै (LTS = पहिले भन्दा कडा, "सामान्यमा फिर्ता" होइन)**

1. शुद्ध `release/v4.0.0` टिपमा: रेकर्डको लागि `npm run quality:headroom --json`, त्यसपछि `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, प्रत्येक टाइपचेक गेटको `--update` — प्रत्येक आधार रेखा मापन गरिएको मानमा झर्छ।
2. `quality-baseline.json` बाट `_policy` मेटाउनुहोस् (पुनः हतियार `--require-tighten` र राती बैंकिङ), `check-openapi-coverage.mjs` मा `THRESHOLD = 36` (वा उच्च) पुनर्स्थापित गर्नुहोस्।
3. मोड्युलराइजेशनले भुक्तान गरेको मापनभन्दा बाहिर कडा गर्नुहोस्: फाइल-साइज `cap` फिर्ता 1000 (वा 800), कभरेज फ्लोर + 5, मोड्युलराइज्ड प्याकेजहरूको लागि मृत निर्यात 0।

## र्याचेट आधाररेखा (`quality-baseline.json`)

र्याचेट इन्जिन (`scripts/quality/check-quality-ratchet.mjs`) ले `quality-baseline.json` पढ्छ
र त्यसलाई भर्खरै सङ्कलन गरिएको `quality-metrics.json` सँग तुलना गर्छ। कुनै पनि मेट्रिक
आफ्नो epsilon भन्दा बढी पछाडि गएमा बिल्ड असफल हुन्छ। `ci.yml` मा इन्जिन आधाररेखाका
अलग-अलग भागहरूमा दुई पटक चल्छ: `test-coverage` मा `--only coverage.` र
`quality-gate` मा `--except coverage.` (हेर्नुहोस्
[कभरेज र्याचेट `test-coverage` मा चल्छ](#the-coverage-ratchet-runs-in-test-coverage))।

हाल ट्र्याक गरिएका मेट्रिकहरू:

| मेट्रिक               | दिशा   | अर्थ                                     |
| --------------------- | ------ | ---------------------------------------- |
| `eslintWarnings`      | `down` | ESLint चेतावनीहरूको सङ्ख्या बढ्नु हुँदैन |
| `coverage.statements` | `up`   | स्टेटमेन्ट कभरेज घट्नु हुँदैन            |
| `coverage.lines`      | `up`   | लाइन कभरेज घट्नु हुँदैन                  |
| `coverage.functions`  | `up`   | फङ्सन कभरेज घट्नु हुँदैन                 |
| `coverage.branches`   | `up`   | ब्रान्च कभरेज घट्नु हुँदैन               |

वास्तविक सुधारपछि आधाररेखा अद्यावधिक गर्न:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` फ्ल्यागले हाल मापन गरिएका मानहरू `quality-baseline.json` मा लेख्छ।
सुधारलाई आधाररेखामा समावेश गर्नु रिलिज/नाइटली कार्य हो, फिचर PR को होइन:
`--require-tighten` (चरण 6A.5) ले रिलिज मोडमा मात्र आधाररेखामा समावेश नगरिएको सुधारमा
असफल हुन्छ (push, schedule, रिलिज PR, स्थानीय रनहरू)। फिचर PR (`pr` गेट मोड) मा यसले
सुधारलाई जानकारीका रूपमा देखाउँछ र पास हुन्छ; रिग्रेसन भने दुवै मोडमा असफल हुन्छ।
वेग चरणमा यो सबै ठाउँमा सल्लाहकारी हुन्छ (`_policy.requireTighten: false`)। हेर्नुहोस्
[रिलिजमा लेखिने उत्पन्न फाइलहरू र व्युत्पन्न आधाररेखाहरू](#generated-files-and-derived-baselines-written-at-release)।

### CodeQL र्याचेट: रिफ्रेस तालिका र म्यानुअल ट्रिगर

**दायरा।** पुल रिक्वेस्टमा (`ci.yml` को `quality-gate` र `quality.yml` को
`lint-guard` मा `CODEQL_RATCHET_SCOPE: auto`) गेटले PR ले ल्याएका कुराको मूल्याङ्कन गर्छ:
PR को आफ्नै विश्लेषण (`refs/pull/N/head`, हेड कमिटमा) का खुला CodeQL अलर्टहरू, जसको
अलर्ट नम्बर आधार शाखामा खुला छैन। PR ले कम्तीमा एउटा अलर्ट ल्याएको र आधार सङ्ख्या तथा
ल्याइएका अलर्टहरूको योग `metrics.codeqlAlerts.value` भन्दा बढी भएको अवस्थामा मात्र यो
असफल हुन्छ। यसले हेडको विश्लेषणका लागि `CODEQL_RATCHET_WAIT_SECONDS` (दुवै
वर्कफ्लोमा 900; `--wait` ले यसलाई प्राथमिकता दिन्छ) सम्म प्रतीक्षा गर्छ र प्रत्येक 60
सेकेन्डमा पोल गर्छ। 5xx लाई एक पटक पुनःप्रयास गरिन्छ। विश्लेषण नभएमा वा अर्को API
त्रुटि आएमा, यसले तलको रिलिज दायरामा फर्कन्छ र लगमा त्यसो भएको उल्लेख गर्छ। आधार
पहिल्यै सीमा नाघिसकेको अवस्थामा PR दायराले PR चेकमा `::warning` एनोटेसन
("release over the CodeQL ceiling: N > M") देखाउँछ, तर PR असफल बनाउँदैन। स्थानीय रूपमा
PR को निर्णय पुन: उत्पादन गर्न:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`।

**रिलिज दायराले कहाँ रोक्छ।** रिलिज दायराले डिफल्ट शाखाका खुला अलर्टहरूलाई सीमाविरुद्ध
गन्छ। यसले `main` मा गरिएका push मा मात्र रोक लगाउँछ: `ci.yml` र `quality.yml` ले
push मा `main` र `omni-queue/**` का लागि मात्र चल्छन्, omni-queue उम्मेदवारमा यो
चरण `continue-on-error` हुन्छ, र Release-Green ले यसलाई DRIFT वस्तुका रूपमा अभिलेख
गर्छ, जसले कहिल्यै base-red खोल्दैन। त्यसैले `main` अघि, सीमाभन्दा माथिको रिलिजले
केही रोक्दैन: 5 को आधारमा प्रत्येकले एक-एक अलर्ट थपेका दुई PR दुवै पास हुन्छन्, र
रिलिज 7 मा पुग्छ—कुनै red check बिना, पछिल्ला PR हरूमा केवल `::warning` सहित।
वैकल्पिक `validate-release-green.mjs --codeql-hard` (डिफल्टमा बन्द; मालिकको निर्णय)
ले सीमा नाघेको मापन गरिएको सङ्ख्यालाई HARD बनाउँछ, त्यसैले यसले मर्ज रोक्ने base-red
इश्यू खोल्छ। स्किप गरिएको मापन DRIFT नै रहन्छ। यसलाई
`nightly-release-green.yml` मा सक्रिय गर्दा प्रमाणीकरण चरणमा
`security-events: read` र `GH_TOKEN` पनि आवश्यक हुन्छ। ती बिना र्याचेटले स्किप गर्छ
र वस्तुले "not measured" रिपोर्ट गर्छ।

रिलिज दायराले **प्रति PR होइन, तालिकाअनुसार रिफ्रेस गरिएको रिपोजिटरी अवस्था पढ्छ।**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ले
`state: configured`, `schedule: weekly` रिपोर्ट गर्छ: यो GitHub को default-setup
स्क्यान हो, प्रति-push विश्लेषण होइन। परिणामस्वरूप, अलर्टहरू **FIX** गर्ने PR मर्ज
भएपछि पनि अर्को तालिकाबद्ध स्क्यान नचल्दासम्म रिलिज दायराले पुरानो, उच्च सङ्ख्या पढिरहन्छ।
खुला PR हरूको मूल्याङ्कन PR दायरामा हुने भएकाले, पुरानो रिलिज सङ्ख्याले अब तिनलाई
red बनाउँदैन।

**म्यानुअल रिफ्रेस**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ले
विश्लेषण पुनःचलाउँछ र केही मिनेटभित्र अलर्टहरू पुनःप्रकाशित गर्छ। पहिले
`.github/workflows/codeql.yml` पढ्नुहोस्—यसको हेडरले यो
**GitHub को "default setup" सँग द्वन्द्व हुने भएकाले** `workflow_dispatch`-मात्र
किन हो भनेर बताउँछ (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)।
`push`/`pull_request`/`schedule` ट्रिगरहरू पुनर्स्थापित गर्नुअघि **मालिकको कारबाही
पहिले आवश्यक छ**: Settings → Code security → CodeQL: Default → Advanced।
त्यो स्विच नगरी `schedule:` ट्रिगर नथप्नुहोस्—यसले असफल रनहरू मात्र उत्पादन गर्नेछ।

**सङ्ख्या घटेपछि आधाररेखा कस्नुहोस्** — `node scripts/check/check-codeql-ratchet.mjs
--update` ले नयाँ मापन गरिएको सङ्ख्या `quality-baseline.json` →
`metrics.codeqlAlerts.value` मा लेख्छ, ताकि र्याचेटले पुरानो सीमासम्मको रिग्रेसनलाई
चुपचाप अनुमति नदियोस्। काम गरेको उदाहरण (2026-09-02/03): PR #12502 ले 7 वास्तविक
अलर्ट समाधान गर्यो (13 → 6 मापन गरिएका खुला); PR #12530 ले स्थिर आधाररेखालाई
11 → 6 मा कस्दै त्यससँग मिलायो; त्यसपछि बाँकी 6 लाई प्रत्येक अलर्टका औचित्यसहित
dismiss गरेर 0 खुलामा झारियो।

**Dismissal सञ्चालकको निर्णय हो (कडा नियम #14)** — dismissal टिप्पणीमा प्राविधिक
औचित्य अभिलेख नगरी CodeQL अलर्ट कहिल्यै dismiss नगर्नुहोस्: अपस्ट्रिम-प्रोटोकल
आवश्यकताका लागि `won't fix`, परीक्षण फिक्स्चरका लागि `used in tests`, र CodeQL ले
देख्न नसक्ने sanitizer का लागि `false positive` प्रयोग गर्नुहोस् (पूर्व उदाहरण:
`docs/security/ERROR_SANITIZATION.md`)।

---

## परीक्षण पुनःप्रयास नीति (WS5.4, v3.8.49)

पुनःप्रयास प्रत्येक रनरका लागि हुन्छ, कहिल्यै पनि विश्वव्यापी रूपमा लागू हुँदैन — विश्वव्यापी पुनःप्रयासले वास्तविक रिग्रेसनहरूलाई अदृश्य फ्लेकमा रूपान्तरण गर्छ:

| रनर              | नीति                                                                                                                                          | कारण                                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI मा मात्र `retries: 2`, साथै `trace: on-first-retry`                                                                                        | ब्राउजर/नेटवर्क समय निर्धारण वास्तवमै अनिश्चित हुन्छ; ट्रेससहितको कुनै पनि पुनःप्रयासले फ्लेकलाई निदान गर्न सकिने आर्टिफ्याक्टमा रूपान्तरण गर्छ |
| Vitest           | कुनै विश्वव्यापी पुनःप्रयास छैन। प्रमाणित रूपमा फ्लेकी परीक्षणले स्पष्ट प्रति-परीक्षण पुनःप्रयास पाउँछ (diff मा देखिने, PR मा समीक्षा गरिएको) | क्वारेन्टाइन सूची रिपोजिटरीमै राख्छ, कहिल्यै अपारदर्शी हुँदैन                                                                                   |
| node:test (unit) | कहिल्यै पनि पुनःप्रयास छैन                                                                                                                    | फ्लेकी युनिट परीक्षण परीक्षणमै भएको बग हो — यसलाई ठीक गर्नुहोस्, फेरि चलाएर नहेर्नुहोस्                                                         |

फ्लेक टेलिमेट्री उपलब्ध भएपछि (WS5.2/5.3) लक्षित SLO हरू: प्रति परीक्षण फ्लेक दर <1%
("अहिले नै ठीक गर्नुहोस्" सीमा), प्रति पाइपलाइन पास दर ≥95%। उद्योग सन्दर्भ मानहरू —
हाम्रा आफ्नै मापनहरूसँग पुनःक्यालिब्रेट गर्नुहोस्।

## रिलिज-स्तरीय र्याचेट ड्रिफ्ट (WS5.5, v3.8.49)

जब कुनै र्याचेट (फाइल आकार, जटिलता, eslint चेतावनीहरू) शुद्ध रिलिज
टिपमा रिग्रेस हुन्छ — अर्थात्, मर्जहरूको संयोजनले त्यसलाई रिग्रेस गराएको हो र कुनै एकल PR ले आफ्नै
ब्रान्चमा उक्त रिग्रेसन पुनरुत्पादन गर्दैन — तब सुधारको जिम्मेवारी **रिलिज क्याप्टेनको हुन्छ, एकपटक,
रिलिज ब्रान्चमा**: एक्स्ट्र्याक्सन/रिफ्याक्टरलाई प्राथमिकता दिनुहोस्; दस्तावेजीकृत
औचित्य प्रविष्टिसहित मात्र पुनःबेसलाइन गर्नुहोस्। संयोजन ड्रिफ्टलाई योगदानकर्ताको PR माथि कहिल्यै नथोपर्नुहोस्, र प्रत्येक
PR का लागि पुनःबेसलाइन कहिल्यै नगर्नुहोस् (त्यसले वास्तविक रिग्रेसनहरू लुकाउँछ)। पहिले छुट्याएर पहिचान गर्नुहोस्: तपाईंको PR ले यो निम्त्याएको हो भनी मान्नुअघि
प्रोब worktree मा शुद्ध टिपविरुद्ध असफलता पुनरुत्पादन गर्नुहोस्।

## उत्पन्न फाइलहरू र व्युत्पन्न आधाररेखाहरू (रिलिजको समयमा लेखिने)

योजना 2026-11-13 ("व्युत्पन्न सङ्ख्या र पाठहरू रिलिजको समयमा मात्र समाधान गरिने"): एउटा सुविधा PR ले
**स्रोत** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, सीप क्याटलग,
फ्री-टियर क्याटलग, र नयाँ e2e स्पेक — परिवर्तन गर्छ। यसले उक्त स्रोतबाट गणना गरिने फाइलहरू पुनःउत्पन्न
गर्दैन, र मापन गरिएको सुधारलाई आधाररेखामा समावेश गर्दैन। ती फाइलहरू रिलिज रिफ्रेस
(`release:refresh-derived`) वा रात्रीकालीन रिफ्रेस PR द्वारा एकपटक पुनःलेखिन्छन्। यसअघि, प्रत्येक सहोदर
PR ले आफ्नै पुनःउत्पन्न प्रतिलिपि बोकेको हुन्थ्यो र अर्को मर्जसँग द्वन्द्व हुन्थ्यो (2026-11-13: 321 मध्ये
30 वटा खुला PR ले `PROVIDER_REFERENCE.md` पुनःलेखे, 26–28 वटाले README का रेखाचित्रहरू पुनःलेखे)।

**गार्ड।** `check:pr-derived-paths` (`pr-test-policy` जॉब) ले
`config/quality/derived-paths/` मा रहेको कुनै परिवारको फाइल छोएको सुविधा PR लाई असफल बनाउँछ:

| परिवार      | फाइलहरू                                                                                                                                                                                                                                                  | पुनःलेख्ने प्रक्रिया                                                                                                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; उत्पन्न गरिएका बाह्र README SVG हरू; `skills/*/references/**`; आफू अनुकूल ब्लक नभएका `SKILL.md` फाइलहरू | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (रात्रीकालीन), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                        | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                         |

लेखकहरू (`release/v*`, `chore/derived-*`, र आधाररेखाहरूका लागि `chore/bank-ratchet-*`) लाई छुट
दिइन्छ; त्यसैगरी एउटा मात्र परिवार र त्यसका सहायक फाइलहरू परिवर्तन गर्ने PR लाई पनि छुट दिइन्छ
(`generated` का लागि: जेनेरेटर स्क्रिप्टहरू, तिनका परीक्षणहरू, एजेन्ट-सीपका इनपुटहरू —
`src/shared/constants/agentSkills.ts`, हातैले लेखिएका `skills/**` कागजातहरू,
`docs/openapi.yaml` — र `changelog.d/**`), उदाहरणका लागि, पुनःउत्पन्न गरिएको SVG सहितको हिरो
लेआउट परिवर्तन, वा पुनःउत्पन्न गरिएका `SKILL.md` फाइलहरू पढ्ने परीक्षणसहितको सीपसम्बन्धी सुधार।
हातैले लेखिएको `<!-- skill:custom-start -->` ब्लक भएको `SKILL.md` परिवारमा पर्दैन: यसको आफू अनुकूल
ब्लक सुविधासँगै सम्पादनयोग्य रहन्छ।

अनाथ सफाइलाई पनि परिवारहरूद्वारा जाँचिँदैन: मर्ज बेसमा त्यो मिरर रहेको र `<doc>` अब PR को
हेडमा नरहेको अवस्थामा PR ले `docs/i18n/<locale>/<doc>` मेटाउन सक्छ, र त्यस्ता कागजातहरूलाई
`sources` बाट हटाउन `.i18n-state.json` मात्र सम्पादन गर्न सक्छ। गार्डले ती फाइलहरू
`orphan-cleanup` अन्तर्गत सूचीबद्ध गर्छ। अझै अस्तित्वमा रहेको कागजातको मिरर मेट्नु उल्लङ्घन नै
रहन्छ: त्यो अवस्था अरू कुनै पाइपलाइनले ट्र्याक गर्दैन, र `llm.txt` तथा `CHANGELOG.md` मिररहरूका
आफ्नै लेखकहरू छन्।

**प्रत्येक गेट मोडअनुसारका जाँचहरू** (`scripts/check/lib/gateMode.mjs`; सहायक
`scripts/check/lib/derivedArtifactScope.mjs`):

| जाँच                                                                        | `release` (push, schedule, release PR, local)                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                       |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | प्रत्येक स्किल generator output सँग बराबर हुनुपर्छ                                            | PR ले सम्पादन गरेका, उत्पन्न पाठ (custom block बाहिर) वा `references/` परिवर्तन भएका स्किलहरू मात्र; अन्यथा `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | प्रत्येक SVG आफ्नो generator सँग बराबर हुनुपर्छ; प्रत्येक spec का लागि timings entry हुनुपर्छ | PR ले सम्पादन गरेका artifacts मात्र; बाँकीका लागि `SKIP reason=pr-mode`; diff base नभए → प्रत्येक artifact को निर्णय गरिन्छ (fail-closed)                                                                            |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | प्रत्येक SVG                                                                                  | base resolve हुँदा PR ले सम्पादन गरेको SVG मात्र; `test-unit` को shallow PR checkout मा base नभएकाले, त्यहाँ परीक्षण `SKIP reason=base-unresolved` का साथ skip हुन्छ र `check:generated-artifacts` ले तुलना सम्हाल्छ |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | प्रत्येक spec का लागि entry हुनुपर्छ                                                          | SVG परीक्षणहरूकै नियम (नयाँ spec median weight का साथ चल्छ)                                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                               | bank नगरिएको सुधार असफल हुन्छ ( `_policy` बाहेक)                                              | सुधार रिपोर्ट गरिन्छ, कहिल्यै असफलता हुँदैन; regression भने अझै असफल हुन्छ                                                                                                                                           |

Release mode ले split हुनुअघि यी जाँचहरूले प्रयोग गरेका verdicts, exit codes र messages कायम राख्छ; बढीमा
resolved mode को नाम दिने एउटा लाइन थपिन्छ (`[agent-skills-sync] mode=release (auto: local run)`)।
परीक्षणहरू node:test को `{ skip: releaseOnlyUnlessTouched(...) }` option मार्फत skip हुन्छन्, जसलाई
`check:test-masking` ले report-only block मा सूचीबद्ध गर्छ (यो `.skip(` पनि होइन र `{ skip: true }` पनि
होइन, त्यसैले hard skip का रूपमा गणना हुँदैन)। `check:generated-artifacts` base resolve हुने ठाउँमा चल्छ:
job `lint` (`fetch-depth: 0`) मा, `check:agent-skills-sync` पछि तुरुन्तै। स्थानीय रूपमा,
`npm run check:generated-artifacts -- --mode=pr` ले PR मा उक्त चरणले के जाँच गर्छ भन्ने देखाउँछ। `check:docs-counts` को
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate को हिस्सा हो र
त्यस gate का आफ्नै modes अनुसरण गर्छ।

परिवारमा नराखिएका, जानीजानी: मानिसहरूले निर्णय गर्ने policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) र feature
PR ले code सँगै सम्पादन गर्नुपर्ने हुन सक्ने ceilings (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR ले frozen violation समाधान गर्दा
pre-commit ESLint run द्वारा prune गरिन्छ)। `src/i18n/routeNamespaces.generated.json` पनि generated हो,
तर feature PR हरूमा नै रहन्छ: app ले यसलाई run time मा import गर्छ, त्यसैले refresh नहुँदासम्म पर्खन सक्दैन।

## र्याचेटका कमीहरू सञ्चित गर्ने — घट्दो दिशा (#8584)

र्याचेट आधा मात्र स्वचालित छ, र त्यो गलत आधा हो। क्याप **बढाउनु** भनेको
दस सेकेन्ड लाग्ने म्यानुअल JSON सम्पादन हो र असफल PR लाई अवरोधमुक्त गर्ने सबैभन्दा छिटो तरिका हो।
क्याप **घटाउन** कसैले `--update` चलाएर नतिजा commit गर्नुपर्छ — र
`bank-ratchet-shrinks` job उपलब्ध नहुँदासम्म कुनै workflow ले यसलाई चलाउँदैनथ्यो। मापन गरिएको परिणाम
(2026-07-25): 18 वटा frozen फाइलहरू पहिले नै 800-लाइनको नयाँ-फाइल क्यापमा वा त्यसभन्दा तल थिए, सबैभन्दा खराब
132× मा (`src/shared/validation/schemas.ts`, 19 लाइनले 2,523 को क्याप बोकेको); जटिलता
सीमा ~37 वटा पुनःबेसलाइन नोटहरूमा `1794 → 2169` पुग्यो, जसमा ठ्याक्कै एकपटक मात्र
कमी (−1) भयो; र "अर्को चक्रमा `--update` मार्फत कस्नुहोस्" 31 पटक लेखियो तर
एकपटक मात्र पालना गरियो। जुन कोडका कारण क्याप तय भएको थियो, त्यो कोडभन्दा लामो समयसम्म क्याप कायम रहँदा सम्पन्न गरिएको हरेक
विघटन चुपचाप उक्त फाइल अर्को पटक सम्पादन गर्ने व्यक्तिका लागि वृद्धि अनुमतिमा बदलिन्छ।

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ले त्यो चक्र पूरा गर्छ:

|               |                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| चल्छ          | `schedule` (दिनमा 3×) + `workflow_dispatch` — जानाजानी `push` मा **होइन**                                  |
| मापन गर्छ     | उच्चतम `release/vX.Y.Z`, `release-green` कै जस्तो रिजोल्युसन + इन्जेक्सन गार्ड                             |
| लेख्छ         | `check:file-size --update` र `check:complexity-ratchets --update` (दुवै संरचनागत रूपमा घटाउन मात्र मिल्ने) |
| प्रमाणित गर्छ | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                   |
| पठाउँछ        | रिलिज ब्रान्चविरुद्ध सधैँ अद्यावधिक रहने एउटा PR — बलपूर्वक अद्यावधिक गरिने, कहिल्यै स्प्याम नगरिने        |

सञ्चय प्रत्येक push मा नगरी ब्याचमा गरिन्छ, किनकि यसमा विलम्बसम्बन्धी कुनै आवश्यकता हुँदैन (8h भित्र
सञ्चित गरिएको कमी पर्याप्त हुन्छ), तर प्रत्येक merge मा चलाउँदा merge अभियानका क्रममा PR ब्रान्च बारम्बार
पुनर्निर्माण हुन्थ्यो र हरेक पटक पूर्ण ESLint वाकको लागत लाग्थ्यो। पहिचान भने
push (`release-green`) मै रहन्छ; सञ्चय मात्र ब्याचमा गरिन्छ।

### सुरक्षा प्रमाणक

job ले मानवीय हस्तक्षेपबिना baselines मा लेख्छ, त्यसैले `verify-ratchet-bank.mjs` ले
त्यसलाई स्वीकार्य बनाउँछ। यसले `--update` पछिको tree लाई `HEAD` सँग diff गर्छ र हरेक परिवर्तन निम्नमध्ये एउटा नभएसम्म
**कुनै commit बन्नुअघि नै job रोक्छ** — र कुनै PR खोल्दैन:

- `frozen` / `testFrozen` को सङ्ख्यात्मक प्रविष्टि **घटाइएको** वा **हटाइएको**
- `complexity-baseline.json` → `count` **घटाइएको**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **घटाइएको**

अरू कुनै पनि परिवर्तन असफल हुन्छ: सङ्ख्या बढाउने, प्रविष्टि थप्ने, `cap`/`testCap` परिवर्तन गर्ने, वा
`_rebaseline_*` नोट मेटाउने/पुनर्लेखन गर्ने (ती नोटहरू प्रत्येक
सीमा किन अस्तित्वमा छ भन्ने अडिट ट्रेल हुन् र फाइल प्रविष्टिहरू रहेकै `frozen` object भित्र भण्डारण गरिएका हुन्छन्)।
क्याप बढाउन सक्ने bot विद्यमान अवस्थाभन्दा निश्चित रूपमा झन् खराब हुन्थ्यो। रिग्रेसन
गार्ड: `tests/unit/verify-ratchet-bank.test.ts`।

job ले `release/*` मा कहिल्यै push गर्दैन — कुनै मानवले PR merge गर्छ, त्यसैले गलत मापन
समीक्षा नभई समावेश हुन सक्दैन।

## अनुमोदित नीति

पूर्व-अवस्थित उल्लङ्घनहरूमा असफल हुन नसक्ने प्रत्येक गेटले फ्रिज गरिएको अनुमति सूची (जस्तै, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`) प्रयोग गर्दछ। नीति छ:

**मूल कारण ठीक गर्नुहोस्; उल्लङ्घन पूर्व-अवस्थित छ र उही PR मा फिक्स गर्न सकिँदैन भने मात्र अनुमति सूची प्रयोग गर्नुहोस्।**

अनुमति सूचीमा प्रविष्टि थप्दा:

1. औचित्य सहित टिप्पणी समावेश गर्नुहोस्।
2. ट्र्याकिङ मुद्दा सन्दर्भ गर्नुहोस् (जस्तै, `// #3498 — Phase 2 feature, not yet implemented`)।
3. उही PR मा प्रविष्टि हटाउनुहोस् जसले उल्लङ्घन — फिक्स गर्छ जुन सक्रिय उल्लङ्घनलाई अब दबाउन सक्दैन एक बासी प्रविष्टि आफैंमा एक दोष हो (6A.3 बासी-प्रवर्तनले एक पटक लागू गरेपछि अनाथ अनुमति सूची प्रविष्टिमा गेट असफल हुनेछ)।

गर** होइन** परीक्षणहरू छिटो पास गर्न अनुमति सूची प्रविष्टिहरू थप्नुहोस्। बढ्दो अनुमति सूचीको साथ हरियो गेट गुणस्तरको गलत अर्थ हो।

### जब तपाईंको PR मा गेट असफल हुन्छ

1. **गेट आउटपुट ध्यानपूर्वक पढ्नुहोस्** — ले तपाईंलाई कुन फाइल वा प्रतीकले नियम उल्लङ्घन गरेको छ भन्ने कुरा बताउँछ।
2. **उल्लङ्घन ठीक गर्नुहोस्** — धेरै जसो गेटहरू नियतात्मक फाइल प्रणाली जाँचहरू हुन् जुन कोड सही हुने बित्तिकै पास हुन्छ।
3. **यदि उल्लङ्घन पहिले नै अवस्थित छ** (अर्थात्, तपाईंले यो परिचय दिनुभएन तर गेटले अब यसलाई कभर गर्दछ): औचित्य टिप्पणी र ट्र्याकिङ मुद्दाको साथ अनुमति सूची प्रविष्टि थप्नुहोस्।
4. **यदि गेट एक र्याचेट हो** (कभरेज, ESLint चेतावनी, नक्कल, जटिलता): तपाईंको परिवर्तनले मेट्रिकलाई खराब बनायो। अन्तर्निहित समस्या समाधान गर्नुहोस्, वा (विरलै) `npm run quality:ratchet -- --update` चलाउनुहोस् यदि परिवर्तन जानाजानी हो र मेट्रिक डिग्रेडेसन स्वीकार्य — छ तर PR विवरणमा किन कागजात गर्नुहोस्।
5. **सल्लाहकार गेटहरू** (`continue-on-error: true`) जानकारीमूलक — हो तिनीहरू मर्जलाई रोक्दैनन् तर CI सारांशमा देखा पर्दछन्। तिनीहरूलाई जसरी पनि ठीक गर्नुहोस्।

---

## नयाँ गेट थप्ने

1. `scripts/check/check-<name>.mjs` (वा `.ts`) सिर्जना गर्नुहोस्। नीति गेटहरू 0/1 निकास गर्छन्।
   र्याचेट-शैलीका गेटहरूले `collect-metrics.mjs` मार्फत `quality-metrics.json` मा मेट्रिक उत्सर्जन गर्छन्।
2. `package.json` मा `"check:<name>": "node scripts/check/check-<name>.mjs"` थप्नुहोस्।
3. यसलाई `.github/workflows/ci.yml` मा उपयुक्त जबअन्तर्गत जडान गर्नुहोस्
   (नीति → `lint` वा `docs-sync-strict`; र्याचेट → `quality-gate`)।
4. यसमा अनुमति-सूची छ भने, पुराना प्रविष्टिहरू स्वतः पत्ता लगाउन
   `scripts/check/lib/allowlist.mjs` बाट `reportStaleEntries()` लागू गर्नुहोस्।
5. गेटको पहिचान तर्क समेट्ने परीक्षण `tests/unit/build/` मा लेख्नुहोस्।
6. यो कागजात अद्यावधिक गर्नुहोस् (सान्दर्भिक जब तालिकामा एउटा पङ्क्ति थप्नुहोस्)।

---

## एजेन्ट टुलिङ: LSP-in-the-loop (ऐच्छिक)

CI गेटहरूभन्दा बाहिर, OmniRoute ले **ऐच्छिक** `agent-lsp` स्काफोल्ड
(परियोजना-स्तरीय `.mcp.json`, Fase 7 Task 15) उपलब्ध गराउँछ। कोडिङ एजेन्टहरूलाई TypeScript भाषा सर्भर उपलब्ध गराउन `.mcp.json`
सिर्जना गर्नुहोस्, ताकि तिनले कोड लेख्नुभन्दा **पहिले** प्रतीकहरू /
डायग्नोस्टिक्स समाधान गरून् — यो `typecheck:core` को compile-before-claim सहायक हो,
जसले "आविष्कार गरिएका प्रतीक" त्रुटिहरूलाई स्रोतमै घटाउँछ। यसलाई जानाजानी
स्वतः लोड गरिँदैन (तपाईंले MCP↔LSP ब्रिज छान्नुहुन्छ र प्रमाणीकरण गर्नुहुन्छ); बिग्रिएको प्रविष्टिले
जडान त्रुटि मात्र लग गर्छ र सेसनहरूलाई कहिल्यै बिगार्दैन।

---

## युक्तिसंगतीकरण ब्याकलग (ROI समीक्षा — चरण ९ लहर ३)

यो सूची 2026-06-17 मा `ci.yml` विरुद्ध मिलान गरिएको थियो (अघिल्लो संस्करणमा
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` छुटेका थिए)। मिलान गरिएको सेटको ROI
समीक्षाले निम्न युक्तिसंगतीकरण उम्मेदवारहरू पहिचान गर्यो। **मर्जहरू यान्त्रिक CI
परिवर्तनहरू हुन्; फ्लिप/हटाउने निर्णयहरू अपरेटरका लागि सुरक्षित गरिएका नीति निर्णयहरू
हुन्।** तलका कुनै पनि कुरा अझै लागू गरिएको छैन।

**माथि अभिलेखीकृत नगरिएका कुरा** (सल्लाहात्मक, न्यून संकेत): `docs-lint` job
(markdownlint + Vale, सम्पूर्ण job `continue-on-error`) र स्वतन्त्र scanner workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`। `semgrepFindings: 0` मा
`quality-baseline.json` छ, तर `ci.yml` मा blocking ratchet सँग जोडिएको छैन — यो
metric हाल orphaned छ।

### मर्ज / डुप्लिकेसन हटाउने (यान्त्रिक, कम जोखिम)

प्रत्येक उम्मेदवारलाई 2026-06-17 मा live gate state विरुद्ध प्रमाणीकरण गरिएको थियो
(trust-but-verify); धेरै "स्पष्ट" मर्जहरूले लुकेको ऋण देखाए र **सिधै प्रयोग गर्न
मिल्ने परिवर्तनहरू होइनन्।**

- **`check:docs-sync` दुई पटक चल्छ** — `lint` job मा standalone र `check:docs-all` (`docs-sync-strict`) भित्र फेरि, साथै husky pre-commit hook मा। ✅ **सम्पन्न** — standalone `lint` invocation हटाइयो।
- **CVE scanning** — ❌ **स्वच्छ मर्ज होइन।** `audit:deps` ले high र critical advisories (non-PR runs मा र dependency manifest परिवर्तन गर्ने pull requests मा) तथा सबै पाँच lockfiles मा incomplete audits लाई रोक्छ। `check:vuln-ratchet` (osv) ले checked-in baseline सँगको _regression_ मा fail गर्छ र आवश्यक हुँदा हराइरहेका measurements अस्वीकार गर्छ। निश्चित npm severity threshold, स्वतन्त्र package audit receipts र OSV baseline check कायम राख्न दुवै राख्नुहोस्।

### Dependency advisory अपवादहरू

`config/quality/dependency-audit-exceptions.json` मा `audit:deps` र
`check:vuln-ratchet` ले fix लागू हुन नसकुञ्जेल अलग राख्ने advisories हरू छन्
(`scripts/lib/dependency-audit-exceptions.mjs`)।
प्रत्येक entry ले एउटा version भन्दा कमको package, त्यसले समेट्ने GHSA ids, त्यसलाई
require गर्न अनुमति भएका dev parents, एउटा `expiresAt`, tracking issue र कारण उल्लेख
गर्छ। Entry निम्न अवस्थाहरूमा मात्र लागू हुन्छ:

- त्यस lockfile मा fix भन्दा कम version को package का प्रत्येक copy `dev: true` हो र सूचीबद्ध dev parents ले मात्र त्यसलाई require गरेका छन् (production path भए gate fail हुन्छ);
- advisory सूचीबद्ध छ र critical छैन (नयाँ वा critical advisory ले अझै रोक्छ);
- यो expire भएको छैन, र `retireWhenLatest` मा भएका नवीनतम releases ले अझै fixed major मा निर्भर गर्दैनन्।

Entry थप्ने वा विस्तार गर्ने निर्णय owner को हो। हालको entry: `tar` 8.0.0 भन्दा कम (#21921)।

- **Cycle detection** — ✅ **सम्पन्न** (#15159 G-01/G-02)। यहाँको पुरानो पाठले `check:cycles` लाई "the green, curated" gate भनेको थियो र `check:circular-deps` (dpdm) ले 91 cycles रिपोर्ट गरेको कारण यसलाई blocking राख्नुपर्ने औचित्य दिएको थियो। त्यो green **false green** थियो: `check:cycles` ले 5 वटा subdirectories (450 files) scan गर्थ्यो, static `import|export … from` मात्र match गर्थ्यो र हरेक `@/` तथा `@omniroute/open-sse/` specifier हटाउँथ्यो, त्यसैले repo मा प्रमुख रहेका dynamic-import + alias cycles देख्न सक्दैनथ्यो। सुधार गरिएको छ: gate ले अब `src` + `open-sse` (5023 files) मा विचरण गर्छ, TypeScript AST बाट specifiers सङ्कलन गर्छ (त्यसैले `import("…")` गनिन्छ र type-position `typeof import("…")` गनिँदैन), र tsconfig `paths` resolve गर्छ। यसले 0 होइन, **14** cycles भेट्टाउँछ। 14 वटा पूर्व-अवस्थित cycles लाई gate PR मा सुधार्न नसकिने भएकाले `check:cycles` अब **ratchet** (`--ratchet`, `quality-baseline.json` मा ceiling `metrics.cycles.value = 14`, `direction: down`) हो — यसले कुनै _regression_ रोक्छ र संख्या घट्न मात्र सक्छ। CI ले `npm run check:cycles:ratchet` चलाउँछ। Burn-down **A-01** सँगै अघि बढ्छ। `check:circular-deps` (dpdm) फराकिलो दोस्रो रायका रूपमा सल्लाहात्मक नै रहन्छ।
- **Complexity** — ✅ **सम्पन्न** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): एउटा ESLint walk, ruleId अनुसार count गर्छ, त्यसैले cyclomatic+max-lines र cognitive baselines स्वतन्त्र रहन्छन्; व्यक्तिगत `check:complexity` / `check:cognitive-complexity` स्थानीय `--update` का लागि कायम छन्।
- **`/api` anti-hallucination** — ✅ **सम्पन्न** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` को एउटा FS inventory, openapi-routes + docs-symbols ले अझै स्वतन्त्र रूपमा report गर्छन्; individuals स्थानीय runs का लागि कायम छन्।
- **`check:node-runtime` 11 वटा jobs मा चल्छ** — ⚠️ **कम ROI।** प्रत्येक छुट्टै runner हो र check <1s को छ; सस्तो per-job guard गुमाउने बदलामा कुल बचत ~10s मात्र हुन्छ। यो churn उपयोगी छैन।
- **CI lint मा `typecheck:noimplicit:core`** — ✅ **lint job बाट हटाइयो** (advisory `continue-on-error` थियो); blocking type surface `typecheck:core` + `check:type-coverage` हो। Local script कायम राखिएको छ।

### फ्लिप / निर्णय (अपरेटर नीति)

- `check:openapi-security-tiers` (advisory) — ❌ **स्वच्छ रूपमा flip गर्न मिल्दैन।** यसले 0 exit गर्छ, तर `LOCAL_ONLY_API_PREFIXES` अन्तर्गतका धेरै `traffic-inspector` routes मा `x-loopback-only: true` annotation नभएको चेतावनी दिन्छ। यसलाई enforce गर्नुअघि `openapi.yaml` मा ती annotations थप्नुपर्छ।
- `typecheck:noimplicit:core` (advisory) — blocking `check:type-coverage` ratchet ले धेरै हदसम्म समेटिसकेको छ। यसलाई ratchet मा flip गर्ने वा दोहोरिएको दोस्रो `tsc` pass हटाउने।
- `test:vitest:ui` (अब **blocking**) — पूर्व-अवस्थित failures लाई `vitest.config.ts` मा `// #8618` tracking comments सहित स्पष्ट रूपमा exclude गरिएको छ; नयाँ failures ले job fail गराउँछन्।
- `check:secrets` (gitleaks, 3 वटा documented false-positives मा blocking ratchet frozen) — 0 मा पुग्न ती 3 लाई allowlist गर्ने वा advisory मा demote गर्ने। GitHub native secret-scanning + `check:public-creds` सँग overlap हुन्छ।
- `check:pr-evidence` (blocking, PR-body prose मा greps गर्ने) — false-positive को जोखिम उच्च छ; हटाइएमा Hard Rule #18 को enforcement कमजोर हुन्छ, त्यसैले यो वास्तविक policy call हो।
- `semgrep` (advisory standalone) — OWASP families का लागि CodeQL सँग overlap हुन्छ; यसको baseline लाई ratchet सँग जोड्ने वा हटाउने।

---

## सम्बन्धित दस्तावेज

- आपूर्ति श्रृंखला (प्रोभेन्स, SBOM, Trivy, स्कोरकार्ड): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — कुञ्जी-सेट समानता गेट

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, काम `i18n-ui-coverage`)। प्रत्येक `src/i18n/messages/<locale>.json` को पात कुञ्जी सेटलाई `en.json` सँग तुलना गर्छ र कुनै पनि अनुपस्थित वा अतिरिक्त पातमा असफल हुन्छ, चाहे जब कुञ्जी थपिएको थियो। `__MISSING__:` प्लेसहोल्डरहरू वर्तमानको रूपमा गणना गर्छन् (तिनीहरूको सामग्री अनुपात गेटको व्यवसाय हो)। यो दुई diff-based/percentage गेटहरूको पूर्ण पूरक हो: `check-ui-keys-coverage` 80 % फ्लोर प्रति लोकेल लागू गर्दछ ( ~ 13,000 मध्ये 43 अनुपस्थित कुञ्जीहरू अझै 99.7 % पढ्छन्) र `check-new-key-coverage` PR ले `en.json` मा थप्ने कुञ्जीहरूलाई मात्र न्याय गर्दछ। यसको शाखा काटिएको दिनको `en.json` बाट लोकेल ब्याच उत्पन्न हुन्छ र आधारले कुञ्जीहरू थपिरहँदा दिनसम्म अनुवाद गर्छ; ब्याच PR ले कुनै कुञ्जी थप्दैन, त्यसैले ब्याच 1 (#13044) ले नौ स्थानहरूमा 43 कुञ्जीहरू छोटो र ब्याच 2 (#13660) 10 कुञ्जीहरू आठ (2026-09-15) मा छोटो हुँदा दुवै भाइबहिनी चुपचाप बसे। `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` सँग रातो फिक्स गर्नुहोस्; एक `extra` पात भनेको स्रोतले यसलाई छोडेको हो — `sync-ui-keys` यसलाई छोड्छ (`--prune-extra`, पूर्वनिर्धारित)। `--warn` असफल बिना रिपोर्ट। `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) मा उही तुलना चलाउँछ; दुबै चरणहरू काम `i18n-ui-coverage` मा बस्छन्। निरपेक्ष जाँच रिलीज मोड मात्र हो: एक सुविधा PR ले `SKIP reason=pr-mode` देख्छ र फिक्स रिलिज रिफ्रेस वा अनुवाद तरंगमा चल्छ, PR सुविधामा कहिल्यै हुँदैन; एक PR जसले लोकेल क्याटलगहरू परिवर्तन गर्दछ तिनीहरूमध्ये प्रत्येकलाई मर्ज आधारको सट्टामा न्याय गरिएको छ (कार्य `i18n-ui-coverage` अन्तर्गत "दुई मोडहरू" हेर्नुहोस्)।

#### `check-new-key-coverage` — नयाँ-कुञ्जी i18n गेट

`check-ui-value-drift` को दाजुभाइ। त्यो एक अंग्रेजी मूल्य समात्छ कि थियो** पुन: लेखिएको** जबकि यसको अनुवादहरू पछाडि छोडियो; यसले एउटा अंग्रेजी कुञ्जी समात्छ जुन थियो** थपियो** जबकि केही स्थानीयहरूले यसलाई कहिल्यै प्राप्त गरेनन्।

`check-ui-keys-coverage` यो वर्ग देख्न सक्दैन: यसले प्रति लोकेल प्रतिशत फ्लोर लागू गर्छ, र ~ 13,000 बाट एघार अनुपस्थित कुञ्जीहरू 99.9% मा कभरेज छोड्छ। प्रति भाषा प्रतिशतले "यस सुविधालाई अनुवाद नगरिएको पठाइएको" — व्यक्त गर्न सक्दैन, सम्पूर्ण सुविधाले कुनै पाठ बिना नयाँ लोकेलमा अवतरण गर्न सक्छ र संख्यालाई कहिल्यै सार्न सक्दैन।

यसले सङ्केत गरेको घटना: अर्केस्ट्रेशन क्यानभासको चरण 3 ले त्यस समयमा अवस्थित 42 स्थानहरूमा यसको एघार कुञ्जीहरू अनुवाद गर्यो। घन्टा पछि EU-भाषा ब्याच (#13044) ले 51 लोकेलहरूमा रिपो लियो, र नौ नयाँ आगमनहरू (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ले तिनीहरूलाई कहिल्यै प्राप्त गरेनन्। `deepMergeFallback` अनुपस्थित कुञ्जीको लागि अंग्रेजीलाई प्रतिस्थापन गर्दछ, त्यसैले असफलता मोडलाई खाली UI — वास्तविकको सट्टा अनुवाद नगरिएको UI थियो, र निर्माणद्वारा मौन थियो।

यो आफ्नो दाजुभाइ जस्तै छ** भिन्न-अभिज्ञ** , काम गर्ने रूखको बिरूद्ध मर्ज आधारमा अङ्ग्रेजी तुलना गर्दै, त्यसैले पूर्व-अवस्थित ग्यापहरू स्थिर रहन्छन् र गेटलाई खोल्न कुनै माइग्रेसन आवश्यक पर्दैन।

**एक `__MISSING__:<english>` मार्करले यसलाई सन्तुष्ट गर्दैन (2026-09-17 देखि)।** यो 2026-09-16 मा आठ सुविधा PRs सम्म 61 कुञ्जीहरू थपे र मार्करलाई अनुवादको सट्टामा सबै 65 लोकेलहरूमा स्ट्याम्प गरिएको: यो गेटले सबैलाई स्वीकार गर्‍यो, PRs लाई रोकेको छैन, र प्रत्येक BR रिलिजमा वास्तविक- — लागि ब्लक गर्न असफल भयो। 3.2 % — 2.5 % > + )। मार्करलाई अब अनुपस्थित अनुवादको रूपमा न्याय गरिन्छ। 2026-11-13 देखि मात्र रिलीज मोड: PR ले `SKIP reason=pr-mode` देख्छ, र रिलीजमा PR (`BASE_REF=origin/main`) गेटले चक्र थपिएको प्रत्येक कुञ्जीलाई न्याय गर्दछ। रिलिज रिफ्रेसमा रातो फिक्स गर्नुहोस् वा `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` सँग अनुवाद तरंग, वा `npm run i18n:translate-new-keys` सँग समानान्तरमा सबै लोकेलहरू (`scripts/i18n/translate-new-keys.sh`, पृथक-सुरक्षित, `OMNIROUTE_TRANSLATION_*` env बिना सुरु गर्न अस्वीकार गर्दछ)। एउटा कुञ्जी जुन अङ्ग्रेजीमा रहनुपर्छ (पिन गरिएको product/engine/flag नाम) `scripts/i18n/untranslatable-keys.json` मा पर्छ, मार्करको पछाडि कहिल्यै हुँदैन। `vi` मार्करहरूलाई पूर्ण रूपमा प्रतिबन्धित गर्दछ (`tests/unit/i18n-vi-completeness.test.ts`)।

#### `check-vitest-exclusions` — पार्क गरिएको-परीक्षण गेट

`vitest.config.ts` को `exclude` सूचीमा भएको फाइल एक परीक्षण हो जुन चल्दैन, र यो रूख पढ्ने जो कोहीलाई कभरेज जस्तो देखिन्छ। `// #8618 — pre-existing failure; remove this exclusion when fixed` कमेन्टको पछाडि जम्मा भएका ६२ फाइलहरू। मुद्दा #8618 2026-08-11 मा बन्द गरिएको थियो जबकि यो ट्र्याक गरिएको सूची 45 प्रविष्टिहरू बाट 62 मा बढ्यो, प्रत्येक नयाँले एक मृत मुद्दामा औंल्याउदै टिप्पणी प्राप्त गर्दछ। जब सूची अन्ततः फाइल द्वारा फाइल मापन गरियो (#13204),** 62 मध्ये 51 कुनै स्रोत परिवर्तन बिना हालको रूख विरुद्ध पारित भयो** ।

गेटलाई वास्तविक फाइलमा समाधान गर्ने प्रत्येक बहिष्कार चाहिन्छ (a) ट्र्याकिङ समस्याको नाम दिनुहोस् र (b) `config/quality/vitest-exclusions.json` मा यसको मापन गरिएको स्थितिमा देखा पर्दछ, त्यसैले 60-प्रविष्टि एरेमा एक थप लाइनको सट्टा एक समर्पित फाइलमा समीक्षा गर्न सकिने भिन्नता हो। यसले जानाजानी बहिष्कृत परीक्षणहरू — पुन: चलाउँदैन जुन ~ 10 मिनेट खर्च हुन्छ र आवधिक काममा पर्दछ; प्रत्येक अन्तिम मापन गर्दा सूची रेकर्ड।
