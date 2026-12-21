# Quality Gates Reference (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

இந்த ஆவணம் OmniRoute-இல் உள்ள அனைத்து CI தர வாயில்களுக்குமான அதிகாரப்பூர்வ மேற்கோளாகும்.
ஒவ்வொரு வாயிலையும், அது எதைச் சரிபார்க்கிறது, எந்த CI job-இல் இயங்குகிறது, அது
ratchet baseline அல்லது pass/fail கொள்கையைப் பயன்படுத்துகிறதா, மேலும் அது build-ஐத் தடுக்கிறதா அல்லது ஆலோசனை சார்ந்ததா என்பதை விவரிக்கிறது.

சுருக்கமான தொகுப்புக்கும் allowlist கொள்கைக்கும், `AGENTS.md`-இல் உள்ள
"தர வாயில்கள் & Ratchet-கள்" பகுதியைப் பார்க்கவும். அதே அமைப்பின் முக்கியமான மதிப்பீடு,
முதிர்ச்சி வகைப்பாடு மற்றும் கருவி-சார்பற்ற மறுஉருவாக்கத் திட்டத்திற்கு,
[தர வாயில் செயல்திட்டம்](../ops/QUALITY_GATE_PLAYBOOK.md)-ஐப் பார்க்கவும்.

---

## Gate பட்டியல் மற்றும் செயலாக்க சுயவிவரங்கள்

### வேட்பாளர் சேர்க்கை

CI மற்றும் Quality Gates பணிப்பாய்வுகள் ஒவ்வொன்றும் நிலையான தீர்ப்பை வெளியிடுகின்றன: `Gate / CI` மற்றும்
`Gate / Quality`. அவற்றின் பதிப்பு செய்யப்பட்ட சேர்க்கைக் கொள்கை, ஒவ்வொரு மேல்நிலைப் பணியையும்
தேவையானது அல்லது ஆலோசனைக்குரியது எனப் பட்டியலிடுகிறது. பொருந்தக்கூடிய தேவையான பணி வெற்றியடைய
வேண்டும்: காணாமற்போன, ரத்துசெய்யப்பட்ட, தவிர்க்கப்பட்ட, நிலுவையிலுள்ள மற்றும் அறியப்படாத முடிவுகள்
PASS-ஐ நிறுவ முடியாது. செல்லுபடியாகும் docs-only அல்லது catalog-only வகைப்பாடு, code lane-ஐ
பொருந்தாததாக மாற்றலாம்; code இல்லாத PR, அதற்குப் பதிலாக `test-doc-pinned` பணியை
(`pr-without-code` நிபந்தனை) நிறைவேற்ற வேண்டும்; draft PR ஏற்றுக்கொள்ளப்பட்ட வேட்பாளர் அல்ல.
`hotfix` லேபிள் ஆதாரத் தேவையைத் தள்ளுபடி செய்யாது.

இரண்டு பணிப்பாய்வுகளும் main/release கிளைகளுக்கான PR-கள், `main`-க்கு push-கள், கைமுறை dispatch
மற்றும் merge-group நிகழ்வுகளை உள்ளடக்குகின்றன. Push, dispatch மற்றும் merge-group ஆகியவை முழுத்
தேர்வையும் இயக்குகின்றன. `release/**`-க்கு செய்யப்படும் push-கள் இவற்றைத் தொடங்காது (2026-10-18):
ஒவ்வொரு மாற்றமும் அதன் PR-ல் ஏற்கனவே matrix-ஐ இயக்கியுள்ளது, மேலும் merge செய்யப்பட்ட
கலவையை Release-Green கவனிக்கும் (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Fork-களும் merge group-களும், இல்லையெனில் self-hosted runner-களைத் தேர்ந்தெடுக்கும் பணிகளுக்கு
hosted runner-களைப் பயன்படுத்துகின்றன; rollout-க்கு முன் போதுமான hosted திறன்
சரிபார்க்கப்பட வேண்டும்.

ஒரு சாதாரண PR, வேகமான தேர்வை இயக்குகிறது. சேர்க்கைக் கொள்கையின் `full-code` lane-கள்
(package artifact, Electron smoke, Bun SQLite, ecosystem மற்றும் protocol clients), Mergify queue
draft-ல் அல்லது முழு இயக்கத்தில் மட்டுமே இயங்கும்:
`gh workflow run ci.yml --ref <branch>`. ஒருங்கிணைப்பு தொகுப்பு (`test-integration`, இரண்டு
shard-கள்), அந்த lane-களை 2026-11-28 அன்று விட்டு வெளியேறி, தயாரான code PR ஒவ்வொன்றிலும்
இயங்குகிறது: அது omni-queue batch-ல் மட்டும் இயங்கியபோது, ஒருங்கிணைப்பு சோதனையை உடைத்த PR
தனியாக green ஆகவும் batch-ல் red ஆகவும் இருந்தது.

Browser E2E (`test-e2e`, ஒன்பது shard-கள், `e2e-surface` நிபந்தனை), அதே காரணத்திற்காக
2026-11-29 அன்று அவற்றை விட்டு வெளியேறியது: #21442 dashboard modal-ஐ மாற்றியது, அதன் சொந்த
CI-ல் E2E தவிர்க்கப்பட்டும் omni-queue batch-ல் ஒரு spec தோல்வியடைந்தது. tests-only அல்லாத
code கொண்ட ஒவ்வொரு diff-க்கும் முழு இயக்கம் இதை இயக்கும். E2E surface-ஐ diff தொடும்போது,
தயாரான PR இதை இயக்கும், மேலும் `Gate / CI` இதைத் தேவைப்படுத்தும்; பிற PR-கள் இதைத்
தவிர்க்கும். Surface என்பது ஒரே classifier வெளியீடான `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs`-இல் உள்ள `touchesE2eSurface()`), இது பணியின்
`if` மற்றும் சேர்க்கை நிபந்தனை இரண்டாலும் படிக்கப்படுகிறது. இது base tip-ன் மேல் PR மாற்றும்
விஷயங்களைப் படிக்கிறது: run checkout செய்யும் merge commit-ன் கோப்புகள், அதன் முதல் parent-க்கு
எதிராக (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` உடன் வழங்கப்படுகிறது).
மற்ற flags `base.sha..head.sha`-ஐப் படிக்கின்றன; base-க்கு பின்னிலுள்ள PR-ல், அந்த diff branch
point-இலிருந்து base மாற்றியவற்றையும் தலைகீழாகப் பட்டியலிடும் (#21344, 103 commits பின்னால்:
8-க்கு எதிராக 333 கோப்புகள்). Merge commit-ன் பட்டியலைப் படிக்க முடியாதபோது, `e2eSurface`
`true` ஆகும். Surface:

- interface: `ui` change domain (`src/app/(dashboard)/**` மற்றும்
  `src/shared/components/**`), `src/app/api/**` இல்லாமல், route handlers இல்லாமல்
  `src/app/**`-இன் மீதமுள்ள பகுதி (dashboard-க்கு வெளியிலுள்ள pages, layouts,
  `globals.css`, error pages), மேலும் vendored kit `packages/ui-kit/**`; ஒவ்வொரு
  சந்தர்ப்பத்திலும் அவற்றின் tests மற்றும் documents இல்லாமல்;
- ஒவ்வொரு page-ம் கடந்து செல்லும் entries: `src/proxy.ts` மற்றும் `src/server/authz/**`
  (ஒவ்வொரு page-க்கும், `/login` செல்லும் வழியும் உட்பட, அணுகலை authz pipeline தீர்மானிக்கிறது),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` அல்லது
  `@playwright/test`-இன் bump, app-ஐ அல்லது suite-ன் சொந்த runner-ஐ மாற்றுகிறது),
  `src/i18n/request.ts` மற்றும் `src/i18n/routeNamespaces.generated.json`; அவற்றின் tests மற்றும்
  documents இல்லாமல்;
- suite-ன் சொந்த files: அங்குள்ள `*.test.*` files இல்லாமல் `tests/e2e/**`
  (`ecosystem`, `protocol-clients` மற்றும் `system-failover` பிற பணிகளுக்குச் சேர்ந்தவை;
  Playwright-ன் `testMatch` என்பது `**/*.spec.ts`, ஆகவே கணக்கில் வருவது specs மற்றும் அவை
  import செய்யும் அருகிலுள்ள modules), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` மற்றும்
  `scripts/dev/run-next-playwright.mjs` (server Playwright தொடங்குவது).

வேண்டுமென்றே விடுபட்டவை; எனவே அத்தகைய PR, omni-queue batch-ல் முதலில் E2E specs-ஐ
நிறைவேற்றும்:

- `package.json` மட்டும்: அதன் scripts அடிக்கடி மாறுகின்றன, ஆனால் app-ஐ மாற்றாது (dependency
  bump ஆனது `package-lock.json`-ஐயும் மாற்றும், அது கணக்கில் வரும்);
- `public/**`: server அப்படியே வழங்கும் static files;
- `src/i18n/messages/**`: catalog-only diff என்பது code அல்ல, எனவே E2E பணிக்குத் தேவையான
  build இதற்காக இயங்காது, மேலும் translation wave release-க்குச் சேர்ந்தது;
- அந்த paths-க்கு வெளியிலுள்ள shared hooks மற்றும் stores: import graph இல்லாமல் அவற்றை
  வரையறுக்கும் path prefix எதுவும் இல்லை;
- backend code: `src/app/api/**` மற்றும் `src/app/**`-ன் பிற இடங்களில் உள்ள ஒவ்வொரு Next
  route handler-உம் (`route.ts`, `.tsx`, `.js`, `.mjs`), உதாரணமாக
  `src/app/a2a/route.ts` மற்றும் `src/app/healthz/route.ts`. `src/app/(dashboard)/**`-க்குள்
  உள்ள handler, `ui` domain-ல் தொடர்ந்தும் இருக்கும்.

இந்த நிபந்தனையின் காரணமாக `Gate / CI`-க்கு முன் ஒன்பது shard-களை நிறைவேற்ற வேண்டிய PR-கள்,
surface-ல் உள்ள feature PR-களைத் தவிர:

- `main`-க்கான release PR, draft நிலையிலிருந்து வெளியேறியதும்: அதன் merge commit முழு cycle-ஐ
  கொண்டிருக்கும்;
- sync-back PR-கள் (`main`-ஐ அடுத்த `release/vX.Y.Z`-க்குள் merge செய்பவை), அவற்றின் merge
  interface file அல்லது மேலுள்ள entries-ல் ஒன்றைக் கொண்டுவரும்போது;
- `config/quality/e2e-timings.json`-ஐ மாற்றும் `chore/derived-refresh`-இலிருந்து வரும் robot PR.

ஒவ்வொரு JSON receipt-உம் checkout செய்யப்பட்ட SHA, workflow run மற்றும் attempt ஆகியவற்றை
அடையாளப்படுத்துகிறது. CLI, checkout/event SHA பொருந்தாமையை நிராகரிக்கிறது. புதிய அல்லது
நீக்கப்பட்ட lane அமைதியாக மறைந்துவிடாதபடி, workflow tests policy membership-ஐ verdict job-ன்
`needs` list-உடன் இணைக்கின்றன. Receipts அவற்றின் சொந்த workflow-ஐ உள்ளடக்குகின்றன; publication,
deployment அல்லது ஏற்கனவே உள்ள advisory scanner-ன் உள்முறைகளை அல்ல. Branch rules-ல் இரண்டு
check names-ஐயும் செயல்படுத்துவது தனி நிர்வாக மாற்றமாகும்; இந்தப் பணிகளைச் சேர்ப்பது மட்டும்
ஒரு branch-ஐப் பாதுகாக்காது.

### Merge queue

> **2026-11-19: Mergify merge queue ஓய்வுபெற்றது** (உரிமையாளரின் முடிவு). `.mergify.yml` இனி
> queue-ஐ வரையறுக்காது; pull request-ஐ merge செய்யும் அல்லது rewrite செய்யும் Mergify கட்டளைகளை
> நிராகரிக்கும். omni-queue live mode-ல் இயங்கும் வரை, release PR-கள் "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) என்ற repository ruleset-ன் கீழ் கைமுறையாக merge செய்யப்படும்;
> அதன் பின்னர் omni-queue மூலம் merge செய்யப்படும் ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). கீழே விவரிக்கப்பட்டுள்ள
> Mergify drafts-ஐ கையாளும் workflow இன்னும் `ci.yml` மற்றும் `quality.yml`-ல் உள்ளது; ஆனால் இனி
> Mergify draft எதுவும் திறக்கப்படாது.

`queue` label, ஒரு PR-ஐ Mergify queue-க்கு (`.mergify.yml`) அனுப்புகிறது. `mergify/merge-queue/` branch-ல்
Mergify ஒரு draft PR-ஐத் திறக்கிறது; அங்கு CI முழுத் தேர்வையும் இயக்குகிறது; `Gate / CI`, `Gate / Quality`
மற்றும் `Merge integrity (changelog + generated skills)` வெற்றி பெற்றதும், அசல் PR merge செய்யப்படுகிறது.

dequeue செய்யப்பட்ட பிறகு, push செய்வதால் PR எப்போதும் மீண்டும் queue செய்யப்படாது. அதில்
`@mergifyio queue` என்று comment செய்யவும்.

### PR title/body திருத்தங்களும் retarget-களும்

`ci.yml`, `quality.yml` மற்றும் `api-route-typecheck.yml` ஆகியவை `pull_request`-ன் `edited`
event-ஐக் கேட்கின்றன; GitHub இதை இரண்டு வேறுபட்ட காரணங்களுக்காக அனுப்புகிறது:

- **ஒரு base மாற்றம்** (ஒவ்வொரு release-freeze-லும் நிகழும் retarget). Event-ல்
  `changes.base` இருக்கும். புதிய base-ல் head-ஐ `synchronize` போலவே, shared concurrency group-ல்
  run validate செய்கிறது; இதனால் பழைய base-ல் இருந்த stale run cancel செய்யப்படுகிறது.
- **ஒரு title அல்லது body திருத்தம்** (`changes.title` அல்லது `changes.body`, `changes.base` இல்லை).
  Bots ஒவ்வொரு pull request-க்கும் பலவற்றை உருவாக்குகின்றன: Mergify தனது queue summary-ஐ தனது drafts-ல்
  எழுதுகிறது, CodeRabbit தனது summary-ஐ எழுதுகிறது, Blacksmith app தனது footer-ஐ எழுதுகிறது. அத்தகைய
  run தனக்கென ஒரு concurrency group-ஐ (`-metadata-edit-<run_id>`) எடுத்துக்கொள்கிறது; எனவே அதே head-ல்
  உள்ள உண்மையான run-ஐ அது cancel செய்ய முடியாது; மேலும் `Merge integrity` உட்பட ஒவ்வொரு job-மும்
  skip செய்யப்படுகிறது. Run `skipped` என முடிவடைகிறது.

எந்த change-ஐயும் குறிப்பிடாத `edited` event, அனைத்தையும் இயக்குகிறது.

ஒரு skipped job, மதிப்பிடப்படாத அதன் `name:` expression மூலம் பெயரிடப்படுகிறது; எனவே அதன் check-ஐ
பெயரால் வாசிக்கும் ஒவ்வொரு job-க்கும் (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`) expression name உள்ளது.
Edit run-ன் skipped job பின்னர் தேவையான பெயரை ஒருபோதும் பெறாது; ஆகவே branch rules, Mergify மற்றும்
omni-queue ஆகியவற்றுக்கான real run-ன் check, அந்த branch-க்கான அந்தப் பெயரின் newest check-ஆகவே
இருக்கும். தேவையான பெயரைக் கொண்ட skipped check ஒன்று இருந்தால், branch rules அதைப் passed எனவும்,
Mergify அதைப் failed எனவும் வாசிக்கும்; இதனால் ஒன்று (2026-11-04) அன்று #18961 dequeue செய்யப்பட்டது.
அந்த head-ல் real runs-ஐ supersede செய்யும் வகையில் `skipped` என முடிவடைந்த run-ஐ omni-queue
அனுமதிப்பதில்லை ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
இந்த contract `tests/unit/ci-mergify-candidate.test.mjs` மற்றும்
`tests/unit/merge-queue/workflows.test.mjs` மூலம் நிலைநிறுத்தப்பட்டுள்ளது.

### acceptance reducer-ல் தக்கவைக்கப்பட்ட ஆதாரம்

`scripts/quality/validate-release-acceptance.mjs`, வழங்கப்பட்ட plan மற்றும் அதன் manifests-ஐ
reduce செய்கிறது; அந்த plan முழுமையான release pipeline-ஐ உள்ளடக்கியது என்பதை அது நிறுவாது.
அந்த plan `VERIFIED` ஆக இருந்தாலும், அதன் reports வெளிப்படையாக `releaseAcceptance: false` என
அமைக்கின்றன. `release-acceptance.yml` workflow இன்னும் உண்மையான build, package, boot அல்லது
promotion receipts-களை அல்ல, shadow fixtures-ஐப் பயன்படுத்துகிறது.

தக்கவைக்கப்பட்ட ஆதாரத்தைச் சரிபார்க்க CLI-க்கு `--evidence-root` தேவை. கோப்புகள்
`<evidence-root>/<artifact_id>/<member>` என resolve செய்யப்பட்டு SHA-256 ஆக hash செய்யப்படுகின்றன.
ஆதாரம் இல்லாத PASS record, காணாமல் போன அல்லது மாற்றப்பட்ட கோப்பு, பாதுகாப்பற்ற path அல்லது symlink
இருந்தால் verification தடுக்கப்படும். காணாமல் போன கோப்புகள், வெற்றிகரமான காலியான logs-க்கு
சமமானவை அல்ல. ஏற்கனவே உள்ள SHA/run/attempt checks தனித்தனியாகவே இருக்கும்: பொருந்தும் bytes,
stale receipt-ஐ மீட்டெடுக்க முடியாது. File integrity என்பது execution authenticity அல்லது artifact
promotion-க்கான சான்றல்ல.

### Static scan inventory

Versioned npm-alias inventory மற்றும் static-scan membership ஆகியவை
`config/quality/gate-manifest.json`-ல் உள்ளன. `package.json`-க்கு எதிராக script names மற்றும்
exact commands-ஐ validate செய்ய `npm run check:gate-manifest` இயக்கவும்; additions, removals மற்றும்
command drift ஆகியவை local hook மற்றும் CI-யில் உள்ள change-classification jobs இரண்டையும்
தோல்வியடையச் செய்கின்றன. Alias என்பது workflow job, matrix instance அல்லது test case அல்ல:
இந்த எண்ணிக்கைகள் interchangeable எனக் காட்டப்படக்கூடாது.

தேர்ந்தெடுக்கப்பட்ட aliases-ஐ execute செய்யாமல் ஆய்வு செய்ய
`npm run quality:scan -- --list` அல்லது `npm run quality:scan:fast -- --list` பயன்படுத்தவும். Runner
npm entrypoint-ஐ அழைக்கிறது; எனவே அதன் runtime (configured செய்யப்பட்டுள்ள இடங்களில் Bun உட்பட)
பாதுகாக்கப்படுகிறது. அந்த profiles-க்கு வெளியிலுள்ள aliases தனித்தனியாக invoke செய்யப்படுவதாக
manifest பதிவு செய்கிறது; மேலும் read-only scan profiles-ல் maintenance commands தடைசெய்யப்பட்டுள்ளன.

இந்த profiles static scan-ஐ மட்டும் உள்ளடக்குகின்றன. Product tests, coverage, packaging,
external checks அல்லது candidate-ன் முழுமையான release acceptance ஆகியவற்றை அவை certify செய்யாது.
Workflow admission, இணைக்கப்பட்ட `config/quality/admission-policy.json` மற்றும்
`scripts/quality/admission-verdict.mjs` ஆகியவற்றைப் பயன்படுத்துகிறது. Release-observer profiles
தனித்தனியாகவே இருக்கும்; அவற்றுக்குப் பொருந்தும் checks மற்றும் receipts-ஐ சுயாதீனமாக ஆய்வு செய்யவும்.
முழு observer-ன் static commands `config/quality/release-green-static-profile.json`-ல்
அறிவிக்கப்படுகின்றன; இதில் `audit:deps`, mutation-test selection மற்றும் translation checks ஆகியவையும்
அடங்கும். Loader, npm commands-ஐ package.json மற்றும் modeled CI/Quality declarations-க்கு எதிராக
validate செய்கிறது; shell tokens-ஐ arguments ஆக execute செய்வதற்குப் பதிலாக drift-ஐ நிராகரிக்கிறது.
தேவையான scanner SKIP/INCOMPLETE output, PASS-ஐ நிறுவ முடியாது. Profile அதன் external exclusions-ஐ
பதிவு செய்கிறது; hosted coverage, test matrices, package அல்லது deployment evidence-க்கு மாற்றாக
அது அமையாது. கீழுள்ள prose inventory ஒரு reference மட்டுமே; ஒரு gate உண்மையில் இயங்கியது என்பதற்கான
proof அல்ல.

Scripts `scripts/check/` (policy gates) மற்றும் `scripts/quality/` (ratchet engine) ஆகியவற்றின் கீழ்
உள்ளன. CI-யின் source of truth `.github/workflows/ci.yml`.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` ஆனது main/release PRs, pushes to `main`,
dispatch மற்றும் merge குழுக்களில் CI-ஐ நிறைவு செய்கிறது. PRs, பாதை-வடிகட்டப்பட்ட
வேகச் சோதனைகளைப் பயன்படுத்துகின்றன. நிரந்தரமாக முடக்கப்பட்டிருந்த duplicate build
அகற்றப்பட்டது; உண்மையான build/package/boot சோதனைகள் CI-யில் தொடர்கின்றன.
Unit suite மற்றும் vitest ஆகியவை CI-யில் மட்டுமே இயங்குகின்றன
(`Unit Tests (N/16)` மற்றும் `Vitest`).

| Job                                              | Scope                                                                                                               | Blocking         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs மற்றும் docs-all                                                                       | ஆம்              |
| `Fast Quality Gates`                             | Code PRs; ci.yml job இயக்காத static checks, new-code ratchets, TS7 ratchet, மறக்கப்பட்ட sibling tests (ஆலோசனைக்காக) | ஆம்              |
| `Impacted unit tests (TIA shadow)`               | Code PRs; மாற்றத்தால் பாதிக்கப்படும் unit tests, #8084-க்கான சான்றாக (`Gate / Quality`-க்கு வெளியே)                 | இல்லை            |
| `Merge integrity (changelog + generated skills)` | Draft அல்லாத PRs; changelog மற்றும் generated skill ஒத்திசைவு                                                       | ஆம், forks உட்பட |

#### Forgotten sibling tests report

`npm run check:forgotten-sibling-tests` என்பது `Fast Quality Gates`-இன் ஆலோசனைப் படியாக இயங்கி,
test-impact map-க்குப் பின்னால் உள்ள import resolver-ஐ மீண்டும் பயன்படுத்துகிறது.
மாற்றப்பட்ட ஒவ்வொரு production module-க்கும், அந்த candidate test pull-request diff-ல் இல்லாதபோது,
தீர்மானிக்கக்கூடிய
`changed module/symbol -> static consumer -> candidate sibling test` தொடர்களை இது அறிக்கையிடுகிறது.
Markdown சுருக்கமும் JSON முடிவும், blocking rollout-க்கு முன் calibration செய்வதற்காக
`forgotten-sibling-tests` workflow artifact ஆகப் பாதுகாக்கப்படுகின்றன.

Barrel re-exports மற்றும் dynamic imports ஆகியவை resolution diagnostics-க்கு மட்டுமே பயன்படும்;
அவை ஒருபோதும் blocking finding-ஐ உருவாக்காது. மதிப்பாய்வு செய்யப்பட்ட விதிவிலக்குகள்
`config/quality/forgotten-sibling-allowlist.json`-ல் உள்ளன. ஒவ்வொரு உள்ளீடும் consumer மற்றும் candidate
test-ஐக் குறிப்பிட வேண்டும், குறிப்பிட்ட காரணத்தை வழங்க வேண்டும், மேலும் GitHub issue அல்லது pull request-க்கு
இணைப்பு வழங்க வேண்டும். தவறான வடிவிலான உள்ளீடுகள் பாதுகாப்பான தோல்வியை ஏற்படுத்தும். விதிவிலக்குகள்
நீக்கப்பட்ட candidate test-ஐ அல்லது `.skip`/`.todo`-ஐச் சேர்க்கும் diff-ஐ அடக்க முடியாது;
assertion weakening மற்றும் பிற masking ஆகியவை, தனித்தனியாக blocking செய்யும்
`check:test-masking` gate-இன் பொறுப்பில் தொடர்கின்றன.

### Job: `lint`

`main` அல்லது `release/**`-க்கு அனுமதிக்கப்பட்ட PRs-ல் code மாற்றங்கள் இருக்கும்போது இயங்கும். தோல்வியடைந்தால்
merge-ஐத் தடுக்கிறது.

| Script (`npm run ...`)            | Validates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Blocking                                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:node-runtime`              | Node.js பதிப்பு ஆதரிக்கப்படும் வரம்பிற்குள் உள்ளது                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes                                             |
| `check:cycles`                    | `src/` + `open-sse/` முழுவதும் சுற்று இறக்குமதிகள் (AST அடிப்படையிலானது, tsconfig `paths` தீர்க்கப்பட்டவை). ஏதேனும் சுழற்சி இருந்தால் Bare எப்போதும் 1-ஐ வெளியேற்றி தோல்வியடையும் (#15281 முதல் fail-closed), மேலும் SCC-களைப் பட்டியலிடும். `check:cycles:ratchet` (CI இயக்குவது) — `quality-baseline.json`-இல் உள்ள `metrics.cycles` உச்சவரம்பை எண்ணிக்கை மீறும்போது தடை செய்கிறது — தற்போது 14, `direction: down`; ஆகவே இது குறைய மட்டுமே முடியும் (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Yes (ratchet)                                   |
| `check:boundary`                  | `open-sse → src` இணைப்பு: engine-இலிருந்து app-க்கான தனித்துவமான file-to-file இறக்குமதிகள் (`scripts/quality/measure-boundary.mjs`; edge பட்டியல் v4 core/module-split remediation backlog ஆகும்). Bare = ஆலோசனை அறிக்கை (`quality:boundary` போலவே). `check:boundary:ratchet` (CI இயக்குவது, மேலும் `quality.yml` fast-gates ratchet loop-இலும் உள்ளது) — `quality-baseline.json`-இல் உள்ள `metrics.boundaryOpenSseToSrc` உச்சவரம்பை எண்ணிக்கை மீறும்போது தடை செய்கிறது — அளவிடப்பட்ட 771-இல் தொடங்கப்பட்டது, `direction: down`; `--update` இதைக் குறைக்க மட்டுமே அனுமதிக்கும்; PR-களில் base-relative (`--base-ref`, கீழே காண்க)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes (ratchet)                                   |
| `check:route-validation:t06`      | அனைத்து routes-களிலும் Zod schemas இருப்பது (Tier 6 கொள்கை)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes                                             |
| `check:any-budget:t11`            | `@ts-expect-error // any` எண்ணிக்கை வரம்பை மீறாது (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ஆம்                                             |
| `check:provider-consistency`      | `providers.ts` இல் உள்ள ஒவ்வொரு provider-க்கும் `providerRegistry.ts` இல் பொருந்தும் பதிவு உள்ளது (மற்றும் இதற்கு மாறாகவும், allowlist-க்குள்)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ஆம்                                             |
| `check:model-lifecycle`           | கையால் பராமரிக்கப்படும் மூன்று routing அட்டவணைகளும் check-in செய்யப்பட்ட lifecycle snapshot (#11503)-உடன் ஒத்திசைவாக இருக்கின்றன: `FITNESS_TABLE` (`taskFitness.ts`) ஆனது `REGISTRY` வழியாக route செய்யக்கூடிய ஓய்வுபெற்ற எந்த id-க்கும் மதிப்பெண் வழங்காது; ஒவ்வொரு `BUILT_IN_ALIASES` இலக்கும் `REGISTRY` இல் இருக்க வேண்டும், மேலும் ஓய்வுபெற்ற-id snapshot-இல் இருக்கக்கூடாது; `REGISTRY` இல் இன்னும் உள்ள ஒவ்வொரு ஓய்வுபெற்ற id-மும் forward செய்யப்பட வேண்டும் அல்லது `allowedRetiredInCatalog` இல் பட்டியலிடப்பட வேண்டும்; மேலும் எந்த `DEFAULT_DEGRADATION_MAP` source அல்லது target-உம் அந்த snapshot-இல் ஓய்வுபெற்றதாக இருக்கக்கூடாது. ஒரு model தற்போது live upstream மூலம் வழங்கப்படுகிறதா என்பதை இது நிரூபிக்காது. Offline — `config/quality/model-lifecycle.json` உடன் ஒப்பிடுகிறது; இது `npm run quality:refresh-model-lifecycle` (network; CI-யுடன் இணைக்கப்படவில்லை) மூலம் கையால் புதுப்பிக்கப்படுகிறது. `allowedRetiredInCatalog` என்பது குறைப்புக்கான ratchet: tracking issue உடன் மட்டுமே ஒரு பதிவைச் சேர்க்கவும்.                                                                                       | ஆம்                                             |
| `check:fetch-targets`             | client-side `src/` இல் உள்ள ஒவ்வொரு `fetch("/api/...")`-உம் உண்மையான `route.ts`-க்கு resolve ஆகிறது                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ஆம்                                             |
| `check:deps`                      | repo-வில் உள்ள ஒவ்வொரு `package.json` இலும் காணப்படும் அனைத்து `npm install` செய்யக்கூடிய deps-களும் `dependency-allowlist.json` இல் உள்ளன; புதிதாக pin செய்யப்படாத அல்லது slopsquatted packages குறியிடப்படுகின்றன                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ஆம்                                             |
| `audit:deps`                      | ஐந்து சுயாதீன lockfiles-களிலும் (root, Electron, OpenCode plugins v1/v2 மற்றும் provider) npm audit செயல்படுத்தப்படுகிறது. High மற்றும் critical advisories, அந்த roots-இன் `package.json` அல்லது `package-lock.json` ஐ மாற்றும் pull request-ஐத் தடுக்கின்றன; மேலும் ஒவ்வொரு non-PR run-ஐயும் தடுக்கின்றன (nightly Release-Green base-red-ஐத் திறக்கிறது); பிற pull request-களுக்கு எச்சரிக்கை வழங்கப்படுகிறது. `config/quality/dependency-audit-exceptions.json` இல் உள்ள மதிப்பாய்வு செய்யப்பட்ட, காலாவதியாகும் exceptions (`check:vuln-ratchet` உடன் பகிரப்படுகிறது), பட்டியலிடப்பட்ட non-critical advisories-ஐ dev-only package-க்கு ஈடுகட்டலாம்; கீழே உள்ள "Dependency advisory exceptions" பகுதியைப் பார்க்கவும். காணாமல் போன அல்லது தோல்வியடைந்த audits INCOMPLETE ஆகக் கருதப்பட்டு தடுக்கப்படுகின்றன. ஒவ்வொரு scope-இற்குமான lock hashes மற்றும் reports தக்கவைக்கப்படுகின்றன.                                                                                                                                                                                                                                      | ஆம்                                             |
| `check:lockfile`                  | `package-lock.json` ஒருமைப்பாடு — https பதிவகம், ஒருமைப்பாட்டு ஹாஷ்கள், ஹோஸ்ட் மேலெழுதல்கள் இல்லை                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ஆம்                                             |
| `check:licenses`                  | உற்பத்திச் சார்புகளுக்கான SPDX உரிமம் அனுமதிப்பட்டியல்                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ஆம்                                             |
| `check:tracked-artifacts`         | உருவாக்கக் கலைப்பொருட்கள் / commit செய்யப்பட்ட `node_modules` குறியீட்டு இணைப்புகள் இல்லை (husky pre-commit-லும் இயக்கப்படும்; pre-push திட்டமிட்டு இலகுவாக உள்ளது — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ஆம்                                             |
| `check:ai-attribution`            | PR commit-கள், தலைப்பு அல்லது உட்பகுதியில் AI/bot `Co-Authored-By` trailer அல்லது AI-உருவாக்க footer இல்லை — கடுமையான விதி #16 (`quality.yml`-இல் PR→`release/**`-க்கான fast-gates loop-இல் உள்ளது — event payload-ஐப் படிக்கும், PR அல்லாதவற்றில் no-op — மேலும் PR→`main`-க்கான `ci.yml` lint-இல் PR-க்கு மட்டும் பொருந்தும் படி; husky `commit-msg` hook-லும் உள்ளது; மனித இணை ஆசிரியர்கள் அனுமதிக்கப்படுவர்; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:vitest-exclusions`         | ஒவ்வொரு Vitest விலக்கிலும் ஒரு tracking issue குறிப்பிடப்பட்டிருக்க வேண்டும்; மேலும் அது `config/quality/vitest-exclusions.json`-இல் தோன்ற வேண்டும் (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ஆம்                                             |
| `check:file-size`                 | மூலக் கோப்புகள் (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` வரம்புக்குள் இருக்க வேண்டும்; சோதனைக் கோப்புகள் (`*.test.ts(x)`) `testCap` வரம்புக்குள் இருக்க வேண்டும்; `file-size-baseline.json`-இல் (`frozen` / `testFrozen`) உறையவைக்கப்பட்ட கோப்புகள் பதிவுசெய்யப்பட்ட அளவைத் தாண்டி வளரக்கூடாது                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ஆம்                                             |
| `check:error-helper`              | executors/handlers-இல் உள்ள பிழைப் பதில்கள் `buildErrorBody()` / `sanitizeErrorMessage()`-ஐப் பயன்படுத்துகின்றன (கடின விதி #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ஆம்                                             |
| `check:migration-numbering`       | Migration கோப்புப் பெயர்கள்: பழைய `001`–`241` தொடர் முடக்கப்பட்டுள்ளது, மேலும் புதிய கோப்புகள் `YYYYMMDDHHMMSS_<description>.sql` வடிவில் உள்ளன. PR அடிப்படையுடன் ஒப்பிடும்போது, நீக்கப்பட்ட migration, பொருந்தக்கூடிய பதிவின்றி மறுபெயரிடப்பட்ட migration, மற்றும் வரிசைக்கு வெளியான அல்லது திருத்தப்பட்ட migration ஆகியவற்றை இது நிராகரிக்கிறது; இறுதி schema-வானது commutative ஆக இருக்க வேண்டும். `src/lib/db/migrations/`-இன் கீழ் உள்ள கோப்பு commit-ஆல் stage செய்யப்படும்போது husky pre-commit hook-லும் இது இயங்கும் (பெயர்கள், நகல்கள் மற்றும் முடக்கப்பட்ட தொடர் மட்டுமே; அடிப்படையுடனான ஒப்பீடு CI-யிலேயே இருக்கும் — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | `publicCreds.ts`-க்கு வெளியே, சொற்படியான OAuth `client_id`/`client_secret` அல்லது Firebase Web keys எதுவும் இருக்கக்கூடாது (கடின விதி #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | ஆம்                                             |
| `check:db-rules`                  | `src/lib/db/` modules-க்கு வெளியே raw SQL இருக்கக்கூடாது; `localDb.ts`-இலிருந்து barrel-imports இருக்கக்கூடாது (கடின விதிகள் #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ஆம்                                             |
| `check:known-symbols`             | அவற்றின் dispatch tables-இல் பதிவு செய்யப்பட்ட provider executors, routing strategies மற்றும் translators, வட்டில் உள்ள கோப்புகளுடன் பொருந்த வேண்டும் — orphaned அல்லது undeclared symbols இருக்கக்கூடாது                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ஆம்                                             |
| `check:route-guard-membership`    | child process-ஐ உருவாக்கும் ஒவ்வொரு route-உம் `isLocalOnlyPath()` மூலம் வகைப்படுத்தப்பட வேண்டும் (கடின விதிகள் #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ஆம்                                             |
| `check:test-discovery`            | களஞ்சியத்தில் உள்ள ஒவ்வொரு `*.test.ts` / `*.spec.ts` கோப்பும் குறைந்தது ஒரு சோதனை இயக்கியால் சேகரிக்கப்படுகிறது (ratchet: `test-discovery-baseline.json` இல் உள்ள orphan பட்டியல் குறைய மட்டுமே முடியும்)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ஆம்                                             |
| `check:test-tla-order`            | `tests/unit` இன் கீழுள்ள எந்த `node:test` கோப்பும் ஒரு சோதனையைப் பதிவு செய்து, top-level `await` ஐ அடைந்து, பின்னர் மேலும் சோதனைகளைப் பதிவு செய்யாது (#18045; ratchet: `test-tla-order-allowlist.json` குறைய மட்டுமே முடியும்)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ஆம்                                             |
| `check:agent-skills-sync`         | உருவாக்கப்பட்ட agent-skills கலைப்பொருட்கள் அவற்றின் மூல பட்டியலுடன் பொருந்துகின்றன (வேறுபாடு இல்லை). வெளியீட்டு முறை ஒவ்வொரு திறனையும் சரிபார்க்கிறது; ஒரு அம்ச PR (`pr` முறை) அதன் உருவாக்கப்பட்ட உரையைத் திருத்தும் திறன்களை மட்டுமே சரிபார்க்கிறது — [உருவாக்கப்பட்ட கோப்புகள் மற்றும் பெறப்பட்ட அடிப்படைகள்](#generated-files-and-derived-baselines-written-at-release) என்பதைப் பார்க்கவும்                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:provider-asset-provenance` | வழங்குநர் லோகோக்கள்/சொத்துகள் பதிவுசெய்யப்பட்ட provenance பதிவைக் கொண்டுள்ளன                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `lint:json`                       | JSON உள்ளமைவுக் கோப்புகள் பாகுபடுத்தப்பட்டு, களஞ்சிய lint விதிகளைப் பூர்த்தி செய்கின்றன                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `typecheck:core`                  | பிழைகள் இல்லாத TypeScript தொகுப்பு (ஆலோசனைக்கான எச்சரிக்கைகள் மட்டும்)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ஆம்                                             |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — எதிர்காலத்தை நோக்கியது; ஏற்கனவே உள்ள பல call site-களுக்கு இன்னும் annotations தேவை                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **ஆலோசனைக்குரியது** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ஆனது `src/app/(dashboard)/**` வரம்புக்குள் மட்டுமே செயல்படுகிறது (#7033) — `typecheck:core`-இன் தேர்ந்தெடுக்கப்பட்ட 27-கோப்பு allowlist-இல் எந்த dashboard TSX-களும் இல்லை; மேலும் `next build` அவற்றின் type check-ஐ ஒருபோதும் செய்யாது (`next.config.mjs` ஆனது `ignoreBuildErrors: true` என அமைக்கிறது). எனவே அங்குள்ள orphaned-identifier regression-கள் (#6625/#6909) CI-க்குத் தெரியாமல் போயின. உறைந்த, ஒவ்வொரு கோப்பு/TS-code எண்ணிக்கை அடிப்படையுடனும் (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`-இல் உள்ள அதே stale-enforcement முறையைப் போல) வேறுபாடுகளை ஒப்பிடுகிறது — baseline செய்யப்பட்ட எண்ணிக்கையைத் தாண்டிய **புதிய** பிழைகள் மட்டுமே gate-ஐத் தோல்வியடையச் செய்யும்; ஏற்கனவே இருந்த பிழை சரிசெய்யப்பட்டால் `--update` மூலம் எண்ணிக்கையை ratchet down செய்யலாம்.                                                                                                                                                                                                                                                                                                       | ஆம்                                             |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) முழுவதும் செய்யப்படும் production type check; `typecheck:core`-இன் 27-கோப்பு allowlist மற்றும் dashboard gate ஆகியவை உள்ளடக்காத பகுதிகள் இதில் அடங்கும். `config/quality/build-typecheck-baseline.json` உடன் வேறுபாடுகளை ஒப்பிடுகிறது; புதிய அல்லது உயர்த்தப்பட்ட per-(file, code) எண்ணிக்கை தோல்வியை ஏற்படுத்தும், குறைந்த எண்ணிக்கை இருந்தால் ratchet செய்யுமாறு கேட்கும். புதிய அல்லது உயர்த்தப்பட்ட pair ஒன்றை run கொண்டிருக்கும்போது `--update` மறுக்கப்படும்; `--force-regressions` வழங்கப்படாமல் இருந்தால் அதுவும் மறுக்கப்படும், மேலும் புதிதாக அமைதியாக்கப்பட்ட கோப்பை `--force-nocheck` வழங்காமல் மறுக்கும். எனவே green நிலையைப் பெற baseline-ஐ விரிவுபடுத்துவதும், நிரந்தர silence வழங்குவதும் இரண்டு தனித்தனி திட்டமிட்ட செயல்களாகும். வெறும் `--force` நிராகரிக்கப்படும். `@ts-nocheck` பயன்படுத்தும் கோப்பில் எந்த diagnostics-மும் தெரிவிக்கப்படாது; இல்லையெனில் அது ஒவ்வொரு gate-க்கும் தெரியாமல் போய்விடும் என்பதால், build scope-ஐ `config/quality/ts-nocheck-baseline.json`-க்கு எதிராகவும் scan செய்கிறது. | ஆம்                                             |

#### இரண்டு typecheck நிரல்கள் வேறுபட்ட பதில்களை வழங்குகின்றன

`typecheck:core` மற்றும் `check:build-typecheck` ஆகியவை வெவ்வேறு options-களின் கீழ்
வெவ்வேறு programs-ஐ compile செய்கின்றன; அதனால் ஒரே கோப்பு ஒன்றில் பிழையின்றியும்
மற்றொன்றில் பல பிழைகளுடனும் இருக்கலாம்.

`tsconfig.build.json` ஆனது `"strict": false` என அமைக்கிறது; எனவே `noImplicitAny`
முடக்கப்பட்டுள்ளது. Core config ஆனது கடுமையான options-களுடன் தேர்ந்தெடுக்கப்பட்ட
27-கோப்பு allowlist-ஐ compile செய்து, ஒவ்வொரு entry-யின் import graph-ஐப்
பின்தொடர்கிறது; ஆகவே build program-இல் ஒருபோதும் தோன்றாத கோப்புகளும் அங்கே
சரிபார்க்கப்படுகின்றன.

ஒரு கோப்பு typed ஆக உள்ளதா என்பதை மதிப்பிடும்போது இதன் விளைவு முக்கியமானது:
**`check:build-typecheck`-இன் கீழ் zero diagnostics இருப்பது zero என்பதைக் குறிக்காது**.
26 கோப்புகளிலிருந்து `@ts-nocheck`-ஐ அகற்றியபோது, build program-இல் அவற்றில் 23
பிழையின்றி இருந்தன; அவற்றில் பதினாறு, strict ஒன்றில் சுமார் 120 implicit-any
பிழைகளை வெளிப்படுத்தின. ஒரு கோப்பு clean என்று கூறுவதற்கு முன் இரண்டையும்
சரிபார்க்கவும்.

### Job: `quality-gate`

`lint`-க்குப் பிறகு இயங்குகிறது (அது lint job-இன் ESLint report-ஐப் படிக்கிறது);
unit shards மற்றும் `test-coverage` ஆகியவற்றுடன் இணையாக இயங்குகிறது: coverage-க்காக
இது காத்திருக்காது. தோல்வியுற்றால் merge-ஐத் தடுக்கிறது.

| Script                       | சரிபார்ப்பவை                                                                                                                                                                                         | தடுக்கும்                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | `quality-metrics.json`-ஐ உருவாக்குகிறது (lint job-ன் அறிக்கையிலிருந்து ESLint எச்சரிக்கை/பிழை எண்ணிக்கைகள், OpenAPI மற்றும் i18n UI கவரேஜ்; இந்த job-ல் கவரேஜ் அறிக்கை இல்லை)                        | ஆம் (ratchet-க்கு மேல்நிலை) |
| `quality:ratchet`            | `quality-baseline.json`-இல் உள்ள `coverage.*`-ஐத் தவிர்ந்த ஒவ்வொரு metric-மும் பின்னடைவு அடையவில்லை (`--allow-missing --except coverage.`; ESLint எச்சரிக்கைகள் ≤ baseline)                          | ஆம்                         |
| `check:duplication`          | Code duplication (jscpd@4), `quality-baseline.json`-இல் உள்ள baseline-ஐ மீறவில்லை                                                                                                                    | ஆம்                         |
| `check:complexity`           | கோப்பு-நிலை cyclomatic complexity வரம்பை மீறவில்லை (core ESLint `complexity` + `max-lines-per-function`)                                                                                             | ஆம்                         |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — தனி ESLint pass; CI இரண்டையும் ஒரே `check:complexity-ratchets` படியாக இணைத்து இயக்குகிறது                                                   | ஆம்                         |
| `check:dead-code`            | பயன்படுத்தப்படாத exports / கோப்புகளின் ratchet (knip), baseline-உடன் ஒப்பிடுகையில் பின்னடைவு அடையவில்லை                                                                                              | ஆம்                         |
| `check:compression-budget`   | Compression benchmark budget — ஒவ்வொரு engine-க்குமான token-savings குறைந்தபட்சங்கள் பின்னடைவு அடையக்கூடாது                                                                                          | ஆம்                         |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) பின்னடைவு அடையவில்லை; பெரும்பாலும் `typecheck:noimplicit:core`-ஐ உள்ளடக்குகிறது                                                                              | ஆம்                         |
| `check:codeql-ratchet`       | திறந்த CodeQL alert எண்ணிக்கை பின்னடைவு அடையவில்லை (`gh api` வழியாகப் படிக்கிறது; token இல்லாமல் graceful-skip) — refresh cadence மற்றும் manual trigger: கீழே உள்ள "CodeQL ratchet"-ஐப் பார்க்கவும் | ஆம்                         |
| `check:type-scale-ratchet`   | Kit type scale: 12 px-க்குக் குறைவான sizes மற்றும் `src/`-இல் மட்டும் உள்ள `font-bold` ஆகியவை குறைய மட்டுமே வேண்டும் (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook-லும் உள்ளது    | ஆம்                         |

#### கவரேஜ் ratchet `test-coverage`-ல் இயங்குகிறது

`quality-baseline.json`-இன் `coverage.*` metrics, `quality-gate`-ல் மதிப்பிடப்படுவதில்லை. `test-coverage` job ("கவரேஜ்"), merged report (`coverage/coverage-summary.json`)-ஐ உருவாக்கும் படிக்குப் பிறகு உடனடியாக, அவற்றைத் தானாகவே மதிப்பிடுகிறது:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` என்பது prefix-ஆல் தொடங்கும் பெயருடைய metrics-ஐ வைத்திருக்கும்; `--except <prefix>`
  என்பது மற்ற ஒவ்வொரு metric-ஐயும் வைத்திருக்கும் (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  உடன் collector, கவரேஜ் summary-ஐ மட்டுமே படிக்கும்; வேறு எதையும் படிக்காது: ESLint walk இல்லை,
  lint artifact இல்லை; எனவே `test-coverage`, `lint`-ஐச் சார்ந்திருக்காது.
- `test-coverage`-ல் இயங்குவது strict: இதில் `--allow-missing` இல்லை; எனவே report கொண்டிருக்காத
  baseline-இன் `coverage.*` metric job-ஐத் தோல்வியடையச் செய்யும். எந்த baseline metric-ஐயும் தேர்ந்தெடுக்காத
  filter (prefix-இல் உள்ள typo) பூஜ்ய metrics-உடன் வெற்றியடைவதற்குப் பதிலாக 2-ஐ வெளியேறும் நிலைக் குறியீடாக வழங்கும்.
- baseline-இன் ஒவ்வொரு metric-மும் இரண்டு jobs-ல் சரியாக ஒன்றினால் மதிப்பிடப்படுகிறது;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs`, baseline மற்றும் `ci.yml`-ஐப் படித்து,
  இரண்டு slices ஒன்றோடொன்று overlap ஆகிறதா அல்லது ஏதேனும் metric விடுபட்டுள்ளதா என்பதைச் சரிபார்த்து தோல்வியடையும்.

பிரிப்பதற்கான காரணம்: `quality-gate`, கவரேஜ் summary-ஐப் படிப்பதற்காக முன்பு `test-coverage` முடியும் வரை காத்திருந்தது; இதனால் முழு job-மும் CI critical path-ன் முடிவில் சென்றது. மேலும் அதன் `--allow-missing`, இல்லாத கவரேஜ் report-ஐ கவரேஜ் ratchet skip செய்யப்படுவதாக மாற்றியது. இப்போது deterministic ratchets, unit shards அல்லது கவரேஜ் job எது நடந்தாலும் அதைப் பொறுத்து இயங்குகின்றன. கவரேஜ் பின்னடைவு `test-coverage` job-ஐ ("கவரேஜ்" சரிபார்ப்பு) தோல்வியடையச் செய்யும்; இனி "Quality Ratchet"-ஐ அல்ல.

#### Unit கவரேஜ்: shard ஒன்றுக்கு merged

ஒவ்வொரு `test-unit` shard-மும் தனக்கான raw V8 கவரேஜைச் சேர்க்கிறது; `test-coverage`, அந்த 16 முடிவுகளையும் சேர்த்து முடிவெடுக்கும் report-ஐ உருவாக்குகிறது. ஒவ்வொரு event-லும் (pull request, push, omni-queue candidate, `merge_group`, dispatch):

- ஒவ்வொரு shard-மும் raw V8 கவரேஜுடன் suite-ஐ இயக்கி, அதை seal செய்கிறது (`prepare-v8-coverage.mjs pack`).
  பின்னர் sealed artifact-ஐ ஒரு partial aggregate-ஆகச் சேர்க்கிறது (`prepare-v8-coverage.mjs merge-shard`;
  admission, verification மற்றும் fold ஆகியவற்றுடன் `prepare` பயன்படுத்தும் அதே முறை) மற்றும்
  `coverage-partial-<attempt>-<shard>` என்ற பெயரில் upload செய்கிறது. Partial, தான் சேர்க்கப்பட்ட sealed raw
  manifest-ஐ (`pack-manifest.json`, byte for byte) கொண்டிருக்கும். வெற்றிகரமான shard வேறு எதையும்
  upload செய்யாது; தோல்வியடைந்த shard தனது raw கோப்புகளை `failed-unit-coverage-<attempt>-<shard>` ஆக
  upload செய்தாலும் சரியே;
- `test-coverage`, ஒவ்வொரு shard-க்குமான producer-ஐ `select-v8-coverage.mjs <receipt> 16
partial` மூலம் தேர்ந்தெடுக்கிறது (அந்த shard-ன் சமீபத்திய attempt, successful, அதன் packaging, merge மற்றும் upload
  படிகள் முடிந்துள்ளன: raw artifacts பின்பற்றிய விதி, அதன் சொந்த receipt policy
  `v8-shard-partial-provenance-v1`-ன் கீழ்), அந்த 16 partial-களை artifact id மூலம் download செய்து,
  அவற்றைச் சேர்க்கிறது (`prepare-v8-coverage.mjs combine`), பின்னர் மேலே குறிப்பிடப்பட்ட thresholds மற்றும்
  கவரேஜ் ratchet-உடன் c8 report-ஐ render செய்கிறது.

இது தோல்வியைத் தடுக்கிறது. `combine`, ஒரு partial காணாமல் போனால், அது வேறொரு முயற்சி, run அல்லது candidate-ஐச் சேர்ந்ததாக இருந்தால், அது மாற்றப்பட்டிருந்தால் (அதன் packed அல்லது raw hash மாற்றப்பட்டிருந்தால்), அது partial-ன் பெயரில் உள்ள raw artifact ஆக இருந்தால், receipt தேர்ந்தெடுத்த partial ஆக இல்லாவிட்டால், மற்ற partial்களிலிருந்து வேறுபட்ட checkout root-ன் கீழ் merge செய்யப்பட்டிருந்தால், அல்லது தன்னுள் கொண்டிருக்கும் sealed manifest-ஐத் தவிர வேறு raw inputs, bytes அல்லது candidate sources இருப்பதாகக் குறிப்பிட்டால், c8 இயங்குவதற்கு முன்பே job-ஐ நிறுத்துகிறது. `prepare` மற்றும் `merge-shard`, raw artifact-ன் பெயரில் உள்ள partial-ஐ நிராகரிக்கின்றன; எதிர்பார்க்கப்படும் ஒவ்வொரு shard-மும் instrumented coverage-ஐக் கொண்டுவர வேண்டும். Sealed manifest-க்கு எதிரான சரிபார்ப்பு declarative ஆகும்: partial-மும் அது கொண்டுவரும் manifest-மும் ஒன்றுடன் ஒன்று ஒத்துப்போகின்றன என்பதை இது நிரூபிக்கிறது; அந்த raw files-இலிருந்து partial உருவாக்கப்பட்டதா என்பதை நிரூபிக்காது. ஆகவே, matching manifest-உடன் மீண்டும் forge செய்து seal செய்யப்பட்ட partial கடந்து செல்லும்; முன்பு forged raw artifact கடந்து சென்றதைப் போலவே. `tests/unit/build/v8-shard-partials.test.mjs` மற்றும்
`tests/unit/build/v8-partial-selection.test.mjs` இந்த நிராகரிப்புகளை உறுதிப்படுத்துகின்றன;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow-ஐ உறுதிப்படுத்தி, அதன் படிகளை end to end இயக்குகிறது.

உண்மையான runs-ல் (46251359087 மற்றும் 46277472990) அளந்தபோது: ஒரு partial 25–29 MB அளவுடையது; அதே shard-ன் raw artifact 2.6–2.8 GB அளவுடையதாக இருந்தது. ஒரு shard 40–70 s கூடுதலாக இயங்குகிறது: `merge-shard` 55–90 s எடுத்தது; அது மாற்றிய raw upload 15–26 s எடுத்தது. Merge உட்பட அளந்ததில் மிக மெதுவான shard 27.8 நிமிடங்கள் எடுத்தது; `test-unit`-ன் ஒவ்வொரு event-க்குமான 35 நிமிட வரம்புக்குள் சுமார் 7 நிமிடங்கள் மீதமிருந்தன. Merge step-க்கு இரண்டு ceilings உள்ளன; ஆகவே hung merge step-ஐத் தோல்வியடையச் செய்தாலும் shard அதன் raw files-ஐத் தொடர்ந்து வைத்திருக்கும்: job-ன் shell-க்குள் command `timeout --kill-after=30s 300`-ன் கீழ் இயங்குகிறது; step-ன் 6-minute `timeout-minutes`, runner agent-ன் backstop ஆகத் தொடர்கிறது. Shard 3 of candidate b156 hung ஆனபோது agent-ன் ceiling மட்டும் செயல்படவில்லை (job 142010779551, job limit-ஆன 30 நிமிடங்கள் கழித்து cancel செய்யப்பட்டது). அதன் heap ஒவ்வொரு V8 isolate-க்கும் 2048 MB: main thread மற்றும் அதிகபட்சம் 4 verification threads, runner-ன் 16 GB வரம்புக்குள் உள்ளன; ஒவ்வொன்றுக்கும் 8192 MB அனுமதித்தால் மொத்தம் 40 GB ஆகும். நேரம் `test-coverage`-ல் மீண்டும் கிடைக்கிறது: அது raw artifacts-ஐ இனி download செய்வதில்லை (126–259 s; 21.8 GB-க்கு பதிலாக 211 MB partials), முதலில் runner disk-ஐ இனி காலி செய்வதில்லை (52–147 s; அந்த step இயங்குவதற்கு முன் hosted runner-ல் 87 GB காலியாக இருந்தது), மேலும் raw fold-ஐ இனி இயக்குவதில்லை; முன்பு Merge + report + gate 711–764 s எடுத்தன; `combine` 26–29 s எடுத்தது.

**எண்களில் ஒரு மாற்றம்.** ஒவ்வொரு function-ன் ஒவ்வொரு offset-லுமுள்ள execution count-இல், per-shard fold ஒவ்வொரு raw input-ன் full fold-உடனும் ஒத்துப்போகிறது (அந்த run-ல் ஒப்பிடப்பட்ட 87,079 functions-இல், வேறுபட்ட count கொண்டது எதுவுமில்லை); statements, lines மற்றும் functions ஆகியவற்றிலும் அதேபோல், அவை ஒரே மாதிரியாக இருந்தன. ஆனால் அருகருகிலுள்ள ranges எவ்வாறு nested ஆகின்றன என்பதில் அது ஒத்துப்போவதில்லை: merge library, ஒவ்வொரு step-லும் ஒரே count கொண்ட அருகருகிலுள்ள ranges-ஐ இணைக்கிறது; ஆகவே samples சந்திக்கும் வரிசையைப் பொறுத்து nesting அமைகிறது; c8 ஒவ்வொரு range-க்கும் ஒரு branch-ஐக் கணக்கிடுகிறது. அந்த run-ல் per-shard fold 1,360 அதிக covered branches-ஐயும், மொத்தம் 1,359 அதிக branches-ஐயும் கணக்கிட்டது: 84.86% ஆனது 84.93% ஆக மாறியது (+0.07 point). இது noise அல்ல; method-ன் ஒருமுறை நிகழும் shift: 159 raw files-ன் sample-ல், அதே inputs-ஐ full fold-ல் மறுவரிசைப்படுத்தியபோது branch count அதிகபட்சம் 10,838-ல் 5 அளவுக்கு மட்டுமே மாறியது. Coverage ratchet இதனால் நகராது: `coverage.branches` (baseline 65.08, direction up) குறைவு ஏற்பட்டால் மட்டுமே தோல்வியடையும்; `_policy.requireTighten` `false` (the velocity phase) ஆக இருக்கும் நிலையில் `--require-tighten` advisory மட்டுமே. Baseline release மூலம் மீண்டும் அளவிடப்படுகிறது; இந்த மாற்றத்தால் அல்ல.

**மாற்றம் எவ்வாறு தீர்மானிக்கப்பட்டது.** மாற்றம் செய்யப்படும் வரை, pull requests-ல் per-shard merge full fold-க்கு அருகில் shadow நிலையில் இயங்கியது; `scripts/ci/compare-v8-coverage-shadow.mjs` இரண்டையும் ஒப்பிட்டது (artifact `coverage-shadow-compare`, 14 நாட்கள் வைத்திருக்கப்பட்டது). அதன் `acceptable`, branch totals அளந்த order noise-க்குள் (reference-ன் 0.05%) இருக்க வேண்டும் என்றும் கோரியது; மேலே கூறிய nesting difference, கட்டமைப்பிலேயே அந்த வரம்பை மீறுகிறது. ஆகவே மாற்றத்திற்கான criterion `equivalent`: அதே inputs, scripts, functions மற்றும் source maps; ஒவ்வொரு offset-லுமுள்ள அதே count; மேலும் statements, lines மற்றும் functions ஒரே மாதிரி. Full fold
(`prepare`; kind குறிப்பிடப்படாதபோது `select-v8-coverage.mjs` இன்னும் இதையே வழங்குகிறது) மற்றும் comparison local பயன்பாட்டுக்காகத் தொடர்கின்றன: அதே sealed raw artifacts-ஐ இரு முறைகளிலும் fold செய்து compare செய்யலாம்.

**அறியப்பட்ட வரம்பு.** ஒரு partial எந்த transform evidence-ஐயும் கொண்டிருக்காது; ஆகவே ஒரு source-ன் ஒரு shard layout-ஐ மற்றொன்றின் மீது `combine` project செய்ய முடியாது: வேறுபட்ட checkout roots-ன் கீழ் merge செய்யப்பட்ட partials-ஐ அது தொடக்கத்திலேயே நிராகரிக்கிறது (`partial-checkout-roots-differ`). Hosted runners ஒரே path-ன் கீழ் checkout செய்கின்றன; ஆகவே அங்குள்ள shards ஒருபோதும் வேறுபடாது. Pull request-ன் test shards-ஐ self-hosted slots-க்கு அனுப்பும் repository variable (2026-10-28 முதல் off), அவற்றை வேறுபட்ட paths-ன் கீழ் இயக்குகிறது: அதை on செய்தால், partials அந்த evidence-ஐக் கொண்டிருக்கும் வரை, அத்தகைய ஒவ்வொரு pull request-ன் Coverage job-மும் அந்த நிராகரிப்பால் தோல்வியடையும் (`docs/ops/RUNNER_BOX.md`).

Execution counts-ஐ மாற்றும் என்று அறியப்பட்ட ஒரு case உள்ளது: function-level sample (block detail இல்லாதது), ஆனால் count-ஐக் கொண்டது. Block detail இல்லாத functions ஒருபோதும் இயங்காதபோது மட்டுமே V8 அவற்றை report செய்கிறது; 171 ஆயிரம் உண்மையான function samples-ல் count கொண்டது எதுவும் தோன்றவில்லை. Incremental merge, இத்தகைய முதல் இரண்டு samples-ன் count-ஐ வைத்திருக்கும்; ஆகவே எந்த samples முதலில் சந்திக்கின்றன என்பதைப் பொறுத்து result மாறும்.

### Job: `quality-extended`

Job-level `continue-on-error` இல்லாத mixed job: `--ratchet`-ஐ அனுப்பும் ஒரு step, `quality-baseline.json`-க்கு எதிரான measured regression ஏற்பட்டால் job-ஐத் தோல்வியடையச் செய்கிறது. `check:circular-deps` மற்றும் scanner install step மட்டுமே advisory ஆகும் (step-level `continue-on-error: true`). External scanners, `gh release download` மூலம் install செய்யப்படுகின்றன; gitleaks இல்லாதபோது `check:secrets` தானாக skip ஆகிறது (exit 0); measurement இல்லாதபோது `check:vuln-ratchet`, `check:workflows` மற்றும் `check:openapi-breaking` தோல்வியைத் தடுக்கின்றன.

| Script                   | சரிபார்ப்பது                                                                                                                                                                                                                                  | தடுப்பது                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:circular-deps`    | சுழற்சி சார்புகள் எதுவும் இல்லை (dpdm)                                                                                                                                                                                                        | **ஆலோசனைக்குரியது**                                 |
| `check:bundle-size`      | Bundle அளவு வரம்பை மீறாது; அளவிட முடியாத அளவும் தோல்வியடையும்                                                                                                                                                                                 | **--ratchet உடன் தடுக்கும்**                        |
| `check:secrets`          | ரகசிய ஸ்கேனிங் (gitleaks) — binary இல்லையெனில் தவிர்க்கப்படும்                                                                                                                                                                                | **--ratchet உடன் தடுக்கும்**                        |
| `check:vuln-ratchet`     | சார்பு பாதிப்புகள் (osv-scanner) பின்னடைவு அடையாது — அளவிடப்படாதிருந்தால் `--ratchet` INCOMPLETE ஆகத் தோல்வியடையும் (வெளியேறும் நிலை 2)                                                                                                       | **--ratchet உடன் தடுக்கும்**                        |
| `check:workflows`        | Workflow lint (actionlint + zizmor); ஸ்கேனர்கள் இல்லாதது/பழுதடைந்தது, தவறான அறிக்கைகள் அல்லது ratchet அடிப்படை இல்லாதது INCOMPLETE ஆகத் தோல்வியடையும். சரியான கண்டறிதல்கள் தேர்ந்தெடுக்கப்பட்ட strict/advisory/ratchet கொள்கையைப் பின்பற்றும் | செயல்படுத்தல் தேவை; CI இல் zizmor ratchet தடுக்கும் |
| `check:openapi-breaking` | pin செய்யப்பட்ட event commits-க்கு எதிரான பொது API ஒப்பந்தம் (PR merge-base, push-க்கு முந்தைய commit, merge-group base; scheduled/manual checkout-இல் முதல் parent); தேவையான அளவீடு தோல்வியைத் தடுக்கிறது                                    | **--ratchet உடன் தடுக்கும்**                        |

### Job: `docs-sync-strict`

`main` அல்லது `release/**` கிளைகளுக்கான அனுமதிக்கப்பட்ட PR-களில் docs அல்லது code மாற்றங்களுக்கு இயங்கும். தோல்வியுற்றால் merge-ஐத் தடுக்கும்.
`quality.yml` இல் உள்ள `docs-gates` job, அந்த மாற்றங்களுக்கு `check:docs-all` ஐயும் இயக்கும்.

| Script                         | சரிபார்ப்பது                                                                                                                                                                           | தடுப்பது                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | கீழே உள்ள 6 துணை-gates-ஐ வரிசையாக இயக்கும் meta-gate                                                                                                                                   | ஆம்                           |
| ↳ `check:docs-sync`            | CHANGELOG மற்றும் OpenAPI பதிப்பு ஒத்திசைவு, PR root-ஐத் திருத்தும்போது strict `llm.txt` mirrors, மேலும் release mode-இல் முழு mirror சரிபார்ப்புகள்                                   | ஆம்                           |
| ↳ `check:docs-counts`          | உரையில் உள்ள எண்ணிக்கைகள் (provider எண்ணிக்கை, migration எண்ணிக்கை போன்றவை). இரண்டு modes: feature PR-களில் `pr`, பிற இடங்களில் `release` — கீழே உள்ள "Derived values" ஐப் பார்க்கவும் | ஆம்                           |
| ↳ `check:env-doc-sync`         | `.env.example` இல் உள்ள ஒவ்வொரு env var-மும் docs table-இல் ஆவணப்படுத்தப்பட்டிருக்க வேண்டும்; அதற்கு மாறாகவும் இருக்க வேண்டும்                                                         | ஆம்                           |
| ↳ `check:deprecated-versions`  | OmniRoute-க்கு வெளிப்படையாகக் குறிப்பிடப்பட்ட பதிப்புகளைக் குறிக்கும் (3.6.x மற்றும் அதற்கு முந்தையவை). தேதிகளைப் புறக்கணிக்கும்.                                                      | `--strict` உடன் மட்டுமே       |
| ↳ `check:doc-links`            | docs இல் உள்ள உள் markdown links உண்மையான கோப்புகளுக்குத் தீர்க்கப்படுகின்றன (`[text]`/`(path)` வடிவம்)                                                                                | ஆம்                           |
| ↳ `check:fabricated-docs`      | docs-ல் குறிப்பிடப்பட்ட routes, env vars, CLI commands, hook names மற்றும் file paths codebase-இல் உள்ளன. `--strict` மூலம் hard gate; flag இல்லாமல் soft-fail.                         | CI இல் `--strict` வழியாக ஆம்) |
| `check:cli-i18n`               | CLI `t()` keys `bin/cli/locales/en.json` இல் உள்ளன (இரு modes-லும்); release mode-இல் மட்டும் `en.json` உடன் pt-BR / zh-CN / zh-TW சமநிலை                                              | ஆம்                           |
| `check:openapi-coverage`       | OpenAPI spec, உண்மையான routes-களில் ratchet செய்யப்பட்ட குறைந்தபட்ச அளவையாவது உள்ளடக்கியுள்ளது                                                                                         | ஆம்                           |
| `check:openapi-security-tiers` | `openapi.yaml` இல் உள்ள Security tier annotations, `routeGuard.ts` classifications உடன் ஒத்துப்போகின்றன                                                                                | **ஆலோசனைக்குரியது**           |
| `check:openapi-routes`         | `openapi.yaml` இல் உள்ள ஒவ்வொரு path-உம் உண்மையான `route.ts` க்கு தீர்க்கப்படுகிறது (anti-hallucination)                                                                               | ஆம்                           |
| `check:docs-symbols`           | `docs/**/*.md` இல் உள்ள ஒவ்வொரு `/api/...` reference-உம் உண்மையான `route.ts` க்கு தீர்க்கப்படுகிறது (anti-hallucination)                                                               | ஆம்                           |
| `i18n translation drift`       | `docs/i18n/**` mirrors மற்றும் `.i18n-state.json` — PR-களில் ஆலோசனைக்குரியது (translation wave மூலம் mirrors புதுப்பிக்கப்படும்), push மற்றும் nightly-இல் strict                      | PR-களில் **ஆலோசனைக்குரியது**  |

#### Translation mirrors பெறப்பட்ட கோப்புகள் (PR mode மற்றும் release mode)

மொழிபெயர்ப்பு அலை (`docs/i18n-*` / `chore/i18n-*`, திட்டமிடப்பட்ட
`i18n-mirror-refresh.yml` உட்பட) மற்றும் வெளியீட்டு புதுப்பிப்பு, மொழிபெயர்க்கப்பட்ட
மிரர்களையும் `.i18n-state.json`-ஐயும் மீண்டும் எழுதுகின்றன. மூல
`llm.txt`-ஐ மாற்றும் அம்ச PR-கள் அதன் இயந்திர நகல்களையும் commit செய்கின்றன. மிரர் கேட்கள்
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, பின்னர் Actions நிகழ்வு என்ற வரிசையில்
` scripts/check/lib/gateMode.mjs` மூலம் தங்கள் mode-ஐத் தீர்மானிக்கின்றன. உள்ளக இயக்கங்கள் இயல்பாக
`release` ஆகும்.

- `check:docs-sync` ஒவ்வொரு சரிபார்ப்பையும் release mode-ல் இயக்குகிறது. PR mode, package.json/OpenAPI
  பதிப்புகள், மூல CHANGELOG தலைப்புகள் மற்றும் superseded ஆவணங்களைச் சரிபார்க்கிறது. `config/quality/derived-paths/*.json`-ல்
  மொழிபெயர்ப்பு எழுத்தாளராக அறிவிக்கப்பட்ட head கிளை, இரு மிரர் சரிபார்ப்புகளையும் கடுமையாக இயக்குகிறது. `llm.txt` அல்லது
  அதன் நகல்களைத் திருத்தும் PR, கடுமையான `llm.txt` சரிபார்ப்பை இயக்குகிறது; மொழிபெயர்க்கப்பட்ட CHANGELOG
  மிரர்களைத் திருத்தும் PR, கடுமையான CHANGELOG சரிபார்ப்பை இயக்குகிறது. இரு ஆவண jobs-உம் diff base-ஆக
  Actions PR merge commit-இன் முதல் parent-ஐப் பயன்படுத்துகின்றன. PR ஒன்று மூல `llm.txt`-ஐ மாற்றும்போது,
  `node scripts/i18n/sync-llm-mirrors.mjs`-ஐ இயக்கி, அதன் வெளியீட்டை மூல மாற்றத்துடன் commit செய்யவும். பிற
  PR-களுக்கு, ஒவ்வொரு மிரரும் இருந்தால், அதன் `---` பிரிப்பானைத் தக்கவைத்து, மூல body-யையோ அல்லது பெரும்பாலான
  மிரர்கள் பகிரும் body-யையோ கொண்டிருந்தால், consistency check அடிப்படையிலிருந்து வந்த `llm.txt` drift-ஐப் பொறுத்துக்கொள்கிறது.
- `check:pr-derived-paths`, மூல `llm.txt` மாற்றத்துடன் இந்த இயந்திர நகல்களை அனுமதிக்கிறது; commit செய்யப்பட்ட நகல்கள்,
  locale தலைப்புகள் உட்பட, base பதிப்புகளிலிருந்து copier உருவாக்கும் வெளியீட்டுடன் பொருந்த வேண்டும். பிற
  மொழிபெயர்ப்புகள் ஏற்கனவே உள்ள derived-family விதிகளைப் பின்பற்றுகின்றன.
- pre-commit hook, சாதாரண உள்ளக இயக்கம் release mode-க்கு இயல்பாக மாறுவதால், `check-docs-sync.mjs --mode=pr`-ஐ இயக்குகிறது;
  அங்கு base-இலிருந்து பெறப்பட்ட பழைய மிரர், மொழிபெயர்ப்பு அலை இயங்கும் வரை ஒவ்வொரு அடுத்த commit-ஐயும் தடுத்துவிடும்.
  Husky hook மூலம் இயக்கப்படும் mode-aware gate எதற்கும் இதே விதி பொருந்தும்; hook `--mode=pr`-ஐ அனுப்புகிறது,
  release-mode இயக்கங்கள் கடுமையான தீர்ப்பை வழங்குகின்றன.
- மிரர்-உள்ளடக்க unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode ஒவ்வொரு locale-ஐயும் உறுதிப்படுத்துகிறது. PR mode, `.i18n-state.json`-ன்
  படி ஆங்கில மூலத்துடன் தற்போதைய நிலையில் உள்ள மிரர்களை மட்டும் உறுதிப்படுத்துகிறது (முழு-கோப்பு hash, அல்லது test
  pin செய்யும் section-ன் பதிவு செய்யப்பட்ட section hash) மற்றும் பழையவற்றை ஒரு காரணத்துடன் தவிர்க்கிறது.
  `target_hash` provenance சரிபார்ப்புகள் இரு mode-களிலும் ஒவ்வொரு locale-க்கும் இயங்குகின்றன. Freshness என்பது ஒவ்வொரு `## `
  section-க்கும் தனித்தனியாகும்; unit `run-translation.mjs` hash செய்கிறது. நீண்ட section ஒன்று (இந்தக் கோப்பின் gate
  inventory அதில் சுமார் பாதியாகும்) இருந்தால், அதில் செய்யப்படும் எந்தத் திருத்தமும் அந்த மிரர்களை பழையதாக்கும்; அடுத்த
  அலை வரும் வரை அவற்றின் PR-mode assertions தவிர்க்கப்படும். ஆங்கில மூலத்தில் இனி இல்லாத anchor ஒன்று இருந்தால்,
  முழு-கோப்பு ஒப்பீட்டுக்குத் fallback ஆகிறது.
- `i18n translation drift` — PR-களில் advisory ஆகவும், push, nightly மற்றும் release cut-ல் strict ஆகவும் இருக்கும்;
  எனவே பழைய மிரர் ஒன்று release-ல் ship ஆகாது.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` ஆகவும் export செய்யப்படுகிறது; `--dry-run` உடன்)
தங்கள் மூலத்தை மாற்றும் PR-ல் `llm.txt` மிரர்களை மீண்டும் எழுதுகிறது. வெளியீட்டு புதுப்பிப்பு,
மொழிபெயர்ப்பு அலை மற்றும் திட்டமிடப்பட்ட `i18n-mirror-refresh.yml` ஆகியவையும் இதை இயக்குகின்றன. திட்டமிடப்பட்ட
புதுப்பிப்பு, dry run மூலம் பெறப்பட்ட drift-ஐக் கண்டறிந்து, `check:docs-all`-க்கு முன் நகல்களை sync செய்கிறது.

`docs/diagrams/`-ன் கீழுள்ள பன்னிரண்டு README SVG-கள் உருவாக்கப்பட்டவை
(`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` அவற்றை அனைத்தையும் மீண்டும் உருவாக்குகிறது).
ஒவ்வொன்றுக்கும் byte-compare unit test ஒன்று உள்ளது (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`); release mode-ல்
commit செய்யப்பட்ட கோப்பு பழையதாக இருந்தால் அது தோல்வியடையும். PR-ல், `check:generated-artifacts` PR திருத்தும் SVG-ஐ மதிப்பிடுகிறது;
base-இன் drift வெளியீட்டு புதுப்பிப்புக்காக விடப்படுகிறது ([Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)-ஐப் பார்க்கவும்) — மேலும்
`check:docs-counts`, canonical எண்களை அவற்றின் `<text>` nodes-லிருந்து வாசிக்கிறது — அதனால்தான்
outlining படி outline செய்யப்பட்ட ஒவ்வொரு string-ஐயும் invisible `<text>` ஆகக் கோப்பில் வைத்திருக்கிறது. SVG canonical-numbers check,
`SVG_DIAGRAM_FILES`-ல் பட்டியலிடப்பட்ட கோப்புகளை வாசிக்கிறது (`scripts/check/check-docs-counts-sync.mjs`):
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, மேலும் `public/images/tier-flow-dark.svg` மற்றும் `tier-flow-light.svg`; `free-forever`,
catalog-entry, recurring-pool மற்றும் scoring-factors claims ஆகியவையும்
`promise-pillars.svg`, `free-tier-budget.svg` மற்றும் `strategies-grid.svg`-ஐ வாசிக்கின்றன. இந்த
generators வரையும் எண்ணிக்கைகள் (provider total, MCP tools, routing strategies, free-forever providers, …)
facts snapshot `docs/reference/derived-facts.json`-லிருந்து `scripts/docs/readmeFacts.mjs` வழியாக வருகின்றன;
literals-லிருந்து அல்ல. ஆகவே எந்தக் கிளையிலும் ஒரு diagram-ஐ மீண்டும் உருவாக்கினால் commit செய்யப்பட்ட கோப்பு
மீண்டும் கிடைக்கும். `free-tier-budget.svg`, இதே snapshot-லிருந்து (`code.freeTierBudget`, facts probe பதிவு செய்யும்
catalog summary) அதன் rows-ஐ வரைகிறது; எனவே `FREE_MODEL_BUDGETS`-ல் செய்யப்படும் மாற்றம் CI-ஐ சிவப்பாக்காமல்
அடுத்த புதுப்பிப்பில் card-ஐ அடையும்.

### Derived values: `pr` மற்றும் `release` gate modes

ஒரு feature PR, அதன் base-ன் நிலையைக் சார்ந்த எந்த மதிப்பையும் எழுதாது: provider, migration,
MCP-tool மற்றும் strategy counts, README SVG numbers, facts snapshot. இவை அனைத்தையும் ஒரு படி மீண்டும் கணக்கிடுகிறது;
release மற்றும் nightly derived-refresh PR இயக்கும் `npm run release:refresh-derived`. ஆகவே **release-களுக்கு இடையில் base,
live code-க்குப் பின்னால் இருப்பது திட்டமிட்டதே**; sibling ஒன்று provider-ஐச் சேர்த்த பிறகு, tree-ஐ live code-உடன்
ஒப்பிடும் gate அல்லது test ஒவ்வொரு PR-லும் தோல்வியடையும். எனவே derived values-ஐ மதிப்பிடும் gate-கள்,
`scripts/check/lib/gateMode.mjs` மூலம் (முதல் பொருத்தமே வெல்லும்) தீர்மானிக்கப்படும் இரண்டு mode-களில் ஒன்றில் இயங்குகின்றன:

1. கட்டளை வரியில் `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` சூழல் மாறி (`pr` அல்லது `release`);
3. GitHub Actions நிகழ்விலிருந்து தானாக: `release/v*` அல்லாத head கொண்ட `pull_request`,
   `merge_group`, அல்லது `omni-queue/**`-க்கு push → `pr`; மற்ற அனைத்தும் (push, schedule,
   dispatch, release PR `release/v* → main`, எந்த உள்ளூர் இயக்கமும்) → `release`.

ஒவ்வொரு mode-லும் `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) எதில் தோல்வியடைகிறது:

| Mode      | தோல்வியடைவது                                                                                                                                                                                                                                                                                                                                                                                                      | live facts தேவை |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `release` | ஒவ்வொரு சரிபார்ப்பும், tree-லிருந்து சேகரிக்கப்பட்ட facts-க்கு எதிரான கடுமையான சமத்துவச் சரிபார்ப்பு (gate எப்போதும் கொண்டிருந்த நடத்தை): காலாவதியான count, version, coverage floor அல்லது SVG number ஆகியவை STRICT drift ஆகும்                                                                                                                                                                                   | ஆம்             |
| `pr`      | மாற்றம் செய்தவை மட்டுமே, அதே claim extractors-ஐப் பயன்படுத்தி PR base-க்கு எதிராக diff செய்யப்படும்: (1) அந்த check மற்றும் file-க்கு base-ல் இல்லாத managed value (`PR edited a managed number — restore the line to the base text`); (2) base கொண்டிருந்த required claim-ஐ head இழந்தது. facts தேவையில்லாத content invariants release mode போலவே இயங்கும்; release-only checks பட்டியலிடப்பட்டு தவிர்க்கப்படும் | இல்லை           |

Agent-instruction கோப்புகள் எந்த derived count-ஐயும் கொண்டிருக்காது: `AGENTS.md`, `llm.txt` (மற்றும் அதன்
`docs/i18n/*/llm.txt` பிரதிகள்), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` மற்றும் ஒவ்வொரு `skills/*/SKILL.md`-ம் source-ஐ
(உதாரணமாக `src/shared/constants/routingStrategies.ts`-ல் உள்ள `ROUTING_STRATEGY_VALUES`) சுட்டிக்காட்டி,
அதற்குப் பதிலாக `npm run facts`-ஐக் குறிப்பிடுகின்றன. "No derived counts (agent-instruction file …)" என்ற invariant,
இரு mode-களிலும் அங்குள்ள count-ல் (providers, migrations, MCP tools மற்றும் scopes, routing strategies,
scoring factors, mode packs) தோல்வியடையும்; ஆகவே release refresh எந்த instruction file-ஐயும் மீண்டும் எழுத வேண்டியதில்லை.

`pr` mode-ல் writer branches managed values-ஐத் திருத்தலாம்: `chore/derived-*` (nightly refresh
PR), `release/v*`, மற்றும் translation waves `docs/i18n-*` மற்றும் `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) மீண்டும் மதிப்பிடப்படாது: gate ஏற்கனவே ஒவ்வொரு PR-ஐயும் தனித்தனியாக மதிப்பிட்டிருக்கும்
என்பதால், அவை PR-களைத் தொகுக்கின்றன.

Exit codes: `0` clean · `1` STRICT drift (அல்லது `--strict` உடன் soft drift) அல்லது managed-value
violation · `2` infrastructure — code facts சேகரிக்க முடியவில்லை (tsx probe தோல்வியடைந்தது அல்லது
timeout ஆனது; timeout `OMNIROUTE_FACTS_TIMEOUT_MS`, இயல்புநிலை 600000 ms) அல்லது CI-ல் PR diff
base-ஐ resolve செய்ய முடியவில்லை. Exit 2 ஒருபோதும் documentation divergence அல்ல: job-ஐ
மீண்டும் இயக்கவும் அல்லது environment-ஐச் சரிசெய்யவும்.

ஒவ்வொரு mode இயங்கும் இடங்கள்:

| எங்கே                                                                                                        | முறை                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| அம்ச PR — `ci.yml` வேலை `docs-sync-strict`, `quality.yml` படி "Docs accuracy"                                | `pr` (தானியங்கி); வேலை base-ஐ `BASE_SHA` ஆக வழங்கி, `fetch-depth: 2` உடன் checkout செய்கிறது                                                                                                                               |
| `merge_group`, `omni-queue/**` வேட்பாளர்கள், merge train-ன் முழு gate பட்டியல்                               | `pr`                                                                                                                                                                                                                       |
| Release PR (`release/v* → main`), push-கள், திட்டமிடப்பட்ட மற்றும் கைமுறை இயக்கங்கள்                         | `release`                                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                 | HARD உருப்படிகள் `OMNIROUTE_GATE_MODE=pr` ("base-ஐ உடைத்ததா?") உடன் இயங்கும்; DRIFT உருப்படியான `derived-refresh`, `npm run release:refresh-derived -- --check` ஐ இயக்கும் (strict view, ஒருபோதும் base-red-ஐத் திறக்காது) |
| Release (`/generate-release` கட்டங்கள் 0a மற்றும் 1; skill wiring என்பது தனி உரிமையாளர்-அங்கீகரித்த மாற்றம்) | `npm run release:refresh-derived` derived கோப்புகளை எழுதும்; வெளியீட்டு PR-ன் சொந்த checks பின்னர் `release` முறையில் இயங்கும்                                                                                             |
| `nightly-derived-refresh.yml` (தினசரி, உயர்ந்த `release/vX.Y.Z`, release-freeze இன் கீழ் தவிர்க்கப்படும்)    | `npm run release:refresh-derived -- --profile=nightly`; diff இருந்தால் `chore/derived-refresh` இலிருந்து ONE PR-ஐத் திறந்த நிலையில் வைத்திருக்கும்; ஒருபோதும் merge செய்யாது                                               |

இதன் பின்னால் உள்ள கட்டளைகள்:

- `npm run facts` ஒவ்வொரு derived எண்ணையும் JSON ஆக அச்சிடுகிறது (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ஒரு மதிப்பை அச்சிடுகிறது, `--snapshot` live tree-க்கு பதிலாக
  commit செய்யப்பட்ட snapshot-ஐப் படிக்கிறது. facts சேகரிக்க முடியாதபோது வெளியேறும் குறியீடு 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) derived
  கோப்புகளை ஒரே pass-ல், பின்வரும் வரிசையில் மீண்டும் கணக்கிடுகிறது (`--only=` க்கான step id-கள்): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate-ன் rewrite plan-ஐ docs-க்கு பயன்படுத்தி, பின்னர் அவற்றின் `docs/i18n/` mirrors-க்கும்
  கொண்டு செல்லும்), `readme-diagrams`, `skills` (உருவாக்கப்பட்ட `SKILL.md`), `e2e-timings` (tree
  `syncE2eTimings`-ஐ வழங்கும் வரை தவிர்க்கப்படும்), `ui-keys` (`en.json` நீக்கிய keys-ஐ அகற்றி, மேலும்
  `--rewritten-since=<ref>` — இயல்புநிலை `origin/main` — உடன், கடைசி வெளியீட்டிலிருந்து மீண்டும் எழுதப்பட்ட
  English மதிப்புகளை மீண்டும் வரிசைப்படுத்தும்; மதிப்புகள் environment-ல் அல்லது `.env`-ல்
  அமைக்கப்பட்ட backend மூலம் (`OMNIROUTE_TRANSLATION_*`, அந்த keys மட்டுமே படிக்கப்படும்) அல்லது
  Google engine மூலம் அதே run-ல் மொழிபெயர்க்கப்படும். Backend இல்லாமல் அது ஒருபோதும் `__MISSING__` markers-ஐ
  எழுதாது: release profile தோல்வியடையும், nightly keys-ஐத் தவிர்க்கும், மேலும் `--allow-untranslated`
  அவற்றை நோக்கத்துடன் எழுதும்), `llm-mirrors` மற்றும் `verify-generated` (எழுதிய பிறகு,
  `check:generated-artifacts` மற்றும் `check:agent-skills-sync` ஆகியவை release முறையில் வெற்றி பெற வேண்டும்;
  `--check`-ல் மற்றும் `--only` அதைச் சேர்க்காதபோது தவிர்க்கப்படும்; தோல்வி ஏற்பட்டால் வெளியேறும் குறியீடு 2).
  `changelog` படி opt-in ஆகும் (`--with-changelog`, release profile மட்டும்). `--profile=nightly`
  எந்த version claim-ஐயும் ஒருபோதும் தொடாது. `-- --check` உடன் அது எதையும் எழுதாது; எந்தக் கோப்பும்
  மாற வேண்டியிருந்தால் அல்லது நிர்வகிக்கப்படும் மதிப்புக்கு கைமுறைத் திருத்தம் தேவைப்பட்டால் வெளியேறும்
  குறியீடு 1 உடன் முடியும் (இரண்டையும் பட்டியலிடும்); infrastructure தோல்விக்கு வெளியேறும் குறியீடு 2.
  `--json` முடிவை JSON ஆக அச்சிடும். `docker-pulls` படி Docker Hub-ல்
  `diegosouzapw/omniroute` மற்றும் `cheaperinference/omniroute` ஆகியவற்றின் pull எண்ணிக்கைகளைச்
  சேர்த்து, வடிவமைக்கப்பட்ட badge-ஐ `docs/badges/docker-pulls.json`-ல் எழுதும். `--check`-ல்
  அந்தப் படி தவிர்க்கப்படும்; Docker Hub கோரிக்கை தோல்வியடைந்தால், ஏற்கனவே உள்ள badge கோப்பை அப்படியே
  வைத்துக்கொண்டு refresh தொடரும்.
- `docs/reference/derived-facts.json` என்பது கடைசி refresh பயன்படுத்திய facts-ன் snapshot ஆகும். அதை
  refresh மட்டுமே எழுதும். README SVG generators அதைப் படிக்கும்; PR-நேர unit tests commit செய்யப்பட்ட
  docs மற்றும் generated files-ஐ live code-உடன் அல்ல, அதனுடன் ஒப்பிடும். suite-ன் ஒரே live comparison
  `tests/unit/check-docs-counts-sync.test.ts` இல் உள்ள "the release refresh closes the cycle" ஆகும்:
  live facts உடன், refresh-ன் rewrite plan-ஐ memory-யில் பயன்படுத்திய பிறகு அது report செய்யாத STRICT
  drift எதுவும் இருக்காது; மறுபடியும் திட்டமிடும்போது எதுவும் மாறாது.

உள்ளூரில் மீண்டும் உருவாக்க (local run-ன் இயல்புநிலை `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR மதிப்பிடப்படும் விதம்
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release மீண்டும் எழுதக்கூடியவை
```

தீர்க்கக்கூடிய base இல்லையெனில் (`BASE_SHA`/`BASE_REF` இல்லை, உள்ளூர் `origin/release/v<version>` இல்லை), உள்ளூர்
`pr` இயக்கம் எச்சரிக்கையை அச்சிட்டு, தோல்வியடைவதற்குப் பதிலாக diff-ஐத் தவிர்க்கும்.

### வேலை: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                                                                                  | Blocking                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n விசை கவரேஜ் ≥ 65%                                                                                                                                                                                                                                                  | Yes (both modes)        |
| `check:ui-icu`                    | ஒவ்வொரு UI பட்டியலின் ஒவ்வொரு செய்தியும் `IntlMessageFormat` உடன் தொகுக்கப்படுகிறது                                                                                                                                                                                        | Yes (both modes)        |
| `check-ui-value-drift` (inline)   | மீண்டும் எழுதப்பட்ட ஆங்கில **மதிப்பு**, பழைய மொழிபெயர்ப்பு எதுவும் மீதமிருக்காமல் செய்கிறது                                                                                                                                                                                | Yes (release mode only) |
| `check-new-key-coverage` (inline) | ஒரு **புதிய** ஆங்கில விசை ஒவ்வொரு மொழியிலும் மொழிபெயர்க்கப்பட்டுள்ளது — `__MISSING__:` குறியீடு நிராகரிக்கப்படுகிறது                                                                                                                                                       | Yes (release mode only) |
| `check-key-completeness` (inline) | ஒவ்வொரு UI பட்டியலும் (மேலும், `--catalog=cli` உடன், ஒவ்வொரு CLI பட்டியலும்) அதன் `en.json` கோப்பின் விசைத் தொகுப்பையே துல்லியமாகக் கொண்டுள்ளது; `pr` பயன்முறையில், PR மாற்றிய ஒவ்வொரு பட்டியலும் merge base-இல் அதற்குச் சமமான பட்டியலுக்கு எதிராகச் சரிபார்க்கப்படுகிறது | Yes (both modes)        |
| `check-translation-ratio`         | ஒவ்வொரு மொழிக்குமான உண்மையான மொழிபெயர்ப்பு விகிதம் (ஆங்கிலத்துடன் ஒரே மாதிரியாக இருப்பவை / placeholder / விடுபட்டவை allowlist-க்கு வெளியே இருப்பது) `config/quality/i18n-translation-baseline.json` + slack-ஐ மீறக்கூடாது                                                  | Yes (release mode only) |

`fetch-depth: 0` தேவை — value-drift gate, merge base-க்கு எதிராக `en.json` வேறுபாடுகளை ஒப்பிடுகிறது.

**இரண்டு பயன்முறைகள் (2026-11-13 முதல்).** ஒரு feature PR, `en.json`-இல் (மற்றும்
`bin/cli/locales/en.json`-இல்) விசைகளைச் சேர்க்கிறது அல்லது மீண்டும் எழுதுகிறது; வேறு எந்த மொழிக் கோப்பையும் மாற்றாது;
`check:pr-derived-paths` (`pr-test-policy` job, `config/quality/derived-paths/translation.json` குடும்பம்),
அவ்வாறு செய்யும் feature PR-ஐ தோல்வியடையச் செய்கிறது. மற்ற மொழிகள் ஒவ்வொரு release-லும் ஒருமுறை
`release:refresh-derived` மூலம் நிறைவு செய்யப்படுகின்றன; இது
`scripts/i18n/sync-ui-keys.mjs`-இல் உள்ள `syncUiKeys()`-ஐ அழைக்கிறது (விடுபட்ட விசைகளைச் சேர்க்கிறது,
நீக்கப்பட்டவற்றை அகற்றுகிறது, மீண்டும் எழுதப்பட்ட ஆங்கிலத்தின் மொழிபெயர்ப்புகளை
`rewrittenSinceRef` எனக் குறிக்கிறது, மொழிபெயர்க்கிறது), அல்லது translation wave மூலம் நிறைவு செய்யப்படுகின்றன.
Gates, `scripts/check/lib/gateMode.mjs`-இலிருந்து பயன்முறையைப் படிக்கின்றன: `pr` பயன்முறையில் (feature PR-கள்,
`merge_group`, `omni-queue/**`) மேலே உள்ள release-mode gates `SKIP reason=pr-mode` என அச்சிட்டு 0-ஐத் திருப்புகின்றன;
`release` பயன்முறையில் (release PR, `main`-க்கு push-கள், `workflow_dispatch`, local runs) அவை முன்பைப் போலவே
கடுமையாகச் செயல்படும்; release PR-இல், diff-aware gates-க்கு `BASE_REF=origin/main` வழங்கப்படுவதால்,
இந்தச் சுழற்சியில் சேர்க்கப்பட்ட அல்லது மீண்டும் எழுதப்பட்ட ஒவ்வொரு விசையையும் அவை மதிப்பிடுகின்றன.
`--mode=pr` மூலம் feature-PR தீர்ப்பை உள்நாட்டில் முன்னோட்டமிடலாம்.

`pr` பயன்முறையில் ஒரு PR இன்னும் மொழிப் பட்டியல்களை மாற்றினால் (translation wave, release refresh,
translation-only fix), அது skip செய்யப்படாது: `check-key-completeness`, மாற்றிய ஒவ்வொரு பட்டியலையும்
merge base-இல் உள்ள அதே பட்டியலுக்கு எதிராக மதிப்பிடுகிறது (`scripts/i18n/lib/touched-catalogs.mjs`);
பட்டியல் இழந்த விசை, `en.json`-இல் இல்லாத விசை, உண்மையான மொழிபெயர்ப்பு `__MISSING__:` குறியீடாக
அல்லது ஆங்கில உரையாக மாறியது, அல்லது PR தொடாத ஆங்கிலச் சரத்தின் placeholders/tags-ஐ இனி
interpolate செய்யாத மதிப்பு ஆகியவற்றில் ஏதேனும் இருந்தால் தோல்வியடைகிறது. PR-இல் புதிதாக உருவாக்கப்பட்ட
ஒரு பட்டியல், முழு `en.json` விசைத் தொகுப்பையும் கொண்டிருக்க வேண்டும். ஒரு PR மாற்றும் பட்டியல்களுக்கு,
ratio மற்றும் CLI-parity gates காணக்கூடிய அனைத்தையும் இது உள்ளடக்குகிறது.

Locale-parity unit tests (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` மூலம் அதே பயன்முறைகளைப் பின்பற்றுகின்றன:
`pr` பயன்முறையில் அவை key-parity assertions-ஐ skip செய்து, merge base முதல் ஆங்கிலம் மாறிய விசைகளின்
placeholder parity-ஐ release refresh-க்கு விட்டுவிடுகின்றன (unit-test job-ன் shallow checkout அதைப்
படிக்க முடியாதபோது ஒவ்வொரு விசையும்). அந்த helper மட்டுமே அனுமதிக்கப்பட்ட mode-conditional skip ஆகும்:
`check:test-masking`, `.skip(` மற்றும் `{ skip: true }` ஆகியவற்றைக் கணக்கிடுகிறது; ஆனால் அது திருப்பி
அளிக்கும் கணக்கிடப்பட்ட `{ skip: "<reason>" }`-ஐ கணக்கிடாது. எனவே,
`tests/unit/locale-parity-mode.test.ts`, அதைப் பயன்படுத்த அனுமதிக்கப்பட்ட tests-ன் பட்டியலை உறுதிப்படுத்துகிறது —
ஒன்றைச் சேர்ப்பது அந்தப் பட்டியலில் மதிப்பாய்வு செய்யப்பட்ட திருத்தமாக இருக்க வேண்டும்.

#### `check-ui-value-drift` — பழைய மொழிபெயர்ப்பு gate

மற்ற gates கட்டமைப்பு ரீதியாகக் காண முடியாத ஒரே i18n regression-ஐ இது கண்டறிகிறது: ஓர் ஆங்கில மதிப்பு
மீண்டும் எழுதப்பட்டும், முந்தைய ஆங்கிலத்திலிருந்து பெறப்பட்ட மொழிபெயர்ப்புகள் அப்படியே தங்கிவிடுகின்றன;
இதனால் ஆங்கிலம் அல்லாத மொழிப் பயனர்கள், நம்பிக்கையூட்டும் சொற்களில் எழுதப்பட்டும் இப்போது தவறான copy-ஐப் படிக்கத் தொடர்கின்றனர்.

இது உண்மையாக வெளியிடப்பட்டது. Antigravity login helper வந்தபோது
`oauthModal.googleOAuthWarning` மீண்டும் எழுதப்பட்டது (#5203); **43 மொழிகளில் 39** மொழிகள்,
"முழு URL-ஐ நகலெடுத்து கீழே ஒட்டவும்" என்று operators-க்கு உரை காட்டிக்கொண்டிருந்தன — அந்த provider-க்கு
நிறைவேற்ற முடியாத flow. #8463 வரை இது கவனிக்கப்படவில்லை, காரணங்கள்:

- `sync-ui-keys`, **இல்லாத** விசைகளை மட்டுமே நிரப்புகிறது; **பழைய** விசைகளை ஒருபோதும் நிரப்பாது;
- `check-ui-keys-coverage`, விசை _இருப்பை_ மட்டுமே எண்ணுகிறது; எனவே பழைய மொழிபெயர்ப்பும் covered எனக் கணக்கிடப்படுகிறது;
- `check-translation-drift`, `docs/i18n/<locale>/**.md` documentation mirrors-ஐக் கண்காணிக்கிறது —
  அது `src/i18n/messages/*.json`-ஐ ஒருபோதும் படிப்பதில்லை. இது `docs-sync-strict` job-இல் இயங்குகிறது:
  PR-களில் advisory, push மற்றும் nightly-ல் strict; translation wave mirrors-ஐ refresh செய்கிறது,
  feature PR-ஐ அல்ல.

**அடிப்படை வரலாற்றைச் சாராத, வேறுபாடு-அறிந்தது.** இது merge base-இல் உள்ள `en.json`-ஐ
working tree-யுடன் ஒப்பிடுகிறது; மாற்றப்பட்ட ஒவ்வொரு ஆங்கில மதிப்பிற்கும், இன்னும் மாற்றப்படாத மொழிபெயர்ப்பைக் கொண்டுள்ள எந்த locale-மும் காலாவதியானதாகும். இது ஏற்கனவே உள்ள கடனை வேண்டுமென்றே **நிலைப்படுத்துகிறது** — நீண்டகாலமாக உள்ள ஒரு மொழிபெயர்ப்பு எந்தப் பழைய ஆங்கில உரையிலிருந்து வந்தது என்பதை ஒரு diff வெளிப்படுத்த முடியாது; எனவே இந்த gate தற்போதைய மாற்றம் தொடும் விஷயங்களை மட்டுமே மதிப்பிடுகிறது. மாற்று வழியான (ஒவ்வொரு key-க்கும் hash baseline) முறை, சுமார் 600 KB அளவிலான generated file-ஐ உருவாக்க வேண்டியிருக்கும்; இது ஏற்கனவே உள்ள மிகப்பெரிய baseline-ஐவிட 3 மடங்கு பெரியது, மேலும் ஒவ்வொரு i18n PR-லும் மாற்றங்களை ஏற்படுத்தும்.

இதை நிறைவேற்ற இரண்டு வழிகள் உள்ளன:

1. பாதிக்கப்பட்ட மொழிபெயர்ப்புகளைப் புதுப்பிக்கவும், அல்லது
2. அவற்றை `__MISSING__:<new english>` என அமைக்கவும் — runtime பின்னர் சரிசெய்யப்பட்ட ஆங்கிலத்தை வழங்கும்
   (`src/i18n/request.ts::deepMergeFallback`, #7258), மேலும் அந்த key மொழிபெயர்ப்புக்காக வரிசைப்படுத்தப்படும்.

சரத்தின் **பொருள்** மாறியிருந்தால், **key-ஐ மறுபெயரிடுவதை** முன்னுரிமையாக்கவும்: புதிய key-ஆல்
காலாவதியான மொழிபெயர்ப்பைப் பெற முடியாது. #8463 பயன்படுத்திய முறையும் இதுவே.

```bash
npm run i18n:check-value-drift          # கடுமையானது (CI இயக்குவது)
npm run i18n:check-value-drift:warn     # அறிக்கை மட்டும்
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

அடிப்படை catalog-ஐப் படிக்க முடியாதபோது (base ref இல்லாத shallow clone), `SKIP reason=base-unresolved` உடன் 0 என்ற exit code-ஐ வழங்குகிறது; இது `check-openapi-breaking`-ஐப் போலவே செயல்படுகிறது. Release mode-ல் மட்டும்: feature PR ஆங்கில உரையை மீண்டும் எழுதிவிட்டு அங்கேயே நிற்கும்; release refresh அது பின்னால் விட்டுச் சென்ற மொழிபெயர்ப்புகளைக் குறிக்கும்
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, அதே `findStaleTranslations`).

### Job: `i18n`

முழுமையான i18n சரிபார்ப்பு matrix (ஒவ்வொரு locale-க்கும் ஒரு job). முழு job-மும் ஆலோசனைக்குரியது.

| Script                          | சரிபார்ப்பது                                | Blocking                                                        |
| ------------------------------- | ------------------------------------------- | --------------------------------------------------------------- |
| `validate_translation.py quick` | ஒவ்வொரு locale-க்குமான மொழிபெயர்ப்பு முழுமை | **ஆலோசனைக்குரியது** (முழு job-க்கும் `continue-on-error: true`) |

### Job: `pr-test-policy`

Pull request-களில் மட்டும் இயக்கப்படும்.

| Script                 | சரிபார்ப்பது                                                                                                                                                                      | Blocking |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, அல்லது `bin/` இல் production code-ஐ மாற்றும் PR-களில் tests சேர்க்கப்பட்டிருக்க வேண்டும் அல்லது புதுப்பிக்கப்பட்டிருக்க வேண்டும் (Hard Rule #8) | ஆம்      |
| `check:test-masking`   | மாற்றப்பட்ட test files net assert count-ஐக் குறைக்கவில்லை அல்லது `assert.ok(true)` tautology-களைச் சேர்க்கவில்லை                                                                  | ஆம்      |
| `check:pr-evidence`    | மாற்றத்திற்கான test/VPS ஆதாரத்தை PR body குறிப்பிடுகிறது (PR prose-ஐ grep செய்வதன் மூலம் Hard Rule #18-ஐ இயந்திரமயமாக்குகிறது — பலவீனமானது, Backlog-ஐப் பார்க்கவும்)              | ஆம்      |

### Job: `test-vitest`

`build`-க்குப் பிறகு இயக்கப்படும். தோல்வியடைந்தால் merge தடுக்கப்படும்.

| Suite            | சரிபார்ப்பது                                             | Blocking                                                                                                                                      |
| ---------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | ஆம்                                                                                                                                           |
| `test:vitest:ui` | UI component tests — vitest runner                       | **தடுக்கும்** — ஏற்கனவே இருந்த தோல்விகள் `vitest.config.ts` இல் வெளிப்படையாக விலக்கப்பட்டுள்ளன; புதிய தோல்விகள் job-ஐத் தோல்வியடையச் செய்யும் |

### Job: `test-doc-pinned`

Documents அல்லது message catalogs-ஐ மாற்றும் code இல்லாத pull request-இல் இயக்கப்படும்
(`code != 'true'` மற்றும் `docs == 'true'` அல்லது `i18n == 'true'`). தோல்வியடைந்தால் merge தடுக்கப்படும்
(`pr-without-code` என்ற admission condition, இது job-ன் `if`-ஐப் பிரதிபலிக்கிறது).

அத்தகைய PR unit, Vitest மற்றும் integration jobs-ஐத் தவிர்க்கும்; இருப்பினும் சில tests ஒரு document அல்லது
catalog-ஐ file ஆகப் படிக்கும் (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 வரை அவை omni-queue batch-ல் மட்டுமே இயக்கப்பட்டன; அப்போது
ஒன்றை உடைத்த docs PR முழு batch-ஐயும் red ஆக மாற்றியது.

| Script                                        | செய்வது                                                                                                                                                               |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | மாற்றப்பட்ட document அல்லது catalog-ஐக் குறிப்பிடும், அல்லது அது உள்ள directory-ஐக் குறிப்பிடும் tracked test files-ஐப் பட்டியலிடுகிறது                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json`-இலிருந்து பெறப்பட்ட `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` மற்றும் `test:vitest:ui` கட்டளைகளைக் கொண்டு அந்தப் பட்டியலை இயக்குகிறது |

மாற்றப்பட்ட files pull request-ன் merge commit-இலிருந்து, merge-க்கு எதிரான முதல் parent-ஐ அடிப்படையாகக் கொண்டு படிக்கப்படுகின்றன
(`git diff --name-only --no-renames HEAD^1 HEAD`): base tip-ன் மேல் PR மாற்றுவது என்ன என்பதை இது காட்டுகிறது; rename செய்யப்பட்ட file-ன் இரு paths-உடனும். Job எந்த event SHA-வையும் பெயரிடாது, எதையும் fetch செய்யாது, மேலும் checkout இரண்டு-parent merge ஆக இல்லாவிட்டால் தோல்வியடையும்.

ஒரு test, path literal மூலமாகவோ, import மூலமாகவோ (relative, அல்லது `@/` மற்றும் `@omniroute/open-sse/` aliases வழியாக), அல்லது interpolation கொண்ட template மூலமாகவோ ஒரு file-ஐக் குறிப்பிடலாம்; இதில் static directory மட்டும் கணக்கில் கொள்ளப்படும் (`docs/i18n/${locale}/...` என்பது `docs/i18n`-ஐக் குறிப்பிடுகிறது). Helpers-இன் ஒரு நிலை வரை பின்தொடரப்படும்: `tests/` அல்லது `scripts/` கீழுள்ள non-test module, மாற்றப்பட்ட file-ஐக் குறிப்பிடுமானால், அதை import செய்யும் அல்லது அதன் path-ஐக் குறிப்பிடும் ஒவ்வொரு test-ஐயும் pin செய்யும். Selection, ஒரு test-ஐ இயக்கும் பக்கத்திலேயே தவறுமாறு வடிவமைக்கப்பட்டுள்ளது. இந்த job-ன் எந்த suite-மும் சேகரிக்காத file (e2e spec, அல்லது sub-package-ன் test போன்றவை) job summary-ல் பட்டியலிடப்படும்; ஆனால் இயக்கப்படாது.

வெற்று தேர்வு எந்த நிறுவலும் நடைபெறுவதற்கு முன்பே பணியை முடித்துவிடும். diff-இல் குறியீடு இருந்தால், பணி தவிர்க்கப்படும்: unit, Vitest மற்றும் integration பணிகள் ஒவ்வொரு சோதனையையும் இயக்கும்.

தேர்வால் இன்னும் காண முடியாதவை, எனவே இன்னும் batch-இல் மட்டுமே இயக்கப்படுபவை:

- இரண்டு அல்லது அதற்கு மேற்பட்ட உதவி modules வழியாக (ஒரு உதவியின் உதவி) அடையப்படும் ஆவணம்;
- சோதனை உருவாக்குநிரலின் பாதையை literal ஆகக் குறிப்பிடாமல் உருவாக்குநிரல் உருவாக்கும் script-ஆல் வாசிக்கப்படும் ஆவணம், அல்லது சோதனை import செய்யும் `src/` அல்லது `open-sse/`-இன் கீழுள்ள module.

### Nightly workflows (திட்டமிடப்பட்டவை, ஆலோசனைக்கானவை)

இவை cron அட்டவணையிலும் (`workflow_dispatch`) இயக்கப்படும்; PR-களில் ஒருபோதும் இயக்கப்படாது. அனைத்தும் ஆலோசனைக்கானவை.

| Workflow               | சரிபார்ப்பது                                                                                                                                                                           | Blocking          |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `nightly-property`     | சீரற்ற seed + அதிக run count உடன் fast-check property tests                                                                                                                            | **ஆலோசனைக்கானது** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                                                  | **ஆலோசனைக்கானது** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (provider secret இல்லாமல் தவிர்க்கப்படும்)                                                                                       | **ஆலோசனைக்கானது** |
| `nightly-schemathesis` | நேரடியாக இயங்கும் OmniRoute-க்கு எதிரான OpenAPI contract fuzzing (schemathesis), `docs/openapi.yaml`-ஐப் பயன்படுத்தி — spec மீறல்கள் / கையாளப்படாத 500s-ஐ வெளிப்படுத்தும் (Fase 8 B.4) | **ஆலோசனைக்கானது** |
| `nightly-mutation`     | fast unit lane-இல் Stryker mutation-testing score — உயிர்வாழும் mutants பலவீனமான asserts-ஐ வெளிப்படுத்தும்                                                                             | **ஆலோசனைக்கானது** |
| `nightly-compat`       | ஆதரிக்கப்படும் `engines.node` வரம்புகள் முழுவதும் Node engine compatibility matrix                                                                                                     | **ஆலோசனைக்கானது** |

செயல்திறன் baseline-கள் (heap, TTFB, build time) பதிவு செய்யப்படுகின்றன; அவை gate செய்யப்படுவதில்லை: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md)-ஐப் பார்க்கவும் (`npm run perf:lts-baseline`).

---

## வேகநிலை (2026-08-30 → v4.0 LTS): ஒவ்வொரு அடிப்படையும் 20% தளர்த்தப்பட்டது

உரிமையாளரின் முடிவு (2026-08-30): v4.0 மாடுலராக்கம் முடியும் வரை, கடன் வரம்பைத்
தக்கவைப்பதைவிட வெளியீட்டு வேகம் முக்கியம். ஒவ்வொரு **எண்ணியல்** ratchet அடிப்படையும் ஒரே
தணிக்கை செய்யக்கூடிய செயல்பாட்டில் 20% தளர்த்தப்பட்டது, மேலும் இந்த நிலை
`config/quality/quality-baseline.json` இல் அறிவிக்கப்பட்டுள்ளது:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| மாற்றம்                                                                                                                                                                                                                         | இருப்பிடம்                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — குறைவாக இருப்பது சிறந்த எண்ணிக்கைகள் ×1.2, அதிகமாக இருப்பது சிறந்த சதவீதங்கள் ÷1.2 (coverage floor 60 தக்கவைக்கப்பட்டது, `eslintErrors` தொடர்ந்து 0, `eslintWarnings` 0 → உறைந்த suppression count-இன் 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` குறிப்பு ஒவ்வொரு before → after-ஐயும் பட்டியலிடுகிறது) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                      |
| `cap`, `testCap`, ஒவ்வொரு `frozen[*]` / `testFrozen[*]` வரி வரம்பும் ×1.2                                                                                                                                                       | `file-size-baseline.json`                                                                                    |
| ஒவ்வொரு கோப்பு / ஒவ்வொரு TS-code எண்ணிக்கையும் ×1.2                                                                                                                                                                             | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json`       |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                                   |
| `_policy.requireTighten === false` ஆக இருக்கும்போது `--require-tighten` அறிவுறுத்தலாக மாறுகிறது                                                                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                                  |
| nightly `bank-ratchet-shrinks` இடைநிறுத்தப்படுகிறது (அது அளவிடப்பட்ட சுருக்கத்தை bank செய்து, கூடுதல் headroom-ஐ நீக்கிவிடும்)                                                                                                  | `.github/workflows/nightly-release-green.yml`                                                                |

Allowlist-கள் (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **budgets அல்ல**, அவற்றில் எந்த மாற்றமும் செய்யப்படவில்லை. Pass/fail policy gates (secrets, SQL rules,
docs/env contract, i18n parity, unit tests) மாற்றமின்றி உள்ளன — தோல்வியடைந்த test தொடர்ந்து தோல்வியடைந்த test-ஆகவே இருக்கும்.

**கருவிகள்**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ஒருமுறை மட்டுமே செய்யப்படும்
  தளர்த்தல் (`scripts/quality/relax-baselines.mjs`); அதே note-ஐ பயன்படுத்தி இரண்டாவது முறை இயக்க மறுக்கும்.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  CI செய்வதைப் போல ஒவ்வொரு எண்ணியல் gate-ஐயும் அளந்து, ஒவ்வொரு gate-க்கும் மீதமுள்ள headroom-ஐ அச்சிடுகிறது
  (`scripts/quality/baseline-headroom.mjs`). nightly `baseline-headroom` job workflow run summary-யில்
  அட்டவணையை வெளியிடுகிறது, மேலும் அதன் JSON/Markdown அறிக்கையை
  `baseline-headroom-<run_id>` ஆகப் பதிவேற்றுகிறது; அவை 90 நாட்கள் தக்கவைக்கப்படும். Warning மற்றும் critical வரிசைகள்
  தங்கள் cap-இன் 10% வரம்புக்குள் உள்ள அல்லது ஏற்கனவே அதை மீறிய gate-களை அடையாளம் காட்டுகின்றன. Budgets
  பயன்படுத்தப்படுவதற்கான ஆரம்ப எச்சரிக்கையாக இந்த அறிக்கைகளை மதிப்பாய்வு செய்யுங்கள்; பாதிக்கப்பட்ட gate-இன்
  `_rebaseline_*` குறிப்புகளைப் பரிசோதிக்கவும். இந்த job இனி நிரந்தர issue-ஐ உருவாக்கவோ புதுப்பிக்கவோாது; முந்தைய
  அறிக்கை வரலாற்றை #12149 பாதுகாக்கிறது.

**புதிய-குறியீட்டு முறை (Clean-as-You-Code) — 2026-08-30 முதல், PR fast-path மட்டும்**

`pull_request` நிகழ்வுகளில் `quality.yml`, `check:file-size`,
`check:complexity-ratchets` மற்றும் `check:dead-code` ஆகியவற்றுக்கு `--base-ref <PR base SHA>`-ஐ வழங்குகிறது.
`check:complexity-ratchets` மற்றும் `check:dead-code` ஆகியவற்றுக்கு, gate HEAD-ஐ merge-base-உடன் ஒப்பிடுகிறது,
ஆனால் PR மாற்றிய கோப்புகளுக்கு மட்டும் வரையறுக்கப்படுகிறது
(`scripts/check/newCodeMode.mjs`: merge-base தற்காலிகமாக உருவாக்கப்படும்
`git worktree`-ல் materialize செய்யப்படுகிறது, அங்கு மற்றும் HEAD-ல் ESLint/knip இயக்கப்பட்டு, ஒவ்வொரு கோப்பின் எண்ணிக்கைகளும் diff செய்யப்படுகின்றன):

- **தடுக்கும்** — PR மாற்றிய கோப்புகளில் cyclomatic/cognitive violations அல்லது dead exports-ஐ PR சேர்த்திருந்தால்
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` log-ல்);
- **அறிவுறுத்தல்** — frozen baseline-க்கு எதிரான global total. மரபாக வந்த drift, குற்றமற்ற PR-ஐ ஒருபோதும் red ஆக்காது;
  release reconciliation-ல் drift மீண்டும் freeze செய்யப்படுகிறது, மேலும் headroom job மூலம் கண்காணிக்கப்படுகிறது.

`check:file-size` base ref-ஐ அதன் சொந்த விதிமுறைகளின்படி பயன்படுத்துகிறது
(`scripts/check/check-file-size.mjs`, #8522):
இது tree-இல் உள்ள ஒவ்வொரு source மற்றும் test கோப்பையும் சரிபார்க்கிறது, `git show` மூலம் PR base-இல்
ஒவ்வொரு கோப்பின் line count-ஐப் படிக்கிறது, மேலும் ஒரு கோப்பு அதன் baseline ceiling-ஐ
(`frozen` / `testFrozen`, அல்லது baseline-க்கு வெளியிலுள்ள கோப்புக்கு `cap` / `testCap`)
மற்றும் அதன் base size ஆகியவற்றில் பெரியதாக இருப்பதைவிட வளர்ந்தால் மட்டுமே தோல்வியடைகிறது.
Base-ல் ஏற்கனவே drift ஏற்பட்ட கோப்பு, ஆகவே குற்றமற்ற PR-ஐ ஒருபோதும் red ஆக்காது.

`check:boundary:ratchet` அதன் ஒற்றை எண்ணுக்கும் அதே விதியைப் பயன்படுத்துகிறது
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR நிகழ்வுகளில், இரண்டும்
`quality.yml` fast-gates மற்றும் `ci.yml` lint job ஆகியவை PR-ன் base SHA-ஐ அனுப்புகின்றன, base commit
`git archive` export-இலிருந்து அளவிடப்படுகிறது, மேலும் அதன்
`open-sse → src` edge எண்ணிக்கை `metrics.boundaryOpenSseToSrc` மற்றும் base-இல் உள்ள எண்ணிக்கை ஆகியவற்றில்
பெரியதைக் கடக்கும்போது மட்டுமே PR தோல்வியடைகிறது. ceiling-ஐ மீறும் base drift தெரிவிக்கப்படுகிறது (`base drift herdado`),
ஆனால் அது குற்றமற்ற PR-ஐ ஒருபோதும் சிவப்பாக்காது; push → main
முழுமையான ceiling-ஐத் தொடர்ந்து பயன்படுத்துகிறது, மேலும் தீர்க்க முடியாத base SHA எச்சரிக்கையுடன் அதற்குத் திரும்புகிறது.

ஒரு omni-queue candidate (`omni-queue/**`-க்கு push, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)-ஐப் பார்க்கவும்)
pull request-க்கு இணையான செயல்முறையைப் பெறுகிறது: இரண்டு workflows-உம் candidate base-ஐ
(`needs.changes.outputs.candidateBase`) `--base-ref` ஆக அனுப்புகின்றன, மேலும் `check:ts7-diagnostics-ratchet` அதற்கு எதிராகவும் இயங்குகிறது.
புதிய code-க்கான இரண்டு gates-இல், ஒப்பீட்டுக்கான base அந்த SHA-யே; top merge commit-ன் முதல்
parent அல்ல. ஆகவே batch-இன் ஒவ்வொரு pull request-உம் மதிப்பிடப்படுகிறது.

`workflow_dispatch` runs, release-green sweep மற்றும் nightly headroom job ஆகியவற்றுக்கு PR base இல்லை;
அவை முழுமையான (global) ஒப்பீட்டையே தொடர்ந்து பயன்படுத்துகின்றன. Coverage, duplication மற்றும் type-coverage ஆகியவை
தற்போதைக்கு global-ஆகவே உள்ளன (அவற்றின் tools per-file diff-ஐ மலிவாக உருவாக்குவதில்லை) — இதே சிகிச்சைக்கான
candidate-கள்.

**v4.0-இல் கட்டத்தை நிறைவு செய்தல் (LTS = முன்பைவிடக் கடுமையானது, "இயல்புநிலைக்குத் திரும்புதல்" அல்ல)**

1. தூய `release/v4.0.0` tip-இல்: பதிவுக்காக `npm run quality:headroom --json`-ஐ இயக்கவும், பின்னர்
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, ஒவ்வொரு typecheck gate-இன்
   `--update` ஆகியவற்றை இயக்கவும் — ஒவ்வொரு baseline-உம் அளவிடப்பட்ட மதிப்புக்குக் குறையும்.
2. `quality-baseline.json` இலிருந்து `_policy`-ஐ நீக்கவும் (`--require-tighten` மற்றும் nightly
   banking மீண்டும் செயல்படும்), மேலும் `check-openapi-coverage.mjs`-இல் `THRESHOLD = 36` (அல்லது அதற்கு மேல்) என்பதை மீட்டமைக்கவும்.
3. modularization மூலம் கிடைத்த பலனை அடிப்படையாகக் கொண்டு, அளவிடப்பட்ட மதிப்பை விடக் கடுமையாக்கவும்:
   file-size `cap`-ஐ மீண்டும் 1000 (அல்லது 800) ஆக அமைக்கவும், coverage floors-ஐ +5 ஆக உயர்த்தவும்,
   modularized packages-க்கான dead exports-ஐ 0 ஆக அமைக்கவும்.

## Ratchet அடிப்படை (`quality-baseline.json`)

Ratchet engine (`scripts/quality/check-quality-ratchet.mjs`) ஆனது `quality-baseline.json` கோப்பைப் படித்து,
புதிதாகச் சேகரிக்கப்பட்ட `quality-metrics.json` கோப்புடன் ஒப்பிடுகிறது. எந்த அளவீடும் அதன் epsilon வரம்பை
மீறி பின்னடைந்தால் build தோல்வியடையும். `ci.yml`-ல் இந்த engine, baseline-ன் ஒன்றையொன்று
மீறாத இரண்டு பகுதிகளில் இருமுறை இயங்குகிறது: `test-coverage`-ல் `--only coverage.` மற்றும்
`quality-gate`-ல் `--except coverage.` (பார்க்கவும்
[The coverage ratchet runs in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

தற்போது கண்காணிக்கப்படும் அளவீடுகள்:

| அளவீடு                | திசை   | பொருள்                                             |
| --------------------- | ------ | -------------------------------------------------- |
| `eslintWarnings`      | `down` | ESLint எச்சிக்கைகளின் எண்ணிக்கை அதிகரிக்கக் கூடாது |
| `coverage.statements` | `up`   | Statement coverage குறையக் கூடாது                  |
| `coverage.lines`      | `up`   | Line coverage குறையக் கூடாது                       |
| `coverage.functions`  | `up`   | Function coverage குறையக் கூடாது                   |
| `coverage.branches`   | `up`   | Branch coverage குறையக் கூடாது                     |

உண்மையான முன்னேற்றத்திற்குப் பிறகு baseline-ஐப் புதுப்பிக்க:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` கொடி, தற்போது அளவிடப்பட்ட மதிப்புகளை `quality-baseline.json` கோப்பில் எழுதுகிறது.
முன்னேற்றத்தை baseline-ல் பதிவு செய்வது release/nightly பணியாகும்; feature PR-ன் பணியல்ல:
`--require-tighten` (Fase 6A.5), பதிவு செய்யப்படாத முன்னேற்றத்தை release முறையில் மட்டும்
(push, schedule, release PR, உள்ளூர் இயக்கங்கள்) தோல்வியடையச் செய்கிறது. Feature PR-ல் (`pr` gate mode),
அது முன்னேற்றத்தைத் தகவலாகக் காட்டி வெற்றியடைகிறது; பின்னடைவு இரண்டு முறைகளிலும் தோல்வியடையும்.
Velocity கட்டத்தில், இது எல்லா இடங்களிலும் ஆலோசனைக்குரியதாக மட்டுமே இருக்கும்
(`_policy.requireTighten: false`). பார்க்கவும்
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: புதுப்பிப்பு இடைவெளியும் கைமுறைத் தூண்டுதலும்

**வரம்பு.** Pull request-ல் (`ci.yml` → `quality-gate` மற்றும்
`quality.yml` → `lint-guard` ஆகியவற்றில் `CODEQL_RATCHET_SCOPE: auto`), PR அறிமுகப்படுத்தும்
விஷயத்தை gate மதிப்பிடுகிறது: PR-ன் சொந்த analysis-ல் (`refs/pull/N/head`, head commit-ல்)
திறந்திருக்கும் CodeQL alerts, base branch-ல் திறந்த நிலையில் இல்லாத alert number கொண்டவை.
PR குறைந்தது ஒரு alert-ஐ அறிமுகப்படுத்தி, base count-உம் அறிமுகப்படுத்தப்பட்ட alert-களும்
சேர்ந்து `metrics.codeqlAlerts.value`-ஐத் தாண்டினால் மட்டுமே அது தோல்வியடையும். Head-ன்
analysis-க்காக, `CODEQL_RATCHET_WAIT_SECONDS` (இரண்டு workflows-லும் 900;
`--wait` இதை மீறும்) வரை காத்திருந்து, ஒவ்வொரு 60 வினாடிக்கும் polling செய்கிறது.
5xx பிழை ஒருமுறை மீண்டும் முயற்சிக்கப்படும். Analysis இல்லையெனில் அல்லது வேறு API பிழை ஏற்பட்டால்,
கீழே உள்ள release scope-க்கு fallback ஆகி, log-ல் அதைக் குறிப்பிடும். Base ஏற்கனவே ceiling-ஐத்
தாண்டியிருந்தால், PR scope தோல்வியடையாமல் PR check-ல் `::warning` annotation
("release over the CodeQL ceiling: N > M")-ஐக் காட்டும். இதே PR முடிவை உள்ளூரில் மீண்டும் உருவாக்க:

`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Release scope எப்போது தடுக்கும்.** Release scope, default branch-ன் திறந்த alerts-ஐ ceiling-க்கு
எதிராகக் கணக்கிடுகிறது. இது `main`-க்கு push செய்யும்போது மட்டுமே தடுக்கிறது: `ci.yml` மற்றும்
`quality.yml` ஆகியவை push-ல் `main` மற்றும் `omni-queue/**` க்காக மட்டுமே இயங்குகின்றன,
omni-queue candidate-ல் இந்த step `continue-on-error` ஆகும், மேலும் Release-Green இதை DRIFT
உருப்படியாகப் பதிவு செய்கிறது; இது ஒருபோதும் base-red-ஐத் திறக்காது. ஆகவே `main`-க்கு முன்,
ceiling-ஐத் தாண்டிய release எதையும் தடுக்காது: 5 என்ற base-க்கு ஒவ்வொன்றும் ஒரு alert சேர்க்கும்
இரண்டு PR-களும் வெற்றியடையும், மேலும் release red check இல்லாமல் 7-ஐ அடையும்; பின்னர் வரும்
PR-களில் `::warning` மட்டுமே இருக்கும். விருப்பமாக இயக்கக்கூடிய
`validate-release-green.mjs --codeql-hard` (இயல்பாக முடக்கப்பட்டுள்ளது; owner-ன் முடிவு)
ceiling-ஐத் தாண்டிய அளவிடப்பட்ட எண்ணிக்கையை HARD ஆக மாற்றுகிறது; இதனால் merges-ஐத் தடுத்து
நிறுத்தும் base-red issue திறக்கப்படும். அளவீடு தவிர்க்கப்பட்டால் DRIFT ஆகவே இருக்கும்.
`nightly-release-green.yml`-ல் இதை இயக்க, validation step-க்கு `security-events: read` மற்றும்
`GH_TOKEN` ஆகியவையும் தேவை. அவை இல்லையெனில் ratchet தவிர்க்கப்பட்டு, உருப்படி
"not measured" எனப் பதிவாகும்.

Release scope, **ஒவ்வொரு PR-க்கும் அல்ல — அட்டவணைப்படி புதுப்பிக்கப்படும் repo state-ஐப் படிக்கிறது.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ஆனது
`state: configured`, `schedule: weekly` எனப் பதிவு செய்கிறது: இது GitHub-ன் default-setup scan,
ஒவ்வொரு push-க்கும் நடக்கும் analysis அல்ல. இதன் விளைவாக, alerts-ஐ **சரிசெய்யும்** PR ஒன்று merge
ஆன பிறகும், அடுத்த scheduled scan இயங்கும் வரை release scope பழைய, அதிக எண்ணிக்கையையே
தொடர்ந்து படிக்கும். திறந்த PR-கள் PR scope-ல் மதிப்பிடப்படுவதால், காலாவதியான release count
அவற்றை இனி red செய்யாது.

**கைமுறைப் புதுப்பிப்பு**: `gh workflow run codeql.yml --ref release/vX.Y.Z` analysis-ஐ
மீண்டும் இயக்கி, சில நிமிடங்களுக்குள் alerts-ஐ மறுபதிப்பிடும். முதலில் `.github/workflows/codeql.yml`-ஐ
படிக்கவும் — அது **GitHub-ன் "default setup" உடன் முரண்படுவதால்** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)
`workflow_dispatch`-only என அதன் header விளக்குகிறது. `push`/`pull_request`/
`schedule` triggers-ஐ மீட்டமைக்க, முதலில் **owner நடவடிக்கை தேவை**: Settings → Code security →
CodeQL: Default → Advanced. அந்த மாற்றமின்றி `schedule:` trigger-ஐச் சேர்க்க வேண்டாம் — அது
தோல்வியடைந்த runs-ஐ மட்டுமே உருவாக்கும்.

**எண்ணிக்கை குறைந்த பிறகு baseline-ஐ இறுக்கமாக்கவும்** — `node scripts/check/check-codeql-ratchet.mjs
--update` ஆனது புதிய அளவிடப்பட்ட எண்ணிக்கையை `quality-baseline.json` →
`metrics.codeqlAlerts.value`-ல் எழுதுகிறது; இதனால் ratchet, பழைய ceiling வரை regression-ஐ
அமைதியாக அனுமதிக்காது. செயல்முறை எடுத்துக்காட்டு (2026-09-02/03): PR #12502 ஆனது 7 உண்மையான
alerts-ஐச் சரிசெய்தது (13 → 6 அளவிடப்பட்ட திறந்த); PR #12530 ஆனது பொருந்துமாறு உறைந்த baseline-ஐ
11 → 6 ஆக இறுக்கியது; பின்னர் மீதமிருந்த 6 alerts-ம் ஒவ்வொன்றுக்கும் காரணம் பதிவுசெய்யப்பட்டு
dismiss செய்யப்பட்டு, திறந்தவை 0 ஆகக் குறைந்தன.

**Dismissals என்பது operator-ன் முடிவு (Hard Rule #14)** — dismissal comment-ல் தொழில்நுட்பக்
காரணத்தைப் பதிவு செய்யாமல் CodeQL alert-ஐ ஒருபோதும் dismiss செய்ய வேண்டாம்:
`won't fix` — upstream-protocol தேவைப்பட்டால், `used in tests` — test fixture-ஆகப் பயன்படுத்தப்பட்டால்,
`false positive` — CodeQL காண முடியாத sanitizer காரணமாக இருந்தால் (முன்னுதாரணம்:
`docs/security/ERROR_SANITIZATION.md`).

---

## சோதனை மறுமுயற்சி கொள்கை (WS5.4, v3.8.49)

மறுமுயற்சி ஒவ்வொரு runner-க்கும் தனித்தனியாக இருக்க வேண்டும்; ஒருபோதும் உலகளாவிய blanket ஆக இருக்கக் கூடாது — blanket மறுமுயற்சி உண்மையான regression-களை
கண்ணுக்குத் தெரியாத flake-களாக மாற்றுகிறது:

| Runner           | கொள்கை                                                                                                                                            | காரணம்                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI-யில் மட்டும் `retries: 2`, `trace: on-first-retry` உடன்                                                                                        | உலாவி/நெட்வொர்க் நேரமிடல் உண்மையாகவே nondeterministic ஆகும்; trace உடனான எந்த மறுமுயற்சியும் flake-ஐ கண்டறியக்கூடிய artifact ஆக மாற்றுகிறது |
| Vitest           | உலகளாவிய retry இல்லை. நிரூபிக்கப்பட்ட flaky சோதனைக்கு வெளிப்படையான per-test retry வழங்கப்படும் (diff-ல் தெரியும், PR-ல் மதிப்பாய்வு செய்யப்படும்) | quarantine பட்டியல் repo-வில் தொடர்ந்து இருக்கும்; ஒருபோதும் opaque ஆகாது                                                                   |
| node:test (unit) | ஒருபோதும் retry இல்லை                                                                                                                             | flaky unit test என்பது சோதனையிலுள்ள bug — அதைச் சரிசெய்யுங்கள்; மீண்டும் இயக்கி முடிவை மாற்றாதீர்கள்                                        |

flake telemetry கிடைத்தவுடன் (WS5.2/5.3) இலக்கு SLO-கள்: ஒவ்வொரு test-க்கும் <1% flake rate
("இப்போது சரிசெய்யவும்" threshold), ஒவ்வொரு pipeline-க்கும் ≥95% pass rate. தொழில்துறை reference மதிப்புகள் —
எங்களுடைய சொந்த அளவீடுகளின் அடிப்படையில் மீண்டும் அளவுத்திருத்தம் செய்யவும்.

## Release-நிலை Ratchet விலகல் (WS5.5, v3.8.49)

ஒரு ratchet (கோப்பு அளவு, சிக்கல்தன்மை, eslint எச்சரிக்கைகள்) தூய release
tip-இல் பின்னடைந்தால் — அதாவது merge-களின் சேர்க்கை அதைப் பின்னடையச் செய்திருந்தாலும், எந்த ஒரு PR-உம் அதன்
சொந்த branch-இல் தனியாக அந்தப் பின்னடைவை மறுஉருவாக்கவில்லை என்றால் — சரிசெய்வது **release captain-இன் பொறுப்பு; ஒருமுறை, release
branch-இல்**: extraction/refactor-ஐ விரும்புங்கள்; ஆவணப்படுத்தப்பட்ட நியாயப்படுத்தல் பதிவு இருந்தால் மட்டுமே baseline-ஐப் புதுப்பியுங்கள்.
சேர்க்கையால் ஏற்பட்ட விலகலை ஒருபோதும் contributor PR மீது திணிக்காதீர்கள்; ஒவ்வொரு PR-க்கும் தனித்தனியாக
baseline-ஐப் புதுப்பிக்காதீர்கள் (அது உண்மையான பின்னடைவுகளை மறைக்கும்). முதலில் வேறுபடுத்திக் கண்டறியுங்கள்: உங்கள் PR அதற்குக் காரணம் எனக் கருதுவதற்கு முன்,
probe worktree ஒன்றில் தூய tip-க்கு எதிராகத் தோல்வியை மறுஉருவாக்குங்கள்.

## உருவாக்கப்பட்ட கோப்புகள் மற்றும் பெறப்பட்ட அடிப்படைகள் (வெளியீட்டின்போது எழுதப்படும்)

திட்டம் 2026-11-13 ("பெறப்பட்ட எண்களும் உரைகளும் வெளியீட்டின்போது மட்டுமே தீர்மானிக்கப்படும்"): ஒரு அம்ச PR
**மூலத்தை** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, திறன் பட்டியல்,
இலவச-அடுக்கு பட்டியல், புதிய e2e விவரக்குறிப்பு — மாற்றுகிறது. அந்த மூலத்திலிருந்து கணக்கிடப்படும் கோப்புகளை இது
மீண்டும் உருவாக்காது; அளவிடப்பட்ட மேம்பாட்டையும் அடிப்படையில் பதிவு செய்யாது. அந்தக் கோப்புகள் வெளியீட்டு
புதுப்பிப்பு (`release:refresh-derived`) அல்லது இரவுநேர புதுப்பிப்பு PR மூலம் ஒருமுறை மட்டுமே மீண்டும் எழுதப்படும். இதற்கு முன், ஒவ்வொரு துணை
PR-உம் தன்னுடன் மீண்டும் உருவாக்கப்பட்ட நகலைக் கொண்டு வந்ததால், அடுத்த இணைப்புடன் முரண்பட்டது (2026-11-13: திறந்திருக்கும்
321 PR-களில் 30 `PROVIDER_REFERENCE.md`-ஐ மீண்டும் எழுதியன; 26–28 README வரைபடங்களை மீண்டும் எழுதின).

**காவல்.** `check:pr-derived-paths` (`pr-test-policy` வேலை) `config/quality/derived-paths/`-இல் உள்ள குடும்பத்தைச் சேர்ந்த
கோப்பைத் தொடும் அம்ச PR-ஐ தோல்வியடையச் செய்கிறது:

| குடும்பம்   | கோப்புகள்                                                                                                                                                                                                                                                         | மீண்டும் எழுதுவது                                                                                                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; உருவாக்கப்பட்ட பன்னிரண்டு README SVG-கள்; `skills/*/references/**`; தனிப்பயன் தொகுதி இல்லாத `SKILL.md` கோப்புகள் | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (இரவுநேரம்), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                       |

எழுத்தாளர்கள் (`release/v*`, `chore/derived-*`, மேலும் அடிப்படைகளுக்கான `chore/bank-ratchet-*`) விலக்கப்பட்டவர்கள்; அதுபோலவே
ஒரே ஒரு குடும்பத்தையும் அதன் துணைக் கோப்புகளையும் மட்டுமே மாற்றும் PR-உம் விலக்கப்படும் (`generated`-க்கு: உருவாக்கி
ஸ்கிரிப்ட்கள், அவற்றின் சோதனைகள், agent-skill உள்ளீடுகள் — `src/shared/constants/agentSkills.ts`, கைமுறையாக எழுதப்பட்ட `skills/**`
ஆவணங்கள், `docs/openapi.yaml` — மற்றும் `changelog.d/**`), எடுத்துக்காட்டாக, மீண்டும் உருவாக்கப்பட்ட SVG-யுடன் கூடிய hero
தளவமைப்பு மாற்றம், அல்லது மீண்டும் உருவாக்கப்பட்ட `SKILL.md` கோப்புகளைப் படிக்கும் சோதனையுடன் கூடிய skills திருத்தம். கைமுறையாக எழுதப்பட்ட
`<!-- skill:custom-start -->` தொகுதியைக் கொண்ட `SKILL.md`, அந்தக் குடும்பத்தில் இல்லை: அதன் தனிப்பயன் தொகுதி அம்சத்துடன்
சேர்த்து அருகிலேயே திருத்தக்கூடியதாக இருக்கும்.

தனித்த கோப்பு சுத்திகரிப்பு குடும்பங்களால் மதிப்பிடப்படாது: இணைப்பு அடிப்படையில் அந்த mirror இருந்தும், `<doc>` இனி PR-ன் head-இல்
இல்லாதபோது, ஒரு PR `docs/i18n/<locale>/<doc>`-ஐ நீக்கலாம்; மேலும் அத்தகைய ஆவணங்களை `sources`-இலிருந்து நீக்குவதற்காக மட்டுமே
`.i18n-state.json`-ஐத் திருத்தலாம். காவல் அந்தக் கோப்புகளை `orphan-cleanup` என்பதன் கீழ் பட்டியலிடுகிறது. இன்னும் இருக்கும் ஆவணத்தின்
mirror-ஐ நீக்குவது தொடர்ந்து மீறலாகவே இருக்கும்: அந்த நிலையை வேறு எந்த pipeline-உம் கண்காணிக்காது; மேலும்
`llm.txt` மற்றும் `CHANGELOG.md` mirror-களுக்குத் தனித்தனி எழுத்தாளர்கள் உள்ளனர்.

**ஒவ்வொரு gate பயன்முறைக்குமான சோதனைகள்** (`scripts/check/lib/gateMode.mjs`; உதவியாளர்
`scripts/check/lib/derivedArtifactScope.mjs`):

| சரிபார்ப்பு                                                                 | `release` (push, schedule, release PR, local)                                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | ஒவ்வொரு skill-ம் generator output-க்கு சமமாக இருக்க வேண்டும்                                                  | உருவாக்கப்பட்ட உரை (custom block-க்கு வெளியே) அல்லது PR திருத்தும் `references/` கொண்ட skills மட்டும்; இல்லையெனில் `SKIP reason=pr-mode`                                                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | ஒவ்வொரு SVG-மும் அதன் generator-க்கு சமமாக இருக்க வேண்டும்; ஒவ்வொரு spec-க்கும் timings entry இருக்க வேண்டும் | PR திருத்தும் artifacts மட்டும்; மீதமுள்ளவை `SKIP reason=pr-mode`; diff base இல்லை → ஒவ்வொரு artifact-ம் மதிப்பிடப்படும் (fail-closed)                                                                                       |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | ஒவ்வொரு SVG-மும்                                                                                              | base resolve ஆகும்போது PR திருத்தும் SVG மட்டும்; `test-unit`-ன் shallow PR checkout-ல் base இல்லை, எனவே அங்கு test `SKIP reason=base-unresolved` உடன் skip ஆகும்; ஒப்பீட்டுக்குப் பொறுப்பு `check:generated-artifacts`-க்கு |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | ஒவ்வொரு spec-க்கும் entry இருக்க வேண்டும்                                                                     | SVG tests-க்கான அதே விதி (புதிய spec median weight உடன் இயங்கும்)                                                                                                                                                            |
| `check-quality-ratchet.mjs --require-tighten`                               | bank செய்யப்படாத improvement தோல்வியடையும் (`_policy` தவிர)                                                   | improvement report செய்யப்படும், ஒருபோதும் தோல்வியாகாது; regression ஏற்பட்டால் இன்னும் தோல்வியடையும்                                                                                                                         |

`release` mode-ல், பிரிப்புக்கு முன்பு இந்த checks கொண்டிருந்த verdicts, exit codes மற்றும் messages அப்படியே இருக்கும்; அதிகபட்சம் ஒரு வரி சேர்க்கப்படும், அது resolved mode-ஐ பெயரிடும் (`[agent-skills-sync] mode=release (auto: local run)`). Tests, node:test-ன் `{ skip: releaseOnlyUnlessTouched(...) }` option மூலம் skip ஆகும்; இதை `check:test-masking` report-only block-ல் பட்டியலிடுகிறது (இது `.skip(` அல்லது `{ skip: true }` அல்ல, எனவே hard skip ஆகக் கணக்கிடப்படாது). Base resolve செய்யக்கூடிய இடங்களில் `check:generated-artifacts` இயங்கும்: job `lint` (`fetch-depth: 0`), `check:agent-skills-sync`-க்கு உடனடியாக அடுத்து. Locally, ஒரு PR-ல் அந்த step எதை மதிப்பிடுகிறது என்பதை `npm run check:generated-artifacts -- --mode=pr` காட்டும். `check:docs-counts`-ன் provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate-ன் ஒரு பகுதியாகும்; மேலும் அந்த gate-ன் சொந்த modes-ஐப் பின்பற்றும்.

வேண்டுமென்றே எந்த family-யிலும் சேர்க்கப்படாதவை: மனிதர்கள் தீர்மானிக்கும் policy files (`gate-manifest.json`, allowlists, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) மற்றும் feature PR ஒன்று code-உடன் சேர்த்து திருத்த வேண்டிய ceilings (`quality-baseline.json` metric entries, typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR உறைந்த violation-ஐ சரிசெய்யும்போது pre-commit ESLint run மூலம் prune செய்யப்படும்). `src/i18n/routeNamespaces.generated.json`-மும் generated ஆகும்; ஆனால் feature PR-களில் தொடர்ந்து இருக்கும்: app அதை run time-ல் import செய்வதால் refresh-க்காகக் காத்திருக்க முடியாது.

## Ratchet குறைப்புகளை வங்கிப்படுத்துதல் — கீழ்நோக்கிய திசை (#8584)

Ratchet பாதி மட்டுமே தானியங்கியாக உள்ளது; அதுவும் தவறான பாதி. ஒரு cap-ஐ **உயர்த்துவது** பத்து விநாடிகள் எடுக்கும்
கைமுறை JSON திருத்தம்; தோல்வியடைந்த PR ஒன்றைத் தடையிலிருந்து விடுவிப்பதற்கான மிக விரைவான வழியும் அதுதான்.
ஒரு cap-ஐ **குறைப்பதற்கு**, யாராவது `--update`-ஐ இயக்கி முடிவை commit செய்ய வேண்டும் — மேலும்
`bank-ratchet-shrinks` job அறிமுகமாகும் வரை, எந்த workflow-வும் அதை இயக்கவில்லை. அளவிடப்பட்ட விளைவு
(2026-07-25): 800 வரிகள் என்ற புதிய-கோப்பு cap-க்கு உட்பட்டோ அல்லது அதற்குச் சமமாகவோ ஏற்கனவே உள்ள 18 frozen கோப்புகள்; மிக மோசமானது
132× (`src/shared/validation/schemas.ts`, 2,523 cap-ஐத் தாங்கும் 19 வரிகள்); சிக்கல்தன்மை உச்சவரம்பு ஏறத்தாழ 37 rebaseline குறிப்புகளின் வழியாக
`1794 → 2169` என உயர்ந்தது, அதில் சரியாக ஒரே ஒரு குறைவு மட்டுமே இருந்தது (−1); மேலும் "அடுத்த சுழற்சியில் `--update` வழியாக இறுக்கு" என்று
31 முறை எழுதப்பட்டு, ஒரே ஒரு முறை மட்டுமே நிறைவேற்றப்பட்டது. அதைப் பெற்றுத்தந்த code-ஐ விட நீண்ட காலம் நீடிக்கும் ஒரு cap,
நிறைவடைந்த ஒவ்வொரு decomposition-ஐயும் அடுத்ததாக அந்தக் கோப்பைத் திருத்துபவருக்கான வளர்ச்சி அனுமதியாக அமைதியாக மாற்றுகிறது.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** அந்தச் சுழற்சியை நிறைவு செய்கிறது:

|              |                                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| இயங்குவது    | `schedule` (ஒரு நாளுக்கு 3×) + `workflow_dispatch` — திட்டமிட்டே `push` அல்ல                                                         |
| அளவிடுவது    | மிக உயர்ந்த `release/vX.Y.Z`; `release-green` பயன்படுத்தும் அதே resolution + injection guard                                         |
| எழுதுவது     | `check:file-size --update` மற்றும் `check:complexity-ratchets --update` (இரண்டும் வடிவமைப்பிலேயே குறைக்க மட்டும் அனுமதிப்பவை)        |
| சரிபார்ப்பது | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                             |
| வழங்குவது    | release branch-க்கு எதிராக எப்போதும் தற்போதைய நிலையில் இருக்கும் ஒரே ஒரு PR — force-update செய்யப்படும்; ஒருபோதும் spam செய்யப்படாது |

ஒவ்வொரு push-க்கும் பதிலாக banking தொகுதியாகச் செய்யப்படுகிறது; ஏனெனில் அதற்கு latency தேவை இல்லை (8 மணிநேரத்திற்குள்
bank செய்யப்படும் குறைப்பு போதுமானது), ஆனால் ஒவ்வொரு merge-க்கும் இயக்குவது merge campaign-களின்போது PR branch-ஐ மீண்டும் மீண்டும்
உருவாக்குவதோடு, ஒவ்வொரு முறையும் முழுமையான ESLint ஆய்வுக்கான செலவையும் ஏற்படுத்தும். கண்டறிதல் தொடர்ந்து
push-இல் (`release-green`) நடைபெறும்; banking மட்டும் தொகுதியாகச் செய்யப்படுகிறது.

### பாதுகாப்புச் சரிபார்ப்பான்

இந்த job மனிதக் கண்காணிப்பின்றி baseline-களில் எழுதுகிறது; எனவே அதை ஏற்றுக்கொள்ளத்தக்கதாக ஆக்குவது `verify-ratchet-bank.mjs` ஆகும்.
இது `--update`-க்குப் பிந்தைய tree-ஐ `HEAD` உடன் diff செய்து, ஒவ்வொரு மாற்றமும் கீழ்க்கண்டவற்றில் ஒன்றாக இல்லாவிட்டால்,
**எந்த commit-உம் உருவாகும் முன்பே job-ஐ நிறுத்திவிடும்** — எந்த PR-உம் திறக்கப்படாது:

- ஒரு `frozen` / `testFrozen` எண் பதிவு **குறைக்கப்பட்டது** அல்லது **அகற்றப்பட்டது**
- `complexity-baseline.json` → `count` **குறைக்கப்பட்டது**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **குறைக்கப்பட்டது**

வேறு எதுவும் தோல்வியடையும்: எண்ணை உயர்த்துவது, பதிவைச் சேர்ப்பது, `cap`/`testCap`-ஐ மாற்றுவது, அல்லது
`_rebaseline_*` குறிப்பை நீக்குவது/மீண்டும் எழுதுவது (ஒவ்வொரு உச்சவரம்பும் ஏன் உள்ளது என்பதற்கான audit trail அந்தக் குறிப்புகளாகும்;
அவை கோப்புப் பதிவுகள் இருக்கும் அதே `frozen` object-இன் உள்ளே சேமிக்கப்படுகின்றன).
ஒரு cap-ஐ உயர்த்தக்கூடிய bot தற்போதைய நிலையைவிட முற்றிலும் மோசமானதாக இருக்கும். பின்னடைவு
guard: `tests/unit/verify-ratchet-bank.test.ts`.

இந்த job ஒருபோதும் `release/*`-க்கு push செய்யாது — ஒரு மனிதர் PR-ஐ merge செய்வார்; எனவே தவறான அளவீடு
மதிப்பாய்வு இல்லாமல் சேர்க்கப்பட முடியாது.

## அனுமதிப்பட்டியல் கொள்கை

முன்பே இருந்த மீறல்களால் தோல்வியடைய முடியாத ஒவ்வொரு கேட்டும் உறைந்த அனுமதிப்பட்டியலைப் பயன்படுத்துகிறது
(எ.கா., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). கொள்கை:

**மூலக் காரணத்தைச் சரிசெய்யுங்கள்; மீறல் ஏற்கனவே இருந்து, அதே PR-ல் அதைச்
சரிசெய்ய முடியாதபோது மட்டுமே அனுமதிப்பட்டியலைப் பயன்படுத்துங்கள்.**

அனுமதிப்பட்டியலில் ஒரு பதிவைச் சேர்க்கும்போது:

1. காரண விளக்கத்துடன் ஒரு கருத்தைச் சேர்க்கவும்.
2. கண்காணிப்பு issue-ஐக் குறிப்பிடவும் (எ.கா., `// #3498 — Phase 2 feature, not yet implemented`).
3. மீறலைச் சரிசெய்யும் அதே PR-ல் பதிவை அகற்றவும் — செயலில் உள்ள மீறலை இனி
   அடக்காத பழைய பதிவு, தானே ஒரு குறைபாடாகும் (செயல்படுத்தப்பட்டதும், 6A.3 பழைய-பதிவு
   அமலாக்கம், தொடர்பற்ற அனுமதிப்பட்டியல் பதிவில் கேட்டில் தோல்வியடையும்).

சோதனைகள் விரைவாக வெற்றி பெறச் செய்வதற்காக அனுமதிப்பட்டியல் பதிவுகளைச்
சேர்க்க வேண்டாம். வளர்ந்து கொண்டிருக்கும் அனுமதிப்பட்டியலுடன் பச்சை நிற கேட்,
தரத்தைப் பற்றிய தவறான நம்பிக்கையை உருவாக்குகிறது.

### உங்கள் PR-ல் ஒரு கேட் தோல்வியடையும்போது

1. **கேட் வெளியீட்டை கவனமாகப் படியுங்கள்** — எந்தக் கோப்பு அல்லது குறியீட்டு
   அடையாளங்காட்டி விதியை மீறியது என்பதை அது துல்லியமாகக் கூறுகிறது.
2. **மீறலைச் சரிசெய்யுங்கள்** — பெரும்பாலான கேட்டுகள், குறியீடு சரியானவுடன்
   வெற்றி பெறும் நிர்ணயிக்கப்பட்ட கோப்பு முறைமைச் சரிபார்ப்புகளாகும்.
3. **மீறல் முன்பே இருந்ததாக இருந்தால்** (அதாவது, அதை நீங்கள் அறிமுகப்படுத்தவில்லை,
   ஆனால் கேட் இப்போது அதைக் கண்காணிக்கிறது): காரண விளக்கக் கருத்துடனும்
   கண்காணிப்பு issue-உடனும் ஒரு அனுமதிப்பட்டியல் பதிவைச் சேர்க்கவும்.
4. **கேட் ஒரு ratchet ஆக இருந்தால்** (coverage, ESLint எச்சரிக்கைகள்,
   duplication, complexity): உங்கள் மாற்றம் அளவீட்டை மோசமாக்கியுள்ளது. அடிப்படைச்
   சிக்கலைச் சரிசெய்யவும் அல்லது (அரிதாக) மாற்றம் நோக்கமுடையதாகவும், அளவீட்டின்
   சரிவு ஏற்றுக்கொள்ளத்தக்கதாகவும் இருந்தால் `npm run quality:ratchet -- --update`
   இயக்கவும் — ஆனால் ஏன் என்று PR விளக்கத்தில் பதிவு செய்யவும்.
5. **ஆலோசனை கேட்டுகள்** (`continue-on-error: true`) தகவல் வழங்குவதற்கானவை —
   அவை merge-ஐத் தடுக்காது, ஆனால் CI சுருக்கத்தில் தோன்றும். இருந்தாலும் அவற்றைச்
   சரிசெய்யவும்.

---

## புதிய வாயிலைச் சேர்த்தல்

1. `scripts/check/check-<name>.mjs` (அல்லது `.ts`) உருவாக்கவும். கொள்கை வாயில்கள் 0/1 வெளியேறும் குறியீட்டுடன் முடிவடையும்.
   Ratchet-பாணி வாயில்கள் `collect-metrics.mjs` வழியாக `quality-metrics.json`-க்கு ஓர் அளவீட்டை வெளியிடும்.
2. `package.json`-இல் `"check:<name>": "node scripts/check/check-<name>.mjs"`-ஐச் சேர்க்கவும்.
3. பொருத்தமான பணியின் கீழ் `.github/workflows/ci.yml`-இல் அதை இணைக்கவும்
   (கொள்கை → `lint` அல்லது `docs-sync-strict`; ratchet → `quality-gate`).
4. அதற்கு அனுமதிப்பட்டியல் இருந்தால், காலாவதியான உள்ளீடுகள் தானாகக் கண்டறியப்படுவதற்காக
   `scripts/check/lib/allowlist.mjs`-இலிருந்து `reportStaleEntries()`-ஐப் பயன்படுத்தவும்.
5. வாயிலின் கண்டறிதல் தர்க்கத்தை உள்ளடக்கும் சோதனையை `tests/unit/build/`-இல் எழுதவும்.
6. இந்த ஆவணத்தைப் புதுப்பிக்கவும் (தொடர்புடைய பணியின் அட்டவணையில் ஒரு வரியைச் சேர்க்கவும்).

---

## முகவர் கருவியமைப்பு: சுழற்சிக்குள் LSP (விருப்பத் தேர்வு)

CI வாயில்களுக்கு அப்பால், OmniRoute ஒரு **விருப்பத் தேர்வான** `agent-lsp` அடித்தளத்தை
(திட்ட-நிலை `.mcp.json`, Fase 7 Task 15) வழங்குகிறது. குறியீட்டு முகவர்களுக்கு ஒரு TypeScript மொழிச் சேவையகத்தை வெளிப்படுத்த
`.mcp.json`-ஐ உருவாக்கவும்; இதனால் அவர்கள் குறியீட்டை எழுதுவதற்கு **முன்பே** குறியீடுகள் /
கண்டறிதல்களைத் தீர்மானிப்பார்கள் — மூலத்திலேயே "கற்பனையான குறியீடு" பிழைகளைக் குறைக்கும்
`typecheck:core`-க்கான compile-before-claim துணை இது. இது வேண்டுமென்றே
தானாக ஏற்றப்படுவதில்லை (MCP↔LSP பாலத்தை நீங்கள் தேர்ந்தெடுத்துச் சரிபார்க்க வேண்டும்); பழுதான உள்ளீடு ஓர்
இணைப்புப் பிழையை மட்டுமே பதிவு செய்யும், அமர்வுகளை ஒருபோதும் பாதிக்காது.

---

## பகுத்தறிவாக்க நிலுவைப் பட்டியல் (ROI மதிப்பாய்வு — கட்டம் 9 அலை 3)

இந்தப் பட்டியல் 2026-06-17 அன்று `ci.yml`-க்கு எதிராகச் சரிபார்த்து ஒருங்கிணைக்கப்பட்டது (முந்தைய பதிப்பில்
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` ஆகியவை விடுபட்டிருந்தன). ஒருங்கிணைக்கப்பட்ட தொகுப்பின் ROI மதிப்பாய்வு
பின்வரும் பகுத்தறிவாக்கத்திற்கான வேட்பாளர்களை அடையாளம் கண்டது. **ஒன்றிணைப்புகள் இயந்திரமயமான CI
மாற்றங்கள்; நிலைமாற்றங்கள்/நீக்கங்கள் இயக்குநருக்காக ஒதுக்கப்பட்ட கொள்கை முடிவுகள்.** கீழே உள்ள எதுவும்
இன்னும் செயல்படுத்தப்படவில்லை.

**மேலும் மேலே ஆவணப்படுத்தப்படாதவை** (ஆலோசனைக்குரியவை, குறைந்த சமிக்ஞை): `docs-lint` வேலை
(markdownlint + Vale, முழு வேலையிலும் `continue-on-error`) மற்றும் தனித்தனி scanner workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` என்பது
`quality-baseline.json`-ல் உள்ளது, ஆனால் `ci.yml`-ல் blocking ratchet-க்கு இணைக்கப்படவில்லை — அந்த அளவீடு
தற்போது தனிமைப்படுத்தப்பட்டுள்ளது.

### ஒன்றிணைப்பு / நகல் நீக்கம் (இயந்திரமயமானது, குறைந்த ஆபத்து)

ஒவ்வொரு வேட்பாளரும் 2026-06-17 அன்று செயல்பாட்டிலுள்ள gate நிலைக்கு எதிராகச் சரிபார்க்கப்பட்டது (நம்பு, ஆனால் சரிபார்);
பல "தெளிவான" ஒன்றிணைப்புகள் கடனை மறைத்திருந்தன, எனவே அவை **சுத்தமான drop-in மாற்றுகள் அல்ல**.

- **`check:docs-sync` இரண்டு முறை இயங்குகிறது** — `lint` வேலையில் தனித்தனியாகவும், மீண்டும் `check:docs-all`-க்குள் (`docs-sync-strict`) மற்றும் husky pre-commit hook-லும். ✅ **முடிந்தது** — தனித்தனி `lint` அழைப்பு அகற்றப்பட்டது.
- **CVE ஸ்கேனிங்** — ❌ **சுத்தமான ஒன்றிணைப்பு அல்ல.** `audit:deps` உயர் மற்றும் தீவிரமான ஆலோசனைகளைத் தடுக்கிறது (PR அல்லாத இயக்கங்களிலும், dependency manifest-ஐ மாற்றும் pull request-களிலும்) மேலும் அனைத்து ஐந்து lockfile-களிலும் முழுமையற்ற audit-களைத் தடுக்கிறது. `check:vuln-ratchet` (osv) check-in செய்யப்பட்ட baseline-க்கு எதிரான _பின்னடைவு_ ஏற்பட்டால் தோல்வியடைகிறது, மேலும் தேவைப்படும் போது அளவீடுகள் விடுபட்டிருப்பதையும் நிராகரிக்கிறது. நிலையான npm severity threshold, சார்புத் தொகுப்பு audit ரசீதுகள் மற்றும் OSV baseline சரிபார்ப்பு ஆகியவற்றைத் தக்கவைக்க இரண்டையும் வைத்திருக்கவும்.

### சார்பு ஆலோசனை விதிவிலக்குகள்

`config/quality/dependency-audit-exceptions.json` என்பது `audit:deps` மற்றும்
`check:vuln-ratchet` ஆகியவை ஒரு திருத்தம் சேர்க்க முடியாத காலத்தில் ஒதுக்கி வைக்கும் ஆலோசனைகளை வைத்திருக்கிறது
(`scripts/lib/dependency-audit-exceptions.mjs`).
ஒரு பதிவு, ஒரு பதிப்புக்குக் கீழுள்ள ஒரு தொகுப்பு, அது உள்ளடக்கும் GHSA id-கள், அதைத் தேவைப்படுத்த அனுமதிக்கப்படும் dev parent-கள்,
ஒரு `expiresAt`, கண்காணிப்பு issue மற்றும் காரணம் ஆகியவற்றைக் குறிப்பிடுகிறது. ஒரு பதிவு பின்வரும் நிபந்தனைகளில் மட்டுமே பொருந்தும்:

- அந்த lockfile-ல் திருத்தப்பட்ட பதிப்புக்குக் கீழுள்ள தொகுப்பின் ஒவ்வொரு நகலும் `dev: true` ஆகவும், பட்டியலிடப்பட்ட dev parent-களால் மட்டுமே தேவைப்படுத்தப்பட்டதாகவும் இருக்க வேண்டும் (production பாதை இருந்தால் gate தோல்வியடையும்);
- ஆலோசனை பட்டியலிடப்பட்டதாகவும் தீவிரமானதாக இல்லாததாகவும் இருக்க வேண்டும் (புதிய அல்லது தீவிரமான ஆலோசனை இன்னும் தடுக்கிறது);
- அது காலாவதியாகி இருக்கக் கூடாது, மேலும் `retireWhenLatest`-ல் உள்ள சமீபத்திய releases இன்னும் திருத்தப்பட்ட major-ஐ சார்ந்திருக்கக் கூடாது.

ஒரு பதிவைச் சேர்ப்பதும் நீட்டிப்பதும் உரிமையாளரின் முடிவு. தற்போதைய பதிவு: 8.0.0-க்குக் கீழுள்ள `tar` (#21921).

- **சுழற்சி கண்டறிதல்** — ✅ **முடிந்தது** (#15159 G-01/G-02). இங்கு இருந்த பழைய உரை `check:cycles`-ஐ "பச்சை, தேர்ந்தெடுக்கப்பட்ட" gate எனக் குறிப்பிட்டு, `check:circular-deps` (dpdm) 91 சுழற்சிகளைப் புகாரளித்ததால் அதை blocking நிலையில் வைத்திருக்க வேண்டும் என்று நியாயப்படுத்தியது. அந்தப் பச்சை நிலை **தவறான பச்சை**: `check:cycles` 5 துணை அடைவுகளில் (450 கோப்புகள்) மட்டுமே ஸ்கேன் செய்து, நிலையான `import|export … from` வடிவத்துடன் பொருந்தியவற்றை மட்டும் எடுத்துக்கொண்டது; ஒவ்வொரு `@/` மற்றும் `@omniroute/open-sse/` specifier-ஐயும் நீக்கியதால், களஞ்சியத்தில் ஆதிக்கம் செலுத்திய dynamic-import + alias சுழற்சிகளைக் காண முடியவில்லை. இது சரிசெய்யப்பட்டது: gate இப்போது `src` + `open-sse` (5023 கோப்புகள்) வழியாகச் சென்று, TypeScript AST-யிலிருந்து specifier-களைச் சேகரிக்கிறது (`import("…")` கணக்கில் எடுத்துக்கொள்ளப்படுகிறது, type-position `typeof import("…")` கணக்கில் எடுத்துக்கொள்ளப்படாது), மேலும் tsconfig `paths`-ஐத் தீர்க்கிறது. இது 0 அல்ல, **14** சுழற்சிகளைக் கண்டறிகிறது. ஏற்கெனவே இருந்த 14 சுழற்சிகளை gate PR-ல் சரிசெய்ய முடியாததால், `check:cycles` இப்போது ஒரு **ratchet** (`--ratchet`, `quality-baseline.json`-ல் `metrics.cycles.value = 14` என்ற ceiling, `direction: down`) ஆகும் — இது எந்த _பின்னடைவையும்_ தடுக்கிறது, எண்ணிக்கை குறைய மட்டுமே முடியும். CI `npm run check:cycles:ratchet`-ஐ இயக்குகிறது. குறைப்புப் பணி **A-01** உடன் தொடரும். `check:circular-deps` (dpdm) விரிவான இரண்டாவது கருத்தாக ஆலோசனை நிலையில் தொடர்கிறது.
- **சிக்கல்தன்மை** — ✅ **முடிந்தது** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ஒரு ESLint நடைப்பயணம், ruleId அடிப்படையில் எண்ணுகிறது; இதனால் cyclomatic+max-lines மற்றும் cognitive baseline-கள் சுயாதீனமாக இருக்கும்; தனிப்பட்ட `check:complexity` / `check:cognitive-complexity` ஆகியவை உள்ளூர் `--update`-க்காகத் தொடர்கின்றன.
- **`/api` மாயத்தோற்றத் தடுப்பு** — ✅ **முடிந்தது** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`-ன் ஒரே FS inventory; openapi-routes + docs-symbols ஆகியவை இன்னும் தனித்தனியாகப் புகாரளிக்கின்றன; தனிப்பட்டவை உள்ளூர் இயக்கங்களுக்காகத் தொடர்கின்றன.
- **`check:node-runtime` 11 வேலைகளில் இயங்குகிறது** — ⚠️ **குறைந்த ROI.** ஒவ்வொன்றும் தனித்தனி runner, மேலும் check <1s; ஒரு வேலையில் சுமார் 10s சேமிப்பு கிடைக்கும், ஆனால் மலிவான ஒவ்வொரு-வேலை guard-ஐ இழக்க நேரிடும். இந்த மாற்றத் தொந்தரவு மதிப்புக்குரியது அல்ல.
- **CI lint-ல் `typecheck:noimplicit:core`** — ✅ **lint வேலையிலிருந்து அகற்றப்பட்டது** (advisory `continue-on-error` ஆக இருந்தது); blocking type surface என்பது `typecheck:core` + `check:type-coverage`. உள்ளூர் script தக்கவைக்கப்பட்டுள்ளது.

### நிலைமாற்றம் / முடிவு (இயக்குநர் கொள்கை)

- `check:openapi-security-tiers` (advisory) — ❌ **சுத்தமாக நிலைமாற்ற முடியாது.** `LOCAL_ONLY_API_PREFIXES`-ன் கீழுள்ள பல `traffic-inspector` routes-ல் `x-loopback-only: true` annotation இல்லை என்று இது எச்சரிக்கிறது, ஆனால் 0-ஐ வெளியேற்றுகிறது. இதை அமல்படுத்துவதற்கு முன் அந்த annotations-ஐ `openapi.yaml`-ல் சேர்க்க வேண்டும்.
- `typecheck:noimplicit:core` (advisory) — blocking `check:type-coverage` ratchet-ஆல் பெருமளவில் உட்கொள்ளப்பட்டுள்ளது. இதை ratchet ஆக மாற்றவும் அல்லது தேவையற்ற இரண்டாவது `tsc` pass-ஐ நீக்கவும்.
- `test:vitest:ui` (இப்போது **blocking**) — முன்பிருந்த தோல்விகள் `vitest.config.ts`-ல் `// #8618` tracking comments மூலம் வெளிப்படையாக விலக்கப்பட்டுள்ளன; புதிய தோல்விகள் job-ஐத் தோல்வியடையச் செய்யும்.
- `check:secrets` (gitleaks, 3 ஆவணப்படுத்தப்பட்ட false-positive-களில் frozen செய்யப்பட்ட blocking ratchet) — 0-ஐ அடைய அந்த 3-ஐ allowlist செய்யவும், அல்லது advisory நிலைக்குத் தாழ்த்தவும். GitHub native secret-scanning + `check:public-creds` உடன் மேலெழுகிறது.
- `check:pr-evidence` (blocking, PR-body prose-ஐ grep செய்கிறது) — false-positive ஏற்படும் ஆபத்து அதிகம்; இதை நீக்கினால் Hard Rule #18 அமலாக்கம் பலவீனமடையும், எனவே இது உண்மையான கொள்கை முடிவாகும்.
- `semgrep` (advisory standalone) — OWASP குடும்பங்களுக்காக CodeQL உடன் மேலெழுகிறது; அதன் baseline-ஐ ratchet-க்கு இணைக்கவும் அல்லது நீக்கவும்.

## தொடர்புடைய ஆவணங்கள்

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
ஒவ்வொரு `src/i18n/messages/<locale>.json` கோப்பின் leaf key தொகுப்பையும் `en.json` உடன் ஒப்பிட்டு, key எப்போது சேர்க்கப்பட்டது என்பதைப் பொருட்படுத்தாமல், ஏதேனும் விடுபட்ட அல்லது கூடுதல் leaf இருந்தால் தோல்வியடையும். `__MISSING__:` placeholders இருந்ததாகக் கணக்கிடப்படும் (அவற்றின் உள்ளடக்கம் ratio gate-இன் பொறுப்பு). இது இரண்டு diff-அடிப்படையிலான/சதவீத gates-க்கு முழுமையான எதிர்மறைச் சரிபார்ப்பாகும்: `check-ui-keys-coverage` ஒவ்வொரு locale-க்கும் 80 % குறைந்தபட்ச அளவை அமல்படுத்துகிறது (சுமார் 13,000-இல் 43 key-கள் விடுபட்டிருந்தாலும் 99.7 % ஆகவே படிக்கப்படும்), மேலும் `check-new-key-coverage` PR `en.json`-இல் சேர்க்கும் key-களை மட்டுமே மதிப்பிடுகிறது. ஒரு locale batch, அதன் branch வெட்டப்பட்ட நாளின் `en.json`-இலிருந்து உருவாக்கப்பட்டு, base தொடர்ந்து key-களைச் சேர்த்துக்கொண்டிருக்கும்போது பல நாட்கள் மொழிபெயர்க்கப்படுகிறது; batch PR தானாக எந்த key-யையும் சேர்க்காது, ஆகவே batch 1 (#13044) ஒன்பது locale-களில் 43 key-கள் குறைவாகவும், batch 2 (#13660) எட்டு locale-களில் 10 key-கள் குறைவாகவும் வந்தபோது (2026-09-15), இரு sibling-களும் அமைதியாகவே இருந்தன. சிவப்பு status-ஐ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` மூலம் சரிசெய்யவும்; `extra` leaf என்பது source அதைக் கைவிட்டுவிட்டது என்பதைக் குறிக்கும் — `sync-ui-keys` அதை நீக்குகிறது (`--prune-extra`, இயல்புநிலை). `--warn` தோல்வியடையாமல் அறிக்கை அளிக்கும்.
`--catalog=cli` என்பது `bin/cli/locales` மீது அதே ஒப்பீட்டை இயக்குகிறது (`npm run i18n:check-keys:cli`); இரண்டு படிகளும் `i18n-ui-coverage` job-இல் உள்ளன. இந்த முழுமையான சரிபார்ப்பு release mode-இல் மட்டுமே இயங்கும்: feature PR `SKIP reason=pr-mode`-ஐக் காணும், மேலும் fix release refresh அல்லது translation wave-இல் இயங்கும், feature PR-இல் அல்ல; locale catalogs-ஐ மாற்றும் PR-இல், அவை ஒவ்வொன்றும் merge base-க்கு எதிராக மதிப்பிடப்படும் (`i18n-ui-coverage` job-இன் “இரண்டு முறைகள்” பகுதியைப் பார்க்கவும்).

#### `check-new-key-coverage` — new-key i18n gate

`check-ui-value-drift`-இன் sibling. அது மொழிபெயர்ப்புகள் மாற்றப்படாமல் விடப்பட்டபோது, ஆங்கில value **மறுஎழுதப்பட்டதை** கண்டறியும்; இது சில locale-களுக்கு ஒருபோதும் வழங்கப்படாத நிலையில் ஆங்கில key **சேர்க்கப்பட்டதைக்** கண்டறியும்.

`check-ui-keys-coverage` இந்த வகையைப் பார்க்க முடியாது: அது ஒவ்வொரு locale-க்கும் ஒரு சதவீதக் குறைந்தபட்ச அளவை அமல்படுத்துகிறது, மேலும் சுமார் 13,000 leaf-களில் பதினொன்று key-கள் விடுபட்டிருந்தாலும் coverage 99.9% ஆக இருக்கும். ஒரு மொழிக்கான சதவீதம், “இந்த feature மொழிபெயர்க்கப்படாமல் வெளியிடப்பட்டது” என்பதை வெளிப்படுத்த முடியாது — முழு feature ஒன்றும் உரையில்லாமல் புதிய locale-இல் சேர்ந்து, அந்த எண்ணிக்கையை ஒருபோதும் மாற்றாமல் இருக்கலாம்.

இது பதிவுசெய்யும் சம்பவம்: Orchestration Canvas-இன் Phase 3, அப்போது இருந்த 42 locale-களிலும் அதன் பதினொன்று key-களை மொழிபெயர்த்தது. சில மணி நேரங்களுக்குப் பிறகு EU-language batch (#13044) repo-வை 51 locale-களாக உயர்த்தியது, மேலும் புதிதாக வந்த ஒன்பது (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) locale-களுக்கு அவை ஒருபோதும் கிடைக்கவில்லை. `deepMergeFallback`, விடுபட்ட key-க்கு ஆங்கிலத்தை மாற்றாகப் பயன்படுத்துகிறது; ஆகவே தோல்வி நிலை வெற்று UI அல்ல, மொழிபெயர்க்கப்படாத UI — உண்மையானதும், வடிவமைப்பிலேயே அமைதியானதுமாக இருந்தது.

அதன் sibling போலவே இது **diff-aware** ஆகும்; merge base-இல் உள்ள ஆங்கிலத்தை working tree-க்கு எதிராக ஒப்பிடுவதால், முன்பிருந்த gaps அப்படியே நிலைத்திருக்கும், மேலும் gate-ஐ இயக்க migration எதுவும் தேவையில்லை.

**`__MISSING__:<english>` marker இதை நிறைவு செய்யாது (2026-09-17 முதல்).** இது முன்பு ஆவணப்படுத்தப்பட்ட ஒத்திவைப்பாக இருந்தது — runtime சரியான ஆங்கிலத்தை fallback செய்கிறது — ஆனால் 2026-09-16 அன்று எட்டு feature PR-கள் 61 key-களைச் சேர்த்து, மொழிபெயர்ப்பதற்குப் பதிலாக அனைத்து 65 locale-களிலும் marker-ஐப் பதித்தன: இந்த gate ஒவ்வொன்றையும் ஏற்றுக்கொண்டது, PR-களை எதுவும் தடுக்கவில்லை, பின்னர் blocking real-translation ratio gate release tip-இல் அனைவருக்கும் தோல்வியடைந்தது (pt-BR 3.2 % > 2.5 % + 0.5). இப்போது marker, விடுபட்ட மொழிபெயர்ப்பாக மதிப்பிடப்படுகிறது. 2026-11-13 முதல் release mode-இல் மட்டுமே: feature PR `SKIP reason=pr-mode`-ஐக் காணும், மேலும் release PR-இல் (`BASE_REF=origin/main`) cycle சேர்த்த ஒவ்வொரு key-ஐயும் gate மதிப்பிடும். release refresh அல்லது translation wave-இல் `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` மூலம் சிவப்பு status-ஐ சரிசெய்யவும், அல்லது `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, `OMNIROUTE_TRANSLATION_*` env இல்லாமல் தொடங்க மறுக்கும்) மூலம் அனைத்து locale-களிலும் இணையாகச் சரிசெய்யவும். ஆங்கிலத்திலேயே இருக்க வேண்டிய key (pinned product/engine/flag name) `scripts/i18n/untranslatable-keys.json`-இல் சேர வேண்டும்; ஒருபோதும் marker-க்கு பின்னால் இருக்கக்கூடாது. `vi`, marker-களை முற்றிலுமாகத் தடை செய்கிறது (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parked-test gate

`vitest.config.ts`-இன் `exclude` பட்டியலில் உள்ள கோப்பு இயங்காத test ஆகும், மேலும் tree-ஐப் படிப்பவர்களுக்கு அது coverage போலத் தோன்றும். `// #8618 — pre-existing failure; remove this exclusion when fixed` என்ற comment-க்குப் பின்னால் அறுபத்திரண்டு கோப்புகள் சேர்ந்து கொண்டன. #8618 issue, 2026-08-11 அன்று மூடப்பட்டது; ஆனால் அது கண்காணித்த பட்டியல் 45 entries-இலிருந்து 62 ஆக வளர்ந்தது, புதிதாக வந்த ஒவ்வொன்றும் முடக்கப்பட்ட issue-ஐச் சுட்டும் comment-ஐப் பெற்றது. பட்டியல் இறுதியாக file-by-file அளவிடப்பட்டபோது (#13204), **62-இல் 51, source மாற்றமின்றி தற்போதைய tree-க்கு எதிராக வெற்றி பெற்றன**.

உண்மையான file-க்கு resolve ஆகும் ஒவ்வொரு exclusion-மும் (a) tracking issue ஒன்றைக் குறிப்பிட வேண்டும், மேலும் (b) அளவிடப்பட்ட status-உடன் `config/quality/vitest-exclusions.json`-இல் தோன்ற வேண்டும் என்று gate வலியுறுத்துகிறது; இதனால் ஒன்றைச் சேர்ப்பது 60-entry array-இல் இன்னொரு வரியாக இல்லாமல், தனிப்பட்ட கோப்பில் review செய்யக்கூடிய diff ஆகிறது. excluded tests-ஐ இது நோக்கமுடன் மீண்டும் இயக்காது — அதற்கு சுமார் 10 நிமிடங்கள் ஆகும், மேலும் அது periodic job-க்குச் சேரும்; inventory, ஒவ்வொன்றும் கடைசியாக எப்போது அளவிடப்பட்டது என்பதைப் பதிவு செய்கிறது.
