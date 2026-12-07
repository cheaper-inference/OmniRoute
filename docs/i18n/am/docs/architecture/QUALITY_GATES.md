# Quality Gates Reference (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

ይህ ሰነድ በOmniRoute ውስጥ ላሉ ሁሉም የCI ጥራት መግቢያዎች ዋና ማጣቀሻ ነው።
እያንዳንዱን መግቢያ፣ ምን እንደሚያረጋግጥ፣ በየትኛው የCI ሥራ ውስጥ እንደሚሠራ፣
የratchet መነሻ መስመር ወይም የማለፍ/የመውደቅ ፖሊሲ ይጠቀም እንደሆነ፣ እንዲሁም ግንባታውን የሚያግድ ወይም የምክር ብቻ እንደሆነ ይገልጻል።

ለአጭር ማጠቃለያ እና ለፈቃድ ዝርዝር ፖሊሲው፣ በ`AGENTS.md` ውስጥ ያለውን "የጥራት መግቢያዎች እና Ratchets" ክፍል ይመልከቱ።
ለወሳኝ ግምገማው፣ ለብስለት ምደባው፣ እና ከመሣሪያ ነፃ ለሆነው
የተመሳሳይ ሥርዓት ድግግሞሽ ዕቅድ፣
[የጥራት መግቢያ መመሪያ](../ops/QUALITY_GATE_PLAYBOOK.md)ን ይመልከቱ።

---

## የGate ዝርዝር እና የአፈጻጸም መገለጫዎች

### የእጩ መቀበያ

የCI እና የQuality Gates workflows እያንዳንዳቸው የተረጋጋ ውሳኔ ያቀርባሉ፦ `Gate / CI` እና
`Gate / Quality`። በስሪት የተደነገገው የመቀበያ ፖሊሲያቸው እያንዳንዱን upstream job
እንደ ግዴታ ወይም እንደ የምክር ሥራ ይዘረዝራል። ተፈጻሚ የሆነ ግዴታ ያለበት job መሳካት አለበት፦ የጎደለ፣
የተሰረዘ፣ የተዘለለ፣ በመጠባበቅ ላይ ያለ እና ያልታወቀ ውጤት PASSን ሊያረጋግጥ አይችልም። ተገቢ የሆነ
docs-only ወይም catalog-only ምደባ የcode laneን ተፈጻሚነት ሊያስወግድ ይችላል፤
code የሌለው PR በምትኩ `test-doc-pinned` job (condition `pr-without-code`) ይኖርበታል፤
draft PR እንደ ተቀባይነት ያለው እጩ አይቆጠርም። `hotfix` label ማስረጃን አያስቀርም።

ሁለቱም workflows ወደ main/release branches የሚደረጉ PRs፣ ወደ `main` የሚደረጉ pushes፣ በእጅ የሚደረግ dispatch
እና merge-group eventsን ይሸፍናሉ። Push፣ dispatch እና merge-group ሙሉውን selection ያስኬዳሉ። ወደ `release/**`
የሚደረጉ pushes እነዚህን አያስጀምሩም (2026-10-18)፦ እያንዳንዱ ለውጥ በPR ላይ matrixን አስቀድሞ
አስኬዷል፣ የተዋሃደው ጥምረት ደግሞ የRelease-Green ሥራ ነው (`docs/ops/RUNNER_BOX.md` → Hosted lane)።
Forks እና merge groups በሌላ ሁኔታ self-hosted runnersን ለሚመርጡ jobs hosted runnersን ይጠቀማሉ፤
ከማሰማራቱ በፊት በቂ hosted capacity መኖሩ መረጋገጥ አለበት።

መደበኛ PR ፈጣኑን selection ያስኬዳል። የመቀበያ ፖሊሲው `full-code` lanes
(package artifact, Electron smoke, Bun SQLite, ecosystem እና protocol clients) የሚሰሩት በMergify queue draft
ወይም ሙሉ run ላይ ብቻ ነው፦
`gh workflow run ci.yml --ref <branch>`። የintegration suite (`test-integration`፣ ሁለት shards)
እነዚያን lanes በ2026-11-28 ተወቷቸው እና አሁን ለእያንዳንዱ ready code PR ይሰራል፦ ከዚህ በፊት በomni-queue batch
ብቻ ሲሰራ፣ integration testን የሰበረ PR በራሱ green ሆኖ በbatch ውስጥ ግን red ነበር።

Browser E2E (`test-e2e`፣ ዘጠኝ shards፣ condition `e2e-surface`) በተመሳሳይ ምክንያት በ2026-11-29
ከእነዚያ ወጣ፦ #21442 የdashboard modalን ቀይሮ፣ E2Eን በራሱ CI ላይ ዘልሎ በomni-queue batch ውስጥ
specን አልፏል። ሙሉ run አሁንም tests-only ያልሆነ code ያለውን እያንዳንዱን diff ያስኬዳል።
ready PR ያስኬደዋል፣ እና `Gate / CI` ይጠይቀዋል፣ diff የE2E surfaceን ሲነካ፤ ሌሎች PRs ግን ይዘሉታል።
Surface አንድ classifier output ነው፣ `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`)፣ ይህም በjob's
`if` እና በadmission condition ሁለቱም ይነበባል። የሚያነበው PR በbase tip ላይ የሚቀይረውን ነው፦ run የሚያወጣቸውን
የmerge commit ፋይሎች ከመጀመሪያው parent ጋር ያነጻጽራል
(`scripts/quality/pr-merge-files.mjs`፣ በ`--e2e-surface-from` የሚተላለፍ)። ሌሎቹ flags
`base.sha..head.sha`ን ያነባሉ፤ PR ከbaseው ኋላ ሲቀር ያ ደግሞ branch point ካለፈ በኋላ base የቀየረውን በተቃራኒ ሁኔታ
ይዘረዝራል (#21344፣ 103 commits behind፦ 333 files against 8)። የmerge commit ዝርዝሩ ሊነበብ በማይችልበት ጊዜ
`e2eSurface` `true` ይሆናል። Surfaceው፦

- በይነገጹ፦ `ui` change domain (`src/app/(dashboard)/**` እና
  `src/shared/components/**`)፣ ከ`src/app/api/**` እና ከroute handlers ውጭ ያለው የ`src/app/**` ቀሪ ክፍል
  (ከdashboard ውጭ ያሉ ገጾች፣ layouts፣ `globals.css`፣ የerror ገጾች) እና vendored kit `packages/ui-kit/**`፣
  በእያንዳንዱ ሁኔታ ሙከራዎቻቸው እና ሰነዶቻቸው ሳይካተቱ፤
- እያንዳንዱ page የሚያልፍባቸው entries፦ `src/proxy.ts` እና `src/server/authz/**` (authz
  pipeline እያንዳንዱ page ላይ መዳረሻን ይወስናል፣ ወደ `/login` የሚወስደው መንገድንም ጨምሮ)፣
  `next.config.*`፣ `postcss.config.*`፣ `package-lock.json` (`next`፣ `react` ወይም `@playwright/test`
  መጨመር መተግበሪያውን ወይም የsuiteውን ራሱን runner ይቀይራል)፣ `src/i18n/request.ts` እና
  `src/i18n/routeNamespaces.generated.json`፣ ሙከራዎቻቸው እና ሰነዶቻቸው ሳይካተቱ፤
- የsuiteው ራሱ ፋይሎች፦ `tests/e2e/**` በዚያ ያሉ `*.test.*` ፋይሎች ሳይካተቱ (`ecosystem`፣
  `protocol-clients` እና `system-failover` የሌሎች jobs ናቸው፤ Playwright's `testMatch` `**/*.spec.ts` ስለሆነ፣
  የሚቆጠሩት specs እና እነሱ የሚያስገቧቸው ከጎናቸው ያሉ modules ናቸው)፣
  `playwright.config.*`፣ `scripts/quality/balance-e2e-shards.mjs`፣
  `config/quality/e2e-timings.json` እና `scripts/dev/run-next-playwright.mjs` (server Playwright የሚጀምረው)።

ሆን ተብሎ የተተወ፣ ስለዚህም እንደዚህ ያለ PR አሁንም በomni-queue batch ውስጥ የE2E specsን መጀመሪያ ያሟላል፦

- `package.json` ብቻ፦ scriptsው ብዙ ጊዜ ይቀየራል እና appን አይቀይርም (dependency bump
  እንዲሁም `package-lock.json`ን ይቀይራል፣ እሱም ይቆጠራል)፤
- `public/**`፦ server እንዳሉ የሚያቀርባቸው static files፤
- `src/i18n/messages/**`፦ catalog-only diff code አይደለም፣ ስለዚህ የE2E job የሚያስፈልገው build
  ለእሱ አይሰራም፣ እና translation wave የrelease አካል ነው፤
- ከእነዚያ paths ውጭ ያሉ shared hooks እና stores፦ ያለ import graph እነሱን የሚለይ የpath prefix የለም፤
- backend code፦ `src/app/api/**` እና ከ`src/app/**` በታች ያሉ ሁሉም Next route handlers
  (`route.ts`፣ `.tsx`፣ `.js`፣ `.mjs`)፣ ለምሳሌ `src/app/a2a/route.ts` እና `src/app/healthz/route.ts`።
  በ`src/app/(dashboard)/**` ውስጥ ያለ handler ግን በ`ui` domain ውስጥ ይቆያል።

ከዚህ condition የተነሳ ከsurface ላይ ካሉ feature PRs በተጨማሪ ዘጠኙን shards ከ`Gate / CI` በፊት ማስኬድ ያለባቸው PRs፦

- ወደ `main` የሚደረገው release PR፣ draft መሆኑን ካቆመ በኋላ፦ merge commitው ሙሉውን cycle ይይዛል፤
- sync-back PRs (`main` ወደ ቀጣዩ `release/vX.Y.Z`)፣ mergeያቸው interface file ወይም ከላይ ከተጠቀሱት entries
  አንዱን ሲያመጣ፤
- ከ`chore/derived-refresh` የሚመጣው robot PR፣ `config/quality/e2e-timings.json`ን ሲቀይር።

እያንዳንዱ JSON receipt የተፈተሸውን checked-out SHA፣ workflow run እና attempt ይለያል።
CLI የcheckout/event SHA አለመመጣጠንን ውድቅ ያደርጋል። Workflow tests የpolicy membershipን
ከverdict job's `needs` list ጋር ያስራሉ፣ ስለዚህ አዲስ ወይም የተወገደ lane በዝምታ ሊጠፋ አይችልም።
Receipts የሚሸፍኑት የራሳቸውን workflow ነው፤ publication፣ deployment ወይም ያለ አንድ የadvisory scanner
ውስጣዊ አሠራርን አይደለም። ሁለቱንም check names በbranch rules ማንቃት የተለየ የአስተዳደር ለውጥ ነው፤
እነዚህን jobs መጨመር ብቻውን branchን አይጠብቅም።

### የMerge queue

> **2026-11-19: የMergify merge queue ተቋርጧል** (የባለቤቱ ውሳኔ)። `.mergify.yml` ከአሁን በኋላ queue አይገልጽም፣ እና pull request የሚያዋህዱ ወይም እንደገና የሚጽፉ የMergify ትዕዛዞችን አይቀበልም።
> Release PRs እስከ omni-queue በlive mode እስኪሰራ ድረስ፣ በrepository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) መሠረት በእጅ ይዋሃዳሉ፤ ከዚያ በኋላ ደግሞ በomni-queue በኩል ይዋሃዳሉ ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))። ከዚህ በታች የተገለጸው የMergify drafts የworkflow አስተዳደር አሁንም በ`ci.yml` እና `quality.yml` ውስጥ አለ፣ ነገር ግን ከአሁን በኋላ ምንም Mergify draft አይከፈትም።

`queue` label PRን ወደ Mergify queue (`.mergify.yml`) ይልካል። Mergify በ
`mergify/merge-queue/` branch ላይ draft PR ይከፍታል፣ CI ሙሉውን ምርጫ እዚያ ያስኬዳል፣ እና ዋናው PR
`Gate / CI`፣ `Gate / Quality` እና `Merge integrity (changelog + generated skills)` ሲያልፉ ይዋሃዳል።

ከdequeue በኋላ push ማድረግ PRን ሁልጊዜ እንደገና queue ውስጥ አያስገባውም። በእሱ ላይ
`@mergifyio queue` የሚል አስተያየት ይስጡ።

### የPR ርዕስ/አካል ማርትዕ እና የመድረሻ ለውጦች

`ci.yml`፣ `quality.yml` እና `api-route-typecheck.yml` የ`pull_request` `edited`
eventን ይከታተላሉ፤ GitHub ይህን event ለሁለት የተለያዩ ነገሮች ይልካል፦

- **የbase ለውጥ** (retarget፣ በእያንዳንዱ release-freeze እንደሚደረገው)። event የ`changes.base` መረጃን ይይዛል። ሩጫው headን በአዲሱ base ላይ ልክ እንደ `synchronize` ያረጋግጣል፣ በshared concurrency group ውስጥ፣ ስለዚህ በአሮጌው base ላይ ያለውን ጊዜው ያለፈበትን ሩጫ ይሰርዛል።
- **የርዕስ ወይም የአካል ማርትዕ** (`changes.title` ወይም `changes.body`፣ `changes.base` የለም)። Bots ለእያንዳንዱ pull request ብዙ ጊዜ ያደርጉታል፦ Mergify የqueue ማጠቃለያውን በdrafts ውስጥ ይጽፋል፣ CodeRabbit ማጠቃለያውን ይጽፋል፣ Blacksmith app ደግሞ footer ያክላል። እንዲህ ያለው ሩጫ የራሱን concurrency group (`-metadata-edit-<run_id>`) ይወስዳል፤ ስለዚህ በዚያው head ላይ ያለውን እውነተኛ ሩጫ መሰረዝ አይችልም፣ እና `Merge integrity`ን ጨምሮ እያንዳንዱ job ይዘለላል። ሩጫው `skipped` በሚል ይጠናቀቃል።

ምንም ለውጥ ያልጠቀሰ `edited` event ሁሉንም ነገር ያስኬዳል።

የተዘለለ job ባልተገመገመው `name:` expression ይሰየማል፤ ስለዚህ እያንዳንዱ job ምርመራውን በስም የሚያነብ ተጠቃሚ (`Gate / CI`፣ `Gate / Quality`፣ `Merge integrity (changelog + generated
skills)`፣ `API Route Typecheck`) የexpression ስም አለው። ከዚያ የedit run የተዘለለ job የሚፈለገውን ስም በጭራሽ አይወስድም፣ እና የእውነተኛው run ቼክ ለbranch rules፣ Mergify እና omni-queue የዚያ ስም አዲሱ ሆኖ ይቆያል። የሚፈለገውን ስም የያዘ skipped check ለbranch rules እንደ passed እና ለMergify እንደ failed ይነበባል፤ ይህም #18961ን በአንድ አጋጣሚ (2026-11-04) dequeue አድርጎታል።
omni-queue `skipped` ብሎ የተጠናቀቀ run በዚያ head ላይ ያሉትን እውነተኛ runs እንዲተካ አይፈቅድም
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))። ይህ ውል በ
`tests/unit/ci-mergify-candidate.test.mjs` እና
`tests/unit/merge-queue/workflows.test.mjs` ተወስኗል።

### በacceptance reducer ውስጥ የተጠበቀ ማስረጃ

`scripts/quality/validate-release-acceptance.mjs` የቀረበውን plan እና
manifests ያሳንሳል፤ plan ሙሉውን release pipeline እንደሚሸፍን ግን አያረጋግጥም። ሪፖርቶቹ ያ plan
`VERIFIED` ቢሆንም እንኳ `releaseAcceptance: false` ብለው በግልጽ ያስቀምጣሉ። `release-acceptance.yml` workflow አሁንም እውነተኛ build፣ package፣ boot ወይም promotion receipts ሳይሆኑ shadow fixtures ይጠቀማል።

CLI retained evidenceን ለማረጋገጥ `--evidence-root` ይፈልጋል። Files እንደ `<evidence-root>/<artifact_id>/<member>` ይፈታሉ እና እንደ SHA-256 ይሰረዛሉ። ማስረጃ የሌለው PASS record፣ የጠፋ ወይም የተለወጠ file፣ አደገኛ path ወይም symlink ማረጋገጫን ያስቆማል። የጠፉ files ከባዶ የተሳኩ logs ጋር እኩል አይደሉም። ነባር SHA/run/attempt checks ራሳቸውን ችለው ይቀጥላሉ፤ የሚዛመዱ bytes ጊዜው ያለፈበትን receipt ማዳን አይችሉም። የfile integrity የexecution authenticity ወይም artifact promotion ማረጋገጫ አይደለም።

### የStatic scan ዝርዝር

Versioned npm-alias inventory እና static-scan membership በ
`config/quality/gate-manifest.json` ውስጥ ይገኛሉ። የscript ስሞችን እና ከ`package.json` ጋር የሚዛመዱ ትክክለኛ commands ለማረጋገጥ `npm run check:gate-manifest` ያስኪዱ፤ ጭማሪዎች፣ ማስወገዶች እና command drift በlocal hook እና በCI ውስጥ ባሉ change-classification jobs ሁለቱም ይወድቃሉ። Alias workflow job፣ matrix instance ወይም test case አይደለም፤ እነዚህ ቆጠራዎች እንደ ተቀያያሪ ሊቀርቡ አይገባም።

የተመረጡትን aliases ሳያስኬዱ ለመመርመር `npm run quality:scan -- --list` ወይም `npm run quality:scan:fast -- --list`
ይጠቀሙ። Runner የnpm entrypointን ይጠራል፤ ስለዚህ runtimeው (Bun በተዋቀረበት ቦታ ጨምሮ) ይጠበቃል።
Manifest ከእነዚያ profiles ውጭ ያሉ aliases በተለይ እንደሚጠሩ ይመዘግባል፣ እና maintenance commands በread-only scan profiles ውስጥ የተከለከሉ ናቸው።

እነዚህ profiles static scanን ብቻ ይሸፍናሉ። የproduct tests፣ coverage፣ packaging፣ external checks ወይም የcandidate ሙሉ release acceptance ማረጋገጫ አይሰጡም። Workflow admission የተያያዘውን
`config/quality/admission-policy.json` እና `scripts/quality/admission-verdict.mjs` ይጠቀማል። Release-observer profiles ተለይተው ይቆያሉ፤ ተፈጻሚ የሆኑ checks እና receipts በተናጠል ይመርምሩ። የሙሉ observer static commands በ`config/quality/release-green-static-profile.json` ውስጥ ተገልጸዋል፤ `audit:deps`፣ mutation-test selection እና translation checks ጨምሮ። Loader የnpm commandsን ከpackage.json እና ከmodeled CI/Quality declarations ጋር ያረጋግጣል፤ shell tokensን እንደ arguments ከማስኬድ ይልቅ driftን ይቀበልም። የሚፈለገው scanner SKIP/INCOMPLETE output PASSን ማረጋገጥ አይችልም። Profile የexternal exclusionsን ይመዘግባል፣ እና hosted coverage፣ test matrices፣ package ወይም deployment evidenceን አይተካም። ከዚህ በታች ያለው prose inventory ማጣቀሻ ነው፤ gate በእርግጥ እንደተሰራ ማስረጃ አይደለም።

Scripts በ`scripts/check/` (policy gates) እና በ`scripts/quality/` (ratchet engine) ስር ይገኛሉ። የCI የእውነት ምንጭ `.github/workflows/ci.yml` ነው።

### የRelease PR ፈጣን መንገድ (`quality.yml`)

`.github/workflows/quality.yml` በmain/release PRs፣ pushes ወደ `main`፣
dispatch እና merge groups ላይ CIን ያጠናቅቃል። PRs የመንገድ-ማጣሪያ ያላቸውን ፈጣን
ምርመራዎች ይጠቀማሉ። በቋሚነት የተሰናከለው ተደጋጋሚ build ተወግዷል፤ እውነተኛው
build/package/boot ምርመራዎች በCI ውስጥ እንደቀጠሉ ናቸው።
የunit suite እና vitest የሚካሄዱት በCI ውስጥ ብቻ ነው (`Unit Tests (N/16)` እና `Vitest`)።

| Job                                              | Scope                                                                                                        | Blocking       |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------- |
| `Docs Gates (fast-path)`                         | የDocs/code PRs፤ የAPI docs refs እና docs-all                                                                   | አዎ             |
| `Fast Quality Gates`                             | የCode PRs፤ ci.yml job የማያስኬዳቸው የstatic checks፣ new-code ratchets፣ TS7 ratchet፣ የተረሱ sibling tests (advisory) | አዎ             |
| `Impacted unit tests (TIA shadow)`               | የCode PRs፤ ለውጡ ተጽዕኖ ያሳደረባቸው unit tests፣ ለ#8084 እንደማስረጃ (`Gate / Quality` ውጭ)                                 | አይ             |
| `Merge integrity (changelog + generated skills)` | ያልተሰናዱ PRs፤ changelog እና generated skill sync                                                                | አዎ፣ forksን ጨምሮ |

#### የተረሱ sibling tests ሪፖርት

`npm run check:forgotten-sibling-tests` እንደ advisory step የ`Fast Quality Gates` አካል ሆኖ ይሰራል፣ እና
ከtest-impact map በስተጀርባ ያለውን import resolver እንደገና ይጠቀማል።
ለእያንዳንዱ የተለወጠ production module፣ candidate
test ከpull-request diff ውስጥ በሌለበት ጊዜ የሚወስኑ
`changed module/symbol -> static consumer -> candidate sibling test` ሰንሰለቶችን ያቀርባል። የMarkdown ማጠቃለያው እና JSON ውጤቱ ከማንኛውም የማገድ ማስጀመሪያ በፊት ለማስተካከያ እንደ
`forgotten-sibling-tests` workflow artifact ይቀመጣሉ።

Barrel re-exports እና dynamic imports የresolution diagnostics ብቻ ናቸው፤ በምንም ጊዜ የሚያግድ
finding አይፈጥሩም። የተገመገሙ exceptions የሚገኙት በ
`config/quality/forgotten-sibling-allowlist.json` ውስጥ ነው። እያንዳንዱ entry consumer እና candidate
test መጥቀስ፣ የተወሰነ rationale መስጠት፣ እና ወደ GitHub issue ወይም pull request አገናኝ
ማካተት አለበት። ቅርጹ የተበላሸ entries በአለመፍቀድ ይወድቃሉ። Exceptions የተሰረዘ candidate test ወይም `.skip`/`.todo` የሚጨምር diffን ማፈን አይችሉም፤
የassertion ማዳከም እና ሌሎች masking ጉዳዮች በተናጠል በሚያግደው
`check:test-masking` gate ኃላፊነት ስር ይቆያሉ።

### Job: `lint`

በ`main` ወይም `release/**` ላይ በተፈቀዱ PRs ውስጥ ለcode changes ይሰራል። በመውደቅ ጊዜ
mergeን ያግዳል።

| ስክሪፕት (`npm run ...`)             | የሚያረጋግጠው                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | እገዳ                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `check:node-runtime`              | የNode.js ስሪት በሚደገፈው ክልል ውስጥ መሆኑን                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | አዎ                                      |
| `check:cycles`                    | በሁሉም `src/` + `open-sse/` ላይ ያሉ ክብ ማስመጣቶች (በAST ላይ የተመሠረተ፣ tsconfig `paths` ተፈትቷል)። ማንኛውም ዑደት በሚኖርበት ጊዜ Bare 1 ይመልሳል (ከ#15281 ጀምሮ በfail-closed መርህ) እና SCCsን ይዘረዝራል። `check:cycles:ratchet` (CI የሚያስኬደው) በ`quality-baseline.json` ውስጥ ካለው `metrics.cycles` ጣሪያ በላይ ሲያልፍ ያግዳል — በአሁኑ ጊዜ 14 ነው፣ `direction: down` ስለሆነ መቀነስ ብቻ ይችላል (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                   | አዎ (ratchet)                            |
| `check:boundary`                  | `open-sse → src` ጥገኝነት፦ ከኤንጂኑ ወደ መተግበሪያው የሚደረጉ ልዩ ከፋይል-ወደ-ፋይል ማስመጣቶች (`scripts/quality/measure-boundary.mjs`; የጠርዝ ዝርዝሩ የv4 core/module-split ማስተካከያ የሚቀሩ ሥራዎች ዝርዝር ነው)። Bare = የምክር ሪፖርት (ከ`quality:boundary` ጋር ተመሳሳይ)። `check:boundary:ratchet` (CI የሚያስኬደው፣ በ`quality.yml` ፈጣን-መግቢያዎች ratchet ዙር ውስጥም ያለው) በ`quality-baseline.json` ውስጥ ካለው `metrics.boundaryOpenSseToSrc` ጣሪያ በላይ ሲያልፍ ያግዳል — በተለካው 771 ላይ ተመሥርቶ ተጀምሯል፣ `direction: down` ነው፤ `--update` ዋጋውን ዝቅ ማድረግ ብቻ ይችላል፤ በPRዎች ላይ ከመነሻው ጋር የሚዛመድ (`--base-ref`፣ ከዚህ በታች ይመልከቱ)                                                                                                                                                                                                                                                              | አዎ (ratchet)                            |
| `check:route-validation:t06`      | በሁሉም መንገዶች ላይ የZod ስኪማዎች መኖራቸውን (የTier 6 ፖሊሲ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | አዎ                                      |
| `check:any-budget:t11`            | `@ts-expect-error // any` ቆጠራው ከበጀት ገደቡ አይበልጥም (Tier 11 ካትራካ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | አዎ                                      |
| `check:provider-consistency`      | በ`providers.ts` ውስጥ ያለ እያንዳንዱ አቅራቢ በ`providerRegistry.ts` ውስጥ ተመሳሳይ ግቤት አለው (እንዲሁም በተፈቀደው ዝርዝር ውስጥ በተቃራኒውም ይሠራል)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | አዎ                                      |
| `check:model-lifecycle`           | በእጅ የሚጠበቁት ሦስቱ የራውቲንግ ሰንጠረዦች ከተመዘገበው የሕይወት ዑደት ቅጽበተ-ነገር (#11503) ጋር ተጣጥመው ይቆያሉ፦ `FITNESS_TABLE` (`taskFitness.ts`) በ`REGISTRY` ሊመራ የሚችል የተቋረጠ መለያ አያስመዘግብም፤ እያንዳንዱ `BUILT_IN_ALIASES` ዒላማ በ`REGISTRY` ውስጥ ይገኛል እና ከተቋረጡ መለያዎች ቅጽበተ-ነገር ውስጥ አይገኝም፤ አሁንም በ`REGISTRY` ውስጥ ያለ እያንዳንዱ የተቋረጠ መለያ ወደ ሌላ ይተላለፋል ወይም በ`allowedRetiredInCatalog` ይዘረዘራል፤ እና ምንም `DEFAULT_DEGRADATION_MAP` ምንጭ ወይም ዒላማ በዚያ ቅጽበተ-ነገር ውስጥ እንደተቋረጠ አይታይም። ይህ ሞዴል በአሁኑ ጊዜ በቀጥታ ከሚያገለግል የላይኛው አቅራቢ እየቀረበ መሆኑን አያረጋግጥም። ከመስመር ውጭ — ከ`config/quality/model-lifecycle.json` ጋር ያወዳድራል፤ ይህም በእጅ በ`npm run quality:refresh-model-lifecycle` ይታደሳል (ኔትወርክ ያስፈልጋል፤ በCI ውስጥ አልተገናኘም)። `allowedRetiredInCatalog` የቀሪ ሥራ መቀነሻ ራቼት ነው፦ ግቤት የሚጨመረው የክትትል ጉዳይ ካለ ብቻ ነው።                                                                             | አዎ                                      |
| `check:fetch-targets`             | በደንበኛው በኩል ባለው `src/` ውስጥ ያለ እያንዳንዱ `fetch("/api/...")` ወደ እውነተኛ `route.ts` ይመራል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | አዎ                                      |
| `check:deps`                      | በማከማቻው ውስጥ ባለ እያንዳንዱ `package.json` ውስጥ በ`npm install` ሊጫኑ የሚችሉ ሁሉም ጥገኛዎች በ`dependency-allowlist.json` ውስጥ አሉ፤ አዲስ ያልተሰኩ ወይም በስም ብቻ የተመሳሰሉ ጥቅሎች ይጠቆማሉ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | አዎ                                      |
| `audit:deps`                      | የአምስቱም ገለልተኛ የመቆለፊያ ፋይሎች npm ኦዲት (ሩት፣ Electron፣ OpenCode plugins v1/v2 እና provider)። ከፍተኛ እና ወሳኝ የደህንነት ማሳሰቢያዎች ከእነዚህ ሩቶች `package.json` ወይም `package-lock.json` የሚቀይር የመጎተቻ ጥያቄ እና እያንዳንዱ የPR ያልሆነ ሩጫ ላይ መከላከያ ይሆናሉ (የሌሊት Release-Green የመነሻ-ቀይ ሁኔታን ይከፍታል)፤ ሌሎች የመጎተቻ ጥያቄዎች ግን ማስጠንቀቂያ ያገኛሉ። በ`config/quality/dependency-audit-exceptions.json` ውስጥ ያሉ የተገመገሙና ጊዜያቸው የሚያበቃ ልዩ ፈቃዶች (ከ`check:vuln-ratchet` ጋር የሚጋሩ) በልማት-ብቻ ጥቅል ላይ የተዘረዘሩ፣ ወሳኝ ያልሆኑ ማሳሰቢያዎችን ሊሸፍኑ ይችላሉ፤ ከዚህ በታች ያለውን “የጥገኝነት ማሳሰቢያ ልዩ ፈቃዶች” ይመልከቱ። የጎደሉ ወይም ያልተሳካ ኦዲቶች INCOMPLETE ናቸው እና መከላከያ ይሆናሉ። በየወሰኑ ክልሎች የሚያገለግሉ የመቆለፊያ ሃሽዎችና ሪፖርቶች ይጠበቃሉ።                                                                                                                                                                                     | አዎ                                      |
| `check:lockfile`                  | `package-lock.json` ንጽህና — https ሬጅስትሪ፣ የንጽህና ሃሽዎች፣ ምንም የአስተናጋጅ መሻሻያዎች የሉም                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | አዎ                                      |
| `check:licenses`                  | ለምርት ጥገኞች የSPDX ፈቃድ የተፈቀዱ ዝርዝር                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | አዎ                                      |
| `check:tracked-artifacts`         | ምንም የግንባታ ቅርሶች / በኮሚት የተደረጉ የ`node_modules` ሲምሊንኮች የሉም (እንዲሁም በhusky pre-commit ውስጥ ይሰራል፤ pre-push ሆን ተብሎ ቀላል ነው — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | አዎ                                      |
| `check:ai-attribution`            | በPR ኮሚቶች፣ ርዕስ ወይም ይዘት ውስጥ ምንም የAI/bot `Co-Authored-By` ተጨማሪ መስመር ወይም የAI ማመንጨት ግርጌ የለም — ጠንካራ ደንብ #16 (ለPR→`release/**` በ`quality.yml` ፈጣን-መከላከያዎች ዙር ውስጥ — የክስተቱን ይዘት ያነባል፣ ከPR ውጭ ምንም አያደርግም — እና ለPR ብቻ በ`ci.yml` lint ውስጥ ለPR→`main` እርምጃ፤ እንዲሁም የhusky `commit-msg` hook፤ ሰው ተባባሪ ደራሲዎች ይፈቀዳሉ፤ #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:vitest-exclusions`         | እያንዳንዱ የVitest ማግለያ የመከታተያ ጉዳይ ይጠቅሳል እና በ`config/quality/vitest-exclusions.json` ውስጥ ይታያል (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | አዎ                                      |
| `check:file-size`                 | የምንጭ ፋይሎች (`.ts`/`.tsx` በ`src/`፣ `open-sse/`፣ `electron/`፣ `bin/` ውስጥ) በ`cap` ገደብ ውስጥ ይቆያሉ፣ እና የሙከራ ፋይሎች (`*.test.ts(x)`) በ`testCap` ውስጥ ይቆያሉ፤ በ`file-size-baseline.json` ውስጥ የታሰሩ ፋይሎች (`frozen` / `testFrozen`) ከተመዘገበው መጠናቸው በላይ ማደግ የለባቸውም                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | አዎ                                      |
| `check:error-helper`              | በexecutors/handlers ውስጥ ያሉ የስህተት ምላሾች `buildErrorBody()` / `sanitizeErrorMessage()`ን ይጠቀማሉ (ጥብቅ ደንብ #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | አዎ                                      |
| `check:migration-numbering`       | የሚግሬሽን ፋይል ስሞች፦ የቆዩት `001`–`241` ተከታታይ ቁጥሮች ተቆልፈዋል፣ አዳዲስ ፋይሎችም `YYYYMMDDHHMMSS_<description>.sql` ናቸው። ከPR መነሻ ስሪት ጋር በማነጻጸር የተሰረዘ ሚግሬሽን፣ ያለ የተኳኋኝነት መግቢያ እንደገና የተሰየመ ሚግሬሽን፣ እንዲሁም ከቅደም ተከተል ውጭ የሆነ ወይም የመጨረሻው ስኪማ እንደሚገባው የማይገናኝ በመሆኑ የተስተካከለ ሚግሬሽን ውድቅ ያደርጋል። እንዲሁም commit በ`src/lib/db/migrations/` ስር ያለ ፋይል ሲያካትት በhusky pre-commit hook ውስጥ ይሰራል (ስሞችን፣ ድግግሞሾችን እና የተቆለፈውን ተከታታይ ብቻ ይመረምራል፤ ከመነሻ ስሪቱ ጋር የሚደረገው ንጽጽር በCI ውስጥ ይቆያል — #20578)                                                                                                                                                                                                                                                                                                                                                       |
| `check:public-creds`              | ከ`publicCreds.ts` ውጭ ቀጥተኛ OAuth `client_id`/`client_secret` ወይም Firebase Web ቁልፎች የሉም (ጥብቅ ደንብ #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | አዎ                                      |
| `check:db-rules`                  | ከ`src/lib/db/` ሞጁሎች ውጭ raw SQL የለም፤ ከ`localDb.ts` የbarrel-imports አይፈቀዱም (ጥብቅ ደንቦች #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | አዎ                                      |
| `check:known-symbols`             | በdispatch tables ውስጥ የተመዘገቡ የprovider executors፣ የrouting strategies እና translators በዲስክ ላይ ካሉ ፋይሎች ጋር ይጣጣማሉ — የተተዉ ወይም ያልታወቁ ምልክቶች የሉም                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | አዎ                                      |
| `check:route-guard-membership`    | የልጅ ሂደት የሚያስነሳ እያንዳንዱ route በ`isLocalOnlyPath()` ይመደባል (ጥብቅ ደንቦች #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | አዎ                                      |
| `check:test-discovery`            | በሪፖው ውስጥ ያለ እያንዳንዱ `*.test.ts` / `*.spec.ts` ፋይል ቢያንስ በአንድ የሙከራ አሂድ ማስኬጃ ይሰበሰባል (የመቆጣጠሪያ መርህ፦ በ `test-discovery-baseline.json` ያለው የተተዉ ዝርዝር መቀነስ ብቻ ይችላል)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | አዎ                                      |
| `check:test-tla-order`            | በ `tests/unit` ስር ያለ ምንም `node:test` ፋይል ሙከራ ከመመዝገቡ በፊት የከፍተኛ-ደረጃ `await` አይደርስበትም፣ ከዚያም ተጨማሪ ሙከራ አይመዘግብም (#18045፤ የመቆጣጠሪያ መርህ፦ `test-tla-order-allowlist.json` መቀነስ ብቻ ይችላል)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | አዎ                                      |
| `check:agent-skills-sync`         | የተፈጠሩ የagent-skills ቅርሶች ከምንጫቸው ካታሎግ ጋር ይጣጣማሉ (ልዩነት የለም)። የልቀት ሁነታ እያንዳንዱን ክህሎት ይመረምራል፤ የባህሪ PR (`pr` mode) የተፈጠረ ጽሑፉ የሚያርማቸውን ክህሎቶች ብቻ ይመረምራል — [የተፈጠሩ ፋይሎች እና የተመነጩ መነሻ መስመሮች](#generated-files-and-derived-baselines-written-at-release) ይመልከቱ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | የአቅራቢ አርማዎች/ንብረቶች የተመዘገበ የመነሻ ማረጋገጫ መዝገብ ይይዛሉ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `lint:json`                       | የJSON ማዋቀሪያ ፋይሎች ይተነተናሉ እና የሪፖውን የlint ደንቦች ያሟላሉ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `typecheck:core`                  | ያለ ስህተት የTypeScript ማጠናቀር (የምክር ማስጠንቀቂያዎች ብቻ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | አዎ                                      |
| `typecheck:noimplicit:core`       | ጥብቅ `noImplicitAny` — ወደፊትን የሚመለከት፤ ቀድሞ የነበሩ ብዙ የጥሪ ቦታዎች አሁንም ማብራሪያዎችን ይፈልጋሉ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | **ምክረ ሐሳብ** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` በ`src/app/(dashboard)/**` ላይ ብቻ የተገደበ (#7033) — የ`typecheck:core` የተመረጠው 27-ፋይል የመፍቀጃ ዝርዝር ምንም dashboard TSX አያካትትም፣ እንዲሁም `next build` እንኳ የአይነት ምርመራ አያደርግም (`next.config.mjs` `ignoreBuildErrors: true` ያዘጋጃል)፤ ስለዚህ እዚያ የሚከሰቱ የተነጠሉ-መለያ ማሽቆልቆሎች (#6625/#6909) በCI አይታዩም ነበር። ከተቀዘቀዘ የእያንዳንዱ ፋይል/TS-ኮድ ብዛት መነሻ መስመር (`config/quality/dashboard-typecheck-baseline.json`፣ ከ`check:known-symbols` ጋር ተመሳሳይ የአሮጌነት-ማስፈጸሚያ ንድፍ) ጋር ልዩነት ያደርጋል — ከመነሻ መስመሩ በላይ የሚጨመሩ አዳዲስ ስህተቶች ብቻ ጌቱን ያሳልፉታል፤ ቀድሞ የነበረ ስህተት ሲስተካከል `--update` በመጠቀም ቁጥሩን ዝቅ ያድርጉ።                                                                                                                                                                                                                                                 | አዎ                                      |
| `check:build-typecheck`           | በ`tsconfig.build.json` ላይ የሚደረግ የመላው መተግበሪያ የምርት አካባቢ የአይነት ምርመራ (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`)፤ የ`typecheck:core` 27-ፋይል የመፍቀጃ ዝርዝርና dashboard ጌቱ የማይሸፍኑትን ክፍል ይመረምራል። ከ`config/quality/build-typecheck-baseline.json` ጋር ልዩነት ያደርጋል፤ አዲስ ወይም የጨመረ በእያንዳንዱ (ፋይል፣ ኮድ) የስህተት ብዛት ይህን ጌት ያሳንሳል፣ የቀነሰ ብዛት ግን ቁጥሩን እንዲያስተካክሉ ይጠይቃል። ሩጫው አዲስ ወይም የጨመረ ጥንድ እስካለው ድረስ `--update` እምቢ ይላል፣ `--force-regressions` ካልተሰጠ በስተቀር፤ እንዲሁም አዲስ ዝም የተባለ ፋይል ካለ `--force-nocheck` ካልተሰጠ እምቢ ይላል። ስለዚህ አረንጓዴ ውጤት ለማግኘት መነሻ መስመሩን ማስፋትና ቋሚ ዝምታ መፍቀድ ሁለት የተለያዩ ሆን ተብለው የሚደረጉ እርምጃዎች ናቸው። ባዶ `--force` ውድቅ ይደረጋል። እንዲሁም አንድ ፋይል የሚጠቀምበት ምንም የምርመራ ውጤት ስለማያሳይ እና በሌላ መልኩ ከሁሉም ጌቶች የማይታይ ስለሚሆን፣ የግንባታ ክልሉን `@ts-nocheck` በመጠቀም ከ`config/quality/ts-nocheck-baseline.json` ጋር ይመረምራል። | አዎ                                      |

#### ሁለቱ የአይነት ምርመራ ፕሮግራሞች በተለያየ መንገድ ይመልሳሉ

`typecheck:core` እና `check:build-typecheck` በተለያዩ አማራጮች የተለያዩ
ፕሮግራሞችን ያጠናቅራሉ፣ እና ያው ፋይል በአንዱ ንጹሕ ሆኖ በሌላው ደግሞ
በስህተቶች ሊሞላ ይችላል።

`tsconfig.build.json` `"strict": false` ያዘጋጃል፣ ስለዚህ `noImplicitAny` ጠፍቷል። የcore
ውቅረት የተመረጠ 27-ፋይል የመፍቀጃ ዝርዝርን በበለጠ ጥብቅ አማራጮች ያጠናቅራል፣ እና
የእያንዳንዱን ግቤት የማስመጫ ግራፍ ይከተላል። ስለዚህ በbuild ፕሮግራሙ ውስጥ
ፈጽሞ የማይታዩ ፋይሎች እዚያ አሁንም ይመረመራሉ።

ውጤቱ አንድ ፋይል አይነት ያለው መሆኑን ሲወስኑ ጠቃሚ ነው፦ **በ
`check:build-typecheck` ስር ዜሮ የምርመራ ውጤቶች መኖራቸው ዜሮ ማለት
አይደለም።** `@ts-nocheck` ከ26 ፋይሎች ላይ ሲወገድ 23ቱ በbuild ፕሮግራሙ
ንጹሐን ሆነው ታዩ፤ ከእነዚህ ውስጥ 16ቱ ግን በጥብቁ ፕሮግራም ውስጥ ወደ
120 የሚጠጉ implicit-any ስህተቶችን አሳዩ። አንድ ፋይል ንጹሕ ነው ብለው
ከመወሰናቸው በፊት ሁለቱንም ይመርምሩ።

### ሥራ፦ `quality-gate`

ከ`lint` በኋላ ይሠራል (የlint ሥራውን ESLint ሪፖርት ያነባል)፣ ከunit shard ሥራዎችና
ከ`test-coverage` ጋር በትይዩ፤ የcoverage ሥራ እስኪጠናቀቅ አይጠብቅም። ካልተሳካ ውህደትን ያግዳል።

| ስክሪፕት                        | የሚያረጋግጠው                                                                                                                                               | ማገድ                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| `quality:collect`            | `quality-metrics.json` ያወጣል (ከ lint ሥራ ሪፖርት የተገኙ የESLint ማስጠንቀቂያ/ስህተት ቆጠራዎች፣ OpenAPI እና i18n UI ሽፋን፤ በዚህ ሥራ ውስጥ የሽፋን ሪፖርት የለም)                         | አዎ (ከ ratchet በላይ ያለ የቀድሞ ደረጃ) |
| `quality:ratchet`            | በ `quality-baseline.json` ውስጥ ያለ እያንዳንዱ መለኪያ `coverage.*` ሳይጨምር አልተባባሰም (`--allow-missing --except coverage.`፤ የESLint ማስጠንቀቂያዎች ≤ የመነሻ ደረጃ)           | አዎ                             |
| `check:duplication`          | የኮድ ድግግሞሽ (jscpd@4) በ `quality-baseline.json` ውስጥ ካለው የመነሻ ደረጃ አይበልጥም                                                                                  | አዎ                             |
| `check:complexity`           | በፋይል ደረጃ ያለ የሳይክሎማቲክ ውስብስብነት ከገደቡ አይበልጥም (የcore ESLint `complexity` + `max-lines-per-function`)                                                        | አዎ                             |
| `check:cognitive-complexity` | የኮግኒቲቭ ውስብስብነት ratchet (`eslint-plugin-sonarjs`) — የተለየ የESLint ሂደት፤ CI ሁለቱንም እንደ አንድ `check:complexity-ratchets` ደረጃ ያስኬዳል                            | አዎ                             |
| `check:dead-code`            | ጥቅም ላይ ያልዋሉ exports / ፋይሎች ratchet (knip) ከመነሻ ደረጃው ጋር ሲነጻጸር አይባባስም                                                                                    | አዎ                             |
| `check:compression-budget`   | የመጭመቂያ መመዘኛ በጀት — ለእያንዳንዱ ሞተር የቶከን ቁጠባ ዝቅተኛ ደረጃዎች አይባባሱም                                                                                               | አዎ                             |
| `check:type-coverage`        | የተተየበ መቶኛ ratchet (`type-coverage`) አይባባስም፤ በአብዛኛው `typecheck:noimplicit:core`ን ይተካል                                                                   | አዎ                             |
| `check:codeql-ratchet`       | የተከፈቱ የCodeQL ማንቂያዎች ቆጠራ አይባባስም (`gh api`ን በመጠቀም ያነባል፤ ቶከን ከሌለ በረጋ ሁኔታ ይዘላል) — የማደሻ ድግግሞሽ እና በእጅ የማስነሳት መንገድ፦ ከታች ያለውን "CodeQL ratchet" ይመልከቱ          | አዎ                             |
| `check:type-scale-ratchet`   | የKit የአይነት ሚዛን፦ ከ12 px በታች ያሉ መጠኖች እና `font-bold` በ `src/` ውስጥ ብቻ ወደ ታች ይሄዳሉ (`typeScaleSubFloorSizes`, `typeScaleFontBold`)፤ በpre-commit hook ውስጥም አለ | አዎ                             |

#### የሽፋን ratchet በ `test-coverage` ውስጥ ይሰራል

የ `quality-baseline.json` `coverage.*` መለኪያዎች በ `quality-gate` ውስጥ አይመዘኑም።
የ `test-coverage` ሥራ ("Coverage") እነሱን ራሱ ይመዝናል፤ ይህም የተዋሃደውን
ሪፖርት (`coverage/coverage-summary.json`) ከሚገነባው ደረጃ በኋላ ወዲያውኑ ነው፦

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ስማቸው በprefix የሚጀምሩ መለኪያዎችን ያስቀራል፤ `--except <prefix>`
  ሌሎችን እያንዳንዱን መለኪያ ያስቀራል (`scripts/quality/lib/metric-filter.mjs`)። በ `--only coverage.`
  ሰብሳቢው የሽፋን ማጠቃለያውን ብቻ ያነባል፤ ሌላ ምንም ነገር አይነበብም፦ የESLint ፍለጋም ሆነ የlint
  artifact የለም፤ ስለዚህ `test-coverage` በ `lint` ላይ አይመሰረትም።
- በ `test-coverage` ውስጥ ያለው ሩጫ ጥብቅ ነው፦ `--allow-missing` የለውም፤ ስለዚህ ሪፖርቱ ያልያዘው
  የመነሻ ደረጃ `coverage.*` መለኪያ ሥራውን ያሳጣል። ምንም የመነሻ ደረጃ መለኪያ የማይመርጥ ማጣሪያ
  (በprefix ውስጥ ያለ የፊደል ስህተት) ያለምንም መለኪያ እንደተሳካ ከመቀጠል ይልቅ 2 በመውጫ ኮድ ይወጣል።
- በመነሻ ደረጃው ያለ እያንዳንዱ መለኪያ በትክክል በአንዱ ከሁለቱ ሥራዎች ይመዘናል፤
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` የመነሻ ደረጃውን እና `ci.yml`ን ያነባል፣ ከዚያም
  ሁለቱ ክፍሎች እንደሚደራረቡ ወይም አንድ መለኪያ እንደሚተው ሲያገኝ ይሳካል።

የመከፋፈሉ ምክንያት፦ `quality-gate` የሽፋን ማጠቃለያውን ለማንበብ ብቻ `test-coverage`ን መጠበቅ
ይኖርበት ነበር፤ ይህም ሙሉውን ሥራ በCI ወሳኝ መንገድ መጨረሻ ላይ ያደርገው ነበር። እንዲሁም `--allow-missing`
የሌለ የሽፋን ሪፖርትን የሽፋን ratchet እንደተዘለለ ያደርግ ነበር። አሁን ያሉት ወሳኝነታቸው የተወሰነ
ratchet ሂደቶች በunit shard ወይም በሽፋን ሥራ ላይ የሚከሰተውን ሁሉ ያስኬዳሉ። የሽፋን መቀነስ
የ `test-coverage` ሥራን ("Coverage" የሚለውን ምርመራ) ያሳጣል፤ ከአሁን በኋላ "Quality Ratchet"ን አያሳጣም።

#### የUnit ሽፋን፦ በshard የተዋሃደ

እያንዳንዱ `test-unit` shard የራሱን ጥሬ V8 ሽፋን ያጣምራል፤ `test-coverage` ደግሞ
16 ውጤቶችን ወደ ውሳኔ ሪፖርቱ ያጣምራል። በእያንዳንዱ ክስተት (pull request፣ push፣ omni-queue
candidate፣ `merge_group`፣ dispatch)፦

- እያንዳንዱ shard ስብስቡን በጥሬ V8 ሽፋን ያስኬዳል፣ ያሸገዋል (`prepare-v8-coverage.mjs pack`)፣
  የታሸገውን artifact ወደ አንድ ከፊል ድምር ያጣምራል (`prepare-v8-coverage.mjs merge-shard`፣
  admission፣ verification እና fold `prepare` የሚጠቀምባቸውን ተመሳሳይ ሂደቶች በመጠቀም)፣ ከዚያም
  `coverage-partial-<attempt>-<shard>` ብሎ ይጭነዋል። ከፊሉ የተጣመረበትን የታሸገ ጥሬ manifest
  (`pack-manifest.json`፣ byte ለ byte) ይይዛል። የተሳካ shard ሌላ ምንም ነገር አይጭንም፤ ያልተሳካ shard ግን
  ጥሬ ፋይሎቹን እንደ `failed-unit-coverage-<attempt>-<shard>` አሁንም ይጭናል፤
- `test-coverage` የእያንዳንዱን shard አምራች በ `select-v8-coverage.mjs <receipt> 16
partial` ይመርጣል (የshard የቅርብ ጊዜ ሙከራ፣ የተሳካ፣ የpackaging፣ merge እና upload
  ደረጃዎቹ የተጠናቀቁ፤ ጥሬ artifacts የተከተሉት ሕግ በራሱ receipt policy
  `v8-shard-partial-provenance-v1` ስር)፣ እነዚያን 16 partials በartifact id ያወርዳል፣ ያጣምራቸዋል
  (`prepare-v8-coverage.mjs combine`)፣ ከዚያም ከላይ በተገለጹት thresholds እና የሽፋን ratchet ጋር የc8 ሪፖርትን ያመነጫል።

በመዝጋት ይሳካል። `combine` ከፊል ፋይል በሌለበት፣ የተለየ ሙከራ፣ ሩጫ ወይም እጩ በሆነበት፣ በተቀየረበት (የታሸገ ወይም ጥሬ ሃሽ)፣ በከፊል ፋይል ስም ስር ያለ ጥሬ አርቲፋክት በሆነበት፣ ደረሰኙ ከመረጠው አንዱ ባልሆነበት፣ ከሌሎቹ በተለየ የcheckout root ስር በተዋሃደበት፣ ወይም ከሚይዘው የታሸገ ማኒፌስት ውጭ ያሉ ጥሬ ግብዓቶችን፣ ባይቶችን ወይም የእጩ ምንጮችን በሚገልጽበት ጊዜ ሥራውን `c8` ከመሮጡ በፊት ያቆማል። `prepare` እና `merge-shard` በጥሬ አርቲፋክት ስም ስር ያለ ከፊል ፋይልን አይቀበሉም፣ እና የሚጠበቀው እያንዳንዱ shard መሳሪያ የተገጠመለት coverage ማምጣት አለበት። ከታሸገው ማኒፌስት ጋር የሚደረገው ማረጋገጫ ገላጭ ነው፤ ከፊሉ እና የያዘው ማኒፌስት እንደሚስማሙ ያረጋግጣል እንጂ ከእነዚያ ጥሬ ፋይሎች ተዋህዶ እንደተፈጠረ አያረጋግጥም፤ ስለዚህ ከፊል ፋይል ተጭበርብሮ ከዚያም ተመሳሳይ ማኒፌስት በማያያዝ እንደገና ቢታሸግ ያልፋል፣ ልክ እንደበፊቱ የተጭበረበረ ጥሬ አርቲፋክት እንዳለፈው። `tests/unit/build/v8-shard-partials.test.mjs` እና
`tests/unit/build/v8-partial-selection.test.mjs` እነዚህን እምቢታዎች በሙከራ ያረጋግጣሉ፤
`tests/unit/build/ci-coverage-per-shard.test.mjs` የሥራ ፍሰቱን በሙከራ ያስረግጣል እና እርምጃዎቹን ከመጀመሪያ እስከ መጨረሻ ያስኬዳል።

በእውነተኛ ሩጫዎች (46251359087 እና 46277472990) ላይ የተለካው፦ ከፊል ፋይል 25–29 MB ይመዝናል፣ የshard ጥሬ አርቲፋክት ግን 2.6–2.8 GB ይመዝን ነበር። Shard 40–70 s ተጨማሪ ይወስዳል፤ `merge-shard` 55–90 s ይወስዳል፣ እሱ የተካው ጥሬ ሰቀላ ግን 15–26 s ይወስድ ነበር። ውህደቱ ውስጡ የተካተተበት በጣም የዘገየው shard 27.8 ደቂቃ ወስዷል፤ ይህም በእያንዳንዱ event ላይ ከ`test-unit` የ35 ደቂቃ ገደብ በግምት 7 ደቂቃ ያነሰ ነው። የውህደት እርምጃው ሁለት ገደቦች አሉት፤ ስለዚህ የተንጠለጠለ ውህደት እርምጃውን ያሳካል እና shard-ው አሁንም ጥሬ ፋይሎቹን ይይዛል፦ ትዕዛዙ በሥራው shell ውስጥ `timeout --kill-after=30s 300` ስር ይሠራል፣ የእርምጃው 6-ደቂቃ `timeout-minutes` ደግሞ የrunner agent የመጨረሻ መከላከያ ሆኖ ይቆያል። Shard 3 የcandidate b156 ሲንጠለጠል የagent ገደብ ብቻውን አልሠራም (job 142010779551፣ ከ30 ደቂቃ የjob ገደብ በኋላ ተሰርዟል)። የእያንዳንዱ V8 isolate heap 2048 MB ነው፤ ዋናው thread እና እስከ 4 የማረጋገጫ threads በrunner 16 GB ውስጥ ይቆያሉ፣ እያንዳንዳቸው 8192 MB ቢሰጣቸው ግን 40 GB ያስፈልግ ነበር። ጊዜው በ`test-coverage` ይመለሳል፤ ከእንግዲህ ጥሬ አርቲፋክቶቹን አያወርድም (126–259 s፤ 21.8 GB ፋይሎች ሳይሆኑ 211 MB ከፊል ፋይሎች)፣ ከዚያ እርምጃ በፊት የrunner ዲስክን ከእንግዲህ አያስለቅቅም (52–147 s፤ hosted runner ያ እርምጃ ከመሮጡ በፊት 87 GB ነፃ ቦታ ነበረው)፣ እንዲሁም ጥሬውን fold ከእንግዲህ አያስኬድም፤ ይህም Merge + report + gate 711–764 s እንዲወስድ ያደርግ ነበር፤ `combine` 26–29 s ወስዷል።

**በቁጥሮቹ ላይ አንድ ለውጥ።** የእያንዳንዱ shard fold በእያንዳንዱ function እያንዳንዱ offset ላይ በሁሉም ጥሬ ግብዓቶች ሙሉ fold ከሚሰጠው የexecution count ጋር ይስማማል (በዚያ ሩጫ 87,079 functions ተነጻጽረዋል፣ የተለየ count ያለው አንድም የለም)፣ እንዲሁም statements፣ lines እና functions ላይ ተመሳሳይ ነው፤ እነዚህም ተመሳሳይ ነበሩ። ነገር ግን አጎራባች ranges እንዴት እንደሚደራረቡ ላይ አይስማማም፤ የmerge ቤተ-መጽሐፍት በእያንዳንዱ ደረጃ ተመሳሳይ count ያላቸውን አጎራባች ranges ያጣምራል፣ ስለዚህ የመደራረቡ አወቃቀር ናሙናዎቹ በሚገናኙበት ቅደም ተከተል ይወሰናል፣ እና c8 በእያንዳንዱ range አንድ branch ይቆጥራል። በዚያ ሩጫ የእያንዳንዱ shard fold 1,360 ተጨማሪ covered branches እና በጠቅላላ 1,359 ተጨማሪ branches ቆጥሯል፤ 84.86% ወደ 84.93% (+0.07 ነጥብ) ሆኗል። ይህ የዘዴ አንድ ጊዜ ለውጥ ነው እንጂ ጫጫታ አይደለም፤ ተመሳሳይ ግብዓቶችን በሙሉ fold ውስጥ እንደገና በማደራጀት በ159 ጥሬ ፋይሎች ናሙና ውስጥ የbranch count ቢበዛ በ10,838 ውስጥ በ5 ብቻ ተንቀሳቅሷል። የcoverage ratchet በዚህ ምክንያት አይንቀሳቀስም፤ `coverage.branches` (baseline 65.08፣ direction up) የሚያሳካው በመቀነስ ጊዜ ብቻ ነው፣ እና `--require-tighten` የምክር ብቻ ሲሆን `_policy.requireTighten` ደግሞ `false` ነው (የvelocity ደረጃ)። Baseline በrelease እንደገና ይለካል፣ በዚህ ለውጥ ግን አይለካም።

**ለውጡ እንዴት እንደተወሰነ።** እስከ ለውጡ ድረስ የእያንዳንዱ shard merge በpull request ላይ ከሙሉ fold ጎን በshadow ይሠራ ነበር፣ እና `scripts/ci/compare-v8-coverage-shadow.mjs` ሁለቱን ያነጻጽር ነበር (አርቲፋክቱ `coverage-shadow-compare`፣ ለ14 ቀናት ይቀመጣል)። የ`acceptable` መስፈርቱ የbranch totals በተለካው የቅደም ተከተል ጫጫታ (ከreference 0.05%) ውስጥ እንዲቆዩም ይጠይቅ ነበር፤ ከላይ የተገለጸው የመደራረብ ልዩነት ግን በተፈጥሮው ይህን ያልፋል፣ ስለዚህ የለውጡ መስፈርት `equivalent` ነው፦ ተመሳሳይ ግብዓቶች፣ scripts፣ functions እና source maps፣ በእያንዳንዱ offset ላይ ተመሳሳይ count፣ እና statements፣ lines እና functions ተመሳሳይ መሆን። ሙሉ fold
(`prepare`፣ `select-v8-coverage.mjs` ምንም kind በማይጠቀስበት ጊዜ አሁንም የሚያቀርበው) እና ንጽጽሩ ለአካባቢያዊ አጠቃቀም ይቀጥላሉ፤ ተመሳሳይ የታሸጉ ጥሬ አርቲፋክቶችን በሁለቱም መንገዶች fold አድርጎ ያነጻጽራሉ።

**የሚታወቀው ገደብ።** ከፊል ፋይል transform evidence አይይዝም፤ ስለዚህ `combine` የአንድ shard የsource layout ወደ ሌላ ሊያስተላልፍ አይችልም፤ በተለያዩ checkout roots ስር የተዋሃዱ ከፊል ፋይሎችን ከመጀመሪያው ይከለክላል (`partial-checkout-roots-differ`)። Hosted runners በአንድ path ስር checkout ያደርጋሉ፣ ስለዚህ በዚያ ያሉ shards ፈጽሞ አይለያዩም። የpull request የtest shards ወደ self-hosted slots የሚልከው የrepository variable (ከ2026-10-28 ጀምሮ ጠፍቷል) እነሱን በተለያዩ paths ስር ያስኬዳል፤ ከበራ እንደዚህ ያለ እያንዳንዱ pull request የCoverage job ከፊል ፋይሎች ይህን ማስረጃ እስኪይዙ ድረስ በዚህ እምቢታ ይሳካል (`docs/ops/RUNNER_BOX.md`)።

አንድ የexecution counts ለውጥ እንደሚያመጣ የሚታወቅ ጉዳይ አለ፦ የfunction-level sample (የblock ዝርዝር የሌለው) count የያዘ ከሆነ። V8 የblock ዝርዝር የሌላቸውን functions የሚዘግበው ፈጽሞ ሳይሠሩ ሲቀሩ ብቻ ነው፣ እና በ171 ሺህ እውነተኛ function samples ውስጥ count የያዘ አንድም አልታየም፤ incremental merge የመጀመሪያዎቹ ሁለት እንደዚህ ያሉ samples count ይጠብቃል፣ ስለዚህ ውጤቱ የትኞቹ samples መጀመሪያ እንደሚገናኙ ላይ ይመሰረታል።

### ሥራ: `quality-extended`

የተቀላቀለ ሥራ ሲሆን፣ በjob ደረጃ `continue-on-error` የለውም፤ `--ratchet` የሚያልፍ እርምጃ ከ`quality-baseline.json` ጋር ሲነጻጸር የተለካ ድክመት ካለ ሥራውን ያሳካል። የ`check:circular-deps` እና የscanner install እርምጃ ብቻ የምክር ናቸው (በእርምጃ ደረጃ `continue-on-error: true`)። ውጫዊ scanners በ`gh release download` ይጫናሉ፤ gitleaks ከሌለ `check:secrets` ራሱን ይዘላል (exit 0)፣ `check:vuln-ratchet`፣ `check:workflows` እና `check:openapi-breaking` ግን መለኪያቸው ከጠፋ በመዝጋት ይሳካሉ።

| ስክሪፕት                    | የሚያረጋግጠው                                                                                                                                            | ማገድ                                    |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `check:circular-deps`    | ክብ ጥገኝነቶች እንደሌሉ (dpdm)                                                                                                                              | **አማካሪ**                               |
| `check:bundle-size`      | የባንድል መጠን ከገደቡ እንደማይበልጥ፤ ሊለካ የማይችል መጠንም እንዲሁ ይወድቃል                                                                                                  | **በ --ratchet ማገድ**                    |
| `check:secrets`          | ሚስጥራዊ መረጃ መፈተሽ (gitleaks) — ባይናሪው ከሌለ ይዘለላል                                                                                                         | **በ --ratchet ማገድ**                    |
| `check:vuln-ratchet`     | የጥገኝነቶች ተጋላጭነቶች (osv-scanner) እንዳይባባሱ — ካልተለካ `--ratchet` እንደ INCOMPLETE ይወድቃል (መውጫ 2)                                                              | **በ --ratchet ማገድ**                    |
| `check:workflows`        | የወርክፍሎ ሊንት (actionlint + zizmor)፤ የጎደሉ/የተበላሹ ስካነሮች፣ ልክ ያልሆኑ ሪፖርቶች ወይም የጎደለ የራቼት መነሻ እንደ INCOMPLETE ይወድቃሉ። ትክክለኛ ግኝቶች የተመረጠውን ጥብቅ/አማካሪ/ራቼት ፖሊሲ ይከተላሉ | አፈጻጸም ያስፈልጋል፤ በ CI ውስጥ የzizmor ራቼት ማገድ |
| `check:openapi-breaking` | በተያዙ የክስተት ኮሚቶች ላይ የሚመሠረት የሕዝብ API ውል (የPR merge-base፣ ከመግፋት በፊት፣ የmerge-group base፤ በታቀደ/በእጅ ማረጋገጫ የመጀመሪያው ወላጅ)፤ አስፈላጊ ልኬት ካልተሳካ ሂደቱ ይዘጋል          | **በ --ratchet ማገድ**                    |

### ሥራ: `docs-sync-strict`

በ`main` ወይም `release/**` ላይ በተቀበሉ PRs ውስጥ ለሰነድ ወይም ለኮድ ለውጦች ይሰራል። ካልተሳካ ውህደቱን ያግዳል።
በ`quality.yml` ውስጥ ያለው `docs-gates` ሥራም ለእነዚህ ለውጦች `check:docs-all` ያስኬዳል።

| ስክሪፕት                          | የሚያረጋግጠው                                                                                                                            | ማገድ                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | ከታች ያሉትን 6 ንዑስ-መግቢያዎች በተከታታይ የሚያስኬድ ሜታ-መግቢያ                                                                                         | አዎ                        |
| ↳ `check:docs-sync`            | የCHANGELOG እና የOpenAPI ስሪት ወጥነት፣ PR ዋናውን ሲያርም ጥብቅ የ`llm.txt` መስታወቶች፣ እና በrelease ሁነታ ሙሉ የመስታወት ማረጋገጫዎች                              | አዎ                        |
| ↳ `check:docs-counts`          | በጽሑፍ ውስጥ ያሉ ቆጠራዎች (የአቅራቢዎች ብዛት፣ የማዛወሪያዎች ብዛት ወዘተ)። ሁለት ሁነታዎች፦ በባህሪ PRs ላይ `pr`፣ በሌሎች ቦታዎች `release` — “የተወሰኑ እሴቶች” የሚለውን ከታች ይመልከቱ  | አዎ                        |
| ↳ `check:env-doc-sync`         | በ`.env.example` ውስጥ ያለ እያንዳንዱ env var በሰነድ ሠንጠረዥ ውስጥ መመዝገቡን፣ እንዲሁም በተቃራኒው                                                           | አዎ                        |
| ↳ `check:deprecated-versions`  | በግልጽ ለOmniRoute የተመደቡ ስሪቶችን (3.6.x እና ከዚያ በፊት) ይጠቁማል። ቀኖችን ችላ ይላል።                                                                  | በ`--strict` ብቻ            |
| ↳ `check:doc-links`            | በሰነዶች ውስጥ ያሉ የውስጥ markdown አገናኞች ወደ እውነተኛ ፋይሎች (`[text]`/`(path)` ቅርጽ) መድረሳቸውን                                                      | አዎ                        |
| ↳ `check:fabricated-docs`      | በሰነዶች የተጠቀሱ መስመሮች፣ env vars፣ CLI ትዕዛዞች፣ የሁክ ስሞች እና የፋይል መንገዶች በኮድቤዝ ውስጥ እንዳሉ። በ`--strict` ጠንካራ መግቢያ ነው፤ ያለ ባንዲራው ግን ለስላሳ ውድቀት ይሆናል። | አዎ (በ CI ውስጥ በ`--strict`) |
| `check:cli-i18n`               | የCLI `t()` ቁልፎች በ`bin/cli/locales/en.json` ውስጥ መኖራቸውን (በሁለቱም ሁነታዎች)፤ pt-BR / zh-CN / zh-TW ከ`en.json` ጋር እኩል መሆናቸውን በrelease ሁነታ ብቻ | አዎ                        |
| `check:openapi-coverage`       | የOpenAPI መግለጫው ቢያንስ የእውነተኛ መስመሮችን የተወሰነ የራቼት ዝቅተኛ ደረጃ መሸፈኑን                                                                         | አዎ                        |
| `check:openapi-security-tiers` | በ`openapi.yaml` ውስጥ ያሉ የደህንነት ደረጃ ማብራሪያዎች ከ`routeGuard.ts` ምደባዎች ጋር ወጥ መሆናቸውን                                                       | **አማካሪ**                  |
| `check:openapi-routes`         | በ`openapi.yaml` ውስጥ ያለ እያንዳንዱ መንገድ ወደ እውነተኛ `route.ts` መፍታቱን (ፀረ-ቅዠት)                                                               | አዎ                        |
| `check:docs-symbols`           | በ`docs/**/*.md` ውስጥ ያለ እያንዳንዱ `/api/...` ማጣቀሻ ወደ እውነተኛ `route.ts` መፍታቱን (ፀረ-ቅዠት)                                                    | አዎ                        |
| `i18n translation drift`       | የ`docs/i18n/**` መስታወቶች ከ`.i18n-state.json` ጋር መዛነፍ — በPRs ላይ አማካሪ (መስታወቶቹ በትርጉም ሞገዱ ይታደሳሉ)፣ በpush እና በየሌሊቱ ጥብቅ                      | በPRs ላይ **አማካሪ**          |

#### የትርጉም መስታወቶች ከሌሎች ፋይሎች የሚመነጩ ፋይሎች ናቸው (የPR ሁነታ ከrelease ሁነታ ጋር)

የትርጉም ማዕበሉ (`docs/i18n-*` / `chore/i18n-*`፣ የታቀደውን
`i18n-mirror-refresh.yml` ጨምሮ) እና የሪሊዝ እድሳቱ የተተረጎሙ ማንጸባረቂያዎችን እና `.i18n-state.json`ን እንደገና ይጽፋሉ።
የሥራ ባህሪ PRዎች የስር `llm.txt`ን ሲቀይሩ የሜካኒካል ቅጂዎቹንም ይከራከራሉ። የማንጸባረቂያ መቆጣጠሪያዎቹ
ሁነታቸውን በ `scripts/check/lib/gateMode.mjs` በዚህ ቅደም ተከተል ይወስናሉ፦ `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`፣ ከዚያም የActions ክስተት። የአካባቢ ሩጫዎች በነባሪነት `release` ናቸው።

- `check:docs-sync` እያንዳንዱን ምርመራ በሪሊዝ ሁነታ ያስኬዳል። የPR ሁነታ የpackage.json/OpenAPI
  ስሪቶችን፣ የስር CHANGELOG ርዕሶችን እና የተተኩ ሰነዶችን ይመረምራል። በ `config/quality/derived-paths/*.json` ውስጥ
  የትርጉም ጸሐፊ ተብሎ የተገለጸ የhead ቅርንጫፍ ሁለቱንም የማንጸባረቂያ ምርመራዎች በጥብቅ ያስኬዳል። `llm.txt`ን ወይም ቅጂዎቹን
  የሚያርም PR የጠንካራ `llm.txt` ምርመራን ያስኬዳል፣ እና የተተረጎሙ CHANGELOG ማንጸባረቂያዎችን
  የሚያርም PR ደግሞ የጠንካራ CHANGELOG ምርመራን ያስኬዳል። ሁለቱም የሰነድ ሥራዎች የልዩነት መነሻ ነጥብ አድርገው
  የActions PR merge commit የመጀመሪያ ወላጅን ይጠቀማሉ። PR የስር `llm.txt`ን ሲቀይር
  `node scripts/i18n/sync-llm-mirrors.mjs`ን ያስኬዱ እና ውጤቱን ከስር ለውጡ ጋር ኮሚት ያድርጉ። ለሌሎች
  PRዎች የወጥነት ምርመራው እያንዳንዱ ማንጸባረቂያ ካለ የተወረሰ `llm.txt` ልዩነትን ይቀበላል፤
  የ `---` መለያውን ያስቀራል እና የስር አካሉን ወይም አብዛኛዎቹ ማንጸባረቂያዎች የሚጋሩትን አካል ይይዛል።
- `check:pr-derived-paths` እነዚህ ሜካኒካል ቅጂዎች ከስር `llm.txt` ለውጥ ጋር አብረው እንዲኖሩ ይፈቅዳል፤ ይህም የተከራከሩት ቅጂዎች ከመነሻ ስሪቶቹ የኮፒውተሩን ውጤት፣ የአካባቢ ራስጌዎቻቸውን ጨምሮ፣ ሲያመሳስሉ ነው። ሌሎች ትርጉሞች ያሉትን የመነጨ-ቤተሰብ ሕጎች ይከተላሉ።
- የpre-commit hook `check-docs-sync.mjs --mode=pr`ን ያስኬዳል፤ ምክንያቱም ቀላል የአካባቢ ሩጫ በነባሪነት
  ወደ ሪሊዝ ሁነታ ስለሚሄድ ከመነሻው የተወረሰ ያልታደሰ ማንጸባረቂያ የትርጉም ማዕበሉ እስኪሄድ ድረስ
  እያንዳንዱን ቀጣይ ኮሚት ይከለክላል። ይኸው ሕግ በHusky hook ለሚሰራ ማንኛውም ሁነታ-አወቅ መቆጣጠሪያ ላይም ይሠራል፤ hook-ው `--mode=pr`ን ያስተላልፋል፣ እና በሪሊዝ ሁነታ የሚሰሩ ሩጫዎች ጥብቅ ውሳኔውን ይሰጣሉ።
- የማንጸባረቂያ ይዘት የክፍል ምርመራዎች (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — የሪሊዝ ሁነታ እያንዳንዱን አካባቢ ይያዛል። የPR ሁነታ በ `.i18n-state.json` መሠረት ከእንግሊዝኛው ምንጭ ጋር
  ወቅታዊ የሆኑትን ማንጸባረቂያዎች ብቻ ይያዛል (የሙሉ ፋይል hash ወይም ምርመራው የሚያመለክተው ክፍል የተመዘገበ የክፍል hash)፣ እና ያልዘመኑትን ከምክንያት ጋር ይዘልላል። የ `target_hash` የምንጭነት ምርመራዎች በሁለቱም ሁነታዎች ለእያንዳንዱ አካባቢ ይሰራሉ። ትኩስነት በእያንዳንዱ `## ` ክፍል ይለካል፤ የክፍሉ አሃድ `run-translation.mjs` ይሰራል። ረጅም ክፍል (የዚህ ፋይል የመቆጣጠሪያ ዝርዝር ግማሽ ያህል ነው) ማለት በውስጡ የሚደረግ ማንኛውም ለውጥ እነዚያን ማንጸባረቂያዎች ያልታደሱ ያደርጋቸዋል፤ እና ቀጣዩ ማዕበል እስኪመጣ ድረስ የPR-ሁነታ ምርመራዎቻቸው ይዘለላሉ። የእንግሊዝኛ ምንጩ ከእንግዲህ የሌለው anchor ካለ ወደ ሙሉ ፋይል ንጽጽር ይመለሳል።
- `i18n translation drift` — በPRዎች ላይ የማማከር ሁኔታ ነው፣ በpush፣ nightly እና በሪሊዝ መቁረጫ ላይ ግን ጥብቅ ነው፤ ስለዚህ ያልታደሰ ማንጸባረቂያ በሪሊዝ ውስጥ ሊላክ አይችልም።

`scripts/i18n/sync-llm-mirrors.mjs` (እንደ `syncLlmMirrors()` የተላከ፣ ከ `--dry-run` ጋር) ምንጫቸውን በሚቀይረው PR ውስጥ ያሉትን የ `llm.txt` ማንጸባረቂያዎች እንደገና ይጽፋል። የሪሊዝ እድሳቱ፣ የትርጉም ማዕበሉ እና የታቀደው `i18n-mirror-refresh.yml` እንዲሁ ያስኬዱታል። የታቀደው እድሳት የተወረሰ ልዩነትን በdry run ይለያል እና ከ `check:docs-all` በፊት ቅጂዎችን ያመሳስላል።

በ `docs/diagrams/` ስር ያሉት አሥራ ሁለት README SVGዎች የተመነጩ ናቸው (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ሁሉንም እንደገና ይመነጫል)። እያንዳንዱ የbyte-ንጽጽር የአሃድ ምርመራ አለው
(`tests/unit/docs/readme-*-svg.test.ts`, ሥራ `test-unit`)፤ በሪሊዝ ሁነታ የተከራከረው ፋይል ያልታደሰ ከሆነ ይሳካል። በPR ውስጥ `check:generated-artifacts` የPR የሚያርመውን SVG ይወስናል፣ የመነሻው ልዩነት ግን ለሪሊዝ እድሳቱ ይተዋል ([በሪሊዝ የተጻፉ የተመነጩ ፋይሎች እና የመነሻ መስመሮች](#generated-files-and-derived-baselines-written-at-release) ይመልከቱ) — እና `check:docs-counts` ቀኖናዊ ቁጥሮችን ከ `<text>` nodes ያነባል — ለዚህም ነው የoutlining ደረጃው የተዘረዘሩ እያንዳንዱን ሕብረቁምፊ በፋይሉ ውስጥ እንደማይታይ `<text>` የሚያስቀምጠው። የSVG ቀኖናዊ-ቁጥሮች ምርመራ በ `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) ውስጥ የተዘረዘሩትን ፋይሎች ያነባል፦ `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`፣ እንዲሁም `public/images/tier-flow-dark.svg` እና `tier-flow-light.svg`።
የfree-forever፣ catalog-entry፣ recurring-pool እና scoring-factors ይገባኛል ጥያቄዎችም
`promise-pillars.svg`, `free-tier-budget.svg` እና `strategies-grid.svg`ን ያነባሉ። እነዚህ
መነጨዎች የሚስሏቸው ቁጥሮች (የአቅራቢዎች ድምር፣ MCP መሣሪያዎች፣ የማዞሪያ ስትራቴጂዎች፣ ለዘላለም-ነጻ አቅራቢዎች፣ …) ከእውነታዎች ቅጽበታዊ ምስል `docs/reference/derived-facts.json` በ `scripts/docs/readmeFacts.mjs` በኩል ይመጣሉ፤ ከliteral አይመጡም። ስለዚህ በማንኛውም ቅርንጫፍ ላይ ዲያግራምን እንደገና ማመንጨት የተከራከረውን ፋይል እንደገና ያመሳስላል።
`free-tier-budget.svg` ረድፎቹን ከዚያው ቅጽበታዊ ምስል (`code.freeTierBudget`፣ የfacts probe የሚመዘግበው የካታሎግ ማጠቃለያ) ይስላል፤ ስለዚህ በ `FREE_MODEL_BUDGETS` ላይ የሚደረግ ለውጥ CIን ቀይ ከማድረግ ይልቅ በሚቀጥለው እድሳት ወደ ካርዱ ይደርሳል።

### የተመነጩ እሴቶች፦ የ `pr` እና `release` መቆጣጠሪያ ሁነታዎች

የባህሪ PR በመነሻው ሁኔታ ላይ የተመሠረተ እሴት በጭራሽ አይጽፍም፦ የአቅራቢ፣ የማይግሬሽን፣
የMCP-መሣሪያ እና የስትራቴጂ ብዛቶች፣ የREADME SVG ቁጥሮች፣ የfacts ቅጽበታዊ ምስል። አንድ ደረጃ ሁሉንም
እንደገና ያሰላል፤ ይህም በሪሊዝ እና በሌሊት የተመነጨ-እድሳት PR የሚሰራው `npm run release:refresh-derived` ነው። ስለዚህ **በሪሊዞች መካከል መነሻው ከቀጥታ ኮዱ ኋላ መቅረቱ በንድፍ የታሰበ ነው**፤ እና ከወንድም ቅርንጫፍ አንድ አቅራቢ ከጨመረ በኋላ ዛፉን ከቀጥታ ኮዱ ጋር የሚያነጻጽር መቆጣጠሪያ ወይም ምርመራ በእያንዳንዱ PR ላይ ቀይ ይሆናል። ስለዚህ የተመነጩ እሴቶችን የሚወስኑ መቆጣጠሪያዎች በ `scripts/check/lib/gateMode.mjs` በሚወሰኑ ከሁለት ሁነታዎች አንዱን ይጠቀማሉ (የመጀመሪያው ተዛማጅ ይቀድማል)፦

1. `--mode=pr|release` በትዕዛዝ መስመሩ ላይ፤
2. የ`OMNIROUTE_GATE_MODE` አካባቢ ተለዋዋጭ (`pr` ወይም `release`)፤
3. ከGitHub Actions ክስተት በራስ-ሰር፦ ራሱ `release/v*` ያልሆነ `pull_request`፣ `merge_group`፣ ወይም ወደ `omni-queue/**` የሚደረግ push → `pr`፤ ሌሎቹ ሁሉ (push፣ schedule፣ dispatch፣ የrelease PR `release/v* → main`፣ ማንኛውም የአካባቢ ማስኬድ) → `release`።

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) በእያንዳንዱ ሁነታ የሚያሳጣው፦

| ሁነታ       | የሚያሳጣው                                                                                                                                                                                                                                                                                                    | የቀጥታ እውነታዎችን ይፈልጋል |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `release` | እያንዳንዱን ምርመራ፣ ከዛፉ ከተሰበሰቡት እውነታዎች ጋር ጥብቅ እኩልነትን ይፈትሻል (ጌቱ ሁልጊዜ ያለው ባህሪ)፦ ያልታደሰ ቆጠራ፣ ስሪት፣ የሽፋን ዝቅተኛ ደረጃ ወይም የSVG ቁጥር STRICT ልዩነት ነው።                                                                                                                                                                        | አዎ                 |
| `pr`      | ለውጡ ያደረገውን ብቻ፣ ከPR መነሻ ጋር በተመሳሳይ የይገባኛል መረጃ አውጪዎች በማነጻጸር፦ (1) ለዚያ ምርመራ እና ፋይል በመነሻው ያልነበረ የሚተዳደር እሴት ("PR edited a managed number — restore the line to the base text")፤ (2) መነሻው የያዘው እና head ያጣው አስፈላጊ ይገባኛል። እውነታዎችን የማይፈልጉ የይዘት ወጥነት ምርመራዎች እንደ release ሁነታ ይሠራሉ፤ release-ብቻ የሆኑ ምርመራዎች ተዘርዝረው ይዘለላሉ። | አይ                 |

የወኪል-መመሪያ ፋይሎቹ ምንም የተነጠረ ቆጠራ አይይዙም፦ `AGENTS.md`፣ `llm.txt` (እና የ`docs/i18n/*/llm.txt` ቅጂዎቹ)፣ የbs `AGENTS.md` fork፣ `open-sse/services/AGENTS.md`፣ `src/shared/constants/agentSkills.ts`፣ `skills/README.md` እና እያንዳንዱ `skills/*/SKILL.md` ወደ ምንጩ (ለምሳሌ `ROUTING_STRATEGY_VALUES` በ`src/shared/constants/routingStrategies.ts`) እና ወደ `npm run facts` ያመለክታሉ። ስለዚህ "የተነጠሩ ቆጠራዎች የሉም (የወኪል-መመሪያ ፋይል …)" የሚለው ወጥነት ምርመራ በሁለቱም ሁነታዎች እዚያ ቆጠራን (አቅራቢዎች፣ migrations፣ MCP መሣሪያዎች እና scopes፣ routing strategies፣ scoring factors፣ mode packs) ያሳጣል፤ ስለዚህ የrelease እድሳቱ የመመሪያ ፋይልን እንደገና መጻፍ አያስፈልገውም።

በ`pr` ሁነታ የጽሑፍ አዘጋጅ ቅርንጫፎች የሚተዳደሩ እሴቶችን ሊያርሙ ይችላሉ፦ `chore/derived-*` (የሌሊት እድሳት PR)፣ `release/v*`፣ እና የትርጉም ዙሮች `docs/i18n-*` እና `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)። የqueue ቡድኖች (`merge_group`፣ Mergify drafts፣ `omni-queue/**`) እንደገና አይገመገሙም፦ ጌቱ አንድ በአንድ የገመገማቸውን PR-ዎች ያጠቃልላሉ።

የመውጫ ኮዶች፦ `0` ንጹሕ · `1` STRICT ልዩነት (ወይም ከ`--strict` ጋር soft drift) ወይም የሚተዳደር እሴት ጥሰት · `2` የመሠረተ ልማት ችግር — የኮድ እውነታዎቹ ሊሰበሰቡ አልቻሉም (tsx probe አልተሳካም ወይም ጊዜው አልፎበታል፤ የጊዜ ገደቡ `OMNIROUTE_FACTS_TIMEOUT_MS` ሲሆን ነባሪው 600000 ms ነው) ወይም በCI ውስጥ የPR diff መነሻው ሊወሰን አልቻለም። የመውጫ ኮድ 2 በፍጹም የሰነድ ልዩነት አይደለም፦ ስራውን እንደገና ያስኪዱ ወይም አካባቢውን ያስተካክሉ።

እያንዳንዱ ሁነታ የሚሠራበት፦

| የት                                                                                     | ሁኔታ                                                                                                                                                                              |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| የFeature PR — `ci.yml` ስራ `docs-sync-strict`፣ `quality.yml` ደረጃ "የDocs ትክክለኛነት"        | `pr` (ራስ-ሰር)፤ ስራው baseን እንደ `BASE_SHA` ያስተላልፋል እና `fetch-depth: 2` በመጠቀም checkout ያደርጋል                                                                                          |
| `merge_group`፣ `omni-queue/**` እጩዎች፣ የmerge train ሙሉ የgate ዝርዝር                        | `pr`                                                                                                                                                                             |
| የRelease PR (`release/v* → main`)፣ pushes፣ የታቀዱ እና በእጅ የሚካሄዱ runs                      | `release`                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                           | HARD ንጥሎች በ `OMNIROUTE_GATE_MODE=pr` ("base ስህተት አስከትሏል?") ይሰራሉ፤ የDRIFT ንጥሉ `derived-refresh` `npm run release:refresh-derived -- --check` ያስኬዳል (ጥብቅ እይታ፣ በፍጹም base-red አይከፍትም) |
| Release (`/generate-release` ደረጃዎች 0a እና 1፤ የskill ሽቦ አያያዝ የተለየ በባለቤት የጸደቀ ለውጥ ነው)     | `npm run release:refresh-derived` የተመኩ ፋይሎችን ይጽፋል፤ ከዚያ የrelease PR የራሱ checks በ `release` ሁኔታ ይሰራሉ                                                                               |
| `nightly-derived-refresh.yml` (በየቀኑ፣ ከፍተኛው `release/vX.Y.Z`፣ በrelease-freeze ጊዜ ይዘለላል) | `npm run release:refresh-derived -- --profile=nightly`፤ diff ካለ ከ `chore/derived-refresh` የተከፈተ ONE PR ብቻ ያቆያል፤ በፍጹም merge አያደርግም                                                |

ከኋላው ያሉት ትዕዛዞች፦

- `npm run facts` እያንዳንዱን የተመካ ቁጥር እንደ JSON ያትማል (`scripts/release/facts.mjs`)።
  `--key=code.mcpTools` አንድ እሴት ያትማል፤ `--snapshot` ከlive tree ፋንታ የተcommit የሆነውን snapshot ያነባል። facts መሰብሰብ ካልተቻለ Exit 2 ይሆናል።
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) የተመኩ ፋይሎችን በአንድ pass፣ በዚህ ቅደም ተከተል እንደገና ያሰላል (`--only=` የደረጃ IDs)፦ `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`)፣ `facts` (snapshot)፣ `docker-pulls`፣ `numbers`
  (የcounts gate እንደገና የሚጽፍበት ዕቅድ በdocs ላይ ተፈጻሚ ከሆነ በኋላ ወደ `docs/i18n/` mirrors የሚተላለፍ)፣
  `readme-diagrams`፣ `skills` (የተፈጠረ `SKILL.md`)፣ `e2e-timings` (treeው `syncE2eTimings` እስኪያካትት ድረስ የሚዘለል)፣ `ui-keys` (`en.json` ያስወገዳቸውን keys የሚያጸዳ እና ከመጨረሻው release ጀምሮ እንደገና የተጻፉ የእንግሊዝኛ እሴቶችን በ `--rewritten-since=<ref>` — ነባሪው `origin/main` — እንደገና ወደ queue የሚያስገባ)፤ እሴቶቹ በአካባቢው ወይም በ `.env` የተዋቀረው backend (`OMNIROUTE_TRANSLATION_*`፣ እነዚህ keys ብቻ ይነበባሉ) ወይም በGoogle engine በተመሳሳይ run ይተረጎማሉ። backend ከሌለ የ `__MISSING__` markers በፍጹም አይጽፍም፦ release profile ይሳካል፣ nightly keysን ይዘላል፣ እና `--allow-untranslated` በዓላማ ይጽፋቸዋል)፣ `llm-mirrors` እና `verify-generated` (ከመጻፍ በኋላ `check:generated-artifacts` እና `check:agent-skills-sync` በrelease ሁኔታ ማለፍ አለባቸው፤ በ `--check` እና `--only` ይህን ካስወገደ ይዘለላሉ፤ አለመሳካት Exit 2 ነው)። የ `changelog` ደረጃ በፈቃድ የሚካተት ነው (`--with-changelog`፣ release profile ብቻ)። `--profile=nightly`
  የversion claimን በፍጹም አይነካም። በ `-- --check` ምንም ነገር አይጽፍም፤ ማንኛውም ፋይል ሊለወጥ ቢሆን ወይም የሚተዳደር እሴት በእጅ ማርትዕ ቢፈልግ Exit 1 ይወጣል (ሁለቱንም ይዘረዝራል)፤ የinfrastructure አለመሳካት ከሆነ Exit 2 ይወጣል። `--json` ውጤቱን እንደ JSON ያትማል። `docker-pulls` ደረጃ በDocker Hub ላይ የ `diegosouzapw/omniroute` እና `cheaperinference/omniroute` የpull ቆጠራዎችን ይደምራል እና የተቀረጸውን badge ወደ `docs/badges/docker-pulls.json` ይጽፋል። ደረጃው በ `--check` ይዘለላል፤ የDocker Hub request ካልተሳካ refreshው ነባሩ badge file እንዳለ በመጠበቅ ይቀጥላል።
- `docs/reference/derived-facts.json` የመጨረሻው refresh የተጠቀመባቸው facts snapshot ነው። የሚጽፈው refresh ብቻ ነው። README SVG generators ይህን ያነባሉ፤ በPR ጊዜ የሚሰሩ unit tests የተcommit የሆኑ docs እና generated filesን ከእሱ ጋር ያወዳድራሉ — ከlive code ጋር በፍጹም አይደለም። የsuiteው ብቸኛው live comparison "release refresh closes the cycle" በ
  `tests/unit/check-docs-counts-sync.test.ts` ውስጥ ነው፦ በlive facts፣ የrefresh rewrite plan በmemory ላይ ከተፈጸመ በኋላ የማያሳውቀው STRICT drift አይኖርም፤ እንደገና ማቀድም ምንም ነገር አይለውጥም።

በአካባቢዎ ለመድገም (local run በነባሪነት `release` ነው)፦

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR የሚገመገምበት
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release እንደገና የሚጽፈው
```

ሊፈታ የሚችል base ከሌለ (`BASE_SHA`/`BASE_REF` ከሌለ፣ ወይም በአካባቢው `origin/release/v<version>` ከሌለ) local
`pr` run ማስጠንቀቂያ ያትማል እና ከመሳካት ይልቅ diffን ይዘላል።

### ስራ፦ `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                               | Blocking             |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `check-ui-keys-coverage` (inline) | የUI i18n ቁልፍ ሽፋን ≥ 65% መሆኑን ያረጋግጣል                                                                                                                                      | አዎ (በሁለቱም ሁነታዎች)     |
| `check:ui-icu`                    | የእያንዳንዱ UI ካታሎግ መልዕክት በ`IntlMessageFormat` እንደሚኮምፓይል ያረጋግጣል                                                                                                             | አዎ (በሁለቱም ሁነታዎች)     |
| `check-ui-value-drift` (inline)   | እንደገና የተጻፈ የእንግሊዝኛ **ዋጋ** ያልታደሰ ትርጉም እንዳይተው ያረጋግጣል                                                                                                                      | አዎ (በrelease ሁነታ ብቻ) |
| `check-new-key-coverage` (inline) | አዲስ የእንግሊዝኛ ቁልፍ በእያንዳንዱ locale እንደተተረጎመ ያረጋግጣል — `__MISSING__:` ማርከር ውድቅ ይደረጋል                                                                                          | አዎ (በrelease ሁነታ ብቻ) |
| `check-key-completeness` (inline) | እያንዳንዱ UI ካታሎግ (እና `--catalog=cli` ሲጠቀም፣ እያንዳንዱ CLI ካታሎግ) በ`en.json` ያለውን ትክክለኛ የቁልፍ ስብስብ እንደያዘ ያረጋግጣል፤ በ`pr` ሁነታ፣ PR የቀየረው እያንዳንዱ ካታሎግ በmerge base ላይ ካለው ራሱ ጋር ይነጻጸራል | አዎ (በሁለቱም ሁነታዎች)     |
| `check-translation-ratio`         | በlocale የሚሰራ የትርጉም መጠን (ከእንግሊዝኛ ጋር ተመሳሳይ / placeholder / የጎደለ ከallowlist ውጭ የሆነ ነገር) በ`config/quality/i18n-translation-baseline.json` + slack መጠን መብለጥ እንደሌለበት ያረጋግጣል   | አዎ (በrelease ሁነታ ብቻ) |

`fetch-depth: 0` ያስፈልገዋል — የvalue-drift gate የ`en.json` ልዩነትን ከmerge base ጋር ያነጻጽራል።

**ሁለት ሁነታዎች (ከ2026-11-13 ጀምሮ)።** የfeature PR በ`en.json` (እና
`bin/cli/locales/en.json`) ላይ ቁልፎችን ይጨምራል ወይም እንደገና ይጽፋል፣ እና
ሌላ የlocale ፋይል አይነካም፤ `check:pr-derived-paths` (job
`pr-test-policy`፣ family `config/quality/derived-paths/translation.json`) ይህን የሚያደርግ
feature PR ውድቅ ያደርጋል። ሌሎቹ locale ፋይሎች በእያንዳንዱ release አንድ ጊዜ
`release:refresh-derived` በመጠቀም ይጠናቀቃሉ፤ ይህም
በ`scripts/i18n/sync-ui-keys.mjs` ውስጥ `syncUiKeys()` ይጠራል (የጎዱ ቁልፎችን ይጨምራል፣
የተወገዱትን ይሰርዛል፣ እንደገና የተጻፈ እንግሊዝኛ ትርጉሞችን በ`rewrittenSinceRef` ያመላክታል፣ ይተረጉማል)፣ ወይም በትርጉም ዙር ይከናወናሉ። ጌቶቹ ሁነታውን ከ`scripts/check/lib/gateMode.mjs` ያነባሉ፦ በ`pr` ሁነታ (feature PRs፣
`merge_group`፣ `omni-queue/**`) ከላይ የተጠቀሱት የrelease-mode ጌቶች `SKIP reason=pr-mode` ያትማሉ እና በ0 ይወጣሉ፤ በ`release` ሁነታ (release PR፣ ወደ `main` የሚደረጉ pushes፣ `workflow_dispatch`፣ የአካባቢ ሩጫዎች) እንደቀድሞው ጥብቅ ይሆናሉ፣ እና በrelease PR ላይ ልዩነትን የሚመለከቱት `BASE_REF=origin/main` ያገኛሉ፤ ስለዚህ ዑደቱ የጨመረውን ወይም እንደገና የጻፈውን እያንዳንዱን ቁልፍ ይመዝናሉ። የfeature-PR ውጤትን በአካባቢዎ በ`--mode=pr` ይመልከቱ።

በ`pr` ሁነታ አሁንም locale ካታሎጎችን የሚቀይር PR (የትርጉም ዙር፣ release refresh፣ የትርጉም-ብቻ ማስተካከያ) አይዘለልም፦ `check-key-completeness` የቀየረውን እያንዳንዱን ካታሎግ በmerge base ላይ ካለው ተመሳሳይ ካታሎግ ጋር (`scripts/i18n/lib/touched-catalogs.mjs`) ይመዝናል፤ ካታሎጉ ያጣው ቁልፍ፣ `en.json` የሌለው ቁልፍ፣ እውነተኛ ትርጉም ወደ `__MISSING__:` ማርከር ወይም ወደ እንግሊዝኛው ጽሑፍ መቀየር፣ ወይም PR ያልነካው የእንግሊዝኛ ሕብረቁምፊ ያለውን placeholder/tag ከእንግሊዝኛው ጽሑፍ ጋር እንደገና የማያስማማ ዋጋ ካለ ውድቅ ያደርጋል። በPR አዲስ የሆነ ካታሎግ ሙሉውን የ`en.json` የቁልፍ ስብስብ መያዝ አለበት። ይህም PR ለሚነካቸው ካታሎጎች ratio እና CLI-parity ጌቶች የሚመለከቱትን ሁሉ ይሸፍናል።

የlocale-parity የክፍል ሙከራዎች (`cli-i18n-catalog`፣ `i18n-pt-br`፣ `i18n-vi-completeness`፣
`i18n-placeholder-parity`) በ`tests/_helpers/localeParityMode.ts` በኩል ተመሳሳይ ሁነታዎችን ይከተላሉ፦
በ`pr` ሁነታ የቁልፍ-parity ማረጋገጫዎችን ይዘላሉ፣ እና ከmerge base ጀምሮ እንግሊዝኛቸው ለተቀየረ ቁልፎች placeholder parity እንዲረጋገጥ ለrelease refresh ይተዋሉ (የunit-test job ጥልቀት የሌለው checkout ማንበብ ካልቻለ እያንዳንዱ ቁልፍ)። ይህ helper ብቻ በሁነታ ላይ የተመሠረተ የመዝለል ፈቃድ ያለው ነው፦ `check:test-masking` `.skip(` እና `{ skip: true }` ይቆጥራል፣ ነገር ግን የሚመልሰውን የተሰላ `{ skip: "<reason>" }` አይቆጥርም፤ ስለዚህ `tests/unit/locale-parity-mode.test.ts` ይህን ለመጠቀም የተፈቀዱ ሙከራዎችን ዝርዝር ያስቀምጣል — አንድ አዲስ ሙከራ መጨመር በዝርዝሩ ላይ የሚደረግ በግምገማ የሚያልፍ ማስተካከያ ነው።

#### `check-ui-value-drift` — ያልታደሰ ትርጉም ጌት

ሌሎቹ ጌቶች በመዋቅራዊ መንገድ ሊያዩት የማይችሉትን አንድ የi18n መመለስ ስህተት ይይዛል፦ የእንግሊዝኛ ዋጋ እንደገና ሲጻፍ ከ_ቀድሞው_ እንግሊዝኛ የተመነጩ ትርጉሞች ኋላ ይቀራሉ፤ በዚህም እንግሊዝኛ ያልሆኑ ተጠቃሚዎች በእርግጠኝነት የተጻፈ ነገር ግን አሁን የተሳሳተ ጽሑፍ ማንበባቸውን ይቀጥላሉ።

ይህ በእውነት ወደ ስራ ገብቷል። `oauthModal.googleOAuthWarning` የAntigravity
login helper ሲጨመር (#5203) እንደገና ተጽፏል፤ **ከ43 የlocale ፋይሎች 39** ኦፕሬተሮችን "ሙሉውን URL ቀድተው ከታች ይለጥፉ" የሚል ጽሑፍ ማሳየታቸውን ቀጠሉ — ለዚያ provider ሊጠናቀቅ የማይችል ፍሰት። ይህ እስከ #8463 ድረስ ሳይታወቅ ቆይቷል፤ ምክንያቶቹም፦

- `sync-ui-keys` የሚጨምረው የሌሉ ቁልፎችን **ብቻ** ነው፣ ያልታደሱትን በፍጹም አይተካም፤
- `check-ui-keys-coverage` የቁልፍ _መኖርን_ ይቆጥራል፣ ስለዚህ ያልታደሰ ትርጉም እንደተሸፈነ ይቆጠራል፤
- `check-translation-drift` የ`docs/i18n/<locale>/**.md` የሰነድ መስታወቶችን ይከታተላል —
  `src/i18n/messages/*.json` በፍጹም አያነብም። በjob `docs-sync-strict` ውስጥ ይሰራል፦ በPR ላይ ምክረ-ሀሳብ ብቻ፣ በpush እና nightly ላይ ጥብቅ ነው፤ የትርጉም ዙሩ መስታወቶቹን ያድሳል፣ feature PR ግን አይደለም።

**የልዩነት ማወቂያ ነው፣ በመነሻ መሠረት የተደገፈ አይደለም።** በ merge base ላይ ያለውን `en.json` ከሥራ ዛፉ ጋር ያወዳድራል፤ የእንግሊዝኛ እሴቱ ለተለወጠ እያንዳንዱ ቁልፍ፣ አሁንም ያልተነካ ትርጉም የያዘ ማንኛውም አካባቢ ጊዜው ያለፈበት ነው። ይህ ሆን ተብሎ **ከዚህ በፊት የነበረን ዕዳ ያቆያል** — አንድ የቆየ ትርጉም ከየትኛው የቀድሞ እንግሊዝኛ ጽሑፍ እንደመጣ ልዩነት ብቻ ሊያሳይ አይችልም፤ ስለዚህ መቆጣጠሪያው የሚፈርደው አሁን ለውጡ በነካቸው ነገሮች ላይ ብቻ ነው። አማራጩ (በእያንዳንዱ ቁልፍ የሚደረግ የሃሽ መነሻ መዝገብ) ወደ 600 KB የሚጠጋ የሚመነጭ ፋይል ያስከትላል፤ ይህም ከአሁኑ ትልቁ መነሻ መዝገብ 3 እጥፍ ሲሆን በእያንዳንዱ i18n PR ላይ ለውጥ ያመጣል።

ይህን ለማሟላት ሁለት መንገዶች አሉ፦

1. የተነኩትን ትርጉሞች ያዘምኑ፣ ወይም
2. ወደ `__MISSING__:<new english>` ያዘጋጇቸው — ከዚያ runtime የተስተካከለውን እንግሊዝኛ ያቀርባል
   (`src/i18n/request.ts::deepMergeFallback`, #7258) እና ቁልፉ ለትርጉም ይመዘገባል።

የሕብረቁምፊው **ትርጉም** ከተቀየረ፣ **ቁልፉን እንደገና መሰየም** ይመረጣል፦ አዲስ ቁልፍ ጊዜው ያለፈበትን ትርጉም መውረስ አይችልም። #8463 የተጠቀመው ንድፍ ይህ ነው።

```bash
npm run i18n:check-value-drift          # ጥብቅ (CI የሚያስኬደው)
npm run i18n:check-value-drift:warn     # ሪፖርት ብቻ
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

መነሻ ካታሎጉ ሊነበብ በማይችልበት ጊዜ (የመነሻ ref የሌለው shallow clone) `SKIP reason=base-unresolved` በማለት ከ0 ይወጣል፤ ይህም `check-openapi-breaking` እንደሚያደርገው ተመሳሳይ ነው። የrelease ሁነታ ብቻ፦ አንድ feature PR የእንግሊዝኛውን ጽሑፍ እንደገና ይጽፋል እና እዚያው ያቆማል፤ የrelease ማደስ ግን ወደኋላ የተዉትን ትርጉሞች ምልክት ያደርጋል
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, ተመሳሳዩ `findStaleTranslations`)።

### ሥራ፦ `i18n`

ሙሉ የi18n ማረጋገጫ ማትሪክስ (ለእያንዳንዱ locale አንድ ሥራ)። ሙሉው ሥራ የሚመክር ብቻ ነው።

| ስክሪፕት                           | የሚያረጋግጠው                  | ማገድ                                              |
| ------------------------------- | ------------------------- | ------------------------------------------------ |
| `validate_translation.py quick` | በእያንዳንዱ locale የትርጉም ሙሉነት | **የሚመከር** (`continue-on-error: true` በመላው ሥራ ላይ) |

### ሥራ፦ `pr-test-policy`

በpull request ላይ ብቻ ይሰራል።

| ስክሪፕት                  | የሚያረጋግጠው                                                                                                            | ማገድ |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- | --- |
| `check:pr-test-policy` | በ `src/`, `open-sse/`, `electron/` ወይም `bin/` ውስጥ የproduction ኮድ የሚቀይሩ PRs ሙከራዎችን ማካተት ወይም ማዘመን አለባቸው (ጠንካራ ደንብ #8) | አዎ  |
| `check:test-masking`   | የተቀየሩ የሙከራ ፋይሎች አጠቃላይ የassert ብዛትን እንደማይቀንሱ ወይም `assert.ok(true)` የሚሉ ተጨባጭ ያልሆኑ ማረጋገጫዎችን እንደማይጨምሩ                   | አዎ  |
| `check:pr-evidence`    | የPR ጽሑፍ ለለውጡ የሙከራ/VPS ማስረጃ እንደሚጠቅስ (ጠንካራ ደንብ #18ን የሚያስፈጽም ሲሆን የPR ጽሑፍን በመፈለግ ስለሚሰራ ተሰባሪ ነው፣ Backlogን ይመልከቱ)         | አዎ  |

### ሥራ፦ `test-vitest`

ከ `build` በኋላ ይሰራል። ካልተሳካ ውህደትን ያግዳል።

| የሙከራ ስብስብ        | የሚያረጋግጠው                                                 | ማገድ                                                                                       |
| ---------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools)፣ autoCombo፣ cache — vitest runner | አዎ                                                                                        |
| `test:vitest:ui` | የUI component ሙከራዎች — vitest runner                      | **የሚያግድ** — ከዚህ በፊት የነበሩ ውድቀቶች በ `vitest.config.ts` ውስጥ በግልጽ ተገልለዋል፤ አዲስ ውድቀቶች ሥራውን ያሳጥራሉ |

### ሥራ፦ `test-doc-pinned`

ሰነዶችን ወይም message catalogዎችን የሚቀይር ኮድ ሳይኖረው በpull request ላይ ይሰራል
(`code != 'true'` እና `docs == 'true'` ወይም `i18n == 'true'`)። ካልተሳካ ውህደትን ያግዳል
(የመግቢያ ሁኔታ `pr-without-code` ሲሆን ይህም የሥራውን `if` ያንጸባርቃል)።

እንዲህ ያለ PR የunit፣ Vitest እና integration ሥራዎችን ይዘላል፤ ነገር ግን አንዳንድ ሙከራዎች ሰነድ ወይም catalog እንደ ፋይል ያነባሉ
(`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`)። እስከ 2026-11-28 ድረስ የሚሰሩት በomni-queue batch ውስጥ ብቻ ነበር፤ በዚያ ጊዜ አንድ docs PR አንዱን ካበላሸ መላውን batch ቀይ ያደርገው ነበር።

| ስክሪፕት                                         | የሚያደርገው                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | የተከታተሉ የሙከራ ፋይሎችን ይዘረዝራል፤ እነዚህም የተቀየረ ሰነድ ወይም catalog፣ ወይም ያንን የያዘ ማውጫ የሚጠቅሱ ናቸው                                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | ያንን ዝርዝር ከ `package.json` በተነበቡት የ `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` እና `test:vitest:ui` ትዕዛዞች ጋር ያስኬዳል |

የተቀየሩ ፋይሎች የሚነበቡት ከpull request የmerge commit ነው፤ የመጀመሪያው parent ከmerge ጋር ይነጻጸራል
(`git diff --name-only --no-renames HEAD^1 HEAD`)፦ ይህም PRው በbase tip ላይ በመጨመር የቀየረውን ነገር ከሁለቱም የrename መንገዶች ጋር ያሳያል። ሥራው የevent SHAን አይሰይምም፣ ምንም ነገር አያወርድም፣ እና checkout ሁለት-parent merge ካልሆነ ይወድቃል።

አንድ ሙከራ ፋይልን በpath literal፣ በimport (relative ወይም በ `@/` እና `@omniroute/open-sse/` aliases) ወይም interpolation ባለው template ይጠቅሳል፤ በዚህ ጊዜ የstatic ማውጫው ይቆጠራል (`docs/i18n/${locale}/...` `docs/i18n`ን ይሰይማል)። አንድ የhelper ደረጃ ይከተላል፦ በ `tests/` ወይም `scripts/` ስር ያለ የሙከራ ያልሆነ module የተቀየረውን ፋይል ከጠቀሰ፣ ያንን module የሚያስገቡ ወይም መንገዱን የሚጠቅሱ ሙከራዎች ሁሉ ይመረጣሉ። ምርጫው ሙከራን ከመዝለል ይልቅ ሙከራን ማስኬድን ይመርጣል። በዚህ ሥራ ምንም suite የማይሰበስበው ፋይል (e2e spec፣ የsub-package ሙከራ) በሥራው ማጠቃለያ ይዘረዘራል እንጂ አይሰራም።

ባዶ ምርጫ ማንኛውም ጭነት ከመካሄዱ በፊት ስራውን ያቆማል። በ diff ውስጥ ኮድ ካለ፣ ስራው ይዘለዋል፤ የ unit፣ Vitest እና integration ስራዎች ሁሉንም ሙከራ ያስኬዳሉ።

ምርጫው አሁንም ሊያያቸው የማይችላቸው፣ ስለዚህም አሁንም በባች ውስጥ ብቻ የሚካሄዱት፦

- በሁለት ወይም ከዚያ በላይ በሆኑ ረዳት ሞጁሎች በኩል የሚደረስበት ሰነድ (የረዳት ረዳት)፤
- ሙከራው የስክሪፕቱን ዱካ እንደ ሊተራል ሳይጠቅስ የሚያስነሳው ስክሪፕት የሚያነበው ሰነድ፣ ወይም ሙከራው የሚያስመጣው በ `src/` ወይም `open-sse/` ስር ያለ ሞጁል።

### የሌሊት የስራ ፍሰቶች (በመርሃ ግብር የሚካሄዱ፣ ምክረ ሀሳባዊ)

እነዚህ በ cron መርሃ ግብር (እና `workflow_dispatch`) ይካሄዳሉ፤ በ PR ላይ ግን በፍጹም አይካሄዱም። ሁሉም ምክረ ሀሳባዊ ናቸው።

| የስራ ፍሰት                | የሚያረጋግጠው                                                                                                                                | ማገድ          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | የ fast-check የባህሪ ሙከራዎችን በዘፈቀደ ዘር + ከፍተኛ የሩጫ ብዛት ያረጋግጣል                                                                                 | **ምክረ ሀሳባዊ** |
| `nightly-resilience`   | የ heap እድገት መግቢያ፣ የ chaos ስህተት-ማስገባት፣ k6 ጭነት/የጽናት ሙከራ                                                                                   | **ምክረ ሀሳባዊ** |
| `nightly-llm-security` | የ promptfoo ማስገባት መከላከያ (የማገጃ ሁነታ) + garak መመርመሪያዎች (የአቅራቢ ሚስጥር ከሌለ ይዘለላል)                                                              | **ምክረ ሀሳባዊ** |
| `nightly-schemathesis` | የ OpenAPI ውል ፉዝ ሙከራ (schemathesis) በ `docs/openapi.yaml` ላይ በመጠቀም በህይወት ያለ OmniRoute ላይ — የዝርዝር መጣሶችን / ያልተያዙ 500ዎችን ያጋልጣል (Fase 8 B.4) | **ምክረ ሀሳባዊ** |
| `nightly-mutation`     | በፈጣን የ unit መስመር ላይ የ Stryker የሚውቴሽን-ሙከራ ውጤት — በሕይወት የሚቆዩ ሚውቴንቶች ደካማ አረጋጋጮችን ያጋልጣሉ                                                      | **ምክረ ሀሳባዊ** |
| `nightly-compat`       | በሚደገፉት `engines.node` ክልሎች ላይ የ Node ኤንጂን ተኳሃኝነት ማትሪክስ                                                                                  | **ምክረ ሀሳባዊ** |

የአፈጻጸም መነሻ መለኪያዎች (heap፣ TTFB፣ የግንባታ ጊዜ) ይመዘገባሉ እንጂ እንደ መስፈርት አይገድቡም፦ [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) ይመልከቱ (`npm run perf:lts-baseline`)።

---

## የፍጥነት ደረጃ (2026-08-30 → v4.0 LTS): እያንዳንዱ መነሻ በ20% ተፈታ

የባለቤት ውሳኔ (2026-08-30)፡ እስከ v4.0 ሞዱላራይዜሽን ድረስ የእዳ መስመሩን ከመያዝ በላይ የመርከብ ፍጥነት አስፈላጊ ነው። እያንዳንዱ** ቁጥር** ratchet መነሻ መስመር በአንድ ኦዲት ሊደረግ በሚችል ማለፊያ በ20% ተፈታ እና ምእራፉ `config/quality/quality-baseline.json` ታውጇል።

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| ምን ተለወጠ                                                                                                                                             | የት                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — ዝቅተኛ-የተሻለ ቆጠራዎች × 1.2፣ ከፍተኛ-የተሻለ መቶኛ ÷ 1.2 (የሽፋን ወለል 60 ተቀምጧል፣ `eslintErrors` 0 ይቆያል፣ `eslintWarnings` 0 → 20% የቀዘቀዘው የማፈኛ ብዛት) | `quality-baseline.json` (`_relax_velocity_2026_08_30` ማስታወሻ ከ → በኋላ ይዘረዝራል)                            |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                    | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, እያንዳንዱ `frozen[*]` / `testFrozen[*]` መስመር ቆብ × 1.2                                                                                | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code ቆጠራ × 1.2                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                 | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ምክር ይሆናል `_policy.requireTighten === false` እያለ                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| የማታ `bank-ratchet-shrinks` ባለበት ይቆማል (የተለካውን መጨማደድ ባንክ ያደርግና የጭንቅላት ክፍሉን ይቀልብሰዋል)                                                                   | `.github/workflows/nightly-release-green.yml`                                                          |

ፈቃዶች (`eslint-suppressions.json`፣ `test-masking-allowlist.json`፣ `test-discovery-baseline.json`፣ …) ናቸው።** አይደለም** በጀቶች እና አልተነኩም. Pass/fail የፖሊሲ በሮች (ምስጢሮች፣ SQL ደንቦች፣ docs/env ውል፣ i18n እኩልነት፣ የክፍል ፈተናዎች) አልተለወጡም — ቀይ ፈተና አሁንም ቀይ ፈተና ነው።

**መገልገያ**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — የአንድ-ምት ማስታገሻ (`scripts/quality/relax-baselines.mjs`); በተመሳሳዩ ማስታወሻ ሁለት ጊዜ ለመሮጥ ፈቃደኛ አልሆነም።
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — እያንዳንዱን የቁጥር በር የሚለካው CI በሚያደርገው መንገድ ነው እና የቀረውን ዋና ክፍል በበር (`scripts/quality/baseline-headroom.mjs`) ያትማል። የምሽት `baseline-headroom` ስራ ሰንጠረዡን በስራ ሂደት አሂድ ማጠቃለያ ላይ ያትማል እና JSON/Markdown ሪፖርቱን ለ90 ቀናት ያህል `baseline-headroom-<run_id>` ይሰቀላል። ማስጠንቀቂያ እና ወሳኝ ረድፎች በካፒታቸው 10% ውስጥ ወይም ቀድሞውኑ በላዩ ላይ ያሉትን በሮች ይለያሉ። እነዚህን ሪፖርቶች እንደ የበጀት አጠቃቀም የመጀመሪያ ማስጠንቀቂያ ይከልሱ; የአጥቂውን በር `_rebaseline_*` ማስታወሻዎች ይፈትሹ። ሥራው ከአሁን በኋላ ቋሚ ችግር አይፈጥርም ወይም አያዘምንም፤ #12149 የቀደመውን የሪፖርት ታሪክ ይጠብቃል።

**አዲስ ኮድ ሁነታ (እንደ እርስዎ-ኮድ አጽዳ) — ከ2026-08-30፣ PR ፈጣን መንገድ ብቻ**

በ `pull_request` ዝግጅቶች ላይ `quality.yml` `--base-ref <PR base SHA>` ወደ `check:file-size`፣ `check:complexity-ratchets` እና `check:dead-code` ያልፋል። ለ `check:complexity-ratchets` እና `check:dead-code` በሩ HEAD ከውህደት-መሰረት ጋር ያወዳድራል።** PR በነካባቸው ፋይሎች ላይ ብቻ ተገድቧል** (`scripts/check/newCodeMode.mjs`: የውህደቱ መሠረት በተጣለ `git worktree` ውስጥ ተፈጽሟል፣ ESLint/knip እዚያ ይሮጣል እና HEAD ላይ፣ የፋይል ቆጠራው ይለያያል)

- **ማገድ** — የ PR በተለወጠው ፋይሎች ውስጥ cyclomatic/cognitive ጥሰቶችን ወይም የሞተ ወደ ውጭ መላክን አክሏል (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` በምዝግብ ማስታወሻው ውስጥ);
- **ምክር** — ዓለም አቀፋዊው ጠቅላላ ከቀዘቀዘው መነሻ መስመር ጋር ሲነጻጸር። የተወረሰ መንሳፈፍ ንፁህ PR በጭራሽ አይቀላም; ተንሳፋፊው በሚለቀቅበት ጊዜ እንደገና ቀዘቀዘ እና በዋና ክፍል ስራው ይታያል።

`check:file-size` ቤዝ ሪፍ በራሱ ውል ይጠቀማል (`scripts/check/check-file-size.mjs`፣ #8522)፡ በዛፉ ውስጥ ያለውን እያንዳንዱን ምንጭ እና የፈተና ፋይል ይፈትሻል፣ የእያንዳንዱን የመስመር ቆጠራ በ PR ቤዝ በ `git show` ያነባል እና ፋይሉን የሚወድቀው ከዋናው የመነሻ ጣሪያ (`frozen` / `testFrozen`፣ ወይም `cap` / `testCap` ለፋይል መነሻው ውጭ ላለ ፋይል) ሲያድግ ብቻ ነው። ቀድሞውንም በመሠረቱ ላይ የተንሰራፋ ፋይል ስለዚህ ንፁህ PR በጭራሽ አይቀላም።

`check:boundary:ratchet` በነጠላ ቁጥሩ (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) ላይ አንድ አይነት ህግ ነው የሚተገበረው፡ በ PR ክስተቶች ሁለቱም `quality.yml` fast-gates እና `ci.yml` lint job PR base SHA ያልፋሉ፣ ቤዝ ቁርጠኝነት የሚለካው ከ `git archive` ኤክስፖርት ነው፣ እና PR የማይሳካው `open-sse → src` ጠርዝ ቆጠራው `metrics.boundaryOpenSseToSrc` ትልቅ ሲበልጥ እና በመሠረቱ ላይ ያለው ቆጠራ ነው። ከጣሪያው በላይ የመሠረት ተንሸራታች (`base drift herdado`) ሪፖርት ተደርጓል ነገር ግን ንፁህ PR ፈጽሞ አይቀላም; push → ዋና ፍፁም ጣሪያውን ይጠብቃል፣ እና ሊፈታ የማይችል መሰረት SHA በማስጠንቀቂያ ወደ እሱ ይመለሳል። በአንፃራዊ ውድቀት፣ በሩ ከፍርዱ በፊት እስከ አስር የሚደርሱ የማስመጫ ጠርዞችን ይዘረዝራል ከፍርዱ በፊት `[boundary] new edge: <from> → <to>` እና ምን ያህል እንደቀረ ሪፖርት ያደርጋል። በ GitHub Actions፣ እያንዳንዱ የተዘረዘረው ጠርዝ የስህተት ማብራሪያም ያወጣል፣ ከማስመጣው ፋይል ጋር የተገናኘ፣ ዱካው ባለ 200-ቁምፊ ማሳያ ገደብ ውስጥ ሲገጥም እና ምንም የቆየ `##[` የስራ ፍሰት-ትዕዛዝ ምልክት አልያዘም።

ሁለንተናዊ ወረፋ እጩ (ወደ `omni-queue/**` ግፋ ፣ [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ይመልከቱ) እንደ የመጎተቻ ጥያቄ ተመሳሳይ አያያዝ ያገኛል፡ ሁለቱም የስራ ፍሰቶች የእጩውን መሰረት (`needs.changes.outputs.candidateBase`) እንደ `--base-ref` ያልፋሉ፣ እና `check:ts7-diagnostics-ratchet` በሱ ላይ ይሮጣል። ለሁለቱ አዲስ-ኮድ በሮች የንፅፅር መሰረቱ SHA እራሱ ነው እንጂ የበላይ ውህደት የመጀመሪያ ወላጅ አይደለም፣ስለዚህ የቡድኑ ሁሉ የመሳብ ጥያቄ ይፈረድበታል።

`workflow_dispatch` ይሮጣል፣ የተለቀቀው-አረንጓዴ መጥረግ እና የምሽት የጭንቅላት ክፍል ስራ ምንም PR መሰረት የላቸውም እና ፍፁም (አለምአቀፍ) ንፅፅርን ይጠብቁ። ሽፋን፣ ብዜት እና ዓይነት ሽፋን ለአሁኑ ዓለም አቀፋዊ ሆነው ይቆያሉ (መሣሪያዎቻቸው በፋይል ልዩነት በርካሽ አያዘጋጁም) — ለተመሳሳይ ሕክምና እጩዎች።

**ደረጃውን በ v4.0 መዝጋት (LTS = ከበፊቱ የበለጠ ጥብቅ ነው፣ "ወደ መደበኛው መመለስ አይደለም")**

1. በንጹህ `release/v4.0.0` ጫፍ ላይ `npm run quality:headroom --json` ለመዝገቡ፣ ከዚያም `npm run quality:ratchet -- --update`፣ `check:file-size --update`፣ `check:complexity-ratchets --update`፣ `check:dead-code --update`፣ እያንዳንዱ የጽሕፈት መኪና በር `--update` — እያንዳንዱ መነሻ መስመር ወደሚለካው እሴት ይወርዳል።
2. `_policy` ከ `quality-baseline.json` ሰርዝ ( `--require-tighten` እንደገና ማስታጠቅ እና የምሽት ባንክ)፣ `THRESHOLD = 36` (ወይም ከዚያ በላይ) በ `check-openapi-coverage.mjs` ወደነበረበት ይመልሱ።
3. ሞዱላራይዜሽኑ የተከፈለበት ቦታ ከሚለካው በላይ አጥብቅ፡ የፋይል መጠን `cap` ወደ 1000 (ወይም 800)፣ የሽፋን ወለሎች + 5፣ የሞተ ወደ ውጭ መላክ 0 ለሞዱላራይዝድ ፓኬጆች።

## የራቸት መነሻ (`quality-baseline.json`)

የራቸት ሞተሩ (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json`ን
ያነባል እና ከአዲስ ከተሰበሰበው `quality-metrics.json` ጋር ያወዳድራል። ከepsilon በላይ
የሚያሽቆለቁል ማንኛውም መለኪያ ግንባታውን እንዲሳካ ያደርጋል። በ`ci.yml` ሞተሩ
በመነሻው ላይ በተለያዩ ሁለት ክፍሎች ሁለት ጊዜ ይሰራል፦ `--only coverage.` በ
`test-coverage` እና `--except coverage.` በ`quality-gate` (እዩ
[የሽፋን ራቸቱ በ`test-coverage` ይሰራል](#the-coverage-ratchet-runs-in-test-coverage))።

አሁን የሚከታተሉ መለኪያዎች፦

| መለኪያ                  | አቅጣጫ   | ትርጉም                             |
| --------------------- | ------ | -------------------------------- |
| `eslintWarnings`      | `down` | የESLint ማስጠንቀቂያዎች ብዛት መጨመር የለበትም |
| `coverage.statements` | `up`   | የመግለጫዎች ሽፋን መቀነስ የለበትም           |
| `coverage.lines`      | `up`   | የመስመሮች ሽፋን መቀነስ የለበትም            |
| `coverage.functions`  | `up`   | የፋንክሽኖች ሽፋን መቀነስ የለበትም           |
| `coverage.branches`   | `up`   | የቅርንጫፎች ሽፋን መቀነስ የለበትም           |

ከእውነተኛ መሻሻል በኋላ መነሻውን ለማዘመን፦

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

የ`--update` አማራጩ አሁን የተለካውን እሴት ወደ `quality-baseline.json` ይጽፋል።
መሻሻልን መመዝገብ የልቀት/የሌሊት ሥራ ነው፣ የባህሪ ማሻሻያ PR ሥራ አይደለም፦
`--require-tighten` (ደረጃ 6A.5) ያልተመዘገበ መሻሻልን በልቀት ሁኔታ ብቻ
(push፣ schedule፣ የልቀት PR፣ የአካባቢ ሩጫዎች) እንደ ስህተት ይወስዳል። በባህሪ PR
(`pr` gate mode) ውስጥ መሻሻሉን እንደ መረጃ ያሳያል እና ያልፋል፤ መቀነስ ግን
በሁለቱም ሁኔታዎች እንደ ስህተት ይቆጠራል። በፍጥነት ደረጃው ውስጥ በሁሉም ቦታ
ምክር ብቻ ነው (`_policy.requireTighten: false`)። እዩ
[የተፈጠሩ ፋይሎች እና በልቀት የሚጻፉ የተመኑ መነሻዎች](#generated-files-and-derived-baselines-written-at-release)።

### CodeQL ራቸት፦ የማደሻ ዑደት እና በእጅ ማስነሻ

**ወሰን።** በpull request (`ci.yml` → `quality-gate` እና `quality.yml` →
`lint-guard` ውስጥ `CODEQL_RATCHET_SCOPE: auto`) ላይ ጌቱ PR የሚያስገባውን
ነገር ይመዝናል፦ የPR የራሱ ትንተና (`refs/pull/N/head`፣ በhead commit ላይ) ያለውን
ክፍት CodeQL ማንቂያ፣ የማንቂያው ቁጥር በbase branch ላይ ክፍት ካልሆነ። ቢያንስ
አንድ ማንቂያ በPR ከተጨመረ እና የbase ብዛት ከተጨመሩት ጋር ተደምሮ
`metrics.codeqlAlerts.value`ን ካለፈ ብቻ ነው የሚያስቆመው። ለhead ትንተና እስከ
`CODEQL_RATCHET_WAIT_SECONDS` (በሁለቱም workflowዎች 900፤ `--wait` ከእሱ ይበልጣል)
ይጠብቃል፣ በየ60 ሰከንዱም ይመረምራል። 5xx ስህተት አንድ ጊዜ ዳግም ይሞከራል።
ትንተና ከሌለ ወይም ሌላ የAPI ስህተት ካለ፣ ወደ ከታች ወደተገለጸው የልቀት ወሰን
ይመለሳል እና ይህንን በሎጉ ይገልጻል። Base ከጣሪያው በላይ ከሆነ፣ የPR ወሰኑ PRን
ሳያስቆም `::warning` ማብራሪያን ("release over the CodeQL ceiling: N > M")
በPR check ላይ ያሳያል። የPR ውሳኔን በአካባቢዎ ለመድገም፦
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`።

**የልቀት ወሰኑ የሚያስቆመው የት ነው።** የልቀት ወሰኑ የdefault branch ክፍት
ማንቂያዎችን ከጣሪያው ጋር ያነጻጽራል። በ`main` ላይ በሚደረጉ push ብቻ ያስቆማል፦
`ci.yml` እና `quality.yml` በpush ጊዜ የሚሰሩት ለ`main` እና `omni-queue/**` ብቻ ነው፣
ደረጃው በomni-queue candidate ላይ `continue-on-error` ነው፣ እና Release-Green
እንደ DRIFT ንጥል ይመዘግበዋል፤ ይህም base-red በፍጹም አይከፍትም። ስለዚህ
`main` ከመድረሱ በፊት ከጣሪያው በላይ የሆነ ልቀት ምንም ነገር አያስቆምም፦ እያንዳንዳቸው
አንድ ማንቂያ የሚጨምሩ ሁለት PRዎች በ5 ላይ ያለ base ላይ ሁለቱም ያልፋሉ፣ እና
ልቀቱ ወደ 7 ይደርሳል፤ ምንም ቀይ check አይኖርም፣ በኋላ በሚመጡ PRዎች ላይ
`::warning` ብቻ ይኖራል። በፈቃደኝነት የሚነቃው
`validate-release-green.mjs --codeql-hard` (በነባሪ ጠፍቷል፤ የባለቤቱ ውሳኔ)
ከጣሪያው በላይ የተለካ ብዛትን HARD ያደርገዋል፤ በዚህም መዋሃዶችን የሚያቆመውን
base-red ጉዳይ ይከፍታል። የተዘለለ ልኬት DRIFT ሆኖ ይቀራል። በ
`nightly-release-green.yml` ውስጥ ማንቃቱ በማረጋገጫ ደረጃው ላይ
`security-events: read` እና `GH_TOKEN` ያስፈልገዋል። እነዚህ ከሌሉ ራቸቱ
ይዘላል እና ንጥሉ "not measured" ብሎ ይመዘግባል።

የልቀት ወሰኑ **በመርሃ ግብር የሚታደስ የማከማቻ ሁኔታን ነው የሚያነበው — በPR ሁሉ
አይደለም።** `gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup`
`state: configured`, `schedule: weekly` ብሎ ያሳያል፦ ይህ የGitHub default-setup ስካን ነው፣
በእያንዳንዱ push የሚካሄድ ትንተና አይደለም። ውጤቱም፦ ማንቂያዎችን የሚያስተካክል
PR ከተዋሃደ በኋላ፣ ቀጣዩ በመርሃ ግብር የሚካሄድ ስካን እስኪሰራ ድረስ የልቀት ወሰኑ
የድሮውን ከፍተኛ ብዛት ማንበቡን ይቀጥላል። ክፍት PRዎች የሚመዘኑት በPR ወሰን ነው፣
ስለዚህ የቆየው የልቀት ብዛት እንደገና ቀይ አያደርጋቸውም።

**በእጅ ማደስ**፦ `gh workflow run codeql.yml --ref release/vX.Y.Z` ትንተናውን እንደገና
ያስኬዳል እና ማንቂያዎቹን በጥቂት ደቂቃዎች ውስጥ እንደገና ያትማል። መጀመሪያ
`.github/workflows/codeql.yml`ን ያንብቡ — ራስጌው ይህ `workflow_dispatch`-only የሆነው
**ከGitHub "default setup" ጋር ስለሚጋጭ** መሆኑን ያብራራል
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)።
`push`/`pull_request`/`schedule` ቀስቃሾችን መመለስ ከመጀመሪያ **የባለቤት እርምጃ**
ይፈልጋል፦ Settings → Code security → CodeQL: Default → Advanced። ያንን መቀየሪያ
ሳያደርጉ `schedule:` ቀስቃሽ አይጨምሩ — የሚያደርገው የሚያልፉ ሩጫዎችን ብቻ
ማመንጨት ነው።

**ብዛቱ ከቀነሰ በኋላ መነሻውን ያጥብቁ** — `node scripts/check/check-codeql-ratchet.mjs
--update` አዲሱን የተለካ ብዛት ወደ `quality-baseline.json` →
`metrics.codeqlAlerts.value` ይጽፋል፤ በዚህም ራቸቱ ወደ አሮጌው ጣሪያ እንደገና መመለስን
በዝምታ እንዳይፈቅድ። የተሰራ ምሳሌ (2026-09-02/03)፦ PR #12502 7 እውነተኛ
ማንቂያዎችን አስተካክሏል (13 → 6 የተለኩ ክፍት ማንቂያዎች)፤ PR #12530 የቀዘቀዘውን
መነሻ 11 → 6 በማድረግ እንዲመሳሰል አጥብቆታል፤ ከዚያም የቀሩት 6 በእያንዳንዱ
ማንቂያ ማስረጃ በመስጠት እስከ 0 ክፍት ድረስ ተሰርዘዋል።

**ማስወገዶች የኦፕሬተሩ ውሳኔ ናቸው (ጠንካራ ደንብ #14)** — የቴክኒክ ምክንያቱን
በማስወገጃ አስተያየቱ ውስጥ ሳይመዘግቡ የCodeQL ማንቂያን በፍጹም አያስወግዱ፦
`won't fix` ለupstream-protocol መስፈርት፣ `used in tests` ለtest fixture፣
`false positive` CodeQL ማየት ለማይችለው sanitizer (ምሳሌ፦
`docs/security/ERROR_SANITIZATION.md`)።

---

## የሙከራ ዳግም ሙከራ መመሪያ (WS5.4, v3.8.49)

ዳግም ሙከራ ለእያንዳንዱ ሩነር ብቻ ነው፤ ፈጽሞ ዓለም-አቀፍ የሆነ አጠቃላይ ዳግም ሙከራ አይደለም — አጠቃላይ ዳግም ሙከራ እውነተኛ የሪግሬሽን ችግሮችን
ወደማይታዩ የፍሌክ ሙከራዎች ይቀይራል፦

| ሩነር              | መመሪያ                                                                                                            | ምክንያቱ                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | በCI ብቻ `retries: 2`፣ ከ`trace: on-first-retry` ጋር                                                                | የአሳሽ/ኔትወርክ ጊዜ አቆጣጠር በእውነት በተወሰነ ደረጃ ተገማች አይደለም፤ ከtrace ጋር የሚደረግ ማንኛውም ዳግም ሙከራ ፍሌክ ሙከራን ሊመረመር ወደሚችል አርቲፋክት ይቀይረዋል |
| Vitest           | ምንም ዓለም-አቀፍ ዳግም ሙከራ የለም። በፍሌክነቱ የተረጋገጠ ሙከራ በእያንዳንዱ ሙከራ ደረጃ ግልጽ የዳግም ሙከራ መመሪያ ይኖረዋል (በdiff ውስጥ የሚታይ፣ በPR የሚገመገም) | የማግለያ ዝርዝሩ በማከማቻው ውስጥ እንዲቆይ ያደርጋል፣ ፈጽሞ ግልጽ ያልሆነ አያደርገውም                                                          |
| node:test (unit) | ምንም ዳግም ሙከራ በፍጹም የለም                                                                                            | የሚፍሌክ የክፍል ሙከራ በሙከራው ውስጥ ያለ ሳንካ ነው — አስተካክለው፣ እንደገና አታስኬደው                                                       |

የፍሌክ ቴሌሜትሪ ከደረሰ በኋላ (WS5.2/5.3) የሚፈለጉ የSLO ግቦች፦ በእያንዳንዱ ሙከራ <1% የፍሌክ መጠን
(“አሁኑኑ አስተካክል” መነሻ ገደብ)፣ በእያንዳንዱ ፓይፕላይን ≥95% የማለፍ መጠን። የኢንዱስትሪ ማጣቀሻ እሴቶች —
ከራሳችን ልኬቶች ጋር እንደገና መለካት።

## በልቀት ደረጃ የRatchet መዛባት (WS5.5, v3.8.49)

አንድ ratchet (የፋይል መጠን፣ ውስብስብነት፣ eslint ማስጠንቀቂያዎች) በንጹሕ የልቀት
ጫፍ ላይ ወደኋላ ሲመለስ — ማለትም የmergeዎች **ጥምረት** ወደኋላ እንዲመለስ አድርጎታል፣ እና የትኛውም ነጠላ PR በራሱ branch ላይ
የኋሊት መመለሱን አያስከስተውም — ማስተካከያው የ**release captain ሲሆን፣ አንድ ጊዜ፣ በ
release branch ላይ** መደረግ አለበት፦ extraction/refactorን ይምረጡ፤ rebaseline ማድረግ ያለበት በሰነድ የተመዘገበ
የማስረጃ ግቤት ካለ ብቻ ነው። የጥምረት መዛባትን በአበርካች PR ላይ በፍጹም አይጫኑ፣ እና
ለእያንዳንዱ PR rebaseline በፍጹም አያድርጉ (ያ እውነተኛ የኋሊት መመለሶችን ይደብቃል)። መጀመሪያ ለይተው ይወቁ፦ PRዎ እንዳስከተለው ከመገመትዎ በፊት በprobe worktree ውስጥ
በንጹሑ ጫፍ ላይ ቀዩን ውጤት እንደገና ያስከስቱ።

## የተመነጩ ፋይሎች እና የተነሱባቸው መነሻ መለኪያዎች (በልቀት ጊዜ የሚጻፉ)

ዕቅድ 2026-11-13 ("የተነሱ ቁጥሮች እና ጽሑፎች የሚፈቱት በልቀት ጊዜ ብቻ ነው")፦ የባህሪ PR የሚከተሉትን
**ምንጭ** ይቀይራል — `src/shared/constants/providers.ts`፣ `docs/openapi.yaml`፣ የክህሎት ካታሎግ፣
የነጻ-ደረጃ ካታሎግ፣ እና አዲስ e2e spec። ከዚያ ምንጭ የሚሰሉትን ፋይሎች እንደገና
አያመነጭም፣ እንዲሁም የተለካ መሻሻልን ወደ መነሻ መለኪያ አያከማችም። እነዚህ
ፋይሎች አንድ ጊዜ በልቀት ማደሻ (`release:refresh-derived`) ወይም በሌሊት ማደሻ PR እንደገና ይጻፋሉ። ከዚህ በፊት፣ እያንዳንዱ ተመሳሳይ PR የራሱን እንደገና የተመነጨ ቅጂ ይዞ ይመጣ ነበር፣ ይህም ከሚቀጥለው ውህደት ጋር ይጋጭ ነበር (2026-11-13፦ ከ321 ክፍት
PR-ዎች ውስጥ 30 `PROVIDER_REFERENCE.md`ን እንደገና ጽፈዋል፣ 26–28 ደግሞ የREADME ሥዕላዊ መግለጫዎችን እንደገና ጽፈዋል)።

**ጠባቂው።** `check:pr-derived-paths` (job `pr-test-policy`) በ
`config/quality/derived-paths/` ውስጥ ያለ የቤተሰብ ፋይልን የሚነካ የባህሪ PR ካለ አይሳካም፦

| ቤተሰብ        | ፋይሎች                                                                                                                                                                                                                                     | እንደገና የሚጻፈው በ                                                                                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; አሥራ ሁለቱ የተመነጩ README SVG-ዎች፤ `skills/*/references/**`; ምንም ብጁ ብሎክ የሌላቸው `SKILL.md` ፋይሎች | `release:refresh-derived` (facts, docker-pulls)፣ `node scripts/release/reach-facts.mjs` (nightly)፣ `gen:provider-reference`፣ `docs:readme-diagrams`፣ `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                        | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

ጸሐፊዎች (`release/v*`፣ `chore/derived-*`፣ እና ለመነሻ መለኪያዎች `chore/bank-ratchet-*`) ከዚህ ነጻ ናቸው፤ እንዲሁም አንድ ቤተሰብ ብቻ ከተጓዳኞቹ ጋር የሚቀይር PR እንዲሁ ነጻ ነው (ለ`generated`፦ የመነጨው ስክሪፕቶች፣ ሙከራዎቻቸው፣ የagent-skill ግብዓቶች — `src/shared/constants/agentSkills.ts`፣ በእጅ የተጻፉ `skills/**` ሰነዶች፣ `docs/openapi.yaml` — እና `changelog.d/**`)፣ ለምሳሌ የhero አቀማመጥ ለውጥ ከእንደገና ከተመነጨው SVG ጋር፣ ወይም ሙከራው እንደገና የተመነጩትን `SKILL.md` ፋይሎች የሚያነብ የክህሎት ማስተካከያ። በእጅ የተጻፈ `<!-- skill:custom-start -->` ብሎክ ያለው `SKILL.md` በቤተሰቡ ውስጥ አይካተትም፦ ብጁ ብሎኩ ከባህሪው አጠገብ ሊስተካከል ይችላል።

የተረፉ ነገሮችን ማጽዳትም በቤተሰቦቹ አይመረመርም፦ የውህደት መነሻው ያ መስታወት ካለው እና `<doc>` በPR-ው የመጨረሻ ሁኔታ ከእንግዲህ ከሌለ፣ PR አንድን `docs/i18n/<locale>/<doc>` ሊሰርዝ ይችላል፤ እንዲሁም `.i18n-state.json` እንደዚህ ያሉ ሰነዶችን ከ`sources` ለማስወገድ ብቻ ሊያርትዕ ይችላል። ጠባቂው እነዚያን ፋይሎች በ`orphan-cleanup` ስር ይዘረዝራል። አሁንም ያለውን ሰነድ መስታወት መሰረዝ ጥሰት ሆኖ ይቀጥላል፦ ያንን ሁኔታ የሚከታተል ሌላ የሂደት መስመር የለም፣ እና የ`llm.txt` እና `CHANGELOG.md` መስታወቶች የራሳቸው ጸሐፊዎች አሏቸው።

**ምርመራዎቹ፣ በእያንዳንዱ የጌት ሁነታ** (`scripts/check/lib/gateMode.mjs`; ረዳት
`scripts/check/lib/derivedArtifactScope.mjs`)፦

| ምርመራ                                                                        | `release` (push፣ schedule፣ release PR፣ local)                                | `pr` (feature PR፣ queue batch)                                                                                                                                          |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | እያንዳንዱ skill ከ generator ውጤት ጋር እኩል መሆን አለበት                                 | የተፈጠረው ጽሑፍ (ከ custom block ውጭ) ወይም `references/` በ PR የተስተካከለባቸው skills ብቻ፤ ካልሆነ `SKIP reason=pr-mode`                                                                  |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | እያንዳንዱ SVG ከ generator ጋር እኩል መሆን አለበት፤ እያንዳንዱ spec የ timings መግቢያ ሊኖረው ይገባል | PR ያስተካከላቸው artifacts ብቻ፤ የቀሩት `SKIP reason=pr-mode`፤ diff base ከሌለ → እያንዳንዱ artifact ይመዘናል (fail-closed)                                                               |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | እያንዳንዱ SVG                                                                   | PR ያስተካከለው SVG ብቻ፣ base ሲፈታ፤ `test-unit`'s shallow PR checkout base ስለሌለው፣ ሙከራው እዚያ `SKIP reason=base-unresolved` ብሎ ይዘላል፣ እና `check:generated-artifacts` ንጽጽሩን ያስተዳድራል |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | እያንዳንዱ spec መግቢያ ሊኖረው ይገባል                                                   | ከ SVG ሙከራዎች ጋር ተመሳሳይ ደንብ (አዲስ spec በ median weight ይሰራል)                                                                                                                |
| `check-quality-ratchet.mjs --require-tighten`                               | በባንክ ያልገባ improvement አይሳካም (`_policy` ካልሆነ)                                 | improvement ሪፖርት ይደረጋል፣ በጭራሽ እንደ ውድቀት አይቆጠርም፤ regression ግን አሁንም ይሳካል                                                                                                   |

የ release mode እነዚህ ምርመራዎች ከመከፈላቸው በፊት የነበራቸውን verdicts፣ exit codes እና messages ይጠብቃል፤ ቢበዛ
አንድ መስመር ብቻ ይጨመራል፣ እሱም የተፈታውን mode ይጠቁማል (`[agent-skills-sync] mode=release (auto: local run)`)።
ሙከራዎቹ በ node:test የ `{ skip: releaseOnlyUnlessTouched(...) }` አማራጭ ይዘላሉ፤ ይህም
`check:test-masking` በ report-only block ውስጥ ይዘረዝራል (እሱ `.skip(` ወይም `{ skip: true }` አይደለም፣ ስለዚህ
እንደ hard skip አይቆጠርም)። `check:generated-artifacts` base ሊፈታ በሚችልበት ቦታ ይሰራል፦ job
`lint` (`fetch-depth: 0`)፣ ከ `check:agent-skills-sync` በቀጥታ በኋላ። በአካባቢያዊ ሁኔታ፣
`npm run check:generated-artifacts -- --mode=pr` የ PR ላይ ያ ደረጃ የሚመዝናቸውን ያሳያል። የ
`check:docs-counts` provider-total cross-check ("Provider reference total (doc vs live modules)") የ counts gate አካል ሲሆን የዚያን
gate የራሱን modes ይከተላል።

በአንድ ቤተሰብ ውስጥ ያልተካተቱት፣ ሆን ተብሎ ነው፦ በሰዎች የሚወሰኑ የ policy ፋይሎች (`gate-manifest.json`፣ የ allowlists፣
`admission-policy.json`፣ `provider-assets-provenance.jsonl`፣ `model-lifecycle.json`) እና feature PR ከ code ጋር አብሮ ሊያስተካክላቸው የሚገቡ ጣሪያዎች
(`quality-baseline.json` metric entries፣ የ typecheck/file-size/complexity baselines፣ `eslint-suppressions.json` — PR የቆመ ጥሰትን ሲያስተካክል በ pre-commit
ESLint run የሚጠረጉ)። `src/i18n/routeNamespaces.generated.json` እንዲሁም generated ነው፣ ነገር ግን በ feature PRs ውስጥ ይቆያል፦ app በ run time ስለሚያስገባው፣ refresh እስኪደረግ መጠበቅ አይችልም።

## የRatchet መቀነሶችን ማከማቸት — ወደታች ያለው አቅጣጫ (#8584)

ratchet በግማሽ ብቻ አውቶማቲክ ነው፣ እሱም የተሳሳተው ግማሽ ነው። capን **ማሳደግ**
አሥር ሰከንድ የሚወስድ በእጅ የሚደረግ JSON አርትዖት ሲሆን ቀይ PRን ለመክፈት ፈጣኑ መንገድ ነው።
አንዱን **መቀነስ** ግን አንድ ሰው `--update`ን አስኪዶ ውጤቱን commit እንዲያደርግ ይጠይቃል — እና
የ`bank-ratchet-shrinks` job እስኪተገበር ድረስ ይህን የሚያስኬድ workflow አልነበረም። የተለካው ውጤት
(2026-07-25)፦ 18 frozen ፋይሎች አስቀድመው ከ800-line የአዲስ ፋይል cap ጋር እኩል ወይም ከዚያ በታች ሲሆኑ፣ ከሁሉ የከፋው
በ132× (`src/shared/validation/schemas.ts`፣ 19 መስመሮች 2,523 capን የተሸከሙ) ነበር፤
የውስብስብነት ጣሪያው በ~37 rebaseline ማስታወሻዎች ውስጥ `1794 → 2169` ከፍ አለ፣ በትክክል አንድ
መቀነስ (−1) ብቻ ነበረው፤ እና "በቀጣዩ ዙር በ`--update` አጥብቅ" 31 ጊዜ ተጽፎ አንድ ጊዜ
ብቻ ተከበረ። ያስገኘው ኮድ ከጠፋ በኋላም የሚቆይ cap እያንዳንዱን የተጠናቀቀ decomposition በጸጥታ
ቀጥሎ ፋይሉን ለሚያርትዕ ሰው የዕድገት ፈቃድ ያደርገዋል።

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ያንን ዑደት ይዘጋል፦

|          |                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------- |
| የሚሰራበት   | `schedule` (3×/day) + `workflow_dispatch` — ሆን ተብሎ **`push` አይደለም**                            |
| የሚለካው    | ከፍተኛውን `release/vX.Y.Z`፣ ከ`release-green` ጋር ተመሳሳይ resolution + injection guard                |
| የሚጽፈው    | `check:file-size --update` እና `check:complexity-ratchets --update` (ሁለቱም በአወቃቀራቸው መቀነስ-ብቻ ናቸው) |
| የሚያረጋግጠው | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                       |
| የሚልከው    | አንድ ሁልጊዜ-ወቅታዊ PR ወደ release branch — በግድ የሚዘምን፣ በፍጹም spam የማይደረግ                               |

ማከማቸቱ ለእያንዳንዱ push ከመሆን ይልቅ በቡድን ይከናወናል፤ ምክንያቱም የlatency መስፈርት የለውም (በ8h ውስጥ
የተከማቸ መቀነስ በቂ ነው)፣ ለእያንዳንዱ merge ማስኬድ ግን በmerge ዘመቻዎች ወቅት PR branchን ደጋግሞ
እንደገና ይገነባ እና በእያንዳንዱ ጊዜ ለሙሉ ESLint ማለፊያ ወጪ ይከፍላል። ማግኘቱ በ
push (`release-green`) ላይ ይቆያል፤ በቡድን የሚከናወነው ማከማቸቱ ብቻ ነው።

### የደህንነት አረጋጋጭ

jobው ያለ ክትትል ወደ baselines ይጽፋል፣ ስለዚህ `verify-ratchet-bank.mjs` ይህን
ተቀባይነት ያለው ያደርገዋል። ከ`--update` በኋላ ያለውን tree ከ`HEAD` ጋር diff ያደርጋል፣ እና እያንዳንዱ ለውጥ
ከሚከተሉት አንዱ ካልሆነ **ምንም commit ከመኖሩ በፊት jobውን ያቋርጣል** — ምንም PR አይከፍትም፦

- የ`frozen` / `testFrozen` ቁጥራዊ ግቤት **የተቀነሰ** ወይም **የተወገደ**
- `complexity-baseline.json` → `count` **የተቀነሰ**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **የተቀነሰ**

ሌላ ማንኛውም ነገር ያወድቃል፦ ቁጥር ማሳደግ፣ ግቤት መጨመር፣ `cap`/`testCap`ን መቀየር፣ ወይም
የ`_rebaseline_*` ማስታወሻን መሰረዝ/እንደገና መጻፍ (እነዚያ ማስታወሻዎች እያንዳንዱ ጣሪያ ለምን
እንደሚኖር የሚገልጹ የኦዲት ዱካዎች ሲሆኑ ከፋይል ግቤቶቹ ጋር በተመሳሳዩ `frozen` object ውስጥ ይቀመጣሉ)።
capን ማሳደግ የሚችል bot ከአሁኑ ሁኔታ በእጅጉ የከፋ ይሆናል። የኋሊት መመለስ
መከላከያ፦ `tests/unit/verify-ratchet-bank.test.ts`።

jobው ወደ `release/*` በፍጹም push አያደርግም — PRን የሚያዋህደው ሰው ነው፣ ስለዚህ የተሳሳተ መለኪያ
ሳይገመገም ሊገባ አይችልም።

## የፈቃድ ዝርዝር መመሪያ

በቅድመ-ነባር ጥሰቶች ላይ የማይወድቅ ማንኛውም በር የታሰረ የፍቃድ ዝርዝር ይጠቀማል (ለምሳሌ፣ `KNOWN_STALE_DOC_REFS`፣ `KNOWN_MISSING`፣ `KNOWN_RAW_SQL`)። ፖሊሲው፡-

**ዋናውን ምክንያት አስተካክል; የተፈቀደ ዝርዝሩን መጠቀም ጥሰቱ አስቀድሞ ሲኖር እና በተመሳሳይ PR ውስጥ ሊስተካከል በማይችልበት ጊዜ ብቻ ነው.**

ወደ የፈቃድ ዝርዝር ግቤት ሲያክሉ፡-

1. ከጽድቁ ጋር አስተያየት ያካትቱ።
2. የመከታተያ ጉዳዩን ያጣቅሱ (ለምሳሌ፣ `// #3498 — Phase 2 feature, not yet implemented`)።
3. ጥሰቱን የሚያስተካክለው በተመሳሳይ PR ውስጥ ያለውን ግቤት አስወግድ — ከአሁን በኋላ ንቁ ጥሰትን የማይፈቅደው የቆየ ግቤት በራሱ ጉድለት ነው (6A.3 የቆየ ማስፈጸሚያ አንድ ጊዜ ወላጅ አልባ በሆነ የፍቃድ ዝርዝር መግቢያ ላይ በሩ አይሳካም)።

መ ስ ራ ት** አይደለም** ፈተናዎች በፍጥነት እንዲያልፉ የፍቃድ ዝርዝር ግቤቶችን ያክሉ። እያደገ የሚሄድ የተፈቀደ ዝርዝር ያለው አረንጓዴ በር የተሳሳተ የጥራት ስሜት ነው።

### PR ላይ በር ሲወድቅ

1. **የበሩን ውጤት በጥንቃቄ ያንብቡ** — የትኛው ፋይል ወይም ምልክት ህጉን እንደጣሰ በትክክል ይነግርዎታል።
2. **ጥሰቱን አስተካክል** — አብዛኞቹ በሮች ኮዱ ልክ እንደ ሆነ ወዲያውኑ የሚያልፍ የፋይል ስርዓት ቼኮች ናቸው።
3. **ጥሰቱ አስቀድሞ ካለ** (ማለትም፣ አላስተዋወቁትም ነገር ግን በሩ አሁን ይሸፍነዋል)፡ የፈቃድ ዝርዝር መግቢያ ከማረጋገጫ አስተያየት እና የመከታተያ ችግር ጋር ያክሉ።
4. **በሩ ራች ከሆነ** (ሽፋን ፣ ESLint ማስጠንቀቂያዎች ፣ ማባዛት ፣ ውስብስብነት)፡ ለውጥህ ልኬቱን አባብሶታል። ዋናውን ጉዳይ አስተካክል ወይም (አልፎ አልፎ) ለውጡ ሆን ተብሎ ከሆነ እና የሜትሪክ ውድቀቱ ተቀባይነት ካለው — ነገር ግን ለምን በ PR መግለጫ ውስጥ ከሆነ `npm run quality:ratchet -- --update` አሂድ።
5. **የምክር በሮች** (`continue-on-error: true`) መረጃዊ — ናቸው ውህደትን አያግዱም ነገር ግን በ CI ማጠቃለያ ላይ ይታያሉ። ለማንኛውም አስተካክላቸው።

---

## አዲስ Gate ማከል

1. `scripts/check/check-<name>.mjs`ን (ወይም `.ts`) ይፍጠሩ። የፖሊሲ gates በ0/1 ይወጣሉ።
   Ratchet-style gates `collect-metrics.mjs`ን በመጠቀም መለኪያን ወደ `quality-metrics.json` ያስገባሉ።
2. `"check:<name>": "node scripts/check/check-<name>.mjs"`ን ወደ `package.json` ያክሉ።
3. በተገቢው job ስር በ`.github/workflows/ci.yml` ውስጥ ያገናኙት
   (policy → `lint` ወይም `docs-sync-strict`፤ ratchet → `quality-gate`)።
4. allowlist ካለው፣ ያረጁ ግቤቶች በራስ-ሰር እንዲገኙ
   `reportStaleEntries()`ን ከ`scripts/check/lib/allowlist.mjs` ይተግብሩ።
5. የgateውን የማግኘት ሎጂክ የሚሸፍን ሙከራ በ`tests/unit/build/` ውስጥ ይጻፉ።
6. ይህን ሰነድ ያዘምኑ (ወደ ተገቢው የjob ሰንጠረዥ አንድ ረድፍ ያክሉ)።

---

## የAgent መሣሪያዎች፦ LSP-in-the-loop (opt-in)

ከCI gates በተጨማሪ፣ OmniRoute **opt-in** የሆነ `agent-lsp` scaffold
(በፕሮጀክት ደረጃ ያለ `.mcp.json`፣ Fase 7 Task 15) ይዞ ይመጣል። TypeScript language serverን ለcoding agents ለማጋለጥ `.mcp.json`ን
ይፍጠሩ፤ ይህም ኮድ ከመጻፋቸው **በፊት** symbols /
diagnosticsን እንዲፈቱ ያደርጋል — የ"የተፈጠረ symbol" ስህተቶችን ከመነሻቸው የሚቀንስ፣
ከ`typecheck:core` ጋር የሚሠራ compile-before-claim አጋዥ ነው። ሆን ተብሎ
በራስ-ሰር እንዳይጫን ተደርጓል (የMCP↔LSP bridgeን እርስዎ ይመርጣሉ እና ያረጋግጣሉ)፤ የተበላሸ ግቤት የግንኙነት
ስህተትን ብቻ ይመዘግባል እንጂ sessionsን ፈጽሞ አያቋርጥም።

---

## የማመቻቸት የሚጠበቅ ሥራ (የROI ግምገማ — ደረጃ 9 ሞገድ 3)

ይህ ዝርዝር ከ`ci.yml` ጋር በ2026-06-17 ተመሳስሎ ተረጋግጧል (የቀድሞው ስሪት
`audit:deps`፣ `check:tracked-artifacts`፣ `check:lockfile`፣ `check:licenses`፣
`check:dead-code`፣ `check:cognitive-complexity`፣ `check:type-coverage`፣
`check:codeql-ratchet`፣ `check:pr-evidence` አልካተተም)። የተስተካከለውን ስብስብ
በመገምገም የሚከተሉት የማመቻቸት እጩዎች ተለይተዋል። **ውህደቶቹ ሜካኒካዊ የCI
ለውጦች ናቸው፤ መቀያየሮቹ/ማስወገዶቹ ለኦፕሬተሩ የተተዉ የፖሊሲ ውሳኔዎች ናቸው።** ከታች ያለው
እስካሁን ምንም አልተተገበረም።

**ከላይ ያልተመዘገበውም** (ምክረ ሃሳብ፣ ዝቅተኛ ምልክት)፦ `docs-lint` ሥራ
(markdownlint + Vale፣ ሙሉ ሥራው `continue-on-error`) እና ራሳቸውን የቻሉ የስካነር የሥራ ፍሰቶች
`semgrep.yml` / `codeql.yml` / `scorecard.yml` ናቸው። `semgrepFindings: 0` በ
`quality-baseline.json` ውስጥ አለ፣ ነገር ግን በ`ci.yml` ውስጥ ከሚከለክል ራቼት ጋር አልተገናኘም — መለኪያው
በአሁኑ ጊዜ ብቻውን ተትቷል።

### ውህደት / የተደጋገሙ ነገሮችን ማስወገድ (ሜካኒካዊ፣ ዝቅተኛ አደጋ)

እያንዳንዱ እጩ በ2026-06-17 ከቀጥታ የጌት ሁኔታ ጋር ተረጋግጧል (እመኑ ግን ያረጋግጡ)፤
በርካታ “ግልጽ” የሚመስሉ ውህደቶች ዕዳን እንደሚደብቁ ተገኝተዋል እና **በቀጥታ ሊተኩ
የሚችሉ አይደሉም**።

- **`check:docs-sync` ሁለት ጊዜ ይሠራል** — በ`lint` ሥራ ውስጥ ብቻውን እና እንደገና በ`check:docs-all` (`docs-sync-strict`) ውስጥ እና በhusky ቅድመ-commit hook ውስጥ። ✅ **ተጠናቋል** — በብቻው የነበረው የ`lint` ጥሪ ተወግዷል።
- **የCVE ስካን** — ❌ **በንጽህና ሊዋሃድ አይችልም።** `audit:deps` ከፍተኛ እና ወሳኝ ማሳሰቢያዎችን ያግዳል (በPR ባልሆኑ ሩጫዎች እና የdependency manifest ላይ ለውጥ በሚያደርጉ የpull request ጥያቄዎች) እና በአምስቱም lockfile ውስጥ ያልተሟሉ ኦዲቶችን ይይዛል። `check:vuln-ratchet` (osv) ከተመዘገበው መነሻ መስመር ጋር ሲነጻጸር _መባባስ_ ሲኖር ይወድቃል እና በሚያስፈልግበት ጊዜ የጎደሉ መለኪያዎችን ይቀበላል። የተወሰነውን የnpm ከባድነት መጠን፣ ከጥቅል ነፃ የሆኑ የኦዲት ደረሰኞችን እና የOSV መነሻ መስመር ማረጋገጫን ለመጠበቅ ሁለቱንም ያቆዩ።

### የጥገኝነት ማሳሰቢያ ልዩ ሁኔታዎች

`config/quality/dependency-audit-exceptions.json` የ`audit:deps` እና
`check:vuln-ratchet` መፍትሔ መድረስ በማይችልበት ጊዜ ወደ ጎን የሚተዋቸውን ማሳሰቢያዎች
ይይዛል (`scripts/lib/dependency-audit-exceptions.mjs`)። አንድ ግቤት ከአንድ ስሪት በታች ያለን አንድ ጥቅል፣ የሚሸፍናቸውን የGHSA መለያዎች፣ እሱን እንዲያስፈልጉ የተፈቀደላቸውን የdev ወላጆች፣ `expiresAt`፣ የክትትል ጉዳይ እና ምክንያቱን ይጠቅሳል። አንድ ግቤት የሚሠራው የሚከተሉት ሁኔታዎች ሁሉ ሲኖሩ ብቻ ነው፦

- በዚያ lockfile ውስጥ ከመፍትሔው በታች ያለው የጥቅሉ ቅጂ ሁሉ `dev: true` ሆኖ በተዘረዘሩት የdev ወላጆች ብቻ የሚፈለግ መሆን አለበት (የምርት መንገድ ጌቱን ያሳጣዋል)፤
- ማሳሰቢያው ተዘርዝሮ እና ወሳኝ ያልሆነ መሆን አለበት (አዲስ ወይም ወሳኝ ማሳሰቢያ አሁንም ያግዳል)፤
- ጊዜው አላለፈበትም መሆን አለበት፣ እና በ`retireWhenLatest` ውስጥ ያሉት የቅርብ ጊዜ ልቀቶች እስካሁን በተስተካከለው ዋና ስሪት ላይ የማይመሰረቱ መሆን አለባቸው።

ግቤትን መጨመር ወይም ማራዘም የባለቤቱ ውሳኔ ነው። የአሁኑ ግቤት፦ `tar` ከ8.0.0 በታች (#21921)።

- **የዑደት ማወቂያ** — ✅ **ተጠናቋል** (#15159 G-01/G-02)። እዚህ የነበረው የቀድሞ ጽሑፍ `check:cycles`ን “አረንጓዴ፣ በጥንቃቄ የተመረጠ” ጌት ብሎ ይጠራው ነበር እና `check:circular-deps` (dpdm) 91 ዑደቶችን ስላሳየ እንደሚከለክል እንዲቆይ ያስረዳ ነበር። ያ አረንጓዴ ምልክት **የሐሰት አረንጓዴ ነበር**፦ `check:cycles` 5 ንዑስ ማውጫዎችን (450 ፋይሎች) ብቻ ይመረምር፣ ከ static `import|export … from` ጋር ብቻ ይጣጣም እና እያንዳንዱን `@/` እና `@omniroute/open-sse/` specifier ይጥል ነበር፤ ስለዚህ በሪፖ ውስጥ የበላይ የነበሩትን dynamic-import + alias ዑደቶች ማየት አይችልም ነበር። ተስተካክሏል፦ ጌቱ አሁን `src` + `open-sse` (5023 ፋይሎች) ውስጥ ይጓዛል፣ specifier ዎችን ከTypeScript AST ይሰበስባል (`import("…")` ይቆጠራል፣ በtype ቦታ ያለ `typeof import("…")` ግን አይቆጠርም) እና የtsconfig `paths`ን ይፈታል። 0 ሳይሆን **14** ዑደቶችን ያገኛል። 14 ቀድሞ የነበሩ ዑደቶች በጌት PR ውስጥ ሊታረሙ ስለማይችሉ፣ `check:cycles` አሁን **ራቼት** ነው (`--ratchet`፣ በ`quality-baseline.json` ውስጥ `metrics.cycles.value = 14` ጣሪያ፣ `direction: down`) — ማንኛውንም _መባባስ_ ያግዳል እና ቁጥሩ መቀነስ ብቻ ይችላል። CI `npm run check:cycles:ratchet`ን ያስኬዳል። የመቀነስ ሥራው ከ**A-01** ጋር ይቀጥላል። `check:circular-deps` (dpdm) እንደ ሰፊ ሁለተኛ አስተያየት ምክረ ሃሳብ ሆኖ ይቆያል።
- **ውስብስብነት** — ✅ **ተጠናቋል** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`)፦ አንድ ESLint ጉዞ፣ በruleId ይቆጥራል፣ ስለዚህ cyclomatic+max-lines እና cognitive መነሻ መስመሮች ራሳቸውን ችለው ይቆያሉ፤ ግለሰባዊ `check:complexity` / `check:cognitive-complexity` ለአካባቢያዊ `--update` እንደነበሩ ይቀጥላሉ።
- **`/api` ፀረ-ሃሉሲኔሽን** — ✅ **ተጠናቋል** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`)፦ አንድ የFS ዝርዝር ቆጠራ ከ`src/app/api`፣ openapi-routes + docs-symbols ውስጥ ይደረጋል፣ አሁንም በተናጠል ሪፖርት ያደርጋሉ፤ ግለሰቦቹ ለአካባቢያዊ ሩጫዎች ይቀጥላሉ።
- **`check:node-runtime` በ11 ሥራዎች ውስጥ ይሠራል** — ⚠️ **ዝቅተኛ ROI።** እያንዳንዱ የተለየ runner ሲሆን ማረጋገጫው ከ1 ሰከንድ በታች ነው፤ አጠቃላይ ቁጠባው ~10 ሰከንድ ብቻ ነው፣ ይህም ርካሽ የእያንዳንዱ ሥራ ጥበቃን ከማጣት ጋር ይነጻጸራል። ለዚህ ለውጥ ዋጋ የለውም።
- **በCI lint ላይ `typecheck:noimplicit:core`** — ✅ **ከlint ሥራ ተወግዷል** (ከዚህ በፊት `continue-on-error` የሚጠቀም ምክረ ሃሳብ ነበር)፤ የሚከለክለው የtype ገጽታ `typecheck:core` + `check:type-coverage` ነው። የአካባቢያዊ ስክሪፕቱ ተጠብቋል።

### መቀየር / መወሰን (የኦፕሬተር ፖሊሲ)

- `check:openapi-security-tiers` (ምክረ ሃሳብ) — ❌ **በንጽህና ሊቀየር አይችልም።** 0 ይመልሳል፣ ነገር ግን በ`LOCAL_ONLY_API_PREFIXES` ስር ያሉ በርካታ `traffic-inspector` መንገዶች `x-loopback-only: true` annotation እንደሌላቸው ያስጠነቅቃል። እሱን ማስፈጸም ከመጀመሪያ እነዚያን annotations ወደ `openapi.yaml` መጨመርን ይጠይቃል።
- `typecheck:noimplicit:core` (ምክረ ሃሳብ) — በአብዛኛው በሚከለክለው `check:type-coverage` ratchet ተተክቷል። ወደ ratchet ይቀይሩት ወይም የሚደገመውን ሁለተኛ `tsc` ሩጫ ያስወግዱ።
- `test:vitest:ui` (አሁን **የሚከለክል**) — ቀድሞ የነበሩ ውድቀቶች በ`vitest.config.ts` ውስጥ `// #8618` የክትትል አስተያየቶች በመጠቀም በግልጽ ተለይተዋል፤ አዳዲስ ውድቀቶች ሥራውን ያሳጡታል።
- `check:secrets` (gitleaks፣ በ3 የተመዘገቡ የሐሰት-አዎንታዊ ውጤቶች ላይ የቀዘቀዘ የሚከለክል ratchet) — 0 ለመድረስ 3ቱን ወደ allowlist ያስገቡ ወይም ወደ ምክረ ሃሳብ ደረጃ ዝቅ ያድርጉት። ከGitHub native secret-scanning + `check:public-creds` ጋር ይደጋገማል።
- `check:pr-evidence` (የሚከለክል፣ የPR-body ጽሑፍን የሚፈልግ) — የሐሰት-አዎንታዊ ውጤት አደጋው ከፍተኛ ነው፤ ከተወገደ የHard Rule #18 አፈጻጸምን ያዳክማል፣ ስለዚህ ይህ በእውነት የፖሊሲ ውሳኔ ነው።
- `semgrep` (ራሱን የቻለ ምክረ ሃሳብ) — ከCodeQL ጋር በOWASP ቤተሰቦች ላይ ይደጋገማል፤ መነሻ መስመሩን ከratchet ጋር ያገናኙ ወይም ያስወግዱት።

## ተዛማጅ ሰነዶች

- የአቅርቦት ሰንሰለት (provenance፣ SBOM፣ Trivy፣ Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — ቁልፍ የተቀመጠ የፓርቲ በር

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, ሥራ `i18n-ui-coverage`). የእያንዳንዱን `src/i18n/messages/<locale>.json` የቅጠል ቁልፍ ስብስብ ከ `en.json` ጋር ያወዳድራል እና ቁልፉ የተጨመረበት ጊዜ ምንም ይሁን ምን በሌለበት ወይም ተጨማሪ ቅጠል ላይ አይሳካም። `__MISSING__:` ቦታ ያዢዎች እንደአሁኑ ይቆጠራሉ (ይዘታቸው የሬሾ ጌት ንግድ ነው)። የሁለቱ diff-based/percentage በሮች ፍፁም ማሟያ ነው `check-ui-keys-coverage` በየአካባቢው 80 % ወለል ያስፈጽማል ( ~ 43 የሌሉ ቁልፎች 13,000 አሁንም 99.7 ይነበባል) እና `check-new-key-coverage` የሚዳኘው PR ወደ `en.json` የሚጨምረውን ቁልፎች ብቻ ነው። የአካባቢ ባች የሚፈጠረው ቅርንጫፉ ከተቆረጠበት ቀን `en.json` ነው እና ለቀናት ሲተረጎም መሰረታዊ ቁልፎችን ሲጨምር; ባች PR በራሱ ምንም ቁልፍ አይጨምርም ስለዚህ ሁለቱም ወንድም እህቶች ባች 1 (#13044) 43 ቁልፎችን በዘጠኝ አከባቢዎች ሲያርፉ እና ባች 2 (#13660) 10 ቁልፎች በስምንት (2026-09-15) ሲያርፉ ዝም አሉ። ቀይ ቀለምን በ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` አስተካክል; `extra` ቅጠል ማለት ምንጩ ጣለው — `sync-ui-keys` ጣለው (`--prune-extra`፣ ነባሪ) ማለት ነው። `--warn` ሳይሳካለት ሪፖርት ያደርጋል። `--catalog=cli` በ `bin/cli/locales` (`npm run i18n:check-keys:cli`) ላይ ተመሳሳይ ንፅፅር ይሰራል; ሁለቱም ደረጃዎች በሥራ `i18n-ui-coverage` ውስጥ ይኖራሉ. ፍፁም ፍተሻው የመልቀቂያ ሁነታ ብቻ ነው፡ አንድ ባህሪ PR `SKIP reason=pr-mode` ያያል እና ጥገናው በተለቀቀው ማደስ ወይም በትርጉም ሞገድ ውስጥ ይሰራል፣ በጭራሽ በባህሪ PR ውስጥ ይሰራል። የአካባቢ ካታሎጎችን የሚቀይር PR እያንዳንዳቸው በውህደት መሰረት ይዳኛሉ (በስራ `i18n-ui-coverage` ስር "ሁለት ሁነታዎችን" ይመልከቱ)።

#### `check-new-key-coverage` — አዲስ-ቁልፍ i18n በር

የዝቃ `check-ui-value-drift` እህት . ያ ሰው የነበረውን የእንግሊዝኛ እሴት ይይዛል** እንደገና ተፃፈ** የእሱ ትርጉሞች ወደ ኋላ ሲቀሩ; ይህ የእንግሊዝኛ ቁልፍ ይይዛል** ታክሏል** አንዳንድ አከባቢዎች ግን ፈጽሞ አልተቀበሉትም።

`check-ui-keys-coverage` ይህንን ክፍል ማየት አይችልም፡ በየአካባቢው መቶኛን ያስፈጽማል እና ከ ~ 13,000 የማይገኙ አስራ አንድ ቁልፎች 99.9% ሽፋን ይተዋል. በአንድ ቋንቋ መቶኛ "ይህ ባህሪ ሳይተረጎም ተልኳል" — መግለጽ አይችልም አንድ ሙሉ ባህሪ ምንም ጽሑፍ በሌለው አዲስ አካባቢ ውስጥ ሊያርፍ እና ቁጥሩን በፍፁም ማንቀሳቀስ ይችላል።

በኮድ ያስቀመጠው ክስተት፡ የኦርኬስትራ ሸራ ምዕራፍ 3 አስራ አንድ ቁልፎቹን በወቅቱ በነበሩት 42 አከባቢዎች ተርጉሟል። ከሰዓታት በኋላ የአውሮፓ ህብረት ቋንቋ ቡድን (#13044) ሪፖውን ወደ 51 አከባቢዎች ወሰደ እና ዘጠኙ አዲስ መጤዎች (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) በጭራሽ አልተቀበሏቸውም. `deepMergeFallback` እንግሊዘኛን በሌለ ቁልፍ ይተካዋል፣ስለዚህ የውድቀት ሁነታ ከባዶ UI — እውነተኛ ይልቅ UI አልተተረጎመም እና በግንባታ ፀጥታ ነበር።

ልክ እንደ ወንድም እህቱ ነው።** ልዩነትን የሚያውቅ** , እንግሊዘኛን በውህደቱ መሰረት ከሚሰራው ዛፍ ጋር በማነፃፀር ፣ስለዚህ ቀደም ሲል የነበሩት ክፍተቶች በረዶ ሆነው ይቆያሉ እና በሩ ለማብራት ፍልሰት አያስፈልገውም።

**`__MISSING__:<english>` ምልክት አያረካውም (ከ2026-09-17 ጀምሮ)።** በሰነድ የተዘገበው — የሩጫ ሰዓቱ ወደ ትክክለኛው የእንግሊዘኛ — ይመለሳል በ2026-09-16 ስምንት ባህሪ PRs 61 ቁልፎችን ጨምሯል እና ምልክት ማድረጊያውን ወደ ሁሉም 65 አካባቢዎች ከመተርጎም ይልቅ ማህተም አድርጓል፡ ይህ በር ሁሉንም ተቀብሏል፣ ምንም ነገር PRs አልዘጋውም፣ እና የእውነተኛ የትርጉም አካል ጥምርታ መግቢያ በር ላይ እገዳው ወድቋል። 2.5% > + )። ምልክት ማድረጊያ አሁን እንደሌለ ትርጉም ተቆጥሯል። የመልቀቂያ ሁነታ ከ2026-11-13 ጀምሮ ብቻ፡ ባህሪው PR `SKIP reason=pr-mode` ያያል፣ እና በተለቀቀው ላይ PR (`BASE_REF=origin/main`) በሩ የሚዳኘው ዑደቱ የተጨመረውን እያንዳንዱን ቁልፍ ነው። በመልቀቂያው አድስ ውስጥ ቀይ ወይም የትርጉም ማዕበልን ከ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ጋር አስተካክል ወይም ሁሉንም አከባቢዎች ከ `npm run i18n:translate-new-keys` ጋር በትይዩ (`scripts/i18n/translate-new-keys.sh`፣ የተነጠለ-አስተማማኝ፣ ያለ `OMNIROUTE_TRANSLATION_*` env መጀመር አሻፈረኝ)። እንግሊዘኛ መቆየት ያለበት ቁልፍ (የተሰካ product/engine/flag ስም) በ `scripts/i18n/untranslatable-keys.json` ውስጥ ነው እንጂ ከጠቋሚው ጀርባ በጭራሽ የለም። `vi` ምልክት ማድረጊያዎችን ያግዳል (`tests/unit/i18n-vi-completeness.test.ts`)።

#### `check-vitest-exclusions` — የቆመ-የሙከራ በር

በ `vitest.config.ts`'s `exclude` ዝርዝር ውስጥ ያለ ፋይል የማይሰራ ፈተና ነው፣ እና ዛፉን ላነበበ ሰው ሽፋን ይመስላል። ከአስተያየቱ በስተጀርባ ስልሳ ሁለት ፋይሎች ተከማችተዋል `// #8618 — pre-existing failure; remove this exclusion when fixed`. እትም #8618 እ.ኤ.አ. በ2026-08-11 ተዘግቷል ፣ የተከታተለው ዝርዝር ከ45 ግቤቶች ወደ 62 አድጓል ፣ እያንዳንዱ አዲስ ወደ የሞተ ጉዳይ የሚያመለክት አስተያየት ይወርሳል። ዝርዝሩ በመጨረሻ ፋይል በፋይል ሲለካ (#13204) ፣** ከ 62 ቱ 51 ቱ አሁን ባለው ዛፍ ላይ ምንም ምንጭ ሳይለወጥ አልፏል** .

በሩ ወደ እውነተኛ ፋይል የሚፈታውን (ሀ) የመከታተያ ችግርን ለመሰየም እና (ለ) በ `config/quality/vitest-exclusions.json` ከሚለካው ሁኔታ ጋር የሚመጣ እያንዳንዱን ማግለል ይፈልጋል፣ ስለዚህ አንድ ማከል በ60-የመግቢያ ድርድር ውስጥ ከአንድ ተጨማሪ መስመር ይልቅ በልዩ ፋይል ውስጥ ሊገመገም የሚችል ልዩነት ነው። ሆን ብሎ ~ 10 ደቂቃ የሚያስከፍለውን እና በየጊዜው በሚሰራ ስራ ላይ ያለውን ያልተካተቱትን — ፈተናዎች ዳግም አያሄድም። እያንዳንዱ ለመጨረሻ ጊዜ ሲለካ የእቃው መዛግብት.
