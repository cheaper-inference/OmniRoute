# Quality Gates Reference (हिन्दी)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

यह दस्तावेज़ OmniRoute में सभी CI गुणवत्ता गेट्स के लिए आधिकारिक संदर्भ है।
यह प्रत्येक गेट, उसके द्वारा सत्यापित चीज़ों, वह किस CI जॉब में चलता है, क्या वह
रैचेट बेसलाइन या पास/फेल नीति का उपयोग करता है, और क्या वह बिल्ड को अवरुद्ध करता है या केवल परामर्शात्मक है, इसका वर्णन करता है।

संक्षिप्त सारांश और अनुमतिसूची नीति के लिए, `AGENTS.md` में
"Quality Gates & Ratchets" अनुभाग देखें। इसी सिस्टम के महत्वपूर्ण आकलन, परिपक्वता वर्गीकरण और
टूल-अज्ञेयवादी प्रतिकृति योजना के लिए,
[गुणवत्ता गेट प्लेबुक](../ops/QUALITY_GATE_PLAYBOOK.md) देखें।

---

## गेट इन्वेंटरी और निष्पादन प्रोफ़ाइल

### उम्मीदवार प्रवेश

CI और Quality Gates वर्कफ़्लो प्रत्येक एक स्थिर निर्णय जारी करते हैं: `Gate / CI` और
`Gate / Quality`। उनकी संस्करणित प्रवेश नीति प्रत्येक अपस्ट्रीम जॉब को आवश्यक या
सलाहकारी के रूप में सूचीबद्ध करती है। लागू होने वाला आवश्यक जॉब सफल होना चाहिए:
अनुपस्थित, रद्द, छोड़े गए, लंबित और अज्ञात परिणाम PASS स्थापित नहीं कर सकते। मान्य
docs-only या catalog-only वर्गीकरण किसी कोड लेन को अनुपयुक्त बना सकता है;
बिना कोड वाला PR इसके बजाय `test-doc-pinned` जॉब (शर्त `pr-without-code`) का
दायित्व रखता है; ड्राफ्ट PR स्वीकृत उम्मीदवार नहीं है। `hotfix` लेबल साक्ष्य की
छूट नहीं देता।

दोनों वर्कफ़्लो main/release शाखाओं में जाने वाले PR, `main` पर pushes, मैन्युअल dispatch
और merge-group इवेंट को कवर करते हैं। Push, dispatch और merge-group पूरा चयन चलाते हैं।
`release/**` पर pushes उन्हें शुरू नहीं करते (2026-10-18): प्रत्येक बदलाव पहले ही अपने PR
पर मैट्रिक्स चला चुका होता है और मर्ज किए गए संयोजन का दायित्व Release-Green का है
(`docs/ops/RUNNER_BOX.md` → Hosted lane)। Forks और merge groups उन जॉब के लिए hosted
runners का उपयोग करते हैं जो अन्यथा self-hosted runners चुनते; रोलआउट से पहले पर्याप्त
hosted क्षमता सत्यापित करनी होगी।

एक सामान्य PR तेज़ चयन चलाता है। प्रवेश नीति की `full-code` लेन
(package artifact, Electron smoke, Bun SQLite, ecosystem और protocol clients) केवल
Mergify queue draft या पूर्ण रन पर चलती हैं:
`gh workflow run ci.yml --ref <branch>`। इंटीग्रेशन सूट (`test-integration`, दो
shards) ने 2026-11-28 को उन लेन को छोड़ दिया और अब प्रत्येक तैयार code PR पर चलता है:
जब यह केवल omni-queue batch में चलता था, तब इंटीग्रेशन टेस्ट तोड़ने वाला PR अपने आप
green और batch में red होता था।

Browser E2E (`test-e2e`, नौ shards, शर्त `e2e-surface`) ने इसी कारण 2026-11-29 को
उन लेन को छोड़ा: #21442 ने dashboard modal बदला, अपने CI पर E2E छोड़ दिया और
omni-queue batch में एक spec विफल कर दिया। पूर्ण रन अब भी tests-only न होने वाले
कोड वाले प्रत्येक diff के लिए इसे चलाता है। जब diff E2E surface को छूता है, तब
तैयार PR इसे चलाता है और `Gate / CI` इसे आवश्यक बनाता है; अन्य PR इसे छोड़ देते हैं।
Surface एक classifier output है, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs` में `touchesE2eSurface()`), जिसे जॉब की
`if` और प्रवेश शर्त दोनों पढ़ते हैं। यह पढ़ता है कि base tip के ऊपर PR क्या बदलता है:
रन द्वारा checkout किए गए merge commit की फ़ाइलें, उसके पहले parent के विरुद्ध
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` के साथ पास किया गया)।
अन्य flags `base.sha..head.sha` पढ़ते हैं, और base से पीछे PR पर वह diff branch point
के बाद base में हुए बदलावों को उल्टे क्रम में भी सूचीबद्ध करता है (#21344, 103 commits
पीछे: 8 के विरुद्ध 333 फ़ाइलें)। जब merge commit की सूची पढ़ी नहीं जा सकती,
`e2eSurface` `true` होता है। Surface यह है:

- इंटरफ़ेस: `ui` change domain (`src/app/(dashboard)/**` और
  `src/shared/components/**`), `src/app/**` का शेष भाग, जिसमें `src/app/api/**`
  और route handlers शामिल नहीं हैं (dashboard के बाहर के पेज, layouts,
  `globals.css`, error pages), और vendored kit `packages/ui-kit/**`; प्रत्येक मामले में
  उनकी tests और documents को छोड़कर;
- वे entries जिनसे होकर प्रत्येक पेज गुजरता है: `src/proxy.ts` और
  `src/server/authz/**` (authz pipeline प्रत्येक पेज तक पहुँच तय करती है, `/login` तक
  पहुँच भी), `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react`
  या `@playwright/test` का bump ऐप या suite के अपने runner को बदलता है),
  `src/i18n/request.ts` और `src/i18n/routeNamespaces.generated.json`, उनकी tests और
  documents को छोड़कर;
- suite की अपनी फ़ाइलें: `tests/e2e/**`, वहाँ की `*.test.*` फ़ाइलों को छोड़कर
  (`ecosystem`, `protocol-clients` और `system-failover` अन्य जॉब से संबंधित हैं;
  Playwright का `testMatch` `**/*.spec.ts` है, इसलिए specs और उनके पास के वे modules
  मायने रखते हैं जिन्हें वे import करते हैं), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` और `scripts/dev/run-next-playwright.mjs`
  (वह server जिसे Playwright शुरू करता है)।

जानबूझकर बाहर रखे गए हैं, ताकि ऐसा PR omni-queue batch में पहले भी E2E specs पूरा
कर सके:

- केवल `package.json`: इसके scripts अक्सर बदलते हैं और ऐप को नहीं बदलते (dependency bump
  `package-lock.json` को भी बदलता है, जो गिना जाता है);
- `public/**`: static फ़ाइलें जिन्हें server उसी रूप में serve करता है;
- `src/i18n/messages/**`: catalog-only diff कोड नहीं है, इसलिए E2E जॉब के लिए आवश्यक
  build इसके लिए नहीं चलता, और translation wave release से संबंधित है;
- इन paths के बाहर के shared hooks और stores: import graph के बिना कोई path prefix
  उन्हें सीमांकित नहीं करता;
- backend code: `src/app/api/**` और `src/app/**` के अंतर्गत अन्य सभी Next route handlers
  (`route.ts`, `.tsx`, `.js`, `.mjs`), जैसे `src/app/a2a/route.ts`
  और `src/app/healthz/route.ts`। `src/app/(dashboard)/**` के अंतर्गत आने वाला handler
  `ui` domain में ही रहता है।

इस condition के कारण `Gate / CI` से पहले नौ shards देने वाले PR, surface पर मौजूद
feature PR के अतिरिक्त, ये हैं:

- `main` के लिए release PR, जब वह draft से बाहर निकलता है: उसका merge commit पूरे
  cycle को साथ रखता है;
- sync-back PR (`main` को अगले `release/vX.Y.Z` में लाने वाले), जिनका merge कोई interface
  फ़ाइल या ऊपर दी गई entries में से कोई फ़ाइल लाता है;
- `chore/derived-refresh` से robot PR, जब वह `config/quality/e2e-timings.json` बदलता है।

प्रत्येक JSON receipt checked-out SHA, workflow run और attempt की पहचान करता है।
CLI checkout/event SHA mismatch को अस्वीकार करता है। Workflow tests policy membership को
verdict job की `needs` सूची से बाँधते हैं, ताकि कोई नई या हटाई गई lane चुपचाप गायब
न हो सके। Receipts अपने workflow को कवर करते हैं, publication, deployment या किसी
मौजूदा advisory scanner के आंतरिक भागों को नहीं। Branch rules में दोनों check names
सक्रिय करना एक अलग प्रशासनिक बदलाव है; इन jobs को जोड़ना अपने-आप किसी branch की
सुरक्षा नहीं करता।

### Merge queue

> **2026-11-19: Mergify मर्ज कतार सेवानिवृत्त है** (स्वामी का निर्णय)। `.mergify.yml` अब
> कतार परिभाषित नहीं करता और ऐसे Mergify कमांड अस्वीकार करता है जो पुल अनुरोध को मर्ज या
> पुनर्लेखित करते हैं। रिलीज़ PR को रिपॉज़िटरी नियमसेट "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) के अंतर्गत हाथ से मर्ज किया जाता है, जब तक
> omni-queue लाइव मोड में नहीं चलता, और उसके बाद omni-queue के माध्यम से
> ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))। नीचे वर्णित Mergify ड्राफ्ट का वर्कफ़्लो प्रबंधन
> अभी भी `ci.yml` और `quality.yml` में है, लेकिन अब कोई Mergify ड्राफ्ट खोला नहीं जाता।

`queue` लेबल किसी PR को Mergify कतार (`.mergify.yml`) में भेजता है। Mergify
`mergify/merge-queue/` शाखा पर एक ड्राफ्ट PR खोलता है, CI वहाँ पूरा चयन चलाता है, और मूल PR
तब मर्ज होता है जब `Gate / CI`, `Gate / Quality` और `Merge integrity (changelog + generated skills)` सफल हो जाते हैं।

कतार से निकाले जाने के बाद, पुश हमेशा PR को फिर से कतार में नहीं डालता। उस पर
`@mergifyio queue` टिप्पणी करें।

### PR शीर्षक/मुख्य भाग में संपादन और पुनः-लक्ष्यीकरण

`ci.yml`, `quality.yml` और `api-route-typecheck.yml`, `pull_request` के `edited`
इवेंट को सुनते हैं, जिसे GitHub दो अलग-अलग चीज़ों के लिए भेजता है:

- **बेस में बदलाव** (पुनः-लक्ष्यीकरण, जैसा कि हर रिलीज़-फ़्रीज़ में होता है)। इवेंट में
  `changes.base` होता है। रन अपने नए बेस पर हेड को ठीक उसी तरह मान्य करता है जैसे
  `synchronize` में, साझा समवर्ती समूह में, इसलिए पुराने बेस पर चल रहा पुराना रन रद्द हो जाता है।
- **शीर्षक या मुख्य भाग में संपादन** (`changes.title` या `changes.body`, `changes.base` नहीं)।
  बॉट हर पुल अनुरोध के लिए कई ऐसे संपादन करते हैं: Mergify अपने ड्राफ्ट में कतार सारांश
  लिखता है, CodeRabbit अपना सारांश लिखता है, और Blacksmith ऐप अपना फ़ुटर लिखता है। ऐसा रन
  अपना अलग समवर्ती समूह (`-metadata-edit-<run_id>`) लेता है, इसलिए यह उसी हेड पर वास्तविक
  रन को रद्द नहीं कर सकता, और हर जॉब छोड़ दी जाती है, जिसमें `Merge integrity` भी शामिल है।
  रन का निष्कर्ष `skipped` होता है।

ऐसा `edited` इवेंट जिसमें कोई भी बदलाव निर्दिष्ट नहीं है, सब कुछ चलाता है।

छोड़ी गई जॉब का नाम उसकी मूल्यांकन-न-की-गई `name:` अभिव्यक्ति से लिया जाता है, इसलिए
हर वह जॉब जिसका चेक कोई उपभोक्ता नाम से पढ़ता है (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), उसके पास
एक अभिव्यक्ति-आधारित नाम होता है। इसके बाद संपादन रन की छोड़ी गई जॉब आवश्यक नाम कभी
नहीं लेती, और वास्तविक रन का चेक शाखा नियमों, Mergify और omni-queue के लिए उस शाखा पर
उस नाम का सबसे नया चेक बना रहता है। आवश्यक नाम वाला छोड़ा गया चेक शाखा नियमों को
पास हुआ और Mergify को विफल हुआ दिखाई देता, जिसके कारण एक बार (2026-11-04) #18961 कतार
से निकाल दिया गया। omni-queue ऐसे रन को, जिसका निष्कर्ष `skipped` हो, उस हेड पर वास्तविक
रनों का स्थान लेने नहीं देता
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))।
इस अनुबंध को `tests/unit/ci-mergify-candidate.test.mjs` और
`tests/unit/merge-queue/workflows.test.mjs` में स्थिर किया गया है।

### स्वीकृति रिड्यूसर में सुरक्षित प्रमाण

`scripts/quality/validate-release-acceptance.mjs` दी गई योजना और उसके मैनिफ़ेस्ट को
रिड्यूस करता है; यह स्थापित नहीं करता कि योजना पूरी रिलीज़ पाइपलाइन को कवर करती है।
इसकी रिपोर्टें स्पष्ट रूप से `releaseAcceptance: false` सेट करती हैं, भले ही वह योजना
`VERIFIED` हो। `release-acceptance.yml` वर्कफ़्लो अब भी वास्तविक बिल्ड, पैकेज, बूट या
प्रमोशन रसीदों के बजाय शैडो फ़िक्स्चर का उपयोग करता है।

CLI को सुरक्षित रखे गए प्रमाण को सत्यापित करने के लिए `--evidence-root` आवश्यक है।
फ़ाइलों का समाधान `<evidence-root>/<artifact_id>/<member>` के रूप में किया जाता है और
उनका SHA-256 हैश बनाया जाता है। बिना प्रमाण वाला PASS रिकॉर्ड, अनुपलब्ध या बदली हुई
फ़ाइल, असुरक्षित पथ या सिमलिंक सत्यापन रोक देता है। अनुपलब्ध फ़ाइलें खाली सफल लॉग के
समतुल्य नहीं हैं। मौजूदा SHA/run/attempt जाँचें स्वतंत्र रहती हैं: मेल खाते बाइट्स पुरानी
रसीद को बचा नहीं सकते। फ़ाइल की अखंडता निष्पादन की प्रामाणिकता या आर्टिफ़ैक्ट प्रमोशन
का प्रमाण नहीं है।

### स्थिर स्कैन सूची

संस्करणित npm-alias सूची और स्थिर-स्कैन सदस्यता
`config/quality/gate-manifest.json` में रहती है। `npm run check:gate-manifest` चलाकर
स्क्रिप्ट नामों और `package.json` के विरुद्ध सटीक कमांडों को मान्य करें; जोड़, हटाव और
कमांड में बदलाव, स्थानीय हुक और CI में परिवर्तन-वर्गीकरण जॉब—दोनों को विफल करते हैं।
कोई alias वर्कफ़्लो जॉब, मैट्रिक्स इंस्टेंस या परीक्षण केस नहीं है: इन गणनाओं को
परस्पर विनिमेय के रूप में प्रस्तुत नहीं किया जाना चाहिए।

चयनित alias को निष्पादित किए बिना देखने के लिए
`npm run quality:scan -- --list` या `npm run quality:scan:fast -- --list` का उपयोग करें।
रनर npm एंट्रीपॉइंट को लागू करता है, इसलिए उसका रनटाइम (कॉन्फ़िगर किए जाने पर Bun सहित)
सुरक्षित रहता है। मैनिफ़ेस्ट उन प्रोफ़ाइल के बाहर के alias को अलग से लागू किए जाने वाले
रूप में दर्ज करता है, और केवल-पठन स्कैन प्रोफ़ाइल में रखरखाव कमांड निषिद्ध हैं।

ये प्रोफ़ाइल केवल स्थिर स्कैन को कवर करती हैं। वे उत्पाद परीक्षण, कवरेज, पैकेजिंग,
बाहरी जाँच या किसी उम्मीदवार की पूर्ण रिलीज़ स्वीकृति को प्रमाणित नहीं करतीं।
वर्कफ़्लो प्रवेश, संबद्ध `config/quality/admission-policy.json` और
`scripts/quality/admission-verdict.mjs` का उपयोग करता है। रिलीज़-ऑब्ज़र्वर प्रोफ़ाइल
अलग रहती हैं; उनकी लागू जाँचों और रसीदों का स्वतंत्र रूप से निरीक्षण करें। पूर्ण
ऑब्ज़र्वर के स्थिर कमांड `config/quality/release-green-static-profile.json` में
घोषित हैं, जिनमें `audit:deps`, म्यूटेशन-टेस्ट चयन और अनुवाद जाँचें शामिल हैं। लोडर
npm कमांड को package.json और मॉडल किए गए CI/Quality घोषणाओं के विरुद्ध मान्य करता है;
यह शेल टोकन को आर्ग्युमेंट के रूप में निष्पादित करने के बजाय बदलाव को अस्वीकार करता है।
आवश्यक स्कैनर SKIP/INCOMPLETE आउटपुट PASS स्थापित नहीं कर सकता। प्रोफ़ाइल अपने बाहरी
अपवर्जन दर्ज करती है और होस्टेड कवरेज, परीक्षण मैट्रिक्स, पैकेज या डिप्लॉयमेंट प्रमाण
का स्थान नहीं लेती। नीचे दी गई गद्य सूची एक संदर्भ है, इस बात का प्रमाण नहीं कि कोई
गेट वास्तव में चला था।

स्क्रिप्ट `scripts/check/` (नीति गेट) और `scripts/quality/` (रेटचेट इंजन) के अंतर्गत
रहती हैं। CI का सत्य का स्रोत `.github/workflows/ci.yml` है।

### रिलीज़ PR तेज़-पथ (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs, pushes to `main`,
डिस्पैच और मर्ज समूहों पर CI का पूरक है। PRs पाथ-फ़िल्टर किए गए त्वरित जाँचों का उपयोग करते हैं। स्थायी रूप से
अक्षम डुप्लिकेट बिल्ड हटा दिया गया है; वास्तविक बिल्ड/पैकेज/बूट जाँचें CI में बनी रहती हैं।
यूनिट सूट और vitest केवल CI में चलते हैं (`Unit Tests (N/16)` और `Vitest`)।

| Job                                              | Scope                                                                                                                            | Blocking        |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs और docs-all                                                                                         | हाँ             |
| `Fast Quality Gates`                             | Code PRs; वे static checks जिन्हें कोई ci.yml job नहीं चलाता, new-code ratchets, TS7 ratchet, forgotten sibling tests (सलाहकारी) | हाँ             |
| `Impacted unit tests (TIA shadow)`               | Code PRs; वे unit tests जिन पर बदलाव का प्रभाव पड़ता है, #8084 के साक्ष्य के रूप में (`Gate / Quality` के बाहर)                  | नहीं            |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; changelog और generated skill sync                                                                                 | हाँ, forks सहित |

#### Forgotten sibling tests report

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` के एक सलाहकारी चरण के रूप में चलता है और
test-impact map के पीछे के import resolver का पुनः उपयोग करता है।
हर बदले हुए production module के लिए, यह तब deterministic
`changed module/symbol -> static consumer -> candidate sibling test` शृंखलाओं की रिपोर्ट करता है, जब candidate
test pull-request diff में मौजूद नहीं होता। Markdown summary और JSON result को
`forgotten-sibling-tests` workflow artifact के रूप में बनाए रखा जाता है, ताकि किसी भी blocking rollout से पहले
calibration की जा सके।

Barrel re-exports और dynamic imports केवल resolution diagnostics हैं; वे कभी भी
blocking finding उत्पन्न नहीं करते। Reviewed exceptions
`config/quality/forgotten-sibling-allowlist.json` में रहती हैं। हर entry में consumer और candidate
test का नाम, एक विशिष्ट rationale और GitHub issue या pull request का लिंक देना आवश्यक है। Malformed entries
fail closed होती हैं। Exceptions हटाए गए candidate test या `.skip`/`.todo` जोड़ने वाले diff को suppress नहीं कर सकतीं;
assertion weakening और अन्य masking का स्वामित्व स्वतंत्र रूप से blocking
`check:test-masking` gate के पास रहता है।

### Job: `lint`

`main` या `release/**` के लिए admitted PRs में code changes होने पर चलता है। विफल होने पर merge को रोकता है।

| स्क्रिप्ट (`npm run ...`)         | मान्य करता है                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | अवरोधक                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | Node.js संस्करण समर्थित सीमा के भीतर है                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | हाँ                                       |
| `check:cycles`                    | `src/` + `open-sse/` की सभी फ़ाइलों में सर्कुलर इम्पोर्ट (AST-आधारित, tsconfig `paths` का समाधान किया गया है)। कोई भी साइकिल मौजूद होने पर Bare हमेशा 1 के साथ बाहर निकलता है ( #15281 के बाद fail-closed) और SCCs की सूची दिखाता है। `check:cycles:ratchet` (CI में चलने वाला) तब ब्लॉक करता है जब संख्या `quality-baseline.json` में `metrics.cycles` की सीमा से अधिक हो — वर्तमान में 14, `direction: down`, इसलिए यह केवल घट सकती है (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | हाँ (ratchet)                             |
| `check:boundary`                  | `open-sse → src` कपलिंग: इंजन से ऐप में होने वाले विशिष्ट फ़ाइल-से-फ़ाइल इम्पोर्ट (`scripts/quality/measure-boundary.mjs`; एज सूची v4 core/module-split सुधार बैकलॉग है)। Bare = सलाहकारी रिपोर्ट ( `quality:boundary` के समान)। `check:boundary:ratchet` (CI में चलने वाला, `quality.yml` fast-gates ratchet लूप में भी) तब ब्लॉक करता है जब संख्या `quality-baseline.json` में `metrics.boundaryOpenSseToSrc` की सीमा से अधिक हो — मापे गए 771 पर आरंभ किया गया, `direction: down`; `--update` इसे केवल घटाता है; PRs पर बेस-रिलेटिव (`--base-ref`, नीचे देखें)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हाँ (ratchet)                             |
| `check:route-validation:t06`      | सभी रूट्स पर मौजूद Zod स्कीमा (Tier 6 नीति)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | हाँ                                       |
| `check:any-budget:t11`            | `@ts-expect-error // any` की संख्या बजट से अधिक नहीं है (टियर 11 कैट्राका)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | हाँ                                       |
| `check:provider-consistency`      | `providers.ts` में प्रत्येक प्रदाता की `providerRegistry.ts` में एक संगत प्रविष्टि है (और इसके विपरीत, अनुमति-सूची के अंतर्गत)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हाँ                                       |
| `check:model-lifecycle`           | हाथ से अनुरक्षित तीन रूटिंग तालिकाएँ चेक-इन किए गए लाइफ़साइकल स्नैपशॉट (#11503) के साथ सुसंगत रहती हैं: `FITNESS_TABLE` (`taskFitness.ts`) ऐसा कोई सेवानिवृत्त आईडी स्कोर नहीं करती जिसे `REGISTRY` रूट कर सकता हो; प्रत्येक `BUILT_IN_ALIASES` लक्ष्य `REGISTRY` में मौजूद और सेवानिवृत्त-आईडी स्नैपशॉट में अनुपस्थित है; `REGISTRY` में अब भी मौजूद प्रत्येक सेवानिवृत्त आईडी को फ़ॉरवर्ड किया गया है या `allowedRetiredInCatalog` में सूचीबद्ध किया गया है; और उस स्नैपशॉट में कोई भी `DEFAULT_DEGRADATION_MAP` स्रोत या लक्ष्य सेवानिवृत्त के रूप में दर्ज नहीं है। इससे यह सिद्ध नहीं होता कि कोई मॉडल वर्तमान में किसी सक्रिय अपस्ट्रीम द्वारा सर्व किया जा रहा है। ऑफ़लाइन — `config/quality/model-lifecycle.json` के साथ तुलना करता है, जिसे हाथ से `npm run quality:refresh-model-lifecycle` (नेटवर्क; CI में वायर नहीं किया गया है) द्वारा रीफ़्रेश किया जाता है। `allowedRetiredInCatalog` एक बर्न-डाउन रैचेट है: कोई प्रविष्टि केवल ट्रैकिंग इश्यू के साथ जोड़ें।                                                                                                   | हाँ                                       |
| `check:fetch-targets`             | क्लाइंट-साइड `src/` में प्रत्येक `fetch("/api/...")` एक वास्तविक `route.ts` पर रेज़ॉल्व होता है                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | हाँ                                       |
| `check:deps`                      | रिपॉज़िटरी में प्रत्येक `package.json` में मौजूद `npm install`-योग्य सभी डिपेंडेंसी `dependency-allowlist.json` में हैं; नए अनपिन किए गए या स्लॉप्सक्वाट किए गए पैकेज फ़्लैग किए जाते हैं                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हाँ                                       |
| `audit:deps`                      | सभी पाँच स्वतंत्र लॉकफ़ाइलों (रूट, Electron, OpenCode प्लगइन्स v1/v2 और प्रदाता) का npm ऑडिट। उच्च और गंभीर एडवाइज़री उस पुल रिक्वेस्ट को रोकती हैं जो इन रूट्स की `package.json` या `package-lock.json` में बदलाव करती है, और प्रत्येक गैर-PR रन को भी रोकती हैं (नाइटली Release-Green base-red खोलता है); अन्य पुल रिक्वेस्ट को चेतावनी मिलती है। `config/quality/dependency-audit-exceptions.json` में समीक्षा किए गए, समाप्ति-तिथि वाले अपवाद (जो `check:vuln-ratchet` के साथ साझा किए जाते हैं) किसी dev-only पैकेज की सूचीबद्ध, गैर-गंभीर एडवाइज़री को कवर कर सकते हैं; नीचे “डिपेंडेंसी एडवाइज़री अपवाद” देखें। अनुपलब्ध या विफल ऑडिट INCOMPLETE माने जाते हैं और रोकते हैं। प्रत्येक स्कोप के लॉक हैश और रिपोर्ट सुरक्षित रखी जाती हैं।                                                                                                                                                                                                                                                                                                                                 | हाँ                                       |
| `check:lockfile`                  | `package-lock.json` की अखंडता — https रजिस्ट्री, अखंडता हैश, कोई होस्ट ओवरराइड नहीं                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | हाँ                                       |
| `check:licenses`                  | प्रोडक्शन निर्भरताओं के लिए SPDX लाइसेंस अनुमतिसूची                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | हाँ                                       |
| `check:tracked-artifacts`         | कोई बिल्ड आर्टिफैक्ट / कमिट किए गए `node_modules` सिमलिंक नहीं (husky pre-commit में भी चलता है; pre-push जानबूझकर हल्का है — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | हाँ                                       |
| `check:ai-attribution`            | PR कमिट, शीर्षक या मुख्य भाग में कोई AI/bot `Co-Authored-By` ट्रेलर या AI-जनरेशन फुटर नहीं — कठिन नियम #16 (`quality.yml` के fast-gates लूप में PR→`release/**` के लिए — इवेंट पेलोड पढ़ता है, PR के बाहर no-op — और PR→`main` के लिए `ci.yml` lint में केवल-PR चरण; साथ ही husky `commit-msg` हुक; मानव सह-लेखक अनुमत हैं; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | प्रत्येक Vitest exclusion में एक ट्रैकिंग इश्यू का नाम होना चाहिए और वह `config/quality/vitest-exclusions.json` में मौजूद होना चाहिए (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | हाँ                                       |
| `check:file-size`                 | स्रोत फ़ाइलें (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` की सीमा के भीतर रहती हैं और परीक्षण फ़ाइलें (`*.test.ts(x)`) `testCap` की सीमा के भीतर रहती हैं; `file-size-baseline.json` में स्थिर की गई फ़ाइलें (`frozen` / `testFrozen`) अपने दर्ज आकार से अधिक नहीं बढ़नी चाहिए                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | हाँ                                       |
| `check:error-helper`              | executors/handlers में त्रुटि प्रतिक्रियाएँ `buildErrorBody()` / `sanitizeErrorMessage()` का उपयोग करती हैं (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | हाँ                                       |
| `check:migration-numbering`       | माइग्रेशन फ़ाइल नाम: पुरानी `001`–`241` श्रृंखला स्थिर है और नई फ़ाइलें `YYYYMMDDHHMMSS_<description>.sql` होती हैं। PR बेस के विरुद्ध यह हटाए गए माइग्रेशन, संगतता प्रविष्टि के बिना बदले गए नाम वाले माइग्रेशन, तथा ऐसे क्रम से बाहर या संपादित माइग्रेशन को अस्वीकार करता है जिनका अंतिम स्कीमा commutative नहीं है। जब कमिट `src/lib/db/migrations/` के अंतर्गत किसी फ़ाइल को स्टेज करता है, तब यह husky प्री-कमिट हुक में भी चलता है (केवल नाम, डुप्लिकेट और स्थिर श्रृंखला; बेस के साथ तुलना CI में ही रहती है — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:public-creds`              | `publicCreds.ts` के बाहर कोई literal OAuth `client_id`/`client_secret` या Firebase Web कुंजी नहीं (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हाँ                                       |
| `check:db-rules`                  | `src/lib/db/` मॉड्यूल के बाहर कोई raw SQL नहीं; `localDb.ts` से कोई barrel-import नहीं (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हाँ                                       |
| `check:known-symbols`             | उनकी dispatch tables में पंजीकृत provider executors, routing strategies और translators डिस्क पर मौजूद फ़ाइलों से मेल खाते हैं — कोई अनाथ या अघोषित symbol नहीं                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हाँ                                       |
| `check:route-guard-membership`    | child process शुरू करने वाले प्रत्येक route को `isLocalOnlyPath()` द्वारा वर्गीकृत किया जाता है (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | हाँ                                       |
| `check:test-discovery`            | रिपॉज़िटरी की प्रत्येक `*.test.ts` / `*.spec.ts` फ़ाइल को कम-से-कम एक टेस्ट रनर द्वारा एकत्र किया जाता है (रैचेट: `test-discovery-baseline.json` में अनाथ सूची केवल छोटी हो सकती है)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | हाँ                                       |
| `check:test-tla-order`            | `tests/unit` के अंतर्गत कोई भी `node:test` फ़ाइल टेस्ट रजिस्टर नहीं करती, फिर टॉप-लेवल `await` तक नहीं पहुँचती और उसके बाद अधिक टेस्ट रजिस्टर नहीं करती (#18045; रैचेट: `test-tla-order-allowlist.json` केवल छोटी हो सकती है)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | हाँ                                       |
| `check:agent-skills-sync`         | जनरेट किए गए एजेंट-कौशल आर्टिफ़ैक्ट अपने स्रोत कैटलॉग से मेल खाते हैं (कोई अंतर नहीं)। रिलीज़ मोड प्रत्येक कौशल की जाँच करता है; एक फ़ीचर PR (`pr` मोड) केवल उन्हीं कौशलों की जाँच करता है जिनके जनरेट किए गए टेक्स्ट में वह बदलाव करता है — [जनरेट की गई फ़ाइलें और व्युत्पन्न बेसलाइन](#generated-files-and-derived-baselines-written-at-release) देखें                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:provider-asset-provenance` | प्रोवाइडर लोगो/एसेट के साथ रिकॉर्ड की गई प्रोवेनेंस प्रविष्टि संलग्न होती है                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | JSON कॉन्फ़िगरेशन फ़ाइलें पार्स होती हैं और रिपॉज़िटरी के लिंट नियमों को पूरा करती हैं                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | त्रुटियों के बिना TypeScript संकलन (केवल सलाहकारी चेतावनियाँ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | हाँ                                       |
| `typecheck:noimplicit:core`       | सख्त `noImplicitAny` — भविष्य के लिए उपयोगी; कई पहले से मौजूद कॉल साइटों में अभी भी एनोटेशन की आवश्यकता है                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **सलाहात्मक** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, `src/app/(dashboard)/**` तक सीमित (#7033) — `typecheck:core` की चुनी हुई 27-फ़ाइलों की अनुमति सूची में कोई भी डैशबोर्ड TSX शामिल नहीं है, और `next build` भी कभी इसका टाइप-चेक नहीं करता (`next.config.mjs` में `ignoreBuildErrors: true` सेट है), इसलिए वहाँ अनाथ-आइडेंटिफ़ायर से जुड़े रिग्रेशन (#6625/#6909) CI में दिखाई नहीं देते थे। एक स्थिर प्रति-फ़ाइल/प्रति-TS-कोड गणना बेसलाइन (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` जैसी ही पुरानी-प्रवर्तन पद्धति) के विरुद्ध अंतर की जाँच करता है — केवल बेसलाइन की गई गणना से अधिक नई त्रुटियाँ ही गेट को विफल करती हैं; पहले से मौजूद त्रुटि ठीक होने पर `--update` के साथ रैचेट कम करें।                                                                                                                                                                                                                                                                                                                                                                                           | हाँ                                       |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) पर पूरे ऐप का प्रोडक्शन टाइप-चेक; यह वह सतह है जिसे `typecheck:core` की 27-फ़ाइलों की अनुमति सूची और डैशबोर्ड गेट कवर नहीं करते। `config/quality/build-typecheck-baseline.json` के विरुद्ध अंतर की जाँच करता है; किसी नए या बढ़े हुए प्रति-(फ़ाइल, कोड) गणना से विफलता होती है, जबकि कम गणना आपको रैचेट करने के लिए कहती है। यदि रन में कोई नया या बढ़ा हुआ युग्म हो, तो `--update` अस्वीकार कर दिया जाता है, जब तक कि `--force-regressions` पास न किया गया हो; और किसी नई तरह से शांत की गई फ़ाइल को तब तक अस्वीकार किया जाता है जब तक `--force-nocheck` पास न किया गया हो। इसलिए ग्रीन स्थिति पाने के लिए बेसलाइन को विस्तृत करना और स्थायी रूप से मौन स्वीकृति देना दो अलग-अलग जानबूझकर किए गए कार्य हैं। केवल `--force` अस्वीकार किया जाता है। यह बिल्ड स्कोप में `@ts-nocheck` के लिए `config/quality/ts-nocheck-baseline.json` के विरुद्ध स्कैन भी करता है, क्योंकि इसका उपयोग करने वाली फ़ाइल बिल्कुल भी डायग्नोस्टिक्स रिपोर्ट नहीं करती और अन्यथा हर गेट से अदृश्य रहती। | हाँ                                       |

#### दो टाइपचेक प्रोग्राम अलग-अलग उत्तर देते हैं

`typecheck:core` और `check:build-typecheck` अलग-अलग विकल्पों के अंतर्गत अलग-अलग
प्रोग्राम संकलित करते हैं, और एक ही फ़ाइल एक में साफ़ तथा दूसरे में त्रुटियों से भरी
हो सकती है।

`tsconfig.build.json` में `"strict": false` सेट है, इसलिए `noImplicitAny` बंद है। कोर
कॉन्फ़िगरेशन अधिक सख्त विकल्पों के साथ चुनी हुई 27-फ़ाइलों की अनुमति सूची संकलित करता
है और प्रत्येक प्रविष्टि के इम्पोर्ट ग्राफ़ का अनुसरण करता है, इसलिए बिल्ड प्रोग्राम में
कभी दिखाई न देने वाली फ़ाइलों की भी वहाँ जाँच होती है।

किसी फ़ाइल के टाइप किए जाने का आकलन करते समय इसका परिणाम महत्वपूर्ण है: **`check:build-typecheck` के अंतर्गत शून्य डायग्नोस्टिक्स का अर्थ शून्य नहीं है**। 26
फ़ाइलों से `@ts-nocheck` हटाने पर बिल्ड प्रोग्राम में उनमें से 23 साफ़ निकलीं; उनमें से
सोलह में सख्त प्रोग्राम के अंतर्गत लगभग 120 implicit-any त्रुटियाँ सामने आईं। किसी फ़ाइल
को साफ़ कहने से पहले दोनों की जाँच करें।

### जॉब: `quality-gate`

`lint` के बाद चलता है (यह lint जॉब की ESLint रिपोर्ट पढ़ता है), यूनिट शार्ड्स और
`test-coverage` के साथ समानांतर चलता है: यह कवरेज का इंतज़ार नहीं करता। विफल होने पर
मर्ज रोक देता है।

| Script                       | Validates                                                                                                                                                                               | Blocking                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | `quality-metrics.json` उत्सर्जित करता है (lint जॉब की रिपोर्ट से ESLint चेतावनी/त्रुटि गणनाएँ, OpenAPI और i18n UI कवरेज; इस जॉब में कोई कवरेज रिपोर्ट नहीं)                             | Yes (ratchet का अपस्ट्रीम) |
| `quality:ratchet`            | `quality-baseline.json` में `coverage.*` को छोड़कर प्रत्येक मेट्रिक में कोई प्रतिगमन नहीं हुआ है (`--allow-missing --except coverage.`; ESLint चेतावनियाँ ≤ baseline)                   | Yes                        |
| `check:duplication`          | कोड डुप्लिकेशन (jscpd@4) `quality-baseline.json` में दिए गए baseline से अधिक नहीं है                                                                                                    | Yes                        |
| `check:complexity`           | फ़ाइल-स्तरीय cyclomatic complexity सीमा से अधिक नहीं है (core ESLint `complexity` + `max-lines-per-function`)                                                                           | Yes                        |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — अलग ESLint पास; CI दोनों को एकल `check:complexity-ratchets` चरण के रूप में मर्ज करके चलाता है                                  | Yes                        |
| `check:dead-code`            | अप्रयुक्त exports / फ़ाइलों का ratchet (knip) baseline की तुलना में प्रतिगमन नहीं करता                                                                                                  | Yes                        |
| `check:compression-budget`   | Compression benchmark budget — प्रत्येक engine के token-savings floors में प्रतिगमन नहीं होना चाहिए                                                                                     | Yes                        |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) में प्रतिगमन नहीं होता; यह काफी हद तक `typecheck:noimplicit:core` को समाहित करता है                                                             | Yes                        |
| `check:codeql-ratchet`       | खुले CodeQL अलर्ट की संख्या में प्रतिगमन नहीं होता (`gh api` के माध्यम से पढ़ता है; token के बिना graceful-skip) — refresh cadence और manual trigger के लिए नीचे "CodeQL ratchet" देखें | Yes                        |
| `check:type-scale-ratchet`   | Kit type scale: 12 px से छोटे sizes और `src/` में केवल `font-bold` कम ही होते हैं (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook में भी                               | Yes                        |

#### कवरेज ratchet `test-coverage` में चलता है

`quality-baseline.json` के `coverage.*` मेट्रिक्स का मूल्यांकन `quality-gate` में नहीं किया जाता। `test-coverage` जॉब ("Coverage") मर्ज की गई रिपोर्ट (`coverage/coverage-summary.json`) बनाने वाले चरण के ठीक बाद स्वयं उनका मूल्यांकन करता है:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` उन मेट्रिक्स को रखता है जिनका नाम prefix से शुरू होता है, जबकि `--except <prefix>`
  प्रत्येक अन्य मेट्रिक को रखता है (`scripts/quality/lib/metric-filter.mjs`)। `--only coverage.` के साथ
  collector कवरेज summary और कुछ नहीं पढ़ता: न ESLint walk और न lint artifact, इसलिए `test-coverage` `lint` पर निर्भर नहीं करता।
- `test-coverage` में चलने वाला रन strict है: इसमें `--allow-missing` नहीं है, इसलिए baseline का कोई `coverage.*` मेट्रिक
  जिसे रिपोर्ट साथ नहीं रखती, जॉब को विफल कर देता है। ऐसा filter जो कोई baseline मेट्रिक नहीं चुनता (prefix में typo)
  शून्य मेट्रिक्स के साथ सफल होने के बजाय 2 से exit करता है।
- baseline के प्रत्येक मेट्रिक का मूल्यांकन ठीक दो में से किसी एक जॉब द्वारा किया जाता है;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline और `ci.yml` पढ़ता है और
  जब दोनों slices overlap करें या कोई मेट्रिक छूट जाए, तो विफल हो जाता है।

विभाजन क्यों: `quality-gate` पहले केवल coverage summary पढ़ने के लिए `test-coverage` का इंतज़ार करता था, जिससे
पूरा जॉब CI critical path के अंत में चला जाता था, और इसके `--allow-missing` के कारण अनुपस्थित coverage report
coverage ratchet को skipped बना देती थी। अब deterministic ratchets unit shards या coverage job में जो भी होता है,
उसे चलाते हैं। कवरेज regression `test-coverage` जॉब ("Coverage") को विफल करता है, अब "Quality Ratchet" को नहीं।

#### Unit कवरेज: प्रत्येक shard के अनुसार मर्ज की गई

प्रत्येक `test-unit` shard अपनी raw V8 coverage को fold करता है, और `test-coverage` उन 16
परिणामों को उस रिपोर्ट में fold करता है जिसके आधार पर निर्णय लिया जाता है। प्रत्येक event पर (pull request, push, omni-queue
candidate, `merge_group`, dispatch):

- प्रत्येक shard suite को raw V8 coverage के साथ चलाता है, उसे seal करता है (`prepare-v8-coverage.mjs pack`),
  sealed artifact को एक partial aggregate में fold करता है (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification और fold के साथ जिसे `prepare` उपयोग करता है) और उसे
  `coverage-partial-<attempt>-<shard>` के रूप में upload करता है। Partial में वह sealed raw manifest शामिल होता है जिससे उसे fold किया गया था
  (`pack-manifest.json`, byte for byte)। सफल shard और कुछ upload नहीं करता; विफल shard फिर भी अपनी raw files को
  `failed-unit-coverage-<attempt>-<shard>` के रूप में upload करता है;
- `test-coverage` प्रत्येक shard के producer का चयन `select-v8-coverage.mjs <receipt> 16
partial` से करता है (shard का नवीनतम attempt, सफल, जिसमें उसके packaging, merge और upload
  चरण पूरे हो चुके हों: यह वह नियम है जिसका raw artifacts ने पालन किया, अपनी receipt policy
  `v8-shard-partial-provenance-v1` के अंतर्गत), उन 16 partials को artifact id द्वारा download करता है, उन्हें
  fold करता है (`prepare-v8-coverage.mjs combine`) और ऊपर दिए गए thresholds तथा
  coverage ratchet के साथ c8 report render करता है।

यह विफलता की स्थिति में बंद हो जाता है। `combine` तब c8 के चलने से पहले ही जॉब रोक देता है, जब कोई partial अनुपस्थित हो, किसी अन्य attempt, run या candidate का हो, उसमें बदलाव किया गया हो (उसका packed या raw hash), किसी partial के नाम के अंतर्गत raw artifact हो, receipt द्वारा चुना गया partial न हो, अन्य partials से अलग checkout root के अंतर्गत merge किया गया हो, या वह अपने साथ मौजूद sealed manifest के अलावा raw inputs, bytes या candidate sources बताता हो। `prepare` और `merge-shard` किसी raw artifact के नाम के अंतर्गत partial को अस्वीकार करते हैं, और हर अपेक्षित shard को instrumented coverage लानी होती है। sealed manifest के विरुद्ध जाँच घोषणात्मक है: यह साबित करती है कि partial और उसमें मौजूद manifest एक-दूसरे से सहमत हैं, यह नहीं कि partial उन्हीं raw files से बनाया गया था। इसलिए matching manifest के साथ दोबारा forged और sealed किया गया partial पास हो जाता है, जैसे पहले forged raw artifact पास हो जाता था। `tests/unit/build/v8-shard-partials.test.mjs` और
`tests/unit/build/v8-partial-selection.test.mjs` इन अस्वीकृतियों को निश्चित करते हैं;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow को निश्चित करता है और उसके steps को end to end चलाता है।

वास्तविक runs (46251359087 और 46277472990) पर मापा गया: एक partial का आकार 25–29 MB होता है, जबकि shard के raw artifact का आकार 2.6–2.8 GB था। एक shard 40–70 s अधिक चलता है: `merge-shard` में 55–90 s लगते हैं और उसके स्थान पर किया गया raw upload 15–26 s लेता था। merge को शामिल करके मापा गया सबसे धीमा shard 27.8 मिनट चला, जो `test-unit` की 35 मिनट की सीमा से लगभग 7 मिनट कम है (हर event पर)। merge step की दो सीमाएँ हैं, इसलिए अटका हुआ merge step को विफल कर देता है और shard अपनी raw files फिर भी रखता है: command जॉब के shell के भीतर `timeout --kill-after=30s 300` के अंतर्गत चलता है, और step का 6-मिनट का `timeout-minutes` runner agent के backstop के रूप में बना रहता है। केवल agent की सीमा तब लागू नहीं हुई जब candidate b156 का shard 3 अटक गया (job 142010779551, जो 30 मिनट बाद job limit पर रद्द हुआ)। इसका heap प्रति V8 isolate 2048 MB है: main thread और अधिकतम 4 verification threads runner के 16 GB के भीतर रहते हैं, जबकि पहले प्रत्येक को 8192 MB देने पर 40 GB की आवश्यकता होती थी। समय `test-coverage` में वापस मिलता है: अब यह raw artifacts डाउनलोड नहीं करता (126–259 s; 21.8 GB के बजाय 211 MB partials), पहले runner disk खाली नहीं करता (52–147 s; वह step चलने से पहले hosted runner पर 87 GB खाली था), और raw fold भी नहीं चलाता, जिससे Merge + report + gate में 711–764 s लगते थे; `combine` में 26–29 s लगे।

**संख्याओं में एक बदलाव।** Per-shard fold हर raw input के full fold से हर function के हर offset पर execution count के संबंध में सहमत है (उस run में 87,079 functions की तुलना की गई, किसी का count अलग नहीं था), और statements, lines तथा functions पर भी, जो समान थे। यह इस बात पर सहमत नहीं है कि आस-पास की ranges किस प्रकार nested हैं: merge library हर step पर समान count वाली adjacent ranges को जोड़ती है, इसलिए nesting उस क्रम पर निर्भर करती है जिसमें samples मिलते हैं, और c8 प्रति range एक branch गिनता है। उस run में per-shard fold ने 1,360 अधिक covered branches और कुल 1,359 अधिक branches गिनीं: 84.86% से 84.93% (+0.07 point) हुआ। यह method का एक बार होने वाला बदलाव है, noise नहीं: full fold के उन्हीं inputs को पुनः क्रमित करने पर 159 raw files के एक sample में 10,838 में से branch count अधिकतम 5 तक बदला। Coverage ratchet इसकी वजह से नहीं बदलता: `coverage.branches` (baseline 65.08, direction up) केवल गिरावट पर विफल होता है, और `--require-tighten` advisory है, जबकि `_policy.requireTighten` `false` है (velocity phase)। Baseline को release द्वारा फिर से मापा जाता है, इस बदलाव द्वारा कभी नहीं।

**Switch का निर्णय कैसे लिया गया।** Switch तक per-shard merge pull requests पर full fold के साथ shadow में चलता था, और `scripts/ci/compare-v8-coverage-shadow.mjs` दोनों की तुलना करता था (artifact `coverage-shadow-compare`, 14 दिनों तक रखा जाता था)। उसके `acceptable` में यह भी आवश्यक था कि branch totals मापे गए order noise (reference के 0.05%) के भीतर रहें, जिसे ऊपर बताया गया nesting अंतर स्वाभाविक रूप से पार कर जाता है। इसलिए switch का criterion `equivalent` है: समान inputs, scripts, functions और source maps, हर offset पर समान count, तथा statements, lines और functions समान। Full fold
(`prepare`, जिसे `select-v8-coverage.mjs` तब भी serve करता है जब कोई kind नामित न हो) और comparison स्थानीय उपयोग के लिए बने रहते हैं: उन्हीं sealed raw artifacts को दोनों तरीकों से fold करके तुलना करें।

**ज्ञात सीमा।** किसी partial में transform evidence नहीं होता, इसलिए `combine` एक shard के source layout को दूसरे shard पर project नहीं कर सकता: यह अलग checkout roots के अंतर्गत merge किए गए partials को पहले ही अस्वीकार कर देता है (`partial-checkout-roots-differ`)। Hosted runners एक ही path के अंतर्गत checkout करते हैं, इसलिए वहाँ shards कभी अलग नहीं होते। वह repository variable जो pull request के test shards को self-hosted slots पर भेजता है (2026-10-28 से बंद), उन्हें अलग-अलग paths के अंतर्गत चलाता है: चालू किए जाने पर, ऐसे हर pull request का Coverage job इस अस्वीकृति के कारण विफल हो जाता है, जब तक partials में यह evidence न आ जाए (`docs/ops/RUNNER_BOX.md`)।

एक ऐसा मामला ज्ञात है जो execution counts बदलता है: function-level sample (जिसमें block detail नहीं है) और जिसमें count मौजूद है। V8 बिना block detail वाले functions की रिपोर्ट केवल तब करता है जब वे कभी चले नहीं हों, और 171 हजार वास्तविक function samples में count वाला कोई sample नहीं मिला; incremental merge ऐसे पहले दो samples का count बनाए रखेगा, इसलिए परिणाम इस बात पर निर्भर करेगा कि कौन-से samples पहले मिलते हैं।

### Job: `quality-extended`

Mixed job, जिसमें job-level `continue-on-error` नहीं है: `--ratchet` पास करने वाला step `quality-baseline.json` की तुलना में मापी गई regression पर job को विफल कर देता है। केवल `check:circular-deps` और scanner install step advisory हैं (step-level `continue-on-error: true`)। External scanners `gh release download` के माध्यम से install होते हैं; gitleaks अनुपस्थित होने पर `check:secrets` स्वयं skip हो जाता है (exit 0), जबकि `check:vuln-ratchet`, `check:workflows` और `check:openapi-breaking` का measurement अनुपस्थित होने पर वे विफलता की स्थिति में बंद हो जाते हैं।

| Script                   | मान्य करता है                                                                                                                                                                                                           | अवरोधक                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:circular-deps`    | कोई चक्रीय निर्भरता नहीं (dpdm)                                                                                                                                                                                         | **सलाहकारी**                                |
| `check:bundle-size`      | बंडल का आकार निर्धारित सीमा से अधिक नहीं है; जिसे मापा न जा सके ऐसा आकार भी विफल होता है                                                                                                                                | **`--ratchet` के साथ अवरोधक**               |
| `check:secrets`          | सीक्रेट स्कैनिंग (gitleaks) — बाइनरी अनुपस्थित होने पर छोड़ दिया जाता है                                                                                                                                                | **`--ratchet` के साथ अवरोधक**               |
| `check:vuln-ratchet`     | निर्भरता की कमजोरियाँ (osv-scanner) प्रतिगमित नहीं होतीं — यदि मापन नहीं किया गया हो, तो `--ratchet` INCOMPLETE के रूप में विफल होता है (निकास 2)                                                                       | **`--ratchet` के साथ अवरोधक**               |
| `check:workflows`        | वर्कफ़्लो लिंट (actionlint + zizmor); अनुपस्थित/टूटे हुए स्कैनर, अमान्य रिपोर्ट या अनुपस्थित रैचेट बेसलाइन के कारण INCOMPLETE के रूप में विफलता होती है। मान्य निष्कर्ष चयनित सख्त/सलाहकारी/रैचेट नीति का पालन करते हैं | निष्पादन आवश्यक; CI में zizmor रैचेट अवरोधक |
| `check:openapi-breaking` | पिन किए गए इवेंट कमिट्स के विरुद्ध सार्वजनिक API अनुबंध (PR मर्ज-बेस, पुश से पहले, मर्ज-ग्रुप बेस; शेड्यूल किए गए/मैन्युअल चेकआउट में पहला पैरेंट); आवश्यक मापन विफलता की स्थिति में बंद हो जाता है                     | **`--ratchet` के साथ अवरोधक**               |

### जॉब: `docs-sync-strict`

`main` या `release/**` में स्वीकार किए गए PR में दस्तावेज़ या कोड परिवर्तन होने पर चलता है। विफलता की स्थिति में मर्ज अवरुद्ध करता है।  
`quality.yml` में `docs-gates` जॉब भी उन परिवर्तनों के लिए `check:docs-all` चलाता है।

| Script                         | मान्य करता है                                                                                                                                              | अवरोधक                             |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check:docs-all`               | मेटा-गेट जो नीचे दिए गए 6 सब-गेट क्रमिक रूप से चलाता है                                                                                                    | हाँ                                |
| ↳ `check:docs-sync`            | CHANGELOG और OpenAPI संस्करण की संगति, जब PR रूट में परिवर्तन करता है तब सख्त `llm.txt` मिरर, और रिलीज़ मोड में पूर्ण मिरर जाँच                            | हाँ                                |
| ↳ `check:docs-counts`          | गद्य में दी गई संख्याएँ (प्रदाता संख्या, माइग्रेशन संख्या आदि)। दो मोड: फ़ीचर PR पर `pr`, अन्यत्र `release` — नीचे “व्युत्पन्न मान” देखें                  | हाँ                                |
| ↳ `check:env-doc-sync`         | `.env.example` में मौजूद प्रत्येक env var का दस्तावेज़ों की तालिका में उल्लेख है, और इसके विपरीत                                                           | हाँ                                |
| ↳ `check:deprecated-versions`  | OmniRoute से स्पष्ट रूप से संबद्ध संस्करणों (3.6.x और उससे पहले) को फ़्लैग करता है। तिथियों को अनदेखा करता है।                                             | केवल `--strict` के साथ             |
| ↳ `check:doc-links`            | दस्तावेज़ों में मौजूद आंतरिक markdown लिंक वास्तविक फ़ाइलों (`[text]`/`(path)` रूप) पर ले जाते हैं                                                         | हाँ                                |
| ↳ `check:fabricated-docs`      | दस्तावेज़ों में उल्लिखित रूट, env vars, CLI कमांड, हुक नाम और फ़ाइल पथ कोडबेस में मौजूद हैं। `--strict` के माध्यम से हार्ड गेट; फ़्लैग के बिना सॉफ्ट-फ़ेल। | CI में `--strict` के माध्यम से हाँ |
| `check:cli-i18n`               | CLI की `t()` कुंजियाँ `bin/cli/locales/en.json` में मौजूद हैं (दोनों मोड); रिलीज़ मोड में केवल `en.json` के साथ pt-BR / zh-CN / zh-TW समानता               | हाँ                                |
| `check:openapi-coverage`       | OpenAPI स्पेक वास्तविक रूटों की कम-से-कम रैचेट की गई न्यूनतम संख्या को कवर करता है                                                                         | हाँ                                |
| `check:openapi-security-tiers` | `openapi.yaml` में सुरक्षा-स्तर एनोटेशन `routeGuard.ts` के वर्गीकरणों के अनुरूप हैं                                                                        | **सलाहकारी**                       |
| `check:openapi-routes`         | `openapi.yaml` में मौजूद प्रत्येक पथ वास्तविक `route.ts` पर ले जाता है (भ्रामक सामग्री-रोधक)                                                               | हाँ                                |
| `check:docs-symbols`           | `docs/**/*.md` में मौजूद प्रत्येक `/api/...` संदर्भ वास्तविक `route.ts` पर ले जाता है (भ्रामक सामग्री-रोधक)                                                | हाँ                                |
| `i18n translation drift`       | `.i18n-state.json` के विरुद्ध `docs/i18n/**` मिरर — PR पर सलाहकारी (मिरर अनुवाद वेव द्वारा रीफ़्रेश किए जाते हैं), पुश और नाइटली पर सख्त                   | PR पर **सलाहकारी**                 |

#### अनुवाद मिरर व्युत्पन्न फ़ाइलें हैं (PR मोड बनाम रिलीज़ मोड)

अनुवाद वेव (`docs/i18n-*` / `chore/i18n-*`, जिसमें शेड्यूल किया गया
`i18n-mirror-refresh.yml` भी शामिल है) और रिलीज़ रिफ्रेश, अनुवादित मिरर और `.i18n-state.json` को फिर से लिखते हैं।
रूट `llm.txt` में बदलाव करने वाले फ़ीचर PR उसकी यांत्रिक प्रतियां भी कमिट करते हैं। मिरर गेट
अपना मोड `scripts/check/lib/gateMode.mjs` के माध्यम से इस क्रम में निर्धारित करते हैं: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, फिर Actions इवेंट। स्थानीय रन डिफ़ॉल्ट रूप से `release` होते हैं।

- `check:docs-sync` हर चेक को रिलीज़ मोड में चलाता है। PR मोड में package.json/OpenAPI
  वर्ज़न, रूट CHANGELOG हेडिंग और superseded दस्तावेज़ों की जांच होती है। `config/quality/derived-paths/*.json` में
  ट्रांसलेशन लेखक के रूप में घोषित हेड ब्रांच दोनों मिरर चेक सख्ती से चलाती है। जो PR
  `llm.txt` या उसकी प्रतियों में बदलाव करता है, वह सख्त `llm.txt` चेक चलाता है, और जो PR अनुवादित CHANGELOG
  मिरर में बदलाव करता है, वह सख्त CHANGELOG चेक चलाता है। दोनों docs जॉब्स diff base के रूप में Actions PR
  merge commit के पहले parent का उपयोग करते हैं। जब कोई PR रूट `llm.txt` में बदलाव करता है, तो
  `node scripts/i18n/sync-llm-mirrors.mjs` चलाएं और उसके आउटपुट को रूट बदलाव के साथ कमिट करें। अन्य
  PR के लिए consistency चेक inherited `llm.txt` drift को तब स्वीकार करता है जब हर मिरर मौजूद हो,
  उसका `---` separator बना रहे और उसमें या तो रूट body हो या वह body हो जिसे अधिकांश मिरर साझा करते हों।
- `check:pr-derived-paths` रूट `llm.txt` बदलाव के साथ इन यांत्रिक प्रतियों की अनुमति देता है, जब कमिट की गई
  प्रतियां base versions से copier output से मेल खाती हों, जिसमें उनके locale headers भी शामिल हैं।
  अन्य अनुवाद मौजूदा derived-family नियमों का पालन करते हैं।
- Pre-commit hook `check-docs-sync.mjs --mode=pr` चलाता है, क्योंकि सामान्य स्थानीय रन डिफ़ॉल्ट रूप से
  release मोड में चलता है, जहां base से inherited stale mirror हर अगले commit को रोक देगा
  जब तक translation wave न चले। यही नियम Husky hook द्वारा चलाए जाने वाले किसी भी mode-aware gate पर लागू होता है,
  जिसमें hook `--mode=pr` पास करता है और release-mode रन सख्त verdict देते हैं।
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release मोड हर locale की पुष्टि करता है। PR मोड केवल उन मिरर की पुष्टि करता है जो
  `.i18n-state.json` के अनुसार English source के साथ current हैं (पूरी फ़ाइल का hash, या test द्वारा pin किए गए
  section का recorded section hash) और stale मिरर को कारण सहित छोड़ देता है। `target_hash` provenance checks
  दोनों मोड में हर locale के लिए चलते हैं। Freshness हर `## ` section के अनुसार होती है, unit `run-translation.mjs` hash करता है;
  लंबा section (इस फ़ाइल की gate inventory लगभग आधी है) होने का अर्थ है कि उसमें किया गया कोई भी बदलाव उन मिरर को stale कर देता है,
  और अगली wave तक उनके PR-mode assertions skip होते हैं। यदि English source में कोई anchor अब मौजूद नहीं है,
  तो पूरी फ़ाइल की तुलना पर fallback किया जाता है।
- `i18n translation drift` — PR पर advisory, push, nightly और release cut पर strict होता है, ताकि
  stale mirror release में ship न हो सके।

`scripts/i18n/sync-llm-mirrors.mjs` (जिसे `syncLlmMirrors()` के रूप में भी export किया गया है, और जिसमें `--dry-run`
भी है) उस PR में `llm.txt` मिरर को फिर से लिखता है जो उनके source में बदलाव करता है। Release refresh,
translation wave और शेड्यूल किया गया `i18n-mirror-refresh.yml` भी इसे चलाते हैं। Scheduled refresh
dry run के माध्यम से inherited drift का पता लगाता है और `check:docs-all` से पहले प्रतियों को sync करता है।

`docs/diagrams/` के अंतर्गत बारह README SVG जनरेट किए जाते हैं (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` उन सभी को फिर से जनरेट करता है)। प्रत्येक के लिए एक byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) है, जो release मोड में कमिट की गई फ़ाइल
stale होने पर विफल हो जाता है; PR में, `check:generated-artifacts` उस SVG का मूल्यांकन करता है जिसे PR संपादित करता है और
base का drift release refresh के लिए छोड़ दिया जाता है (देखें [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — और `check:docs-counts` उनके `<text>` nodes से canonical numbers पढ़ता है — यही कारण है कि
outlining step फ़ाइल में हर outlined string को invisible `<text>` के रूप में बनाए रखता है। SVG canonical-numbers check
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) में सूचीबद्ध फ़ाइलों को पढ़ता है:
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, साथ ही `public/images/tier-flow-dark.svg` और `tier-flow-light.svg`; `free-forever`, catalog-entry,
recurring-pool और scoring-factors claims `promise-pillars.svg`, `free-tier-budget.svg` और `strategies-grid.svg` भी पढ़ते हैं।
इन generators द्वारा बनाए गए counts (provider total, MCP tools, routing strategies, free-forever providers, …)
facts snapshot `docs/reference/derived-facts.json` से `scripts/docs/readmeFacts.mjs` के माध्यम से आते हैं,
literals से नहीं, इसलिए किसी भी branch पर diagram को फिर से जनरेट करने पर committed file दोबारा बनती है।
`free-tier-budget.svg` अपनी rows उसी snapshot (`code.freeTierBudget`, वह catalog summary जिसे facts probe रिकॉर्ड करता है) से बनाता है,
इसलिए `FREE_MODEL_BUDGETS` में बदलाव अगले refresh पर card तक पहुंचता है, CI को red करने के बजाय।

### Derived values: `pr` और `release` gate modes

Feature PR कभी भी ऐसा value नहीं लिखता जो उसके base की स्थिति पर निर्भर हो: provider, migration,
MCP-tool और strategy counts, README SVG numbers, facts snapshot। एक step इन सभी को फिर से recompute करता है,
`npm run release:refresh-derived`, जिसे release और nightly derived-refresh PR चलाते हैं। इसलिए **releases के बीच base
जानबूझकर live code से पीछे होता है**, और यदि कोई gate या test tree की तुलना live code से करे, तो
किसी sibling द्वारा provider जोड़ने के बाद हर PR पर red हो जाएगा। इसलिए derived values का मूल्यांकन करने वाले gates
दो में से किसी एक mode में चलते हैं, जिसे `scripts/check/lib/gateMode.mjs` द्वारा निर्धारित किया जाता है (पहला match लागू होता है):

1. कमांड लाइन पर `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` पर्यावरण चर (`pr` या `release`);
3. GitHub Actions इवेंट से स्वचालित रूप से: ऐसा `pull_request` जिसका head `release/v*` न हो,
   `merge_group`, या `omni-queue/**` पर push → `pr`; बाकी सब (push, schedule,
   dispatch, रिलीज़ PR `release/v* → main`, कोई भी स्थानीय रन) → `release`।

प्रत्येक मोड में `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) किस पर विफल होता है:

| मोड       | विफलताएँ                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | लाइव तथ्यों की आवश्यकता |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `release` | हर जाँच, ट्री से एकत्र किए गए तथ्यों के विरुद्ध सख्त समानता (वही व्यवहार जो गेट में हमेशा से था): पुरानी संख्या, संस्करण, कवरेज फ़्लोर या SVG संख्या STRICT drift है                                                                                                                                                                                                                                                                                                           | हाँ                     |
| `pr`      | केवल वही जो बदलाव ने किया, उसी claim extractors के साथ PR base के विरुद्ध diff किया गया: (1) कोई managed value जो उस जाँच और फ़ाइल के लिए base में मौजूद नहीं थी ("PR ने managed number संपादित किया — लाइन को base टेक्स्ट पर पुनर्स्थापित करें"); (2) कोई आवश्यक claim जिसे base में रखा गया था और head में हटा दिया गया। ऐसे content invariants जिन्हें किसी तथ्य की आवश्यकता नहीं है, release mode की तरह चलते हैं; release-only जाँचों को सूचीबद्ध करके छोड़ दिया जाता है | नहीं                    |

Agent-instruction फ़ाइलों में कोई भी derived count नहीं है: `AGENTS.md`, `llm.txt` (और इसकी
`docs/i18n/*/llm.txt` प्रतियाँ), bs `AGENTS.md` fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` और प्रत्येक `skills/*/SKILL.md` स्रोत (उदाहरण के लिए
`ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) और इसके बजाय
`npm run facts` की ओर संकेत करते हैं। invariant "No derived counts (agent-instruction file …)"
दोनों मोड में वहाँ किसी count (providers, migrations, MCP tools और scopes,
routing strategies, scoring factors, mode packs) पर विफल होता है, इसलिए release refresh को
किसी instruction फ़ाइल को फिर से लिखने की आवश्यकता नहीं होती।

`pr` मोड में writer branches managed values को संपादित कर सकती हैं: `chore/derived-*` (रात्रिकालीन refresh
PR), `release/v*`, और translation waves `docs/i18n-*` तथा `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`)। Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) को दोबारा जाँचा नहीं जाता: वे उन PRs का योग करते हैं जिन्हें गेट ने
एक-एक करके पहले ही जाँच लिया है।

Exit codes: `0` साफ़ · `1` STRICT drift (या `--strict` के साथ soft drift) या managed-value
उल्लंघन · `2` infrastructure — code facts एकत्र नहीं किए जा सके (tsx probe विफल हुआ या
समय समाप्त हो गया; timeout `OMNIROUTE_FACTS_TIMEOUT_MS` है, डिफ़ॉल्ट 600000 ms) या CI में PR diff
base का समाधान नहीं किया जा सका। Exit 2 कभी भी documentation divergence नहीं होता: job को
फिर से चलाएँ या environment ठीक करें।

प्रत्येक मोड कहाँ चलता है:

| स्थान                                                                                                   | मोड                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| फ़ीचर PR — `ci.yml` जॉब `docs-sync-strict`, `quality.yml` चरण "Docs accuracy"                           | `pr` (स्वचालित); जॉब बेस को `BASE_SHA` के रूप में पास करता है और `fetch-depth: 2` के साथ चेक आउट करता है                                                                                                   |
| `merge_group`, `omni-queue/**` उम्मीदवार, मर्ज ट्रेन की पूरी गेट सूची                                   | `pr`                                                                                                                                                                                                       |
| रिलीज़ PR (`release/v* → main`), पुश, शेड्यूल किए गए और मैन्युअल रन                                     | `release`                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                            | HARD आइटम `OMNIROUTE_GATE_MODE=pr` के साथ चलते हैं ("क्या बेस में खराबी आई?"); DRIFT आइटम `derived-refresh` `npm run release:refresh-derived -- --check` चलाता है (सख्त दृश्य, कभी भी base-red नहीं खोलता) |
| Release (`/generate-release` चरण 0a और 1; स्किल वायरिंग अलग मालिक-अनुमोदित बदलाव है)                    | `npm run release:refresh-derived` व्युत्पन्न फ़ाइलें लिखता है; फिर रिलीज़ PR की अपनी जाँचें `release` मोड में चलती हैं                                                                                     |
| `nightly-derived-refresh.yml` (दैनिक, उच्चतम `release/vX.Y.Z`, release-freeze के अंतर्गत छोड़ा जाता है) | `npm run release:refresh-derived -- --profile=nightly`; अंतर होने पर यह `chore/derived-refresh` से केवल एक PR खुला रखता है; कभी मर्ज नहीं करता                                                             |

इसके पीछे के कमांड:

- `npm run facts` प्रत्येक व्युत्पन्न संख्या को JSON के रूप में प्रिंट करता है (`scripts/release/facts.mjs`)।
  `--key=code.mcpTools` एक मान प्रिंट करता है, `--snapshot` लाइव ट्री के बजाय कमिट किए गए स्नैपशॉट को पढ़ता है। जब फ़ैक्ट एकत्र नहीं किए जा सकते, तो एग्ज़िट 2 होता है।
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) व्युत्पन्न
  फ़ाइलों की एक ही पास में, इस क्रम में पुनर्गणना करता है (`--only=` के लिए चरण आईडी): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (स्नैपशॉट), `docker-pulls`, `numbers`
  (काउंट्स गेट की रीराइट योजना को पहले दस्तावेज़ों पर लागू किया जाता है, फिर उनकी
  `docs/i18n/` मिरर फ़ाइलों तक पहुँचाया जाता है), `readme-diagrams`, `skills` (जनरेट की गई
  `SKILL.md`), `e2e-timings` (ट्री में `syncE2eTimings` आने तक छोड़ा जाता है), `ui-keys` (`en.json` से हटाई गई कुंजियों को हटाता है और, `--rewritten-since=<ref>` — डिफ़ॉल्ट `origin/main` — के साथ, पिछली रिलीज़ के बाद पुनर्लिखित अंग्रेज़ी मानों को फिर कतार में डालता है; मानों का अनुवाद उसी रन में वातावरण या `.env` में कॉन्फ़िगर किए गए बैकएंड (`OMNIROUTE_TRANSLATION_*`, केवल उन्हीं कुंजियों को पढ़ा जाता है) या Google इंजन द्वारा किया जाता है। बैकएंड के बिना यह कभी भी `__MISSING__` मार्कर नहीं लिखता: रिलीज़ प्रोफ़ाइल विफल हो जाती है, नाइटली कुंजियों को छोड़ देती है, और `--allow-untranslated` जानबूझकर उन्हें लिखता है), `llm-mirrors` और `verify-generated` (लिखने के बाद, release मोड में
  `check:generated-artifacts` और `check:agent-skills-sync` सफल होने चाहिए; `--check` में और जब
  `--only` इसे बाहर रखता है, तब छोड़े जाते हैं; विफलता एग्ज़िट 2 होती है)। `changelog`
  चरण वैकल्पिक है (`--with-changelog`, केवल release प्रोफ़ाइल)। `--profile=nightly`
  कभी भी संस्करण दावे को नहीं छूता। `-- --check` के साथ यह कुछ नहीं लिखता और एग्ज़िट 1 देता है जब कोई फ़ाइल
  बदलेगी या किसी प्रबंधित मान को मैन्युअल संपादन की आवश्यकता होगी (दोनों की सूची दी जाती है); इन्फ़्रास्ट्रक्चर विफलता पर एग्ज़िट 2 होता है। `--json` परिणाम को JSON के रूप में प्रिंट करता है। `docker-pulls` चरण Docker Hub पर
  `diegosouzapw/omniroute` और `cheaperinference/omniroute` की पुल संख्या का योग करता है और
  फ़ॉर्मैट किया गया बैज `docs/badges/docker-pulls.json` में लिखता है। `--check` में यह चरण छोड़ा जाता है, और
  Docker Hub अनुरोध विफल होने पर रिफ़्रेश किसी मौजूदा बैज फ़ाइल को यथावत रखते हुए जारी रहता है।
- `docs/reference/derived-facts.json` उन फ़ैक्ट का स्नैपशॉट है जिनका उपयोग अंतिम रिफ़्रेश ने किया था। इसे केवल
  रिफ़्रेश लिखता है। README SVG जनरेटर इसे पढ़ते हैं, और PR-समय यूनिट टेस्ट कमिट किए गए दस्तावेज़ों और जनरेट की गई फ़ाइलों की तुलना इससे करते हैं — लाइव कोड से कभी नहीं। सूट की एकमात्र लाइव तुलना `tests/unit/check-docs-counts-sync.test.ts` में
  "रिलीज़ रिफ़्रेश चक्र पूरा करता है" है: लाइव फ़ैक्ट के साथ, रिफ़्रेश की रीराइट योजना को मेमोरी में लागू करने पर कोई STRICT ड्रिफ़्ट नहीं बचता जिसे यह रिपोर्ट न करे, और फिर से योजना बनाने पर कुछ भी नहीं बदलता।

स्थानीय रूप से पुनरुत्पादित करने के लिए (स्थानीय रन डिफ़ॉल्ट रूप से `release` पर चलता है):

```bash
npm run check:docs-counts                                       # release: सख्त, लाइव फ़ैक्ट
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # फ़ीचर PR का मूल्यांकन किस आधार पर किया जाता है
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # रिलीज़ क्या रीराइट करेगी
```

समाधान योग्य बेस के बिना (न `BASE_SHA`/`BASE_REF`, न स्थानीय `origin/release/v<version>`) स्थानीय
`pr` रन चेतावनी प्रिंट करता है और विफल होने के बजाय अंतर की जाँच छोड़ देता है।

### जॉब: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                             | Blocking              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n कुंजी कवरेज ≥ 65% है                                                                                                                                                                                          | हाँ (दोनों मोड)       |
| `check:ui-icu`                    | प्रत्येक UI कैटलॉग का प्रत्येक संदेश `IntlMessageFormat` के साथ कंपाइल होता है                                                                                                                                        | हाँ (दोनों मोड)       |
| `check-ui-value-drift` (inline)   | पुनर्लिखित अंग्रेज़ी **मान** अपने पीछे कोई पुराना अनुवाद नहीं छोड़ता                                                                                                                                                  | हाँ (केवल रिलीज़ मोड) |
| `check-new-key-coverage` (inline) | नई अंग्रेज़ी कुंजी का प्रत्येक लोकेल में अनुवाद किया गया है — `__MISSING__:` मार्कर अस्वीकृत है                                                                                                                       | हाँ (केवल रिलीज़ मोड) |
| `check-key-completeness` (inline) | प्रत्येक UI कैटलॉग (और, `--catalog=cli` के साथ, प्रत्येक CLI कैटलॉग) में अपने `en.json` का बिल्कुल वही कुंजी सेट मौजूद है; `pr` मोड में, प्रत्येक कैटलॉग की तुलना मर्ज बेस पर स्वयं उसके बदले गए कैटलॉग से की जाती है | हाँ (दोनों मोड)       |
| `check-translation-ratio`         | प्रत्येक लोकेल का वास्तविक-अनुवाद अनुपात (अंग्रेज़ी के समान / प्लेसहोल्डर / अनुपलब्ध, जिन्हें allowlist से बाहर रखा गया है) `config/quality/i18n-translation-baseline.json` + slack से अधिक नहीं होना चाहिए           | हाँ (केवल रिलीज़ मोड) |

`fetch-depth: 0` आवश्यक है — वैल्यू-ड्रिफ्ट गेट मर्ज बेस के विरुद्ध `en.json` का diff निकालता है।

**दो मोड (2026-11-13 से)।** एक फीचर PR `en.json` (और
`bin/cli/locales/en.json`) में कुंजियाँ जोड़ता या पुनर्लिखता है और किसी अन्य लोकेल को नहीं छूता;
`check:pr-derived-paths` (`pr-test-policy` जॉब, `config/quality/derived-paths/translation.json`
परिवार) ऐसा करने वाले फीचर PR को विफल कर देता है। अन्य लोकेल प्रति रिलीज़ एक बार
`release:refresh-derived` द्वारा पूरे किए जाते हैं, जो `scripts/i18n/sync-ui-keys.mjs` में
`syncUiKeys()` को कॉल करता है (अनुपलब्ध कुंजियाँ जोड़ना, हटाई गई कुंजियों को हटाना,
पुनर्लिखित अंग्रेज़ी के अनुवादों को `rewrittenSinceRef` से चिह्नित करना, अनुवाद करना), या
अनुवाद वेव द्वारा। गेट `scripts/check/lib/gateMode.mjs` से मोड पढ़ते हैं: `pr` मोड (फीचर PR,
`merge_group`, `omni-queue/**`) में ऊपर दिए गए रिलीज़-मोड गेट `SKIP reason=pr-mode` प्रिंट करते हैं
और 0 के साथ बाहर निकलते हैं; `release` मोड (रिलीज़ PR, `main` पर पुश,
`workflow_dispatch`, स्थानीय रन) में वे पहले की तरह सख्त रहते हैं, और रिलीज़ PR पर
diff-aware गेट को `BASE_REF=origin/main` मिलता है, इसलिए वे चक्र में जोड़ी या पुनर्लिखी गई
प्रत्येक कुंजी का निर्णय करते हैं। फीचर-PR का परिणाम स्थानीय रूप से `--mode=pr` के साथ
पूर्वावलोकित करें।

`pr` मोड में भी जो PR लोकेल कैटलॉग बदलता है (अनुवाद वेव, रिलीज़ रिफ्रेश,
केवल-अनुवाद सुधार), उसे छोड़ा नहीं जाता: `check-key-completeness` मर्ज बेस पर उसी कैटलॉग के
विरुद्ध उसके द्वारा बदले गए प्रत्येक कैटलॉग का निर्णय करता है (`scripts/i18n/lib/touched-catalogs.mjs`)
और इन स्थितियों में विफल होता है: कैटलॉग से कोई कुंजी हट गई हो, `en.json` में न होने वाली कोई
कुंजी मौजूद हो, वास्तविक अनुवाद `__MISSING__:` मार्कर या अंग्रेज़ी पाठ में बदल गया हो, या
ऐसा मान हो जो उस अंग्रेज़ी स्ट्रिंग के प्लेसहोल्डर/टैग के साथ अब इंटरपोलेट न होता हो जिसे PR ने
नहीं छुआ। PR में नया कैटलॉग पूरे `en.json` कुंजी सेट के साथ होना चाहिए। इस तरह, जिन कैटलॉग को
PR छूता है, उनके लिए यह वही जाँच करता है जो ratio और CLI-parity गेट करते।

लोकेल-पैरिटी यूनिट परीक्षण (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` के माध्यम से उन्हीं मोड का
पालन करते हैं: `pr` मोड में वे key-parity assertions को छोड़ देते हैं और उन कुंजियों की
placeholder parity को रिलीज़ रिफ्रेश के लिए छोड़ देते हैं जिनकी अंग्रेज़ी मर्ज बेस के बाद बदली
है (जब यूनिट-टेस्ट जॉब का shallow checkout इसे पढ़ नहीं सकता, तब प्रत्येक कुंजी)। वह helper
**एकमात्र** स्वीकृत mode-conditional skip है:
`check:test-masking` `.skip(` और `{ skip: true }` की गिनती करता है, लेकिन उसके द्वारा लौटाए गए
computed `{ skip: "<reason>" }` की नहीं; इसलिए `tests/unit/locale-parity-mode.test.ts` उन
परीक्षणों की सूची को स्थिर रखता है जिन्हें इसका उपयोग करने की अनुमति है — इसमें नया परीक्षण
जोड़ना उस सूची में समीक्षा किया गया बदलाव है।

#### `check-ui-value-drift` — पुराने-अनुवाद का गेट

यह उस एक i18n regression को पकड़ता है जिसे अन्य गेट संरचनात्मक रूप से नहीं देख सकते: अंग्रेज़ी
मान को पुनर्लिखा जाता है और पिछले अंग्रेज़ी पाठ से निकले अनुवाद पुराने ही रह जाते हैं, इसलिए
गैर-अंग्रेज़ी उपयोगकर्ता आत्मविश्वास से लिखी हुई, लेकिन अब गलत कॉपी पढ़ते रहते हैं।

यह वास्तविक रूप से जारी किया गया था। Antigravity लॉगिन हेल्पर के आने पर
`oauthModal.googleOAuthWarning` को पुनर्लिखा गया (#5203); **43 में से 39 लोकेल** ऐसे पाठ पर
बने रहे जिसमें ऑपरेटरों को "पूरे URL को कॉपी करके नीचे पेस्ट करने" के लिए कहा गया था — ऐसा
प्रवाह जो उस प्रोवाइडर के लिए पूरा नहीं हो सकता। #8463 तक इस पर ध्यान नहीं गया, क्योंकि:

- `sync-ui-keys` केवल **अनुपस्थित** कुंजियों को भरता है, पुरानी कुंजियों को कभी नहीं;
- `check-ui-keys-coverage` कुंजी की _उपस्थिति_ गिनता है, इसलिए पुराना अनुवाद covered माना जाता है;
- `check-translation-drift` `docs/i18n/<locale>/**.md` दस्तावेज़ी मिरर को ट्रैक करता है —
  यह `src/i18n/messages/*.json` को कभी नहीं पढ़ता। यह `docs-sync-strict` जॉब में चलता है:
  PR पर advisory, पुश और nightly पर strict; अनुवाद वेव मिरर को रिफ्रेश करती है, फीचर PR को नहीं।

**डिफ-अवेयर, बेसलाइन-आधारित नहीं।** यह मर्ज बेस पर मौजूद `en.json` की तुलना
वर्किंग ट्री से करता है; जिन कुंजियों का अंग्रेज़ी मान बदला है, उनके लिए ऐसा कोई भी लोकेल
जिसमें अब भी अपरिवर्तित अनुवाद है, पुराना माना जाता है। यह जानबूझकर **पहले से मौजूद ऋण को
स्थिर रखता है** — कोई डिफ यह नहीं बता सकता कि लंबे समय से मौजूद अनुवाद किस पुराने अंग्रेज़ी
पाठ से आया था, इसलिए गेट केवल वर्तमान बदलाव से प्रभावित चीज़ों का ही मूल्यांकन करता है।
विकल्प (प्रति-कुंजी हैश बेसलाइन) के लिए लगभग 600 KB की जनरेट की गई फ़ाइल चाहिए होती, जो
सबसे बड़ी मौजूदा बेसलाइन से 3× बड़ी है और हर i18n PR में बदलती रहती।

इसे संतुष्ट करने के दो तरीके हैं:

1. प्रभावित अनुवाद अपडेट करें, या
2. उन्हें `__MISSING__:<new english>` पर सेट करें — रनटाइम तब सही अंग्रेज़ी
   (`src/i18n/request.ts::deepMergeFallback`, #7258) दिखाता है और कुंजी अनुवाद के लिए कतारबद्ध हो जाती है।

यदि स्ट्रिंग का **अर्थ** बदल गया है, तो **कुंजी का नाम बदलना** बेहतर है: नई कुंजी पुराने
अनुवाद को विरासत में नहीं ले सकती। #8463 में यही पैटर्न इस्तेमाल किया गया था।

```bash
npm run i18n:check-value-drift          # सख्त (CI में यही चलता है)
npm run i18n:check-value-drift:warn     # केवल रिपोर्ट करें
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

जब बेस कैटलॉग पढ़ा नहीं जा सकता (बेस रेफ़ के बिना shallow clone), तो यह
`SKIP reason=base-unresolved` के साथ 0 से बाहर निकलता है और `check-openapi-breaking` का
अनुसरण करता है। केवल रिलीज़ मोड: फ़ीचर PR अंग्रेज़ी पाठ को फिर से लिखकर वहीं रुकता है;
रिलीज़ रिफ्रेश उसके पीछे छूटे अनुवादों को चिह्नित करता है
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, वही `findStaleTranslations`)।

### जॉब: `i18n`

पूर्ण i18n सत्यापन मैट्रिक्स (प्रति लोकेल एक जॉब)। पूरी जॉब सलाहकारी है।

| स्क्रिप्ट                       | सत्यापित करता है              | ब्लॉकिंग                                             |
| ------------------------------- | ----------------------------- | ---------------------------------------------------- |
| `validate_translation.py quick` | प्रति लोकेल अनुवाद की पूर्णता | **सलाहकारी** (पूरी जॉब पर `continue-on-error: true`) |

### जॉब: `pr-test-policy`

केवल पुल रिक्वेस्ट पर चलता है।

| स्क्रिप्ट              | सत्यापित करता है                                                                                                                                      | ब्लॉकिंग |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | वे PR जो `src/`, `open-sse/`, `electron/` या `bin/` में प्रोडक्शन कोड बदलते हैं, उनमें टेस्ट शामिल या अपडेट होने चाहिए (Hard Rule #8)                 | हाँ      |
| `check:test-masking`   | बदली गई टेस्ट फ़ाइलें नेट assert संख्या कम नहीं करतीं या `assert.ok(true)` टॉटोलॉजी नहीं जोड़तीं                                                      | हाँ      |
| `check:pr-evidence`    | PR बॉडी बदलाव के लिए टेस्ट/VPS प्रमाण का उल्लेख करती है (PR गद्य में grep करके Hard Rule #18 को यांत्रिक रूप से लागू करता है — नाज़ुक, Backlog देखें) | हाँ      |

### जॉब: `test-vitest`

`build` के बाद चलता है। विफल होने पर मर्ज रोकता है।

| सूट              | सत्यापित करता है                                 | ब्लॉकिंग                                                                                                                        |
| ---------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP सर्वर (110 टूल), autoCombo, कैश — vitest रनर | हाँ                                                                                                                             |
| `test:vitest:ui` | UI कंपोनेंट टेस्ट — vitest रनर                   | **ब्लॉकिंग** — `vitest.config.ts` में पहले से मौजूद विफलताओं को स्पष्ट रूप से बाहर रखा गया है; नई विफलताएँ जॉब विफल कर देती हैं |

### जॉब: `test-doc-pinned`

ऐसी पुल रिक्वेस्ट पर चलता है जिसमें दस्तावेज़ों या संदेश कैटलॉग को बदलने वाला कोड नहीं है
(`code != 'true'` और `docs == 'true'` या `i18n == 'true'`)। विफल होने पर मर्ज रोकता है
(प्रवेश शर्त `pr-without-code`, जो जॉब की `if` शर्त के अनुरूप है)।

ऐसी PR यूनिट, Vitest और इंटीग्रेशन जॉब छोड़ देती है, लेकिन कुछ टेस्ट किसी दस्तावेज़ या
कैटलॉग को फ़ाइल के रूप में पढ़ते हैं (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`,
`docs/openapi.yaml`, `src/i18n/messages/en.json`)। 2026-11-28 तक वे केवल omni-queue
बैच में चलते थे, जहाँ किसी दस्तावेज़ PR द्वारा उनमें से एक के टूटने पर पूरा बैच लाल हो जाता था।

| स्क्रिप्ट                                     | कार्य                                                                                                                                        |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | उन ट्रैक किए गए टेस्ट फ़ाइलों की सूची बनाता है जिनमें बदले गए दस्तावेज़ या कैटलॉग का नाम, या उसे समाहित करने वाली डायरेक्टरी का नाम है       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | उस सूची को `package.json` से पढ़े गए `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` और `test:vitest:ui` के कमांड के साथ चलाता है |

बदली गई फ़ाइलें पुल रिक्वेस्ट के मर्ज कमिट से, मर्ज के विरुद्ध पहले पैरेंट से पढ़ी जाती हैं
(`git diff --name-only --no-renames HEAD^1 HEAD`): यानी बेस टिप के ऊपर PR में किए गए बदलाव,
रीनेम के दोनों पथों सहित। जॉब किसी इवेंट SHA का नाम नहीं लेती और कुछ फ़ेच नहीं करती, तथा
यदि चेकआउट दो-पैरेंट वाला मर्ज न हो तो विफल हो जाती है।

कोई टेस्ट किसी फ़ाइल का नाम पथ लिटरल, इम्पोर्ट (रिलेटिव या `@/` और
`@omniroute/open-sse/` एलियास के माध्यम से), या इंटरपोलेशन वाले ऐसे टेम्पलेट से लेता है
जिसकी स्थिर डायरेक्टरी गिनी जाती है (`docs/i18n/${locale}/...` का नाम
`docs/i18n` है)। हेल्पर की एक परत का अनुसरण किया जाता है: `tests/` या `scripts/` के
अंदर का ऐसा गैर-टेस्ट मॉड्यूल जो बदली गई फ़ाइल का नाम लेता है, उसे इम्पोर्ट करने वाले या
उसका पथ नामित करने वाले हर टेस्ट को पिन करता है। चयन प्रक्रिया टेस्ट चलाने के पक्ष में
सावधानी बरतती है। इस जॉब का कोई सूट जिस फ़ाइल को एकत्र नहीं करता (e2e स्पेक, किसी
सब-पैकेज का टेस्ट), उसे जॉब सारांश में सूचीबद्ध किया जाता है और चलाया नहीं जाता।

एक खाली चयन किसी भी इंस्टॉल से पहले जॉब समाप्त कर देता है। डिफ में कोड होने पर जॉब इसे छोड़ देता है: यूनिट, Vitest और इंटीग्रेशन जॉब हर टेस्ट चलाते हैं।

चयन अभी भी इन्हें नहीं देख सकता, इसलिए ये अभी भी केवल बैच में चलते हैं:

- दो या अधिक हेल्पर मॉड्यूल के माध्यम से पहुँचा गया दस्तावेज़ (किसी हेल्पर का हेल्पर);
- किसी स्क्रिप्ट द्वारा पढ़ा गया दस्तावेज़, जिसे टेस्ट उस स्क्रिप्ट का पाथ लिटरल के रूप में बताए बिना स्पॉन करता है, या `src/` या `open-sse/` के अंतर्गत किसी ऐसे मॉड्यूल द्वारा पढ़ा गया दस्तावेज़ जिसे टेस्ट इम्पोर्ट करता है।

### नाइटली वर्कफ़्लो (शेड्यूल किए गए, सलाहकारी)

ये क्रॉन शेड्यूल (`workflow_dispatch` सहित) पर चलते हैं और PR पर कभी नहीं चलते। सभी सलाहकारी हैं।

| वर्कफ़्लो              | मान्य करता है                                                                                                                                                            | अवरोधक       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| `nightly-property`     | रैंडम सीड + अधिक रन काउंट के साथ fast-check प्रॉपर्टी टेस्ट                                                                                                              | **सलाहकारी** |
| `nightly-resilience`   | हीप-ग्रोथ गेट, कैओस फ़ॉल्ट-इंजेक्शन, k6 लोड/सोक                                                                                                                          | **सलाहकारी** |
| `nightly-llm-security` | promptfoo इंजेक्शन गार्ड (ब्लॉक मोड) + garak प्रोब (प्रोवाइडर सीक्रेट के बिना छोड़ा जाता है)                                                                             | **सलाहकारी** |
| `nightly-schemathesis` | लाइव OmniRoute के विरुद्ध OpenAPI कॉन्ट्रैक्ट फ़ज़िंग (schemathesis), `docs/openapi.yaml` का उपयोग करके — स्पेक उल्लंघनों / अनहैंडल्ड 500s को सामने लाता है (Fase 8 B.4) | **सलाहकारी** |
| `nightly-mutation`     | तेज़ यूनिट लेन पर Stryker म्यूटेशन-टेस्टिंग स्कोर — बचे हुए म्यूटेंट कमज़ोर एसेर्ट्स को सामने लाते हैं                                                                   | **सलाहकारी** |
| `nightly-compat`       | समर्थित `engines.node` रेंज में Node इंजन कम्पैटिबिलिटी मैट्रिक्स                                                                                                        | **सलाहकारी** |

परफ़ॉर्मेंस बेसलाइन (हीप, TTFB, बिल्ड समय) रिकॉर्ड की जाती हैं, गेट नहीं की जातीं: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) देखें (`npm run perf:lts-baseline`)।

## वेग चरण (2026-08-30 → v4.0 LTS): प्रत्येक आधार रेखा 20% ढीली हुई

मालिक का निर्णय (2026-08-30): v4.0 मॉड्यूलराइजेशन तक, शिपिंग गति ऋण रेखा को बनाए रखने से अधिक मायने रखती है। प्रत्येक** संख्यात्मक** एक ऑडिटेबल पास में रैचेट बेसलाइन को 20% तक ढीला कर दिया गया था, और चरण को `config/quality/quality-baseline.json` में घोषित किया गया है:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| क्या बदल गया                                                                                                                                                             | कहाँ                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `metrics.*.value` — निचली-बेहतर गिनती × 1.2, उच्चतर-बेहतर प्रतिशत ÷ 1.2 (कवरेज मंजिल 60 रखी गई, `eslintErrors` 0 रहता है, `eslintWarnings` 0 → जमे हुए दमन गिनती का 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` नोट प्रत्येक → से पहले और बाद में सूचीबद्ध करता है) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                         | `complexity-baseline.json`, `duplication-baseline.json`                                                   |
| `cap`, `testCap`, प्रत्येक `frozen[*]` / `testFrozen[*]` लाइन कैप × 1.2                                                                                                  | `file-size-baseline.json`                                                                                 |
| प्रति-फ़ाइल/प्रति-टीएस-कोड गणना × 1.2                                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json`    |
| `THRESHOLD` 36 → 30                                                                                                                                                      | `scripts/check/check-openapi-coverage.mjs`                                                                |
| `--require-tighten` सलाहकार बन जाता है जबकि `_policy.requireTighten === false`                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                               |
| रात्रिकालीन `bank-ratchet-shrinks` रुकता है (यह मापी गई सिकुड़न को रोक देगा और हेडरूम को पूर्ववत कर देगा)                                                                | `.github/workflows/nightly-release-green.yml`                                                             |

अनुमति सूचियाँ (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,…) हैं** नहीं** बजट और छुआ नहीं गया. Pass/fail नीति द्वार (रहस्य, SQL नियम, docs/env अनुबंध, i18n समता, इकाई परीक्षण) अपरिवर्तित हैं — एक लाल परीक्षण अभी भी एक लाल परीक्षण है।

**टूलींग**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — एक-शॉट विश्राम (`scripts/quality/relax-baselines.mjs`); एक ही नोट को दो बार चलाने से इंकार कर दिया।
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — प्रत्येक संख्यात्मक गेट को CI की तरह मापता है और प्रति गेट शेष हेडरूम प्रिंट करता है (`scripts/quality/baseline-headroom.mjs`)। रात्रिकालीन `baseline-headroom` कार्य वर्कफ़्लो रन सारांश में तालिका प्रकाशित करता है और अपनी JSON/Markdown रिपोर्ट `baseline-headroom-<run_id>` के रूप में अपलोड करता है, जिसे 90 दिनों के लिए बनाए रखा जाता है। चेतावनी और महत्वपूर्ण पंक्तियाँ उनकी सीमा के 10% के भीतर या पहले से ही उससे ऊपर के गेटों की पहचान करती हैं। खर्च किए जा रहे बजट के लिए प्रारंभिक चेतावनी के रूप में इन रिपोर्टों की समीक्षा करें; आपत्तिजनक गेट के `_rebaseline_*` नोट्स का निरीक्षण करें। कार्य अब कोई स्थायी समस्या नहीं बनाता या अद्यतन नहीं करता; #12149 पहले की रिपोर्ट के इतिहास को सुरक्षित रखता है।

**2026-08-30 से नया-कोड मोड (क्लीन-एज़-यू-कोड) —, केवल PR फास्ट-पाथ**

`pull_request` घटनाओं पर `quality.yml` `--base-ref <PR base SHA>` `check:file-size`, `check:complexity-ratchets` और `check:dead-code` तक भेजता है। `check:complexity-ratchets` और `check:dead-code` के लिए गेट HEAD तुलना मर्ज-बेस से करता है** PR द्वारा स्पर्श की गई फ़ाइलों तक ही सीमित है** (`scripts/check/newCodeMode.mjs`: मर्ज-बेस को थ्रोअवे `git worktree` में मूर्त रूप दिया गया है, ESLint/knip वहां चलता है और HEAD पर, प्रति-फ़ाइल गणना भिन्न होती है):

- **अवरुद्ध** — PR फ़ाइलों में cyclomatic/cognitive उल्लंघन या मृत निर्यात जोड़ा जो इसे बदल दिया (लॉग में`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **परामर्शी** — वैश्विक कुल बनाम जमे हुए आधार रेखा। विरासत में मिला बहाव किसी निर्दोष PR कभी लाल नहीं करता; रिलीज सामंजस्य पर बहाव को फिर से जमा दिया जाता है और हेडरूम जॉब द्वारा देखा जाता है।

`check:file-size` अपनी शर्तों (`scripts/check/check-file-size.mjs`, #8522) पर आधार रेफरी का उपयोग करता है: यह पेड़ में प्रत्येक स्रोत और परीक्षण फ़ाइल की जांच करता है, `git show` के साथ PR आधार पर प्रत्येक की लाइन गिनती पढ़ता है, और फ़ाइल को केवल तभी विफल करता है जब यह बेसलाइन सीमा (`frozen` / `testFrozen`, या बेसलाइन के बाहर फ़ाइल के लिए `cap` / `testCap` ) और उसके आधार आकार से बड़ा हो जाता है। एक फ़ाइल जो पहले से ही आधार पर चली गई है, इसलिए कभी भी निर्दोष PR को लाल नहीं करती है।

`check:boundary:ratchet` अपने एकल नंबर (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) पर एक ही नियम लागू करता है: PR घटनाओं पर `quality.yml` फास्ट-गेट्स और `ci.yml` लिंट जॉब दोनों PR बेस SHA पास करते हैं, बेस कमिट को `git archive` एक्सपोर्ट से मापा जाता है, और PR केवल तभी विफल होता है जब इसकी `open-sse → src` एज गिनती `metrics.boundaryOpenSseToSrc` के बड़े और आधार पर गिनती से अधिक हो जाती है। छत के ऊपर बेस बहाव की सूचना दी गई है (`base drift herdado`) लेकिन कभी भी निर्दोष PR लाल नहीं करता है; पुश → मुख्य पूर्ण सीमा रखता है, और एक अघुलनशील आधार SHA एक चेतावनी के साथ उस पर वापस आ जाता है। किसी सापेक्ष विफलता पर, गेट फैसले से पहले आधार से अनुपस्थित दस आयात किनारों को `[boundary] new edge: <from> → <to>` के रूप में सूचीबद्ध करता है और रिपोर्ट करता है कि उसने कितने छोड़े हैं। GitHub क्रियाओं में, प्रत्येक सूचीबद्ध किनारा एक त्रुटि एनोटेशन भी उत्पन्न करता है, जो आयात करने वाली फ़ाइल से जुड़ा होता है, जब उसका पथ 200-वर्ण प्रदर्शन सीमा के भीतर फिट होता है और इसमें कोई लीगेसी `##[` वर्कफ़्लो-कमांड मार्कर नहीं होता है।

एक ओमनी-क्यू उम्मीदवार ( `omni-queue/**` पर एक धक्का, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) देखें) को पुल अनुरोध के समान उपचार मिलता है: दोनों वर्कफ़्लो उम्मीदवार आधार (`needs.changes.outputs.candidateBase`) को `--base-ref` के रूप में पास करते हैं, और `check:ts7-diagnostics-ratchet` इसके विरुद्ध भी चलता है। दो नए-कोड गेटों के लिए तुलना का आधार वह SHA है, न कि शीर्ष मर्ज कमिट का पहला पैरेंट, इसलिए बैच के प्रत्येक पुल अनुरोध का मूल्यांकन किया जाता है।

`workflow_dispatch` चलता है, रिलीज़-ग्रीन स्वीप और रात्रिकालीन हेडरूम जॉब का कोई PR आधार नहीं है और पूर्ण (वैश्विक) तुलना रखता है। कवरेज, दोहराव और टाइप-कवरेज अभी वैश्विक बने हुए हैं (उनके उपकरण सस्ते में प्रति-फ़ाइल अंतर उत्पन्न नहीं करते हैं) समान उपचार के लिए — उम्मीदवार।

**चरण को v4.0 पर बंद करना (LTS = पहले से अधिक सख्त, "वापस सामान्य पर नहीं")**

1. शुद्ध `release/v4.0.0` टिप पर: रिकॉर्ड के लिए `npm run quality:headroom --json`, फिर `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, प्रत्येक टाइपचेक गेट का `--update` — प्रत्येक बेसलाइन मापा मूल्य पर गिरता है।
2. `quality-baseline.json` से `_policy` हटाएं ( `--require-tighten` और रात्रिकालीन बैंकिंग को पुनः हथियार दें), `check-openapi-coverage.mjs` में `THRESHOLD = 36` (या उच्चतर) पुनर्स्थापित करें।
3. माप से परे कसें जहां मॉड्यूलरीकरण ने भुगतान किया: फ़ाइल-आकार `cap` वापस 1000 (या 800), कवरेज फर्श + 5, मॉड्यूलर पैकेजों के लिए मृत निर्यात 0।

## रैचेट बेसलाइन (`quality-baseline.json`)

रैचेट इंजन (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json`
को पढ़ता है और उसकी तुलना नए सिरे से एकत्र किए गए `quality-metrics.json` से करता है। कोई भी
मेट्रिक यदि अपने epsilon से अधिक खराब होती है, तो बिल्ड विफल हो जाता है। `ci.yml` में इंजन
बेसलाइन के अलग-अलग स्लाइस पर दो बार चलता है: `test-coverage` में `--only coverage.` और
`quality-gate` में `--except coverage.` (देखें
[कवरेज रैचेट `test-coverage` में चलता है](#the-coverage-ratchet-runs-in-test-coverage))।

वर्तमान में ट्रैक की जाने वाली मेट्रिक्स:

| मेट्रिक               | दिशा   | अर्थ                                         |
| --------------------- | ------ | -------------------------------------------- |
| `eslintWarnings`      | `down` | ESLint चेतावनियों की संख्या नहीं बढ़नी चाहिए |
| `coverage.statements` | `up`   | स्टेटमेंट कवरेज कम नहीं होना चाहिए           |
| `coverage.lines`      | `up`   | लाइन कवरेज कम नहीं होना चाहिए                |
| `coverage.functions`  | `up`   | फ़ंक्शन कवरेज कम नहीं होना चाहिए             |
| `coverage.branches`   | `up`   | ब्रांच कवरेज कम नहीं होना चाहिए              |

वास्तविक सुधार के बाद बेसलाइन अपडेट करने के लिए:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` फ़्लैग वर्तमान मापे गए मानों को `quality-baseline.json` में लिखता है।
किसी सुधार को दर्ज करना रिलीज़/नाइटली कार्य है, फ़ीचर PR का नहीं: `--require-tighten`
(चरण 6A.5) केवल रिलीज़ मोड (push, schedule, रिलीज़ PR, स्थानीय रन) में दर्ज न किए गए
सुधार को विफल करता है। फ़ीचर PR (`pr` गेट मोड) में यह सुधार को सूचना के रूप में प्रिंट करता है
और पास हो जाता है; रिग्रेशन दोनों मोड में विफल होता है। वेलोसिटी चरण के दौरान यह हर जगह
सलाहकारी होता है (`_policy.requireTighten: false`)। देखें
[जनरेट की गई फ़ाइलें और रिलीज़ पर लिखी गई व्युत्पन्न बेसलाइन](#generated-files-and-derived-baselines-written-at-release)।

### CodeQL रैचेट: रिफ़्रेश कैडेंस और मैन्युअल ट्रिगर

**दायरा।** पुल रिक्वेस्ट पर (`ci.yml` → `quality-gate` और
`quality.yml` → `lint-guard` में `CODEQL_RATCHET_SCOPE: auto`) गेट यह जाँचता है कि PR
क्या जोड़ता है: PR के अपने विश्लेषण (`refs/pull/N/head`, हेड कमिट पर) के खुले CodeQL अलर्ट,
जिनका अलर्ट नंबर बेस शाखा पर खुला नहीं है। यह तभी विफल होता है जब PR कम-से-कम एक अलर्ट
जोड़ता है और बेस काउंट में जोड़े गए अलर्ट मिलाने के बाद `metrics.codeqlAlerts.value` पार हो
जाता है। यह हेड के विश्लेषण के लिए अधिकतम
`CODEQL_RATCHET_WAIT_SECONDS` (दोनों वर्कफ़्लो में 900; `--wait` इसे अधिमान्य होता है) तक
प्रतीक्षा करता है और हर 60 सेकंड में पोल करता है। 5xx पर एक बार फिर प्रयास किया जाता है।
विश्लेषण न मिलने या किसी अन्य API त्रुटि की स्थिति में यह नीचे दिए गए रिलीज़ दायरे पर वापस
चला जाता है और लॉग में ऐसा बताता है। जब बेस पहले से सीमा से ऊपर हो, तो PR दायरा PR चेक पर
`::warning` एनोटेशन ("release over the CodeQL ceiling: N > M") प्रिंट करता है, लेकिन PR
को विफल नहीं करता। स्थानीय रूप से PR का परिणाम दोहराने के लिए
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` चलाएँ।

**रिलीज़ दायरा कहाँ अवरोध उत्पन्न करता है।** रिलीज़ दायरा डिफ़ॉल्ट शाखा के खुले अलर्टों की
गिनती सीमा के विरुद्ध करता है। यह केवल `main` पर push को रोकता है: `ci.yml` और
`quality.yml` केवल `main` और `omni-queue/**` पर push होने पर चलते हैं, omni-queue उम्मीदवार
पर चरण `continue-on-error` है, और Release-Green इसे DRIFT आइटम के रूप में दर्ज करता है,
जो कभी base-red नहीं खोलता। इसलिए `main` से पहले, सीमा से ऊपर की रिलीज़ कुछ भी नहीं रोकती:
5 की बेस पर दो PR, जिनमें से प्रत्येक एक अलर्ट जोड़ता है, दोनों पास हो जाते हैं, और रिलीज़
बिना किसी लाल चेक के 7 तक पहुँच जाती है; बाद के PR पर केवल `::warning` दिखाई देता है।
वैकल्पिक रूप से सक्षम किया जाने वाला `validate-release-green.mjs --codeql-hard`
(डिफ़ॉल्ट रूप से बंद; मालिक का निर्णय) सीमा से ऊपर की मापी गई गिनती को HARD बनाता है,
इसलिए यह वह base-red इश्यू खोलता है जो मर्ज को रोकता है। छोड़ी गई माप DRIFT ही रहती है।
इसे `nightly-release-green.yml` में चालू करने के लिए सत्यापन चरण पर
`security-events: read` और `GH_TOKEN` भी आवश्यक हैं। इनके बिना रैचेट स्किप हो जाता है और
आइटम "not measured" रिपोर्ट करता है।

रिलीज़ दायरा **प्रति PR नहीं, बल्कि शेड्यूल पर रिफ़्रेश की गई रिपॉज़िटरी स्थिति पढ़ता है।**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` यह रिपोर्ट करता है:
`state: configured`, `schedule: weekly`: यह GitHub का default-setup स्कैन है, प्रति-push
विश्लेषण नहीं। परिणामस्वरूप, अलर्ट ठीक करने वाला PR मर्ज होने के बाद रिलीज़ दायरा अगला
शेड्यूल किया गया स्कैन चलने तक पुरानी, अधिक गिनती पढ़ता रहता है। खुले PR का मूल्यांकन PR
दायरे में होता है, इसलिए पुरानी रिलीज़ गिनती अब उन्हें लाल नहीं करती।

**मैन्युअल रिफ़्रेश**: `gh workflow run codeql.yml --ref release/vX.Y.Z` विश्लेषण को फिर से
चलाता है और कुछ ही मिनटों में अलर्ट पुनः प्रकाशित करता है। पहले `.github/workflows/codeql.yml`
पढ़ें — इसका हेडर समझाता है कि यह केवल **`workflow_dispatch` है, क्योंकि यह
GitHub के "default setup" से टकराता है** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`)। `push`/`pull_request`/
`schedule` ट्रिगर पुनर्स्थापित करने के लिए पहले **मालिक की कार्रवाई आवश्यक है**:
Settings → Code security → CodeQL: Default → Advanced। उस स्विच के बिना
`schedule:` ट्रिगर न जोड़ें — इससे केवल विफल रन उत्पन्न होंगे।

**गिनती घटने के बाद बेसलाइन को कसा करें** — `node scripts/check/check-codeql-ratchet.mjs
--update` नई मापी गई गिनती को `quality-baseline.json` →
`metrics.codeqlAlerts.value` में लिखता है, ताकि रैचेट चुपचाप पुरानी सीमा तक वापस बढ़े हुए
रिग्रेशन की अनुमति न दे। कार्य किया हुआ उदाहरण (2026-09-02/03): PR #12502 ने 7 वास्तविक
अलर्ट ठीक किए (13 → 6 मापे गए खुले अलर्ट); PR #12530 ने मेल खाने के लिए स्थिर बेसलाइन को
11 → 6 तक कसा; फिर शेष 6 को प्रति-अलर्ट औचित्य के साथ dismiss करके 0 खुले अलर्ट तक लाया गया।

**Dismissals ऑपरेटर का निर्णय हैं (Hard Rule #14)** — तकनीकी औचित्य को dismissal टिप्पणी में
दर्ज किए बिना कभी भी CodeQL अलर्ट को dismiss न करें: अपस्ट्रीम-प्रोटोकॉल की आवश्यकता के लिए
`won't fix`, टेस्ट फ़िक्स्चर के लिए `used in tests`, ऐसे sanitizer के लिए जिसे CodeQL देख
नहीं सकता `false positive` (पूर्व उदाहरण: `docs/security/ERROR_SANITIZATION.md`)।

---

## परीक्षण पुनःप्रयास नीति (WS5.4, v3.8.49)

पुनःप्रयास प्रति-रनर होता है, कभी भी वैश्विक रूप से लागू नहीं — एक blanket retry वास्तविक प्रतिगमन को
अदृश्य flakes में बदल देता है:

| रनर              | नीति                                                                                                                                                    | कारण                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI में केवल `retries: 2`, साथ में `trace: on-first-retry`                                                                                               | ब्राउज़र/नेटवर्क का समय वास्तव में अनियत होता है; trace के साथ किया गया कोई भी पुनःप्रयास flake को निदान योग्य artifact में बदल देता है |
| Vitest           | कोई वैश्विक पुनःप्रयास नहीं। सिद्ध रूप से flaky परीक्षण को स्पष्ट प्रति-परीक्षण पुनःप्रयास मिलता है (diff में दिखाई देता है, PR में समीक्षा की जाती है) | क्वारंटीन सूची रिपॉज़िटरी में बनी रहती है, कभी भी अपारदर्शी नहीं                                                                        |
| node:test (unit) | कभी भी पुनःप्रयास नहीं                                                                                                                                  | flaky unit test परीक्षण में एक बग है — इसे ठीक करें, दोबारा न चलाएँ                                                                     |

flake टेलीमेट्री उपलब्ध होने के बाद (WS5.2/5.3) लक्षित SLO: प्रति परीक्षण flake दर <1%
("अभी ठीक करें" सीमा), प्रति पाइपलाइन पास दर ≥95%। उद्योग संदर्भ मान —
हमारे स्वयं के मापों के आधार पर पुनःकैलिब्रेट करें।

## रिलीज़-स्तरीय रैचेट ड्रिफ्ट (WS5.5, v3.8.49)

जब कोई रैचेट (फ़ाइल आकार, जटिलता, eslint चेतावनियाँ) शुद्ध रिलीज़
टिप पर रिग्रेस करता है — अर्थात, मर्जों के संयोजन ने उसे रिग्रेस किया हो और कोई भी अकेला PR अपनी
शाखा पर उस रिग्रेशन को पुनरुत्पादित न करता हो — तो उसे ठीक करने की ज़िम्मेदारी **रिलीज़ कैप्टन की है, एक बार,
रिलीज़ शाखा पर**: निष्कर्षण/रिफ़ैक्टर को प्राथमिकता दें; केवल दस्तावेज़ीकृत
औचित्य प्रविष्टि के साथ ही रीबेसलाइन करें। संयोजन से आए ड्रिफ्ट को कभी भी किसी योगदानकर्ता के PR पर न डालें, और कभी भी
प्रति-PR रीबेसलाइन न करें (यह वास्तविक रिग्रेशन को छिपाता है)। पहले अंतर स्पष्ट करें: यह मानने से पहले कि आपके PR ने इसे उत्पन्न किया है,
किसी प्रोब worktree में शुद्ध टिप के विरुद्ध विफलता को पुनरुत्पादित करें।

## जनरेट की गई फ़ाइलें और व्युत्पन्न बेसलाइन (रिलीज़ के समय लिखी जाती हैं)

योजना 2026-11-13 ("व्युत्पन्न संख्याएँ और पाठ केवल रिलीज़ के समय हल किए जाते हैं"): एक फ़ीचर PR
**स्रोत** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, स्किल कैटलॉग,
फ़्री-टियर कैटलॉग, एक नया e2e spec — में बदलाव करता है। यह उस स्रोत से गणना की गई फ़ाइलों को
पुनर्जनित नहीं करता और न ही किसी मापे गए सुधार को बेसलाइन में दर्ज करता है। इन फ़ाइलों को एक बार,
रिलीज़ रिफ़्रेश (`release:refresh-derived`) या नाइटली रिफ़्रेश PR द्वारा फिर से लिखा जाता है। इससे
पहले, हर sibling PR अपनी पुनर्जनित प्रति साथ लाता था और अगले मर्ज के साथ उसमें संघर्ष होता था
(2026-11-13: खुले 321 PRs में से 30 ने `PROVIDER_REFERENCE.md` को फिर से लिखा, 26–28 ने README
आरेखों को फिर से लिखा)।

**गार्ड।** `check:pr-derived-paths` (`pr-test-policy` जॉब) ऐसे फ़ीचर PR को विफल करता है जो
`config/quality/derived-paths/` में किसी परिवार की फ़ाइल को स्पर्श करता है:

| परिवार      | फ़ाइलें                                                                                                                                                                                                                                                        | द्वारा पुनर्लिखित                                                                                                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; बारह जनरेट किए गए README SVGs; `skills/*/references/**`; वे `SKILL.md` फ़ाइलें जिनमें कोई कस्टम ब्लॉक नहीं है | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                              | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

राइटर (`release/v*`, `chore/derived-*`, और बेसलाइन के लिए `chore/bank-ratchet-*`) इससे मुक्त हैं;
इसी तरह वह PR भी मुक्त है जो केवल एक परिवार और उसके सहयोगियों में बदलाव करता है (`generated` के
लिए: जनरेटर स्क्रिप्ट, उनके परीक्षण, एजेंट-स्किल इनपुट — `src/shared/constants/agentSkills.ts`,
हाथ से लिखे गए `skills/**` दस्तावेज़, `docs/openapi.yaml` — और `changelog.d/**`), उदाहरण के लिए,
हीरो लेआउट में बदलाव के साथ उसका पुनर्जनित SVG, या ऐसा स्किल सुधार जिसका परीक्षण पुनर्जनित
`SKILL.md` फ़ाइलों को पढ़ता है। हाथ से लिखे गए `<!-- skill:custom-start -->` ब्लॉक वाली
`SKILL.md` परिवार में शामिल नहीं है: उसका कस्टम ब्लॉक किसी फ़ीचर के साथ संपादन योग्य रहता है।

अनाथ सफ़ाई का मूल्यांकन परिवारों के आधार पर भी नहीं किया जाता: कोई PR
`docs/i18n/<locale>/<doc>` को तब हटा सकता है जब मर्ज बेस में उसका मिरर मौजूद था और PR के हेड में
`<doc>` अब मौजूद नहीं है, तथा `.i18n-state.json` को केवल ऐसे दस्तावेज़ों को `sources` से हटाने के
लिए संपादित कर सकता है। गार्ड उन फ़ाइलों को `orphan-cleanup` के अंतर्गत सूचीबद्ध करता है। ऐसे
दस्तावेज़ के मिरर को हटाना जो अब भी मौजूद है, उल्लंघन ही रहता है: कोई अन्य पाइपलाइन उस स्थिति को
ट्रैक नहीं करती, और `llm.txt` तथा `CHANGELOG.md` मिरर के अपने राइटर हैं।

**प्रत्येक गेट मोड के अनुसार जाँचें** (`scripts/check/lib/gateMode.mjs`; सहायक
`scripts/check/lib/derivedArtifactScope.mjs`):

| जाँच                                                                        | `release` (push, schedule, release PR, local)                      | `pr` (feature PR, queue batch)                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                   | हर skill का generator output के बराबर होना आवश्यक है               | केवल वे skills जिनके generated text (custom block के बाहर) या `references/` को PR संपादित करता है; अन्यथा `SKIP reason=pr-mode`                                                                                                                  |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | हर SVG अपने generator के बराबर हो; हर spec के लिए timings entry हो | केवल वे artifacts जिन्हें PR संपादित करता है; बाकी के लिए `SKIP reason=pr-mode`; diff base न हो → हर artifact का मूल्यांकन (fail-closed)                                                                                                         |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | हर SVG                                                             | केवल वह SVG जिसे PR संपादित करता है, जब base resolve हो; `test-unit` के shallow PR checkout में base नहीं होता, इसलिए वहाँ test `SKIP reason=base-unresolved` के साथ skip होता है और तुलना की ज़िम्मेदारी `check:generated-artifacts` की होती है |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | हर spec के लिए एक entry हो                                         | SVG tests जैसा ही नियम (नया spec median weight के साथ चलता है)                                                                                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                               | un-banked improvement विफल होता है (जब तक `_policy` न हो)          | improvement की रिपोर्ट होती है, यह कभी विफलता नहीं होती; regression फिर भी विफल होता है                                                                                                                                                          |

Release mode इन checks के split से पहले वाले verdicts, exit codes और messages को बनाए रखता है; अधिकतम
एक पंक्ति जोड़ी जाती है, जिसमें resolved mode का नाम होता है (`[agent-skills-sync] mode=release (auto: local run)`)।
Tests node:test के `{ skip: releaseOnlyUnlessTouched(...) }` विकल्प के ज़रिए skip होते हैं, जिसे
`check:test-masking` केवल report-only block में सूचीबद्ध करता है (यह न तो `.skip(` है और न ही `{ skip: true }`, इसलिए
इसे hard skip नहीं गिना जाता)। `check:generated-artifacts` वहाँ चलता है जहाँ base resolvable हो: job
`lint` (`fetch-depth: 0`) में, `check:agent-skills-sync` के ठीक बाद। स्थानीय रूप से,
`npm run check:generated-artifacts -- --mode=pr` दिखाता है कि PR पर वह चरण किन चीज़ों का मूल्यांकन करता है। `check:docs-counts` का
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate का हिस्सा है और
उस gate के अपने modes का पालन करता है।

जानबूझकर किसी family में शामिल नहीं: लोगों द्वारा तय की जाने वाली policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) और वे ceilings जिन्हें
feature PR को code के साथ मिलकर संपादित करना पड़ सकता है (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — जब कोई PR frozen violation ठीक करता है, तो pre-commit
ESLint run द्वारा prune किए जाते हैं)। `src/i18n/routeNamespaces.generated.json` भी generated है, लेकिन feature PRs में ही रहता है: app इसे
run time पर import करता है, इसलिए यह refresh तक प्रतीक्षा नहीं कर सकता।

## रैचेट संकुचन को संचित करना — नीचे की दिशा (#8584)

रैचेट केवल आधा स्वचालित है, और वह भी गलत आधा। किसी सीमा को **बढ़ाना** एक
मैन्युअल JSON संपादन है जिसमें दस सेकंड लगते हैं और जो विफल PR को अनब्लॉक करने का सबसे तेज़ तरीका है।
किसी सीमा को **घटाने** के लिए किसी व्यक्ति को `--update` चलाकर परिणाम कमिट करना पड़ता है — और
`bank-ratchet-shrinks` जॉब आने तक किसी भी वर्कफ़्लो ने इसे नहीं चलाया। मापा गया परिणाम
(2026-07-25): 18 फ़्रीज़ की गई फ़ाइलें पहले से ही नई फ़ाइलों के लिए निर्धारित 800-पंक्ति सीमा पर या उससे नीचे थीं, जिनमें सबसे खराब
132× पर थी (`src/shared/validation/schemas.ts`, 19 पंक्तियों के लिए 2,523 की सीमा);
जटिलता की अधिकतम सीमा लगभग 37 रीबेसलाइन नोट्स के दौरान `1794 → 2169` तक बढ़ी, जिसमें ठीक एक
कमी (−1) हुई; और "अगले चक्र में `--update` के माध्यम से कसें" 31 बार लिखा गया और
एक बार पालन किया गया। जिस कोड के कारण कोई सीमा निर्धारित हुई थी, उसके समाप्त होने के बाद भी यदि वह सीमा बनी रहती है, तो वह चुपचाप
हर पूर्ण हो चुके विघटन को उस व्यक्ति के लिए वृद्धि की छूट में बदल देती है जो अगली बार फ़ाइल संपादित करता है।

`nightly-release-green.yml` → जॉब **`bank-ratchet-shrinks`** उस चक्र को पूरा करता है:

|                  |                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| चलता है          | `schedule` (3×/दिन) + `workflow_dispatch` — जानबूझकर **`push` पर नहीं**                                          |
| मापता है         | उच्चतम `release/vX.Y.Z`, `release-green` के समान रिज़ॉल्यूशन + इंजेक्शन गार्ड                                    |
| लिखता है         | `check:file-size --update` और `check:complexity-ratchets --update` (दोनों संरचना के अनुसार केवल संकुचन करते हैं) |
| सत्यापित करता है | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| भेजता है         | रिलीज़ शाखा के विरुद्ध एक हमेशा अद्यतित PR — बलपूर्वक अपडेट किया जाता है, कभी स्पैम नहीं किया जाता               |

संचयन प्रति-पुश के बजाय बैच में किया जाता है क्योंकि इसकी कोई विलंबता आवश्यकता नहीं है (8 घंटे के भीतर संचित
संकुचन पर्याप्त है), जबकि प्रति-मर्ज रन, मर्ज अभियानों के दौरान PR शाखा को बार-बार
पुनर्निर्मित करेगा और हर बार पूर्ण ESLint स्कैन की लागत उठाएगा। पहचान `push` (`release-green`) पर ही रहती है;
केवल संचयन बैच में किया जाता है।

### सुरक्षा सत्यापक

जॉब बिना निगरानी के बेसलाइन में लिखता है, इसलिए `verify-ratchet-bank.mjs` ही इसे
स्वीकार्य बनाता है। यह `--update` के बाद वाले ट्री की तुलना `HEAD` से करता है और **कोई भी कमिट बनने से
पहले जॉब को निरस्त कर देता है** — कोई PR नहीं खोलता — जब तक कि प्रत्येक बदलाव निम्न में से कोई एक न हो:

- किसी `frozen` / `testFrozen` संख्यात्मक प्रविष्टि को **घटाया** या **हटाया** गया हो
- `complexity-baseline.json` → `count` को **घटाया** गया हो
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` को **घटाया** गया हो

बाकी हर चीज़ विफल होती है: किसी संख्या को बढ़ाना, प्रविष्टि जोड़ना, `cap`/`testCap` बदलना, या
किसी `_rebaseline_*` नोट को हटाना/दोबारा लिखना (ये नोट इस बात का ऑडिट ट्रेल हैं कि प्रत्येक
अधिकतम सीमा क्यों मौजूद है और इन्हें फ़ाइल प्रविष्टियों वाले उसी `frozen` ऑब्जेक्ट में संग्रहीत किया जाता है)।
सीमा बढ़ा सकने वाला बॉट मौजूदा स्थिति से भी स्पष्ट रूप से बदतर होगा। रिग्रेशन
गार्ड: `tests/unit/verify-ratchet-bank.test.ts`।

जॉब कभी भी `release/*` पर पुश नहीं करता — कोई मानव PR को मर्ज करता है, इसलिए कोई गलत माप
बिना समीक्षा के शामिल नहीं हो सकता।

## अनुमति सूची नीति

प्रत्येक गेट जो पहले से मौजूद उल्लंघनों पर विफल नहीं हो सकता है, एक जमे हुए अनुमति सूची का उपयोग करता है (उदाहरण के लिए, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`)। नीति है:

**मूल कारण ठीक करें; अनुमति सूची का उपयोग केवल तभी करें जब उल्लंघन पहले से मौजूद हो और उसे उसी PR में ठीक नहीं किया जा सकता हो।**

किसी अनुमति सूची में प्रविष्टि जोड़ते समय:

1. औचित्य सहित एक टिप्पणी शामिल करें।
2. ट्रैकिंग समस्या का संदर्भ लें (जैसे, `// #3498 — Phase 2 feature, not yet implemented`)।
3. उसी PR में उस प्रविष्टि को हटा दें जो उल्लंघन को ठीक करती है — एक पुरानी प्रविष्टि जो अब सक्रिय उल्लंघन को नहीं दबाती है वह स्वयं एक दोष है (6A.3 बासी-प्रवर्तन एक बार लागू होने के बाद अनाथ अनुमति सूची प्रविष्टि पर गेट को विफल कर देगा)।

करना** नहीं** परीक्षणों को तेजी से पास कराने के लिए अनुमति सूची प्रविष्टियाँ जोड़ें। बढ़ती अनुमति सूची वाला हरा गेट गुणवत्ता की झूठी भावना है।

### जब आपके PR पर कोई गेट विफल हो जाता है

1. **गेट आउटपुट को ध्यान से पढ़ें** — यह आपको बताता है कि किस फ़ाइल या प्रतीक ने नियम का उल्लंघन किया है।
2. **उल्लंघन ठीक करें** — अधिकांश गेट नियतात्मक फ़ाइल सिस्टम जांच हैं जो कोड सही होते ही पास हो जाते हैं।
3. **यदि उल्लंघन पहले से मौजूद है** (यानी, आपने इसे पेश नहीं किया था लेकिन गेट अब इसे कवर करता है): एक औचित्य टिप्पणी और एक ट्रैकिंग मुद्दे के साथ एक अनुमति सूची प्रविष्टि जोड़ें।
4. **यदि गेट एक शाफ़्ट है** (कवरेज, ESLint चेतावनियाँ, दोहराव, जटिलता): आपके परिवर्तन ने मीट्रिक को और खराब कर दिया है। अंतर्निहित समस्या को ठीक करें, या (शायद ही कभी) `npm run quality:ratchet -- --update` चलाएं यदि परिवर्तन जानबूझकर किया गया है और मीट्रिक गिरावट स्वीकार्य है — लेकिन PR विवरण में दस्तावेज़ क्यों करें।
5. **सलाहकार द्वार** (`continue-on-error: true`) सूचनात्मक — हैं, वे मर्ज को रोकते नहीं हैं बल्कि CI सारांश में दिखाई देते हैं। उन्हें किसी भी तरह ठीक करें.

---

## नया गेट जोड़ना

1. `scripts/check/check-<name>.mjs` (या `.ts`) बनाएँ। नीति गेट 0/1 के साथ समाप्त होते हैं।
   रैचेट-शैली के गेट `collect-metrics.mjs` के माध्यम से `quality-metrics.json` में एक मेट्रिक उत्सर्जित करते हैं।
2. `package.json` में `"check:<name>": "node scripts/check/check-<name>.mjs"` जोड़ें।
3. इसे `.github/workflows/ci.yml` में उपयुक्त जॉब के अंतर्गत जोड़ें
   (नीति → `lint` या `docs-sync-strict`; रैचेट → `quality-gate`)।
4. यदि इसमें अनुमतिसूची है, तो `scripts/check/lib/allowlist.mjs` से
   `reportStaleEntries()` लागू करें, ताकि अप्रचलित प्रविष्टियों का स्वतः पता लगाया जा सके।
5. गेट के पहचान तर्क को कवर करने वाला परीक्षण `tests/unit/build/` में लिखें।
6. इस दस्तावेज़ को अपडेट करें (संबंधित जॉब तालिका में एक पंक्ति जोड़ें)।

---

## एजेंट टूलिंग: LSP-इन-द-लूप (ऑप्ट-इन)

CI गेट से आगे, OmniRoute एक **ऑप्ट-इन** `agent-lsp` स्कैफ़ोल्ड प्रदान करता है
(प्रोजेक्ट-स्तरीय `.mcp.json`, Fase 7 Task 15)। कोडिंग एजेंटों के लिए TypeScript भाषा सर्वर
उपलब्ध कराने हेतु `.mcp.json` बनाएँ, ताकि वे कोड लिखने से **पहले** प्रतीकों /
डायग्नोस्टिक्स का समाधान करें — यह `typecheck:core` का कंपाइल-बिफोर-क्लेम सहयोगी है,
जो "गढ़े गए प्रतीक" संबंधी त्रुटियों को उनके स्रोत पर ही कम करता है। इसे जानबूझकर
स्वतः लोड नहीं किया जाता (आप MCP↔LSP ब्रिज चुनते और सत्यापित करते हैं); कोई खराब प्रविष्टि केवल
कनेक्शन त्रुटि लॉग करती है और कभी भी सत्रों को बाधित नहीं करती।

---

## युक्तिसंगतीकरण बैकलॉग (ROI समीक्षा — चरण 9 लहर 3)

इस इन्वेंटरी का 2026-06-17 को `ci.yml` के विरुद्ध मिलान किया गया था (पिछले संस्करण में
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` शामिल नहीं थे)। मिलान किए गए सेट की ROI
समीक्षा में निम्नलिखित युक्तिसंगतीकरण उम्मीदवारों की पहचान हुई। **मर्ज यांत्रिक CI
परिवर्तन हैं; फ्लिप/ड्रॉप ऑपरेटर के लिए सुरक्षित नीति-निर्णय हैं।** नीचे दिया गया
कुछ भी अभी लागू नहीं किया गया है।

**ऊपर भी अनिर्दिष्ट** (सलाहकारी, कम सिग्नल): `docs-lint` जॉब
(markdownlint + Vale, पूरे जॉब पर `continue-on-error`) और स्वतंत्र स्कैनर वर्कफ़्लो
`semgrep.yml` / `codeql.yml` / `scorecard.yml`। `semgrepFindings: 0` को
`quality-baseline.json` में रखा गया है, लेकिन यह `ci.yml` में किसी ब्लॉकिंग रैचेट से
जुड़ा नहीं है — यह मेट्रिक वर्तमान में अनाथ है।

### मर्ज / डीडुप (यांत्रिक, कम जोखिम)

हर उम्मीदवार का 2026-06-17 को लाइव गेट स्थिति के विरुद्ध सत्यापन किया गया था
(भरोसा करें—लेकिन सत्यापित करें); कई "स्पष्ट" मर्ज में छिपा हुआ ऋण निकला और वे
**सीधे लागू करने योग्य नहीं** हैं।

- **`check:docs-sync` दो बार चलता है** — `lint` जॉब में स्वतंत्र रूप से और फिर `check:docs-all` (`docs-sync-strict`) तथा husky प्री-कमिट हुक के भीतर। ✅ **पूर्ण** — स्वतंत्र `lint` इनवोकेशन हटा दिया गया।
- **CVE स्कैनिंग** — ❌ **स्वच्छ मर्ज नहीं।** `audit:deps` उच्च और गंभीर एडवाइजरी को ब्लॉक करता है (गैर-PR रन पर और उन पुल रिक्वेस्ट पर जो डिपेंडेंसी मैनिफेस्ट बदलती हैं) तथा सभी पाँच लॉकफ़ाइल में अधूरे ऑडिट को ब्लॉक करता है। `check:vuln-ratchet` (osv) चेक-इन किए गए बेसलाइन की तुलना में _प्रतिगमन_ पर विफल होता है और आवश्यकता होने पर अनुपलब्ध मापों को अस्वीकार करता है। निश्चित npm गंभीरता सीमा, स्वतंत्र पैकेज ऑडिट रसीदें और OSV बेसलाइन जाँच बनाए रखने के लिए दोनों रखें।

### डिपेंडेंसी एडवाइजरी अपवाद

`config/quality/dependency-audit-exceptions.json` में वे एडवाइजरी रखी जाती हैं जिन्हें
`audit:deps` और `check:vuln-ratchet` तब तक अलग रखते हैं जब तक कोई सुधार लागू नहीं हो सकता
(`scripts/lib/dependency-audit-exceptions.mjs`)।
एक प्रविष्टि में किसी पैकेज का एक संस्करण से नीचे होना, उसके अंतर्गत आने वाली GHSA आईडी,
उसे आवश्यक बनाने की अनुमति वाले dev पैरेंट, एक `expiresAt`, एक ट्रैकिंग इश्यू और कारण
दिया जाता है। कोई प्रविष्टि केवल तभी लागू होती है जब:

- उस लॉकफ़ाइल में सुधार वाले संस्करण से नीचे पैकेज की प्रत्येक कॉपी `dev: true` हो और केवल सूचीबद्ध dev पैरेंट द्वारा आवश्यक हो (प्रोडक्शन पथ होने पर गेट विफल हो जाता है);
- एडवाइजरी सूचीबद्ध हो और गंभीर न हो (नई या गंभीर एडवाइजरी अब भी ब्लॉक करती है);
- इसकी समय-सीमा समाप्त न हुई हो और `retireWhenLatest` में नवीनतम रिलीज़ अभी तक निश्चित किए गए मेजर पर निर्भर न करती हों।

किसी प्रविष्टि को जोड़ना या उसकी अवधि बढ़ाना स्वामी का निर्णय है। वर्तमान प्रविष्टि:
`tar` 8.0.0 से नीचे (#21921)।

- **साइकिल पहचान** — ✅ **पूर्ण** (#15159 G-01/G-02)। यहाँ पुराने पाठ में `check:cycles` को "ग्रीन, क्यूरेटेड" गेट कहा गया था और इसे ब्लॉकिंग बनाए रखने का कारण यह बताया गया था कि `check:circular-deps` (dpdm) ने 91 साइकिल रिपोर्ट की थीं। वह ग्रीन स्थिति **झूठी ग्रीन** थी: `check:cycles` ने 5 सबडायरेक्टरी (450 फ़ाइलें) स्कैन कीं, केवल स्थिर `import|export … from` से मिलान किया और प्रत्येक `@/` तथा `@omniroute/open-sse/` स्पेसिफ़ायर को हटा दिया, इसलिए यह उन डायनेमिक-इम्पोर्ट + एलियास साइकिल को नहीं देख सका जो रिपॉजिटरी में प्रमुख थीं। सुधार: गेट अब `src` + `open-sse` (5023 फ़ाइलें) पर चलता है, TypeScript AST से स्पेसिफ़ायर एकत्र करता है (इसलिए `import("…")` की गणना होती है और टाइप-पोज़िशन `typeof import("…")` की नहीं), तथा tsconfig `paths` को रिज़ॉल्व करता है। इसे 0 नहीं, **14** साइकिल मिलती हैं। चूँकि 14 पहले से मौजूद साइकिल को गेट PR में ठीक नहीं किया जा सकता, `check:cycles` अब एक **रैचेट** है (`--ratchet`, `quality-baseline.json` में `metrics.cycles.value = 14` की सीमा, `direction: down`) — यह किसी भी _प्रतिगमन_ को ब्लॉक करता है और संख्या केवल घट सकती है। CI `npm run check:cycles:ratchet` चलाता है। बर्न-डाउन **A-01** के साथ चलता है। `check:circular-deps` (dpdm) व्यापक दूसरी राय के रूप में सलाहकारी बना रहता है।
- **जटिलता** — ✅ **पूर्ण** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): एक ESLint वॉक, `ruleId` के अनुसार गणना करता है ताकि cyclomatic+max-lines और cognitive बेसलाइन स्वतंत्र रहें; अलग-अलग `check:complexity` / `check:cognitive-complexity` स्थानीय `--update` के लिए बने रहते हैं।
- **`/api` एंटी-हैलुसिनेशन** — ✅ **पूर्ण** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` की एक FS इन्वेंटरी; openapi-routes + docs-symbols अब भी स्वतंत्र रूप से रिपोर्ट करते हैं; व्यक्तिगत जाँचें स्थानीय रन के लिए बनी रहती हैं।
- **`check:node-runtime` 11 जॉब में चलता है** — ⚠️ **कम ROI।** प्रत्येक अलग रनर है और जाँच <1s की है; कुल बचत लगभग ~10s होगी, जबकि एक सस्ता प्रति-जॉब गार्ड खो जाएगा। इतनी भागदौड़ इसके लायक नहीं है।
- **CI lint पर `typecheck:noimplicit:core`** — ✅ **lint जॉब से हटा दिया गया** (यह सलाहकारी `continue-on-error` था); ब्लॉकिंग टाइप सतह `typecheck:core` + `check:type-coverage` है। स्थानीय स्क्रिप्ट रखी गई है।

### फ्लिप / निर्णय (ऑपरेटर नीति)

- `check:openapi-security-tiers` (सलाहकारी) — ❌ **स्वच्छ रूप से फ्लिप नहीं किया जा सकता।** यह 0 पर बाहर निकलता है, लेकिन चेतावनी देता है कि `LOCAL_ONLY_API_PREFIXES` के अंतर्गत कई `traffic-inspector` रूट में `x-loopback-only: true` एनोटेशन नहीं है। इसे लागू करने के लिए पहले `openapi.yaml` में वे एनोटेशन जोड़ने होंगे।
- `typecheck:noimplicit:core` (सलाहकारी) — बड़े स्तर पर ब्लॉकिंग `check:type-coverage` रैचेट द्वारा समाहित है। इसे रैचेट में बदलें या दूसरा अनावश्यक `tsc` पास हटा दें।
- `test:vitest:ui` (अब **ब्लॉकिंग**) — पहले से मौजूद विफलताओं को `vitest.config.ts` में `// #8618` ट्रैकिंग टिप्पणियों के साथ स्पष्ट रूप से बाहर रखा गया है; नई विफलताएँ जॉब को विफल करती हैं।
- `check:secrets` (gitleaks, 3 दस्तावेज़ीकृत फ़ॉल्स-पॉज़िटिव पर ब्लॉकिंग रैचेट स्थिर) — 0 तक पहुँचने के लिए उन 3 को अनुमति-सूची में डालें, या इसे सलाहकारी स्तर पर लाएँ। GitHub के नेटिव secret-scanning + `check:public-creds` से ओवरलैप करता है।
- `check:pr-evidence` (ब्लॉकिंग, PR-बॉडी के गद्य में grep करता है) — फ़ॉल्स-पॉज़िटिव का जोखिम अधिक है; इसे हटाने पर Hard Rule #18 का प्रवर्तन कमजोर होगा, इसलिए यह वास्तविक नीति-निर्णय है।
- `semgrep` (स्वतंत्र सलाहकारी) — OWASP परिवारों के लिए CodeQL से ओवरलैप करता है; इसकी बेसलाइन को रैचेट से जोड़ें या इसे हटा दें।

## संबंधित दस्तावेज़ीकरण

- आपूर्ति-श्रृंखला (उद्गम, SBOM, ट्रिवी, स्कोरकार्ड): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — कुंजी-सेट समता गेट

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, नौकरी `i18n-ui-coverage`)। प्रत्येक `src/i18n/messages/<locale>.json` के लीफ कुंजी सेट की तुलना `en.json` से करता है और किसी भी अनुपस्थित या अतिरिक्त लीफ पर विफल रहता है, भले ही कुंजी कब जोड़ी गई हो। `__MISSING__:` प्लेसहोल्डर्स को वर्तमान के रूप में गिना जाता है (उनकी सामग्री अनुपात गेट का व्यवसाय है)। यह दो diff-based/percentage गेट्स का पूर्ण पूरक है: `check-ui-keys-coverage` प्रति लोकेल 80% फ़्लोर लागू करता है ( ~ 13,000 में से 43 अनुपस्थित कुंजियाँ अभी भी 99.7% पढ़ी जाती हैं) और `check-new-key-coverage` केवल उन कुंजियों का मूल्यांकन करता है जिन्हें PR `en.json` में जोड़ता है। जिस दिन इसकी शाखा काटी जाती है उस दिन के `en.json` से एक स्थानीय बैच उत्पन्न होता है और कई दिनों तक अनुवादित होता है जबकि आधार कुंजी जोड़ता रहता है; बैच PR स्वयं कोई कुंजी नहीं जोड़ता है, इसलिए जब बैच 1 (#13044) नौ स्थानों में 43 कुंजी कम हो गया और बैच 2 (#13660) आठ में 10 कुंजी कम हो गया (2026-09-15) तो दोनों भाई-बहन चुप रहे। `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` के साथ एक लाल रंग ठीक करें; एक `extra` पत्ती का मतलब है कि स्रोत ने इसे गिरा दिया — `sync-ui-keys` ने इसे गिरा दिया (`--prune-extra`, डिफ़ॉल्ट)। `--warn` बिना असफल हुए रिपोर्ट करता है। `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) पर समान तुलना चलाता है; दोनों चरण नौकरी `i18n-ui-coverage` में रहते हैं। पूर्ण जाँच केवल रिलीज़ मोड है: एक फीचर PR `SKIP reason=pr-mode` देखता है और फिक्स रिलीज़ रिफ्रेश या ट्रांसलेशन वेव में चलता है, कभी फीचर PR में नहीं; एक PR जो स्थानीय कैटलॉग को बदलता है, उनमें से प्रत्येक को मर्ज बेस के विरुद्ध आंका जाता है (जॉब `i18n-ui-coverage` के अंतर्गत "दो मोड" देखें)।

#### `check-new-key-coverage` — न्यू-कुंजी i18n गेट

`check-ui-value-drift` का सहोदर। वह एक अंग्रेजी मूल्य पकड़ता है जो था** फिर से लिखा** जबकि इसके अनुवाद पीछे छूट गये थे; यह एक अंग्रेजी कुंजी को पकड़ता है जो थी** जोड़ा** जबकि कुछ स्थानों को यह कभी प्राप्त नहीं हुआ।

`check-ui-keys-coverage` इस वर्ग को नहीं देख सकता: यह प्रति स्थान पर एक प्रतिशत फ़्लोर लागू करता है, और ~ 13,000 में से ग्यारह अनुपस्थित कुंजियाँ 99.9% पर कवरेज छोड़ती हैं। प्रति भाषा एक प्रतिशत "इस सुविधा को बिना अनुवादित भेजा गया" व्यक्त नहीं कर सकता है — एक संपूर्ण सुविधा बिना किसी पाठ के एक नए स्थान पर आ सकती है और संख्या को कभी भी स्थानांतरित नहीं कर सकती है।

यह जिस घटना को एन्कोड करता है: ऑर्केस्ट्रेशन कैनवस के चरण 3 ने उस समय मौजूद 42 स्थानों में अपनी ग्यारह कुंजियों का अनुवाद किया। घंटों बाद EU-भाषा बैच (#13044) ने रेपो को 51 स्थानों पर ले लिया, और नौ नवागंतुकों (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ने उन्हें कभी प्राप्त नहीं किया। `deepMergeFallback` एक अनुपस्थित कुंजी के लिए अंग्रेजी को प्रतिस्थापित करता है, इसलिए विफलता मोड रिक्त UI — वास्तविक के बजाय अनअनुवादित UI था, और निर्माण द्वारा चुप था।

अपने सहोदर की तरह यह है** अंतर-जागरूक** , काम कर रहे पेड़ के खिलाफ मर्ज बेस पर अंग्रेजी की तुलना करना, ताकि पहले से मौजूद अंतराल जमे रहें और गेट को चालू करने के लिए किसी माइग्रेशन की आवश्यकता न हो।

**एक `__MISSING__:<english>` मार्कर इसे संतुष्ट नहीं करता है (2026-09-17 से)।** यह प्रलेखित स्थगन — हुआ करता था, रनटाइम अंग्रेजी — सही करने के लिए वापस आ जाता है जब तक कि 2026-09-16 को आठ फीचर PRs ने 61 कुंजियाँ नहीं जोड़ दीं और अनुवाद करने के बजाय सभी 65 स्थानों में मार्कर को मुद्रित कर दिया: इस गेट ने हर एक को स्वीकार कर लिया, PRs को कुछ भी अवरुद्ध नहीं किया, और अवरुद्ध वास्तविक-अनुवाद अनुपात गेट तब सभी के लिए रिलीज़ टिप पर विफल रहा (pt-BR 3.2 % > 2.5 % + 0.5). एक मार्कर को अब अनुपस्थित अनुवाद के रूप में आंका जाता है। रिलीज़ मोड केवल 2026-11-13 से: एक फीचर PR `SKIP reason=pr-mode` देखता है, और रिलीज़ PR (`BASE_REF=origin/main`) पर गेट चक्र द्वारा जोड़ी गई प्रत्येक कुंजी को जज करता है। रिलीज़ रिफ्रेश में एक लाल या `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` के साथ एक अनुवाद तरंग, या `npm run i18n:translate-new-keys` के समानांतर सभी स्थानों को ठीक करें (`scripts/i18n/translate-new-keys.sh`, अलग-सुरक्षित, `OMNIROUTE_TRANSLATION_*` env के बिना शुरू करने से इनकार करता है)। एक कुंजी जो अंग्रेजी में रहनी चाहिए (एक पिन किया हुआ product/engine/flag नाम) `scripts/i18n/untranslatable-keys.json` में होती है, कभी भी मार्कर के पीछे नहीं। `vi` मार्करों पर पूरी तरह से प्रतिबंध लगाता है (`tests/unit/i18n-vi-completeness.test.ts`)।

#### `check-vitest-exclusions` — पार्क-परीक्षण गेट

`vitest.config.ts` की `exclude` सूची में एक फ़ाइल एक परीक्षण है जो नहीं चलती है, और यह पेड़ को पढ़ने वाले किसी भी व्यक्ति के लिए कवरेज की तरह दिखती है। टिप्पणी `// #8618 — pre-existing failure; remove this exclusion when fixed` के पीछे बासठ फ़ाइलें जमा हो गईं। अंक #8618 2026-08-11 को बंद कर दिया गया था, जबकि इसके द्वारा ट्रैक की गई सूची 45 प्रविष्टियों से बढ़कर 62 हो गई, प्रत्येक नए को एक मृत मुद्दे की ओर इशारा करते हुए एक टिप्पणी विरासत में मिली। जब सूची को अंततः फ़ाइल दर फ़ाइल (#13204) मापा गया,** 62 में से 51 बिना किसी स्रोत परिवर्तन के वर्तमान पेड़ के विरुद्ध पारित हो गए** .

गेट को प्रत्येक बहिष्करण की आवश्यकता होती है जो वास्तविक फ़ाइल को हल करता है (ए) एक ट्रैकिंग समस्या का नाम देता है और (बी) अपनी मापी गई स्थिति के साथ `config/quality/vitest-exclusions.json` में दिखाई देता है, इसलिए 60-प्रविष्टि सरणी में एक और पंक्ति के बजाय एक समर्पित फ़ाइल में एक जोड़ना एक समीक्षा योग्य अंतर है। यह जानबूझकर बहिष्कृत परीक्षणों — दोबारा नहीं चलाता है जिसकी लागत ~ 10 मिनट है और यह एक आवधिक कार्य से संबंधित है; इन्वेंट्री रिकॉर्ड करती है कि प्रत्येक को अंतिम बार कब मापा गया था।
