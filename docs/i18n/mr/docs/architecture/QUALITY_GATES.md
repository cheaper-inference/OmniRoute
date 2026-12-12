# Quality Gates Reference (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

हा दस्तऐवज OmniRoute मधील सर्व CI गुणवत्ता गेट्ससाठी अधिकृत संदर्भ आहे.
यामध्ये प्रत्येक गेट, ते कशाची पडताळणी करते, ते कोणत्या CI जॉबमध्ये चालते, ते
रॅचेट बेसलाइन वापरते की उत्तीर्ण/अनुत्तीर्ण धोरण, आणि ते बिल्ड अवरोधित करते की केवळ सूचनात्मक आहे, याचे वर्णन केले आहे.

संक्षिप्त सारांश आणि अनुमतीसूची धोरणासाठी, `AGENTS.md` मधील
"Quality Gates & Ratchets" विभाग पहा. त्याच प्रणालीचे चिकित्सक मूल्यमापन, परिपक्वता वर्गीकरण आणि
साधन-स्वतंत्र प्रतिकृतीकरण योजना यांसाठी
[गुणवत्ता गेट मार्गदर्शिका](../ops/QUALITY_GATE_PLAYBOOK.md) पहा.

---

## गेट इन्व्हेंटरी आणि अंमलबजावणी प्रोफाइल

### उमेदवार प्रवेश

CI आणि Quality Gates वर्कफ्लो प्रत्येकी एक स्थिर निर्णय देतात: `Gate / CI` आणि
`Gate / Quality`. त्यांच्या आवृत्तीबद्ध प्रवेश धोरणात प्रत्येक अपस्ट्रीम जॉब आवश्यक किंवा
सल्लागार म्हणून नमूद केलेला आहे. लागू असलेला आवश्यक जॉब यशस्वी झाला पाहिजे: अनुपलब्ध,
रद्द केलेले, वगळलेले, प्रलंबित आणि अज्ञात परिणामांमुळे PASS सिद्ध होत नाही. वैध
docs-only किंवा catalog-only वर्गीकरणामुळे कोड लेन लागू न होणारी ठरू शकते;
कोड नसलेल्या PR ला त्याऐवजी `test-doc-pinned` जॉब (अट `pr-without-code`) पूर्ण करावा लागतो;
draft PR स्वीकारलेला उमेदवार नाही. `hotfix` लेबल पुरावा माफ करत नाही.

दोन्ही वर्कफ्लो main/release शाखांमध्ये जाणाऱ्या PR, `main` वरील push, मॅन्युअल dispatch
आणि merge-group इव्हेंट्सना कव्हर करतात. Push, dispatch आणि merge-group पूर्ण निवड चालवतात.
`release/**` वरील push त्यांना सुरू करत नाहीत (2026-10-18): प्रत्येक बदल त्याच्या PR वर
मॅट्रिक्स आधीच चालवून घेतो आणि विलीन झालेले संयोजन Release-Green चे काम आहे
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks आणि merge groups अशा जॉबसाठी hosted runners
वापरतात जे अन्यथा self-hosted runners निवडतात; रोलआउटपूर्वी पुरेशी hosted क्षमता
तपासली पाहिजे.

सामान्य PR जलद निवड चालवतो. प्रवेश धोरणातील `full-code` लेन्स
(package artifact, Electron smoke, Bun SQLite, ecosystem आणि protocol clients) केवळ
Mergify queue draft वर किंवा पूर्ण रनमध्ये चालतात:
`gh workflow run ci.yml --ref <branch>`. इंटिग्रेशन सुइट (`test-integration`, दोन
शार्ड्स) 2026-11-28 रोजी त्या लेन्समधून बाहेर काढण्यात आले आणि आता प्रत्येक तयार
कोड PR वर चालते: ते फक्त omni-queue बॅचमध्ये चालत असताना, इंटिग्रेशन टेस्ट मोडणारा
PR स्वतःच्या रनमध्ये हिरवा आणि बॅचमध्ये लाल होता.

Browser E2E (`test-e2e`, नऊ शार्ड्स, अट `e2e-surface`) त्याच कारणासाठी 2026-11-29 रोजी
त्या लेन्समधून बाहेर काढण्यात आले: #21442 ने डॅशबोर्ड मॉडल बदलले, स्वतःच्या CI वर E2E
वगळले आणि omni-queue बॅचमध्ये एक spec अयशस्वी झाला. पूर्ण रनमध्ये tests-only नसलेल्या
कोडसह प्रत्येक diff साठी ते अजूनही चालते. diff ने E2E surface ला स्पर्श केला असल्यास
तयार PR ते चालवतो आणि `Gate / CI` ते आवश्यक धरते; इतर PR ते वगळतात. Surface हा एक
classifier output, `e2eSurface` आहे
(`scripts/quality/classify-pr-changes.mjs` मधील `touchesE2eSurface()`), जो जॉबच्या
`if` आणि प्रवेश अटी दोन्हीकडून वाचला जातो. तो base tip च्या वर PR काय बदलतो ते वाचतो:
रन ज्या merge commit ला checkout करतो त्या commit च्या फाइल्स, त्याच्या पहिल्या parent विरुद्ध
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` सह पास केलेले). इतर flags
`base.sha..head.sha` वाचतात आणि base च्या मागे असलेल्या PR वर त्या diff मध्ये branch point
नंतर base ने केलेले बदल उलट क्रमानेही दिसतात (#21344, 103 commits मागे: 8 च्या तुलनेत
333 files). Merge commit ची यादी वाचता आली नाही तर `e2eSurface` हे `true` असते. Surface:

- इंटरफेस: `ui` change domain (`src/app/(dashboard)/**` आणि
  `src/shared/components/**`), `src/app/api/**` वगळून आणि route handlers वगळून
  उरलेले `src/app/**` (डॅशबोर्डबाहेरील पाने, layouts, `globals.css`, error
  pages) आणि vendored kit `packages/ui-kit/**`; प्रत्येक बाबतीत त्यांच्या tests आणि
  documents वगळून;
- प्रत्येक page ज्या entries मधून जाते त्या: `src/proxy.ts` आणि `src/server/authz/**`
  (authz pipeline प्रत्येक page साठी, `/login` कडे जाण्याचा मार्गही समाविष्ट करून,
  प्रवेश ठरवते), `next.config.*`, `postcss.config.*`, `package-lock.json`
  (`next`, `react` किंवा `@playwright/test` ची आवृत्ती वाढवल्याने app किंवा suite चा
  स्वतःचा runner बदलतो), `src/i18n/request.ts` आणि
  `src/i18n/routeNamespaces.generated.json`; त्यांच्या tests आणि documents वगळून;
- suite च्या स्वतःच्या files: `tests/e2e/**` मधील `*.test.*` files वगळून
  (`ecosystem`, `protocol-clients` आणि `system-failover` इतर jobs शी संबंधित आहेत;
  Playwright चे `testMatch` हे `**/*.spec.ts` आहे, त्यामुळे specs आणि त्यांच्याकडून
  import केलेले शेजारील modules यांची गणना होते),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` आणि `scripts/dev/run-next-playwright.mjs`
  (server जो Playwright सुरू करतो).

जाणीवपूर्वक वगळलेले, त्यामुळे असा PR omni-queue बॅचमध्ये आधी E2E specs पूर्ण करतो:

- फक्त `package.json`: त्यातील scripts वारंवार बदलतात आणि app बदलत नाहीत (dependency bump
  मुळे `package-lock.json` देखील बदलतो, ज्याची गणना होते);
- `public/**`: server जशा आहेत तशा serve करतो अशा static files;
- `src/i18n/messages/**`: catalog-only diff हा कोड नाही, त्यामुळे त्यासाठी E2E job ला
  आवश्यक असलेला build चालत नाही आणि translation wave release शी संबंधित असते;
- त्या paths च्या बाहेरील shared hooks आणि stores: import graph शिवाय कोणताही path prefix
  त्यांची सीमा ठरवत नाही;
- backend code: `src/app/api/**` आणि `src/app/**` अंतर्गत इतरत्र असलेला प्रत्येक Next
  route handler (`route.ts`, `.tsx`, `.js`, `.mjs`), जसे
  `src/app/a2a/route.ts` आणि `src/app/healthz/route.ts`. `src/app/(dashboard)/**`
  अंतर्गत असलेला handler `ui` domain मध्येच राहतो.

या अटीमुळे `Gate / CI` पूर्वी नऊ shards देणे आवश्यक असलेले PR, surface वरील feature PR व्यतिरिक्त:

- `main` साठीचा release PR, draft मधून बाहेर पडल्यावर: त्याचा merge commit संपूर्ण cycle
  घेऊन येतो;
- sync-back PR (`main` पुढील `release/vX.Y.Z` मध्ये आणणारे), ज्यांच्या merge मुळे
  interface file किंवा वरीलपैकी एखादी entry येते;
- `chore/derived-refresh` वरील robot PR, जेव्हा तो `config/quality/e2e-timings.json`
  बदलतो.

प्रत्येक JSON receipt मध्ये checkout केलेला SHA, workflow run आणि attempt ओळखले जातात.
CLI checkout/event SHA मधील विसंगती नाकारते. Workflow tests verdict job च्या `needs`
यादीशी policy membership बांधतात, त्यामुळे नवीन किंवा काढलेली lane गुपचूप नाहीशी होऊ
शकत नाही. Receipts त्यांच्या स्वतःच्या workflow ला कव्हर करतात, publication, deployment
किंवा विद्यमान advisory scanner च्या अंतर्गत प्रक्रियांना नाही. Branch rules मध्ये दोन्ही
check names सक्रिय करणे हा स्वतंत्र प्रशासकीय बदल आहे; हे jobs जोडल्याने branch ला
स्वतःहून संरक्षण मिळत नाही.

### Merge queue

> **2026-11-19: Mergify merge queue निवृत्त करण्यात आली** (मालकाचा निर्णय). `.mergify.yml` मध्ये
> आता queue परिभाषित केलेली नाही आणि pull request merge किंवा rewrite करणाऱ्या Mergify commands नाकारल्या जातात.
> omni-queue live mode मध्ये येईपर्यंत release PRs repository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) अंतर्गत हाताने merge केल्या जातात आणि त्यानंतर
> omni-queue द्वारे ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). खाली वर्णन केलेले Mergify drafts हाताळण्याचे workflow
> अजूनही `ci.yml` आणि `quality.yml` मध्ये आहे, परंतु आता कोणताही Mergify draft उघडला जात नाही.

`queue` label PR ला Mergify queue (`.mergify.yml`) कडे पाठवते. Mergify
`mergify/merge-queue/` branch वर draft PR उघडते, तेथे CI पूर्ण निवड चालवते आणि
`Gate / CI`, `Gate / Quality` आणि `Merge integrity (changelog + generated skills)` पास झाल्यावर मूळ PR merge होते.

dequeue केल्यानंतर push केल्याने PR नेहमी पुन्हा queue मध्ये जात नाही. त्यावर `@mergifyio queue` comment करा.

### PR title/body मधील संपादने आणि retargets

`ci.yml`, `quality.yml` आणि `api-route-typecheck.yml` हे `pull_request` `edited`
event ऐकतात, जो GitHub दोन वेगवेगळ्या गोष्टींसाठी पाठवते:

- **Base मधील बदल** (retarget, प्रत्येक release-freeze प्रमाणे). Event मध्ये
  `changes.base` असते. Run नवीन base वर head चे validation `synchronize` प्रमाणेच,
  shared concurrency group मध्ये करते, त्यामुळे जुन्या base वरील stale run रद्द होते.
- **Title किंवा body मधील संपादन** (`changes.title` किंवा `changes.body`, `changes.base` नाही). Bots प्रत्येक pull request साठी
  अनेक संपादने करतात: Mergify आपल्या drafts मध्ये queue summary लिहिते, CodeRabbit आपली
  summary लिहिते आणि Blacksmith app आपला footer लिहिते. अशा run साठी स्वतःचा concurrency group
  (`-metadata-edit-<run_id>`) घेतला जातो, त्यामुळे तो त्याच head वरील खऱ्या run ला रद्द करू शकत नाही आणि
  `Merge integrity` समाविष्ट करून प्रत्येक job skip केला जातो. Run चा निष्कर्ष `skipped` असा असतो.

ज्या `edited` event मध्ये कोणताही change नमूद केलेला नसतो, तो सर्व काही चालवतो.

Skipped job चे नाव त्याच्या unevaluated `name:` expression ने दिले जाते, त्यामुळे ज्यांचा check
consumer नावाने वाचतो (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) अशा प्रत्येक job ला expression name असते. Edit run मधील skipped job
मग आवश्यक नाव कधीच घेत नाही आणि branch rules, Mergify तसेच omni-queue साठी real run चा check त्या नावाचा
सर्वात नवीन check राहतो. आवश्यक नाव असलेला skipped check branch rules कडे passed आणि Mergify कडे
failed म्हणून वाचला जाईल; यामुळे एका प्रसंगी (2026-11-04) #18961 dequeue झाले.
omni-queue `skipped` असा निष्कर्ष आलेल्या run ला त्या head वरील real runs वर मात करू देत नाही
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
हा contract `tests/unit/ci-mergify-candidate.test.mjs` आणि
`tests/unit/merge-queue/workflows.test.mjs` मध्ये निश्चित केलेला आहे.

### Acceptance reducer मधील जतन केलेले पुरावे

`scripts/quality/validate-release-acceptance.mjs` दिलेली plan आणि तिचे
manifests reduce करते; plan संपूर्ण release pipeline व्यापते हे ती स्थापित करत नाही.
तिचे reports `releaseAcceptance: false` स्पष्टपणे सेट करतात, जरी ती plan
`VERIFIED` असली तरी. `release-acceptance.yml` workflow अजूनही shadow fixtures वापरते,
प्रत्यक्ष build, package, boot किंवा promotion receipts नाही.

जतन केलेले पुरावे verify करण्यासाठी CLI ला `--evidence-root` आवश्यक आहे. Files
`<evidence-root>/<artifact_id>/<member>` म्हणून resolve केल्या जातात आणि SHA-256 ने hash केल्या जातात.
Evidence शिवाय असलेला PASS record, गहाळ किंवा बदललेली file, असुरक्षित path किंवा symlink
verification रोखते. गहाळ files रिकाम्या successful logs इतक्याच आहेत असे मानले जात नाही.
विद्यमान SHA/run/attempt checks स्वतंत्र राहतात: जुळणारे bytes stale receipt वाचवू शकत नाहीत.
File integrity ही execution authenticity किंवा artifact promotion चा पुरावा नाही.

### Static scan inventory

Versioned npm-alias inventory आणि static-scan membership
`config/quality/gate-manifest.json` मध्ये आहेत. `package.json` विरुद्ध
script names आणि exact commands validate करण्यासाठी `npm run check:gate-manifest` चालवा;
additions, removals आणि command drift मुळे local hook तसेच CI मधील change-classification jobs दोन्ही fail होतात.
Alias हा workflow job, matrix instance किंवा test case नाही: या counts ना परस्पर बदलण्यायोग्य म्हणून
सादर करू नये.

ते execute न करता निवडलेले aliases पाहण्यासाठी `npm run quality:scan -- --list` किंवा `npm run quality:scan:fast -- --list`
वापरा. Runner npm entrypoint invoke करतो, त्यामुळे त्याचा runtime (configure केलेला Bun यासह) जतन राहतो.
Manifest त्या profiles च्या बाहेरील aliases स्वतंत्रपणे invoke केल्या जातात असे नोंदवते आणि
read-only scan profiles मध्ये maintenance commands प्रतिबंधित आहेत.

हे profiles केवळ static scan व्यापतात. ते product tests, coverage, packaging, external checks
किंवा candidate ची संपूर्ण release acceptance प्रमाणित करत नाहीत.
Workflow admission संबंधित `config/quality/admission-policy.json` आणि
`scripts/quality/admission-verdict.mjs` वापरते. Release-observer profiles स्वतंत्र राहतात;
त्यांचे लागू checks आणि receipts स्वतंत्रपणे तपासा. पूर्ण observer चे static
commands `config/quality/release-green-static-profile.json` मध्ये घोषित केलेले आहेत,
यात `audit:deps`, mutation-test selection आणि translation checks समाविष्ट आहेत. Loader package.json विरुद्ध
npm commands आणि modeled CI/Quality declarations validate करतो; shell tokens arguments म्हणून execute करण्याऐवजी
तो drift नाकारतो. Required scanner SKIP/INCOMPLETE output PASS स्थापित करू शकत नाही.
Profile त्याचे external exclusions नोंदवते आणि hosted coverage, test matrices, package किंवा deployment
evidence ची जागा घेत नाही. खालील prose inventory हा reference आहे; gate प्रत्यक्षात चालला याचा पुरावा नाही.

Scripts `scripts/check/` (policy gates) आणि `scripts/quality/` (ratchet engine) अंतर्गत आहेत.
CI चा source of truth `.github/workflows/ci.yml` आहे.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs, pushes to `main`,
dispatch आणि merge groups वरील CI ला पूरक ठरते. PRs मध्ये path-filtered जलद तपासण्या वापरल्या जातात. कायमस्वरूपी
अक्षम केलेला duplicate build काढून टाकण्यात आला आहे; प्रत्यक्ष build/package/boot तपासण्या CI मध्येच राहतात.
Unit suite आणि vitest फक्त CI मध्ये (`Unit Tests (N/16)` आणि `Vitest`) चालतात.

| Job                                              | Scope                                                                                                                               | Blocking      |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs आणि docs-all                                                                                           | होय           |
| `Fast Quality Gates`                             | Code PRs; ci.yml मधील कोणतेही job न चालवणाऱ्या static तपासण्या, new-code ratchets, TS7 ratchet, विसरलेल्या sibling tests (advisory) | होय           |
| `Impacted unit tests (TIA shadow)`               | Code PRs; बदलामुळे प्रभावित होणाऱ्या unit tests, #8084 साठी पुरावा म्हणून (`Gate / Quality` च्या बाहेर)                             | नाही          |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; changelog आणि generated skill sync                                                                                   | होय, forks सह |

#### विसरलेल्या sibling tests चा अहवाल

`npm run check:forgotten-sibling-tests` हे `Fast Quality Gates` च्या advisory step म्हणून चालते आणि
test-impact map मागील import resolver पुन्हा वापरते.
प्रत्येक बदललेल्या production module साठी, pull-request diff मध्ये candidate
test नसल्यास, ते निर्धारक
`changed module/symbol -> static consumer -> candidate sibling test` chains चा अहवाल देते. Markdown summary आणि JSON result हे
कॅलिब्रेशनसाठी `forgotten-sibling-tests` workflow artifact म्हणून जतन केले जातात आणि त्यानंतरच blocking rollout केला जाईल.

Barrel re-exports आणि dynamic imports हे केवळ resolution diagnostics आहेत; त्यांच्यामुळे कधीही
blocking finding तयार होत नाही. Reviewed exceptions येथे असतात:
`config/quality/forgotten-sibling-allowlist.json`. प्रत्येक entry मध्ये consumer आणि candidate
test यांची नावे, विशिष्ट rationale आणि GitHub issue किंवा pull request ची link देणे आवश्यक आहे. चुकीच्या
entries मुळे प्रक्रिया closed fail होते. Exceptions deleted candidate test किंवा `.skip`/`.todo`
जोडणारा diff suppress करू शकत नाहीत; assertion weakening आणि इतर masking स्वतंत्रपणे blocking असलेल्या
`check:test-masking` gate च्या अखत्यारीत राहतात.

### Job: `lint`

`main` किंवा `release/**` वरील admitted PRs मधील code changes साठी चालते. अपयश आल्यास merge रोखते.

| स्क्रिप्ट (`npm run ...`)         | वैधता तपासते                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | अवरोधक                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Node.js आवृत्ती समर्थित श्रेणीमध्ये आहे                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | होय                                      |
| `check:cycles`                    | `src/` + `open-sse/` मधील सर्व सर्क्युलर इम्पोर्ट्स (AST-आधारित, tsconfig `paths` रिझॉल्व केलेले). कोणतेही सायकल अस्तित्वात असल्यास Bare नेहमी 1 ने एक्झिट होते ( #15281 पासून fail-closed) आणि SCCs सूचीबद्ध करते. `check:cycles:ratchet` (CI मध्ये चालवले जाणारे) `quality-baseline.json` मधील `metrics.cycles` कमाल मर्यादा ओलांडल्यास अवरोधित करते — सध्या 14, `direction: down`, त्यामुळे ती फक्त कमी होऊ शकते (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | होय (ratchet)                            |
| `check:boundary`                  | `open-sse → src` कपलिंग: इंजिनमधून अॅपमध्ये होणारे युनिक फाइल-ते-फाइल इम्पोर्ट्स (`scripts/quality/measure-boundary.mjs`; edge सूची ही v4 core/module-split remediation backlog आहे). Bare = सल्लागार अहवाल (`quality:boundary` प्रमाणेच). `check:boundary:ratchet` (CI मध्ये चालवले जाणारे, तसेच `quality.yml` fast-gates ratchet loop मध्ये) `quality-baseline.json` मधील `metrics.boundaryOpenSseToSrc` कमाल मर्यादा ओलांडल्यास अवरोधित करते — मोजलेल्या 771 वर सेट केलेले, `direction: down`; `--update` केवळ ती कमी करते; PR वर base-relative (`--base-ref`, खाली पहा)                                                                                                                                                                                                                                                                                                                                                                                                                          | होय (ratchet)                            |
| `check:route-validation:t06`      | सर्व रूट्सवर Zod स्कीमा उपलब्ध आहेत (Tier 6 धोरण)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | होय                                      |
| `check:any-budget:t11`            | `@ts-expect-error // any` count does not exceed budget (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | होय                                      |
| `check:provider-consistency`      | `providers.ts` मधील प्रत्येक provider ची `providerRegistry.ts` मध्ये जुळणारी नोंद आहे (आणि उलटही, allowlist च्या मर्यादेत)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | होय                                      |
| `check:model-lifecycle`           | हाताने देखरेख केलेले तीन routing tables तपासलेल्या lifecycle snapshot (#11503) शी सुसंगत राहतात: `FITNESS_TABLE` (`taskFitness.ts`) असा कोणताही retired id score करत नाही ज्याला `REGISTRY` route करू शकते; प्रत्येक `BUILT_IN_ALIASES` target `REGISTRY` मध्ये उपस्थित आणि retired-id snapshot मध्ये अनुपस्थित आहे; `REGISTRY` मध्ये अद्याप असलेला प्रत्येक retired id forward केला जातो किंवा `allowedRetiredInCatalog` मध्ये सूचीबद्ध आहे; आणि `DEFAULT_DEGRADATION_MAP` मधील कोणताही source किंवा target त्या snapshot मध्ये retired म्हणून दिसत नाही. यावरून एखादे model सध्या live upstream द्वारे दिले जात आहे हे सिद्ध होत नाही. Offline — `config/quality/model-lifecycle.json` शी तुलना करते; हे `npm run quality:refresh-model-lifecycle` (network; CI मध्ये जोडलेले नाही) वापरून हाताने refresh केले जाते. `allowedRetiredInCatalog` हे burn-down ratchet आहे: tracking issue शिवाय त्यात नोंद जोडू नका.                                                                                 | होय                                      |
| `check:fetch-targets`             | client-side `src/` मधील प्रत्येक `fetch("/api/...")` खऱ्या `route.ts` कडे resolve होतो                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | होय                                      |
| `check:deps`                      | repo मधील प्रत्येक `package.json` मधील `npm install`-योग्य सर्व deps `dependency-allowlist.json` मध्ये आहेत; नवीन unpinned किंवा slopsquatted packages ध्वजांकित केले जातात                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | होय                                      |
| `audit:deps`                      | सर्व पाच स्वतंत्र lockfiles चे (root, Electron, OpenCode plugins v1/v2 आणि provider) npm audit. High आणि critical advisories मुळे त्या roots मधील `package.json` किंवा `package-lock.json` बदलणाऱ्या pull request ला अडथळा येतो, तसेच प्रत्येक non-PR run ला (nightly Release-Green base-red उघडतो); इतर pull requests ना warning मिळते. `config/quality/dependency-audit-exceptions.json` मधील पुनरावलोकन केलेले, कालबाह्य होणारे exceptions (जे `check:vuln-ratchet` सोबत सामायिक आहेत) dev-only package च्या सूचीबद्ध, non-critical advisories साठी लागू होऊ शकतात; खालील "Dependency advisory exceptions" पहा. गहाळ किंवा अयशस्वी audits INCOMPLETE मानले जातात आणि अडथळा निर्माण करतात. प्रत्येक scope चे lock hashes आणि reports जतन केले जातात.                                                                                                                                                                                                                                               | होय                                      |
| `check:lockfile`                  | `package-lock.json` ची अखंडता — https रजिस्ट्री, अखंडता हॅश, कोणतेही होस्ट ओव्हरराइड नाहीत                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | होय                                      |
| `check:licenses`                  | उत्पादन अवलंबितांसाठी SPDX परवाना अनुमत-सूची                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | होय                                      |
| `check:tracked-artifacts`         | कोणतेही बिल्ड आर्टिफॅक्ट / कमिट केलेले `node_modules` सिमलिंक्स नाहीत (husky pre-commit मध्येही चालते; pre-push जाणूनबुजून हलके आहे — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | होय                                      |
| `check:ai-attribution`            | PR कमिट्स, शीर्षक किंवा मुख्य मजकुरात AI/bot `Co-Authored-By` ट्रेलर किंवा AI-निर्मिती फूटर नाही — Hard Rule #16 (`quality.yml` मधील PR→`release/**` साठीच्या fast-gates लूपमध्ये — इव्हेंट पेलोड वाचते, PR नसताना no-op — आणि PR→`main` साठी `ci.yml` lint मधील फक्त PR साठीची पायरी; तसेच husky `commit-msg` हुकमध्ये; मानवी सह-लेखकांना परवानगी; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:vitest-exclusions`         | प्रत्येक Vitest exclusion मध्ये ट्रॅकिंग इश्यूचे नाव असते आणि तो `config/quality/vitest-exclusions.json` मध्ये दिसतो (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | होय                                      |
| `check:file-size`                 | स्रोत फाइल्स (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` च्या मर्यादेत राहतात आणि चाचणी फाइल्स (`*.test.ts(x)`) `testCap` च्या मर्यादेत राहतात; `file-size-baseline.json` मध्ये गोठवलेल्या (`frozen` / `testFrozen`) फाइल्स त्यांच्या नोंदवलेल्या आकारापेक्षा वाढू नयेत                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | होय                                      |
| `check:error-helper`              | एक्झिक्युटर्स/हँडलर्समधील त्रुटी प्रतिसाद `buildErrorBody()` / `sanitizeErrorMessage()` वापरतात (कठोर नियम #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | होय                                      |
| `check:migration-numbering`       | मायग्रेशन फाइलची नावे: जुनी `001`–`241` मालिका गोठवलेली आहे आणि नवीन फाइल्स `YYYYMMDDHHMMSS_<description>.sql` या स्वरूपात असतात. PR बेसच्या तुलनेत, हे काढून टाकलेले मायग्रेशन, सुसंगतता नोंदीशिवाय पुनर्नामित केलेले मायग्रेशन, तसेच अंतिम स्कीमा commutative नसलेले क्रमाबाहेरचे किंवा संपादित केलेले मायग्रेशन नाकारते. `src/lib/db/migrations/` अंतर्गत फाइल कमिटमध्ये स्टेज केली असल्यास हे husky pre-commit hook मध्येही चालते (फक्त नावे, डुप्लिकेट्स आणि गोठवलेली मालिका; बेसशी तुलना CI मध्येच राहते — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | `publicCreds.ts` बाहेर कोणतेही लिटरल OAuth `client_id`/`client_secret` किंवा Firebase Web कीज नाहीत (कठोर नियम #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | होय                                      |
| `check:db-rules`                  | `src/lib/db/` मॉड्यूल्सच्या बाहेर कच्चे SQL नाही; `localDb.ts` मधून कोणतेही बॅरल-इम्पोर्ट्स नाहीत (कठोर नियम #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | होय                                      |
| `check:known-symbols`             | त्यांच्या डिस्पॅच टेबल्समध्ये नोंदणीकृत प्रोव्हायडर एक्झिक्युटर्स, रूटिंग स्ट्रॅटेजीज आणि ट्रान्सलेटर्स डिस्कवरील फाइल्सशी जुळतात — अनाथ किंवा घोषित न केलेली चिन्हे नाहीत                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | होय                                      |
| `check:route-guard-membership`    | चाइल्ड प्रोसेस सुरू करणारा प्रत्येक रूट `isLocalOnlyPath()` द्वारे वर्गीकृत केलेला असतो (कठोर नियम #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | होय                                      |
| `check:test-discovery`            | रेपोमधील प्रत्येक `*.test.ts` / `*.spec.ts` फाइल किमान एका टेस्ट रनरद्वारे संकलित केली जाते (रॅचेट: `test-discovery-baseline.json` मधील अनाथांची यादी केवळ कमी होऊ शकते)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | होय                                      |
| `check:test-tla-order`            | `tests/unit` अंतर्गत कोणतीही `node:test` फाइल टेस्ट नोंदवत नाही, टॉप-लेव्हल `await` पर्यंत पोहोचत नाही आणि त्यानंतर आणखी टेस्ट नोंदवत नाही (#18045; रॅचेट: `test-tla-order-allowlist.json` केवळ कमी होऊ शकते)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | होय                                      |
| `check:agent-skills-sync`         | जनरेट केलेले agent-skills artifacts त्यांच्या स्रोत कॅटलॉगशी जुळतात (कोणताही फरक नाही). रिलीज मोड प्रत्येक skill तपासतो; feature PR (`pr` मोड) फक्त ज्या skills च्या जनरेट केलेल्या मजकुरात तो बदल करतो त्याच skills तपासतो — [जनरेट केलेल्या फाइल्स आणि व्युत्पन्न बेसलाइन](#generated-files-and-derived-baselines-written-at-release) पहा                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:provider-asset-provenance` | Provider लोगो/अॅसेट्समध्ये नोंदवलेली provenance entry असते                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lint:json`                       | JSON कॉन्फिगरेशन फाइल्स पार्स होतात आणि रेपोच्या lint नियमांचे पालन करतात                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | त्रुटींशिवाय TypeScript compilation (फक्त advisory warnings)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | होय                                      |
| `typecheck:noimplicit:core`       | कठोर `noImplicitAny` — पुढील दिशेने पाहणारी तपासणी; आधीपासून अस्तित्वात असलेल्या अनेक call sites साठी अद्याप annotations आवश्यक आहेत                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **सल्लागार** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `src/app/(dashboard)/**` पर्यंत मर्यादित `tsc` (#7033) — `typecheck:core` ची निवडक 27-file allowlist कोणतीही dashboard TSX फाइल समाविष्ट करत नाही आणि `next build` देखील तिचे type-check करत नाही (`next.config.mjs` मध्ये `ignoreBuildErrors: true` सेट केलेले आहे), त्यामुळे तेथील orphaned-identifier regressions (#6625/#6909) CI ला दिसत नव्हते. गोठवलेल्या प्रति-file/प्रति-TS-code count baseline विरुद्ध फरक तपासते (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` प्रमाणेच stale-enforcement पद्धत) — baselined count पेक्षा फक्त NEW errors आल्यास gate अयशस्वी होते; आधीपासून असलेली error दुरुस्त केल्यावर `--update` वापरून ratchet down करा.                                                                                                                                                                                                                                                                                                               | होय                                      |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) वर संपूर्ण-app production type check; `typecheck:core` ची 27-file allowlist आणि dashboard gate ज्या भागांना कव्हर करत नाहीत त्या सर्वांचा समावेश. `config/quality/build-typecheck-baseline.json` विरुद्ध फरक तपासते; नवीन किंवा वाढलेली प्रति-(file, code) count gate अयशस्वी करते, तर कमी झालेली count ratchet करण्याची सूचना देते. रनमध्ये नवीन किंवा वाढलेली pair आढळल्यास `--force-regressions` दिल्याशिवाय `--update` नाकारले जाते, आणि नव्याने silenced झालेली file `--force-nocheck` दिल्याशिवाय नाकारली जाते; त्यामुळे green मिळवण्यासाठी baseline विस्तृत करणे आणि कायमस्वरूपी silence मंजूर करणे ही दोन स्वतंत्र, जाणीवपूर्वक केलेली कृती आहेत. साधा `--force` नाकारला जातो. `@ts-nocheck` वापरणाऱ्या files साठी build scope `config/quality/ts-nocheck-baseline.json` विरुद्ध तपासले जाते, कारण अशी file कोणतेही diagnostics नोंदवत नाही आणि अन्यथा प्रत्येक gate पासून अदृश्य राहिली असती. | होय                                      |

#### दोन typecheck programs वेगवेगळी उत्तरे देतात

`typecheck:core` आणि `check:build-typecheck` वेगवेगळे programs वेगवेगळ्या
options अंतर्गत compile करतात आणि तीच file एका program मध्ये स्वच्छ, तर दुसऱ्यामध्ये
errors ने भरलेली असू शकते.

`tsconfig.build.json` मध्ये `"strict": false` सेट केलेले आहे, त्यामुळे `noImplicitAny` बंद
असते. Core config अधिक कडक options सह निवडक 27-file allowlist compile करते आणि प्रत्येक
entry च्या import graph चे अनुसरण करते; त्यामुळे build program मध्ये कधीही दिसत नसलेल्या
files देखील तिथे तपासल्या जातात.

फाइल typed आहे की नाही हे ठरवताना याचा परिणाम महत्त्वाचा ठरतो: **`check:build-typecheck`
अंतर्गत शून्य diagnostics म्हणजे शून्य errors असे नाही**. 26 files मधून
`@ts-nocheck` काढल्यावर build program मध्ये त्यांपैकी 23 स्वच्छ असल्याचे दिसले; त्यांपैकी
सोळा files ने strict program मध्ये सुमारे 120 implicit-any errors उघड केले. एखादी file
स्वच्छ म्हणण्यापूर्वी दोन्ही तपासा.

### जॉब: `quality-gate`

`lint` नंतर चालते (ती lint job चा ESLint report वाचते), unit shards आणि
`test-coverage` यांच्या समांतर: ती coverage पूर्ण होण्याची वाट पाहत नाही.
अपयश आल्यास merge रोखते.

| Script                       | वैधता तपासतो                                                                                                                                                            | अवरोधक                         |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `quality:collect`            | `quality-metrics.json` तयार करतो (lint जॉबच्या अहवालातील ESLint warning/error संख्या, OpenAPI आणि i18n UI coverage; या जॉबमध्ये coverage report नाही)                   | होय (ratchet च्या upstream वर) |
| `quality:ratchet`            | `quality-baseline.json` मधील `coverage.*` वगळता प्रत्येक metric मध्ये regression झालेला नाही (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)         | होय                            |
| `check:duplication`          | Code duplication (jscpd@4) `quality-baseline.json` मधील baseline पेक्षा जास्त नाही                                                                                      | होय                            |
| `check:complexity`           | File-level cyclomatic complexity cap पेक्षा जास्त नाही (core ESLint `complexity` + `max-lines-per-function`)                                                            | होय                            |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — स्वतंत्र ESLint pass; CI मध्ये दोन्ही एकत्र करून एकच `check:complexity-ratchets` step चालवला जातो              | होय                            |
| `check:dead-code`            | न वापरलेले exports / files यांचा ratchet baseline च्या तुलनेत regress होत नाही (knip)                                                                                   | होय                            |
| `check:compression-budget`   | Compression benchmark budget — प्रत्येक engine साठी token-savings floors मध्ये regression होत नाही                                                                      | होय                            |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) मध्ये regression होत नाही; `typecheck:noimplicit:core` ला मोठ्या प्रमाणात समाविष्ट करते                                         | होय                            |
| `check:codeql-ratchet`       | Open CodeQL alert count मध्ये regression होत नाही (`gh api` द्वारे वाचते; token नसल्यास graceful-skip) — refresh cadence आणि manual trigger: खालील "CodeQL ratchet" पहा | होय                            |
| `check:type-scale-ratchet`   | Kit type scale: `src/` मधील 12 px पेक्षा लहान sizes आणि `font-bold` फक्त कमी झाले पाहिजेत (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook मध्येही आहे  | होय                            |

#### Coverage ratchet `test-coverage` मध्ये चालतो

`quality-baseline.json` मधील `coverage.*` metrics चे मूल्यमापन `quality-gate` मध्ये केले जात नाही. `test-coverage` जॉब ("Coverage") त्यांचे मूल्यमापन स्वतः करतो, merged report (`coverage/coverage-summary.json`) तयार करणाऱ्या step नंतर लगेच:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` prefix ने सुरू होणारी metrics ठेवतो, तर `--except <prefix>`
  इतर प्रत्येक metric ठेवतो (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  सह collector coverage summary वाचतो आणि इतर काहीही नाही: ESLint walk नाही आणि lint
  artifact नाही, त्यामुळे `test-coverage` `lint` वर अवलंबून राहत नाही.
- `test-coverage` मधील run strict आहे: त्यात `--allow-missing` नाही, त्यामुळे report मध्ये
  नसलेली baseline मधील `coverage.*` metric job अयशस्वी करते. कोणतीही baseline metric निवडत
  नसलेला filter (prefix मधील typo) metrics शून्य असल्यामुळे यशस्वी होण्याऐवजी 2 ने exit होतो.
- Baseline मधील प्रत्येक metric चे मूल्यमापन दोनपैकी नेमक्या एका job द्वारे केले जाते;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline आणि `ci.yml` वाचते आणि
  दोन slices overlap करत असल्यास किंवा एखादी metric वगळत असल्यास अयशस्वी होते.

हा split का: पूर्वी `quality-gate` फक्त coverage summary वाचण्यासाठी `test-coverage` ची वाट
पाहत असे, त्यामुळे संपूर्ण job CI critical path च्या शेवटी जात असे आणि त्यातील `--allow-missing`
मुळे अनुपस्थित coverage report मुळे coverage ratchet skip होत असे. आता deterministic ratchets
unit shards किंवा coverage job ला जे काही घडते त्यानुसार चालतात. Coverage regression मुळे
`test-coverage` job (check "Coverage") अयशस्वी होते, आता "Quality Ratchet" नाही.

#### Unit coverage: प्रत्येक shard नुसार merged

प्रत्येक `test-unit` shard स्वतःचे raw V8 coverage fold करतो, आणि `test-coverage` निर्णय घेणाऱ्या
report मध्ये 16 results fold करतो. प्रत्येक event वर (pull request, push, omni-queue
candidate, `merge_group`, dispatch):

- प्रत्येक shard raw V8 coverage सह suite चालवतो, ते seal करतो (`prepare-v8-coverage.mjs pack`),
  sealed artifact एका partial aggregate मध्ये fold करतो (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification आणि fold `prepare` वापरतो त्यांसह) आणि ते
  `coverage-partial-<attempt>-<shard>` म्हणून upload करतो. Partial मध्ये ज्या sealed raw
  manifest मधून ते fold केले गेले तो manifest (`pack-manifest.json`, byte for byte) असतो. Green
  shard इतर काहीही upload करत नाही; red shard तरीही त्याच्या raw files
  `failed-unit-coverage-<attempt>-<shard>` म्हणून upload करतो;
- `test-coverage` प्रत्येक shard चा producer `select-v8-coverage.mjs <receipt> 16
partial` सह निवडतो (shard चा नवीनतम attempt, यशस्वी, त्याचे packaging, merge आणि upload
  steps पूर्ण झालेले: raw artifacts ने अनुसरलेला नियम, त्याच्या स्वतःच्या receipt policy
  `v8-shard-partial-provenance-v1` अंतर्गत), त्या 16 partials artifact id नुसार download करतो,
  त्यांना fold करतो (`prepare-v8-coverage.mjs combine`) आणि वरील thresholds आणि coverage
  ratchet सह c8 report render करतो.

हे बंद अवस्थेत अपयशी ठरते. `combine` चालण्यापूर्वीच partial गहाळ असल्यास, तो दुसऱ्या
attempt, run किंवा candidate चा असल्यास, त्यात बदल झाल्यास (त्याचा packed किंवा raw hash),
तो partial च्या नावाखालील raw artifact असल्यास, receipt ने निवडलेला नसल्यास, इतर partialsपेक्षा
वेगळ्या checkout root अंतर्गत merge केला असल्यास, किंवा त्याच्याकडे असलेल्या sealed manifestपेक्षा
वेगळे raw inputs, bytes किंवा candidate sources नमूद करत असल्यास job थांबवते. `prepare` आणि
`merge-shard` हे raw artifact च्या नावाखालील partial नाकारतात, आणि अपेक्षित प्रत्येक shard ने
instrumented coverage आणणे आवश्यक आहे. sealed manifest विरुद्धची तपासणी declarative आहे:
partial आणि त्याच्याकडे असलेला manifest परस्परांशी जुळतात हे ती सिद्ध करते, त्या raw files
पासूनच partial तयार केला गेला हे नाही. त्यामुळे matching manifestसह पुन्हा forged आणि sealed केलेला
partial पास होतो, जसा यापूर्वी forged raw artifact पास झाला होता. `tests/unit/build/v8-shard-partials.test.mjs`
आणि `tests/unit/build/v8-partial-selection.test.mjs` या नकारांची खात्री करतात;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflowची खात्री करते आणि त्याच्या पायऱ्या
end to end चालवते.

प्रत्यक्ष runs (46251359087 आणि 46277472990) वर मोजल्यास: shardच्या raw artifactचे वजन
2.6–2.8 GB असताना partialचे वजन 25–29 MB असते. एक shard 40–70 s अधिक चालतो:
`merge-shard` ला 55–90 s लागतात, तर त्याने बदललेला raw upload 15–26 s घेत होता. merge
आत समाविष्ट असताना मोजलेला सर्वात धीमा shard 27.8 मिनिटे चालला, म्हणजे प्रत्येक eventवर
`test-unit`च्या 35 मिनिटांच्या मर्यादेपेक्षा सुमारे 7 मिनिटे कमी. merge stepला दोन मर्यादा
आहेत, त्यामुळे अडकलेला merge step अपयशी ठरतो आणि shardकडे त्याच्या raw files तरी राहतात:
command jobच्या shellमध्ये `timeout --kill-after=30s 300` अंतर्गत चालतो, आणि stepची
6-मिनिटांची `timeout-minutes` ही runner agentची backstop मर्यादा राहते. shard 3 of
candidate b156 अडकला तेव्हा agentची एकटी मर्यादा लागू झाली नाही (job 142010779551,
job limitनंतर 30 मिनिटांनी cancel केले). त्याचा heap प्रत्येक V8 isolateसाठी 2048 MB आहे:
मुख्य thread आणि जास्तीत जास्त 4 verification threads runnerच्या 16 GBमध्ये राहतात; याउलट
प्रत्येकी 8192 MB दिल्यास 40 GB लागत होते. वेळ `test-coverage`मध्ये परत मिळतो: ते आता
raw artifacts download करत नाही (126–259 s; 21.8 GBऐवजी 211 MB partials), आधी runner disk
मोकळी करत नाही (52–147 s; तो step चालण्यापूर्वी hosted runnerवर 87 GB मोकळी जागा होती),
आणि raw fold चालवत नाही; त्यामुळे Merge + report + gateला 711–764 s लागत होते, तर
`combine`ला 26–29 s लागले.

**आकडेवारीतील एक बदल.** प्रत्येक functionच्या प्रत्येक offsetवरील execution countबाबत
per-shard fold हा प्रत्येक raw inputच्या full foldशी जुळतो (त्या runमध्ये 87,079 functionsची
तुलना झाली आणि एकाचाही count वेगळा नव्हता); statements, lines आणि functionsबाबतही तो
जुळतो, आणि ते समान होते. मात्र लगतच्या ranges कशा nested केल्या जातात याबाबत तो जुळत
नाही: merge library प्रत्येक stepवर समान count असलेल्या लगतच्या ranges जोडते, त्यामुळे
samples ज्या क्रमाने भेटतात त्यावर nesting अवलंबून असते, आणि c8 प्रत्येक rangeसाठी एक
branch मोजते. त्या runमध्ये per-shard foldने 1,360 अधिक covered branches आणि एकूण 1,359
अधिक branches मोजल्या: 84.86% हे 84.93% झाले (+0.07 point). हा पद्धतीतील एकदाच होणारा
बदल आहे, noise नाही: full foldच्या त्याच inputsचा क्रम बदलल्याने 159 raw filesच्या sampleमध्ये
10,838 पैकी जास्तीत जास्त 5 इतकाच branch count बदलला. Coverage ratchet यामुळे बदलत नाही:
`coverage.branches` (baseline 65.08, direction up) केवळ घसरण झाल्यावरच अपयशी ठरते, आणि
`--require-tighten` हे advisory आहे, तर `_policy.requireTighten` `false` आहे (velocity
phase). Baselineची पुन्हा मोजणी release करते, हा बदल नाही.

**Switch कसा ठरवला गेला.** Switch होईपर्यंत pull requestsवर per-shard merge हा full foldच्या
बाजूला shadowमध्ये चालत होता आणि `scripts/ci/compare-v8-coverage-shadow.mjs` दोन्हींची
तुलना करत होता (artifact `coverage-shadow-compare`, 14 दिवस ठेवला जात होता). त्याच्या
`acceptable`मध्ये branch totals मोजलेल्या order noiseच्या मर्यादेत (referenceच्या 0.05%)
राहणेही आवश्यक होते; वरील nesting differenceमुळे ही मर्यादा स्वाभाविकपणे ओलांडली जाते.
म्हणून switchचा निकष `equivalent` आहे: समान inputs, scripts, functions आणि source maps,
प्रत्येक offsetवर समान count, तसेच statements, lines आणि functions समान. Full fold
(`prepare`; kindचे नाव दिले नसल्यास `select-v8-coverage.mjs` अजूनही तेच पुरवते) आणि
comparison स्थानिक वापरासाठी ठेवले आहेत: त्याच sealed raw artifactsचे दोन्ही प्रकारे fold
करा आणि तुलना करा.

**ज्ञात मर्यादा.** Partialमध्ये transform evidence नसल्याने, एका shardचा source layout
दुसऱ्या shardवर project करता येत नाही: वेगवेगळ्या checkout roots अंतर्गत merge केलेले
partials `combine` सुरुवातीलाच नाकारते (`partial-checkout-roots-differ`). Hosted runners
एकाच pathखाली checkout करतात, त्यामुळे तेथील shardsमध्ये हा फरक कधीच नसतो. Pull requestचे
test shards self-hosted slotsकडे पाठवणारा repository variable (2026-10-28पासून बंद) ते
वेगवेगळ्या pathsखाली चालवतो: तो सुरू केल्यास अशा प्रत्येक pull requestचा Coverage job
partialsमध्ये तो evidence येईपर्यंत त्या नकारामुळे अपयशी ठरतो (`docs/ops/RUNNER_BOX.md`).

Execution counts बदलणारे एक प्रकरण ज्ञात आहे: function-level sample (block detail नसलेला)
जो count घेऊन येतो. V8 block detail नसलेली functions केवळ त्या कधीही चालल्या नसतील तेव्हाच
report करते, आणि 171 हजार प्रत्यक्ष function samplesमध्ये count असलेला एकही sample आढळला
नाही; incremental merge अशा पहिल्या दोन samplesपैकी पहिल्याचा count ठेवेल, त्यामुळे कोणते
samples आधी भेटतात यावर result अवलंबून राहील.

### Job: `quality-extended`

Job-level `continue-on-error` नसलेला mixed job: `--ratchet` पास करणारी step
`quality-baseline.json`च्या तुलनेतील मोजलेल्या regressionवर job अपयशी ठरवते. केवळ
`check:circular-deps` आणि scanner install step advisory आहेत (step-level
`continue-on-error: true`). External scanners `gh release download`द्वारे install होतात;
gitleaks अनुपलब्ध असल्यास `check:secrets` स्वतः skip होते (exit 0), तर त्यांचे measurement
अनुपलब्ध असल्यास `check:vuln-ratchet`, `check:workflows` आणि `check:openapi-breaking`
बंद अवस्थेत अपयशी ठरतात.

| Script                   | Validates                                                                                                                                                                                                         | Blocking                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | कोणतेही परस्परावलंबित्वाचे चक्र नाही (dpdm)                                                                                                                                                                       | **सल्लागार**                                      |
| `check:bundle-size`      | बंडलचा आकार निर्धारित मर्यादेपेक्षा जास्त नसतो; मोजता न येणारा आकार देखील अपयशी ठरतो                                                                                                                              | **--ratchet सह अवरोधक**                           |
| `check:secrets`          | गुपितांचे स्कॅनिंग (gitleaks) — बायनरी अनुपलब्ध असल्यास वगळले जाते                                                                                                                                                | **--ratchet सह अवरोधक**                           |
| `check:vuln-ratchet`     | अवलंबनांमधील असुरक्षा (osv-scanner) वाढत नाहीत — मोजमाप झाले नसल्यास `--ratchet` INCOMPLETE म्हणून अपयशी ठरतो (एक्झिट 2)                                                                                          | **--ratchet सह अवरोधक**                           |
| `check:workflows`        | वर्कफ्लो लिंट (actionlint + zizmor); स्कॅनर अनुपलब्ध/सदोष असणे, अवैध अहवाल किंवा ratchet बेसलाइन अनुपलब्ध असणे INCOMPLETE म्हणून अपयशी ठरते. वैध निष्कर्ष निवडलेल्या strict/advisory/ratchet धोरणाचे अनुसरण करतात | अंमलबजावणी आवश्यक; CI मध्ये zizmor ratchet अवरोधक |
| `check:openapi-breaking` | पिन केलेल्या इव्हेंट कमिट्सच्या तुलनेत सार्वजनिक API करार (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); आवश्यक मोजमाप अपयशी ठरल्यास प्रक्रिया बंद होते                  | **--ratchet सह अवरोधक**                           |

### जॉब: `docs-sync-strict`

`main` किंवा `release/**` मध्ये स्वीकारलेल्या PR मधील दस्तऐवज किंवा कोडमधील बदलांसाठी चालतो. अपयश आल्यास मर्ज अवरोधित करतो.  
`quality.yml` मधील `docs-gates` जॉब या बदलांसाठी `check:docs-all` देखील चालवतो.

| Script                         | Validates                                                                                                                                                        | Blocking                       |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check:docs-all`               | खालील 6 उप-गेट्स अनुक्रमाने चालवणारा मेटा-गेट                                                                                                                    | होय                            |
| ↳ `check:docs-sync`            | CHANGELOG आणि OpenAPI आवृत्ती सुसंगतता, PR मध्ये रूट संपादित केल्यास कडक `llm.txt` मिरर आणि रिलीज मोडमध्ये पूर्ण मिरर तपासण्या                                   | होय                            |
| ↳ `check:docs-counts`          | गद्य मजकुरातील संख्या (प्रदाता संख्या, स्थलांतर संख्या इ.). दोन मोड: फीचर PR वर `pr`, इतरत्र `release` — खालील "Derived values" पहा                              | होय                            |
| ↳ `check:env-doc-sync`         | `.env.example` मधील प्रत्येक env var दस्तऐवजातील तक्त्यात नोंदवलेला आहे आणि त्याउलट                                                                              | होय                            |
| ↳ `check:deprecated-versions`  | OmniRoute शी स्पष्टपणे संबंधित आवृत्त्या ध्वजांकित करतो (3.6.x आणि त्यापूर्वीच्या). तारखांकडे दुर्लक्ष करतो.                                                     | केवळ `--strict` सह             |
| ↳ `check:doc-links`            | दस्तऐवजांमधील अंतर्गत markdown दुवे वास्तविक फाइल्सकडे निर्देशित होतात (`[text]`/`(path)` स्वरूप)                                                                | होय                            |
| ↳ `check:fabricated-docs`      | दस्तऐवजांमध्ये संदर्भित रूट्स, env vars, CLI commands, hook names आणि file paths कोडबेसमध्ये अस्तित्वात आहेत. `--strict` द्वारे कठोर गेट; फ्लॅगशिवाय सौम्य अपयश. | CI मध्ये `--strict` द्वारे होय |
| `check:cli-i18n`               | CLI मधील `t()` keys `bin/cli/locales/en.json` मध्ये अस्तित्वात आहेत (दोन्ही मोड); रिलीज मोडमध्ये फक्त pt-BR / zh-CN / zh-TW यांची `en.json` सोबत समानता          | होय                            |
| `check:openapi-coverage`       | OpenAPI spec मध्ये वास्तविक रूट्सच्या ratchet केलेल्या किमान मर्यादेइतके कव्हरेज आहे                                                                             | होय                            |
| `check:openapi-security-tiers` | `openapi.yaml` मधील सुरक्षा-स्तरांच्या annotations `routeGuard.ts` मधील वर्गीकरणांशी सुसंगत आहेत                                                                 | **सल्लागार**                   |
| `check:openapi-routes`         | `openapi.yaml` मधील प्रत्येक path वास्तविक `route.ts` कडे निर्देशित होतो (भासवलेल्या माहितीविरुद्ध तपासणी)                                                       | होय                            |
| `check:docs-symbols`           | `docs/**/*.md` मधील प्रत्येक `/api/...` संदर्भ वास्तविक `route.ts` कडे निर्देशित होतो (भासवलेल्या माहितीविरुद्ध तपासणी)                                          | होय                            |
| `i18n translation drift`       | `.i18n-state.json` च्या तुलनेत `docs/i18n/**` मिरर — PR वर सल्लागार (translation wave द्वारे मिरर रीफ्रेश केले जातात), push आणि nightly वर कडक                   | PR वर **सल्लागार**             |

#### भाषांतर मिरर व्युत्पन्न फाइल्स आहेत (PR मोड विरुद्ध रिलीज मोड)

अनुवादाची लाट (`docs/i18n-*` / `chore/i18n-*`, ज्यामध्ये नियोजित
`i18n-mirror-refresh.yml` समाविष्ट आहे) आणि रिलीज रिफ्रेश अनुवादित मिरर व `.i18n-state.json`
पुन्हा लिहितात. रूट `llm.txt` मध्ये बदल करणारे फीचर PR त्याच्या यांत्रिक प्रतीही कमिट करतात. मिरर गेट्स
त्यांचा मोड `scripts/check/lib/gateMode.mjs` मधून या क्रमाने ठरवतात: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, त्यानंतर Actions इव्हेंट. स्थानिक रनसाठी डीफॉल्ट `release` असतो.

- `check:docs-sync` प्रत्येक तपासणी रिलीज मोडमध्ये चालवते. PR मोडमध्ये package.json/OpenAPI
  आवृत्त्या, रूट CHANGELOG शीर्षके आणि superseded दस्तऐवज तपासले जातात. `config/quality/derived-paths/*.json` मध्ये
  भाषांतर लेखक म्हणून घोषित केलेली हेड शाखा दोन्ही मिरर तपासण्या कडकपणे चालवते. `llm.txt` किंवा त्याच्या प्रतींमध्ये
  बदल करणारा PR कडक `llm.txt` तपासणी चालवतो आणि अनुवादित CHANGELOG मिररमध्ये बदल करणारा PR कडक CHANGELOG तपासणी
  चालवतो. दोन्ही दस्तऐवज जॉब्स diff base म्हणून Actions PR merge commit चे पहिले parent वापरतात. PR मध्ये रूट
  `llm.txt` बदलल्यास `node scripts/i18n/sync-llm-mirrors.mjs` चालवा आणि त्याचे आउटपुट रूट बदलासोबत कमिट करा.
  इतर PR साठी consistency check प्रत्येक मिरर अस्तित्वात असल्यास वारशाने आलेल्या `llm.txt` drift ला अनुमती देते,
  त्याचा `---` विभाजक कायम ठेवते आणि रूट body किंवा बहुतेक मिररमध्ये समान असलेली body यांपैकी एक बाळगते.
- `check:pr-derived-paths` रूट `llm.txt` बदलासोबत या यांत्रिक प्रतींना परवानगी देते, जेव्हा कमिट केलेल्या प्रती
  base आवृत्त्यांमधून copier च्या आउटपुटशी, त्यांच्या locale headers सहित, जुळतात. इतर भाषांतरांसाठी विद्यमान
  derived-family नियम लागू होतात.
- pre-commit hook `check-docs-sync.mjs --mode=pr` चालवतो, कारण साध्या स्थानिक रनचा डीफॉल्ट
  release मोड असतो; त्या मोडमध्ये base कडून वारशाने आलेला जुना मिरर प्रत्येक पुढील commit अडवेल,
  जोपर्यंत भाषांतराची लाट चालत नाही. Husky hook द्वारे चालवल्या जाणाऱ्या कोणत्याही mode-aware gate ला हाच नियम
  लागू होतो; hook `--mode=pr` पास करतो आणि release-मोड रन कडक निकाल देतात.
- मिरर-कंटेंट युनिट चाचण्या (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release मोड प्रत्येक locale ची खात्री करतो. PR मोडमध्ये `.i18n-state.json` नुसार
  इंग्रजी source सोबत अद्ययावत असलेल्या मिररचीच खात्री केली जाते (संपूर्ण-file hash किंवा चाचणी ज्या section ला
  pin करते त्याचा नोंदवलेला section hash) आणि जुने मिरर कारणासह वगळले जातात. `target_hash` provenance तपासण्या
  दोन्ही मोडमध्ये प्रत्येक locale साठी चालतात. Freshness प्रत्येक `## ` section साठी असते; युनिट
  `run-translation.mjs` hash करते. मोठ्या section मुळे (या फाइलचे gate inventory त्यापैकी सुमारे निम्मे आहे)
  त्यातील कोणताही बदल संबंधित मिरर जुने करतो आणि पुढील लाटेपर्यंत PR-मोड assertions ते वगळतात. इंग्रजी source मध्ये
  anchor यापुढे नसल्यास संपूर्ण-file comparison कडे fallback होते.
- `i18n translation drift` — PR वर advisory, push, nightly आणि release cut वर strict असते; त्यामुळे
  जुना मिरर रिलीजमध्ये जाऊ शकत नाही.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` म्हणूनही export केलेले, `--dry-run` सह)
ज्या PR मध्ये त्यांचा source बदलतो त्यात `llm.txt` मिरर पुन्हा लिहिते. रिलीज रिफ्रेश, भाषांतराची लाट आणि नियोजित
`i18n-mirror-refresh.yml` देखील ते चालवतात. नियोजित रिफ्रेश dry run द्वारे वारशाने आलेला drift शोधते आणि
`check:docs-all` पूर्वी प्रती sync करते.

`docs/diagrams/` अंतर्गत असलेली बारा README SVGs जनरेट केली जातात (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` त्या सर्व पुन्हा जनरेट करते). प्रत्येकासाठी byte-compare युनिट चाचणी
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) असते; release मोडमध्ये कमिट केलेली फाइल जुनी असल्यास ती
अपयशी ठरते. PR मध्ये `check:generated-artifacts` PR ने संपादित केलेल्या SVG चे मूल्यांकन करते आणि base मधील drift
रिलीज रिफ्रेशसाठी ठेवते ([जनरेट केलेल्या फाइल्स आणि रिलीजवेळी लिहिलेले derived baselines](#generated-files-and-derived-baselines-written-at-release) पहा) — आणि `check:docs-counts` त्यांच्या `<text>` nodes मधून canonical संख्या वाचते — म्हणून
outlining step प्रत्येक outlined string फाइलमध्ये अदृश्य `<text>` म्हणून ठेवते. SVG canonical-numbers तपासणी
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) मध्ये सूचीबद्ध फाइल्स वाचते:
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, तसेच `public/images/tier-flow-dark.svg` आणि `tier-flow-light.svg`; `free-forever`,
catalog-entry, recurring-pool आणि scoring-factors दावे `promise-pillars.svg`, `free-tier-budget.svg` आणि
`strategies-grid.svg` देखील वाचतात. हे generators काढत असलेल्या संख्या (provider total, MCP tools, routing strategies,
free-forever providers, …) literals मधून नव्हे तर `scripts/docs/readmeFacts.mjs` मार्फत facts snapshot
`docs/reference/derived-facts.json` मधून येतात; म्हणून कोणत्याही शाखेवर diagram पुन्हा जनरेट केल्यास कमिट केलेली
फाइल पुन्हा तयार होते. `free-tier-budget.svg` त्याच्या rows त्याच snapshot मधून (`code.freeTierBudget`, facts probe
नोंदवते तो catalog summary) काढते; म्हणून `FREE_MODEL_BUDGETS` मध्ये झालेला बदल CI लाल करण्याऐवजी पुढील
refresh वेळी card पर्यंत पोहोचतो.

### Derived values: `pr` आणि `release` gate modes

फीचर PR आपल्या base च्या स्थितीवर अवलंबून असलेली कोणतीही value लिहित नाही: provider, migration,
MCP-tool आणि strategy counts, README SVG numbers, facts snapshot. एक पायरी हे सर्व पुन्हा मोजते,
`npm run release:refresh-derived`, जी release आणि nightly
derived-refresh PR द्वारे चालवली जाते. त्यामुळे **releases दरम्यान base live code पेक्षा मागे असतो — हे जाणीवपूर्वक असते**, आणि एखाद्या sibling ने provider जोडल्यावर tree ची live code सोबत तुलना करणारा gate किंवा test प्रत्येक PR वर red होईल. Derived values चे परीक्षण करणारे gates म्हणून
दोनपैकी एका मोडमध्ये चालतात; मोड `scripts/check/lib/gateMode.mjs` द्वारे ठरवला जातो (पहिला जुळणारा पर्याय लागू होतो):

1. कमांड लाइनवर `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` पर्यावरण चल (`pr` किंवा `release`);
3. GitHub Actions इव्हेंटवरून स्वयंचलितपणे: `release/v*` नसलेला head असलेला
   `pull_request`, `merge_group`, किंवा `omni-queue/**` वरचा push → `pr`; इतर सर्व काही (push, schedule,
   dispatch, release PR `release/v* → main`, कोणतेही स्थानिक रन) → `release`.

प्रत्येक मोडमध्ये `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) कशामुळे अयशस्वी होते:

| मोड       | अयशस्वी होते                                                                                                                                                                                                                                                                                                                                                                                                     | लाइव्ह तथ्ये आवश्यक |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `release` | प्रत्येक तपासणी, ट्रीमधून गोळा केलेल्या तथ्यांशी strict equality (गेटची नेहमीची वर्तणूक): कालबाह्य संख्या, आवृत्ती, कव्हरेज किमान मर्यादा किंवा SVG क्रमांक हा STRICT drift आहे                                                                                                                                                                                                                                  | होय                 |
| `pr`      | फक्त बदलामुळे झालेले, PR base विरुद्ध त्याच claim extractors ने diff केलेले: (1) त्या तपासणी आणि फाइलसाठी base मध्ये अस्तित्वात नसलेले managed value ("PR ने managed number संपादित केला — ओळ base text वर पुनर्स्थापित करा"); (2) base मध्ये असलेला आणि head मध्ये गमावलेला आवश्यक claim. तथ्यांची गरज नसलेले content invariants release mode प्रमाणे चालतात; release-only तपासण्या सूचीबद्ध करून वगळल्या जातात | नाही                |

Agent-instruction फाइल्समध्ये कोणतीही derived count नसते: `AGENTS.md`, `llm.txt` (आणि
त्याच्या `docs/i18n/*/llm.txt` प्रती), bs `AGENTS.md` fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` आणि प्रत्येक `skills/*/SKILL.md` स्रोताकडे (उदाहरणार्थ
`src/shared/constants/routingStrategies.ts` मधील `ROUTING_STRATEGY_VALUES`) आणि त्याऐवजी
`npm run facts` कडे निर्देश करतात. "No derived counts (agent-instruction file …)" हा invariant
दोन्ही मोडमध्ये तेथे असलेली count (providers, migrations, MCP tools आणि scopes,
routing strategies, scoring factors, mode packs) आढळल्यास अयशस्वी होतो, त्यामुळे release refresh ला
instruction file पुन्हा लिहिण्याची गरज नसते.

`pr` mode मध्ये writer branches managed values संपादित करू शकतात: `chore/derived-*` (nightly refresh
PR), `release/v*`, आणि translation waves `docs/i18n-*` व `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) यांचे पुन्हा परीक्षण केले जात नाही: गेटने आधीच स्वतंत्रपणे तपासलेल्या PR ची ती बेरीज असते.

Exit codes: `0` स्वच्छ · `1` STRICT drift (किंवा `--strict` सह soft drift) किंवा managed-value
उल्लंघन · `2` पायाभूत सुविधा — code facts गोळा करता आले नाहीत (tsx probe अयशस्वी झाले किंवा
timeout झाले; timeout `OMNIROUTE_FACTS_TIMEOUT_MS` आहे, default 600000 ms) किंवा CI मध्ये PR diff
base सोडवता आला नाही. Exit 2 हे कधीही documentation divergence नसते: job पुन्हा चालवा किंवा
environment दुरुस्त करा.

प्रत्येक मोड कुठे चालतो:

| कुठे                                                                                                     | मोड                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| फीचर PR — `ci.yml` जॉब `docs-sync-strict`, `quality.yml` स्टेप "Docs accuracy"                           | `pr` (स्वयंचलित); जॉब बेस `BASE_SHA` म्हणून पास करतो आणि `fetch-depth: 2` सह चेकआउट करतो                                                                                                         |
| `merge_group`, `omni-queue/**` उमेदवार, मर्ज ट्रेनची संपूर्ण गेट सूची                                    | `pr`                                                                                                                                                                                             |
| रिलीज PR (`release/v* → main`), पुशेस, नियोजित आणि मॅन्युअल रन                                           | `release`                                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                             | HARD आयटम `OMNIROUTE_GATE_MODE=pr` सह चालतात ("बेसमुळे काही बिघडले का?"); DRIFT आयटम `derived-refresh` `npm run release:refresh-derived -- --check` चालवतो (कठोर दृश्य, बेस-रेड कधीही उघडत नाही) |
| Release (`/generate-release` टप्पे 0a आणि 1; स्किल वायरिंग हा स्वतंत्र मालक-मंजूर बदल आहे)               | `npm run release:refresh-derived` व्युत्पन्न फाइल्स लिहिते; त्यानंतर रिलीज PR च्या स्वतःच्या तपासण्या `release` मोडमध्ये चालतात                                                                  |
| `nightly-derived-refresh.yml` (दररोज, सर्वाधिक नवीन `release/vX.Y.Z`, release-freeze अंतर्गत वगळले जाते) | `npm run release:refresh-derived -- --profile=nightly`; फरक आढळल्यास `chore/derived-refresh` मधून ONE PR उघडे ठेवते; कधीही मर्ज करत नाही                                                         |

यामागील कमांड्स:

- `npm run facts` प्रत्येक व्युत्पन्न संख्या JSON म्हणून प्रिंट करते (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` एक मूल्य प्रिंट करते, `--snapshot` लाइव्ह ट्रीऐवजी कमिट केलेला स्नॅपशॉट वाचते. तथ्ये गोळा करता न आल्यास एक्झिट 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) एका पासमध्ये, या क्रमाने व्युत्पन्न
  फाइल्स पुन्हा मोजते (`--only=` साठी स्टेप आयडी): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (स्नॅपशॉट), `docker-pulls`, `numbers`
  (काउंट्स गेटची पुनर्लेखन योजना डॉक्सवर लागू केली जाते आणि नंतर त्यांच्या `docs/i18n/`
  मिरर्समध्ये नेली जाते), `readme-diagrams`, `skills` (व्युत्पन्न `SKILL.md`), `e2e-timings` (ट्रीमध्ये
  `syncE2eTimings` येईपर्यंत वगळले जाते), `ui-keys` (`en.json` मधून वगळलेल्या की काढून टाकते आणि,
  `--rewritten-since=<ref>` — डीफॉल्ट `origin/main` — सह, मागील रिलीजपासून पुन्हा लिहिलेली
  इंग्रजी मूल्ये पुन्हा रांगेत ठेवते; वातावरणात किंवा `.env` मध्ये कॉन्फिगर केलेल्या बॅकएंडद्वारे
  (`OMNIROUTE_TRANSLATION_*`, फक्त या की वाचल्या जातात) किंवा Google इंजिनद्वारे त्याच रनमध्ये मूल्यांचे
  भाषांतर केले जाते. बॅकएंड नसल्यास ते कधीही `__MISSING__` मार्कर लिहित नाही: रिलीज प्रोफाइल
  अयशस्वी होते, nightly की वगळते आणि `--allow-untranslated` ते मुद्दाम लिहिते), `llm-mirrors` आणि `verify-generated` (लिहिल्यानंतर,
  `check:generated-artifacts` आणि `check:agent-skills-sync` release मोडमध्ये यशस्वी झाले पाहिजेत;
  `--check` मध्ये आणि `--only` ने ते वगळले असताना वगळले जाते; अपयश म्हणजे एक्झिट 2).
  `changelog` स्टेप ऐच्छिक आहे (`--with-changelog`, फक्त release प्रोफाइल). `--profile=nightly`
  कधीही आवृत्तीचा दावा बदलत नाही. `-- --check` सह ते काहीही लिहित नाही आणि कोणतीही फाइल
  बदलणार असल्यास किंवा व्यवस्थापित मूल्याला मॅन्युअल संपादन आवश्यक असल्यास एक्झिट 1 देते
  (दोन्हींची सूची देऊन); पायाभूत सुविधांच्या अपयशासाठी एक्झिट 2. `--json` परिणाम JSON म्हणून
  प्रिंट करते. `docker-pulls` स्टेप Docker Hub वरील `diegosouzapw/omniroute` आणि
  `cheaperinference/omniroute` यांच्या पुल काउंट्सची बेरीज करते आणि फॉरमॅट केलेला बॅज
  `docs/badges/docker-pulls.json` मध्ये लिहिते. `--check` मध्ये ही स्टेप वगळली जाते आणि
  Docker Hub विनंती अयशस्वी झाल्यास विद्यमान बॅज फाइल तशीच ठेवून रिफ्रेश पुढे सुरू राहते.
- `docs/reference/derived-facts.json` हा शेवटच्या रिफ्रेशने वापरलेल्या तथ्यांचा स्नॅपशॉट आहे. तो फक्त
  रिफ्रेश लिहिते. README SVG जनरेटर तो वाचतात आणि PR-वेळेच्या युनिट चाचण्या कमिट केलेले डॉक्स
  व व्युत्पन्न फाइल्स त्याच्याशी तुलना करतात — लाइव्ह कोडशी कधीही नाही. संचातील एकमेव लाइव्ह तुलना
  `tests/unit/check-docs-counts-sync.test.ts` मधील "रिलीज रिफ्रेश चक्र पूर्ण करते" ही आहे:
  लाइव्ह तथ्यांसह, रिफ्रेशची पुनर्लेखन योजना मेमरीमध्ये लागू केल्यावर ती नोंदवलेली नसलेली STRICT
  तफावत ठेवत नाही आणि पुन्हा नियोजन केल्यावर काहीही बदलत नाही.

स्थानिक पातळीवर पुनरुत्पादन करण्यासाठी (स्थानिक रनचा डीफॉल्ट `release` असतो):

```bash
npm run check:docs-counts                                       # release: कठोर, लाइव्ह तथ्ये
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # फीचर PR चे मूल्यांकन कशावर केले जाते
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # रिलीजमध्ये काय पुन्हा लिहिले जाईल
```

निराकरण करता येणारा बेस नसल्यास (`BASE_SHA`/`BASE_REF` नाही, स्थानिक `origin/release/v<version>` नाही) स्थानिक
`pr` रन चेतावणी प्रिंट करतो आणि अयशस्वी होण्याऐवजी फरकाची तपासणी वगळतो.

### जॉब: `i18n-ui-coverage`

| स्क्रिप्ट                         | प्रमाणीकरण करते                                                                                                                                                                                                      | अवरोधक               |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n की कव्हरेज ≥ 65% आहे                                                                                                                                                                                         | होय (दोन्ही मोड)     |
| `check:ui-icu`                    | प्रत्येक UI कॅटलॉगमधील प्रत्येक संदेश `IntlMessageFormat` सह संकलित होतो                                                                                                                                             | होय (दोन्ही मोड)     |
| `check-ui-value-drift` (inline)   | पुन्हा लिहिलेल्या इंग्रजी **मूल्यामुळे** कोणतेही शिळे भाषांतर मागे राहत नाही                                                                                                                                         | होय (फक्त रिलीज मोड) |
| `check-new-key-coverage` (inline) | **नवीन** इंग्रजी की प्रत्येक लोकेलमध्ये भाषांतरित केलेली आहे — `__MISSING__:` मार्कर नाकारला जातो                                                                                                                    | होय (फक्त रिलीज मोड) |
| `check-key-completeness` (inline) | प्रत्येक UI कॅटलॉगमध्ये (आणि `--catalog=cli` सह, प्रत्येक CLI कॅटलॉगमध्ये) त्याच्या `en.json` मधील कींचा संच तंतोतंत असतो; `pr` मोडमध्ये, PR ने बदललेला प्रत्येक कॅटलॉग मर्ज बेसवरील स्वतःच्या आवृत्तीशी तपासला जातो | होय (दोन्ही मोड)     |
| `check-translation-ratio`         | प्रत्येक लोकेलमधील वास्तविक-भाषांतर गुणोत्तर (इंग्रजीशी समान / प्लेसहोल्डर / अनुमती-सूचीबाहेरील गहाळ नोंदी) `config/quality/i18n-translation-baseline.json` + slack पेक्षा जास्त नसावे                               | होय (फक्त रिलीज मोड) |

`fetch-depth: 0` आवश्यक आहे — मूल्य-विचलन गेट मर्ज बेसच्या तुलनेत `en.json` मधील फरक तपासते.

**दोन मोड (2026-11-13 पासून).** फीचर PR मध्ये `en.json` (आणि
`bin/cli/locales/en.json`) मध्ये की जोडल्या किंवा पुन्हा लिहिल्या जातात आणि इतर कोणत्याही लोकेलला स्पर्श केला जात नाही; `check:pr-derived-paths` (`pr-test-policy` जॉब,
`config/quality/derived-paths/translation.json` फॅमिली) असे करणाऱ्या फीचर PR ला अयशस्वी करते. इतर लोकेल प्रत्येक रिलीजमध्ये एकदा `release:refresh-derived` द्वारे पूर्ण केले जातात; हे
`scripts/i18n/sync-ui-keys.mjs` मधील `syncUiKeys()` कॉल करते (गहाळ की जोडणे, काढलेल्या की हटवणे, पुन्हा लिहिलेल्या इंग्रजीची भाषांतरे `rewrittenSinceRef` ने चिन्हांकित करणे, भाषांतर करणे), किंवा भाषांतर लाटेद्वारे पूर्ण केले जातात.
गेट्स `scripts/check/lib/gateMode.mjs` मधून मोड वाचतात: `pr` मोडमध्ये (फीचर PR,
`merge_group`, `omni-queue/**`) वरील रिलीज-मोड गेट्स `SKIP reason=pr-mode` छापून
0 स्थितीने बाहेर पडतात; `release` मोडमध्ये (रिलीज PR, `main` वरील पुश,
`workflow_dispatch`, स्थानिक रन) ते पूर्वीप्रमाणे काटेकोर असतात, आणि रिलीज PR वर फरक-जाणणाऱ्या गेट्सना
`BASE_REF=origin/main` मिळते, त्यामुळे त्या चक्रात जोडलेली किंवा पुन्हा लिहिलेली प्रत्येक की ते तपासतात. फीचर-PR चा निकाल स्थानिक पातळीवर `--mode=pr` सह पाहा.

`pr` मोडमध्येही लोकेल कॅटलॉग बदलणारा PR (भाषांतर लाट, रिलीज रिफ्रेश,
फक्त-भाषांतर दुरुस्ती) वगळला जात नाही: `check-key-completeness` त्याने बदललेल्या प्रत्येक कॅटलॉगला मर्ज बेसवरील त्याच कॅटलॉगशी (`scripts/i18n/lib/touched-catalogs.mjs`) तपासते आणि कॅटलॉगमधून गमावलेली की, `en.json` मध्ये नसलेली की, वास्तविक भाषांतर `__MISSING__:` मार्करमध्ये किंवा इंग्रजी मजकुरात बदललेले असणे, किंवा PR ने न बदललेल्या इंग्रजी स्ट्रिंगमधील प्लेसहोल्डर/टॅगशी यापुढे इंटरपोलेट न होणारे मूल्य आढळल्यास अयशस्वी होते. PR मध्ये नवीन असलेल्या कॅटलॉगमध्ये संपूर्ण `en.json` की संच असणे आवश्यक आहे. PR ने बदललेल्या कॅटलॉगसाठी, गुणोत्तर आणि CLI-साम्य गेट्सना जे दिसेल ते यामुळे तपासले जाते.

लोकेल-साम्य युनिट चाचण्या (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` द्वारे त्याच मोडचे अनुसरण करतात: `pr` मोडमध्ये त्या की-साम्य दावे वगळतात आणि मर्ज बेसपासून इंग्रजी बदललेल्या कींचे प्लेसहोल्डर साम्य रिलीज रिफ्रेशवर सोपवतात (युनिट-चाचणी जॉबचे शॅलो चेकआउट ते वाचू शकत नसल्यास प्रत्येक की). तो हेल्पर हा **एकमेव** मंजूर मोड-सशर्त वगळण्याचा मार्ग आहे:
`check:test-masking` `.skip(` आणि `{ skip: true }` मोजते, परंतु तो परत करत असलेले गणिताने ठरवलेले
`{ skip: "<reason>" }` मोजत नाही, त्यामुळे `tests/unit/locale-parity-mode.test.ts` त्याचा वापर करण्यास अनुमत चाचण्यांची यादी निश्चित करते — यामध्ये एक जोडणे म्हणजे त्या यादीत पुनरावलोकन केलेला बदल करणे होय.

#### `check-ui-value-drift` — शिळे-भाषांतर गेट

इतर गेट्स संरचनात्मक पद्धतीने पाहू शकत नाहीत अशी एकमेव i18n प्रतिगमन स्थिती शोधते: इंग्रजी मूल्य
पुन्हा लिहिले जाते आणि _मागील_ इंग्रजीवरून तयार झालेली भाषांतरे मागेच राहतात, त्यामुळे
इंग्रजीव्यतिरिक्त भाषांतील वापरकर्ते आत्मविश्वासाने लिहिलेली, पण आता चुकीची प्रत अजूनही वाचत राहतात.

हे प्रत्यक्षात लागू झाले आहे. Antigravity लॉगिन हेल्पर समाविष्ट केला तेव्हा `oauthModal.googleOAuthWarning` पुन्हा लिहिले गेले (#5203); **43 पैकी 39 लोकेल्समध्ये** ऑपरेटरना "संपूर्ण URL कॉपी करून खाली पेस्ट करा" असे सांगणारा मजकूर राहिला — त्या प्रदात्यासाठी पूर्ण होऊ न शकणारा प्रवाह. #8463 पर्यंत हे लक्षात आले नाही, कारण:

- `sync-ui-keys` फक्त **अनुपस्थित** कींची भरपाई करते, **शिळ्या** कींची कधीच नाही;
- `check-ui-keys-coverage` कीची _उपस्थिती_ मोजते, त्यामुळे शिळ्या भाषांतरालाही कव्हर केलेले मानले जाते;
- `check-translation-drift` `docs/i18n/<locale>/**.md` दस्तऐवज प्रतिरूपांचा मागोवा घेते —
  ते `src/i18n/messages/*.json` कधीही वाचत नाही. हे `docs-sync-strict` जॉबमध्ये चालते: PR वर सल्लागार स्वरूपात,
  पुश आणि रात्रीच्या रनवर काटेकोर; भाषांतर लाटेत प्रतिरूपे रिफ्रेश केली जातात, फीचर PR मध्ये नाही.

**बेसलाइनवर आधारित नाही, बदल-जागरूक.** हे मर्ज बेसमधील `en.json` ची कार्यरत ट्रीशी तुलना करते; ज्या प्रत्येक कीचे इंग्रजी मूल्य बदलले आहे, त्या कीसाठी अद्याप न बदललेले भाषांतर असलेले कोणतेही लोकेल कालबाह्य मानले जाते. यामुळे जाणूनबुजून **पूर्वीपासून असलेले कर्ज गोठवले जाते** — एखादे जुने इंग्रजी मूल्य दीर्घकाळापासून असलेल्या भाषांतरातून कोणते होते हे diff उघड करू शकत नाही, त्यामुळे हे गेट फक्त सध्याच्या बदलाने प्रभावित झालेल्या गोष्टींचेच मूल्यमापन करते. पर्याय (प्रति-की hash baseline) वापरल्यास सुमारे 600 KB आकाराची जनरेट केलेली फाइल लागेल, जी आधीच्या सर्वात मोठ्या baseline पेक्षा 3× मोठी असेल आणि प्रत्येक i18n PR मध्ये बदल घडवेल.

हे पूर्ण करण्याचे दोन मार्ग:

1. प्रभावित भाषांतर अद्ययावत करा, किंवा
2. ती मूल्ये `__MISSING__:<new english>` वर सेट करा — त्यानंतर runtime दुरुस्त केलेले इंग्रजी दाखवतो
   (`src/i18n/request.ts::deepMergeFallback`, #7258) आणि ती की भाषांतरासाठी रांगेत ठेवतो.

स्ट्रिंगचा **अर्थ** बदलला असल्यास, कीचे **नाव बदलणे** पसंत करा: नवीन कीला कालबाह्य भाषांतर वारशाने मिळू शकत नाही. #8463 मध्ये हाच नमुना वापरला गेला.

```bash
npm run i18n:check-value-drift          # कडक (CI जे चालवते)
npm run i18n:check-value-drift:warn     # फक्त अहवाल
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

बेस कॅटलॉग वाचता न आल्यास (बेस ref शिवाय shallow clone) `SKIP reason=base-unresolved` सह 0 स्थितीत बाहेर पडते; हे `check-openapi-breaking` प्रमाणेच आहे. फक्त release मोडमध्ये: feature PR इंग्रजी मजकूर पुन्हा लिहून तिथेच थांबतो; release refresh मागे राहिलेली भाषांतरे चिन्हांकित करते
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, त्याच `findStaleTranslations` चा वापर).

### Job: `i18n`

पूर्ण i18n प्रमाणीकरण मॅट्रिक्स (प्रत्येक लोकेलसाठी एक job). संपूर्ण job सल्लागार स्वरूपाचा आहे.

| Script                          | Validates                             | Blocking                                                |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------- |
| `validate_translation.py quick` | प्रत्येक लोकेलमधील भाषांतराची पूर्णता | **सल्लागार** (`continue-on-error: true` संपूर्ण job वर) |

### Job: `pr-test-policy`

फक्त pull request वर चालते.

| Script                 | Validates                                                                                                                                             | Blocking |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, किंवा `bin/` मधील production code बदलणाऱ्या PR मध्ये चाचण्या समाविष्ट किंवा अद्ययावत असणे आवश्यक आहे (Hard Rule #8) | होय      |
| `check:test-masking`   | बदललेल्या test files मुळे निव्वळ assert count कमी होत नाही किंवा `assert.ok(true)` सारखी tautology जोडली जात नाही                                     | होय      |
| `check:pr-evidence`    | बदलासाठी PR body मध्ये test/VPS evidence नमूद केलेले आहे (PR prose मध्ये grep करून Hard Rule #18 ची अंमलबजावणी करते — नाजूक, Backlog पहा)             | होय      |

### Job: `test-vitest`

`build` नंतर चालते. अयशस्वी झाल्यास merge रोखते.

| Suite            | Validates                                                | Blocking                                                                                                                                |
| ---------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | होय                                                                                                                                     |
| `test:vitest:ui` | UI component tests — vitest runner                       | **Blocking** — आधीपासूनच्या अयशस्वी चाचण्या `vitest.config.ts` मध्ये स्पष्टपणे वगळल्या आहेत; नवीन अयशस्वी चाचण्यांमुळे job अयशस्वी होते |

### Job: `test-doc-pinned`

documents किंवा message catalogs बदलणारा code नसलेल्या pull request वर चालते
(`code != 'true'` आणि `docs == 'true'` किंवा `i18n == 'true'`). अयशस्वी झाल्यास merge रोखते
(admission condition `pr-without-code`, जी job च्या `if` शी सुसंगत आहे).

अशा PR मध्ये unit, Vitest आणि integration jobs वगळल्या जातात; परंतु काही चाचण्या document किंवा
catalog फाइल म्हणून वाचतात (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 पर्यंत त्या फक्त omni-queue batch मध्ये चालत होत्या; त्यामुळे
एखाद्या docs PR मुळे त्यांपैकी एक अयशस्वी झाल्यास संपूर्ण batch लाल होत असे.

| Script                                        | Does                                                                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | बदललेल्या document किंवा catalog चे नाव घेणाऱ्या, किंवा ते समाविष्ट असलेल्या directory चे नाव घेणाऱ्या tracked test files ची यादी करते           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` मधून वाचलेल्या `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` आणि `test:vitest:ui` यांच्या commands सह ती यादी चालवते |

बदललेल्या फाइल्स pull request च्या merge commit मधून वाचल्या जातात, merge विरुद्धच्या पहिल्या parent वरून
(`git diff --name-only --no-renames HEAD^1 HEAD`): म्हणजे base tip वर PR ने केलेले बदल, rename च्या दोन्ही paths सह.
या job ला कोणताही event SHA दिला जात नाही आणि ती काहीही fetch करत नाही; checkout हा दोन-parent merge नसल्यास
ती अयशस्वी होते.

एखादी test फाइल path literal द्वारे, import द्वारे (relative किंवा `@/` आणि
`@omniroute/open-sse/` aliases मार्फत), किंवा interpolation असलेल्या template द्वारे नाव देते; template मधील
static directory मोजली जाते (`docs/i18n/${locale}/...` हे `docs/i18n` असे नाव देते). Helpers च्या एका स्तराचा
पाठपुरावा केला जातो: `tests/` किंवा `scripts/` अंतर्गत असलेला, बदललेल्या फाइलचे नाव घेणारा non-test module
ज्या प्रत्येक test मध्ये import केला आहे किंवा ज्यात त्याचा path नमूद आहे, त्या सर्व tests pin केल्या जातात.
ही निवड test चालवण्याच्या बाजूने झुकते. या job मधील कोणताही suite collect करत नसलेली फाइल
(e2e spec, किंवा sub-package ची test) job summary मध्ये सूचीबद्ध केली जाते आणि चालवली जात नाही.

रिकामी निवड कोणतेही इंस्टॉल करण्यापूर्वी job समाप्त करते. diff मध्ये कोड असल्यास job वगळला जातो: unit, Vitest आणि integration jobs प्रत्येक चाचणी चालवतात.

निवड अजूनही काय पाहू शकत नाही, आणि त्यामुळे अजूनही फक्त batch मध्येच चालते:

- दोन किंवा अधिक helper modules मधून पोहोचलेला document (helper चा helper);
- चाचणीने spawn केलेल्या script द्वारे वाचलेला document, जेव्हा script चा path literal म्हणून दिलेला नसतो, किंवा चाचणीने import केलेल्या `src/` किंवा `open-sse/` अंतर्गत module द्वारे वाचलेला document.

### Nightly workflows (शेड्यूलनुसार, सल्लागार)

हे cron schedule (आणि `workflow_dispatch`) वर चालतात, PRs वर कधीही चालत नाहीत. हे सर्व सल्लागार आहेत.

| Workflow               | Validates                                                                                                                                                   | Blocking     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | यादृच्छिक seed + मोठ्या run count सह fast-check property tests                                                                                              | **सल्लागार** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                       | **सल्लागार** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (provider secret शिवाय वगळले जातात)                                                                   | **सल्लागार** |
| `nightly-schemathesis` | जिवंत OmniRoute विरुद्ध OpenAPI contract fuzzing (schemathesis), `docs/openapi.yaml` वापरून — spec violations / हाताळले न गेलेले 500s उघड करते (Fase 8 B.4) | **सल्लागार** |
| `nightly-mutation`     | fast unit lane वरील Stryker mutation-testing score — टिकून राहिलेले mutants कमकुवत asserts दर्शवतात                                                         | **सल्लागार** |
| `nightly-compat`       | समर्थित `engines.node` ranges मधील Node engine compatibility matrix                                                                                         | **सल्लागार** |

कामगिरीचे baselines (heap, TTFB, build time) नोंदवले जातात, gate केले जात नाहीत: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) पहा.

---

## वेगाचा टप्पा (2026-08-30 → v4.0 LTS): प्रत्येक बेसलाइन 20% ने सैल

मालकाचा निर्णय (2026-08-30): v4.0 चे मॉड्युलरायझेशन पूर्ण होईपर्यंत कर्जाची मर्यादा कायम
ठेवण्यापेक्षा शिपिंगचा वेग अधिक महत्त्वाचा आहे. प्रत्येक **संख्यात्मक** रॅचेट बेसलाइन एका
ऑडिट करता येण्याजोग्या पासमध्ये 20% ने सैल करण्यात आली आहे आणि हा टप्पा
`config/quality/quality-baseline.json` मध्ये घोषित केला आहे:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| काय बदलले                                                                                                                                                                                                                    | कुठे                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — कमी असणे चांगले असलेल्या संख्यांसाठी ×1.2, जास्त असणे चांगले असलेल्या टक्केवारींसाठी ÷1.2 (coverage floor 60 कायम ठेवला, `eslintErrors` 0 राहते, `eslintWarnings` 0 → frozen suppression count च्या 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` नोंदीमध्ये प्रत्येक before → after दिले आहे)     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                             | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, प्रत्येक `frozen[*]` / `testFrozen[*]` ओळीची मर्यादा ×1.2                                                                                                                                                  | `file-size-baseline.json`                                                                              |
| प्रत्येक फाइलसाठी / प्रत्येक TS-कोडसाठीच्या संख्यात्मक मर्यादा ×1.2                                                                                                                                                          | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                          | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `_policy.requireTighten === false` असताना `--require-tighten` सल्लागार स्वरूपाचे होते                                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nightly `bank-ratchet-shrinks` थांबवले आहे (ते मोजलेली घट नोंदवून headroom पूर्ववत केले असते)                                                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

Allowlist (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) हे **बजेट नाहीत** आणि त्यांना स्पर्श केलेला नाही. पास/फेल धोरणाचे गेट (secrets, SQL नियम,
docs/env contract, i18n parity, unit tests) अपरिवर्तित आहेत — लाल टेस्ट अजूनही लाल टेस्टच आहे.

**टूलिंग**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ही
  एकदाच चालणारी सैल प्रक्रिया (`scripts/quality/relax-baselines.mjs`); समान note वापरून
  दुसऱ्यांदा चालवण्यास नकार देते.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  CI ज्या पद्धतीने करते त्याच पद्धतीने प्रत्येक संख्यात्मक गेटचे मोजमाप करते आणि प्रत्येक गेटसाठी
  उरलेले headroom छापते (`scripts/quality/baseline-headroom.mjs`). nightly `baseline-headroom`
  job workflow run summary मध्ये हे टेबल प्रकाशित करते आणि त्याचा JSON/Markdown अहवाल
  `baseline-headroom-<run_id>` म्हणून अपलोड करते; तो 90 दिवस ठेवला जातो. Warning आणि critical
  ओळी त्यांच्या cap च्या 10% च्या आत असलेले किंवा आधीच त्यापेक्षा जास्त गेलेले गेट ओळखतात.
  बजेट वापरले जात असल्याची पूर्वसूचना म्हणून या अहवालांचे पुनरावलोकन करा; दोषी गेटच्या
  `_rebaseline_*` नोंदी तपासा. Job आता कायमस्वरूपी issue तयार किंवा अद्यतनित करत नाही;
  #12149 पूर्वीच्या अहवालांचा इतिहास जतन करते.

**नवीन-कोड मोड (Clean-as-You-Code) — 2026-08-30 पासून, फक्त PR fast-path**

`pull_request` घटनांवर `quality.yml`, `check:file-size`,
`check:complexity-ratchets` आणि `check:dead-code` यांना `--base-ref <PR base SHA>` देते.
`check:complexity-ratchets` आणि `check:dead-code` साठी गेट merge-base ची तुलना
**PR ने स्पर्श केलेल्या फाइल्सपुरती मर्यादित** करून HEAD शी करते
(`scripts/check/newCodeMode.mjs`: merge-base तात्पुरत्या `git worktree` मध्ये materialize केला
जातो, तेथे आणि HEAD वर ESLint/knip चालवले जातात आणि प्रत्येक फाइलच्या संख्यांची तुलना केली जाते):

- **blocking** — PR ने बदललेल्या फाइल्समध्ये cyclomatic/cognitive violations किंवा dead exports जोडले
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` लॉगमध्ये);
- **advisory** — frozen baseline च्या तुलनेत जागतिक एकूण. वारशाने आलेला drift निरपराध PR ला
  कधीही लाल करत नाही; release reconciliation वेळी drift पुन्हा freeze केला जातो आणि headroom job
  त्यावर लक्ष ठेवते.

`check:file-size` स्वतःच्या नियमांनुसार base ref वापरते
(`scripts/check/check-file-size.mjs`, #8522):
ते tree मधील प्रत्येक source आणि test फाइल तपासते, `git show` वापरून PR base वरील प्रत्येक फाइलची
ओळींची संख्या वाचते आणि फाइल तेव्हाच अयशस्वी ठरवते जेव्हा ती तिच्या baseline ceiling पेक्षा
(`frozen` / `testFrozen`, किंवा baseline बाहेरील फाइलसाठी `cap` / `testCap`) आणि तिच्या base
size पेक्षा मोठ्या असलेल्या मर्यादेच्या पलीकडे वाढते. Base वर आधीच drift झालेली फाइल त्यामुळे
निरपराध PR ला कधीही लाल करत नाही.

`check:boundary:ratchet` हा नियम त्याच्या एकमेव संख्येलाही लागू करतो
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR इव्हेंट्सवर
`quality.yml` मधील fast-gates आणि `ci.yml` मधील lint job, दोन्ही PR चा base SHA पाठवतात,
base commit चे मापन `git archive` export मधून केले जाते, आणि `open-sse → src` edge ची
संख्या `metrics.boundaryOpenSseToSrc` आणि base वरील संख्येपैकी जी मोठी असेल, तिच्यापेक्षा
जास्त झाली तरच PR अयशस्वी ठरतो. Ceiling पेक्षा जास्त असलेला base drift
(`base drift herdado`) नोंदवला जातो, परंतु निर्दोष PR ला कधीही red केले जात नाही; push → main
मध्ये absolute ceiling कायम राहते, आणि निराकरण न होणारा base SHA warning सह त्यावर fallback होतो.

Omni-queue उमेदवार (push to `omni-queue/**`, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) पहा)
याला pull request प्रमाणेच हाताळले जाते: दोन्ही workflows उमेदवाराचा base
(`needs.changes.outputs.candidateBase`) `--base-ref` म्हणून पाठवतात, आणि
`check:ts7-diagnostics-ratchet` देखील त्याच्याविरुद्ध चालते. नवीन code gates पैकी दोन्हीसाठी
तुलनेसाठीचा base हा स्वतः तो SHA असतो, top merge commit चा पहिला parent नसतो; त्यामुळे
batch मधील प्रत्येक pull request चे परीक्षण केले जाते.

`workflow_dispatch` runs, release-green sweep आणि nightly headroom job यांच्याकडे PR base
नसतो आणि ते absolute (global) comparison कायम ठेवतात. Coverage, duplication आणि
type-coverage सध्या globalच राहतात (त्यांची tools per-file diff स्वस्तात तयार करत नाहीत) —
यांनाही याच पद्धतीने हाताळण्यासाठी उमेदवार आहेत.

**v4.0 मध्ये phase बंद करणे (LTS = पूर्वीपेक्षा अधिक कडक, "पुन्हा नेहमीसारखे" नाही)**

1. शुद्ध `release/v4.0.0` tip वर: नोंद म्हणून `npm run quality:headroom --json`, त्यानंतर
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, प्रत्येक typecheck gate चे
   `--update` — प्रत्येक baseline मोजलेल्या मूल्यापर्यंत कमी होतो.
2. `quality-baseline.json` मधून `_policy` हटवा (`--require-tighten` आणि nightly
   banking पुन्हा सक्षम होतात), तसेच `check-openapi-coverage.mjs` मध्ये
   `THRESHOLD = 36` (किंवा त्याहून अधिक) पुनर्स्थापित करा.
3. Modularization मुळे मिळालेल्या सुधारणांपेक्षा पुढे जाऊन कडकपणा वाढवा: file-size `cap`
   पुन्हा 1000 (किंवा 800) करा, coverage floors +5 करा, आणि modularized packages साठी
   dead exports 0 ठेवा.

## रॅचेट बेसलाइन (`quality-baseline.json`)

रॅचेट इंजिन (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` वाचते
आणि त्याची नुकतीच संकलित केलेल्या `quality-metrics.json` शी तुलना करते. कोणतेही मेट्रिक
त्याच्या epsilon पेक्षा अधिक घसरल्यास बिल्ड अयशस्वी होते. `ci.yml` मध्ये हे इंजिन बेसलाइनच्या
परस्पर-विसंलग्न दोन भागांवर दोनदा चालते: `test-coverage` मध्ये `--only coverage.` आणि
`quality-gate` मध्ये `--except coverage.` (पहा
[कव्हरेज रॅचेट `test-coverage` मध्ये चालते](#the-coverage-ratchet-runs-in-test-coverage)).

सध्या ट्रॅक केली जाणारी मेट्रिक्स:

| मेट्रिक               | दिशा   | अर्थ                                |
| --------------------- | ------ | ----------------------------------- |
| `eslintWarnings`      | `down` | ESLint चेतावण्यांची संख्या वाढू नये |
| `coverage.statements` | `up`   | स्टेटमेंट कव्हरेज कमी होऊ नये       |
| `coverage.lines`      | `up`   | लाइन कव्हरेज कमी होऊ नये            |
| `coverage.functions`  | `up`   | फंक्शन कव्हरेज कमी होऊ नये          |
| `coverage.branches`   | `up`   | ब्रँच कव्हरेज कमी होऊ नये           |

खरी सुधारणा झाल्यानंतर बेसलाइन अपडेट करण्यासाठी:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` फ्लॅग सध्या मोजलेली मूल्ये `quality-baseline.json` मध्ये लिहितो.
सुधारणा नोंदवणे हे रिलीज/नाईटली काम आहे, फीचर PR चे नाही: `--require-tighten`
(Fase 6A.5) केवळ रिलीज मोडमध्ये (push, schedule, रिलीज PR,
स्थानिक रन) नोंद न केलेली सुधारणा अयशस्वी ठरवते. फीचर PR मध्ये (`pr` gate mode) ते
सुधारणा माहिती म्हणून दाखवते आणि पास होते; दोन्ही मोडमध्ये regression अयशस्वी होते.
वेगाच्या टप्प्यात ते सर्वत्र सल्लागार स्वरूपाचे आहे
(`_policy.requireTighten: false`). पहा
[रिलीजच्या वेळी लिहिलेल्या जनरेटेड फाइल्स आणि व्युत्पन्न बेसलाइन](#generated-files-and-derived-baselines-written-at-release).

### CodeQL रॅचेट: रिफ्रेशची वारंवारता आणि मॅन्युअल ट्रिगर

**व्याप्ती.** पुल रिक्वेस्टवर (`ci.yml` → `quality-gate` आणि
`quality.yml` → `lint-guard` मधील `CODEQL_RATCHET_SCOPE: auto`) गेट PR ने आणलेल्या बाबींचे
मूल्यांकन करते: PR च्या स्वतःच्या विश्लेषणातील खुले CodeQL अलर्ट
(`refs/pull/N/head`, हेड कमिटवर), ज्यांचा अलर्ट क्रमांक बेस ब्रँचवर खुला नाही. PR ने
किमान एक अलर्ट आणला आणि बेसवरील संख्या व आणलेले अलर्ट मिळून
`metrics.codeqlAlerts.value` पेक्षा जास्त झाले, तरच ते अयशस्वी होते. हेडचे विश्लेषण
मिळवण्यासाठी ते `CODEQL_RATCHET_WAIT_SECONDS` (दोन्ही वर्कफ्लोमध्ये 900;
`--wait` ला त्यावर प्राधान्य), दर 60 सेकंदांनी polling करत, प्रतीक्षा करते. 5xx
त्रुटीचा एकदा पुन्हा प्रयत्न केला जातो. विश्लेषण उपलब्ध नसल्यास किंवा दुसरी API त्रुटी
आल्यास, ते खालील रिलीज व्याप्तीकडे fallback होते आणि लॉगमध्ये तसे सांगते. बेस आधीच
ceiling पेक्षा वर असल्यास, PR व्याप्ती PR तपासणीवर `::warning` annotation
("release over the CodeQL ceiling: N > M") दाखवते, मात्र PR अयशस्वी करत नाही.
स्थानिक पातळीवर PR verdict पुन्हा तयार करण्यासाठी
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` चालवा.

**रिलीज व्याप्ती कुठे ब्लॉक करते.** रिलीज व्याप्ती default branch वरील खुले अलर्ट
ceiling विरुद्ध मोजते. ती केवळ `main` वरच्या pushes वर ब्लॉक करते: `ci.yml` आणि
`quality.yml` push वर केवळ `main` आणि `omni-queue/**` साठी चालतात, omni-queue
उमेदवारावरची स्टेप `continue-on-error` असते आणि Release-Green तिला DRIFT आयटम म्हणून
नोंदवते, ज्यामुळे कधीही base-red उघडत नाही. म्हणून `main` पूर्वी, ceiling पेक्षा वर
असलेला रिलीज काहीही ब्लॉक करत नाही: 5 असलेल्या बेसमध्ये प्रत्येकी एक अलर्ट वाढवणारे
दोन PR पास होतात आणि रिलीज कोणत्याही red check शिवाय 7 वर पोहोचतो; नंतरच्या PR वर
फक्त `::warning` दिसते. पर्यायी
`validate-release-green.mjs --codeql-hard` (`off` by default; मालकाचा निर्णय)
ceiling पेक्षा वरची मोजलेली संख्या HARD करते, त्यामुळे merges रोखणारा base-red issue
उघडतो. मोजमाप वगळले गेल्यास ते DRIFT राहते. `nightly-release-green.yml` मध्ये ते
सुरू करण्यासाठी validation step वर `security-events: read` आणि
`GH_TOKEN` देखील आवश्यक आहेत. त्यांच्याशिवाय रॅचेट मोजमाप वगळते आणि आयटममध्ये
"not measured" नोंदवते.

रिलीज व्याप्ती **प्रति PR नव्हे, तर वेळापत्रकानुसार रिफ्रेश केलेली repo state वाचते.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` हे
`state: configured`, `schedule: weekly` दाखवते: प्रति-push विश्लेषण नव्हे, तर GitHub चे
default-setup scan. याचा परिणाम असा की अलर्ट **FIXES** करणारा PR merge झाल्यानंतरही,
पुढील scheduled scan होईपर्यंत रिलीज व्याप्ती जुनी, अधिक असलेली संख्या वाचत राहते.
खुले PR PR व्याप्तीत तपासले जातात, त्यामुळे कालबाह्य रिलीज संख्या त्यांना आता red करत नाही.

**मॅन्युअल रिफ्रेश**: `gh workflow run codeql.yml --ref release/vX.Y.Z` विश्लेषण
पुन्हा चालवते आणि काही मिनिटांत अलर्ट पुन्हा प्रकाशित करते. आधी
`.github/workflows/codeql.yml` वाचा — त्याच्या header मध्ये ते **फक्त
`workflow_dispatch` का आहे** हे स्पष्ट केले आहे, कारण त्याचा **GitHub च्या
"default setup" शी संघर्ष होतो** (`CodeQL analyses from advanced configurations cannot
be processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` triggers पुनर्स्थापित करण्यासाठी प्रथम **मालकाची कृती आवश्यक आहे**:
Settings → Code security → CodeQL: Default → Advanced. तो switch केल्याशिवाय
`schedule:` trigger जोडू नका — त्यातून फक्त अयशस्वी runs तयार होतील.

**संख्या कमी झाल्यानंतर बेसलाइन घट्ट करा** — `node scripts/check/check-codeql-ratchet.mjs
--update` नवीन मोजलेली संख्या `quality-baseline.json` →
`metrics.codeqlAlerts.value` मध्ये लिहिते, त्यामुळे रॅचेट जुन्या ceiling पर्यंतची
regression शांतपणे परवानगी देत नाही. कार्य केलेले उदाहरण (2026-09-02/03): PR #12502 ने
7 वास्तविक अलर्ट दुरुस्त केले (13 → 6 measured open); PR #12530 ने जुळवण्यासाठी
गोठवलेली बेसलाइन 11 → 6 घट्ट केली; त्यानंतर उरलेले 6 अलर्ट प्रति-अलर्ट
justification सह dismiss करून 0 open पर्यंत आणले गेले.

**Dismissals हा ऑपरेटरचा निर्णय आहे (Hard Rule #14)** — dismissal comment मध्ये
तांत्रिक justification नोंदवल्याशिवाय CodeQL अलर्ट कधीही dismiss करू नका:
upstream-protocol requirement साठी `won't fix`, test fixture साठी `used in tests`,
आणि CodeQL ला न दिसणाऱ्या sanitizer साठी `false positive`
(पूर्वदृष्टांत: `docs/security/ERROR_SANITIZATION.md`).

---

## चाचणी पुनर्प्रयत्न धोरण (WS5.4, v3.8.49)

पुनर्प्रयत्न प्रत्येक रनरसाठी स्वतंत्र आहे, कधीही जागतिक स्तरावर लागू होणारा नाही — सर्वत्र लागू होणारा पुनर्प्रयत्न वास्तविक प्रतिगमनांना
अदृश्य flaky चाचण्यांमध्ये रूपांतरित करतो:

| रनर              | धोरण                                                                                                                                                              | कारण                                                                                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI मध्येच `retries: 2`, तसेच `trace: on-first-retry`                                                                                                              | ब्राउझर/नेटवर्कचा वेळ खरोखरच अनिश्चित असतो; trace सह केलेला कोणताही पुनर्प्रयत्न flaky चाचणीचे निदान करता येणाऱ्या आर्टिफॅक्टमध्ये रूपांतरित करतो |
| Vitest           | कोणताही जागतिक पुनर्प्रयत्न नाही. सिद्धपणे flaky असलेल्या चाचणीसाठी स्पष्टपणे प्रति-चाचणी पुनर्प्रयत्न केला जातो (diff मध्ये दिसणारा, PR मध्ये पुनरावलोकन केलेला) | quarantine यादी रिपॉझिटरीमध्येच राहते, कधीही अस्पष्ट राहत नाही                                                                                    |
| node:test (unit) | कधीही पुनर्प्रयत्न नाही                                                                                                                                           | flaky unit चाचणी ही चाचणीतील बग आहे — ती दुरुस्त करा, पुन्हा चालवू नका                                                                            |

flake टेलिमेट्री उपलब्ध झाल्यानंतर (WS5.2/5.3) लक्ष्यित SLO: प्रत्येक चाचणीसाठी <1% flake दर
("आत्ताच दुरुस्त करा" मर्यादा), प्रत्येक पाइपलाइनसाठी ≥95% यशस्वी दर. उद्योगातील संदर्भ मूल्ये —
आपल्या स्वतःच्या मोजमापांच्या आधारे पुन्हा कॅलिब्रेट करा.

## रिलीज-स्तरीय रॅचेट ड्रिफ्ट (WS5.5, v3.8.49)

जेव्हा एखादा रॅचेट (फाइल आकार, जटिलता, eslint इशारे) PURE रिलीज
टिपवर रिग्रेस होतो — म्हणजेच मर्जेसच्या एकत्रित परिणामामुळे तो रिग्रेस झाला आणि कोणताही एक PR स्वतःच्या ब्रँचवर तो
रिग्रेशन पुन्हा निर्माण करत नाही — तेव्हा दुरुस्तीची जबाबदारी **रिलीज कॅप्टनची, एकदाच, रिलीज
ब्रँचवर** असते: एक्स्ट्रॅक्शन/रिफॅक्टरला प्राधान्य द्या; केवळ दस्तऐवजीकृत
समर्थन नोंदीसहच बेसलाइन पुन्हा निश्चित करा. कॉम्बिनेशन ड्रिफ्टचे ओझे कधीही योगदानकर्त्याच्या PR वर टाकू नका आणि
प्रत्येक PR साठी बेसलाइन पुन्हा निश्चित करू नका (त्यामुळे वास्तविक रिग्रेशन्स लपतात). प्रथम फरक ओळखा: तुमच्या PR मुळे ते झाले असे गृहीत धरण्यापूर्वी
प्रोब worktree मध्ये शुद्ध टिपविरुद्ध रेड पुन्हा निर्माण करा.

## जनरेट केलेल्या फाइल्स आणि व्युत्पन्न बेसलाइन (रिलीजच्या वेळी लिहिल्या जातात)

योजना 2026-11-13 ("व्युत्पन्न संख्या आणि मजकूर केवळ रिलीजच्या वेळी निश्चित केले जातील"): एका फीचर PR मध्ये
**स्रोत** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, स्किल कॅटलॉग,
फ्री-टियर कॅटलॉग आणि एक नवीन e2e स्पेक — बदलतो. त्या स्रोतापासून गणना केलेल्या फाइल्स पुन्हा जनरेट केल्या जात नाहीत,
आणि मोजलेली सुधारणा बेसलाइनमध्ये नोंदवली जात नाही. या फाइल्स एकदाच, रिलीज रिफ्रेश
(`release:refresh-derived`) किंवा nightly refresh PR द्वारे पुन्हा लिहिल्या जातात. यापूर्वी, प्रत्येक sibling
PR मध्ये स्वतःची पुन्हा जनरेट केलेली प्रत असे आणि पुढील merge सोबत conflict होत असे (2026-11-13: 321 पैकी 30 open
PRs ने `PROVIDER_REFERENCE.md` पुन्हा लिहिले, तर 26–28 PRs ने README diagrams पुन्हा लिहिले).

**गार्ड.** `check:pr-derived-paths` (`pr-test-policy` job) अशा फीचर PR ला अपयशी ठरवतो जी
`config/quality/derived-paths/` मधील एखाद्या family ची फाइल बदलते:

| Family      | Files                                                                                                                                                                                                                                                     | Rewritten by                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; बारा जनरेट केलेले README SVGs; `skills/*/references/**`; कोणताही custom block नसलेल्या `SKILL.md` फाइल्स | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                         | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Writers (`release/v*`, `chore/derived-*` आणि baselines साठी `chore/bank-ratchet-*`) यांना सूट आहे; तसेच
केवळ एका family मध्ये आणि तिच्या companions मध्ये बदल करणाऱ्या PR लाही सूट आहे (`generated` साठी: generator scripts,
त्यांच्या tests, agent-skill inputs — `src/shared/constants/agentSkills.ts`, हाताने लिहिलेले `skills/**`
docs, `docs/openapi.yaml` — आणि `changelog.d/**`), उदाहरणार्थ regenerated SVG सोबत hero layout मधील बदल,
किंवा ज्याची test पुन्हा जनरेट केलेल्या `SKILL.md` फाइल्स वाचते अशी skills मधील दुरुस्ती. हाताने लिहिलेला
`<!-- skill:custom-start -->` block असलेली `SKILL.md` या family मध्ये येत नाही: तिचा custom block फीचरच्या
शेजारी संपादित करता येतो.

Orphan cleanup चेही families नुसार परीक्षण केले जात नाही: merge base मध्ये तो mirror अस्तित्वात होता आणि
`<doc>` PR च्या head मध्ये यापुढे अस्तित्वात नसेल, तर PR `docs/i18n/<locale>/<doc>` हटवू शकतो आणि
`sources` मधून अशी documents काढण्यासाठीच `.i18n-state.json` संपादित करू शकतो. गार्ड त्या फाइल्स
`orphan-cleanup` अंतर्गत दाखवतो. अजूनही अस्तित्वात असलेल्या document चा mirror हटवणे violation राहते: इतर
कोणतीही pipeline त्या state चा मागोवा घेत नाही, आणि `llm.txt` व `CHANGELOG.md` mirrors चे स्वतंत्र writers आहेत.

**प्रत्येक gate mode नुसार checks** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                     | `pr` (feature PR, queue batch)                                                                                                                                                                               |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                   | प्रत्येक skill जनरेटरच्या आउटपुटशी समान असणे आवश्यक आहे                           | PR ने संपादित केलेल्या, जनरेट केलेला मजकूर (custom block च्या बाहेरील) किंवा `references/` बदललेल्या skills पुरतेच; अन्यथा `SKIP reason=pr-mode`                                                             |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | प्रत्येक SVG त्याच्या जनरेटरशी समान; प्रत्येक spec साठी timings entry असणे आवश्यक | PR ने संपादित केलेल्या artifacts पुरतेच; उर्वरितांसाठी `SKIP reason=pr-mode`; diff base नसल्यास → प्रत्येक artifact चे मूल्यांकन (fail-closed)                                                               |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | प्रत्येक SVG                                                                      | base resolve झाल्यावर PR ने संपादित केलेला SVG; `test-unit` च्या shallow PR checkout मध्ये base नसल्यामुळे, तेथे test `SKIP reason=base-unresolved` सह वगळली जाते आणि `check:generated-artifacts` तुलना करते |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | प्रत्येक spec साठी entry असणे आवश्यक                                              | SVG tests प्रमाणेच नियम (नवीन spec median weight सह चालते)                                                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                               | bank न केलेली सुधारणा अयशस्वी ठरते (`_policy` वगळता)                              | सुधारणा नोंदवली जाते, कधीही failure होत नाही; regression मात्र अजूनही अयशस्वी ठरते                                                                                                                           |

Release mode मध्ये split पूर्वी या checks कडे असलेले verdicts, exit codes आणि messages कायम राहतात; जास्तीत जास्त
एक ओळ जोडली जाते, ज्यात resolve झालेला mode नमूद केला जातो (`[agent-skills-sync] mode=release (auto: local run)`).
Tests node:test च्या `{ skip: releaseOnlyUnlessTouched(...) }` पर्यायाद्वारे वगळल्या जातात, ज्याची
`check:test-masking` report-only block मध्ये नोंद करते (ते `.skip(` किंवा `{ skip: true }` नाही, त्यामुळे
ते hard skip म्हणून मोजले जात नाही). `check:generated-artifacts` base resolve होतो त्या ठिकाणी चालते: job
`lint` (`fetch-depth: 0`), `check:agent-skills-sync` नंतर लगेच. स्थानिक पातळीवर,
`npm run check:generated-artifacts -- --mode=pr` PR वर तो step काय तपासतो ते दाखवते. `check:docs-counts` मधील
provider-total cross-check ("Provider reference total (doc vs live modules)") हा counts gate चा भाग आहे आणि
त्या gate च्या स्वतःच्या modes चे अनुसरण करतो.

जाणूनबुजून कोणत्याही family मध्ये नाहीत: लोकांनी ठरवलेल्या policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) आणि अशी ceilings जी
feature PR ला code सोबत एकत्र संपादित करावी लागू शकतात (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR ने frozen violation दुरुस्त केल्यावर
pre-commit ESLint run द्वारे pruned). `src/i18n/routeNamespaces.generated.json` देखील generated आहे, परंतु
feature PRs मध्येच राहते: app ते run time वर import करते, त्यामुळे ते refresh ची वाट पाहू शकत नाही.

## रॅचेटमधील कपात बँक करणे — खालच्या दिशेने (#8584)

रॅचेट केवळ अर्धवट स्वयंचलित आहे आणि स्वयंचलित झालेला भाग चुकीचा आहे. मर्यादा **वाढवणे** हे
दहा सेकंद लागणारे हाताने केलेले JSON संपादन आहे आणि रेड PR अनब्लॉक करण्याचा सर्वांत जलद मार्ग आहे.
मर्यादा **कमी करण्यासाठी** कोणीतरी `--update` चालवून त्याचा परिणाम कमिट करणे आवश्यक आहे — आणि
`bank-ratchet-shrinks` जॉब उपलब्ध होईपर्यंत कोणताही वर्कफ्लो ते चालवत नव्हता. मोजलेला परिणाम
(2026-07-25): 18 फ्रोझन फाइल्स आधीच 800-ओळींच्या नवीन-फाइल मर्यादेवर किंवा त्याखाली होत्या, सर्वांत वाईट
132× वर (`src/shared/validation/schemas.ts`, 19 ओळींसाठी 2,523 ची मर्यादा); जटिलतेची कमाल मर्यादा
~37 बेसलाइन-पुनर्निर्धारण नोंदींमध्ये `1794 → 2169` अशी वाढली आणि त्यात नेमकी एक
घट (−1) झाली; तसेच "पुढील चक्रात `--update` द्वारे कडक करा" असे 31 वेळा लिहिले गेले आणि
एकदाच पाळले गेले. ज्या कोडमुळे मर्यादा मिळाली त्या कोडपेक्षा अधिक काळ टिकणारी मर्यादा, पूर्ण झालेल्या प्रत्येक
विघटनाला, पुढे ती फाइल संपादित करणाऱ्या व्यक्तीसाठी वाढीच्या मुभेत शांतपणे रूपांतरित करते.

`nightly-release-green.yml` → जॉब **`bank-ratchet-shrinks`** हे चक्र पूर्ण करतो:

|         |                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------- |
| चालतो   | `schedule` (3×/दिवस) + `workflow_dispatch` — मुद्दाम **`push` वर नाही**                                 |
| मोजतो   | सर्वोच्च `release/vX.Y.Z`, `release-green` प्रमाणेच रिझोल्यूशन + इंजेक्शन गार्ड                         |
| लिहितो  | `check:file-size --update` आणि `check:complexity-ratchets --update` (दोन्ही रचनेनुसार केवळ कपात करणारे) |
| पडताळतो | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                |
| पाठवतो  | रिलीज ब्रँचविरुद्ध नेहमी अद्ययावत असलेला एक PR — सक्तीने अद्ययावत केला जातो, कधीही स्पॅम केला जात नाही  |

बँकिंग प्रत्येक पुशऐवजी बॅचमध्ये केले जाते, कारण त्यासाठी विलंबाची कोणतीही अट नाही (8 तासांच्या आत
बँक केलेली कपात पुरेशी आहे), तर प्रत्येक मर्जवर चालवल्यास मर्ज मोहिमांदरम्यान PR ब्रँच वारंवार
पुन्हा बिल्ड होईल आणि प्रत्येक वेळी संपूर्ण ESLint वॉकची किंमत मोजावी लागेल. शोध `push` वरच राहतो
(`release-green`); केवळ बँकिंग बॅचमध्ये केले जाते.

### सुरक्षा पडताळक

जॉब देखरेखीशिवाय बेसलाइन्समध्ये लिहितो, त्यामुळे `verify-ratchet-bank.mjs` मुळेच
ते स्वीकारार्ह ठरते. तो `--update` नंतरच्या ट्रीचा `HEAD` विरुद्ध diff घेतो आणि प्रत्येक बदल खालीलपैकी एक नसल्यास
**कोणताही कमिट अस्तित्वात येण्यापूर्वी जॉब रद्द करतो** — कोणताही PR उघडत नाही:

- एखादी `frozen` / `testFrozen` संख्यात्मक नोंद **कमी केलेली** किंवा **काढलेली**
- `complexity-baseline.json` → `count` **कमी केलेला**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **कमी केलेले**

इतर काहीही अपयशी ठरते: संख्या वाढवणे, नोंद जोडणे, `cap`/`testCap` बदलणे किंवा
`_rebaseline_*` नोंद हटवणे/पुन्हा लिहिणे (प्रत्येक कमाल मर्यादा का अस्तित्वात आहे याचा ऑडिट मागोवा या नोंदी आहेत
आणि त्या फाइल नोंदींसोबत त्याच `frozen` ऑब्जेक्टमध्ये साठवल्या जातात).
मर्यादा वाढवू शकणारा बॉट विद्यमान स्थितीपेक्षा निश्चितच अधिक वाईट ठरेल. रिग्रेशन
गार्ड: `tests/unit/verify-ratchet-bank.test.ts`.

जॉब कधीही `release/*` वर पुश करत नाही — मानव PR मर्ज करतो, त्यामुळे चुकीचे मोजमाप
पुनरावलोकनाशिवाय समाविष्ट होऊ शकत नाही.

## अनुमत-सूची धोरण

पूर्व-अस्तित्वात असलेल्या उल्लंघनांवर अपयशी ठरू न शकणारा प्रत्येक गेट स्थिर अनुमत-सूची वापरतो
(उदा., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). धोरण असे आहे:

**मूलभूत कारण दुरुस्त करा; उल्लंघन पूर्व-अस्तित्वात असेल आणि त्याच PR मध्ये
दुरुस्त करता येत नसेल, तेव्हाच अनुमत-सूची वापरा.**

अनुमत-सूचीत नोंद जोडताना:

1. कारण स्पष्ट करणारी टिप्पणी समाविष्ट करा.
2. ट्रॅकिंग इश्यूचा संदर्भ द्या (उदा., `// #3498 — Phase 2 feature, not yet implemented`).
3. उल्लंघन दुरुस्त करणाऱ्या त्याच PR मध्ये नोंद काढून टाका — सक्रिय उल्लंघन दडपून
   ठेवत नसलेली जुनी नोंद स्वतःच एक दोष आहे (अंमलात आल्यानंतर 6A.3 stale-enforcement
   अनाथ अनुमत-सूची नोंदीसाठी गेट अयशस्वी करेल).

चाचण्या लवकर पास व्हाव्यात म्हणून अनुमत-सूची नोंदी जोडू नका. वाढत्या अनुमत-सूचीसह
हिरवा गेट हा गुणवत्तेचा भ्रामक आभास असतो.

### तुमच्या PR मध्ये गेट अयशस्वी झाल्यावर

1. **गेटचे आउटपुट काळजीपूर्वक वाचा** — नियमाचे उल्लंघन करणारी नेमकी फाइल किंवा
   सिम्बॉल ते सांगते.
2. **उल्लंघन दुरुस्त करा** — बहुतेक गेट हे निर्धारक फाइलसिस्टम तपासण्या असतात आणि
   कोड योग्य होताच पास होतात.
3. **उल्लंघन पूर्व-अस्तित्वात असल्यास** (म्हणजे तुम्ही ते आणलेले नाही, परंतु गेट आता
   त्याचा समावेश करते): कारण स्पष्ट करणारी टिप्पणी आणि ट्रॅकिंग इश्यू यांसह अनुमत-सूची
   नोंद जोडा.
4. **गेट रॅचेट असल्यास** (कव्हरेज, ESLint चेतावण्या, डुप्लिकेशन, गुंतागुंत):
   तुमच्या बदलामुळे मेट्रिक खराब झाली आहे. मूलभूत समस्या दुरुस्त करा किंवा
   (क्वचित प्रसंगी) `npm run quality:ratchet -- --update` चालवा, जर बदल हेतुपुरस्सर
   असेल आणि मेट्रिकमधील घसरण स्वीकारार्ह असेल — परंतु PR वर्णनात त्याचे कारण
   नोंदवा.
5. **सल्लागार गेट** (`continue-on-error: true`) माहितीपुरते असतात — ते मर्जला अडथळा
   आणत नाहीत, परंतु CI सारांशात दिसतात. तरीही ते दुरुस्त करा.

---

## नवीन गेट जोडणे

1. `scripts/check/check-<name>.mjs` (किंवा `.ts`) तयार करा. धोरण गेट 0/1 एक्झिट करतात.
   रॅचेट-शैलीचे गेट `collect-metrics.mjs` द्वारे `quality-metrics.json` मध्ये मेट्रिक उत्सर्जित करतात.
2. `package.json` मध्ये `"check:<name>": "node scripts/check/check-<name>.mjs"` जोडा.
3. योग्य जॉबअंतर्गत `.github/workflows/ci.yml` मध्ये ते जोडा
   (धोरण → `lint` किंवा `docs-sync-strict`; रॅचेट → `quality-gate`).
4. त्यात अनुमतसूची असल्यास, कालबाह्य नोंदी आपोआप शोधण्यासाठी
   `scripts/check/lib/allowlist.mjs` मधील `reportStaleEntries()` लागू करा.
5. गेटच्या शोध तर्काला कव्हर करणारी चाचणी `tests/unit/build/` मध्ये लिहा.
6. हा दस्तऐवज अद्ययावत करा (संबंधित जॉब तक्त्यात एक पंक्ती जोडा).

---

## एजंट साधने: LSP-in-the-loop (ऐच्छिक)

CI गेटच्या पलीकडे, OmniRoute मध्ये **ऐच्छिक** `agent-lsp` मूलभूत संरचना
(प्रकल्प-स्तरीय `.mcp.json`, टप्पा 7 कार्य 15) समाविष्ट आहे. कोडिंग एजंटना TypeScript भाषा सर्व्हर उपलब्ध करून देण्यासाठी `.mcp.json`
तयार करा, जेणेकरून ते कोड लिहिण्यापूर्वीच चिन्हे /
निदानांचे निराकरण करतील — स्रोतावरच "कल्पित चिन्ह" त्रुटी कमी करणारा
`typecheck:core` चा संकलन-करा-मग-दावा-करा सहकारी. हे हेतुपुरस्सर
आपोआप लोड केले जात नाही (तुम्ही MCP↔LSP ब्रिज निवडून पडताळता); सदोष नोंद केवळ
कनेक्शन त्रुटी लॉग करते आणि सत्रे कधीही खंडित करत नाही.

---

## तर्कसंगतीकरण अनुशेष (ROI पुनरावलोकन — टप्पा ९ लहर ३)

ही सूची 2026-06-17 रोजी `ci.yml` विरुद्ध समेटण्यात आली (मागील आवृत्तीत
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` यांचा समावेश नव्हता). समेटलेल्या संचाच्या ROI
पुनरावलोकनात खालील तर्कसंगतीकरण उमेदवार ओळखले गेले. **विलीनीकरणे ही यांत्रिक CI
बदल आहेत; फ्लिप/ड्रॉप हे ऑपरेटरसाठी राखीव धोरणात्मक निर्णय आहेत.** खालीलपैकी काहीही
अद्याप लागू केलेले नाही.

**तसेच वर दस्तऐवजीकरण न केलेले** (सल्लागार, कमी संकेत): `docs-lint` जॉब
(markdownlint + Vale, संपूर्ण जॉब `continue-on-error`) आणि स्वतंत्र स्कॅनर वर्कफ्लोज
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` हे
`quality-baseline.json` मध्ये आहे, परंतु `ci.yml` मधील ब्लॉक करणाऱ्या रॅचेटशी जोडलेले
नाही — हे मेट्रिक सध्या अनाथ आहे.

### विलीनीकरण / डुप्लिकेशन काढणे (यांत्रिक, कमी धोका)

प्रत्येक उमेदवाराची 2026-06-17 रोजी लाइव्ह गेट स्थितीविरुद्ध पडताळणी करण्यात आली
(विश्वास ठेवा, पण पडताळा); अनेक “स्पष्ट” विलीनीकरणांमध्ये लपलेले कर्ज असल्याचे आढळले आणि
ती **स्वच्छ ड्रॉप-इन नाहीत**.

- **`check:docs-sync` दोनदा चालते** — `lint` जॉबमध्ये स्वतंत्रपणे आणि पुन्हा `check:docs-all` (`docs-sync-strict`) तसेच husky प्री-कमिट हुकमध्ये. ✅ **पूर्ण** — स्वतंत्र `lint` इनव्होकेशन काढून टाकले.
- **CVE स्कॅनिंग** — ❌ **स्वच्छ विलीनीकरण नाही.** `audit:deps` उच्च आणि गंभीर अॅडव्हायजरींना ब्लॉक करते (नॉन-PR रनवर आणि डिपेंडन्सी मॅनिफेस्ट बदलणाऱ्या पुल रिक्वेस्टवर) तसेच सर्व पाच लॉकफाइल्समधील अपूर्ण ऑडिट्सना ब्लॉक करते. `check:vuln-ratchet` (osv) तपासलेल्या बेसलाइनच्या तुलनेत _regression_ वर अपयशी ठरते आणि आवश्यक असताना गहाळ मोजमाप नाकारते. निश्चित npm severity threshold, स्वतंत्र पॅकेज ऑडिट पावत्या आणि OSV बेसलाइन तपासणी कायम ठेवण्यासाठी दोन्ही ठेवा.

### डिपेंडन्सी अॅडव्हायजरी अपवाद

`config/quality/dependency-audit-exceptions.json` मध्ये `audit:deps` आणि
`check:vuln-ratchet` दुरुस्ती लागू करता येत नसताना बाजूला ठेवत असलेल्या अॅडव्हायजरी
साठवल्या जातात (`scripts/lib/dependency-audit-exceptions.mjs`).
एका नोंदीत एका आवृत्तीखालील एक पॅकेज, त्यात समाविष्ट असलेले GHSA ids, ते आवश्यक
करण्यास अनुमती असलेले dev parents, एक `expiresAt`, ट्रॅकिंग इश्यू आणि कारण नमूद केलेले
असते. नोंद फक्त खालील अटी लागू असताना लागू होते:

- त्या लॉकफाइलमधील दुरुस्तीच्या आवृत्तीखालील पॅकेजच्या प्रत्येक प्रतीला `dev: true` असणे आणि ती फक्त सूचीबद्ध dev parents द्वारे आवश्यक केली जाणे (प्रॉडक्शन पाथ असल्यास गेट अपयशी ठरते);
- अॅडव्हायजरी सूचीबद्ध असणे आणि गंभीर नसणे (नवीन किंवा गंभीर अॅडव्हायजरी अजूनही ब्लॉक करते);
- तिची मुदत संपलेली नसणे आणि `retireWhenLatest` मधील नवीनतम रिलीज अद्याप निश्चित केलेल्या major वर अवलंबून नसणे.

नोंद जोडणे किंवा तिची मुदत वाढवणे हा मालकाचा निर्णय आहे. सध्याची नोंद: 8.0.0 च्या खालील
`tar` (#21921).

- **सायकल शोध** — ✅ **पूर्ण** (#15159 G-01/G-02). जुन्या मजकुरात `check:cycles` ला “हिरवा, क्युरेट केलेला” गेट म्हटले होते आणि `check:circular-deps` (dpdm) ने 91 सायकल नोंदवल्यामुळे ते ब्लॉकिंग ठेवण्याचे समर्थन केले होते. तो हिरवा रंग **खोटा हिरवा** होता: `check:cycles` ने 5 सबडिरेक्टरीज (450 फाइल्स) स्कॅन केल्या, फक्त स्थिर `import|export … from` शी जुळवले आणि प्रत्येक `@/` व `@omniroute/open-sse/` स्पेसिफायर काढून टाकला, त्यामुळे रिपॉझिटरीवर वर्चस्व असलेल्या dynamic-import + alias सायकली दिसू शकत नव्हत्या. दुरुस्ती: गेट आता `src` + `open-sse` (5023 फाइल्स) मधून फिरते, TypeScript AST मधून स्पेसिफायर गोळा करते (`import("…")` मोजले जाते आणि type-position `typeof import("…")` मोजले जात नाही) आणि tsconfig `paths` सोडवते. याला 0 नव्हे तर **14** सायकली सापडतात. गेट PR मध्ये आधीपासून असलेल्या 14 सायकली दुरुस्त करता येत नसल्यामुळे `check:cycles` आता **रॅचेट** आहे (`--ratchet`, `quality-baseline.json` मधील `metrics.cycles.value = 14` ची कमाल मर्यादा, `direction: down`) — ते _regression_ ब्लॉक करते आणि संख्या फक्त कमी होऊ शकते. CI `npm run check:cycles:ratchet` चालवते. बर्न-डाउन **A-01** सोबत सुरू आहे. `check:circular-deps` (dpdm) व्यापक दुसरे मत म्हणून सल्लागारच राहते.
- **जटिलता** — ✅ **पूर्ण** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): एक ESLint वॉक, `ruleId` नुसार मोजणी करते, त्यामुळे cyclomatic+max-lines आणि cognitive बेसलाइन स्वतंत्र राहतात; स्वतंत्र `check:complexity` / `check:cognitive-complexity` स्थानिक `--update` साठी कायम आहेत.
- **`/api` अँटी-हॅल्युसिनेशन** — ✅ **पूर्ण** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` ची एक FS इन्व्हेंटरी; openapi-routes + docs-symbols अजूनही स्वतंत्रपणे अहवाल देतात; स्वतंत्र तपासण्या स्थानिक रनसाठी कायम आहेत.
- **`check:node-runtime` 11 जॉबमध्ये चालते** — ⚠️ **कमी ROI.** प्रत्येक रनर स्वतंत्र आहे आणि तपासणी <1s आहे; स्वस्त प्रति-जॉब गार्ड गमावण्याच्या तुलनेत एकूण बचत ~10s आहे. या बदलासाठीचा गोंधळ योग्य नाही.
- **CI lint वर `typecheck:noimplicit:core`** — ✅ **lint जॉबमधून काढले** (ते सल्लागार `continue-on-error` होते); ब्लॉकिंग टाइप पृष्ठभाग `typecheck:core` + `check:type-coverage` आहे. स्थानिक स्क्रिप्ट कायम ठेवली आहे.

### फ्लिप / निर्णय (ऑपरेटर धोरण)

- `check:openapi-security-tiers` (सल्लागार) — ❌ **स्वच्छपणे फ्लिप करता येत नाही.** ते 0 ने बाहेर पडते, परंतु `LOCAL_ONLY_API_PREFIXES` अंतर्गत असलेल्या अनेक `traffic-inspector` रूट्समध्ये `x-loopback-only: true` अॅनोटेशन नसल्याची चेतावणी देते. याची अंमलबजावणी करण्यासाठी प्रथम `openapi.yaml` मध्ये ती अॅनोटेशन्स जोडणे आवश्यक आहे.
- `typecheck:noimplicit:core` (सल्लागार) — ब्लॉकिंग `check:type-coverage` रॅचेटने मोठ्या प्रमाणात समाविष्ट केले आहे. रॅचेटमध्ये फ्लिप करा किंवा अनावश्यक दुसरा `tsc` पास काढून टाका.
- `test:vitest:ui` (आता **ब्लॉकिंग**) — `vitest.config.ts` मध्ये `// #8618` ट्रॅकिंग टिप्पण्यांसह आधीपासून असलेले अपयश स्पष्टपणे वगळले आहेत; नवीन अपयशांमुळे जॉब अपयशी ठरतो.
- `check:secrets` (gitleaks, 3 दस्तऐवजीकृत false-positives वर ब्लॉकिंग रॅचेट गोठवलेले) — 0 पर्यंत पोहोचण्यासाठी ती 3 allowlist करा किंवा सल्लागार स्तरावर आणा. GitHub native secret-scanning + `check:public-creds` यांच्याशी ओव्हरलॅप आहे.
- `check:pr-evidence` (ब्लॉकिंग, PR-body गद्यामध्ये grep करते) — false-positive चा धोका जास्त आहे; ते काढल्यास Hard Rule #18 ची अंमलबजावणी कमकुवत होते, त्यामुळे हा खरा धोरणात्मक निर्णय आहे.
- `semgrep` (स्वतंत्र सल्लागार) — OWASP कुटुंबांसाठी CodeQL शी ओव्हरलॅप आहे; त्याची बेसलाइन रॅचेटशी जोडा किंवा ते काढून टाका.

## संबंधित दस्तऐवजीकरण

- पुरवठा-साखळी (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — की-सेट समतुल्यता गेट

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
प्रत्येक `src/i18n/messages/<locale>.json` मधील leaf key संचाची `en.json` सोबत तुलना करते आणि
की कधी जोडली गेली याची पर्वा न करता कोणतीही अनुपस्थित किंवा अतिरिक्त leaf आढळल्यास अयशस्वी होते. `__MISSING__:` placeholders
उपस्थित म्हणून मोजले जातात (त्यांची सामग्री ratio gate च्या कार्यक्षेत्रात येते). हे दोन diff-आधारित/टक्केवारी gates चे
पूर्ण पूरक आहे: `check-ui-keys-coverage` प्रत्येक locale साठी 80 % ची किमान मर्यादा लागू करते (सुमारे
13,000 पैकी 43 अनुपस्थित keys असल्या तरी coverage 99.7 % वाचते) आणि `check-new-key-coverage` फक्त PR ने
`en.json` मध्ये जोडलेल्या keys चे मूल्यांकन करते. Locale batch त्याची branch कापली जाते त्या दिवसाच्या
`en.json` मधून तयार केली जाते आणि base मध्ये keys जोडल्या जात असताना अनेक दिवस भाषांतर करते; batch PR स्वतः
कोणतीही key जोडत नाही, त्यामुळे batch 1 (#13044) नऊ locales मध्ये 43 keys कमी घेऊन आणि batch 2 (#13660) आठ
locales मध्ये 10 keys कमी घेऊन आल्यावरही दोन्ही sibling checks शांत राहिले (2026-09-15). Red status दुरुस्त करण्यासाठी
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` वापरा; `extra` leaf
म्हणजे source मधून ती काढली गेली आहे — `sync-ui-keys` ती काढून टाकते (`--prune-extra`, हा default आहे). `--warn`
अयशस्वी न करता अहवाल देते.
`--catalog=cli` `bin/cli/locales` वर तीच तुलना चालवते (`npm run i18n:check-keys:cli`);
दोन्ही पायऱ्या `i18n-ui-coverage` job मध्ये आहेत. Absolute check फक्त release mode मध्ये आहे: feature PR ला
`SKIP reason=pr-mode` दिसते आणि fix release refresh किंवा translation wave मध्ये चालतो, feature PR मध्ये कधीही नाही;
locale catalogs बदलणाऱ्या PR मध्ये मात्र प्रत्येक catalog चे merge base विरुद्ध स्वतंत्रपणे मूल्यांकन केले जाते
(`i18n-ui-coverage` job अंतर्गत "Two modes" पहा).

#### `check-new-key-coverage` — नवीन-key i18n गेट

`check-ui-value-drift` चे sibling. ते translations मागे ठेवून English value **पुन्हा लिहिली** गेली आहे हे शोधते;
हे काही locales मध्ये English key **जोडली** गेली पण ती पोहोचली नाही हे शोधते.

`check-ui-keys-coverage` हा प्रकार ओळखू शकत नाही: ते प्रत्येक locale साठी टक्केवारीची किमान मर्यादा लागू करते,
आणि सुमारे 13,000 leaves पैकी अकरा keys अनुपस्थित असल्या तरी coverage 99.9% राहते. प्रत्येक भाषेसाठीची टक्केवारी
"हे feature भाषांतराशिवाय release झाले" हे व्यक्त करू शकत नाही — संपूर्ण feature नवीन locale मध्ये मजकुराशिवाय येऊ शकते
आणि संख्या कधीही बदलणार नाही.

यात नोंदवलेली घटना अशी आहे: Orchestration Canvas च्या Phase 3 मध्ये त्या वेळी अस्तित्वात असलेल्या 42 locales मध्ये
त्याच्या अकरा keys चे भाषांतर केले गेले. काही तासांनी EU-language batch (#13044) मुळे repo मध्ये 51 locales झाले,
आणि नव्याने आलेल्या नऊ locales (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ना त्या keys कधीच मिळाल्या नाहीत.
`deepMergeFallback` अनुपस्थित key साठी English वापरते, त्यामुळे failure mode blank UI ऐवजी भाषांतर न झालेले UI होते —
ही वास्तविक आणि रचनेनुसार शांतपणे घडणारी समस्या होती.

त्याच्या sibling प्रमाणे हे **diff-aware** आहे; ते merge base वरील English ची working tree सोबत तुलना करते, त्यामुळे
आधीपासून असलेल्या त्रुटी गोठून राहतात आणि हे gate सुरू करण्यासाठी migration आवश्यक नव्हते.

**`__MISSING__:<english>` marker हे ते समाधान मानत नाही (2026-09-17 पासून).** पूर्वी documented deferral म्हणून
याचा वापर केला जात असे — runtime योग्य English वर fallback करते — पण 2026-09-16 रोजी आठ feature PRs ने 61 keys
जोडल्या आणि भाषांतर करण्याऐवजी सर्व 65 locales मध्ये marker लिहिला: या gate ने प्रत्येक key स्वीकारली, काहीही PRs थांबवू
शकले नाही, आणि नंतर blocking real-translation ratio gate release tip वर सर्वांसाठी अयशस्वी झाले (pt-BR 3.2 % > 2.5 % + 0.5).
आता marker चे मूल्यांकन अनुपस्थित translation म्हणून केले जाते. 2026-11-13 पासून फक्त release mode मध्ये: feature PR ला
`SKIP reason=pr-mode` दिसते आणि release PR (`BASE_REF=origin/main`) वर gate त्या cycle मध्ये जोडलेल्या प्रत्येक key चे मूल्यांकन
करते. Release refresh किंवा translation wave मध्ये red status दुरुस्त करण्यासाठी
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` वापरा, किंवा
सर्व locales समांतरपणे `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`,
detached-safe, `OMNIROUTE_TRANSLATION_*` env शिवाय सुरू होण्यास नकार देते) चालवा. English मध्येच ठेवायची key
(pinned product/engine/flag name) `scripts/i18n/untranslatable-keys.json` मध्ये असावी, marker मागे कधीही नाही.
`vi` markers वर पूर्णपणे बंदी घालते (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — पार्क केलेल्या test चे gate

`vitest.config.ts` च्या `exclude` list मधील file म्हणजे न चालणारी test आहे आणि tree वाचणाऱ्याला ती coverage सारखी दिसते.
`// #8618 — pre-existing failure; remove this exclusion when fixed` या comment मागे बासष्ट files जमा झाल्या.
`#8618` issue 2026-08-11 रोजी बंद झाले, तेव्हा त्याने मागोवा घेतलेली list 45 entries वरून 62 पर्यंत वाढली होती; प्रत्येक
नवीन entry ला बंद झालेल्या issue कडे निर्देश करणारा comment वारशाने मिळाला. जेव्हा अखेर list चे file-by-file मोजमाप झाले
(#13204), तेव्हा **62 पैकी 51 files सध्याच्या tree विरुद्ध कोणताही source बदल न करता पास झाल्या**.

Gate नुसार प्रत्यक्ष file कडे resolve होणाऱ्या प्रत्येक exclusion ने (a) tracking issue चे नाव द्यावे आणि
(b) `config/quality/vitest-exclusions.json` मध्ये तिच्या measured status सह दिसावे. त्यामुळे एखादी exclusion जोडणे
60-entry array मध्ये आणखी एक line जोडण्याऐवजी dedicated file मध्ये review करता येणारा diff ठरतो. हे जाणूनबुजून excluded
tests पुन्हा चालवत नाही — त्यासाठी सुमारे 10 मिनिटे लागतात आणि ते periodic job मध्ये केले जाते; inventory मध्ये
प्रत्येकाची शेवटची measurement कधी झाली ते नोंदवले जाते.
