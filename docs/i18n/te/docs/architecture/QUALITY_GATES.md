# Quality Gates Reference (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

ఈ డాక్యుమెంట్ OmniRouteలోని అన్ని CI నాణ్యత గేట్లకు ప్రామాణిక సూచన.
ఇది ప్రతి గేట్ను, అది వేటిని ధ్రువీకరిస్తుందో, ఏ CI జాబ్లో అమలవుతుందో, అది
ratchet baseline లేదా pass/fail విధానాన్ని ఉపయోగిస్తుందో, అలాగే అది బిల్డ్ను నిరోధిస్తుందా లేదా కేవలం సలహాపూర్వకమా అనేది వివరిస్తుంది.

సంక్షిప్త సారాంశం మరియు allowlist విధానం కోసం, `AGENTS.md`లోని
"Quality Gates & Ratchets" విభాగాన్ని చూడండి. ఇదే సిస్టమ్కు సంబంధించిన కీలక అంచనా, పరిపక్వత వర్గీకరణ మరియు
సాధనంతో సంబంధం లేని పునరుత్పాదక ప్రణాళిక కోసం,
[నాణ్యత గేట్ ప్లేబుక్](../ops/QUALITY_GATE_PLAYBOOK.md) చూడండి.

---

## గేట్ ఇన్వెంటరీ మరియు అమలు ప్రొఫైళ్లు

### అభ్యర్థి స్వీకరణ

CI మరియు Quality Gates వర్క్ఫ్లోలు రెండూ స్థిరమైన తీర్పును ఇస్తాయి: `Gate / CI` మరియు
`Gate / Quality`. వాటి సంస్కరణ-నిర్దిష్ట స్వీకరణ విధానం ప్రతి అప్స్ట్రీమ్ జాబ్ను అవసరమైనదిగా లేదా
సలహా ఆధారితమైనదిగా పేర్కొంటుంది. వర్తించే అవసరమైన జాబ్ విజయవంతం కావాలి: లేని, రద్దు చేసిన,
స్కిప్ చేసిన, పెండింగ్లో ఉన్న మరియు తెలియని ఫలితాలు PASSను స్థాపించలేవు. చెల్లుబాటు అయ్యే
docs-only లేదా catalog-only వర్గీకరణ కోడ్ లేన్ను వర్తించనిదిగా చేయవచ్చు;
కోడ్ లేని PRకు బదులుగా `test-doc-pinned` జాబ్ (షరతు `pr-without-code`) అవసరం;
డ్రాఫ్ట్ PR ఆమోదించబడిన అభ్యర్థి కాదు. `hotfix` లేబుల్ సాక్ష్యాన్ని మినహాయించదు.

రెండు వర్క్ఫ్లోలు main/release బ్రాంచ్లలోకి వచ్చే PRలు, `main`కు చేసే పుష్లు, మాన్యువల్ డిస్పాచ్
మరియు merge-group ఈవెంట్లను కవర్ చేస్తాయి. పుష్, డిస్పాచ్ మరియు merge-group పూర్తి ఎంపికను
నడుపుతాయి. `release/**`కు చేసే పుష్లు వీటిని ప్రారంభించవు (2026-10-18): ప్రతి మార్పు ఇప్పటికే
దాని PRలో మ్యాట్రిక్స్ను నడిపింది, మరియు విలీనం చేసిన కలయిక Release-Green పని
(`docs/ops/RUNNER_BOX.md` → Hosted lane).
ఫోర్క్లు మరియు merge groupలు సాధారణంగా self-hosted రన్నర్లను ఎంచుకునే జాబ్ల కోసం hosted
రన్నర్లను ఉపయోగిస్తాయి; రోల్అవుట్కు ముందు తగిన hosted సామర్థ్యం ఉందని నిర్ధారించాలి.

సాధారణ PR వేగవంతమైన ఎంపికను నడుపుతుంది. స్వీకరణ విధానంలోని `full-code` లేన్లు (ప్యాకేజ్
ఆర్టిఫాక్ట్, Electron smoke, Bun SQLite, ecosystem మరియు protocol clients) Mergify queue డ్రాఫ్ట్లో
లేదా పూర్తి రన్లో మాత్రమే నడుస్తాయి:
`gh workflow run ci.yml --ref <branch>`. ఇంటిగ్రేషన్ సూట్ (`test-integration`, రెండు షార్డ్లు)
2026-11-28న ఆ లేన్ల నుంచి వేరు చేయబడింది మరియు సిద్ధంగా ఉన్న ప్రతి కోడ్ PRలో నడుస్తుంది:
అది కేవలం omni-queue బ్యాచ్లో మాత్రమే నడిచినప్పుడు, ఇంటిగ్రేషన్ టెస్ట్ను విఫలపరిచిన PR తనంతట
తానే greenగా ఉండి, బ్యాచ్లో redగా ఉండేది.

బ్రౌజర్ E2E (`test-e2e`, తొమ్మిది షార్డ్లు, షరతు `e2e-surface`) అదే కారణంతో 2026-11-29న వాటి నుంచి
వేరు చేయబడింది: #21442 డాష్బోర్డ్ మోడల్ను మార్చింది, తన స్వంత CIలో E2Eను స్కిప్ చేసి,
omni-queue బ్యాచ్లో ఒక స్పెక్ను విఫలపరిచింది. tests-only కాని కోడ్తో కూడిన ప్రతి డిఫ్కు పూర్తి
రన్లో ఇది ఇంకా నడుస్తుంది. సిద్ధంగా ఉన్న PR ఇది నడుపుతుంది, మరియు డిఫ్ E2E surfaceను
తాకినప్పుడు `Gate / CI` దాన్ని అవసరం చేస్తుంది; ఇతర PRలు దీన్ని స్కిప్ చేస్తాయి. Surface అనేది
ఒకే classifier అవుట్పుట్, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs`లోని `touchesE2eSurface()`), దీనిని జాబ్కి చెందిన
`if` మరియు స్వీకరణ షరతు రెండూ చదువుతాయి. ఇది base tip పైన PR మార్చినదాన్ని చదువుతుంది:
రన్ checkout చేసే merge commit ఫైళ్లను, దాని మొదటి parentకు వ్యతిరేకంగా
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from`తో పంపబడుతుంది). ఇతర ఫ్లాగ్లు
`base.sha..head.sha`ను చదువుతాయి, మరియు base కంటే వెనుకబడిన PRలో branch point నుంచి base
మార్చినదాన్ని కూడా ఆ డిఫ్ తారుమారుగా జాబితా చేస్తుంది (#21344, 103 commits వెనుకబడి ఉంది:
8కు వ్యతిరేకంగా 333 ఫైళ్లు). Merge commit జాబితాను చదవలేనప్పుడు, `e2eSurface` `true`గా ఉంటుంది.
Surface:

- ఇంటర్ఫేస్: `ui` మార్పు డొమైన్ (`src/app/(dashboard)/**` మరియు
  `src/shared/components/**`), `src/app/api/**` లేకుండా మరియు route handlers లేకుండా
  `src/app/**`లో మిగిలిన భాగం (డాష్బోర్డ్ వెలుపల ఉన్న పేజీలు, లేఅవుట్లు, `globals.css`,
  ఎర్రర్ పేజీలు) మరియు vendored kit `packages/ui-kit/**`; ప్రతి సందర్భంలో వాటి టెస్టులు మరియు
  డాక్యుమెంట్లు మినహా;
- ప్రతి పేజీ వెళ్లే ఎంట్రీలు: `src/proxy.ts` మరియు `src/server/authz/**` (ప్రతి పేజీకి,
  `/login`కు వెళ్లే మార్గంతో సహా, యాక్సెస్ను authz pipeline నిర్ణయిస్తుంది), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (`next`, `react` లేదా `@playwright/test`లో bump
  యాప్ను లేదా సూట్ స్వంత రన్నర్ను మార్చుతుంది), `src/i18n/request.ts` మరియు
  `src/i18n/routeNamespaces.generated.json`; వాటి టెస్టులు మరియు డాక్యుమెంట్లు మినహా;
- సూట్కు చెందిన స్వంత ఫైళ్లు: అక్కడి `*.test.*` ఫైళ్లను మినహాయించిన
  `tests/e2e/**` (`ecosystem`, `protocol-clients` మరియు `system-failover` ఇతర జాబ్లకు
  చెందుతాయి; Playwright యొక్క `testMatch` `**/*.spec.ts`, కాబట్టి లెక్కలోకి వచ్చేవి స్పెక్స్
  మరియు అవి import చేసే పక్కనున్న మాడ్యూల్లు), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` మరియు
  `scripts/dev/run-next-playwright.mjs` (సర్వర్ను Playwright ప్రారంభిస్తుంది).

ఉద్దేశపూర్వకంగా మినహాయించినవి, అందువల్ల అటువంటి PR ఇప్పటికీ omni-queue బ్యాచ్లో ముందుగా E2E
స్పెక్స్ను పూర్తి చేస్తుంది:

- `package.json` ఒక్కటే: దాని scripts తరచుగా మారుతాయి మరియు యాప్ను మార్చవు (dependency bump
  `package-lock.json`ను కూడా మారుస్తుంది, అది లెక్కలోకి వస్తుంది);
- `public/**`: సర్వర్ ఉన్న విధంగానే అందించే స్టాటిక్ ఫైళ్లు;
- `src/i18n/messages/**`: catalog-only డిఫ్ కోడ్ కాదు, కాబట్టి దానికి అవసరమైన build E2E జాబ్
  కోసం నడవదు, మరియు అనువాద తరంగం releaseకు చెందుతుంది;
- ఆ మార్గాల వెలుపల ఉన్న shared hooks మరియు stores: import graph లేకుండా ఏ path prefix వాటిని
  పరిమితం చేయదు;
- backend కోడ్: `src/app/api/**` మరియు `src/app/**` కింద మిగిలిన ప్రతి Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`), ఉదాహరణకు `src/app/a2a/route.ts` మరియు
  `src/app/healthz/route.ts`. `src/app/(dashboard)/**` కింద ఉన్న handler `ui` డొమైన్లోనే ఉంటుంది.

ఈ షరతు కారణంగా `Gate / CI`కు ముందు తొమ్మిది షార్డ్లను పూర్తి చేయాల్సిన PRలు, surfaceపై ఉన్న
feature PRలతో పాటు:

- draft నుంచి బయటకు వచ్చిన తర్వాత `main`కు వెళ్లే release PR: దాని merge commit మొత్తం cycleను
  కలిగి ఉంటుంది;
- sync-back PRలు (`main`ను తదుపరి `release/vX.Y.Z`లోకి విలీనం చేసేవి), వాటి merge interface
  ఫైల్ను లేదా పైన పేర్కొన్న ఎంట్రీలలో ఒకదాన్ని తీసుకువచ్చినప్పుడు;
- `config/quality/e2e-timings.json`ను మార్చే `chore/derived-refresh` నుంచి వచ్చే robot PR.

ప్రతి JSON receipt checkout చేసిన SHA, workflow run మరియు attemptను గుర్తిస్తుంది.
CLI checkout/event SHA mismatchను తిరస్కరిస్తుంది. కొత్త లేదా తొలగించిన లేన్ నిశ్శబ్దంగా
కనుమరుగవకుండా ఉండేందుకు వర్క్ఫ్లో టెస్టులు విధాన సభ్యత్వాన్ని verdict జాబ్కి చెందిన
`needs` జాబితాతో బంధిస్తాయి. Receipts వాటి స్వంత వర్క్ఫ్లోను కవర్ చేస్తాయి, publication,
deployment లేదా ఇప్పటికే ఉన్న advisory scanner అంతర్గతాలను కాదు. Branch rulesలో రెండు check
పేర్లను సక్రియం చేయడం ప్రత్యేక పరిపాలనా మార్పు; ఈ జాబ్లను జోడించడం మాత్రమే branchను
రక్షించదు.

### మెర్జ్ క్యూ

> **2026-11-19: Mergify merge queue విరమించబడింది** (యజమాని నిర్ణయం). `.mergify.yml` ఇకపై క్యూ నిర్వచించదు మరియు pull requestను merge చేసే లేదా తిరిగి వ్రాసే Mergify ఆదేశాలను తిరస్కరిస్తుంది.
> "Require green gates on the active release" నియమసమితి (`Gate / CI` + `Gate / Quality`) కింద release PRలు చేతితో merge చేయబడతాయి,
> omni-queue live modeలో నడిచే వరకు, ఆ తర్వాత omni-queue ద్వారా merge చేయబడతాయి ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). దిగువ వివరించిన Mergify డ్రాఫ్ట్ల workflow నిర్వహణ ఇప్పటికీ `ci.yml` మరియు `quality.yml`లో ఉంది, కానీ ఇకపై Mergify డ్రాఫ్ట్ ఏదీ తెరవబడదు.

`queue` లేబుల్ PRను Mergify queueకి (`.mergify.yml`) పంపుతుంది. Mergify `mergify/merge-queue/` బ్రాంచ్పై డ్రాఫ్ట్ PRను తెరుస్తుంది, అక్కడ CI పూర్తి selectionను నడుపుతుంది, మరియు `Gate / CI`, `Gate / Quality`, అలాగే `Merge integrity (changelog + generated skills)` విజయవంతమైనప్పుడు అసలు PR merge అవుతుంది.

Dequeue చేసిన తర్వాత push చేయడం వల్ల PR ఎల్లప్పుడూ మళ్లీ queueలోకి వెళ్లదు. దానిపై `@mergifyio queue` వ్యాఖ్యను జోడించండి.

### PR title/body సవరణలు మరియు retargetలు

`ci.yml`, `quality.yml` మరియు `api-route-typecheck.yml`లు `pull_request` `edited` eventను వింటాయి. GitHub ఈ eventను రెండు వేర్వేరు విషయాల కోసం పంపుతుంది:

- **Base మార్పు** (ప్రతి release-freeze సమయంలో జరిగే retarget). Eventలో `changes.base` ఉంటుంది. కొత్త baseపై headను `synchronize` లాగే, shared concurrency groupలో run validate చేస్తుంది; అందువల్ల పాత baseపై ఉన్న stale run రద్దు అవుతుంది.
- **Title లేదా body సవరణ** (`changes.title` లేదా `changes.body`, `changes.base` ఉండదు). Bots ఒక్కో pull requestకు అనేకసార్లు ఇవి చేస్తాయి: Mergify తన queue summaryని దాని డ్రాఫ్ట్లలో రాస్తుంది, CodeRabbit తన summaryని రాస్తుంది, Blacksmith app తన footerను జోడిస్తుంది. అలాంటి run తన స్వంత concurrency group (`-metadata-edit-<run_id>`)ను తీసుకుంటుంది; అందువల్ల అదే headపై ఉన్న అసలు runను అది రద్దు చేయలేను, మరియు `Merge integrity`తో సహా ప్రతి job skip అవుతుంది. Run ముగింపు స్థితి `skipped`గా ఉంటుంది.

ఏ మార్పునూ పేర్కొనని `edited` event అన్నింటినీ నడుపుతుంది.

Skip చేయబడిన jobకు దాని evaluate చేయని `name:` expressionతో పేరు ఇవ్వబడుతుంది. అందువల్ల consumer పేరుతో చదివే ప్రతి job (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`)కి expression name ఉంటుంది. Edit runలోని skipped jobకు అప్పుడు అవసరమైన పేరు ఎప్పటికీ రాదు, మరియు branch rules, Mergify, omni-queue కోసం అసలు run యొక్క check ఆ పేరుతో ఉన్న సరికొత్త checkగా ఉంటుంది. అవసరమైన పేరుతో ఉన్న skipped check branch rulesకు passedగా, Mergifyకు failedగా కనిపిస్తుంది; ఇది ఒక సందర్భంలో (2026-11-04) #18961ను dequeue చేసింది.
omni-queue `skipped`గా ముగిసిన runను ఆ headపై ఉన్న అసలు runsను అధిగమించనివ్వదు
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). ఈ ఒప్పందాన్ని
`tests/unit/ci-mergify-candidate.test.mjs` మరియు
`tests/unit/merge-queue/workflows.test.mjs`లో స్థిరపరిచారు.

### Acceptance reducerలో నిలుపుకున్న ఆధారాలు

`scripts/quality/validate-release-acceptance.mjs` అందించిన plan మరియు దాని manifestsను reduce చేస్తుంది; ఆ plan పూర్తి release pipelineను కవర్ చేస్తుందని అది నిర్ధారించదు. ఆ plan `VERIFIED`గా ఉన్నప్పటికీ, దాని reports స్పష్టంగా `releaseAcceptance: false`ని సెట్ చేస్తాయి. `release-acceptance.yml` workflow ఇప్పటికీ నిజమైన build, package, boot లేదా promotion receiptsకు బదులుగా shadow fixturesను ఉపయోగిస్తుంది.

నిలుపుకున్న ఆధారాలను verify చేయడానికి CLIకి `--evidence-root` అవసరం. Filesను `<evidence-root>/<artifact_id>/<member>`గా resolve చేసి SHA-256తో hash చేస్తారు. Evidence లేని PASS record, కనిపించని లేదా మార్చబడిన file, unsafe path లేదా symlink verificationను అడ్డుకుంటాయి. కనిపించని files ఖాళీ successful logsకు సమానం కావు. ఇప్పటికే ఉన్న SHA/run/attempt checks స్వతంత్రంగానే ఉంటాయి: సరిపోలే bytes stale receiptను చెల్లుబాటు చేయలేవు. File integrity execution authenticityకు లేదా artifact promotionకు రుజువు కాదు.

### Static scan inventory

Version చేయబడిన npm-alias inventory మరియు static-scan membership `config/quality/gate-manifest.json`లో ఉంటాయి. `npm run check:gate-manifest`ను నడిపి `package.json`కు వ్యతిరేకంగా script names మరియు exact commandsను validate చేయండి; additions, removals మరియు command drift స్థానిక hookతో పాటు CIలోని change-classification jobs రెండింటినీ విఫలమయ్యేలా చేస్తాయి. Alias అనేది workflow job, matrix instance లేదా test case కాదు: ఈ లెక్కలను పరస్పరం మార్పిడి చేయగలవిగా చూపకూడదు.

వాటిని అమలు చేయకుండా ఎంచుకున్న aliasesను పరిశీలించడానికి `npm run quality:scan -- --list` లేదా `npm run quality:scan:fast -- --list` ఉపయోగించండి. Runner npm entrypointను invoke చేస్తుంది, కాబట్టి దాని runtime (కాన్ఫిగర్ చేసిన చోట Bunతో సహా) అలాగే ఉంటుంది. ఆ profiles వెలుపల ఉన్న aliasesను విడిగా invoke చేయాల్సినవిగా manifest నమోదు చేస్తుంది, మరియు read-only scan profilesలో maintenance commands నిషేధించబడ్డాయి.

ఈ profiles static scanను మాత్రమే కవర్ చేస్తాయి. Product tests, coverage, packaging, external checks లేదా candidate యొక్క పూర్తి release acceptanceను ఇవి ధృవీకరించవు. Workflow admission linked `config/quality/admission-policy.json` మరియు `scripts/quality/admission-verdict.mjs`ను ఉపయోగిస్తుంది. Release-observer profiles వేరుగా ఉంటాయి; వాటికి వర్తించే checks మరియు receiptsను స్వతంత్రంగా పరిశీలించండి. పూర్తి observer యొక్క static commands `config/quality/release-green-static-profile.json`లో ప్రకటించబడ్డాయి; అందులో `audit:deps`, mutation-test selection మరియు translation checks ఉన్నాయి. Loader `package.json`కు వ్యతిరేకంగా npm commandsను, అలాగే modeled CI/Quality declarationsను validate చేస్తుంది; shell tokensను argumentsగా execute చేయడానికి బదులుగా driftను తిరస్కరిస్తుంది. అవసరమైన scanner SKIP/INCOMPLETE output PASSను స్థాపించదు. Profile తన external exclusionsను నమోదు చేస్తుంది; hosted coverage, test matrices, package లేదా deployment evidenceకు ఇది ప్రత్యామ్నాయం కాదు. దిగువన ఉన్న prose inventory ఒక reference మాత్రమే; ఒక gate నిజంగా నడిచిందనడానికి అది రుజువు కాదు.

Scripts `scripts/check/` (policy gates) మరియు `scripts/quality/` (ratchet engine) కింద ఉంటాయి. CIకి source of truth `.github/workflows/ci.yml`.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` `main/release` PRలు, `main`కు చేసే pushes,
dispatch మరియు merge groupsలో CIని పూర్తి చేస్తుంది. PRలు path-filtered వేగవంతమైన
చెక్లను ఉపయోగిస్తాయి. శాశ్వతంగా నిలిపివేయబడిన duplicate build తొలగించబడింది; అసలైన
build/package/boot చెక్లు CIలోనే ఉన్నాయి. Unit suite మరియు vitest CIలో మాత్రమే
(`Unit Tests (N/16)` మరియు `Vitest`) నడుస్తాయి.

| Job                                              | Scope                                                                                                                | Blocking           |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRలు; API docs refs మరియు docs-all                                                                         | అవును              |
| `Fast Quality Gates`                             | Code PRలు; ci.yml job అమలు చేయని static checks, new-code ratchets, TS7 ratchet, మరచిపోయిన sibling tests (సూచనాత్మకం) | అవును              |
| `Impacted unit tests (TIA shadow)`               | Code PRలు; మార్పు ప్రభావితం చేసే unit tests, #8084కు ఆధారంగా (`Gate / Quality` వెలుపల)                               | కాదు               |
| `Merge integrity (changelog + generated skills)` | Draft కాని PRలు; changelog మరియు generated skill sync                                                                | అవును, forksతో సహా |

#### మరచిపోయిన sibling tests నివేదిక

`npm run check:forgotten-sibling-tests` `Fast Quality Gates`లో సూచనాత్మక దశగా నడుస్తుంది మరియు
test-impact map వెనుక ఉన్న import resolverను మళ్లీ ఉపయోగిస్తుంది.
మార్చబడిన ప్రతి production module కోసం, candidate
test pull-request diffలో లేనప్పుడు, ఇది నిర్ణయాత్మకమైన
`changed module/symbol -> static consumer -> candidate sibling test` గొలుసులను నివేదిస్తుంది. Markdown summary మరియు JSON ఫలితం
calibration కోసం `forgotten-sibling-tests` workflow artifactగా ఉంచబడతాయి; blocking rolloutకు ముందు ఇవి ఉపయోగించబడతాయి.

Barrel re-exports మరియు dynamic imports resolution diagnostics మాత్రమే; అవి ఎప్పుడూ
blocking findingను సృష్టించవు. Reviewed exceptions
`config/quality/forgotten-sibling-allowlist.json`లో ఉంటాయి. ప్రతి entryలో consumer మరియు candidate
testను పేర్కొని, నిర్దిష్ట కారణాన్ని ఇవ్వాలి, అలాగే GitHub issue లేదా pull requestకు లింక్ చేయాలి. తప్పుగా రూపొందించిన entries
fail closed అవుతాయి. తొలగించబడిన candidate testను లేదా `.skip`/`.todo`ను జోడించే diffను exceptions
suppress చేయలేవు; assertion weakening మరియు ఇతర maskingలు స్వతంత్రంగా blockingగా ఉండే
`check:test-masking` gate పరిధిలోనే ఉంటాయి.

### Job: `lint`

`main` లేదా `release/**`కు అనుమతించబడిన PRలలో code మార్పుల కోసం నడుస్తుంది. విఫలమైతే mergeను నిరోధిస్తుంది.

| స్క్రిప్ట్ (`npm run ...`)        | ధృవీకరించేది                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | నిరోధకం                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Node.js వెర్షన్ మద్దతు ఉన్న పరిధిలో ఉందా                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | అవును                                        |
| `check:cycles`                    | మొత్తం `src/` + `open-sse/` అంతటా వలయాకార దిగుమతులు (AST ఆధారితం, tsconfig `paths` పరిష్కరించబడతాయి). ఏదైనా వలయం ఉన్నప్పుడు Bare ఎల్లప్పుడూ 1తో నిష్క్రమిస్తుంది ( #15281 నుండి fail-closed) మరియు SCCలను జాబితా చేస్తుంది. `check:cycles:ratchet` (CI అమలు చేసేది) `quality-baseline.json`లోని `metrics.cycles` పరిమితిని మించినప్పుడు నిరోధిస్తుంది — ప్రస్తుతం 14, `direction: down`, కాబట్టి ఇది తగ్గడం మాత్రమే సాధ్యం (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | అవును (ratchet)                              |
| `check:boundary`                  | `open-sse → src` coupling: ఇంజిన్ నుండి యాప్కు జరిగే ప్రత్యేక file-to-file దిగుమతులు (`scripts/quality/measure-boundary.mjs`; edge జాబితా v4 core/module-split పరిష్కార బ్యాక్లాగ్). Bare = సలహా నివేదిక (`quality:boundary` వలెనే). `check:boundary:ratchet` (CI అమలు చేసేది, `quality.yml` fast-gates ratchet loopలో కూడా ఉంది) `quality-baseline.json`లోని `metrics.boundaryOpenSseToSrc` పరిమితిని మించినప్పుడు నిరోధిస్తుంది — కొలిచిన 771 వద్ద ప్రారంభించబడింది, `direction: down`; `--update` దాన్ని తగ్గించడం మాత్రమే చేస్తుంది; PRలలో base-relative (`--base-ref`, దిగువ చూడండి)                                                                                                                                                                                                                                                                                                                                                             | అవును (ratchet)                              |
| `check:route-validation:t06`      | అన్ని routesలో Zod schemas ఉన్నాయా (Tier 6 విధానం)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | అవును                                        |
| `check:any-budget:t11`            | `@ts-expect-error // any` లెక్క బడ్జెట్ను మించదు (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | అవును                                        |
| `check:provider-consistency`      | `providers.ts` లోని ప్రతి providerకు `providerRegistry.ts` లో సరిపోలే ఎంట్రీ ఉంటుంది (మరియు విరుద్ధ దిశలోనూ, allowlist పరిధిలో)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | అవును                                        |
| `check:model-lifecycle`           | చేతితో నిర్వహించే మూడు routing పట్టికలు చెక్-ఇన్ చేసిన lifecycle snapshot (#11503)తో సుసంగతంగా ఉంటాయి: `FITNESS_TABLE` (`taskFitness.ts`) కు `REGISTRY` ద్వారా రూట్ చేయగల retired id ఏదీ స్కోర్ చేయదు; ప్రతి `BUILT_IN_ALIASES` target `REGISTRY`లో ఉంటుంది మరియు retired-id snapshotలో ఉండదు; `REGISTRY`లో ఇంకా ఉన్న ప్రతి retired id forward చేయబడుతుంది లేదా `allowedRetiredInCatalog`లో జాబితా చేయబడుతుంది; అలాగే `DEFAULT_DEGRADATION_MAP`లోని source లేదా target ఏదీ ఆ snapshotలో retiredగా ఉండదు. దీని ద్వారా ఒక model ప్రస్తుతం live upstream ద్వారా అందించబడుతోందని నిరూపించబడదు. Offline — `config/quality/model-lifecycle.json`తో పోల్చుతుంది; ఇది `npm run quality:refresh-model-lifecycle`తో (నెట్వర్క్; CIలో అనుసంధానించబడలేదు) చేతితో refresh చేయబడుతుంది. `allowedRetiredInCatalog` అనేది burn-down ratchet: tracking issue ఉన్నప్పుడే ఎంట్రీని జోడించండి.                                                                            | అవును                                        |
| `check:fetch-targets`             | client-side `src/`లోని ప్రతి `fetch("/api/...")` నిజమైన `route.ts`కు resolve అవుతుంది                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | అవును                                        |
| `check:deps`                      | repoలోని ప్రతి `package.json`లోని `npm install` చేయగల అన్ని deps `dependency-allowlist.json`లో ఉంటాయి; కొత్తగా pin చేయని లేదా slopsquatted packages ఫ్లాగ్ చేయబడతాయి                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | అవును                                        |
| `audit:deps`                      | స్వతంత్రంగా ఉన్న మొత్తం ఐదు lockfiles (root, Electron, OpenCode plugins v1/v2 మరియు provider)పై npm audit నిర్వహించబడుతుంది. ఈ rootలలోని `package.json` లేదా `package-lock.json`ను మార్చే pull requestను, అలాగే ప్రతి non-PR runను, High మరియు critical advisories నిరోధిస్తాయి (nightly Release-Green base-redను తెరుస్తుంది); ఇతర pull requestలకు హెచ్చరిక అందుతుంది. `config/quality/dependency-audit-exceptions.json`లోని సమీక్షించబడిన, గడువు ముగిసే exceptions ( `check:vuln-ratchet`తో shared) dev-only package యొక్క జాబితా చేయబడిన, non-critical advisoriesను కవర్ చేయగలవు; దిగువన ఉన్న "Dependency advisory exceptions"ను చూడండి. Auditలు లేకపోవడం లేదా విఫలమవడం INCOMPLETEగా పరిగణించబడుతుంది మరియు నిరోధిస్తుంది. ప్రతి scopeకు సంబంధించిన lock hashes మరియు reports నిల్వ చేయబడతాయి.                                                                                                                                                     | అవును                                        |
| `check:lockfile`                  | `package-lock.json` సమగ్రత — https రిజిస్ట్రీ, సమగ్రత హ్యాష్లు, హోస్ట్ ఓవర్రైడ్లు లేవు                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | అవును                                        |
| `check:licenses`                  | ప్రొడక్షన్ డిపెండెన్సీల కోసం SPDX లైసెన్స్ అనుమతిజాబితా                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | అవును                                        |
| `check:tracked-artifacts`         | బిల్డ్ ఆర్టిఫాక్ట్లు / కమిట్ చేసిన `node_modules` సింబాలిక్ లింక్లు లేవు (husky pre-commitలో కూడా అమలవుతుంది; pre-push ఉద్దేశపూర్వకంగా తేలికగా ఉంటుంది — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | అవును                                        |
| `check:ai-attribution`            | PR కమిట్లు, శీర్షిక లేదా వివరణలో AI/bot `Co-Authored-By` ట్రైలర్ లేదా AI-జనరేషన్ ఫుటర్ ఉండకూడదు — Hard Rule #16 (`quality.yml`లోని PR→`release/**` కోసం fast-gates లూప్లో — ఈవెంట్ పేలోడ్ను చదువుతుంది, PRలు కానివాటిలో no-op — మరియు PR→`main` కోసం `ci.yml` lintలో PR-మాత్రమే దశ; అలాగే husky `commit-msg` హుక్; మానవ సహ-రచయితలు అనుమతించబడతారు; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:vitest-exclusions`         | ప్రతి Vitest మినహాయింపు ఒక ట్రాకింగ్ ఇష్యూను పేర్కొని, `config/quality/vitest-exclusions.json`లో కనిపించాలి (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | అవును                                        |
| `check:file-size`                 | సోర్స్ ఫైళ్లు (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` పరిమితిలో ఉండాలి మరియు టెస్ట్ ఫైళ్లు (`*.test.ts(x)`) `testCap` పరిమితిలో ఉండాలి; `file-size-baseline.json`లో స్తంభింపజేసిన (`frozen` / `testFrozen`) ఫైళ్లు నమోదైన పరిమాణాన్ని మించి పెరగకూడదు                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | అవును                                        |
| `check:error-helper`              | executors/handlers లోని ఎర్రర్ ప్రతిస్పందనలు `buildErrorBody()` / `sanitizeErrorMessage()` ను ఉపయోగిస్తాయి (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | అవును                                        |
| `check:migration-numbering`       | మైగ్రేషన్ ఫైల్ పేర్లు: పాత `001`–`241` సిరీస్ స్థిరపరచబడింది, కొత్త ఫైళ్లు `YYYYMMDDHHMMSS_<description>.sql` రూపంలో ఉంటాయి. PR baseతో పోల్చి, తొలగించబడిన మైగ్రేషన్, compatibility entry లేకుండా పేరు మార్చినది, అలాగే క్రమం తప్పినది లేదా తుది schema commute కాని విధంగా మార్చబడినదాన్ని ఇది తిరస్కరిస్తుంది. అలాగే commitలో `src/lib/db/migrations/` కింద ఉన్న ఫైల్ను stage చేసినప్పుడు husky pre-commit hookలోనూ నడుస్తుంది (పేర్లు, డూప్లికేట్లు మరియు స్థిరపరచబడిన సిరీస్ మాత్రమే; baseతో పోలిక CIలోనే ఉంటుంది — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:public-creds`              | `publicCreds.ts` వెలుపల ఎలాంటి literal OAuth `client_id`/`client_secret` లేదా Firebase Web కీలూ ఉండకూడదు (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | అవును                                        |
| `check:db-rules`                  | `src/lib/db/` మాడ్యూళ్ల వెలుపల raw SQL ఉండకూడదు; `localDb.ts` నుండి barrel-imports ఉండకూడదు (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | అవును                                        |
| `check:known-symbols`             | వాటి dispatch tablesలో నమోదు చేసిన provider executors, routing strategies మరియు translators డిస్క్లోని ఫైళ్లతో సరిపోలాలి — orphaned లేదా ప్రకటించని symbols ఉండకూడదు                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | అవును                                        |
| `check:route-guard-membership`    | child processను ప్రారంభించే ప్రతి routeను `isLocalOnlyPath()` ద్వారా వర్గీకరించాలి (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | అవును                                        |
| `check:test-discovery`            | రిపోజిటరీలోని ప్రతి `*.test.ts` / `*.spec.ts` ఫైల్ను కనీసం ఒక టెస్ట్ రన్నర్ సేకరిస్తుంది (`test-discovery-baseline.json`లోని orphan జాబితా కేవలం తగ్గాలి అనే ratchet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | అవును                                        |
| `check:test-tla-order`            | `tests/unit` కింద ఉన్న ఏ `node:test` ఫైల్ కూడా టెస్ట్ను నమోదు చేసి, top-level `await`ను చేరుకుని, ఆ తర్వాత మరిన్ని టెస్ట్లను నమోదు చేయదు (#18045; `test-tla-order-allowlist.json` కేవలం తగ్గాలి అనే ratchet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | అవును                                        |
| `check:agent-skills-sync`         | రూపొందించిన agent-skills artifacts వాటి source catalogతో సరిపోలాలి (ఎలాంటి drift ఉండకూడదు). Release mode ప్రతి skillను తనిఖీ చేస్తుంది; feature PR (`pr` mode)లో రూపొందించిన టెక్స్ట్ మార్చిన skillsను మాత్రమే తనిఖీ చేస్తుంది — [రూపొందించిన ఫైళ్లు మరియు ఉత్పన్న baselines](#generated-files-and-derived-baselines-written-at-release) చూడండి                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:provider-asset-provenance` | Provider logos/assetsకు నమోదు చేసిన provenance entry ఉండాలి                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lint:json`                       | JSON config ఫైళ్లు parse కావాలి మరియు repo lint నియమాలను పాటించాలి                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `typecheck:core`                  | ఎలాంటి లోపాలు లేకుండా TypeScript compilation (సూచనాత్మక warnings మాత్రమే)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | అవును                                        |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — ముందుచూపుతో; ఇప్పటికే ఉన్న అనేక call sitesకు ఇంకా annotations అవసరం                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | **సలహా మాత్రమే** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` `src/app/(dashboard)/**` పరిధికి పరిమితం చేయబడింది (#7033) — `typecheck:core` యొక్క ఎంచుకున్న 27-ఫైల్ allowlistలో ఏ dashboard TSX కూడా లేదు, అలాగే `next build` కూడా దానిపై type-check చేయదు (`next.config.mjs` `ignoreBuildErrors: true`ని సెట్ చేస్తుంది), అందువల్ల అక్కడి orphaned-identifier regressions (#6625/#6909) CIకి కనిపించలేదు. ప్రతి ఫైల్/per-TS-code count యొక్క ఫ్రీజ్ చేసిన baselineతో పోల్చుతుంది (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`లోని stale-enforcement patternనే అనుసరిస్తుంది) — baselined countను మించిన NEW errors మాత్రమే gateను విఫలమయ్యేలా చేస్తాయి; ఇప్పటికే ఉన్న error పరిష్కరించినప్పుడు `--update`తో ratchet down చేయండి.                                                                                                                                                                                                                                               | అవును                                        |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)పై మొత్తం యాప్ production type check; `typecheck:core` యొక్క 27-ఫైల్ allowlist మరియు dashboard gate కవర్ చేయని పరిధి. `config/quality/build-typecheck-baseline.json`తో పోల్చుతుంది; కొత్త లేదా పెరిగిన per-(file, code) count విఫలమవుతుంది, తక్కువ count ఉంటే ratchet చేయమని అడుగుతుంది. రన్లో కొత్త లేదా పెరిగిన pair ఉన్నప్పుడు `--force-regressions` ఇవ్వకపోతే `--update` నిరాకరిస్తుంది, అలాగే కొత్తగా నిశ్శబ్దం చేయబడిన ఫైల్ను `--force-nocheck` ఇవ్వకపోతే నిరాకరిస్తుంది; అందువల్ల green పొందడానికి baselineను విస్తరించడం మరియు శాశ్వత silence మంజూరు చేయడం రెండు వేర్వేరు ఉద్దేశపూర్వక చర్యలు. ఖాళీ `--force` తిరస్కరించబడుతుంది. `@ts-nocheck` ఉపయోగించే ఫైల్ ఎటువంటి diagnosticsను నివేదించదు, లేకపోతే ప్రతి gateకూ కనిపించకుండా పోతుంది కాబట్టి, `config/quality/ts-nocheck-baseline.json`కు వ్యతిరేకంగా build scopeను కూడా స్కాన్ చేస్తుంది. | అవును                                        |

#### రెండు typecheck ప్రోగ్రామ్లు భిన్నంగా సమాధానమిస్తాయి

`typecheck:core` మరియు `check:build-typecheck` వేర్వేరు options కింద వేర్వేరు
ప్రోగ్రామ్లను compile చేస్తాయి, కాబట్టి ఒకే ఫైల్ ఒకదానిలో cleanగా ఉండి మరొకదానిలో
errorsతో నిండిపోయి ఉండవచ్చు.

`tsconfig.build.json` `"strict": false`ని సెట్ చేస్తుంది, కాబట్టి `noImplicitAny` ఆఫ్లో ఉంటుంది. Core
config మరింత కఠినమైన optionsతో ఎంచుకున్న 27-ఫైల్ allowlistను compile చేసి, ప్రతి
entry యొక్క import graphను అనుసరిస్తుంది; అందువల్ల build programలో ఎప్పుడూ కనిపించని
ఫైళ్లు కూడా అక్కడ check చేయబడతాయి.

ఫైల్ typedగా ఉందో లేదో నిర్ణయించేటప్పుడు ఈ పరిణామం ముఖ్యం: **`check:build-typecheck` కింద
సున్నా diagnostics అంటే సున్నా errors అని కాదు**. 26 ఫైళ్ల నుంచి
`@ts-nocheck` తొలగించినప్పుడు build programలో వాటిలో 23 cleanగా ఉన్నాయని తేలింది; వాటిలో
పదహారు strict programలో సుమారు 120 implicit-any errorsను బయటపెట్టాయి. ఫైల్ cleanగా
ఉందని చెప్పే ముందు రెండింటినీ check చేయండి.

### Job: `quality-gate`

`lint` తర్వాత నడుస్తుంది (ఇది lint job యొక్క ESLint reportను చదువుతుంది), unit shards మరియు
`test-coverage`తో సమాంతరంగా నడుస్తుంది: ఇది coverage కోసం వేచి ఉండదు. విఫలమైతే mergeను నిరోధిస్తుంది.

| స్క్రిప్ట్                   | ధృవీకరించేది                                                                                                                                                             | నిరోధించడం                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `quality:collect`            | `quality-metrics.json` ను ఉత్పత్తి చేస్తుంది (lint job నివేదికలోని ESLint warning/error లెక్కలు, OpenAPI మరియు i18n UI coverage; ఈ job లో coverage report లేదు)          | అవును (ratchet కు upstream) |
| `quality:ratchet`            | `quality-baseline.json` లోని `coverage.*` మినహా ప్రతి metric regress కాలేదని నిర్ధారిస్తుంది (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)          | అవును                       |
| `check:duplication`          | Code duplication (jscpd@4) `quality-baseline.json` లోని baseline ను మించదు                                                                                               | అవును                       |
| `check:complexity`           | File-level cyclomatic complexity cap ను మించదు (core ESLint `complexity` + `max-lines-per-function`)                                                                     | అవును                       |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — ప్రత్యేక ESLint pass; CI రెండింటినీ ఒకే `check:complexity-ratchets` step గా merge చేసి అమలు చేస్తుంది           | అవును                       |
| `check:dead-code`            | Unused exports / files ratchet (knip) baseline తో పోలిస్తే regress కాదు                                                                                                  | అవును                       |
| `check:compression-budget`   | Compression benchmark budget — ప్రతి engine యొక్క token-savings floors regress కాకూడదు                                                                                   | అవును                       |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) regress కాదు; ఇది ఎక్కువగా `typecheck:noimplicit:core` ను subsume చేస్తుంది                                                      | అవును                       |
| `check:codeql-ratchet`       | Open CodeQL alert count regress కాదు (`gh api` ద్వారా చదువుతుంది; token లేకపోతే graceful-skip) — refresh cadence మరియు manual trigger కోసం కింది "CodeQL ratchet" చూడండి | అవును                       |
| `check:type-scale-ratchet`   | Kit type scale: 12 px కంటే తక్కువ sizes మరియు `src/` లోని `font-bold` మాత్రమే తగ్గాలి (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook లో కూడా ఉంది      | అవును                       |

#### coverage ratchet `test-coverage` లో నడుస్తుంది

`quality-baseline.json` లోని `coverage.*` metrics `quality-gate` లో అంచనా వేయబడవు. `test-coverage` job ("Coverage") వాటిని స్వయంగా అంచనా వేస్తుంది, merged report (`coverage/coverage-summary.json`) ను build చేసే step తర్వాత వెంటనే:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` పేరు prefix తో ప్రారంభమయ్యే metrics ను ఉంచుతుంది, `--except <prefix>`
  ప్రతి ఇతర metric ను ఉంచుతుంది (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  తో collector coverage summary ను మాత్రమే చదువుతుంది: ESLint walk మరియు lint artifact ఏవీ లేవు, కాబట్టి
  `test-coverage` `lint` పై ఆధారపడదు.
- `test-coverage` లోని run strict గా ఉంటుంది: ఇందులో `--allow-missing` ఉండదు, కాబట్టి report లో
  లేని baseline లోని `coverage.*` metric job ను fail చేస్తుంది. ఏ baseline metric ను ఎంచుకోని filter
  (prefix లో typo) zero metrics తో pass కాకుండా 2 తో exit అవుతుంది.
- Baseline లోని ప్రతి metric ను రెండు jobs లో సరిగ్గా ఒకటి మాత్రమే అంచనా వేస్తుంది;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline మరియు `ci.yml` ను చదివి
  రెండు slices overlap అవుతున్నా లేదా ఏదైనా metric మిగిలిపోయినా fail చేస్తుంది.

Split ఎందుకు: coverage summary ను చదవడానికి `quality-gate` ఒకప్పుడు `test-coverage` కోసం వేచి ఉండేది, దాంతో
మొత్తం job CI critical path చివరికి వెళ్లేది, అలాగే దాని `--allow-missing` వల్ల coverage report లేకపోవడం
skipped coverage ratchet గా మారేది. ఇప్పుడు deterministic ratchets unit shards లేదా coverage job లో
ఏది జరిగినా దానిని నడుపుతాయి. Coverage regression `test-coverage` job ("Coverage") ను fail చేస్తుంది,
ఇక "Quality Ratchet" ను కాదు.

#### Unit coverage: shard కు merged

ప్రతి `test-unit` shard తన స్వంత raw V8 coverage ను fold చేస్తుంది, మరియు `test-coverage` నిర్ణయం తీసుకునే
report లోకి 16 ఫలితాలను fold చేస్తుంది. ప్రతి event పై (pull request, push, omni-queue candidate,
`merge_group`, dispatch):

- ప్రతి shard raw V8 coverage తో suite ను నడిపి, దాన్ని seal చేస్తుంది (`prepare-v8-coverage.mjs pack`),
  sealed artifact ను ఒక partial aggregate లోకి fold చేస్తుంది (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification మరియు fold `prepare` ఉపయోగించే విధానంతో) మరియు దాన్ని
  `coverage-partial-<attempt>-<shard>` గా upload చేస్తుంది. Partial తాను fold చేయబడిన sealed raw manifest
  (`pack-manifest.json`, byte for byte) ను కలిగి ఉంటుంది. Green shard మరేదీ upload చేయదు; red shard
  తన raw files ను `failed-unit-coverage-<attempt>-<shard>` గా ఇప్పటికీ upload చేస్తుంది;
- `test-coverage`, `select-v8-coverage.mjs <receipt> 16 partial` తో ప్రతి shard యొక్క producer ను ఎంచుకుంటుంది
  (ఆ shard యొక్క తాజా attempt, successful గా ఉండి, దాని packaging, merge మరియు upload steps పూర్తయినది:
  raw artifacts అనుసరించిన నియమం, దాని స్వంత receipt policy
  `v8-shard-partial-provenance-v1` కింద), ఆ 16 partials ను artifact id ద్వారా download చేసి,
  వాటిని fold చేస్తుంది (`prepare-v8-coverage.mjs combine`) మరియు పైన పేర్కొన్న thresholds మరియు
  coverage ratchet తో c8 report ను render చేస్తుంది.

ఇది విఫలమైనప్పుడు మూసివేస్తుంది. partial లేనప్పుడు, వేరే
attempt, run లేదా candidate కు చెందినప్పుడు, మార్చబడినప్పుడు (దాని packed లేదా raw hash మారినప్పుడు),
partial పేరుతో raw artifact ఉన్నప్పుడు, receipt ఎంచుకున్నది కానప్పుడు, ఇతర వాటికంటే వేరే
checkout root కింద merge చేయబడినప్పుడు, లేదా తాను మోసుకెళ్లే sealed manifest కంటే వేరే raw
inputs, bytes లేదా candidate sources ఉన్నాయని పేర్కొన్నప్పుడు, `combine` c8 అమలు కాకముందే job ను
ఆపివేస్తుంది. raw artifact పేరుతో ఉన్న partial ను `prepare` మరియు `merge-shard` తిరస్కరిస్తాయి,
మరియు ఆశించిన ప్రతి shard instrumented coverage ను తీసుకురావాలి. sealed manifest తో చేసే తనిఖీ
declarative: partial మరియు అది మోసుకెళ్లే manifest పరస్పరం సరిపోతాయని ఇది నిరూపిస్తుంది, ఆ raw
files నుంచే partial రూపొందించబడిందని కాదు; కాబట్టి matching manifest తో మళ్లీ forge చేసి seal చేసిన
partial కూడా, ఇంతకుముందు forged raw artifact పాస్ అయినట్లే, పాస్ అవుతుంది.
`tests/unit/build/v8-shard-partials.test.mjs` మరియు
`tests/unit/build/v8-partial-selection.test.mjs` ఈ తిరస్కరణలను ఖరారు చేస్తాయి;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow ను ఖరారు చేసి, దాని దశలను ప్రారంభం నుంచి
ముగింపు వరకు అమలు చేస్తుంది.

నిజమైన runs (46251359087 మరియు 46277472990) పై కొలిచినప్పుడు: raw artifact 2.6–2.8 GB
ఉన్న shard కు partial పరిమాణం 25–29 MB మాత్రమే. ఒక shard 40–70 s ఎక్కువ సమయం పడుతుంది:
`merge-shard` కు 55–90 s పడుతుంది, అది భర్తీ చేసిన raw upload కు 15–26 s పట్టేది. merge
లోపలే ఉన్నప్పుడు కొలిచిన అత్యంత నెమ్మదైన shard కు 27.8 నిమిషాలు పట్టింది; ప్రతి event లో
`test-unit` limit అయిన 35 నిమిషాల కంటే సుమారు 7 నిమిషాలు తక్కువ. merge step కు రెండు ceilings
ఉన్నాయి, కాబట్టి merge నిలిచిపోయినా step విఫలమవుతుంది మరియు shard తన raw files ను అలాగే
ఉంచుతుంది: job shell లోపల command `timeout --kill-after=30s 300` కింద నడుస్తుంది, అలాగే
step యొక్క 6-నిమిషాల `timeout-minutes` runner agent యొక్క backstop గా ఉంటుంది. shard 3 of
candidate b156 నిలిచిపోయినప్పుడు agent ceiling ఒక్కటే అమలుకాలేదు (job 142010779551, job limit
30 నిమిషాల తరువాత cancel చేయబడింది). దాని heap ప్రతి V8 isolate కు 2048 MB: main thread మరియు
గరిష్ఠంగా 4 verification threads runner యొక్క 16 GB లోపలే ఉంటాయి; ప్రతి దానికి 8192 MB
కేటాయిస్తే 40 GB అవసరమయ్యేది. సమయం `test-coverage` లో తిరిగి లభిస్తుంది: అది ఇక raw artifacts
ను download చేయదు (126–259 s; 21.8 GB బదులుగా partials 211 MB), ముందుగా runner disk ను
ఖాళీ చేయదు (52–147 s; ఆ step నడిచే ముందు hosted runner లో 87 GB ఖాళీగా ఉంది), మరియు raw fold
ను ఇక నడపదు; దాంతో Merge + report + gate కు 711–764 s పట్టేది; `combine` కు 26–29 s పట్టింది.

**సంఖ్యల్లో ఒక మార్పు.** ప్రతి function యొక్క ప్రతి offset వద్ద execution count విషయంలో
per-shard fold, ప్రతి raw input యొక్క full fold తో సరిపోతుంది (ఆ run లో 87,079 functions
పోల్చబడ్డాయి, ఏ function లోనూ వేరే count లేదు); statements, lines మరియు functions విషయంలోనూ
అదే విధంగా, అవి ఒకేలా ఉన్నాయి. అయితే పక్కపక్కన ఉన్న ranges ఎలా nested అవుతాయో విషయంలో ఇది
సరిపోలదు: merge library ప్రతి దశలో సమాన count ఉన్న adjacent ranges ను కలుపుతుంది, కాబట్టి
samples కలిసే క్రమంపై nesting ఆధారపడి ఉంటుంది, మరియు c8 ప్రతి range కు ఒక branch ను లెక్కిస్తుంది.
ఆ run లో per-shard fold 1,360 ఎక్కువ covered branches ను, మొత్తం 1,359 ఎక్కువ branches ను
లెక్కించింది: 84.86% 84.93% గా మారింది (+0.07 point). ఇది noise కాదు, method లో ఒక్కసారి జరిగే
మార్పు: full fold యొక్క అదే inputs ను మళ్లీ క్రమబద్ధీకరించినప్పుడు, 159 raw files నమూనాలో
10,838 లో branch count గరిష్ఠంగా 5 మాత్రమే మారింది. దీని వల్ల coverage ratchet మారదు:
`coverage.branches` (baseline 65.08, direction up) తగ్గుదల ఉన్నప్పుడు మాత్రమే విఫలమవుతుంది,
మరియు `_policy.requireTighten` `false` గా ఉన్నందున (`velocity` phase) `--require-tighten`
advisory మాత్రమే. baseline ను release మళ్లీ కొలుస్తుంది, ఈ మార్పు మాత్రం కాదు.

**ఈ మార్పు ఎలా నిర్ణయించబడింది.** మార్పు చేసే వరకు pull requests లో per-shard merge, full
fold పక్కనే shadow mode లో నడిచేది, మరియు `scripts/ci/compare-v8-coverage-shadow.mjs` ఈ
రెండింటినీ పోల్చేది (`coverage-shadow-compare` artifact 14 రోజులు ఉంచబడేది). దీని
`acceptable` branch totals కొలిచిన order noise (reference లో 0.05%) పరిమితిలో ఉండాలని కూడా
కోరేది; పై nesting difference నిర్మాణపరంగానే ఆ పరిమితిని మించుతుంది. అందువల్ల మార్పు కోసం
ఉపయోగించిన criterion `equivalent`: అదే inputs, scripts, functions మరియు source maps, ప్రతి
offset వద్ద అదే count, అలాగే statements, lines మరియు functions ఒకేలా ఉండటం. full fold
(`prepare`; kind పేరు ఇవ్వనప్పుడు `select-v8-coverage.mjs` ఇప్పటికీ దీన్నే అందిస్తుంది) మరియు
comparison స్థానిక వినియోగం కోసం కొనసాగుతాయి: అదే sealed raw artifacts ను రెండు విధాలా fold చేసి
పోల్చవచ్చు.

**తెలిసిన పరిమితి.** partial లో transform evidence ఉండదు, కాబట్టి ఒక source యొక్క ఒక shard
layout ను మరొక shard పై `combine` project చేయలదు: వేర్వేరు checkout roots కింద merge చేసిన
partials ను ఇది ముందుగానే (`partial-checkout-roots-differ`) తిరస్కరిస్తుంది. Hosted runners
ఒకే path కింద checkout చేస్తాయి, కాబట్టి అక్కడి shards ఎప్పుడూ వేరుగా ఉండవు. pull request యొక్క
test shards ను self-hosted slots కు పంపే repository variable (2026-10-28 నుంచి off) వాటిని
వేర్వేరు paths కింద నడుపుతుంది: దీన్ని on చేస్తే, అలాంటి ప్రతి pull request యొక్క Coverage job
partials ఆ evidence ను మోసుకెళ్లే వరకు ఆ తిరస్కరణతో విఫలమవుతుంది (`docs/ops/RUNNER_BOX.md`).

Execution counts మారుతాయని తెలిసిన ఒక సందర్భం ఉంది: block detail లేని, count ను మోసుకెళ్లే
function-level sample. block detail లేని functions ఎప్పుడూ run కానప్పుడు మాత్రమే V8 వాటిని
report చేస్తుంది, మరియు 171 వేల నిజమైన function samples లో count ఉన్నది ఒక్కటీ కనిపించలేదు;
incremental merge అటువంటి మొదటి రెండు samples లోని count ను ఉంచుతుంది, కాబట్టి ఏ samples
ముందుగా కలుస్తాయనే దానిపై result ఆధారపడి ఉంటుంది.

### Job: `quality-extended`

job-level `continue-on-error` లేకుండా ఉండే mixed job: `--ratchet` ను pass చేసే step
`quality-baseline.json` తో పోల్చిన measured regression ఉన్నప్పుడు job ను విఫలపరుస్తుంది.
`check:circular-deps` మరియు scanner install step మాత్రమే advisory (step-level
`continue-on-error: true`). External scanners `gh release download` ద్వారా install అవుతాయి;
gitleaks లేనప్పుడు `check:secrets` తనంతట తానే skip అవుతుంది (exit 0), అయితే తమ measurement
లేనప్పుడు `check:vuln-ratchet`, `check:workflows` మరియు `check:openapi-breaking` విఫలమైన స్థితిలో
మూసుకుంటాయి.

| Script                   | ధృవీకరించేది                                                                                                                                                                                                                            | నిరోధించడం                               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:circular-deps`    | చక్రీయ ఆధారాలు లేవు (dpdm)                                                                                                                                                                                                              | **సలహా**                                 |
| `check:bundle-size`      | బండిల్ పరిమాణం పరిమితిని మించదు; కొలవలేని పరిమాణం కూడా విఫలమవుతుంది                                                                                                                                                                     | **--ratchet తో నిరోధకం**                 |
| `check:secrets`          | సీక్రెట్ స్కానింగ్ (gitleaks) — బైనరీ అందుబాటులో లేకపోతే దాటవేస్తుంది                                                                                                                                                                   | **--ratchet తో నిరోధకం**                 |
| `check:vuln-ratchet`     | ఆధారాల దుర్బలతలు (osv-scanner) తిరోగమించవు — కొలత లేకపోతే `--ratchet` INCOMPLETE గా విఫలమవుతుంది (నిష్క్రమణ 2)                                                                                                                          | **--ratchet తో నిరోధకం**                 |
| `check:workflows`        | వర్క్ఫ్లో లింట్ (actionlint + zizmor); స్కానర్లు లేకపోవడం/విరిగిపోవడం, చెల్లని నివేదికలు లేదా ర్యాచెట్ బేస్లైన్ లేకపోవడం INCOMPLETE గా విఫలమవుతుంది. చెల్లుబాటు అయ్యే ఫలితాలు ఎంచుకున్న strict/advisory/ratchet విధానాన్ని అనుసరిస్తాయి | అమలు అవసరం; CIలో zizmor ర్యాచెట్ నిరోధకం |
| `check:openapi-breaking` | పిన్ చేసిన ఈవెంట్ కమిట్లకు వ్యతిరేకంగా పబ్లిక్ API కాంట్రాక్ట్ (PR merge-base, push ముందు, merge-group base; షెడ్యూల్డ్/మాన్యువల్ చెక్అవుట్లో మొదటి పేరెంట్); అవసరమైన కొలత విఫలమైతే మూసివేయబడుతుంది                                     | **--ratchet తో నిరోధకం**                 |

### జాబ్: `docs-sync-strict`

`main` లేదా `release/**` కు అనుమతించబడిన PRలలో డాక్స్ లేదా కోడ్ మార్పుల కోసం అమలవుతుంది. విఫలమైతే విలీనాన్ని నిరోధిస్తుంది.  
`quality.yml` లోని `docs-gates` జాబ్ కూడా ఆ మార్పుల కోసం `check:docs-all` ను అమలు చేస్తుంది.

| Script                         | ధృవీకరించేది                                                                                                                                                     | నిరోధించడం                   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | దిగువనున్న 6 ఉప-గేట్లను వరుసగా అమలు చేసే మెటా-గేట్                                                                                                               | అవును                        |
| ↳ `check:docs-sync`            | CHANGELOG మరియు OpenAPI సంస్కరణల స్థిరత్వం, PR రూట్ను సవరించినప్పుడు కఠినమైన `llm.txt` మిర్రర్లు, మరియు release modeలో పూర్తి మిర్రర్ తనిఖీలు                    | అవును                        |
| ↳ `check:docs-counts`          | గద్యంలోని లెక్కలు (ప్రొవైడర్ లెక్క, మైగ్రేషన్ లెక్క మొదలైనవి). రెండు మోడ్లు: ఫీచర్ PRలపై `pr`, మిగతా చోట్ల `release` — దిగువ "ఉత్పన్న విలువలు" చూడండి            | అవును                        |
| ↳ `check:env-doc-sync`         | `.env.example` లోని ప్రతి env var డాక్స్ పట్టికలో డాక్యుమెంట్ చేయబడింది, అలాగే దీనికి విరుద్ధంగా కూడా                                                            | అవును                        |
| ↳ `check:deprecated-versions`  | OmniRoute కు స్పష్టంగా ఆపాదించిన సంస్కరణలను (3.6.x మరియు అంతకుముందివి) గుర్తిస్తుంది. తేదీలను విస్మరిస్తుంది.                                                    | `--strict` తో మాత్రమే        |
| ↳ `check:doc-links`            | డాక్స్లోని అంతర్గత markdown లింకులు నిజమైన ఫైళ్లకు పరిష్కరించబడతాయి (`[text]`/`(path)` రూపం)                                                                     | అవును                        |
| ↳ `check:fabricated-docs`      | డాక్స్లో పేర్కొన్న రూట్లు, env vars, CLI కమాండ్లు, హుక్ పేర్లు, మరియు ఫైల్ పాత్లు కోడ్బేస్లో ఉన్నాయి. `--strict` ద్వారా కఠిన గేట్; ఫ్లాగ్ లేకుండా సాఫ్ట్-ఫెయిల్. | CIలో `--strict` ద్వారా అవును |
| `check:cli-i18n`               | CLI `t()` కీలు `bin/cli/locales/en.json` లో ఉన్నాయి (రెండు మోడ్లలో); `en.json` తో pt-BR / zh-CN / zh-TW సమానత్వం release modeలో మాత్రమే                          | అవును                        |
| `check:openapi-coverage`       | OpenAPI స్పెక్ కనీసం వాస్తవ రూట్లలో ర్యాచెట్ చేసిన కనిష్ఠ స్థాయిని కవర్ చేస్తుంది                                                                                | అవును                        |
| `check:openapi-security-tiers` | `openapi.yaml` లోని సెక్యూరిటీ టియర్ అనోటేషన్లు `routeGuard.ts` వర్గీకరణలతో స్థిరంగా ఉంటాయి                                                                      | **సలహా**                     |
| `check:openapi-routes`         | `openapi.yaml` లోని ప్రతి పాత్ నిజమైన `route.ts` కు పరిష్కరించబడుతుంది (భ్రాంతి నిరోధం)                                                                          | అవును                        |
| `check:docs-symbols`           | `docs/**/*.md` లోని ప్రతి `/api/...` రిఫరెన్స్ నిజమైన `route.ts` కు పరిష్కరించబడుతుంది (భ్రాంతి నిరోధం)                                                          | అవును                        |
| `i18n translation drift`       | `.i18n-state.json` కు వ్యతిరేకంగా `docs/i18n/**` మిర్రర్లు — PRలపై సలహా (మిర్రర్లు translation wave ద్వారా రిఫ్రెష్ చేయబడతాయి), push మరియు nightlyలో కఠినం       | PRలపై **సలహా**               |

#### అనువాద మిర్రర్లు ఉత్పన్న ఫైళ్లు (PR mode వర్సెస్ release mode)

అనువాద వేవ్ (`docs/i18n-*` / `chore/i18n-*`, షెడ్యూల్ చేయబడిన
`i18n-mirror-refresh.yml` సహా) అనువదించిన మిర్రర్లను మరియు `.i18n-state.json`ను తిరిగి రాస్తుంది.
రూట్ `llm.txt`ను మార్చే ఫీచర్ PRలు దాని మెకానికల్ కాపీలను కూడా commit చేస్తాయి. మిర్రర్ గేట్లు
తమ మోడ్ను `scripts/check/lib/gateMode.mjs` ద్వారా ఈ క్రమంలో పరిష్కరిస్తాయి: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, ఆపై Actions event. స్థానిక రన్లు డిఫాల్ట్గా `release`కు సెట్ అవుతాయి.

- `check:docs-sync` ప్రతి చెక్ను release మోడ్లో అమలు చేస్తుంది. PR మోడ్ package.json/OpenAPI
  వెర్షన్లు, రూట్ CHANGELOG హెడ్డింగ్లు మరియు superseded డాక్యుమెంట్లను తనిఖీ చేస్తుంది. `config/quality/derived-paths/*.json`లో అనువాద రచయితగా ప్రకటించబడిన head branch రెండు మిర్రర్ చెక్లను కఠినంగా అమలు చేస్తుంది. `llm.txt` లేదా దాని కాపీలను సవరించే PR కఠినమైన `llm.txt` చెక్ను అమలు చేస్తుంది; అనువదించిన CHANGELOG మిర్రర్లను సవరించే PR కఠినమైన CHANGELOG చెక్ను అమలు చేస్తుంది. రెండు docs jobs diff base కోసం Actions PR merge commit యొక్క మొదటి parentను ఉపయోగిస్తాయి. PR రూట్ `llm.txt`ను మార్చినప్పుడు, `node scripts/i18n/sync-llm-mirrors.mjs`ను అమలు చేసి, దాని outputను రూట్ మార్పుతో commit చేయండి. ఇతర PRల కోసం, ప్రతి మిర్రర్ ఉన్నప్పుడు consistency check inherited `llm.txt` driftను సహిస్తుంది; అది తన `---` separatorను నిలుపుకుని, రూట్ bodyని లేదా ఎక్కువ మిర్రర్లు పంచుకునే bodyని కలిగి ఉండాలి.
- `check:pr-derived-paths` రూట్ `llm.txt` మార్పుతో పాటు ఈ మెకానికల్ కాపీలను అనుమతిస్తుంది, commit చేసిన కాపీలు base versions నుంచి copier outputతో సరిపోతే, వాటి locale headers సహా. ఇతర అనువాదాలు ఇప్పటికే ఉన్న derived-family నియమాలను అనుసరిస్తాయి.
- pre-commit hook `check-docs-sync.mjs --mode=pr`ను అమలు చేస్తుంది, ఎందుకంటే సాధారణ స్థానిక రన్ release మోడ్కు డిఫాల్ట్ అవుతుంది; అక్కడ base నుంచి inherit అయిన పాత మిర్రర్ translation wave అమలయ్యే వరకు ప్రతి తదుపరి commitను అడ్డుకుంటుంది. Husky hook ద్వారా అమలు చేయబడే mode-aware gateకూ ఇదే నియమం వర్తిస్తుంది; hook `--mode=pr`ను అందిస్తుంది, release-mode రన్లు కఠినమైన verdictను అందిస్తాయి.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode ప్రతి localeను assert చేస్తుంది. PR mode `.i18n-state.json` ప్రకారం
  English sourceతో ప్రస్తుతంగా ఉన్న మిర్రర్లను మాత్రమే assert చేస్తుంది (whole-file hash, లేదా test pin చేసే section యొక్క recorded section hash) మరియు పాత వాటిని కారణంతో skip చేస్తుంది. `target_hash` provenance checks రెండు modesలోనూ ప్రతి locale కోసం అమలు అవుతాయి. Freshness ప్రతి `## ` sectionకు ప్రత్యేకంగా ఉంటుంది, unit `run-translation.mjs` hash చేస్తుంది; పొడవైన section (ఈ ఫైల్లోని gate inventory దాదాపు సగం) అంటే అందులోని ఏ మార్పైనా ఆ మిర్రర్లను పాతవిగా చేస్తుంది, తదుపరి wave వరకు వాటి PR-mode assertions skip అవుతాయి. English sourceలో ఇక లేని anchor మొత్తం ఫైల్ comparisonకు fallback అవుతుంది.
- `i18n translation drift` — PRలపై advisoryగా, push, nightly మరియు release cutపై strictగా ఉంటుంది; అందువల్ల పాత మిర్రర్ releaseలోకి చేరదు.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()`గా కూడా export చేయబడుతుంది, `--dry-run`తో)
sourceను మార్చే PRలో `llm.txt` మిర్రర్లను తిరిగి రాస్తుంది. Release refresh, translation wave మరియు
షెడ్యూల్ చేయబడిన `i18n-mirror-refresh.yml` కూడా దీన్ని అమలు చేస్తాయి. షెడ్యూల్ refresh dry runతో inherited driftను గుర్తించి, `check:docs-all`కు ముందు కాపీలను sync చేస్తుంది.

`docs/diagrams/`లోని పన్నెండు README SVGలు generated (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` వాటన్నింటినీ తిరిగి generate చేస్తుంది). ప్రతి దానికి byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) ఉంది; release modeలో commit చేసిన ఫైల్
పాతదిగా ఉంటే అది విఫలమవుతుంది. PRలో, `check:generated-artifacts` PR సవరించిన SVGను మాత్రమే
మూల్యాంకనం చేస్తుంది, baseలోని drift release refreshకు వదిలివేయబడుతుంది ([Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release) చూడండి) — మరియు `check:docs-counts` canonical numbersను వాటి `<text>` nodes నుంచి చదువుతుంది — అందుకే outlining step ప్రతి outlined stringను ఫైల్లో invisible `<text>`గా ఉంచుతుంది. SVG canonical-numbers check
`SVG_DIAGRAM_FILES`లో జాబితా చేసిన ఫైళ్లను చదువుతుంది (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, అలాగే `public/images/tier-flow-dark.svg` మరియు `tier-flow-light.svg`; `free-forever`, catalog-entry, recurring-pool మరియు scoring-factors claims కూడా
`promise-pillars.svg`, `free-tier-budget.svg` మరియు `strategies-grid.svg`ను చదువుతాయి. ఈ
generators గీసే counts (provider total, MCP tools, routing strategies, free-forever providers, …)
literals నుంచి కాకుండా `scripts/docs/readmeFacts.mjs` ద్వారా facts snapshot `docs/reference/derived-facts.json` నుంచి
వస్తాయి; అందువల్ల ఏ branchలోనైనా diagramను తిరిగి generate చేస్తే commit చేసిన ఫైల్నే పునరుత్పత్తి చేస్తుంది.
`free-tier-budget.svg` కూడా అదే snapshot (`code.freeTierBudget`, facts probe record చేసే catalog
summary) నుంచి తన rowsను గీస్తుంది; కాబట్టి `FREE_MODEL_BUDGETS`లో మార్పు CIని ఎర్రగా మార్చకుండా తదుపరి refreshలో cardకు చేరుతుంది.

### Derived values: `pr` మరియు `release` gate modes

Feature PR ఎప్పుడూ తన base స్థితిపై ఆధారపడే విలువను రాయదు: provider, migration,
MCP-tool మరియు strategy counts, README SVG numbers, facts snapshot. వీటన్నింటినీ ఒక step తిరిగి
recompute చేస్తుంది — release మరియు nightly derived-refresh PR అమలు చేసే `npm run release:refresh-derived`. కాబట్టి **releases మధ్య base live code కంటే వెనుకబడి ఉండటం ఉద్దేశపూర్వకమే**, మరియు sibling ఒక providerను జోడించిన తర్వాత ప్రతి PRలో treeని live codeతో పోల్చే gate లేదా test ఎర్రగా మారుతుంది. Derived valuesను పరిశీలించే gates
రెండు modesలో ఒకదానిలో నడుస్తాయి; వాటిని `scripts/check/lib/gateMode.mjs` పరిష్కరిస్తుంది (మొదటి match వర్తిస్తుంది):

1. కమాండ్ లైన్లో `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` ఎన్విరాన్మెంట్ వేరియబుల్ (`pr` లేదా `release`);
3. GitHub Actions ఈవెంట్ నుంచి ఆటోమేటిక్గా: `release/v*` కాని head ఉన్న
   `pull_request`, `merge_group`, లేదా `omni-queue/**`కి push → `pr`; మిగతావన్నీ (push, schedule,
   dispatch, release PR `release/v* → main`, ఏదైనా local run అయినా) → `release`.

ప్రతి modeలో `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) విఫలమయ్యే సందర్భాలు:

| Mode      | విఫలమయ్యేవి                                                                                                                                                                                                                                                                                                                                                            | live facts అవసరమా |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `release` | ప్రతి check, tree నుంచి సేకరించిన factsతో strict equality: gate ఎప్పటినుంచో కలిగి ఉన్న ప్రవర్తన — stale count, version, coverage floor లేదా SVG numberలో ఏదైనా STRICT drift అయితే విఫలమవుతుంది                                                                                                                                                                         | అవును             |
| `pr`      | change చేసినది మాత్రమే, అదే claim extractorsతో PR baseతో diff చేయబడుతుంది: (1) ఆ check మరియు file కోసం baseలో లేని managed value ("PR edited a managed number — restore the line to the base text"); (2) baseలో ఉన్న required claimను head కోల్పోవడం. facts అవసరం లేని content invariants release modeలోలాగే నడుస్తాయి; release-only checks జాబితా చేయబడి skip అవుతాయి | కాదు              |

Agent-instruction filesలో derived count ఏదీ ఉండదు: `AGENTS.md`, `llm.txt` (మరియు దాని
`docs/i18n/*/llm.txt` copies), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` మరియు ప్రతి `skills/*/SKILL.md` sourceను
(ఉదాహరణకు `src/shared/constants/routingStrategies.ts`లోని `ROUTING_STRATEGY_VALUES`) మరియు
`npm run facts`ను సూచిస్తాయి. "No derived counts (agent-instruction file …)" అనే invariant
రెండు modesలోనూ అక్కడ count ఉంటే విఫలమవుతుంది (providers, migrations, MCP tools and scopes,
routing strategies, scoring factors, mode packs); అందువల్ల release refresh instruction fileను
మళ్లీ రాయాల్సిన అవసరం ఉండదు.

`pr` modeలో writer branches managed valuesను మార్చవచ్చు: `chore/derived-*` (nightly refresh
PR), `release/v*`, మరియు translation waves `docs/i18n-*` మరియు `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`)ను మళ్లీ judge చేయరు: gate ఇప్పటికే ఒక్కొక్కటిగా judge చేసిన PRలను అవి
కలుపుతాయి.

Exit codes: `0` clean · `1` STRICT drift (లేదా `--strict`తో soft drift) లేదా managed-value
violation · `2` infrastructure — code facts సేకరించలేకపోయింది (tsx probe విఫలమైంది లేదా
timeout అయింది; timeout `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) లేదా CIలో PR diff
base resolve కాలేదు. Exit 2 ఎప్పుడూ documentation divergence కాదు: jobను మళ్లీ run చేయండి
లేదా environmentను సరిచేయండి.

ప్రతి mode ఎక్కడ నడుస్తుంది:

| ఎక్కడ                                                                                                    | మోడ్                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ఫీచర్ PR — `ci.yml` జాబ్ `docs-sync-strict`, `quality.yml` స్టెప్ "Docs accuracy"                        | `pr` (స్వయంచాలకం); జాబ్ base ను `BASE_SHA`గా అందించి, `fetch-depth: 2`తో checkout చేస్తుంది                                                                                                                          |
| `merge_group`, `omni-queue/**` అభ్యర్థులు, merge train యొక్క పూర్తి gate జాబితా                          | `pr`                                                                                                                                                                                                                 |
| Release PR (`release/v* → main`), pushes, షెడ్యూల్ చేసిన మరియు మాన్యువల్ రన్లు                           | `release`                                                                                                                                                                                                            |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                             | HARD అంశాలు `OMNIROUTE_GATE_MODE=pr`తో అమలవుతాయి ("base కారణంగా విరిగిందా?"); DRIFT అంశం `derived-refresh` `npm run release:refresh-derived -- --check`ను అమలు చేస్తుంది (కఠినమైన వీక్షణ, base-redను ఎప్పుడూ తెరవదు) |
| Release (`/generate-release` దశలు 0a మరియు 1; skill wiring ప్రత్యేక owner-approved మార్పు)               | `npm run release:refresh-derived` derived ఫైళ్లను రాస్తుంది; ఆ తర్వాత release PR యొక్క స్వంత checks `release` మోడ్లో అమలవుతాయి                                                                                       |
| `nightly-derived-refresh.yml` (రోజువారీ, అత్యధిక `release/vX.Y.Z`, release-freeze కింద skip చేయబడుతుంది) | `npm run release:refresh-derived -- --profile=nightly`; diff ఉంటే `chore/derived-refresh` నుంచి ONE PRను openగా ఉంచుతుంది; ఎప్పుడూ merge చేయదు                                                                       |

దీని వెనుక ఉన్న కమాండ్లు:

- `npm run facts` ప్రతి derived సంఖ్యను JSONగా ప్రింట్ చేస్తుంది (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ఒక విలువను ప్రింట్ చేస్తుంది, `--snapshot` live treeకు బదులుగా commit చేసిన snapshotను చదువుతుంది. facts సేకరించలేకపోతే Exit 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) derived ఫైళ్లను ఒకే passలో, ఈ క్రమంలో మళ్లీ లెక్కిస్తుంది (`--only=` కోసం step ids): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate యొక్క rewrite planను docsకు వర్తింపజేసి, ఆ తర్వాత వాటి `docs/i18n/` mirrorsకు తీసుకెళ్తుంది),
  `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (treeలో
  `syncE2eTimings` వచ్చే వరకు skip చేయబడుతుంది), `ui-keys` (`en.json` నుంచి తొలగించబడిన keysను తొలగిస్తుంది మరియు
  `--rewritten-since=<ref>`తో — డిఫాల్ట్ `origin/main` — చివరి release నుంచి మళ్లీ రాయబడిన English valuesను తిరిగి queue చేస్తుంది; values
  environmentలో లేదా `.env`లో configured backend ద్వారా (`OMNIROUTE_TRANSLATION_*`, ఆ keys మాత్రమే చదవబడతాయి) లేదా Google engine ద్వారా అదే runలో అనువదించబడతాయి. backend లేకుండా ఇది ఎప్పుడూ `__MISSING__` markersను రాయదు: release profile విఫలమవుతుంది, nightly keysను skip చేస్తుంది, మరియు `--allow-untranslated` ఉద్దేశపూర్వకంగా వాటిని రాస్తుంది), `llm-mirrors` మరియు `verify-generated` (రాసిన తర్వాత,
  release modeలో `check:generated-artifacts` మరియు `check:agent-skills-sync` తప్పనిసరిగా పాస్ కావాలి; `--check`లో మరియు `--only`
  దానిని వదిలేస్తే skip చేయబడతాయి; వైఫల్యం exit 2). `changelog` step opt-in (`--with-changelog`, release profileలో మాత్రమే). `--profile=nightly`
  ఎప్పుడూ version claimను తాకదు. `-- --check`తో ఇది ఏదీ రాయదు మరియు ఏదైనా ఫైల్
  మారుతుంటే లేదా managed valueకు manual edit అవసరమైతే exit 1 అవుతుంది (రెండింటినీ జాబితా చేస్తుంది); infrastructure వైఫల్యంపై exit 2. `--json` ఫలితాన్ని JSONగా ప్రింట్ చేస్తుంది. `docker-pulls` step Docker Hubలోని
  `diegosouzapw/omniroute` మరియు `cheaperinference/omniroute` pull countsను కలిపి, format చేసిన badgeను
  `docs/badges/docker-pulls.json`లో రాస్తుంది. `--check`లో ఈ step skip చేయబడుతుంది, మరియు
  Docker Hub అభ్యర్థన విఫలమైనా refresh ఇప్పటికే ఉన్న badge ఫైల్ను అలాగే ఉంచి కొనసాగుతుంది.
- `docs/reference/derived-facts.json` అనేది చివరి refresh ఉపయోగించిన facts యొక్క snapshot. దీన్ని refresh మాత్రమే రాస్తుంది. README SVG generators దీన్ని చదువుతాయి, మరియు PR-time unit tests committed docs మరియు generated filesను live codeతో కాకుండా — దీనితో పోల్చుతాయి. suiteలోని ఏకైక live comparison `tests/unit/check-docs-counts-sync.test.ts`లోని "release refresh closes the cycle": live factsతో refresh యొక్క rewrite planను memoryలో వర్తింపజేసినప్పుడు అది report చేయని STRICT drift ఏదీ మిగలదు, మరియు మళ్లీ planning చేసినప్పుడు ఏ మార్పూ ఉండదు.

స్థానికంగా పునరుత్పత్తి చేయడానికి (local run డిఫాల్ట్గా `release`కు ఉంటుంది):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR దేనిపై తీర్పు ఇవ్వబడుతుందో అది
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release ఏమి rewrite చేస్తుందో అది
```

resolve చేయగల base లేకపోతే (`BASE_SHA`/`BASE_REF` లేవు, స్థానిక `origin/release/v<version>` లేదు), local
`pr` run warningను ప్రింట్ చేసి, fail కావడానికి బదులుగా diffను skip చేస్తుంది.

### జాబ్: `i18n-ui-coverage`

| స్క్రిప్ట్                         | ధృవీకరించేది                                                                                                                                                                                            | నిరోధకం                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check-ui-keys-coverage` (ఇన్లైన్) | UI i18n కీ కవరేజ్ ≥ 65%                                                                                                                                                                                 | అవును (రెండు మోడ్లు)          |
| `check:ui-icu`                     | ప్రతి UI కేటలాగ్లోని ప్రతి సందేశం `IntlMessageFormat`తో కంపైల్ అవుతుంది                                                                                                                                 | అవును (రెండు మోడ్లు)          |
| `check-ui-value-drift` (ఇన్లైన్)   | తిరిగి రాయబడిన ఇంగ్లీష్ **విలువ** వెనుక పాత అనువాదాన్ని మిగలనివ్వదు                                                                                                                                     | అవును (రిలీజ్ మోడ్లో మాత్రమే) |
| `check-new-key-coverage` (ఇన్లైన్) | ఒక **కొత్త** ఇంగ్లీష్ కీ ప్రతి లోకేల్లో అనువదించబడుతుంది — `__MISSING__:` మార్కర్ తిరస్కరించబడుతుంది                                                                                                    | అవును (రిలీజ్ మోడ్లో మాత్రమే) |
| `check-key-completeness` (ఇన్లైన్) | ప్రతి UI కేటలాగ్ (మరియు, `--catalog=cli`తో, ప్రతి CLI కేటలాగ్) తన `en.json`లోని కీ సముదాయాన్నే ఖచ్చితంగా కలిగి ఉంటుంది; `pr` మోడ్లో, PR మార్చిన ప్రతి కేటలాగ్ను merge base వద్ద తనతోనే పోల్చి చూస్తుంది | అవును (రెండు మోడ్లు)          |
| `check-translation-ratio`          | ప్రతి లోకేల్కు వాస్తవ-అనువాద నిష్పత్తి (ఇంగ్లీష్తో ఒకేలా ఉండేవి / ప్లేస్హోల్డర్ / మిస్సింగ్ ఎంట్రీలు allowlist వెలుపల ఉండాలి) `config/quality/i18n-translation-baseline.json` + slackను మించకూడదు       | అవును (రిలీజ్ మోడ్లో మాత్రమే) |

`fetch-depth: 0` అవసరం — value-drift gate `en.json`ను merge baseతో పోలుస్తుంది.

**రెండు మోడ్లు (2026-11-13 నుండి).** ఒక ఫీచర్ PR `en.json`లో (మరియు
`bin/cli/locales/en.json`లో) కీలను జోడిస్తుంది లేదా తిరిగి రాస్తుంది, ఇతర లోకేల్ను తాకదు;
`check:pr-derived-paths` (`pr-test-policy` job, `config/quality/derived-paths/translation.json`
family) అలా చేసే ఫీచర్ PRను విఫలమయ్యేలా చేస్తుంది. ఇతర లోకేల్లు ప్రతి రిలీజ్కు ఒకసారి
`release:refresh-derived` ద్వారా పూర్తవుతాయి. ఇది
`scripts/i18n/sync-ui-keys.mjs`లోని `syncUiKeys()`ను పిలుస్తుంది (మిస్సింగ్ కీలను జోడించడం,
తొలగించిన వాటిని తొలగించడం, తిరిగి రాయబడిన ఇంగ్లీష్కు చెందిన అనువాదాలను
`rewrittenSinceRef`తో గుర్తించడం, అనువదించడం), లేదా అనువాద తరంగం ద్వారా పూర్తవుతాయి.
గేట్లు మోడ్ను `scripts/check/lib/gateMode.mjs` నుండి చదువుతాయి: `pr` మోడ్లో (ఫీచర్ PRలు,
`merge_group`, `omni-queue/**`) పై పేర్కొన్న రిలీజ్-మోడ్ గేట్లు `SKIP reason=pr-mode`ను ముద్రించి
0తో నిష్క్రమిస్తాయి; `release` మోడ్లో (రిలీజ్ PR, `main`కు pushలు, `workflow_dispatch`, స్థానిక
రన్లు) అవి మునుపటిలాగే కఠినంగా ఉంటాయి. రిలీజ్ PRలో diff-aware గేట్లకు
`BASE_REF=origin/main` లభిస్తుంది, కాబట్టి ఆ cycle జోడించిన లేదా తిరిగి రాసిన ప్రతి కీని అవి
తీర్పు చేస్తాయి. `--mode=pr`తో ఫీచర్-PR తీర్పును స్థానికంగా ప్రివ్యూ చేయండి.

`pr` మోడ్లో కూడా locale కేటలాగ్లను మార్చే PR (అనువాద తరంగం, రిలీజ్ refresh,
అనువాద-మాత్రమే పరిష్కారం) స్కిప్ చేయబడదు: `check-key-completeness` మార్చిన ప్రతి కేటలాగ్ను
merge base వద్ద ఉన్న అదే కేటలాగ్తో పోల్చి చూస్తుంది (`scripts/i18n/lib/touched-catalogs.mjs`).
కేటలాగ్ కోల్పోయిన కీ, `en.json`లో లేని కీ, వాస్తవ అనువాదం `__MISSING__:` మార్కర్గా లేదా
ఇంగ్లీష్ టెక్స్ట్గా మారడం, లేదా PR తాకని ఇంగ్లీష్ స్ట్రింగ్లోని placeholders/tagsను ఇకపై
interpolate చేయలేని విలువ — వీటిలో ఏదైనా ఉంటే విఫలమవుతుంది. PRలో కొత్తగా వచ్చిన కేటలాగ్
మొత్తం `en.json` కీ సముదాయాన్ని కలిగి ఉండాలి. PR తాకిన కేటలాగ్లకు ratio మరియు CLI-parity
గేట్లు చూసే అంశాలకు ఇది సరిపోతుంది.

Locale-parity యూనిట్ పరీక్షలు (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` ద్వారా అదే మోడ్లను అనుసరిస్తాయి:
`pr` మోడ్లో అవి key-parity assertionsను స్కిప్ చేసి, merge base నుండి ఇంగ్లీష్ మారిన కీలకు
placeholder parityని release refreshకు వదిలేస్తాయి (unit-test job checkout shallowగా ఉండి
దాన్ని చదవలేనప్పుడు ప్రతి కీకి). ఆ helper మాత్రమే అనుమతించబడిన mode-conditional skip:
`check:test-masking` `.skip(` మరియు `{ skip: true }`లను లెక్కిస్తుంది, కానీ అది తిరిగి ఇచ్చే
computed `{ skip: "<reason>" }`ను లెక్కించదు. అందువల్ల `tests/unit/locale-parity-mode.test.ts`
దాన్ని ఉపయోగించడానికి అనుమతించబడిన పరీక్షల జాబితాను స్థిరపరుస్తుంది — ఒకదాన్ని జోడించడం ఆ
జాబితాకు సమీక్షించబడిన సవరణ అవుతుంది.

#### `check-ui-value-drift` — పాత అనువాదాల గేట్

ఇతర గేట్లు నిర్మాణాత్మకంగా గుర్తించలేని ఒక i18n regressionను ఇది పట్టుకుంటుంది: ఇంగ్లీష్ విలువ
తిరిగి రాయబడినప్పుడు, మునుపటి ఇంగ్లీష్ ఆధారంగా రూపొందిన అనువాదాలు వెనుకబడిపోతాయి. దాంతో
ఇంగ్లీషేతర వినియోగదారులు నమ్మకంగా అనిపించే, కానీ ఇప్పుడు తప్పైన కాపీని చదువుతూనే ఉంటారు.

ఇది వాస్తవంగా విడుదలైంది. Antigravity login helper వచ్చినప్పుడు
`oauthModal.googleOAuthWarning` తిరిగి రాయబడింది (#5203); **43 లో 39 లోకేల్లు**
ఆపరేటర్లకు "పూర్తి URLను కాపీ చేసి క్రింద పేస్ట్ చేయండి" అని చెప్పే టెక్స్ట్నే ఉంచాయి —
ఆ provider కోసం పూర్తి చేయలేని flow ఇది. #8463 వరకు ఇది గుర్తించబడలేదు, కారణాలు:

- `sync-ui-keys` **లేని** కీలను మాత్రమే backfill చేస్తుంది, ఎప్పుడూ **పాతబడిన** కీలను కాదు;
- `check-ui-keys-coverage` కీ _ఉనికిని_ లెక్కిస్తుంది, కాబట్టి పాత అనువాదం coveredగా స్కోర్ అవుతుంది;
- `check-translation-drift` `docs/i18n/<locale>/**.md` documentation mirrorsను ట్రాక్ చేస్తుంది —
  ఇది `src/i18n/messages/*.json`ను ఎప్పుడూ చదవదు. ఇది `docs-sync-strict` jobలో నడుస్తుంది:
  PRలలో advisoryగా, push మరియు nightlyలో strictగా; అనువాద తరంగం mirrorsను refresh చేస్తుంది,
  feature PRను కాదు.

**Diff-aware, baseline ఆధారితం కాదు.** ఇది merge baseలోని `en.json`ను working treeతో పోలుస్తుంది; English విలువ మారిన ప్రతి key కోసం, ఇంకా మార్చని translationను కలిగి ఉన్న locale staleగా పరిగణించబడుతుంది. ఇది ఉద్దేశపూర్వకంగా **ముందే ఉన్న బకాయిని నిలిపివేస్తుంది** — పాత English ఏది ఆధారంగా long-standing translation వచ్చిందో diff వెల్లడించలేను, కాబట్టి gate ప్రస్తుత మార్పు తాకిన అంశాలను మాత్రమే అంచనా వేస్తుంది. ప్రత్యామ్నాయం (ప్రతి keyకు hash baseline) కోసం సుమారు 600 KB పరిమాణం గల generated file అవసరం — ఇది ఇప్పటికే ఉన్న అతిపెద్ద baseline కంటే 3× ఎక్కువ — మరియు ప్రతి i18n PRలో మార్పులు వస్తాయి.

దీన్ని సంతృప్తి పరచడానికి రెండు మార్గాలు ఉన్నాయి:

1. ప్రభావిత translationsను నవీకరించండి, లేదా
2. వాటిని `__MISSING__:<new english>`గా సెట్ చేయండి — runtime అప్పుడు సరిచేసిన Englishను అందిస్తుంది
   (`src/i18n/request.ts::deepMergeFallback`, #7258), మరియు ఆ key translation కోసం queueలో చేరుతుంది.

String యొక్క **అర్థం** మారితే, **keyను rename చేయడాన్ని** ప్రాధాన్యంగా ఎంచుకోండి: కొత్త key stale translationను వారసత్వంగా పొందదు. #8463లో ఇదే నమూనాను ఉపయోగించారు.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Base catalog చదవలేనప్పుడు (base ref లేని shallow clone) `SKIP reason=base-unresolved`తో 0ని exit చేస్తుంది; ఇది `check-openapi-breaking`ను అనుసరిస్తుంది. Release modeలో మాత్రమే: feature PR Englishను rewrite చేసి అక్కడే ఆగిపోతుంది; release refresh అది వెనుక వదిలిన translationsను గుర్తిస్తుంది
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, అదే `findStaleTranslations`).

### Job: `i18n`

పూర్తి i18n validation matrix (ప్రతి localeకు ఒక job). మొత్తం job advisory మాత్రమే.

| Script                          | Validates                               | Blocking                                              |
| ------------------------------- | --------------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | ప్రతి localeలో translation completeness | **Advisory** (మొత్తం jobపై `continue-on-error: true`) |

### Job: `pr-test-policy`

Pull requestలపై మాత్రమే అమలవుతుంది.

| Script                 | Validates                                                                                                                                                   | Blocking |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, లేదా `bin/`లో production codeను మార్చే PRలు testsను చేర్చాలి లేదా నవీకరించాలి (Hard Rule #8)                              | అవును    |
| `check:test-masking`   | మార్చిన test files net assert countను తగ్గించవు లేదా `assert.ok(true)` tautologiesను చేర్చవు                                                                | అవును    |
| `check:pr-evidence`    | మార్పుకు సంబంధించిన test/VPS evidenceను PR bodyలో పేర్కొంటుంది (PR proseను grep చేయడం ద్వారా Hard Rule #18ను mechanize చేస్తుంది — fragile, Backlog చూడండి) | అవును    |

### Job: `test-vitest`

`build` తర్వాత అమలవుతుంది. విఫలమైతే mergeను నిరోధిస్తుంది.

| Suite            | Validates                                                | Blocking                                                                                                               |
| ---------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | అవును                                                                                                                  |
| `test:vitest:ui` | UI component tests — vitest runner                       | **Blocking** — ముందే ఉన్న failures `vitest.config.ts`లో స్పష్టంగా మినహాయించబడ్డాయి; కొత్త failures jobను విఫలపరుస్తాయి |

### Job: `test-doc-pinned`

Documents లేదా message catalogsను మార్చే code లేని pull requestపై అమలవుతుంది
(`code != 'true'` మరియు `docs == 'true'` లేదా `i18n == 'true'`). విఫలమైతే mergeను నిరోధిస్తుంది
(`pr-without-code` admission condition, ఇది job యొక్క `if`ను అనుసరిస్తుంది).

ఇలాంటి PR unit, Vitest మరియు integration jobsను skip చేస్తుంది, కానీ కొన్ని tests document లేదా
catalogను fileగా చదువుతాయి (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 వరకు అవి omni-queue batchలో మాత్రమే అమలయ్యేవి; అక్కడ ఒక
docs PRలోని విఫలమైన test మొత్తం batchను redగా మార్చేది.

| Script                                        | Does                                                                                                                                               |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | మార్చిన document లేదా catalogను, లేదా దాన్ని కలిగి ఉన్న directoryని పేర్కొనే tracked test filesను జాబితా చేస్తుంది                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` నుంచి చదివిన `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` మరియు `test:vitest:ui` commandsతో ఆ జాబితాను అమలు చేస్తుంది |

మార్చిన filesను pull request యొక్క merge commit నుంచి, mergeకు వ్యతిరేకంగా first parentతో
(`git diff --name-only --no-renames HEAD^1 HEAD`) చదువుతుంది: base tipపై PR మార్చే అంశాలు, rename యొక్క రెండు pathsతో సహా. Job event SHAకు పేరు పెట్టదు, ఏదీ fetch చేయదు, మరియు checkout two-parent merge కాకపోతే విఫలమవుతుంది.

ఒక test fileను path literal ద్వారా, import ద్వారా (relativeగా లేదా `@/` మరియు
`@omniroute/open-sse/` aliases ద్వారా), లేదా interpolationతో కూడిన template ద్వారా పేర్కొంటుంది; templateలోని static directory కూడా లెక్కించబడుతుంది (`docs/i18n/${locale}/...` అంటే `docs/i18n`). Helpersలో ఒక స్థాయి వరకు అనుసరిస్తుంది: మార్చిన fileను పేర్కొనే `tests/` లేదా `scripts/` కింద ఉన్న non-test moduleను import చేసే లేదా దాని pathను పేర్కొనే ప్రతి testను pin చేస్తుంది. Selection testను అమలు చేసే వైపే తప్పు చేసే విధంగా రూపొందించబడింది. ఈ jobలోని ఏ suite కూడా collect చేయని file (e2e spec, sub-package test) job summaryలో జాబితా చేయబడుతుంది, కానీ అమలు చేయబడదు.

ఖాళీ ఎంపిక ఏ ఇన్స్టాలేషన్కి ముందే జాబ్ను ముగిస్తుంది. డిఫ్లో కోడ్ ఉన్నప్పుడు జాబ్ దాన్ని దాటవేస్తుంది: యూనిట్, Vitest మరియు ఇంటిగ్రేషన్ జాబ్లు ప్రతి టెస్ట్ను అమలు చేస్తాయి.

ఎంపిక ఇప్పటికీ చూడలేనివి, అందువల్ల బ్యాచ్లో మాత్రమే అమలయ్యేవి:

- రెండు లేదా అంతకంటే ఎక్కువ సహాయక మాడ్యూళ్ల ద్వారా చేరుకునే డాక్యుమెంట్ (సహాయకుడి సహాయకుడు);
- టెస్ట్ స్క్రిప్ట్ మార్గాన్ని లిటరల్గా పేర్కొనకుండా స్పాన్ చేసే స్క్రిప్ట్ చదివే డాక్యుమెంట్, లేదా టెస్ట్ దిగుమతి చేసే `src/` లేదా `open-sse/` కింద ఉన్న మాడ్యూల్.

### రాత్రివేళ వర్క్ఫ్లోలు (షెడ్యూల్ చేయబడినవి, సలహా మాత్రమే)

ఇవి క్రాన్ షెడ్యూల్లో (మరియు `workflow_dispatch`) అమలవుతాయి, PRలపై ఎప్పుడూ అమలు కావు. ఇవన్నీ సలహా మాత్రమే.

| వర్క్ఫ్లో              | ధృవీకరించేది                                                                                                                                                             | బ్లాకింగ్        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `nightly-property`     | యాదృచ్ఛిక సీడ్ + అధిక రన్ కౌంట్తో fast-check ప్రాపర్టీ టెస్ట్లు                                                                                                          | **సలహా మాత్రమే** |
| `nightly-resilience`   | హీప్-గ్రోత్ గేట్, చావోస్ ఫాల్ట్-ఇంజెక్షన్, k6 లోడ్/సోక్                                                                                                                  | **సలహా మాత్రమే** |
| `nightly-llm-security` | promptfoo ఇంజెక్షన్ గార్డ్ (బ్లాక్ మోడ్) + garak ప్రోబులు (ప్రొవైడర్ సీక్రెట్ లేకపోతే దాటవేయబడతాయి)                                                                      | **సలహా మాత్రమే** |
| `nightly-schemathesis` | లైవ్ OmniRouteకు వ్యతిరేకంగా `docs/openapi.yaml` ఉపయోగించి OpenAPI కాంట్రాక్ట్ ఫజింగ్ (schemathesis) — స్పెక్ ఉల్లంఘనలు / హ్యాండిల్ చేయని 500లను బయటపెడుతుంది (దశ 8 B.4) | **సలహా మాత్రమే** |
| `nightly-mutation`     | వేగవంతమైన యూనిట్ లేన్పై Stryker మ్యూటేషన్-టెస్టింగ్ స్కోర్ — బతికిపోయిన మ్యూటెంట్లు బలహీనమైన అసర్ట్లను బయటపెడతాయి                                                        | **సలహా మాత్రమే** |
| `nightly-compat`       | మద్దతు ఉన్న `engines.node` పరిధులలో Node ఇంజిన్ అనుకూలత మ్యాట్రిక్స్                                                                                                     | **సలహా మాత్రమే** |

పర్ఫార్మెన్స్ బేస్లైన్లు (హీప్, TTFB, బిల్డ్ సమయం) నమోదు చేయబడతాయి, గేట్ చేయబడవు: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) చూడండి.

---

## వేగం దశ (2026-08-30 → v4.0 LTS): ప్రతి బేస్లైన్ 20% వదులుతుంది

యజమాని నిర్ణయం (2026-08-30): v4.0 మాడ్యులరైజేషన్ వరకు, డెట్ లైన్ను పట్టుకోవడం కంటే షిప్పింగ్ వేగం ముఖ్యం. ప్రతి** సంఖ్యాపరమైన** ఒక ఆడిటబుల్ పాస్లో రాట్చెట్ బేస్లైన్ 20% వదులైంది మరియు దశ `config/quality/quality-baseline.json` లో ప్రకటించబడింది:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| ఏమి మారింది                                                                                                                                                                                     | ఎక్కడ                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — లోయర్-ఈజ్-బెటర్ కౌంట్స్ × 1.2, హైయర్-ఈజ్-బెటర్ శాతాలు ÷ 1.2 (కవరేజ్ ఫ్లోర్ 60 ఉంచబడింది, `eslintErrors` 0, `eslintWarnings` 0 → స్తంభింపచేసిన సప్రెషన్ కౌంట్లో 20% ఉంటుంది) | `quality-baseline.json` (`_relax_velocity_2026_08_30` గమనిక → తర్వాత ప్రతి ముందు జాబితా చేస్తుంది)     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, ప్రతి `frozen[*]` / `testFrozen[*]` లైన్ క్యాప్ × 1.2                                                                                                                         | `file-size-baseline.json`                                                                              |
| ప్రతి ఫైల్ / ప్రతి-TS-కోడ్ గణనలు × 1.2                                                                                                                                                          | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `_policy.requireTighten === false` అయితే`--require-tighten` సలహా అవుతుంది                                                                                                                       | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| రాత్రిపూట `bank-ratchet-shrinks` పాజ్లు (ఇది కొలిచిన సంకోచాన్ని బ్యాంక్ చేస్తుంది మరియు హెడ్రూమ్ను రద్దు చేస్తుంది)                                                                             | `.github/workflows/nightly-release-green.yml`                                                          |

అనుమతి జాబితాలు (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …)** కాదు** బడ్జెట్లు మరియు తాకబడలేదు. Pass/fail పాలసీ గేట్లు (రహస్యాలు, SQL నియమాలు, docs/env ఒప్పందం, i18n పారిటీ, యూనిట్ పరీక్షలు) మారవు — ఎరుపు పరీక్ష ఇప్పటికీ ఎరుపు పరీక్ష.

**టూలింగ్**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ఒక-షాట్ సడలింపు (`scripts/quality/relax-baselines.mjs`); ఒకే నోట్తో రెండుసార్లు నడపడానికి నిరాకరిస్తుంది.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ప్రతి సంఖ్యా గేట్ను CI చేసే విధంగా కొలుస్తుంది మరియు ఒక్కో గేట్ (`scripts/quality/baseline-headroom.mjs`)కి మిగిలిన హెడ్రూమ్ను ప్రింట్ చేస్తుంది. రాత్రిపూట జరిగే `baseline-headroom` జాబ్ వర్క్ఫ్లో రన్ సారాంశంలో పట్టికను ప్రచురిస్తుంది మరియు దాని JSON/Markdown నివేదికను `baseline-headroom-<run_id>` వలె అప్లోడ్ చేస్తుంది, 90 రోజుల పాటు ఉంచబడుతుంది. హెచ్చరిక మరియు క్లిష్టమైన అడ్డు వరుసలు గేట్లను వాటి టోపీలో 10% లోపల లేదా ఇప్పటికే దాని పైన గుర్తిస్తాయి. వినియోగించబడుతున్న బడ్జెట్లకు ముందస్తు హెచ్చరికగా ఈ నివేదికలను సమీక్షించండి; ఉల్లంఘించిన గేట్ యొక్క `_rebaseline_*` గమనికలను తనిఖీ చేయండి. ఉద్యోగం ఇకపై శాశ్వత సమస్యను సృష్టించదు లేదా నవీకరించదు; #12149 మునుపటి నివేదిక చరిత్రను భద్రపరుస్తుంది.

**2026-08-30 నుండి కొత్త-కోడ్ మోడ్ (క్లీన్-యూ-కోడ్) —, PR ఫాస్ట్-పాత్ మాత్రమే**

`pull_request` ఈవెంట్లలో `quality.yml` `--base-ref <PR base SHA>` నుండి `check:file-size`, `check:complexity-ratchets` మరియు `check:dead-code` వెళుతుంది. `check:complexity-ratchets` మరియు `check:dead-code` కోసం గేట్ HEAD మెర్జ్-బేస్తో పోలుస్తుంది** PR తాకిన ఫైల్లకు పరిమితం చేయబడింది** (`scripts/check/newCodeMode.mjs`: మెర్జ్-బేస్ త్రోఅవే `git worktree` లో మెటీరియలైజ్ చేయబడింది, ESLint/knip అక్కడ అమలు చేయబడుతుంది మరియు HEAD పై, ప్రతి ఫైల్ గణనలు భిన్నంగా ఉంటాయి):

- **అడ్డుకోవడం** — PR అది మార్చబడిన ఫైల్లలో cyclomatic/cognitive ఉల్లంఘనలు లేదా చనిపోయిన ఎగుమతులను జోడించింది (లాగ్లో`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **సలహా** — గ్లోబల్ టోటల్ vs. ఘనీభవించిన బేస్లైన్. ఇన్హెరిటెడ్ డ్రిఫ్ట్ ఎప్పుడూ అమాయకమైన PR ఎర్రగా మార్చదు; విడుదల సయోధ్య వద్ద డ్రిఫ్ట్ మళ్లీ స్తంభింపజేయబడుతుంది మరియు హెడ్రూమ్ జాబ్ ద్వారా వీక్షించబడుతుంది.

`check:file-size` దాని స్వంత నిబంధనలపై (`scripts/check/check-file-size.mjs`, #8522) బేస్ రెఫ్ని ఉపయోగిస్తుంది: ఇది చెట్టులోని ప్రతి మూలాధారం మరియు పరీక్ష ఫైల్ను తనిఖీ చేస్తుంది, `git show` తో PR బేస్ వద్ద ప్రతి ఒక్కరి లైన్ కౌంట్ను రీడ్ చేస్తుంది మరియు ఫైల్ దాని బేస్లైన్ సీలింగ్ను దాటి పెరిగినప్పుడు మాత్రమే విఫలమవుతుంది (`frozen` `testCap` `testFrozen`, లేదా బేస్ లైన్ వెలుపల `cap` పరిమాణానికి) ఇప్పటికే స్థావరంలో కూరుకుపోయిన ఫైల్ కాబట్టి అమాయకమైన PR ఎప్పటికీ ఎర్రగా మార్చదు.

`check:boundary:ratchet` దాని సింగిల్ నంబర్కి (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) అదే నియమాన్ని వర్తింపజేస్తుంది: PR ఈవెంట్లలో `quality.yml` ఫాస్ట్-గేట్లు మరియు `ci.yml` లింట్ జాబ్ రెండూ PR బేస్ SHA దాటుతాయి, బేస్ కమిట్ అనేది `git archive` ఎగుమతి నుండి కొలవబడుతుంది మరియు PR దాని `open-sse → src` గణన పెద్ద `metrics.boundaryOpenSseToSrc` గణనను మించినప్పుడు మాత్రమే విఫలమవుతుంది. సీలింగ్ పైన బేస్ డ్రిఫ్ట్ నివేదించబడింది (`base drift herdado`) కానీ ఎప్పుడూ ఒక అమాయక PR ఎరుపు కాదు ; పుష్ → మెయిన్ సంపూర్ణ సీలింగ్ను ఉంచుతుంది మరియు పరిష్కరించలేని బేస్ SHA హెచ్చరికతో దానికి తిరిగి వస్తుంది. సాపేక్ష వైఫల్యంపై, గేట్ తీర్పుకు ముందు బేస్ నుండి `[boundary] new edge: <from> → <to>` గా లేని పది దిగుమతి అంచులను జాబితా చేస్తుంది మరియు ఎన్ని విస్మరించబడిందో నివేదిస్తుంది. GitHub చర్యలలో, ప్రతి లిస్టెడ్ ఎడ్జ్ కూడా ఎర్రర్ ఉల్లేఖనాన్ని ఉత్పత్తి చేస్తుంది, దాని మార్గం 200-అక్షరాల ప్రదర్శన పరిమితిలో సరిపోయేటప్పుడు మరియు లెగసీ `##[` వర్క్ఫ్లో-కమాండ్ మార్కర్ను కలిగి లేనప్పుడు దిగుమతి చేసే ఫైల్కి లింక్ చేయబడుతుంది.

ఓమ్ని-క్యూ అభ్యర్థి ( `omni-queue/**` కి పుష్, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) చూడండి) పుల్ అభ్యర్థన వలె అదే ట్రీట్మెంట్ను పొందుతుంది: రెండు వర్క్ఫ్లోలు అభ్యర్థి ఆధారాన్ని (`needs.changes.outputs.candidateBase`) `--base-ref` గా పాస్ చేస్తాయి మరియు `check:ts7-diagnostics-ratchet` దానికి వ్యతిరేకంగా కూడా నడుస్తుంది. రెండు కొత్త-కోడ్ గేట్ల కోసం పోలిక ఆధారం SHA దానంతట అదే, టాప్ విలీనం యొక్క మొదటి పేరెంట్ కాదు, కాబట్టి బ్యాచ్ యొక్క ప్రతి పుల్ అభ్యర్థన నిర్ణయించబడుతుంది.

`workflow_dispatch` పరుగులు, విడుదల-గ్రీన్ స్వీప్ మరియు రాత్రిపూట హెడ్రూమ్ జాబ్కు PR బేస్ లేదు మరియు సంపూర్ణ (గ్లోబల్) పోలికను ఉంచుతుంది. కవరేజ్, డూప్లికేషన్ మరియు టైప్-కవరేజ్ ప్రస్తుతం గ్లోబల్గా ఉంటాయి (వారి సాధనాలు చౌకగా ఒక్కో ఫైల్ను ఉత్పత్తి చేయవు) అదే చికిత్స కోసం — అభ్యర్థులు.

**v4.0 వద్ద దశను మూసివేయడం (LTS = మునుపటి కంటే కఠినంగా ఉంటుంది, "సాధారణ స్థితికి" కాదు)**

1. స్వచ్ఛమైన `release/v4.0.0` చిట్కాపై: రికార్డ్ కోసం `npm run quality:headroom --json`, ఆపై `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, ప్రతి టైప్చెక్ గేట్ యొక్క `--update` — ప్రతి బేస్లైన్ కొలిచిన విలువకు పడిపోతుంది.
2. `quality-baseline.json` నుండి `_policy` తొలగించండి (రీ-ఆర్మ్స్ `--require-tighten` మరియు రాత్రిపూట బ్యాంకింగ్), `check-openapi-coverage.mjs` లో `THRESHOLD = 36` (లేదా అంతకంటే ఎక్కువ) పునరుద్ధరించండి.
3. మాడ్యులరైజేషన్ చెల్లించిన చోట కొలవబడినదాని కంటే బిగించండి: ఫైల్-సైజ్ `cap` తిరిగి 1000 (లేదా 800), కవరేజ్ అంతస్తులు + 5, మాడ్యులరైజ్డ్ ప్యాకేజీల కోసం డెడ్ ఎగుమతులు 0.

## Ratchet బేస్లైన్ (`quality-baseline.json`)

Ratchet ఇంజిన్ (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` ను చదివి,
తాజాగా సేకరించిన `quality-metrics.json` తో పోలుస్తుంది. ఏదైనా మెట్రిక్ దాని epsilon కంటే
ఎక్కువగా దిగజారితే బిల్డ్ విఫలమవుతుంది. `ci.yml` లో ఇంజిన్ బేస్లైన్లోని వేరువేరు
స్లైస్లపై రెండుసార్లు నడుస్తుంది: `test-coverage` లో `--only coverage.`, మరియు
`quality-gate` లో `--except coverage.` (చూడండి
[కవరేజ్ ratchet `test-coverage` లో నడుస్తుంది](#the-coverage-ratchet-runs-in-test-coverage)).

ప్రస్తుతం ట్రాక్ చేస్తున్న మెట్రిక్లు:

| మెట్రిక్              | దిశ    | అర్థం                            |
| --------------------- | ------ | -------------------------------- |
| `eslintWarnings`      | `down` | ESLint హెచ్చరికల సంఖ్య పెరగకూడదు |
| `coverage.statements` | `up`   | స్టేట్మెంట్ కవరేజ్ తగ్గకూడదు     |
| `coverage.lines`      | `up`   | లైన్ కవరేజ్ తగ్గకూడదు            |
| `coverage.functions`  | `up`   | ఫంక్షన్ కవరేజ్ తగ్గకూడదు         |
| `coverage.branches`   | `up`   | బ్రాంచ్ కవరేజ్ తగ్గకూడదు         |

నిజమైన మెరుగుదల తర్వాత బేస్లైన్ను నవీకరించడానికి:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` ఫ్లాగ్ ప్రస్తుతం కొలిచిన విలువలను `quality-baseline.json` లోకి రాస్తుంది.
మెరుగుదలను నమోదు చేయడం release/nightly పనికి సంబంధించినది, ఫీచర్ PRకు కాదు:
`--require-tighten` (దశ 6A.5) నమోదు చేయని మెరుగుదలను release మోడ్లో మాత్రమే విఫలమయ్యేలా
చేస్తుంది (push, schedule, release PR, స్థానిక runs). ఫీచర్ PRలో (`pr` gate mode) అది
మెరుగుదలను సమాచారంగా చూపించి విజయవంతమవుతుంది; regression రెండు మోడ్లలోనూ విఫలమవుతుంది.
velocity దశలో ఇది అన్ని చోట్ల advisory మాత్రమే
(`_policy.requireTighten: false`). చూడండి
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: రిఫ్రెష్ వ్యవధి మరియు మాన్యువల్ ట్రిగ్గర్

**పరిధి.** Pull request పై (`ci.yml` → `quality-gate` మరియు `quality.yml` → `lint-guard` లో
`CODEQL_RATCHET_SCOPE: auto`) gate, PR ప్రవేశపెట్టిన వాటిని నిర్ణయిస్తుంది: PR యొక్క స్వంత
విశ్లేషణలో (`refs/pull/N/head`, head commit వద్ద) తెరిచి ఉన్న, base branchలో తెరిచి లేని
CodeQL alerts. PR కనీసం ఒక alertను ప్రవేశపెట్టినప్పుడు మాత్రమే ఇది విఫలమవుతుంది మరియు base
countకు ప్రవేశపెట్టిన alertsను కలిపిన సంఖ్య `metrics.codeqlAlerts.value` ను మించినప్పుడు
విఫలమవుతుంది. Head యొక్క analysis కోసం ఇది గరిష్ఠంగా
`CODEQL_RATCHET_WAIT_SECONDS` (రెండు workflowsలో 900; `--wait` దీనిపై ప్రాధాన్యత పొందుతుంది)
వరకు వేచి, ప్రతి 60 సెకన్లకు polling చేస్తుంది. 5xx లోపాన్ని ఒకసారి మళ్లీ ప్రయత్నిస్తుంది.
Analysis లేకపోయినా లేదా మరో API లోపం వచ్చినా, ఇది క్రింద తెలిపిన release scopeకు fallback
అయి, logలో ఆ విషయాన్ని చెబుతుంది. Base ఇప్పటికే ceiling కంటే ఎక్కువగా ఉన్నప్పుడు, PR scope
PR checkలో `::warning` annotation ("release over the CodeQL ceiling: N > M") ను చూపిస్తుంది,
కానీ PRను విఫలపరచదు. `node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` తో
PR verdictను స్థానికంగా పునరుత్పత్తి చేయండి.

**Release scope ఎక్కడ block చేస్తుంది.** Release scope default branchలోని తెరిచి ఉన్న alertsను
ceilingతో పోలుస్తుంది. ఇది `main` కు చేసే pushesపై మాత్రమే block చేస్తుంది: `ci.yml` మరియు
`quality.yml` pushపై `main` మరియు `omni-queue/**` కోసం మాత్రమే నడుస్తాయి, omni-queue candidateపై
step `continue-on-error`గా ఉంటుంది, మరియు Release-Green దాన్ని DRIFT itemగా నమోదు చేస్తుంది;
ఇది ఎప్పుడూ base-redను తెరవదు. కాబట్టి `main` కు ముందు, ceiling కంటే ఎక్కువగా ఉన్న release
ఏదీ block చేయదు: 5 వద్ద ఉన్న baseకు ఒక్కొక్కటి చొప్పున alertను జోడించే రెండు PRలు రెండూ
విజయవంతమవుతాయి, మరియు release ఎటువంటి red check లేకుండా 7కు చేరుతుంది; తర్వాతి PRలపై
`::warning` మాత్రమే కనిపిస్తుంది. Opt-in `validate-release-green.mjs --codeql-hard`
(డిఫాల్ట్గా off; owner నిర్ణయం) ceiling కంటే ఎక్కువగా కొలిచిన countను HARDగా చేస్తుంది,
దీంతో mergesను నిలిపివేసే base-red issue తెరుచుకుంటుంది. Skipped measurement DRIFTగానే
ఉంటుంది. దీన్ని `nightly-release-green.yml`లో ఆన్ చేయాలంటే validation stepలో
`security-events: read` మరియు `GH_TOKEN` కూడా అవసరం. అవి లేకపోతే ratchet skip అయి, item
"not measured" అని నివేదిస్తుంది.

Release scope **ప్రతి PRకు కాకుండా, scheduleపై refresh అయ్యే repo stateను చదువుతుంది.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` అనేది
`state: configured`, `schedule: weekly` అని నివేదిస్తుంది: ఇది ప్రతి pushకు జరిగే analysis
కాదు, GitHub యొక్క default-setup scan. ఫలితం: alertsను FIX చేసే PR merge అయిన తర్వాత,
తదుపరి scheduled scan జరిగే వరకు release scope పాత, ఎక్కువ countనే చదువుతూనే ఉంటుంది.
Open PRలను PR scopeలో నిర్ణయిస్తారు, కాబట్టి పాత release count వాటిని ఇక red చేయదు.

**మాన్యువల్ refresh**: `gh workflow run codeql.yml --ref release/vX.Y.Z` analysisను మళ్లీ
నడిపి, కొన్ని నిమిషాల్లో alertsను తిరిగి ప్రచురిస్తుంది. ముందుగా `.github/workflows/codeql.yml`
ను చదవండి — దాని header ఇది **GitHub యొక్క "default setup"తో విభేదించడం వల్ల**
`workflow_dispatch`-only అని వివరిస్తుంది (`CodeQL analyses from advanced configurations cannot
be processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` triggersను పునరుద్ధరించడానికి ముందుగా **owner చర్య అవసరం**: Settings → Code security →
CodeQL: Default → Advanced. ఆ switch లేకుండా `schedule:` triggerను జోడించవద్దు — అది
విఫలమయ్యే runsను మాత్రమే సృష్టిస్తుంది.

**Count తగ్గిన తర్వాత బేస్లైన్ను బిగించండి** — `node scripts/check/check-codeql-ratchet.mjs
--update` కొత్తగా కొలిచిన countను `quality-baseline.json` →
`metrics.codeqlAlerts.value`లో రాస్తుంది; అందువల్ల ratchet regressionను పాత ceiling వరకు
నిశ్శబ్దంగా అనుమతించదు. పని చేసిన ఉదాహరణ (2026-09-02/03): PR #12502లో 7 నిజమైన alerts
పరిష్కరించబడ్డాయి (13 → 6 measured open); PR #12530 frozen baselineను సరిపోలేలా 11 → 6కు
బిగించింది; ఆ తర్వాత మిగిలిన 6 alertsను ప్రతి alertకు justificationతో dismiss చేసి 0 openకు
తగ్గించారు.

**Dismissals ఆపరేటర్ నిర్ణయం (Hard Rule #14)** — dismissal commentలో సాంకేతిక justificationను
నమోదు చేయకుండా CodeQL alertను ఎప్పుడూ dismiss చేయవద్దు: upstream-protocol అవసరానికి
`won't fix`, test fixtureకు `used in tests`, CodeQL గుర్తించలేని sanitizerకు `false positive`
(పూర్వ ఉదాహరణ: `docs/security/ERROR_SANITIZATION.md`).

---

## టెస్ట్ రీట్రై విధానం (WS5.4, v3.8.49)

రీట్రై ప్రతి రన్నర్కు వర్తిస్తుంది; ఎప్పుడూ గ్లోబల్ బ్లాంకెట్ కాదు — బ్లాంకెట్ రీట్రై నిజమైన రిగ్రెషన్లను కనిపించని ఫ్లేక్లుగా మారుస్తుంది:

| రన్నర్           | విధానం                                                                                                                                    | కారణం                                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CIలో మాత్రమే `retries: 2`, అలాగే `trace: on-first-retry`                                                                                  | బ్రౌజర్/నెట్వర్క్ టైమింగ్ నిజంగా నాన్డిటర్మినిస్టిక్గా ఉంటుంది; ట్రేస్తో కూడిన ఏదైనా రీట్రై ఫ్లేక్ను నిర్ధారించగల ఆర్టిఫ్యాక్ట్గా మారుస్తుంది |
| Vitest           | గ్లోబల్ రీట్రై లేదు. ఫ్లేకీ అని నిర్ధారించబడిన టెస్ట్కు స్పష్టమైన పర్-టెస్ట్ రీట్రై ఉంటుంది (డిఫ్లో కనిపిస్తుంది, PRలో సమీక్షించబడుతుంది) | క్వారంటైన్ జాబితా రిపోజిటరీలోనే ఉంటుంది, ఎప్పుడూ పారదర్శకంగా కానిదిగా ఉండదు                                                                   |
| node:test (unit) | ఎప్పుడూ రీట్రై లేదు                                                                                                                       | ఫ్లేకీ యూనిట్ టెస్ట్ టెస్ట్లోని బగ్ — దాన్ని సరిచేయాలి, మళ్లీ అమలు చేయకూడదు                                                                   |

ఫ్లేక్ టెలిమెట్రీ వచ్చిన తర్వాత (WS5.2/5.3) లక్ష్య SLOలు: ప్రతి టెస్ట్కు <1% ఫ్లేక్ రేట్
("ఇప్పుడే సరిచేయాలి" పరిమితి), ప్రతి పైప్లైన్కు ≥95% పాస్ రేట్. పరిశ్రమలోని సూచన విలువలు —
మన స్వంత కొలతల ఆధారంగా మళ్లీ క్రమాంకనం చేయాలి.

## రిలీజ్-స్థాయి రాచెట్ డ్రిఫ్ట్ (WS5.5, v3.8.49)

PURE రిలీజ్ టిప్పై రాచెట్ (ఫైల్ పరిమాణం, సంక్లిష్టత, eslint హెచ్చరికలు) రిగ్రెస్ అయినప్పుడు
— అంటే, మెర్జ్ల కలయిక దానిని రిగ్రెస్ చేసింది, కానీ ఏ ఒక్క PR తన స్వంత బ్రాంచ్పై ఆ
రిగ్రెషన్ను పునరుత్పత్తి చేయలేనప్పుడు — పరిష్కారం **రిలీజ్ కెప్టెన్దే; ఒక్కసారి, రిలీజ్
బ్రాంచ్పై**: ఎక్స్ట్రాక్షన్/రీఫ్యాక్టర్కు ప్రాధాన్యం ఇవ్వండి; డాక్యుమెంట్ చేసిన
సమర్థన ఎంట్రీతో మాత్రమే రీబేస్లైన్ చేయండి. కాంబినేషన్ డ్రిఫ్ట్ను కంట్రిబ్యూటర్ PRపై ఎప్పుడూ
మోపవద్దు, అలాగే ప్రతి PRకు రీబేస్లైన్ చేయవద్దు (అది నిజమైన రిగ్రెషన్లను దాచిపెడుతుంది). ముందుగా
తేడాను నిర్ధారించండి: మీ PR దానికి కారణమని భావించే ముందు ప్రోబ్ వర్క్ట్రీలో ప్యూర్ టిప్కు
వ్యతిరేకంగా రెడ్ను పునరుత్పత్తి చేయండి.

## రూపొందించిన ఫైళ్లు మరియు ఉత్పన్న బేస్లైన్లు (విడుదల సమయంలో వ్రాయబడతాయి)

ప్లాన్ 2026-11-13 ("ఉత్పన్న సంఖ్యలు మరియు పాఠ్యాలు విడుదల సమయంలో మాత్రమే పరిష్కరించబడతాయి"): ఒక ఫీచర్ PR
**మూలం** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, స్కిల్ కాటలాగ్, ఉచిత-టియర్ కాటలాగ్,
కొత్త e2e స్పెక్ — ను మారుస్తుంది. ఆ మూలం నుంచి లెక్కించబడే ఫైళ్లను ఇది మళ్లీ రూపొందించదు, అలాగే కొలిచిన
మెరుగుదలను బేస్లైన్లో నమోదు చేయదు. ఆ ఫైళ్లు ఒకసారి, విడుదల రీఫ్రెష్ (`release:refresh-derived`) ద్వారా లేదా
రాత్రి రీఫ్రెష్ PR ద్వారా తిరిగి వ్రాయబడతాయి. దీనికి ముందు, ప్రతి సోదర PR తనతో పాటు మళ్లీ రూపొందించిన కాపీని
తీసుకువచ్చి, తదుపరి mergeతో విభేదించేది (2026-11-13: తెరిచి ఉన్న 321 PRల్లో 30
`PROVIDER_REFERENCE.md`ను తిరిగి వ్రాశాయి, 26–28 README డయాగ్రామ్లను తిరిగి వ్రాశాయి).

**గార్డ్.** `check:pr-derived-paths` (`pr-test-policy` జాబ్) `config/quality/derived-paths/`లోని కుటుంబానికి
చెందిన ఫైల్ను మార్చే ఫీచర్ PRను విఫలమయ్యేలా చేస్తుంది:

| కుటుంబం     | ఫైళ్లు                                                                                                                                                                                                                                             | తిరిగి వ్రాసేది                                                                                                                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; రూపొందించిన పన్నెండు README SVGలు; `skills/*/references/**`; కస్టమ్ బ్లాక్ లేని `SKILL.md` ఫైళ్లు | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

రచయితలు (`release/v*`, `chore/derived-*`, మరియు బేస్లైన్ల కోసం `chore/bank-ratchet-*`) మినహాయించబడతారు;
అలాగే ఒక కుటుంబాన్ని మాత్రమే దాని సహచరాలతో పాటు మార్చే PR కూడా మినహాయించబడుతుంది (`generated` కోసం:
జనరేటర్ స్క్రిప్ట్లు, వాటి పరీక్షలు, ఏజెంట్-స్కిల్ ఇన్పుట్లు — `src/shared/constants/agentSkills.ts`, చేతితో
వ్రాసిన `skills/**` డాక్యుమెంటేషన్, `docs/openapi.yaml` — మరియు `changelog.d/**`), ఉదాహరణకు పునరుత్పత్తి చేసిన
SVGతో కూడిన హీరో లేఅవుట్ మార్పు, లేదా పునరుత్పత్తి చేసిన `SKILL.md` ఫైళ్లను చదివే పరీక్షతో కూడిన స్కిల్స్
సవరణ. చేతితో వ్రాసిన `<!-- skill:custom-start -->` బ్లాక్ ఉన్న `SKILL.md` కుటుంబంలో భాగం కాదు: దాని
కస్టమ్ బ్లాక్ను ఫీచర్కు సమీపంలోనే మార్చగలిగేలా ఉంచుతారు.

అనాథ శుభ్రపరిచే పనిని కూడా కుటుంబాల ఆధారంగా నిర్ణయించరు: merge baseలో ఆ మిర్రర్ ఉండి, PR యొక్క headలో
`<doc>` ఇక లేనప్పుడు, ఒక PR `docs/i18n/<locale>/<doc>`ను తొలగించవచ్చు; అలాగే `sources` నుంచి అలాంటి
డాక్యుమెంట్లను తొలగించడానికి మాత్రమే `.i18n-state.json`ను సవరించవచ్చు. గార్డ్ ఆ ఫైళ్లను
`orphan-cleanup` కింద జాబితా చేస్తుంది. ఇప్పటికీ ఉన్న డాక్యుమెంట్కు చెందిన మిర్రర్ను తొలగించడం మాత్రం
ఇప్పటికీ ఉల్లంఘనే: ఆ స్థితిని మరే ఇతర పైప్లైన్ ట్రాక్ చేయదు, అలాగే `llm.txt` మరియు `CHANGELOG.md`
మిర్రర్లకు తమ స్వంత రచయితలు ఉన్నారు.

**ప్రతి గేట్ మోడ్కు సంబంధించిన తనిఖీలు** (`scripts/check/lib/gateMode.mjs`; సహాయకం
`scripts/check/lib/derivedArtifactScope.mjs`):

| పరిశీలన                                                                     | `release` (push, schedule, release PR, local)                                | `pr` (feature PR, queue batch)                                                                                                                                                                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | ప్రతి skill తప్పనిసరిగా generator outputతో సమానంగా ఉండాలి                    | generated text (custom block వెలుపల) లేదా `references/`ను PR సవరించిన skills మాత్రమే; లేకపోతే `SKIP reason=pr-mode`                                                                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | ప్రతి SVG దాని generatorతో సమానంగా ఉండాలి; ప్రతి specకు timings entry ఉండాలి | PR సవరించిన artifacts మాత్రమే; మిగతావి `SKIP reason=pr-mode`; diff base లేకపోతే → ప్రతి artifactను పరిశీలించాలి (fail-closed)                                                                                                       |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | ప్రతి SVG                                                                    | base resolve అయినప్పుడు PR సవరించిన SVG మాత్రమే; `test-unit` యొక్క shallow PR checkoutలో base ఉండదు, కాబట్టి అక్కడ test `SKIP reason=base-unresolved`తో skip అవుతుంది మరియు `check:generated-artifacts` comparisonను నిర్వహిస్తుంది |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | ప్రతి specకు entry ఉండాలి                                                    | SVG testsకు ఉన్న అదే నియమం (కొత్త spec median weightతో అమలవుతుంది)                                                                                                                                                                  |
| `check-quality-ratchet.mjs --require-tighten`                               | bank చేయని improvement విఫలమవుతుంది (`_policy` మినహా)                        | improvement నివేదించబడుతుంది, ఎప్పుడూ failure కాదు; regression అయితే ఇప్పటికీ విఫలమవుతుంది                                                                                                                                          |

Release mode ఈ checks splitకు ముందు కలిగి ఉన్న verdicts, exit codes మరియు messagesనే కొనసాగిస్తుంది; గరిష్ఠంగా
resolved modeను పేర్కొంటూ ఒక line జోడించబడుతుంది (`[agent-skills-sync] mode=release (auto: local run)`).  
Tests node:test యొక్క `{ skip: releaseOnlyUnlessTouched(...) }` option ద్వారా skip అవుతాయి; దీనిని
`check:test-masking` report-only blockలో జాబితా చేస్తుంది (ఇది `.skip(` లేదా `{ skip: true }` కాదు, కాబట్టి
ఇది hard skipగా లెక్కించబడదు). `check:generated-artifacts` base resolvableగా ఉన్న చోట నడుస్తుంది: job
`lint` (`fetch-depth: 0`)లో, `check:agent-skills-sync` తర్వాత వెంటనే. Localగా,
`npm run check:generated-artifacts -- --mode=pr` PRలో ఆ step ఏవాటిని పరిశీలిస్తుందో చూపిస్తుంది. `check:docs-counts` యొక్క
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gateలో భాగం మరియు
ఆ gate యొక్క స్వంత modesను అనుసరిస్తుంది.

కావాలనే ఏ familyలోనూ లేనివి: వ్యక్తులు నిర్ణయించే policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) మరియు feature
PR కోడ్తో కలిసి సవరించాల్సి వచ్చే ceilings (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR frozen violationను పరిష్కరించినప్పుడు
pre-commit ESLint run ద్వారా prune చేయబడుతుంది). `src/i18n/routeNamespaces.generated.json` కూడా
generatedదే, కానీ feature PRలలోనే ఉంటుంది: app దాన్ని run timeలో import చేస్తుంది, కాబట్టి refresh కోసం వేచి ఉండదు.

## రాచెట్ తగ్గింపులను బ్యాంక్ చేయడం — దిగువ దిశ (#8584)

రాచెట్ సగం మాత్రమే ఆటోమేటిక్గా ఉంది, అదీ తప్పు సగం. క్యాప్ను **పెంచడం** అనేది
పది సెకన్లు పట్టే మాన్యువల్ JSON ఎడిట్, అలాగే రెడ్ PRను అన్బ్లాక్ చేయడానికి అత్యంత వేగవంతమైన మార్గం.
క్యాప్ను **తగ్గించడానికి** ఎవరైనా `--update`ను అమలు చేసి ఫలితాన్ని కమిట్ చేయాలి — కానీ
`bank-ratchet-shrinks` జాబ్ అందుబాటులోకి వచ్చే వరకు ఏ వర్క్ఫ్లో కూడా దాన్ని అమలు చేయలేదు. కొలిచిన ఫలితం
(2026-07-25): ఇప్పటికే 800-లైన్ కొత్త-ఫైల్ క్యాప్ వద్ద లేదా దాని కంటే తక్కువగా ఉన్న 18 ఫ్రోజెన్ ఫైళ్లు, వాటిలో అత్యంత దారుణమైనది
132× వద్ద (`src/shared/validation/schemas.ts`, 2,523 క్యాప్ను కలిగి ఉన్న 19 లైన్లు);
~37 రీబేస్లైన్ నోట్లలో కేవలం ఒక తగ్గింపుతో (−1) సంక్లిష్టత సీలింగ్ `1794 → 2169`కు
పెరిగింది; అలాగే "`--update` ద్వారా తదుపరి సైకిల్లో బిగించాలి" అని 31 సార్లు వ్రాసి,
ఒక్కసారి మాత్రమే పాటించారు. దాన్ని సాధించడానికి కారణమైన కోడ్ కంటే ఎక్కువకాలం నిలిచే క్యాప్,
పూర్తయిన ప్రతి డీకంపోజిషన్ను ఆ ఫైల్ను తదుపరి ఎడిట్ చేసే వ్యక్తికి వృద్ధి అలవెన్స్గా నిశ్శబ్దంగా మారుస్తుంది.

`nightly-release-green.yml` → జాబ్ **`bank-ratchet-shrinks`** ఆ లూప్ను పూర్తి చేస్తుంది:

|                   |                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| దీనిపై నడుస్తుంది | `schedule` (రోజుకు 3×) + `workflow_dispatch` — ఉద్దేశపూర్వకంగానే `push`పై **కాదు**                                  |
| కొలుస్తుంది       | అత్యధిక `release/vX.Y.Z`, `release-green`లో ఉన్న అదే రిజల్యూషన్ + ఇంజెక్షన్ గార్డ్తో                                |
| వ్రాస్తుంది       | `check:file-size --update` మరియు `check:complexity-ratchets --update` (రెండూ నిర్మాణపరంగానే తగ్గింపు-మాత్రమే)       |
| ధృవీకరిస్తుంది    | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                            |
| పంపిస్తుంది       | రిలీజ్ బ్రాంచ్కు వ్యతిరేకంగా ఎల్లప్పుడూ ప్రస్తుతంగా ఉండే ఒక PR — ఫోర్స్-అప్డేట్ చేయబడుతుంది, ఎప్పుడూ స్పామ్ చేయబడదు |

బ్యాంకింగ్ను ప్రతి పుష్కు కాకుండా బ్యాచ్లుగా చేస్తారు, ఎందుకంటే దానికి లేటెన్సీ అవసరం లేదు (8 గంటల్లో
బ్యాంక్ చేసిన తగ్గింపు సరిపోతుంది), అయితే ప్రతి మెర్జ్కు ఒకసారి రన్ చేస్తే మెర్జ్ క్యాంపెయిన్ల సమయంలో
PR బ్రాంచ్ను పదేపదే రీబిల్డ్ చేయాల్సి వస్తుంది, అలాగే ప్రతిసారీ పూర్తి ESLint వాక్కు ఖర్చు చేయాల్సి వస్తుంది.
డిటెక్షన్ `push`పై (`release-green`) కొనసాగుతుంది; బ్యాంకింగ్ మాత్రమే బ్యాచ్ చేయబడుతుంది.

### భద్రతా వెరిఫైయర్

జాబ్ ఎటువంటి పర్యవేక్షణ లేకుండా బేస్లైన్లకు వ్రాస్తుంది, కాబట్టి దాన్ని ఆమోదయోగ్యంగా చేసేది
`verify-ratchet-bank.mjs`. ఇది `--update` తర్వాతి ట్రీని `HEAD`తో డిఫ్ చేసి, ప్రతి మార్పూ
కిందివాటిలో ఒకటి అయితే తప్ప — ఎటువంటి కమిట్ ఉనికిలోకి రాకముందే **జాబ్ను నిలిపివేస్తుంది**,
ఎలాంటి PRనూ తెరవదు:

- `frozen` / `testFrozen` సంఖ్యాత్మక ఎంట్రీని **తగ్గించడం** లేదా **తొలగించడం**
- `complexity-baseline.json` → `count`ను **తగ్గించడం**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value`ను **తగ్గించడం**

ఇతర ఏదైనా విఫలమవుతుంది: సంఖ్యను పెంచడం, ఎంట్రీని జోడించడం, `cap`/`testCap`ను మార్చడం, లేదా
`_rebaseline_*` నోట్ను తొలగించడం/తిరిగి వ్రాయడం (ప్రతి సీలింగ్ ఎందుకు ఉందో తెలిపే ఆడిట్ ట్రైల్ ఆ నోట్లే,
అవి ఫైల్ ఎంట్రీలు ఉన్న అదే `frozen` ఆబ్జెక్ట్లో నిల్వ చేయబడతాయి).
క్యాప్ను పెంచగల బాట్ ప్రస్తుత స్థితి కంటే ఖచ్చితంగా అధ్వాన్నంగా ఉంటుంది. రిగ్రెషన్
గార్డ్: `tests/unit/verify-ratchet-bank.test.ts`.

జాబ్ ఎప్పుడూ `release/*`కు పుష్ చేయదు — ఒక వ్యక్తి PRను మెర్జ్ చేస్తారు, కాబట్టి తప్పు కొలత
సమీక్షించకుండా చేరదు.

## అనుమతి జాబితా విధానం

ముందుగా ఉన్న ఉల్లంఘనల కారణంగా విఫలం కాని ప్రతి గేట్ ఒక స్థిరీకరించిన అనుమతి జాబితాను ఉపయోగిస్తుంది
(ఉదా., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). విధానం:

**మూల కారణాన్ని సరిచేయండి; ఉల్లంఘన ముందుగానే ఉన్నది మరియు అదే PRలో
సరిచేయడం సాధ్యం కానప్పుడు మాత్రమే అనుమతి జాబితాను ఉపయోగించండి.**

అనుమతి జాబితాకు ఒక ఎంట్రీని జోడించేటప్పుడు:

1. కారణాన్ని వివరిస్తూ ఒక వ్యాఖ్యను చేర్చండి.
2. ట్రాకింగ్ ఇష్యూను సూచించండి (ఉదా., `// #3498 — Phase 2 feature, not yet implemented`).
3. ఉల్లంఘనను సరిచేసే అదే PRలో ఎంట్రీని తొలగించండి — ఇకపై సక్రియ ఉల్లంఘనను
   అణచివేయని పాత ఎంట్రీ కూడా ఒక లోపమే (అమలు చేసిన తర్వాత, ఆర్ఫన్ అయిన అనుమతి జాబితా
   ఎంట్రీపై 6A.3 stale-enforcement గేట్ విఫలమవుతుంది).

పరీక్షలు త్వరగా విజయవంతం కావడానికి అనుమతి జాబితా ఎంట్రీలను జోడించవద్దు. పెరుగుతూ ఉండే
అనుమతి జాబితాతో గ్రీన్ గేట్ నాణ్యతపై తప్పుడు భద్రతాభావాన్ని కలిగిస్తుంది.

### మీ PRలో ఒక గేట్ విఫలమైనప్పుడు

1. **గేట్ అవుట్పుట్ను జాగ్రత్తగా చదవండి** — నియమాన్ని ఉల్లంఘించిన ఖచ్చితమైన ఫైల్ లేదా
   సింబల్ను అది తెలియజేస్తుంది.
2. **ఉల్లంఘనను సరిచేయండి** — చాలా గేట్లు నిర్ణయాత్మక ఫైల్సిస్టమ్ తనిఖీలు; కోడ్
   సరిగ్గా ఉన్న వెంటనే అవి విజయవంతమవుతాయి.
3. **ఉల్లంఘన ముందుగానే ఉన్నదైతే** (అంటే, మీరు దాన్ని ప్రవేశపెట్టలేదు కానీ ఇప్పుడు గేట్
   దాన్ని కవర్ చేస్తోంది): కారణాన్ని వివరించే వ్యాఖ్యతో మరియు ట్రాకింగ్ ఇష్యూతో అనుమతి
   జాబితా ఎంట్రీని జోడించండి.
4. **గేట్ ఒక ర్యాచెట్ అయితే** (కవరేజ్, ESLint హెచ్చరికలు, డూప్లికేషన్, సంక్లిష్టత):
   మీ మార్పు మెట్రిక్ను మరింత దిగజార్చింది. అంతర్లీన సమస్యను సరిచేయండి లేదా
   (అరుదుగా) మార్పు ఉద్దేశపూర్వకమైనదై, మెట్రిక్ దిగజారడం ఆమోదయోగ్యమైతే
   `npm run quality:ratchet -- --update` ను అమలు చేయండి — అయితే PR వివరణలో కారణాన్ని
   నమోదు చేయండి.
5. **సలహా గేట్లు** (`continue-on-error: true`) సమాచార ప్రయోజనాల కోసం మాత్రమే — అవి
   విలీనాన్ని నిరోధించవు, కానీ CI సారాంశంలో కనిపిస్తాయి. అయినప్పటికీ వాటిని కూడా
   సరిచేయండి.

---

## కొత్త గేట్ను జోడించడం

1. `scripts/check/check-<name>.mjs` (లేదా `.ts`) సృష్టించండి. విధాన గేట్లు 0/1తో నిష్క్రమిస్తాయి.
   రాచెట్-శైలి గేట్లు `collect-metrics.mjs` ద్వారా `quality-metrics.json`కు ఒక మెట్రిక్ను విడుదల చేస్తాయి.
2. `package.json`కు `"check:<name>": "node scripts/check/check-<name>.mjs"` జోడించండి.
3. తగిన జాబ్ కింద `.github/workflows/ci.yml`లో దాన్ని అనుసంధానించండి
   (విధానం → `lint` లేదా `docs-sync-strict`; రాచెట్ → `quality-gate`).
4. దానికి అనుమతి జాబితా ఉంటే, పాత నమోదులు స్వయంచాలకంగా గుర్తించబడేలా
   `scripts/check/lib/allowlist.mjs` నుండి `reportStaleEntries()`ను వర్తింపజేయండి.
5. గేట్ గుర్తింపు లాజిక్ను కవర్ చేసే పరీక్షను `tests/unit/build/`లో రాయండి.
6. ఈ పత్రాన్ని నవీకరించండి (సంబంధిత జాబ్ పట్టికకు ఒక వరుసను జోడించండి).

---

## ఏజెంట్ సాధనాలు: LSP-in-the-loop (ఎంపిక ఆధారితం)

CI గేట్లకు అదనంగా, OmniRoute ఒక **ఎంపిక ఆధారిత** `agent-lsp` స్కాఫోల్డ్ను
(ప్రాజెక్ట్-స్థాయి `.mcp.json`, దశ 7 టాస్క్ 15) అందిస్తుంది. కోడింగ్ ఏజెంట్లకు
TypeScript లాంగ్వేజ్ సర్వర్ను అందుబాటులో ఉంచడానికి `.mcp.json`ను సృష్టించండి, తద్వారా అవి కోడ్
రాయడానికి **ముందే** సింబల్లు / డయాగ్నస్టిక్లను పరిష్కరిస్తాయి — ఇది `typecheck:core`కు
కంపైల్-బిఫోర్-క్లెయిమ్ సహచరంగా ఉండి, "కల్పిత సింబల్" దోషాలను వాటి మూలంలోనే తగ్గిస్తుంది. ఇది
ఉద్దేశపూర్వకంగా స్వయంచాలకంగా లోడ్ చేయబడదు (మీరు MCP↔LSP బ్రిడ్జ్ను ఎంచుకుని ధృవీకరిస్తారు);
లోపభూయిష్టమైన నమోదు కేవలం కనెక్షన్ దోషాన్ని లాగ్ చేస్తుంది, సెషన్లను ఎప్పటికీ భంగం చేయదు.

---

## రేషనలైజేషన్ బ్యాక్లాగ్ (ROI సమీక్ష — దశ 9 వేవ్ 3)

ఈ ఇన్వెంటరీని 2026-06-17న `ci.yml`తో సరిపోల్చి ధృవీకరించారు (మునుపటి వెర్షన్లో
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` లేవు). సరిపోల్చి ధృవీకరించిన సెట్పై చేసిన ROI
సమీక్షలో క్రింది రేషనలైజేషన్ అభ్యర్థులు గుర్తించబడ్డారు. **మెర్జ్లు యాంత్రిక CI
మార్పులు; ఫ్లిప్లు/డ్రాప్లు ఆపరేటర్కు కేటాయించిన పాలసీ నిర్ణయాలు.** దిగువ పేర్కొన్న
ఏదీ ఇంకా అమలు కాలేదు.

**పైన ఇంకా డాక్యుమెంట్ చేయనివి** (సలహా మాత్రమే, తక్కువ సిగ్నల్): `docs-lint` జాబ్
(పూర్తి జాబ్ `continue-on-error`తో markdownlint + Vale) మరియు స్వతంత్ర స్కానర్ వర్క్ఫ్లోలు
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `quality-baseline.json`లో
`semgrepFindings: 0` ఉంది, కానీ `ci.yml`లో బ్లాకింగ్ ర్యాచెట్కు అనుసంధానించబడలేదు — ఈ
మెట్రిక్ ప్రస్తుతం అనాథగా ఉంది.

### మెర్జ్ / డీడప్ (యాంత్రికం, తక్కువ ప్రమాదం)

ప్రతి అభ్యర్థిని 2026-06-17న లైవ్ గేట్ స్థితికి వ్యతిరేకంగా ధృవీకరించారు (నమ్మండి, కానీ
ధృవీకరించండి); కొన్ని “స్పష్టమైన” మెర్జ్లు లోపల ఉన్న డెట్ను దాచినట్లు తేలింది, కాబట్టి అవి
**శుభ్రమైన డ్రాప్-ఇన్లు కావు.**

- **`check:docs-sync` రెండుసార్లు నడుస్తుంది** — `lint` జాబ్లో స్వతంత్రంగా, అలాగే `check:docs-all` (`docs-sync-strict`)లో మరియు husky ప్రీ-కమిట్ హుక్లో మళ్లీ నడుస్తుంది. ✅ **పూర్తయింది** — స్వతంత్ర `lint` ఇన్వొకేషన్ తొలగించబడింది.
- **CVE స్కానింగ్** — ❌ **శుభ్రమైన మెర్జ్ కాదు.** `audit:deps` హై మరియు క్రిటికల్ అడ్వైజరీలను (non-PR రన్లలో, అలాగే డిపెండెన్సీ మానిఫెస్ట్ను మార్చే పుల్ రిక్వెస్ట్లలో) మరియు మొత్తం ఐదు లాక్ఫైళ్లలో అసంపూర్ణ ఆడిట్లను బ్లాక్ చేస్తుంది. `check:vuln-ratchet` (osv) చెక్-ఇన్ చేసిన బేస్లైన్తో పోల్చినప్పుడు _రిగ్రెషన్_ ఉంటే విఫలమవుతుంది, అలాగే అవసరమైనప్పుడు కొలతలు లేకపోతే తిరస్కరిస్తుంది. స్థిర npm severity threshold, స్వతంత్ర ప్యాకేజ్ ఆడిట్ రసీదులు మరియు OSV బేస్లైన్ చెక్ను నిలుపుకోవడానికి రెండింటినీ ఉంచండి.

### డిపెండెన్సీ అడ్వైజరీ మినహాయింపులు

`config/quality/dependency-audit-exceptions.json`లో `audit:deps` మరియు
`check:vuln-ratchet` పరిష్కారం అందుబాటులోకి రాని సమయంలో పక్కన పెట్టే అడ్వైజరీలు ఉన్నాయి
(`scripts/lib/dependency-audit-exceptions.mjs`). ఒక ఎంట్రీ ఒక వెర్షన్ కంటే తక్కువ ఉన్న
ఒక ప్యాకేజ్ను, అది కవర్ చేసే GHSA ఐడీలను, దాన్ని అవసరపడే అనుమతించబడిన dev parentలను,
ఒక `expiresAt`ను, ఒక ట్రాకింగ్ ఇష్యూ మరియు కారణాన్ని పేర్కొంటుంది. ఒక ఎంట్రీ కింది
పరిస్థితుల్లో మాత్రమే వర్తిస్తుంది:

- ఆ లాక్ఫైల్లో పరిష్కార వెర్షన్ కంటే తక్కువ ఉన్న ప్యాకేజ్ యొక్క ప్రతి కాపీ `dev: true`గా ఉండాలి మరియు జాబితా చేసిన dev parentల ద్వారానే అవసరపడాలి (ప్రొడక్షన్ పాత్ ఉంటే గేట్ విఫలమవుతుంది);
- అడ్వైజరీ జాబితా చేయబడి ఉండాలి మరియు క్రిటికల్ కాకూడదు (కొత్త లేదా క్రిటికల్ అడ్వైజరీ ఇంకా బ్లాక్ చేస్తుంది);
- అది గడువు ముగిసి ఉండకూడదు, అలాగే `retireWhenLatest`లోని తాజా విడుదలలు ఇంకా పరిష్కరించబడిన majorపై ఆధారపడకూడదు.

ఒక ఎంట్రీని జోడించడం లేదా పొడిగించడం యజమాని నిర్ణయం. ప్రస్తుత ఎంట్రీ: `tar` 8.0.0 కంటే తక్కువ (#21921).

- **సైకిల్ గుర్తింపు** — ✅ **పూర్తయింది** (#15159 G-01/G-02). ఇక్కడి పాత టెక్స్ట్ `check:cycles`ను “గ్రీన్, క్యూరేటెడ్” గేట్గా పేర్కొని, `check:circular-deps` (dpdm) 91 సైకిళ్లను రిపోర్ట్ చేసినందున దాన్ని బ్లాకింగ్గా ఉంచడాన్ని సమర్థించింది. ఆ గ్రీన్ **తప్పుడు గ్రీన్**: `check:cycles` 5 సబ్డైరెక్టరీలను (450 ఫైళ్లు) మాత్రమే స్కాన్ చేసి, స్థిరమైన `import|export … from` సరిపోలికలను మాత్రమే గుర్తించింది; ప్రతి `@/` మరియు `@omniroute/open-sse/` స్పెసిఫైయర్ను తొలగించింది, అందువల్ల రిపోజిటరీలో అధికంగా ఉన్న dynamic-import + alias సైకిళ్లను చూడలేకపోయింది. పరిష్కరించబడింది: గేట్ ఇప్పుడు `src` + `open-sse` (5023 ఫైళ్లు)లో నడుస్తుంది, TypeScript AST నుంచి స్పెసిఫైయర్లను సేకరిస్తుంది (కాబట్టి `import("…")` లెక్కలోకి వస్తుంది, type-position `typeof import("…")` మాత్రం కాదు), మరియు tsconfig `paths`ను resolve చేస్తుంది. ఇది 0 కాదు, **14** సైకిళ్లను కనుగొంటుంది. గేట్ PRలో ముందే ఉన్న 14 సైకిళ్లను పరిష్కరించలేము కాబట్టి, `check:cycles` ఇప్పుడు ఒక **ర్యాచెట్** (`--ratchet`, `quality-baseline.json`లో ceiling `metrics.cycles.value = 14`, `direction: down`) — ఇది ఏ _రిగ్రెషన్_నైనా బ్లాక్ చేస్తుంది మరియు సంఖ్య తగ్గడం మాత్రమే సాధ్యం. CI `npm run check:cycles:ratchet`ను నడుపుతుంది. బర్న్-డౌన్ **A-01**తో కొనసాగుతుంది. `check:circular-deps` (dpdm) విస్తృతమైన రెండవ అభిప్రాయంగా సలహా స్థాయిలోనే ఉంటుంది.
- **కాంప్లెక్సిటీ** — ✅ **పూర్తయింది** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ఒకే ESLint వాక్, `ruleId` ప్రకారం లెక్కిస్తుంది, తద్వారా cyclomatic+max-lines మరియు cognitive బేస్లైన్లు స్వతంత్రంగా ఉంటాయి; వ్యక్తిగత `check:complexity` / `check:cognitive-complexity`లు స్థానిక `--update` కోసం కొనసాగుతాయి.
- **`/api` యాంటీ-హాల్యూసినేషన్** — ✅ **పూర్తయింది** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`పై ఒకే FS ఇన్వెంటరీ, openapi-routes + docs-symbols ఇప్పటికీ స్వతంత్రంగా రిపోర్ట్ చేస్తాయి; వ్యక్తిగత చెక్లు స్థానిక రన్ల కోసం కొనసాగుతాయి.
- **`check:node-runtime` 11 జాబ్లలో నడుస్తుంది** — ⚠️ **తక్కువ ROI.** ప్రతి దానికి ప్రత్యేక రన్నర్ ఉంటుంది మరియు చెక్ <1s; చౌకైన ప్రతి-జాబ్ గార్డ్ను కోల్పోవడంతో పోలిస్తే మొత్తం ఆదా ~10s మాత్రమే. ఈ మార్పు కోసం చేసే శ్రమ విలువైనది కాదు.
- **CI lintపై `typecheck:noimplicit:core`** — ✅ **lint జాబ్ నుంచి తొలగించబడింది** (సలహా స్థాయిలో `continue-on-error`గా ఉండేది); బ్లాకింగ్ టైప్ సర్ఫేస్ `typecheck:core` + `check:type-coverage`. స్థానిక స్క్రిప్ట్ ఉంచబడింది.

### ఫ్లిప్ / నిర్ణయం (ఆపరేటర్ పాలసీ)

- `check:openapi-security-tiers` (సలహా స్థాయి) — ❌ **శుభ్రంగా ఫ్లిప్ చేయలేం.** ఇది 0తో నిష్క్రమించినప్పటికీ, `LOCAL_ONLY_API_PREFIXES` కింద ఉన్న అనేక `traffic-inspector` రూట్లలో `x-loopback-only: true` యానోటేషన్ లేదని హెచ్చరిస్తుంది. దీన్ని అమలు చేయాలంటే ముందుగా `openapi.yaml`లో ఆ యానోటేషన్లను జోడించాలి.
- `typecheck:noimplicit:core` (సలహా స్థాయి) — బ్లాకింగ్ `check:type-coverage` ర్యాచెట్చే ఎక్కువగా భర్తీ చేయబడింది. దీన్ని ర్యాచెట్గా మార్చండి లేదా అదనపు రెండవ `tsc` పాస్ను తొలగించండి.
- `test:vitest:ui` (ఇప్పుడు **బ్లాకింగ్**) — ముందే ఉన్న విఫలతలు `vitest.config.ts`లో `// #8618` ట్రాకింగ్ వ్యాఖ్యలతో స్పష్టంగా మినహాయించబడ్డాయి; కొత్త విఫలతలు జాబ్ను విఫలమయ్యేలా చేస్తాయి.
- `check:secrets` (gitleaks, 3 డాక్యుమెంట్ చేసిన false-positiveల వద్ద స్తంభింపజేసిన బ్లాకింగ్ ర్యాచెట్) — 0కు చేరేందుకు ఆ 3ను allowlist చేయండి లేదా సలహా స్థాయికి తగ్గించండి. GitHub native secret-scanning + `check:public-creds`తో ఓవర్ల్యాప్ అవుతుంది.
- `check:pr-evidence` (బ్లాకింగ్, PR-body proseపై grep చేస్తుంది) — false-positive ప్రమాదం అధికం; దీన్ని డ్రాప్ చేస్తే Hard Rule #18 అమలు బలహీనపడుతుంది, కాబట్టి ఇది నిజమైన పాలసీ నిర్ణయం.
- `semgrep` (సలహా స్థాయి స్వతంత్రం) — OWASP కుటుంబాల కోసం CodeQLతో ఓవర్ల్యాప్ అవుతుంది; దాని బేస్లైన్ను ర్యాచెట్కు అనుసంధానించండి లేదా డ్రాప్ చేయండి.

## संबंधित दस्तावేజీకరణ

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — కీ-సెట్ సమానత్వ గేట్

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
ప్రతి `src/i18n/messages/<locale>.json` యొక్క లీఫ్ కీ-సెట్ను `en.json`తో పోల్చి, కీ ఎప్పుడు జోడించబడిందన్నదితో సంబంధం లేకుండా ఏదైనా లీఫ్ కనిపించకపోయినా లేదా అదనంగా ఉన్నా విఫలమవుతుంది. `__MISSING__:` ప్లేస్హోల్డర్లు ఉన్నట్లుగా పరిగణించబడతాయి (వాటి కంటెంట్ ratio gate యొక్క వ్యాపార నియమం). ఇది రెండు diff-ఆధారిత/శాతాధారిత గేట్లకు పూర్తి పరిపూరకం: `check-ui-keys-coverage` ప్రతి localeకు 80 % కనిష్ఠ పరిమితిని అమలు చేస్తుంది (సుమారు 13,000లో 43 కీలు కనిపించకపోయినా 99.7 %గా ఉంటుంది), మరియు `check-new-key-coverage` `en.json`కు PR జోడించే కీలను మాత్రమే అంచనా వేస్తుంది. ఒక locale బ్యాచ్ తన branch రూపొందించబడిన రోజునాటి `en.json` నుండి రూపొందించబడుతుంది మరియు baseలో కీలు జోడించబడుతూనే ఉన్నా రోజుల పాటు అనువదించబడుతుంది; బ్యాచ్ PR స్వయంగా ఏ కీని జోడించదు, అందువల్ల batch 1 (#13044) తొమ్మిది localesలో 43 కీలు తక్కువగా, batch 2 (#13660) ఎనిమిదింటిలో 10 కీలు తక్కువగా వచ్చినప్పుడు (2026-09-15) రెండు sibling గేట్లు మౌనంగా ఉన్నాయి. ఎరుపు స్థితిని `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`తో సరిచేయండి; `extra` లీఫ్ అంటే source దాన్ని తొలగించిందని అర్థం — `sync-ui-keys` దాన్ని తొలగిస్తుంది (`--prune-extra`, డిఫాల్ట్). `--warn` విఫలం చేయకుండా నివేదిస్తుంది.
`--catalog=cli` ఇదే పోలికను `bin/cli/locales`పై అమలు చేస్తుంది (`npm run i18n:check-keys:cli`); రెండు దశలూ `i18n-ui-coverage` jobలో ఉంటాయి. absolute check release modeలో మాత్రమే అమలవుతుంది: feature PRలో `SKIP reason=pr-mode` కనిపిస్తుంది, మరియు fix release refresh లేదా translation waveలో అమలవుతుంది, feature PRలో కాదు; locale catalogsను మార్చే PRలో వాటిలో ప్రతి ఒక్కటి merge baseకు వ్యతిరేకంగా అంచనా వేయబడుతుంది (job `i18n-ui-coverage` కింద “రెండు మోడ్లు” చూడండి).

#### `check-new-key-coverage` — కొత్త-కీ i18n గేట్

`check-ui-value-drift`కు sibling. అది అనువాదాలను అలాగే ఉంచి English విలువను **తిరిగి వ్రాసినప్పుడు** పట్టుకుంటుంది; ఇది కొన్ని localesకు అందకుండా English కీని **జోడించినప్పుడు** పట్టుకుంటుంది.

`check-ui-keys-coverage` ఈ తరగతిని గుర్తించలదు: ఇది ప్రతి localeకు శాతాధారిత కనిష్ఠ పరిమితిని అమలు చేస్తుంది, మరియు సుమారు 13,000 లీఫ్లలో పదకొండు కీలు కనిపించకపోయినా coverage 99.9%గా ఉంటుంది. ప్రతి భాషకు ఒక శాతం “ఈ feature అనువాదం లేకుండా విడుదలైంది” అనే విషయాన్ని వ్యక్తపరచలదు — ఒక కొత్త localeలో మొత్తం feature ఎలాంటి పాఠ్యం లేకుండా చేరి, సంఖ్యను ఎప్పటికీ మార్చకపోవచ్చు.

ఇది నమోదు చేసే సంఘటన: Orchestration Canvasలోని Phase 3 తన పదకొండు కీలను అప్పటికి ఉన్న 42 localesలో అనువదించింది. కొన్ని గంటల తరువాత EU-language batch (#13044) repoను 51 localesకు తీసుకెళ్లింది, మరియు కొత్తగా చేరిన తొమ్మిది locales (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) వాటిని ఎప్పుడూ పొందలేదు. `deepMergeFallback` కనిపించని కీకి Englishను ప్రత్యామ్నాయంగా ఉపయోగిస్తుంది, కాబట్టి వైఫల్య రూపం ఖాళీ UI కాకుండా అనువాదం లేని UIగా మారింది — ఇది నిజమైనదే, మరియు నిర్మాణపరంగా నిశ్శబ్దంగా ఉంది.

దాని siblingలాగే ఇది **diff-aware**, merge baseలోని Englishను working treeతో పోలుస్తుంది; అందువల్ల ముందే ఉన్న లోపాలు స్థిరంగా ఉంటాయి మరియు దీన్ని ప్రారంభించడానికి migration అవసరం లేదు.

**ఒక `__MISSING__:<english>` marker దీనిని సంతృప్తిపరచదు (2026-09-17 నుండి).** ఇది గతంలో పత్రబద్ధమైన వాయిదా విధానం — runtime సరైన Englishకు fallback అవుతుంది — కానీ 2026-09-16న ఎనిమిది feature PRలు 61 కీలను జోడించి, అనువదించడానికి బదులుగా మొత్తం 65 localesలో markerను ఉంచాయి: ఈ గేట్ ప్రతి దానినీ ఆమోదించింది, ఏదీ PRలను నిలిపివేయలేదు, ఆపై blocking real-translation ratio gate release tipపై అందరికీ విఫలమైంది (pt-BR 3.2 % > 2.5 % + 0.5). ఇప్పుడు markerను కనిపించని అనువాదంగా అంచనా వేస్తారు. 2026-11-13 నుండి release modeలో మాత్రమే: feature PRలో `SKIP reason=pr-mode` కనిపిస్తుంది, మరియు release PRలో (`BASE_REF=origin/main`) cycle జోడించిన ప్రతి కీని గేట్ అంచనా వేస్తుంది. `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`తో release refresh లేదా translation waveలో ఎరుపు స్థితిని సరిచేయండి, లేదా `npm run i18n:translate-new-keys`తో (`scripts/i18n/translate-new-keys.sh`, detached-safe, `OMNIROUTE_TRANSLATION_*` env లేకుండా ప్రారంభించడానికి నిరాకరిస్తుంది) అన్ని localesను సమాంతరంగా అమలు చేయండి. Englishలోనే ఉండాల్సిన కీ (స్థిరమైన product/engine/flag పేరు) `scripts/i18n/untranslatable-keys.json`లో ఉండాలి, ఎప్పుడూ marker వెనుక కాదు. `vi` markersను పూర్తిగా నిషేధిస్తుంది (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — నిలిపివేసిన-టెస్ట్ గేట్

`vitest.config.ts`లోని `exclude` జాబితాలో ఉన్న ఫైల్ అమలు కాని test, మరియు treeను చదివే వారికి అది coverageలా కనిపిస్తుంది. `// #8618 — pre-existing failure; remove this exclusion when fixed` వ్యాఖ్య వెనుక అరవై రెండు ఫైళ్లు పేరుకుపోయాయి. Issue #8618ను 2026-08-11న మూసివేసినప్పటికీ, అది ట్రాక్ చేసిన జాబితా 45 entries నుండి 62కు పెరిగింది; ప్రతి కొత్త entry మూసివేసిన issueను సూచించే వ్యాఖ్యను వారసత్వంగా పొందింది. చివరకు జాబితాను ఒక్కో ఫైల్ చొప్పున కొలిచినప్పుడు (#13204), **source మార్పు లేకుండానే ప్రస్తుత treeకు వ్యతిరేకంగా 62లో 51 విజయవంతమయ్యాయి**.

ప్రతి exclusion నిజమైన ఫైల్కు resolve అయితే (a) tracking issueను పేర్కొనాలి మరియు (b) కొలిచిన statusతో `config/quality/vitest-exclusions.json`లో కనిపించాలి అని గేట్ కోరుతుంది. అందువల్ల ఒకదాన్ని జోడించడం 60-entry arrayలో మరో పంక్తిగా కాకుండా, ప్రత్యేక ఫైల్లో review చేయదగిన diff అవుతుంది. ఇది ఉద్దేశపూర్వకంగా excluded testsను మళ్లీ అమలు చేయదు — దానికి సుమారు 10 నిమిషాలు పడుతుంది మరియు అది periodic jobకు చెందుతుంది; inventory ప్రతి దానిని చివరిసారి ఎప్పుడు కొలిచారో నమోదు చేస్తుంది.
