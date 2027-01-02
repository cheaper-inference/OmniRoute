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

## የበር ቆጠራ እና የማስፈጸሚያ መገለጫዎች

### የእጩዎች መግቢያ

CI እና የጥራት ጌትስ የስራ ፍሰቶች እያንዳንዳቸው የተረጋጋ ብይን ይሰጣሉ `Gate / CI` እና `Gate / Quality`. የእነርሱ ስሪት ያለው የመግቢያ ፖሊሲ እንደ አስፈላጊነቱ ወይም እንደ ምክር ሁሉንም የወራጅ ስራዎችን ይዘረዝራል። የሚመለከተው አስፈላጊ ሥራ ሊሳካለት ይገባል፡ የጠፋ፣ የተሰረዘ፣ የተዘለለ፣ በመጠባበቅ ላይ እና ያልታወቁ ውጤቶች PASS መመስረት አይችሉም። የሚሰራ ሰነዶች-ብቻ ወይም ካታሎግ-ብቻ ምደባ የኮድ መስመርን የማይተገበር ያደርገዋል። አንድ PR ያለ ኮድ ከዚያ በምትኩ `test-doc-pinned` ሥራ (ሁኔታ `pr-without-code`) ዕዳ አለበት; ረቂቅ PR ተቀባይነት ያለው እጩ አይደለም። የ `hotfix` መለያ ማስረጃን አያስቀርም።

ሁለቱም የስራ ፍሰቶች PRs ወደ main/release ቅርንጫፎች ይሸፍናሉ፣ ወደ `main` ይገፋሉ፣ በእጅ መላኪያ እና የቡድን ውህደት ክስተቶች። ሙሉ ምርጫውን ይግፉ፣ ይላኩ እና ያዋህዱ። ወደ `release/**` የሚገፋፉ አይጀምራቸውም (2026-10-18)፡ እያንዳንዱ ለውጥ ማትሪክስ ቀድሞውንም በ PR ላይ ሰርቷል እና የተዋሃደው ጥምር የልቀት-አረንጓዴ ስራ ነው (`docs/ops/RUNNER_BOX.md` → የሚስተናገድ ሌይን)። ሹካ እና የተዋሃዱ ቡድኖች በራሳቸው የሚስተናገዱ ሯጮችን ለሚመርጡ ስራዎች የተስተናገዱ ሯጮችን ይጠቀማሉ። ከታቀደው ልቀት በፊት በቂ የተስተናገደ አቅም መረጋገጥ አለበት።

አንድ ተራ PR ፈጣን ምርጫን ያካሂዳል. የመግቢያ ፖሊሲው የ `full-code` መስመሮች (የጥቅል ቅርስ፣ Electron ጭስ፣ Bun SQLite፣ ምህዳር እና ፕሮቶኮል ደንበኞች) በ Mergify queue ረቂቅ ወይም ሙሉ ሩጫ ላይ ብቻ ይሰራሉ `gh workflow run ci.yml --ref <branch>`. የውህደቱ ስብስብ (`test-integration`፣ ሁለት ሻርዶች) በ2026-11-28 እነዚያን መስመሮች ትተው በእያንዳንዱ ዝግጁ ኮድ PR ላይ ይሰራል፡ በኦምኒ ወረፋ ባች ውስጥ ብቻ ሲሮጥ፣ የውህደት ፈተናን የሰበረ PR በራሱ አረንጓዴ እና በምድብ ውስጥ ቀይ ነበር።

አሳሽ E2E (`test-e2e`፣ ዘጠኝ ሼዶች፣ ሁኔታ `e2e-surface`) በ2026-11-29 ትቷቸው ለተመሳሳይ ምክንያት #21442 የዳሽቦርድ ሞዳልን ለውጦ E2E በራሱ CI ዘለለ እና በኦምኒ ወረፋ ባች ውስጥ አንድ ዝርዝር አልተሳካም። ሙሉ ሩጫ አሁንም ለሙከራ-ብቻ ካልሆነ ኮድ ጋር ለእያንዳንዱ ልዩነት ያስኬዳል። ዝግጁ የሆነ PR ያካሂዳል፣ እና `Gate / CI` ያስፈልገዋል፣ ልዩነቱ E2E ገጽን ሲነካው፣ ሌሎች PRs ይዝለሉት። ላይ ላዩን አንድ ክላሲፋየር ውፅዓት ነው፣ `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`)፣ በሁለቱም የስራው `if` እና የመግቢያ ሁኔታ ይነበባል። ከመሠረቱ ጫፍ ላይ PR ምን እንደሚቀይር ያነባል-የውህደቱ ፋይሎች የሩጫውን ፍተሻ ይፈጽማሉ, ከመጀመሪያው ወላጅ (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ጋር አልፏል). ሌሎቹ ባንዲራዎች `base.sha..head.sha` ያነባሉ፣ እና ከመሠረቱ ጀርባ ባለው PR ላይ ልዩነቱ ደግሞ ይዘረዝራል፣ ይገለበጥ፣ ከቅርንጫፉ ነጥብ ጀምሮ መሰረቱ ምን እንደተለወጠ (#21344፣ 103 ከኋላ ፈጽሟል፡ 333 ፋይሎች በ8 ላይ)። የውህደት ቃል ዝርዝር ሊነበብ በማይችልበት ጊዜ `e2eSurface` `true` ነው። ገጽ፡

- በይነገጹ: `ui` ለውጥ ጎራ (`src/app/(dashboard)/**` እና `src/shared/components/**`), የቀረው `src/app/**` ያለ `src/app/api/**` እና ያለ የመንገድ ተቆጣጣሪዎች (ከዳሽቦርዱ ውጭ ያሉ ገፆች, አቀማመጦች, `globals.css`, የስህተት ገፆች) እና የተሸጠው ኪት `packages/ui-kit/**` በእያንዳንዱ ጉዳይ ላይ ያለ ፈተናዎቻቸው እና ሰነዶች;
- ግቤቶች እያንዳንዱ ገጽ ያልፋል: `src/proxy.ts` እና `src/server/authz/**` (የአውዝዝ ቧንቧው እያንዳንዱን ገጽ መድረስን ይወስናል ፣ ወደ `/login` የሚወስድበት መንገድ) `next.config.*`, `postcss.config.*`, `package-lock.json` (የ `next` እብጠት ፣ `react` ወይም `@playwright/test` መተግበሪያውን ወይም የሱቱን ሯጭ ይለውጣል) `src/i18n/request.ts` እና `src/i18n/routeNamespaces.generated.json`፣ ያለ ሙከራቸው እና ሰነዶቻቸው።
- የሱቴው የራሱ ፋይሎች `tests/e2e/**` ያለ `*.test.*` ፋይሎች (`ecosystem`፣ `protocol-clients` እና `system-failover` የሌሎች ስራዎች ናቸው፣ Playwright's `testMatch` `**/*.spec.ts` ነው፣ስለዚህ የሚያስገቡት ዝርዝር መግለጫዎች እና ከጎናቸው ያሉት ሞጁሎች)፣ `playwright.config.*`፣ `scripts/quality/balance-e2e-shards.mjs`፣ `config/quality/e2e-timings.json` እና `scripts/dev/run-next-playwright.mjs` (አገልጋዩ Playwright ይጀምራል)።

ሆን ተብሎ የተተወ፣ ስለዚህ እንደዚህ አይነት PR አሁንም የ E2E ዝርዝሮችን በመጀመሪያ በኦምኒ-ወረፋ ባች ውስጥ ያሟላል።

- `package.json` ብቻ፡ ስክሪፕቶቹ ብዙ ጊዜ ይለዋወጣሉ እና አፕሊኬሽኑን አይለውጡም (የጥገኝነት ግርዶሽ ደግሞ `package-lock.json` ይለውጣል , ይህም ይቆጠራል);
- `public/**`: አገልጋዩ እንደ እነርሱ የሚያገለግል የማይንቀሳቀስ ፋይሎች;
- `src/i18n/messages/**`: ካታሎግ-ብቻ ልዩነት ኮድ አይደለም, ስለዚህ ግንባታው የ E2E ስራ የሚፈልገው ለእሱ አይሰራም, እና የትርጉም ሞገድ የተለቀቀው ነው;
- የጋራ መንጠቆዎች እና መደብሮች ከእነዚያ መንገዶች ውጭ፡ ምንም የመንገድ ቅድመ-ቅጥያ ያለአስመጣ ግራፍ አይገድባቸውም።
- የጀርባ ኮድ `src/app/api/**` እና እያንዳንዱ ቀጣይ መንገድ ተቆጣጣሪ (`route.ts`፣ `.tsx`፣ `.js`፣ `.mjs`) በ `src/app/**` ስር ሌላ ቦታ፣ እንደ `src/app/a2a/route.ts` እና `src/app/healthz/route.ts` ያሉ። በ `src/app/(dashboard)/**` ስር ያለ ተቆጣጣሪ በ `ui` ጎራ ውስጥ ይቆያል።

PRs ከዚህ ሁኔታ ጀምሮ ከ `Gate / CI` በፊት ያሉት ዘጠኙ ሻርዶች ዕዳ ያለባቸው፣ PRs ላይ ላዩን ከማሳየት በተጨማሪ፡-

- የሚለቀቀው PR ወደ `main`, አንድ ጊዜ ረቂቅ ሲወጣ: የእሱ ውህደት ሙሉ ዑደቱን ይይዛል;
- የማመሳሰል-ተመለስ PRs (`main` ወደ ቀጣዩ `release/vX.Y.Z`) ውህደቱ የበይነገጽ ፋይልን ወይም ከላይ ካሉት ግቤቶች አንዱን ያመጣል;
- ሮቦት PR ከ `chore/derived-refresh` ሲቀየር `config/quality/e2e-timings.json`.

እያንዳንዱ JSON ደረሰኝ ተመዝግቦ የወጣውን SHA፣ የስራ ሂደትን እና ሙከራን ይለያል። CLI የ checkout/event SHA አለመዛመድን ውድቅ ያደርጋል። የስራ ፍሰት ሙከራዎች የፖሊሲ አባልነትን ከፍርዱ ስራ `needs` ዝርዝር ጋር ስለሚያቆራኙ አዲስ ወይም የተወገደ መስመር በፀጥታ እንዳይጠፋ። ደረሰኞቹ የራሳቸውን የስራ ሂደት ይሸፍናሉ እንጂ ማተምን፣ ማሰማራትን ወይም ነባር የአማካሪ ስካነርን ውስጣዊ ነገሮች አይሸፍኑም። በቅርንጫፍ ደንቦች ውስጥ ሁለቱንም የቼክ ስሞች ማግበር የተለየ አስተዳደራዊ ለውጥ ነው; እነዚህን ስራዎች መጨመር እራሱን ቅርንጫፍ አይከላከልም.

### ወረፋ አዋህድ

> **2026-11-19፡ የመርግፋይ ውህደት ወረፋ ጡረታ ወጥቷል።** (የባለቤቱ ውሳኔ). `.mergify.yml` ከአሁን በኋላ ወረፋን አይገልጽም እና የመሳብ ጥያቄን የሚያዋህዱ ወይም የሚጽፉ የ Mergify ትዕዛዞችን አይቀበልም። ልቀቅ PRs በማከማቻ ደንቡ መሠረት "በነቃ ልቀቱ ላይ አረንጓዴ በሮች ጠይቅ" (`Gate / CI` + `Gate / Quality`) omni-ወረፋ በቀጥታ ሁነታ ላይ እስኪሄድ ድረስ እና ከዚያ በኋላ በኦምኒ ወረፋ ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) ስር ይደባለቃሉ። ከዚህ በታች የተገለጹት የ Mergify ረቂቆች የስራ ፍሰት አያያዝ አሁንም በ `ci.yml` እና `quality.yml` ነው፣ ነገር ግን ምንም የ Mergify ረቂቅ ከአሁን በኋላ አልተከፈተም።

`queue` መለያው ወደ Mergify ወረፋ (`.mergify.yml`) PR ይልካል። Mergify ረቂቅ PR በ `mergify/merge-queue/` ቅርንጫፍ ላይ ይከፍታል፣ CI ሙሉውን ምርጫ እዚያ ያካሂዳል፣ እና የመጀመሪያው PR `Gate / CI`, `Gate / Quality` እና `Merge integrity (changelog + generated skills)` ሲያልፍ ይዋሃዳሉ።

ከውድቀት በኋላ፣ መግፋት ሁል ጊዜ PR አይጠይቅም። በእሱ ላይ `@mergifyio queue` አስተያየት ይስጡ.

### PR title/body ያስተካክላል እና እንደገና ያነጣጠራል።

`ci.yml`, `quality.yml` እና `api-route-typecheck.yml` `pull_request` `edited` ክስተት ያዳምጡ፣ GitHub ለሁለት የተለያዩ ነገሮች የሚልከውን

- **መሰረታዊ ለውጥ** (እንደገና ማነጣጠር፣ እንደ እያንዳንዱ መልቀቂያ-ቀዝቃዛ)። ክስተቱ `changes.base` ይይዛል። ሩጫው የጋራ ተጓዳኝ ቡድንን ይጠቀማል፣ ስለዚህ በአሮጌው መሠረት ላይ የቆየውን ሩጫ ይሰርዛል። ልክ እንደ `synchronize`፣ PR GitHub ን የዝቅድ ውህደት ይፈትሻል፣ ነገር ግን እንደገና ማቀድ ሁልጊዜ ያንን ውህደቱን እንደገና አይገነባም፡ በሚለቀቅበት ጊዜ GitHub ከ12 ሰአት በታች ያቆያል እና ሩጫው የድሮውን መሰረት እንደገና ይፈትናል። `scripts/release/rehome-open-prs.mjs` ለእነዚያ 12 ሰአታት ይጠብቃል፣ እና የእሱ `--recheck` በአሮጌው መሰረት ላይ የሮጠውን PRs ይዘረዝራል CI ደንቡ በ `scripts/release/lib/test-merge.mjs` ውስጥ ነው.
- **ርዕስ ወይም አካል አርትዕ** (`changes.title` ወይም `changes.body`፣ `changes.base` የለም)። ቦቶች በአንድ የመጎተቻ ጥያቄ ብዙ ያቀርባሉ፡ Mergify የወረፋ ማጠቃለያውን ወደ ረቂቆቹ ይጽፋል፣ ማጠቃለያውን CodeRabbit ፣ Blacksmith መተግበሪያ ግርጌውን ይጽፋል። እንዲህ ዓይነቱ ሩጫ የራሱን ተጓዳኝ ቡድን (`-metadata-edit-<run_id>`) ይወስዳል፣ ስለዚህ በተመሳሳይ ጭንቅላት ላይ እውነተኛውን ሩጫ መሰረዝ አይችልም፣ እና እያንዳንዱ ሥራ ተዘሏል፣ `Merge integrity` ተካትቷል። ሩጫው ያበቃል `skipped`.

ለውጥን የማይጠቅስ `edited` ክስተት ሁሉንም ነገር ይሰራል።

ጽሑፉን የሚያነቡ ሁለቱ ቼኮች እንደገና በአርእስት ወይም በሰውነት አርትዖት ይሠራሉ፣ በራሳቸው ትንሽ የስራ ሂደት `pr-metadata-checks.yml` ( `PR metadata checks` ይመልከቱ): `check-ai-attribution.mjs` በአርእስ እና በአካል ላይ እና በሰውነት ላይ `check-pr-evidence.mjs` ። ረቂቆችን እና የተዘጉ የመጎተት ጥያቄዎችን ይዘልላል። ምንም የቅርንጫፍ ህግ ወይም ወረፋ አይፈልግም እና `Gate / CI` ፍርድ አይቀይረውም: በአካሉ ምክንያት ቀይ የሆነ የመሳብ ጥያቄ አሁንም ከአርትዖቱ በኋላ ግፊት ያስፈልገዋል.

የተዘለለ ሥራ የተሰየመው ባልተገመገመ `name:` አገላለጽ ነው፣ ስለዚህ እያንዳንዱ ቼክ ተጠቃሚው በስም ያነበበ (`Gate / CI`፣ `Gate / Quality`፣ `Merge integrity (changelog + generated skills)`፣ `API Route Typecheck`) የመገለጫ ስም አለው። የአርትዖት አሂድ የተዘለለው ስራ የሚፈለገውን ስም በጭራሽ አይወስድም እና የእውነተኛው ሩጫ ቼክ ለቅርንጫፍ ህጎች፣ Mergify እና omni-quee አዲሱን ሆኖ ይቆያል። የሚፈለገው ስም ያለው ቼክ ለቅርንጫፍ ሕጎች እንደተላለፈው እና Mergify እንዳልተሳካው ይነበባል፣ ይህም በአንድ (2026-11-04) ላይ #18961 አውጥቷል። omni-queue `skipped` ን ያጠናቀቀ ሩጫ በዚያ ጭንቅላት ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) ላይ እውነተኛ ሩጫዎችን እንዲተካ አይፈቅድም። ኮንትራቱ በ `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` እና `tests/unit/pr-metadata-checks-workflow.test.mjs` ተጣብቋል.

### በተቀባይ ተቀባይ ውስጥ የተያዙ ማስረጃዎች

`scripts/quality/validate-release-acceptance.mjs` የቀረበውን እቅድ እና መግለጫዎቹን ይቀንሳል; እቅዱ ሙሉ ለሙሉ የመልቀቂያ ቧንቧን እንደሚሸፍን አያረጋግጥም. የእሱ ሪፖርቶች `releaseAcceptance: false` በግልጽ ያስቀምጣሉ፣ ምንም እንኳን ያ እቅድ `VERIFIED` ቢሆንም። የ `release-acceptance.yml` የስራ ፍሰቱ አሁንም የጥላ ዕቃዎችን ይጠቀማል እንጂ እውነተኛ ግንባታ፣ ጥቅል፣ ቡት ወይም የማስተዋወቂያ ደረሰኞች አይደለም።

የተያዙ ማስረጃዎችን ለማረጋገጥ CLI `--evidence-root` ያስፈልገዋል። ፋይሎች እንደ `<evidence-root>/<artifact_id>/<member>` እና hashed እንደ SHA-256 ተፈትተዋል። የ PASS መዝገብ ያለ ማስረጃ፣ የጠፋ ወይም የተለወጠ ፋይል፣ ደህንነቱ ያልተጠበቀ መንገድ ወይም ሲምሊንክ ማረጋገጥን ይከለክላል። የጎደሉ ፋይሎች ስኬታማ ከሆኑ ምዝግብ ማስታወሻዎች ባዶ ጋር እኩል አይደሉም። አሁን ያሉት SHA/run/attempt ቼኮች ነጻ ሆነው ይቆያሉ፡ ተዛማጅ ባይት የቆየ ደረሰኝን ማዳን አይችልም። የፋይል ታማኝነት የአፈፃፀም ትክክለኛነት ወይም የቅርስ ማስተዋወቅ ማረጋገጫ አይደለም።

### የማይንቀሳቀስ ቅኝት ክምችት

የተሻሻለው npm-alias inventory እና static-scan አባልነት በ `config/quality/gate-manifest.json` ውስጥ ይኖራሉ። የስክሪፕት ስሞችን እና ትክክለኛ ትዕዛዞችን በ `package.json` ላይ ለማረጋገጥ `npm run check:gate-manifest` ያሂዱ; ተጨማሪዎች፣ ማስወገጃዎች እና የትእዛዝ ተንሸራታች የአካባቢ መንጠቆ እና የለውጥ ምደባ ስራዎች በ CI ውስጥ ወድቀዋል። ተለዋጭ ስም የስራ ፍሰት ስራ፣ ማትሪክስ ምሳሌ ወይም የሙከራ ጉዳይ አይደለም፡ እነዚህ ቆጠራዎች ሊለዋወጡ የሚችሉ ሆነው መቅረብ የለባቸውም።

የተመረጡትን ተለዋጭ ስሞች ሳትፈጽም ለመመርመር `npm run quality:scan -- --list` ወይም `npm run quality:scan:fast -- --list` ይጠቀሙ። ሯጩ የ npm መግቢያ ነጥብን ይጠራል፣ ስለዚህ የሩጫ ሰዓቱ (ከተዋቀረ Bun ጨምሮ) ተጠብቆ ይቆያል። አንጸባራቂው ከነዚያ መገለጫዎች ውጭ ተለዋጭ ስሞችን ለብቻው በተጠራ መልኩ ይመዘግባል፣ እና የጥገና ትዕዛዞች በተነባቢ-ብቻ ቅኝት መገለጫዎች የተከለከሉ ናቸው።

እነዚህ መገለጫዎች የማይንቀሳቀስ ቅኝትን ብቻ ይሸፍናሉ። የምርት ሙከራዎችን፣ ሽፋንን፣ ማሸግን፣ የውጭ ቼኮችን ወይም የእጩን ሙሉ ልቀት መቀበሉን አያረጋግጡም። የስራ ፍሰት መግቢያ የተገናኘውን `config/quality/admission-policy.json` እና `scripts/quality/admission-verdict.mjs` ይጠቀማል። የመልቀቂያ-ታዛቢ መገለጫዎች ተለይተው ይቀራሉ; የሚመለከታቸውን ቼኮች እና ደረሰኞች በተናጥል ይፈትሹ። የሙሉ ተመልካቾች የማይለዋወጡ ትዕዛዞች `audit:deps`፣ ሚውቴሽን-ሙከራ ምርጫ እና የትርጉም ፍተሻዎችን ጨምሮ በ `config/quality/release-green-static-profile.json` ውስጥ ተገልፀዋል። ጫኚው የ npm ትዕዛዞችን በ package.json እና በተቀረጹ CI/Quality መግለጫዎች ላይ ያረጋግጣል። የሼል ቶከኖችን እንደ ክርክር ከማስፈጸም ይልቅ ተንሸራታትን ውድቅ ያደርጋል። የሚያስፈልግ ስካነር SKIP/INCOMPLETE ውፅዓት PASS መመስረት አይችልም። መገለጫው ውጫዊ ማግለያዎቹን ይመዘግባል እና የተስተናገደ ሽፋን፣ የሙከራ ማትሪክስ፣ ጥቅል ወይም የማሰማራት ማስረጃዎችን አይተካም። ከታች ያለው የስድ መዝገብ ዝርዝር ዋቢ እንጂ በር በትክክል መሮጡን ማረጋገጫ አይደለም።

ስክሪፕቶች በ `scripts/check/` (የፖሊሲ በሮች) እና `scripts/quality/` (የራትቼ ሞተር) ስር ይኖራሉ። CI የእውነት ምንጭ `.github/workflows/ci.yml` ነው።

### PR ፈጣን መንገድን ይልቀቁ (`quality.yml`)

`.github/workflows/quality.yml` በ main/release PRs ላይ CI ያሟላል፣ ወደ `main` ይገፋፋል፣ ቡድኖችን ይላካል እና ያዋህዳል። PRs በመንገድ ላይ የተጣሩ ፈጣን ፍተሻዎችን ይጠቀሙ። በቋሚነት የተሰናከለው የተባዛ ግንባታ ተወግዷል; ትክክለኛው build/package/boot ቼኮች በ CI ውስጥ ይቀራሉ። አሃዱ ስብስብ እና vitest የሚሄዱት CI (`Unit Tests (N/16)` እና `Vitest`) ውስጥ ብቻ ነው።

| ኢዮብ                                              | ወሰን                                                                                         | ማገድ           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs እና docs-all                                                    | አዎ            |
| `Fast Quality Gates`                             | ኮድ PRs; የስታቲክ ቼኮች ምንም ci.yml ስራ አይሰራም፣ አዲስ-ኮድ ራትቼት፣ TS7 ratchet፣ የተረሱ የወንድም እህት ሙከራዎች (ምክር) | አዎ            |
| `Impacted unit tests (TIA shadow)`               | ኮድ PRs; ክፍሉ ለ #8084 ( `Gate / Quality` ውጪ) እንደ ማስረጃ ሆኖ የለውጡን ተፅእኖ ይፈትሻል።                    | አይ            |
| `Merge integrity (changelog + generated skills)` | ረቂቅ ያልሆነ PRs; changelog እና የመነጨ ችሎታ ማመሳሰል                                                   | አዎ, ሹካዎችን ጨምሮ |

#### የተረሱ ወንድም እህት ፈተናዎች ሪፖርት ያደርጋሉ

`npm run check:forgotten-sibling-tests` እንደ `Fast Quality Gates` የአማካሪ ደረጃ ይሰራል እና የማስመጣት ፈላጊውን ከሙከራ-ተጽእኖ ካርታው ጀርባ እንደገና ይጠቀማል። ለእያንዳንዱ የተለወጠ የምርት ሞጁል፣ የእጩው ፈተና ከመጎተት-ጥያቄ ልዩነት በማይኖርበት ጊዜ ቆራጥ የሆኑ `changed module/symbol -> static consumer -> candidate sibling test` ሰንሰለቶችን ሪፖርት ያደርጋል። የማርክዳው ማጠቃለያ እና JSON ውጤት ከማናቸውም የማገድ ልቀት በፊት እንደ `forgotten-sibling-tests` የስራ ፍሰት ቅርስ ሆኖ እንዲቆይ ተደርጓል።

በርሜል እንደገና ወደ ውጭ መላክ እና ተለዋዋጭ ወደ አገር ውስጥ መግባቶች የመፍትሄ ምርመራዎች ብቻ ናቸው; የማገድ ግኝትን ፈጽሞ አይፈጥሩም። የተገመገሙ ልዩ ሁኔታዎች በ `config/quality/forgotten-sibling-allowlist.json` ውስጥ ይኖራሉ። እያንዳንዱ ግቤት የሸማቹን እና የእጩዎችን ፈተና መሰየም፣ የተለየ ምክንያት መስጠት እና GitHub ጉዳይን ማገናኘት ወይም የመሳብ ጥያቄን ማያያዝ አለበት። የተበላሹ ምዝግቦች አልተዘጉም። ልዩ ሁኔታዎች የተሰረዘ እጩ ፈተናን ወይም `.skip`/`.todo` የሚጨምር ልዩነትን ማፈን አይችሉም። ማዳከም እና ሌሎች ጭንብል መሸፈኛዎች በተናጥል በተዘጋው `check:test-masking` በር ባለቤትነት ይቆያሉ።

### ሥራ `lint`

በ PRs ወደ `main` ወይም `release/**` ለኮድ ለውጦች ይሮጣል። እገዳዎች ውድቀት ላይ ይቀላቀላሉ.

| ስክሪፕት (`npm run ...`)             | ያረጋግጣል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ማገድ                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:node-runtime`              | Node.js እትም በሚደገፈው ክልል ውስጥ ነው።                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | አዎ                                  |
| `check:cycles`                    | በሁሉም `src/` + `open-sse/` (AST ላይ የተመሰረተ፣ tsconfig `paths` ተፈትቷል) ላይ ክብ ወደ ሀገር ውስጥ የሚያስገባ። ምንም አይነት ዑደት ባለ ቁጥር ባዶ 1 ይወጣል (ከ #15281 ጀምሮ አልተዘጋም) እና SCCs ይዘረዝራል። `check:cycles:ratchet` ( CI ምን ይሰራል) ያግዳል ቁጥሩ በአሁኑ ጊዜ በ `quality-baseline.json` — 14፣ `direction: down` ውስጥ ካለው `metrics.cycles` ጣሪያ ሲያልፍ ይወድቃል (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                           | አዎ (አይጥ)                            |
| `check:boundary`                  | `open-sse → src` መጋጠሚያ፡ ልዩ የሆነ የፋይል-ወደ-ፋይል ከኤንጂን ወደ አፕሊኬሽኑ የሚገቡ (`scripts/quality/measure-boundary.mjs`; የዳርቻው ዝርዝር የv4 core/module-split ማሻሻያ የኋላ መዝገብ ነው)። ባሬ = የምክር ሪፖርት (ከ `quality:boundary` ጋር ተመሳሳይ)። `check:boundary:ratchet` (ምን CI ይሰራል, እንዲሁም `quality.yml` fast-gates ratchet loop ውስጥ) ያግዳል ጊዜ ቆጠራ `metrics.boundaryOpenSseToSrc` ጣሪያ በላይ `quality-baseline.json` — ዘር በሚለካው 771, `direction: down`; `--update` ብቻ ዝቅ ያደርገዋል; ቤዝ-ዘመድ በ PRs (`--base-ref`፣ ከታች ይመልከቱ)                                                                                                                                                                                                                           | አዎ (አይጥ)                            |
| `check:route-validation:t06`      | Zod ንድፎች በሁሉም መስመሮች ላይ ይገኛሉ (የደረጃ 6 ፖሊሲ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | አዎ                                  |
| `check:any-budget:t11`            | `@ts-expect-error // any` ቆጠራ ከበጀት አይበልጥም (ደረጃ 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | አዎ                                  |
| `check:provider-consistency`      | በ `providers.ts` ውስጥ ያለ እያንዳንዱ አገልግሎት አቅራቢ በ `providerRegistry.ts` ውስጥ ተዛማጅ ግቤት አለው (እና በተቃራኒው፣ በተፈቀደ ዝርዝሩ ውስጥ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | አዎ                                  |
| `check:model-lifecycle`           | ሦስቱ በእጅ የሚያዙ የማዞሪያ ሰንጠረዦች ከተመዘገበው የሕይወት ዑደት ቅጽበታዊ ገጽ እይታ (#11503) ጋር ይጣጣማሉ `FITNESS_TABLE` (`taskFitness.ts`) ምንም የጡረተኛ መታወቂያ አያስመዘግብም `REGISTRY` ሊመራው አይችልም። እያንዳንዱ `BUILT_IN_ALIASES` ኢላማ በ `REGISTRY` ውስጥ አለ እና ከጡረታ-መታወቂያ ቅጽበታዊ ገጽ እይታ የለም; አሁንም በ `REGISTRY` ውስጥ ያለ እያንዳንዱ የጡረታ መታወቂያ በ `allowedRetiredInCatalog` ውስጥ ተላልፏል ወይም ተዘርዝሯል; እና ምንም `DEFAULT_DEGRADATION_MAP` ምንጭ ወይም ዒላማ በዚያ ቅጽበተ ፎቶ ላይ ጡረታ የወጣ አይመስልም። ይህ ሞዴል በአሁኑ ጊዜ በቀጥታ የላይ ዥረት አገልግሎት መሰጠቱን አያረጋግጥም። ከመስመር ውጭ — ከ `config/quality/model-lifecycle.json` ጋር ይነጻጸራል፣ በእጅ ይታደሳል `npm run quality:refresh-model-lifecycle` (አውታረ መረብ፣ ወደ CI ያልገባ)። `allowedRetiredInCatalog` የተቃጠለ አይጥ ነው፡ በክትትል ጉዳይ ብቻ ግቤት ያክሉ።                          | አዎ                                  |
| `check:fetch-targets`             | እያንዳንዱ `fetch("/api/...")` በደንበኛ-ጎን `src/` ወደ እውነተኛ `route.ts` ይፈታል።                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | አዎ                                  |
| `check:deps`                      | ሁሉም `npm install` -able deps በ repo ውስጥ በእያንዳንዱ `package.json` ውስጥ በ `dependency-allowlist.json` ውስጥ ናቸው; አዲስ ያልተሰካ ወይም የተዘበራረቁ ጥቅሎች ምልክት የተደረገባቸው                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | አዎ                                  |
| `audit:deps`                      | npm ኦዲት የሁሉም አምስቱ ገለልተኛ የመቆለፊያ ፋይሎች (ሥር፣ Electron፣ OpenCode ተሰኪዎች v1/v2 እና አቅራቢ)። ከፍተኛ እና ወሳኝ ምክሮች የእነዚያን ሥሮች `package.json` ወይም `package-lock.json` የሚቀይር የመጎተቻ ጥያቄን ያግዳሉ እና እያንዳንዱ የህዝብ ግንኙነት ያልሆነ ሩጫ (በሌሊት የሚለቀቀው አረንጓዴ ቤዝ-ቀይ ይከፈታል)። ሌሎች የመሳብ ጥያቄዎች ማስጠንቀቂያ ያገኛሉ። የተገመገሙ፣ በ `config/quality/dependency-audit-exceptions.json` ውስጥ የአገልግሎት ጊዜው የሚያበቃ (ከ `check:vuln-ratchet` ጋር የተጋራ) የተዘረዘሩትን፣ ወሳኝ ያልሆኑ የዴቭ-ብቻ ጥቅል ምክሮችን ሊሸፍን ይችላል። ከታች ያለውን "ጥገኝነት ምክር የማይካተቱ" የሚለውን ይመልከቱ። የጠፉ ወይም ያልተሳኩ ኦዲቶች INCOMPLETE እና እገዳ ናቸው። በየቦታው የተቆለፉ hashes እና ሪፖርቶች ይቆያሉ።                                                                                                                                                | አዎ                                  |
| `check:lockfile`                  | እያንዳንዱ ክትትል የሚደረግበት `package-lock.json` (ሥር፣ Electron እና የ OpenCode ጥቅሎች) — https መዝገብ ቤት፣ የታማኝነት ሃሽ፣ ከጥቅሉ ስም ጋር የሚዛመዱ አድራሻዎች ትክክለኛነት፣ ምንም አስተናጋጅ አይሽረውም።                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | አዎ                                  |
| `check:licenses`                  | SPDX ፈቃድ ዝርዝር ለምርት ጥገኞች                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | አዎ                                  |
| `check:tracked-artifacts`         | ምንም የግንባታ ቅርሶች/የተፈጸሙ `node_modules` ሲምሊንኮች (እንዲሁም በ husky pre-commit ውስጥ ይሰራል፤ ቅድመ-ግፋ ሆን ተብሎ ቀላል — #6716 ነው)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | አዎ                                  |
| `check:ai-attribution`            | ምንም AI/bot `Co-Authored-By` የፊልም ማስታወቂያ ወይም AI-ትውልድ ግርጌ በ PR አላደረገም፣ ርዕስ ወይም አካል — Hard Rule #16 (በ `quality.yml` fast-gates loop ለ PR→ `release/**` — የክስተት ክፍያን ያነባል፣ ምንም-op off PRs — እና የ PR-ብቻ `main` `ci.yml` lint ለ PR→; እንዲሁም የተፈቀደለት የሰው `commit-msg` ; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                    | አዎ (የሚመለከተው ከሆነ)                    |
| `check:vitest-exclusions`         | እያንዳንዱ Vitest ማግለል የመከታተያ ችግርን ይሰይማል እና በ `config/quality/vitest-exclusions.json` (#13204) ውስጥ ይታያል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | አዎ                                  |
| `check:file-size`                 | የምንጭ ፋይሎች (`.ts`/`.tsx` በ `src/`፣ `open-sse/`፣ `electron/`፣ `bin/`) በ `cap` ውስጥ ይቆዩ እና ፋይሎችን (`*.test.ts(x)`) በ `testCap` ውስጥ ይቆዩ; በ `file-size-baseline.json` (`frozen` / `testFrozen`) የታሰሩ ፋይሎች ከተመዘገበው መጠን ማለፍ የለባቸውም                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | አዎ                                  |
| `check:error-helper`              | በ executors/handlers ውስጥ የተሳሳቱ ምላሾች `buildErrorBody()` / `sanitizeErrorMessage()` (የጠንካራ ህግ #12) ይጠቀሙ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | አዎ                                  |
| `check:migration-numbering`       | የስደት ፋይል ስሞች፡ የድሮው `001`–`241` ተከታታዮች የቀዘቀዙ እና አዳዲስ ፋይሎች `YYYYMMDDHHMMSS_<description>.sql` ናቸው። በ PR መሰረት የተወገደ ፍልሰትን፣ ያለተኳኋኝነት ግቤት የተቀየረ፣ እና ከትዕዛዝ ውጪ የሆነ ወይም የተስተካከለ የመጨረሻው እቅዱ የማይጓጓዝበትን ውድቅ ያደርጋል። እንዲሁም ድርጊቱ በ `src/lib/db/migrations/` ስር ያለ ፋይል ደረጃ ላይ ሲደርስ በ husky ቅድመ-commit መንጠቆ ውስጥ ይሰራል (ስሞች፣ የተባዙ እና የታሰሩ ተከታታይ ክፍሎች ብቻ፣ ከመሠረቱ ጋር ያለው ንፅፅር በ CI — #20578 ውስጥ ይቆያል)                                                                                                                                                                                                                                                                                                                            | አዎ                                  |
| `check:public-creds`              | `publicCreds.ts` ውጪ ምንም ቀጥተኛ OAuth `client_id`/`client_secret` ወይም Firebase የድር ቁልፎች የሉም (ከባድ ህግ #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | አዎ                                  |
| `check:db-rules`                  | ከ `src/lib/db/` ሞጁሎች ውጭ ምንም ጥሬ SQL የለም; በርሜል-ከ `localDb.ts` አይመጣም (ከባድ ህጎች #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | አዎ                                  |
| `check:known-symbols`             | አቅራቢዎች፣ የማዞሪያ ስልቶች እና ተርጓሚዎች በመላኪያ ሰንጠረዦቻቸው ውስጥ የተመዘገቡት በዲስክ — ላይ ካሉ ፋይሎች ጋር ይዛመዳሉ ምንም ወላጅ አልባ ወይም ያልታወቁ ምልክቶች                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | አዎ                                  |
| `check:route-guard-membership`    | የሕፃን ሂደትን የሚፈጥር እያንዳንዱ መንገድ በ `isLocalOnlyPath()` (Hard Rules #15/#17) ይከፋፈላል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | አዎ                                  |
| `check:test-discovery`            | በሪፖው ውስጥ ያለው እያንዳንዱ `*.test.ts` / `*.spec.ts` ፋይል ቢያንስ በአንድ ፈታኝ ሯጭ ይሰበሰባል (የሙት ልጅ በ `test-discovery-baseline.json` ውስጥ ያለ የሙት ልጅ ዝርዝር ሊቀንስ ይችላል)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | አዎ                                  |
| `check:test-tla-order`            | በ `tests/unit` ስር ምንም `node:test` ፋይል የለም ፈተናን መዝግቧል፣ ከፍተኛ ደረጃ `await` ላይ ደርሷል፣ ከዚያም የበለጠ ይመዘግባል (#18045; ratchet: `test-tla-order-allowlist.json` የሚቀንስ ብቻ ነው)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | አዎ                                  |
| `check:agent-skills-sync`         | የመነጩ ወኪል-ክህሎት ቅርሶች ከምንጭ ካታሎግ ጋር ይዛመዳሉ (መንሸራተት የለም)። የመልቀቂያ ሁነታ እያንዳንዱን ችሎታ ይፈትሻል; አንድ ባህሪ PR (`pr` ሁነታ) የመነጨውን ጽሑፍ የሚያስተካክለውን ችሎታ ብቻ ይፈትሻል — [የተፈጠሩ ፋይሎችን እና የመነሻ መስመሮችን](#generated-files-and-derived-baselines-written-at-release) ይመልከቱ                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | አዎ (የሚመለከተው ከሆነ)                    |
| `check:provider-asset-provenance` | አቅራቢ logos/assets የተቀዳ የፕሮቨንስ ግቤት ይይዛል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | አዎ                                  |
| `lint:json`                       | JSON ማዋቀር ፋይሎችን ይተነትኑ እና repo lint ደንቦችን ያረካሉ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | አዎ                                  |
| `typecheck:core`                  | TypeScript ስብስብ ያለ ስህተቶች (የአማካሪ ማስጠንቀቂያዎች ብቻ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | አዎ                                  |
| `typecheck:noimplicit:core`       | ጥብቅ `noImplicitAny` — ወደ ፊት መመልከት; ብዙ ቀደም ብለው የነበሩ የጥሪ ጣቢያዎች አሁንም ማብራሪያ ያስፈልጋቸዋል                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | **ምክር** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` እስከ `src/app/(dashboard)/**` (#7033) — `typecheck:core` የተመረጠ ባለ 27-ፋይል የፈቃድ ዝርዝር የትኛውንም ዳሽቦርድ TSX አያካትትም እና `next build` በጭራሽ አይተይበውም (`next.config.mjs` ያስቀምጣል `ignoreBuildErrors: true`)፣ ስለዚህ እዚያ ያሉ ወላጅ አልባ መለያ ለውጦች (#6625/#6909) ለ CI የማይታዩ ነበሩ። ከቀዘቀዘ per-file/per-TS-code ቆጠራ መነሻ መስመር (`config/quality/dashboard-typecheck-baseline.json`፣ ተመሳሳይ የቆየ የማስፈጸሚያ ጥለት ከ `check:known-symbols`) ጋር ይለያያል — ከመነሻው ቆጠራ ያለፈ NEW ስህተቶች በሩ ወድቋል። ቀደም ሲል የነበረ ስህተት ሲስተካከል በ `--update` ውረድ።                                                                                                                                                                                                             | አዎ                                  |
| `check:build-typecheck`           | የሙሉ መተግበሪያ የማምረቻ አይነት በ `tsconfig.build.json` (`src`፣ `open-sse`፣ `packages`፣ `bin`፣ `scripts`፣ `electron/**/*.d.ts`)፣ የገጽታ `typecheck:core` 27-ፋይል ፍቃድ ዝርዝር እና የዳሽቦርድ በር አይሸፍኑም። በ `config/quality/build-typecheck-baseline.json` ላይ ልዩነቶች; አዲስ ወይም ከፍ ያለ በ (ፋይል ፣ ኮድ) ቆጠራ አልተሳካም ፣ ዝቅተኛ ቆጠራ እንድትረዱ ይጠይቅዎታል። `--update` ካልተላለፈ በስተቀር ሩጫው አዲስ ወይም ከፍ ያለ ጥንድ `--force-regressions` እና `--force-nocheck` ካልተላለፈ በቀር አዲስ ጸጥ ያለ ፋይልን እምቢ ይላል፣ ስለዚህ አረንጓዴ ለማግኘት መሰረቱን ማስፋት እና ቋሚ ጸጥታ መስጠት ሁለት የተለያዩ የታሰቡ ድርጊቶች ናቸው። ባዶ `--force` ውድቅ ተደርጓል። እንዲሁም የ `@ts-nocheck` የግንባታ ወሰንን ከ `config/quality/ts-nocheck-baseline.json` ጋር ይቃኛል፣ ምክንያቱም እሱን የሚጠቀም ፋይል ምንም አይነት የምርመራ ውጤት እንደሌለ እና አለበለዚያ ለእያንዳንዱ በር የማይታይ ስለሆነ። | አዎ                                  |

#### ሁለት የታይፕ ቼክ ፕሮግራሞች በተለያየ መንገድ ምላሽ ይሰጣሉ

`typecheck:core` እና `check:build-typecheck` በተለያዩ አማራጮች ስር የተለያዩ ፕሮግራሞችን ያጠናቅራሉ, እና አንድ አይነት ፋይል በአንዱ ንጹህ እና በሌላኛው ስህተቶች የተሞላ ሊሆን ይችላል.

`tsconfig.build.json` `"strict": false` ያዘጋጃል፣ ስለዚህ `noImplicitAny` ጠፍቷል። የኮር ማዋቀሪያው የተመረጠ ባለ 27-ፋይል የፈቃድ ዝርዝር ከጠንካራ አማራጮች ጋር ያጠናቅራል እና የእያንዳንዱን የማስመጣት ግራፍ ይከተላል፣ ስለዚህ በግንባታ ፕሮግራሙ ውስጥ የማይታዩ ፋይሎች አሁንም እዚያ ይመለከታሉ።

ፋይል መተየቡን ወይም አለመተየቡን ሲወስኑ ውጤቱ አስፈላጊ ነው፡-** በ `check:build-typecheck` ስር ዜሮ ምርመራ ዜሮ ማለት አይደለም።** . `@ts-nocheck` ከ 26 ፋይሎች ማውጣት 23 ቱ በግንባታ ፕሮግራሙ ውስጥ ንጹህ መሆናቸውን አሳይቷል ። ከእነዚህ ውስጥ አስራ ስድስቱ ወደ 120 የሚጠጉ በተዘዋዋሪ የተከሰቱ ናቸው - ማንኛውም በጥብቅ ስህተት ውስጥ። ንጹህ ፋይል ከመጥራትዎ በፊት ሁለቱንም ያረጋግጡ።

### ሥራ `quality-gate`

`lint` በኋላ ይሰራል (የ lint job's ESLint ዘገባን ያነባል)፣ ከዩኒት ሻርዶች እና `test-coverage` ጋር በትይዩ፡ ሽፋንን አይጠብቅም። እገዳዎች ውድቀት ላይ ይቀላቀላሉ.

| ስክሪፕት                        | ያረጋግጣል                                                                                                                                           | ማገድ                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `quality:collect`            | Emits `quality-metrics.json` (ESLint warning/error ከ lint job's ሪፖርት፣ OpenAPI እና i18n UI ሽፋን ተቆጥሯል፤ በዚህ ሥራ ውስጥ ምንም የሽፋን ዘገባ የለም)                 | አዎ (የላይኛው የአይጥ ጅረት) |
| `quality:ratchet`            | `coverage.*` በስተቀር እያንዳንዱ በ `quality-baseline.json` ውስጥ ያለው ልኬት ወደ ኋላ አልተመለሰም (`--allow-missing --except coverage.`; ESLint ማስጠንቀቂያዎች ≤ መነሻ)     | አዎ                  |
| `check:duplication`          | የኮድ ማባዛት (jscpd@4) በ `quality-baseline.json` ውስጥ ከመሠረታዊ መስመር አይበልጥም።                                                                             | አዎ                  |
| `check:complexity`           | የፋይል ደረጃ ሳይክሎማቲክ ውስብስብነት ከካፒታው አይበልጥም (ኮር ESLint `complexity` + `max-lines-per-function`)                                                        | አዎ                  |
| `check:cognitive-complexity` | የግንዛቤ ውስብስብነት ራትቼት (`eslint-plugin-sonarjs`) — የተለየ ESLint ማለፊያ; CI ሁለቱንም እንደ ነጠላ `check:complexity-ratchets` እርምጃ ያካሂዳል                         | አዎ                  |
| `check:dead-code`            | ጥቅም ላይ ያልዋሉ ወደ ውጭ የሚላኩ / የፋይል ንክኪ (ኪኒፕ) ከመነሻ መስመር ጋር አይመለሱም።                                                                                     | አዎ                  |
| `check:compression-budget`   | የመጨመቂያ ቤንችማርክ በጀት — በእያንዳንዱ ሞተር ቶከን - ቁጠባ ወለሎች ወደ ኋላ መመለስ የለባቸውም                                                                                 | አዎ                  |
| `check:type-coverage`        | በመቶኛ የተተየበው ራትቼት (`type-coverage`) ወደ ኋላ አይመለስም; በአብዛኛው `typecheck:noimplicit:core` ን ይሸፍናል                                                      | አዎ                  |
| `check:codeql-ratchet`       | ክፈት CodeQL ማንቂያ ቆጠራ ወደ ኋላ አይመለስም (በ `gh api` በኩል ይነበባል፤ ያለ ማስመሰያ ዝለል) — አድስ ቃና እና በእጅ ቀስቅሴ፡ ከታች ያለውን "CodeQL ratchet" ይመልከቱ።                     | አዎ                  |
| `check:type-scale-ratchet`   | የኪት አይነት ልኬት፡ ከ12 ፒክስል በታች የሆኑ መጠኖች እና `font-bold` በ `src/` ብቻ ይወርዳሉ (`typeScaleSubFloorSizes`፣ `typeScaleFontBold`); እንዲሁም በቅድመ-ቁርጠኝነት መንጠቆ ውስጥ | አዎ                  |

#### የሽፋን ራትኬት በ `test-coverage` ውስጥ ይሰራል

የ `coverage.*` `quality-baseline.json` መለኪያዎች በ `quality-gate` ውስጥ አልተፈረዱም። የ `test-coverage` ስራ ("ሽፋን") ራሱ ይፈርዳል፣ የተዋሃደውን ሪፖርት (`coverage/coverage-summary.json`) ከገነባው ደረጃ በኋላ፡-

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ስማቸው በቅድመ-ቅጥያው የሚጀምሩትን መለኪያዎች ይይዛል፣ `--except <prefix>` እያንዳንዱን ሌላ ሜትሪክ (`scripts/quality/lib/metric-filter.mjs`) ያቆያል። በ `--only coverage.` ሰብሳቢው የሽፋን ማጠቃለያውን ያነባል እና ሌላ ምንም ነገር የለም፡ ምንም ESLint መራመድ እና ምንም አይነት ቅርስ የለም፣ ስለዚህ `test-coverage` በ `lint` ላይ የተመካ አይደለም።
- በ `test-coverage` ውስጥ ያለው ሩጫ ጥብቅ ነው፡ ምንም `--allow-missing` የለውም፣ ስለዚህ ዘገባው የማይሸከመው የመነሻ መስመር `coverage.*` ሜትሪክ ስራውን ያበላሸዋል። ምንም የመነሻ ሜትሪክ (በቅድመ-ቅጥያ ውስጥ የትየባ) የመረጠ ማጣሪያ በዜሮ መለኪያዎች ከማለፍ ይልቅ 2 ይወጣል።
- የመነሻው እያንዳንዱ መለኪያ በትክክል ከሁለቱ ስራዎች በአንዱ ይገመገማል; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` የመነሻ መስመርን እና `ci.yml` ያነባል እና ሁለቱ ቁርጥራጮች ሲደራረቡ ወይም መለኪያ ሲወጡ አይሳካም።

ለምን ተከፋፈለ፡- `quality-gate` የሽፋን ማጠቃለያውን ለማንበብ ብቻ `test-coverage` ን ይጠብቅ ነበር፣ ይህም ስራውን በሙሉ በ CI ወሳኝ መንገድ መጨረሻ ላይ ያስቀመጠው፣ እና `--allow-missing` የለሽ የሽፋን ዘገባን ወደ ተዘለለ የሽፋን ማጭበርበር ቀይሮታል። ወሳኙ ራችቶች አሁን በዩኒት ሻርዶች ወይም በሽፋን ሥራ ላይ የሚሆነውን ማንኛውንም ነገር ያካሂዳሉ። የሽፋን መመለሻ የ `test-coverage` ስራን ወድቋል ("ሽፋን ይመልከቱ")፣ ከአሁን በኋላ "ጥራት ያለው ራት" አይደለም።

#### የአሃድ ሽፋን፡ በአንድ ሻርድ ተዋህዷል

እያንዳንዱ `test-unit` shard የራሱን ጥሬ V8 ሽፋን ያጠፋል፣ እና `test-coverage` 16ቱን ውጤቶች በሚወስነው ዘገባ ውስጥ ያጠፋል። በእያንዳንዱ ክስተት (የጎትት ጥያቄ፣ የግፋ፣ የሁሉም ወረፋ እጩ፣ `merge_group`፣ መላኪያ)

- እያንዳንዱ ሸርተቴ ክፍሉን በጥሬው V8 ሽፋን ያካሂዳል፣ ያሽገውታል (`prepare-v8-coverage.mjs pack`)፣ የታሸገውን ቅርስ ወደ አንድ ከፊል ድምር (`prepare-v8-coverage.mjs merge-shard`፣ ከማስገባቱ ጋር፣ ማረጋገጫው እና `prepare` የሚጠቀመው) እና `coverage-partial-<attempt>-<shard>` አድርገው ይሰቀላሉ። ከፊል የታጠፈውን የታሸገ ጥሬ መግለጫ (`pack-manifest.json`፣ ባይት ለባይት) ይይዛል። አረንጓዴ ሻርክ ሌላ ምንም አይሰቅልም; አንድ ቀይ ሻርድ አሁንም ጥሬ ፋይሎቹን እንደ `failed-unit-coverage-<attempt>-<shard>` ይሰቅላል;
- `test-coverage` የእያንዳንዱን ሻርድ ፕሮዲዩሰር በ `select-v8-coverage.mjs <receipt> 16 partial` ይመርጣል (የቅርብ ጊዜ የሻርድ ሙከራ፣ የተሳካ፣ ከማሸጊያው ጋር፣ ውህደት እና የመስቀል ደረጃዎች ተከናውነዋል፡ ጥሬ ዕቃዎቹ የተከተሉት ደንብ፣ በራሱ ደረሰኝ ፖሊሲ `v8-shard-partial-provenance-v1`)፣ እነዚያን 16 ክፍሎች በአርቲፊክ መታወቂያ አውርዶ፣ አጣጥፎ (`prepare-v8-coverage.mjs combine`) እና የ chold ሪፖርቱን ከ 8 ኛ ሽፋን ጋር ያቀርባል።

ተዘግቶ አይሳካም። `combine` ሥራውን የሚያቆመው c8 ሳይሮጥ በከፊል ሲጠፋ፣ ሌላ ሙከራ ሲደረግ፣ ሲወዳደር ወይም እጩ ሲቀየር፣ ሲቀየር (የታሸገው ወይም ጥሬ ሃሽ)፣ በከፊል ስም የሚገኝ ጥሬ ዕቃ ነው፣ ደረሰኙ የመረጠው አይደለም፣ ከሌሎቹ በተለየ የቼክ መውጫ ሥር የተዋሃደ፣ ወይም ጥሬ ግብዓቶችን፣ ባይት ወይም የእጩ ምንጮችን ከታሸገው መግለጫ ውጭ ይሸከማል። `prepare` እና `merge-shard` ከፊል በጥሬ ዕቃ ስም እምቢ ይላሉ፣ እና እያንዳንዱ የሚጠበቀው ሸርተቴ መሳሪያ ያለው ሽፋን ማምጣት አለበት። በታሸገው ማኒፌክት ላይ ያለው ቼክ ገላጭ ነው፡ የተሸከመው ከፊል እና የተሸከመው ማኒፌክት መስማማቱን ያረጋግጣል እንጂ ከፊል ከእነዚያ ጥሬ መዛግብት የታጠፈ ስለመሆኑ ከፊል ፎርጅድ እና እንደገና በማዛመጃ ማኒፌክት ታሽጎ ያልፋል። `tests/unit/build/v8-shard-partials.test.mjs` እና `tests/unit/build/v8-partial-selection.test.mjs` ፒን እምቢታዎችን; `tests/unit/build/ci-coverage-per-shard.test.mjs` የስራ ሂደትን ይሰካል እና እርምጃዎቹን ከጫፍ እስከ ጫፍ ያካሂዳል።

በእውነተኛ ሩጫዎች (46251359087 እና 46277472990) ይለካል፡ ከፊል 25-29 MB ይመዝናል የሻርድ ጥሬ እቃው 2.6-2.8 GB ይመዝናል። ሻርድ ከ40–70 ሰከንድ ይረዝማል `merge-shard` ከ55–90 ሰከንድ ይወስዳል እና የሚተካው ጥሬ ሰቀላ ከ15–26 ሰከንድ ይወስዳል። ከውስጥ ካለው ውህደት ጋር የሚለካው በጣም ቀርፋፋው ሻርድ 27.8 ደቂቃ ፈጅቷል፣ 7 ያህል በ `test-unit` ገደብ 35 (በእያንዳንዱ ክስተት)። የውህደቱ ደረጃ ሁለት ጣሪያዎች አሉት፣ ስለዚህ የተንጠለጠለ ውህደት ደረጃውን ይወድቃል እና ሻርዱ አሁንም ጥሬ ፋይሎቹን ያቆያል፡ ትዕዛዙ በ `timeout --kill-after=30s 300` ስር ይሰራል እና የእርምጃው የ6 ደቂቃ `timeout-minutes` እንደ ሯጭ ወኪል ሆኖ ይቆያል። የእጩ B156 ሻርድ 3 ሲሰቀል የወኪሉ ጣሪያ ብቻ አልተቃጠለም (ስራ 142010779551፣ ከ30 ደቂቃ በኋላ በስራ ገደቡ ላይ ተሰርዟል።) ክምርው 2048 MB በ V8 ማግለል ነው፡ ዋናው ክር እና እስከ 4 የማረጋገጫ ክሮች በሩጫው 16 GB ውስጥ ይቆያሉ፣ እዚያም 8192 MB እያንዳንዳቸው 40 GB ፈቅደዋል። ጊዜው በ `test-coverage` ተመልሶ ይመጣል፡ ጥሬ ቅርሶቹን አያወርድም (126–259 ሰ፣ 211 MB ከፊል ከ21.8 GB)፣ ሯጭ ዲስክን መጀመሪያ ነጻ አያደርግም (52–147 ሰ፣ የተስተናገደ ሯጭ ከዚያ እርምጃ በፊት 87 GB ነፃ ነበረው) እና + + ከሂደቱ በፊት አያስኬድም። 711-764 ሰ; `combine` 26-29 ሰ.

**በቁጥሮች ውስጥ አንድ ለውጥ።** የፐር-ሻርድ ማጠፍ በእያንዳንዱ ተግባር ላይ በሚደረጉ የአፈፃፀም ቆጠራዎች ላይ በእያንዳንዱ ጥሬ ግብአት ሙሉ መታጠፍ ይስማማል (87,079 ተግባራት በዚያ ሩጫ ላይ ሲነፃፀሩ ምንም የተለየ ቆጠራ የለውም) እና ተመሳሳይ በሆኑ መግለጫዎች ፣ መስመሮች እና ተግባራት ላይ። አጎራባች ክልሎች እንዴት እንደተቀመጡ አይስማማም፡ የውህደት ቤተ መፃህፍቱ በየደረጃው እኩል ቁጥር ያላቸውን አጎራባች ክልሎች ይቀላቀላል፣ ስለዚህ ጎጆው ናሙናዎች በሚገናኙበት ቅደም ተከተል ይወሰናል፣ እና c8 በክልል አንድ ቅርንጫፍ ይቆጥራል። በዚያ ሩጫ ላይ የሻርድ እጥፋት 1,360 ተጨማሪ የተሸፈኑ ቅርንጫፎች እና 1,359 ተጨማሪ ቅርንጫፎች ተቆጥሯል፡ 84.86% 84.93% (+ 0.07 ነጥብ) ሆነ። የስልቱ የአንድ ጊዜ ለውጥ እንጂ ጫጫታ አይደለም፡ የሙሉ መታጠፊያውን ተመሳሳይ ግብአቶች እንደገና ማዘዝ የቅርንጫፉን ቆጠራ በ10,838 ቢበዛ 5 በ159 ጥሬ ፋይሎች አንቀሳቅሷል። የሽፋን ሽፋኑ በእሱ ምክንያት አይንቀሳቀስም: `coverage.branches` (መሰረታዊ 65.08, አቅጣጫ ወደ ላይ) በጠብታ ላይ ብቻ አይሳካም, እና `--require-tighten` ምክር ሲሆን `_policy.requireTighten` `false` (የፍጥነት ደረጃ) ነው. የመነሻ መስመሩ እንደገና የሚለካው በመለቀቁ ነው፣ በዚህ ለውጥ በጭራሽ።

**መቀየሪያው እንዴት እንደተወሰነ።** መቀየሪያው እስኪቀያየር ድረስ የሻርድ ውህደቱ በመጎተቻ ጥያቄዎች ላይ፣ ከሙሉ ማጠፊያው ቀጥሎ፣ እና `scripts/ci/compare-v8-coverage-shadow.mjs` ሁለቱን አነጻጽሮታል (አርቲፊክስ `coverage-shadow-compare`፣ 14 ቀናት ተይዟል)። የእሱ `acceptable` የቅርንጫፉ ጠቅላላ ድምር በተለካው የትእዛዝ ድምጽ (ከማጣቀሻው 0.05%) እንዲቆይ ይፈልጋል፣ ይህም ከላይ ያለው የጎጆ ልዩነት በግንባታ ይበልጣል፣ ስለዚህ የመቀየሪያው መስፈርት `equivalent` ነው፡ ተመሳሳይ ግብዓቶች፣ ስክሪፕቶች፣ ተግባራት እና የምንጭ ካርታዎች፣ በእያንዳንዱ ማካካሻ ላይ አንድ አይነት ቆጠራ፣ እና መግለጫዎች፣ መስመሮች እና ተግባራት አንድ አይነት ነው። ሙሉው እጥፋት (`prepare`፣ ምንም ዓይነት ስም `select-v8-coverage.mjs` አሁንም የሚያገለግለው) እና ንፅፅሩ ለአካባቢያዊ ጥቅም ይቆያል፡- ተመሳሳይ የታሸጉ ጥሬ ዕቃዎችን በሁለቱም መንገድ አጣጥፈው ያወዳድሩ።

**የሚታወቅ ገደብ።** ከፊል ምንም የመለወጥ ማስረጃ የለውም፣ስለዚህ `combine` የአንዱን የሻርድ ምንጭ አቀማመጥ በሌላው ላይ ማቀድ አይችልም፡ ከፊት ለፊት (`partial-checkout-roots-differ`) በተለያዩ የቼክ መውጫ ስር የተዋሃዱ ከፊል ክፍሎችን አይቀበልም። የተስተናገዱ ሯጮች በአንድ ዱካ ስር ይመለከታሉ፣ ስለዚህ እዚያ ያሉ ፍርስራሾች ፈጽሞ አይለያዩም። የመጎተት ጥያቄን የሙከራ ፍርስራሾችን ወደ እራስ-ተስተናጋጅ ቦታዎች (ከ2026-10-28 ጠፍቷል) የሚልክ የመረጃ ማከማቻ ተለዋዋጭ በተለያዩ መንገዶች ይመራቸዋል፡ በርቷል፣ የእንደዚህ አይነት የመጎተት ጥያቄ ሽፋን ስራ በከፊል ያንን ማስረጃ እስኪሸከም ድረስ (`docs/ops/RUNNER_BOX.md`) በዚህ እምቢታ አይሳካም።

አንድ ጉዳይ የማስፈጸሚያ ቆጠራዎችን እንደሚቀይር ይታወቃል፡ የተግባር ደረጃ ናሙና (ምንም ዝርዝር ዝርዝር የለም) ቆጠራን ይይዛል። V8 እነርሱ ሮጦ ፈጽሞ ጊዜ ዝርዝር ያለ የማገጃ ተግባራት ሪፖርት, እና ቆጠራ ጋር አንዳቸውም 171 ሺህ እውነተኛ ተግባር ናሙናዎች ውስጥ ታየ; የጨመረው ውህደት የመጀመሪያዎቹን ሁለት ናሙናዎች ቆጠራን ይይዛል, ስለዚህ ውጤቱ በመጀመሪያ የትኞቹ ናሙናዎች እንደሚገናኙ ይወሰናል.

### ሥራ `quality-extended`

የተቀላቀለ ሥራ፣ ያለ ምንም የሥራ ደረጃ `continue-on-error`: `--ratchet` የሚያልፍ እርምጃ በተለካ ሪግሬሽን vs `quality-baseline.json` ላይ ሥራውን ወድቋል። `check:circular-deps` እና ስካነር የመጫኛ ደረጃ ብቻ አማካሪ ናቸው (የደረጃ-ደረጃ `continue-on-error: true`)። ውጫዊው ስካነሮች በ `gh release download` በኩል ይጫናሉ; `check:secrets` እራስን መዝለል (መውጣት 0) gitleaks በማይኖርበት ጊዜ፣ `check:vuln-ratchet`፣ `check:workflows` እና `check:openapi-breaking` ልኬታቸው ሲጠፋ ይዘጋሉ።

| ስክሪፕት                    | ያረጋግጣል                                                                                                                                                                     | ማገድ                                        |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:circular-deps`    | ምንም ክብ ጥገኞች (ዲፒዲኤም)                                                                                                                                                        | **ምክር**                                    |
| `check:bundle-size`      | የጥቅል መጠን ከካፒታው አይበልጥም; ሊለካ የማይችል መጠንም አይሳካም።                                                                                                                               | **በ --ratchet ማገድ**                        |
| `check:secrets`          | ሚስጥራዊ ቅኝት (gitleaks) — ሁለትዮሽ ከሌለ ይዘላል                                                                                                                                      | **በ --ratchet ማገድ**                        |
| `check:vuln-ratchet`     | የጥገኛ ተጋላጭነቶች (osv-scanner) ወደ ኋላ አይመለሱም — `--ratchet` እንደ INCOMPLETE (መውጫ 2) ካልተመዘነ አይሳካም                                                                                  | **በ --ratchet ማገድ**                        |
| `check:workflows`        | የስራ ፍሰት lint (አክሽንሊንት + zizmor); missing/broken ስካነሮች፣ ልክ ያልሆኑ ሪፖርቶች ወይም የጎደሉ ratchet መነሻ መስመር እንደ INCOMPLETE አልተሳኩም። ትክክለኛ ግኝቶች የተመረጠውን strict/advisory/ratchet ፖሊሲ ይከተላሉ | ማስፈጸሚያ ያስፈልጋል; zizmor ratchet በ CI ውስጥ ማገድ |
| `check:openapi-breaking` | በተሰካ ክስተት ላይ የህዝብ API ውል (PR ውህደት-መሰረታዊ፣ የግፋ በፊት፣ የቡድን መሰረት፣ scheduled/manual ማረጋገጫ የመጀመሪያ ወላጅ) የሚፈለገው መለኪያ አልተዘጋም።                                                        | **በ --ratchet ማገድ**                        |

#### የምስጢር ቅኝት ሽፋን እና የጂት ታሪክ

`check:secrets` የታሰረውን ማውጫ ዝርዝር (`SECRET_SCAN_DIRS`) ሲደመር፣ በጊዜያዊ ዳይሬክተሪ ውስጥ፣ በማከማቻው ስር የሚገኙትን ፋይሎች ይቃኛል። ዝርዝሩ `tests/` እና `docs/` ያካትታል። ጊዜያዊ ስርወ ማውጫው `node_modules/` እና ሌሎች ማውጫዎችን ከእግር ጉዞ ያቆያል፣ ስለዚህ በሩ በስራው የጊዜ በጀት ውስጥ ይቆያል። ከእነዚህ ቦታዎች ውስጥ አንዱ ከቅኝቱ ሲወርድ የዳግም መመለሻ ሙከራ አይሳካም። በሙከራ እቃዎች እና በሰነድ ምሳሌዎች ውስጥ የታወቁ የውሸት ዋጋዎች በ `.gitleaks.toml` ውስጥ በተናጠል ተዘርዝረዋል, እያንዳንዱም ምክንያቱ; አዲስ እሴት አሁንም እንደ ግኝት ይቆጠራል።

ሙሉው የጊት ታሪክ ነው።** አይደለም** በጊዜ መርሐግብር ተቃኘ። CI ስራ ዛፍ ቅኝት ከላይ ያሉትን ሁሉንም ክትትል የሚደረግበት ቦታ ይሸፍናል እና የቅድመ ቁርጠኝነት `--staged` ቅኝት የእያንዳንዱን የፈፀሙ ሂደት ፋይሎችን ይሸፍናል፣ ነገር ግን ሁለቱም ታሪካዊ ሽፋን አይጠይቁም። ተደጋጋሚ `gitleaks git` ታሪክ የእግር ጉዞ በእያንዳንዱ ሩጫ ላይ ያለውን እያንዳንዱን ታሪካዊ ነጠብጣብ እንደገና ይቃኛል, ከተሰሩበት ጊዜ ጀምሮ መንገዶቻቸው የተለወጡ ለሙከራ መሳሪያዎች የራሱ መነሻ ያስፈልገዋል, እና ታሪክ ሲያድግ ያለገደብ ያድጋል; ለዚህ በር ቀጣይነት ያለው ወጪ ተቀባይነት አላገኘም። በታሪክ ውስጥ መፍሰስ ከተጠረጠረ `gitleaks git` ከተጎዳው ክልል ጋር በአካባቢው ያሂዱ እና ማረጋገጫውን ያሽከርክሩት።

### ሥራ `docs-sync-strict`

በ PRs ወደ `main` ወይም `release/**` ላይ ለሰነዶች ወይም የኮድ ለውጦች ይሰራል። እገዳዎች ውድቀት ላይ ይቀላቀላሉ. በ `quality.yml` ውስጥ ያለው የ `docs-gates` ስራ ለነዚያ ለውጦች `check:docs-all` ይሰራል።

| ስክሪፕት                          | ያረጋግጣል                                                                                                                         | ማገድ                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `check:docs-all`               | ከታች ያሉትን 6 ንዑስ በሮች በቅደም ተከተል የሚያስኬድ ሜታ-ጌት                                                                                      | አዎ                         |
| ↳ `check:docs-sync`            | CHANGELOG እና OpenAPI ሥሪት ወጥነት፣ PR ሥሩን በሚያስተካክልበት ጊዜ ጥብቅ `llm.txt` መስተዋቶች፣ እና ሙሉ መስታወት በመልቀቅ ሁነታ ላይ ይፈትሻል።                      | አዎ                         |
| ↳ `check:docs-counts`          | በፕሮሴ (የአቅራቢዎች ብዛት፣ የፍልሰት ብዛት፣ ወዘተ) ይቆጠራል። ሁለት ሁነታዎች፡- `pr` በባህሪ PRs፣ `release` ሌላ ቦታ — ከታች "የተገኙ እሴቶች" ይመልከቱ                   | አዎ                         |
| ↳ `check:env-doc-sync`         | በ `.env.example` ውስጥ ያለው እያንዳንዱ env var በዶክመንቶች ሠንጠረዥ ውስጥ ተመዝግቧል እና በተቃራኒው                                                     | አዎ                         |
| ↳ `check:deprecated-versions`  | የባንዲራ ስሪቶች በግልፅ ለ OmniRoute (3.6.x እና ከዚያ በፊት) ተጠርተዋል። ቀኖችን ችላ ይላል።                                                            | በ `--strict` ብቻ            |
| ↳ `check:doc-links`            | የውስጥ ምልክት ማድረጊያ አገናኞች በሰነዶች ውስጥ ወደ እውነተኛ ፋይሎች (`[text]`/`(path)` ቅጽ) ይፈታሉ                                                      | አዎ                         |
| ↳ `check:fabricated-docs`      | መንገዶች፣ env vars፣ CLI ትዕዛዞች፣ መንጠቆ ስሞች እና በሰነዶች ውስጥ የተጠቀሱ የፋይል መንገዶች በኮድ ቤዝ ውስጥ አሉ። በ `--strict` በኩል ጠንካራ በር; ያለ ባንዲራ ለስላሳ-ውድቀት። | አዎ (በ `--strict` በ CI በኩል) |
| `check:cli-i18n`               | CLI `t()` ቁልፎች በ `bin/cli/locales/en.json` ውስጥ ይገኛሉ (ሁለቱም ሁነታዎች); pt-BR/zh-CN/zh-TW ከ `en.json` ጋር በመልቀቂያ ሁነታ ብቻ               | አዎ                         |
| `check:openapi-coverage`       | OpenAPI spec ቢያንስ የእውነተኛ መስመሮችን ወለል ይሸፍናል።                                                                                     | አዎ                         |
| `check:openapi-security-tiers` | በ `openapi.yaml` ውስጥ ያሉ የደህንነት ደረጃ ማብራሪያዎች ከ `routeGuard.ts` ምደባዎች ጋር የሚጣጣሙ ናቸው።                                               | **ማገድ (አንድ አቅጣጫ)**         |
| `check:openapi-routes`         | በ `openapi.yaml` ውስጥ ያለው እያንዳንዱ መንገድ ወደ እውነተኛ `route.ts` (ፀረ-ቅዠት) ያበቃል።                                                        | አዎ                         |
| `check:docs-symbols`           | በ `docs/**/*.md` ውስጥ ያለው እያንዳንዱ `/api/...` ማጣቀሻ ወደ እውነተኛ `route.ts` (ፀረ-ቅዠት) ይፈታል                                              | አዎ                         |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — ምክር PRs (መስታወቶች በትርጉም ማዕበል ይታደሳሉ)፣ በግፋ እና በምሽት ላይ ጥብቅ                           | **ምክር** PRs ላይ             |

#### የትርጉም መስተዋቶች የተገኙ ፋይሎች ናቸው (PR mode vs release mode)

የትርጉም ሞገድ (`docs/i18n-*` / `chore/i18n-*`፣ የታቀደውን `i18n-mirror-refresh.yml` ጨምሮ ) እና የተለቀቀው አድሶ የተተረጎሙ መስተዋቶች እና `.i18n-state.json` እንደገና ተጽፈዋል። የ PRs ስርወን የሚቀይር ባህሪይ `llm.txt` ሜካኒካል ቅጂዎቹንም ይሰራል። የመስተዋቱ በሮች ሁነታቸውን በዚህ ቅደም ተከተል፣ `--mode=pr|release`፣ `OMNIROUTE_GATE_MODE` እና ከዚያም በድርጊት ክስተት በ `scripts/check/lib/gateMode.mjs` ይፈታሉ። የአካባቢ ነባሪ ወደ `release` ይሰራል።

- `check:docs-sync` እያንዳንዱን ቼክ በመልቀቂያ ሁነታ ላይ ይሰራል። PR ሁነታ package.json/OpenAPI ስሪቶችን፣ root CHANGELOG ርዕሶችን እና የተተኩ ሰነዶችን ይፈትሻል። በ `config/quality/derived-paths/*.json` ውስጥ እንደ የትርጉም ጸሐፊ የተገለፀው ዋና ቅርንጫፍ ሁለቱንም የመስታወት ፍተሻዎች በጥብቅ ይሠራል። PR `llm.txt` የሚያስተካክል ወይም ቅጂዎቹ ጥብቅ `llm.txt` ቼክን ያካሂዳል፣ እና የተተረጎመ CHANGELOG መስተዋቶችን የሚያስተካክል PR ጥብቅ CHANGELOG ቼክን ይሰራል። ሁለቱም የዶክመንቶች ስራዎች የ Actions PR ውህደት ቁርጠኝነትን የመጀመሪያ ወላጅ እንደ ልዩነት መሰረት ይጠቀማሉ። አንድ PR ሥሩን `llm.txt` ሲለውጥ `node scripts/i18n/sync-llm-mirrors.mjs` ያሂዱ እና ውጤቱን ከሥሩ ለውጥ ጋር ያድርጉ። ለሌላ PRs የወጥነት ፍተሻ እያንዳንዱ መስታወት ሲኖር የተወረሰውን `llm.txt` መንሳፈፍ ይታገሣል፣ `---` መለያውን ይይዛል እና ሥሩ አካልን ወይም አብዛኛዎቹ መስተዋቶች የሚጋሩትን አካል ይሸከማሉ።
- `check:pr-derived-paths` እነዚህን መካኒካል ቅጂዎች ከስር `llm.txt` ለውጥ ጋር የሚፈቅደው የወሰኑት ቅጂዎች ከመሠረታዊ ስሪቶች ውስጥ ካለው የኮፒ ውፅዓት ጋር ሲዛመዱ፣ የአካባቢያቸውን ራስጌዎች ጨምሮ። ሌሎች ትርጉሞች አሁን ያሉትን የቤተሰብ-የቤተሰብ ህጎች ይከተላሉ።
- የቅድመ-ቁርጠኝነት መንጠቆው `check-docs-sync.mjs --mode=pr` ያካሂዳል ምክንያቱም ግልጽ የሆነ የአካባቢ ሩጫ ነባሪ ለመልቀቅ ሁነታ ስለሚቀር፣ ከመሠረቱ የተወረሰ የቆየ መስታወት የትርጉም ሞገድ እስኪሮጥ ድረስ እያንዳንዱን ቀጣይ ቁርጠኝነት የሚዘጋ ነው። በሁስኪ መንጠቆ ለሚተዳደረው ማንኛውም ሞድ የሚያውቅ በር ላይ ተመሳሳይ ህግ ተፈጻሚ ይሆናል፣ መንጠቆው `--mode=pr` እያለፈ እና የመልቀቂያ ሁነታ ጥብቅ ፍርድ ይሰጣል።
- የመስታወት-ይዘት አሃድ ሙከራዎች (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — የመልቀቅ ሁነታ እያንዳንዱን አካባቢ ያረጋግጣል. PR ሁነታ በ `.i18n-state.json` (በሙሉ-ፋይል ሃሽ ወይም በክፍል የተቀዳው የፍተሻ ፒን) በእንግሊዝኛው ምንጭ አሁን ያሉትን መስተዋቶች ብቻ ያስረግጣል እና የቆዩትን በምክንያት ይዘላል። የ `target_hash` provenance ፍተሻዎች በሁለቱም ሁነታዎች ለእያንዳንዱ አካባቢ ይሰራሉ። ትኩስነት በ `##` ሲደመር የጠፈር ክፍል ነው፣ አሃዱ `run-translation.mjs` hashes; ረጅም ክፍል (የዚህ ፋይል የበር ክምችት ግማሹን ያህላል) ማለት በውስጡ ያለው ማንኛውም አርትዖት እነዚያን መስታወቶች ያረጁ እና የPR-mode ማረጋገጫዎቻቸው እስከሚቀጥለው ሞገድ ድረስ ይዘላሉ። የእንግሊዘኛ ምንጭ የሌለው መልህቅ ወደ ሙሉ ፋይል ንጽጽር ይመለሳል።
- `i18n translation drift` — ምክር በ PRs ላይ፣ በመግፋቱ ላይ ጥብቅ፣ በምሽት እና የመልቀቂያው መቆረጥ፣ ስለዚህ የቆየ መስታወት በተለቀቀበት ጊዜ መላክ አይችልም።

`scripts/i18n/sync-llm-mirrors.mjs` (እንዲሁም እንደ `syncLlmMirrors()` ወደ ውጭ ተልኳል ፣ ከ `--dry-run` ጋር) `llm.txt` መስተዋቶችን በ PR ውስጥ እንደገና ይጽፋል ምንጩን ይለውጣል። የተለቀቀው እድሳት፣ የትርጉም ሞገድ እና የታቀደው `i18n-mirror-refresh.yml` እንዲሁ ያስኬደዋል። መርሐግብር የተያዘለት እድሳት በደረቅ ሩጫ የውርስ ተንሳፋፊን ፈልጎ ያገኛል እና ቅጂዎችን ከ `check:docs-all` በፊት ያመሳስላል።

በ `docs/diagrams/` ስር ያሉት አስራ ሁለቱ README SVGs ይፈጠራሉ (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ሁሉንም ያድሳል)። እያንዳንዱ የባይት-ንጽጽር አሃድ ሙከራ (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) ያለው የተፈፀመው ፋይል በመልቀቂያ ሁነታ ላይ ሲያልቅ የማይሳካው; በ PR፣ `check:generated-artifacts` አንድ SVG PR አርትዖቶችን ይፈርዳል እና የመሠረቱ ተንሸራታች ለመልቀቂያው እድሳት ይቀራል ( [የተፈጠሩ ፋይሎችን እና የመነሻ መስመሮችን](#generated-files-and-derived-baselines-written-at-release) ይመልከቱ) — እና `check:docs-counts` ቀኖናዊ ቁጥሮችን ከ `<text>` nodes — ያነባሉ ለዚህም ነው የዝርዝር ሂደቱ በፋይሉ ውስጥ ያሉትን እያንዳንዱን ሕብረቁምፊዎች በማይታይ `<text>` ያቆየዋል። የ SVG ቀኖናዊ-ቁጥሮች ቼክ በ `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) የተዘረዘሩትን ፋይሎች ያነባል `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` እና `tier-flow-light.svg` የነጻ-ዘላለም፣ ካታሎግ-ግቤት፣ ተደጋጋሚ ገንዳ እና የውጤት መንስኤዎች የይገባኛል ጥያቄዎች በተጨማሪ `promise-pillars.svg`, `free-tier-budget.svg` እና `strategies-grid.svg` ያንብቡ። እነዚህ ጄነሬተሮች የሚሳሉት ቆጠራዎች (የአቅራቢው ጠቅላላ፣ MCP መሣሪያዎች፣ የማዞሪያ ስልቶች፣ ለዘለዓለም ነጻ የሆኑ አቅራቢዎች፣ …) ከእውነታዎች ቅጽበታዊ ገጽ እይታ `docs/reference/derived-facts.json` እስከ `scripts/docs/readmeFacts.mjs` በኩል የሚመጡት እንጂ ከጥሬ ቃላት አይደሉም፣ ስለዚህ በማንኛውም ቅርንጫፍ ላይ ዲያግራምን እንደገና ማመንጨት የገባውን ፋይል እንደገና ያባዛል። `free-tier-budget.svg` ረድፎቹን ከተመሳሳዩ ቅጽበታዊ ገጽ እይታ ይሳሉ (`code.freeTierBudget`፣ ካታሎግ ማጠቃለያው የእውነታ መመርመሪያ መዝገቦች)፣ ስለዚህ `FREE_MODEL_BUDGETS` ወደ CI ቀይ ከመቀየር ይልቅ በሚቀጥለው ማደስ ካርዱ ላይ ይደርሳል።

### የተገኙ እሴቶች፡ የ `pr` እና `release` በር ሁነታዎች

PR ባህሪ እንደ መነሻው ሁኔታ የሚወሰን እሴትን በጭራሽ አይጽፍም፡ አቅራቢ፣ ፍልሰት፣ MCP-መሳሪያ እና የስትራቴጂ ቆጠራዎች፣ የ README SVG ቁጥሮች፣ የእውነታዎች ቅጽበታዊ ገጽ እይታ። አንድ እርምጃ ሁሉንም ያሰላል፣ `npm run release:refresh-derived`፣ በተለቀቀው እና በምሽት በመነጨ-እድሳት PR የሚተዳደር። ስለዚህ** በተለቀቁት መካከል መሠረቱ ከቀጥታ ኮድ በንድፍ በስተጀርባ ነው።** , እና ዛፉን ከቀጥታ ኮድ ጋር የሚያወዳድረው በር ወይም ፈተና በእያንዳንዱ PR ላይ አንድ ወንድም ወይም እህት አቅራቢ ካከሉ በኋላ ቀይ ይሆናል። የተገኙትን እሴቶች የሚዳኙት በሮች ከሁለቱ ሁነታዎች በአንዱ ይሰራሉ በ `scripts/check/lib/gateMode.mjs` (የመጀመሪያ ግጥሚያ አሸነፈ)

1. `--mode=pr|release` በትእዛዝ መስመር ላይ;
2. የ `OMNIROUTE_GATE_MODE` አካባቢ ተለዋዋጭ (`pr` ወይም `release`);
3. አውቶማቲክ, ከ GitHub ድርጊቶች ክስተት: `pull_request` ጭንቅላቱ `release/v*` ያልሆነ, `merge_group` ወይም ወደ `omni-queue/**` → `pr` የሚገፋ; ሌላ ሁሉ (ግፋ፣ መርሐግብር፣ መላክ፣ መልቀቂያ PR `release/v* → main`፣ ማንኛውም የአካባቢ ሩጫ) → `release`.

በእያንዳንዱ ሁነታ ምን `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) አልተሳካም፦

| ሁነታ       | አልተሳካም።                                                                                                                                                                                                                                                                              | የቀጥታ እውነታዎችን ይፈልጋል |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `release` | እያንዳንዱ ቼክ፣ ከዛፉ ላይ ከተሰበሰቡት እውነታዎች ጋር ጥብቅ እኩልነት (የበሩ ሁል ጊዜ የነበረው ባህሪ)፡ የቆየ ቆጠራ፣ ስሪት፣ የሽፋን ወለል ወይም SVG ቁጥር የ STRICT ተንሸራታች ነው።                                                                                                                                                          | አዎ                 |
| `pr`      | ለውጡ ያደረገው ብቻ፣ PR መሠረት ከተመሳሳዩ የይገባኛል ጥያቄ አውጪዎች ጋር የሚለያይ፡ (1) ለዚያ ቼክ እና ፋይል መሠረት ላይ ያልነበረ የሚተዳደር እሴት ("PR የሚተዳደር ቁጥርን አስተካክሏል — መስመሩን ወደ መሠረቱ ጽሑፍ ይመልሳል"); (፪) አስፈላጊው የይገባኛል ጥያቄ መሠረቱ ተሸክሞ ጭንቅላቱ ጠፋ። ምንም እውነታ የማያስፈልጋቸው የይዘት ተለዋዋጮች እንደ ልቀት ሁነታ ይሰራሉ። የመልቀቂያ-ብቻ ቼኮች ተዘርዝረዋል እና ተዘልለዋል። | አይ                 |

ወኪሉ-መመሪያው ፋይሎች ተሸክመዋል** አይ** የተገኘው ቆጠራ፡- `AGENTS.md`፣ `llm.txt` (እና `docs/i18n/*/llm.txt` ቅጂዎቹ)፣ BS `AGENTS.md` ሹካ፣ `open-sse/services/AGENTS.md`፣ `src/shared/constants/agentSkills.ts`፣ `skills/README.md` እና እያንዳንዱ `skills/*/SKILL.md` ወደ ምንጩ ያመለክታሉ (ለምሳሌ `ROUTING_STRATEGY_VALUES` በ `src/shared/constants/routingStrategies.ts`) እና በምትኩ `npm run facts` ። የማይለዋወጥ "ምንም የተገኘ ቆጠራዎች (የወኪል-መመሪያ ፋይል ...)" እዛ ቆጠራ አልተሳካም (አቅራቢዎች፣ ፍልሰቶች፣ MCP መሳሪያዎች እና ወሰኖች፣ የማዞሪያ ስልቶች፣ የውጤት ማስመዝገቢያ ሁኔታዎች፣ ሁነታ ጥቅሎች)፣ ስለዚህ የመልቀቂያ እድሳት በጭራሽ የማስተማሪያ ፋይል መፃፍ የለበትም።

በ `pr` ሁነታ የጸሐፊው ቅርንጫፎች የሚተዳደሩ እሴቶችን ሊያርትዑ ይችላሉ `chore/derived-*` (በሌሊት የሚታደሰው PR)፣ `release/v*` እና የትርጉም ሞገዶች `docs/i18n-*` እና `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)። ወረፋ ባች (`merge_group`፣ Mergify ረቂቆች፣ `omni-queue/**`) እንደገና አይፈረድባቸውም PRs አንድ በአንድ የተፈረደበትን ደጃፍ ያጠቃልላሉ።

የመውጫ ኮዶች `0` ንፁህ · `1` STRICT ተንሸራታች (ወይም ለስላሳ መንሸራተት በ `--strict`) ወይም የሚተዳደር እሴት ጥሰት · `2` መሠረተ ልማት — የኮድ እውነታዎች ሊሰበሰቡ አልቻሉም (የ tsx ምርመራው አልተሳካም ወይም ጊዜው አልፎበታል፤ ጊዜው ያለፈበት `OMNIROUTE_FACTS_TIMEOUT_MS` ነው፣ ነባሪ 600000 ms) ወይም፣ በ CI ውስጥ፣ መሠረቱ PR ሊፈታ አልቻለም። 2 መውጣት በጭራሽ የሰነድ ልዩነት አይደለም፡ ስራውን እንደገና ያስኬዱ ወይም አካባቢውን ያስተካክሉ።

እያንዳንዱ ሁነታ የሚሰራበት:

| የት                                                                                | ሁነታ                                                                                                                                                                      |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ባህሪ PR — `ci.yml` ሥራ `docs-sync-strict`, `quality.yml` ደረጃ "የሰነዶች ትክክለኛነት"        | `pr` (ራስ-ሰር); ስራው መሰረቱን እንደ `BASE_SHA` ያልፋል እና በ `fetch-depth: 2` ይፈትሻል                                                                                                  |
| `merge_group`, `omni-queue/**` እጩዎች፣ የውህደት ባቡር ሙሉ በር ዝርዝር                         | `pr`                                                                                                                                                                     |
| ልቀቅ PR (`release/v* → main`)፣ መግፋት፣ መርሐግብር የተያዘለት እና በእጅ የሚሰራ                     | `release`                                                                                                                                                                |
| መልቀቅ-አረንጓዴ (`scripts/quality/validate-release-green.mjs`)                         | HARD እቃዎች በ `OMNIROUTE_GATE_MODE=pr` ("መሰረቱ ተበላሽቷል?"); የ DRIFT ንጥል ነገር `derived-refresh` `npm run release:refresh-derived -- --check` ይሰራል (ጥብቅ እይታ፣መሠረተ-ቀይ በጭራሽ አይከፍትም) |
| መልቀቅ (`/generate-release` ደረጃዎች 0a እና 1፣ የክህሎት ሽቦው የተለየ በባለቤት የጸደቀ ለውጥ ነው)        | `npm run release:refresh-derived` የተገኙትን ፋይሎች ይጽፋል; የሚለቀቀው PR የራሱ ቼኮች ከዚያ በ `release` ሁነታ ያሂዱ                                                                            |
| `nightly-derived-refresh.yml` (በየቀኑ፣ ከፍተኛ `release/vX.Y.Z`፣ በመለቀቅ-በቀዝቃዛ ስር የተዘለለ) | `npm run release:refresh-derived -- --profile=nightly`; ልዩነት ላይ ONE PR ከ `chore/derived-refresh` ክፍት ያደርገዋል; መቼም አይዋሃድም።                                                 |

ከኋላው ያሉት ትዕዛዞች፡-

- `npm run facts` እያንዳንዱን የተገኘ ቁጥር እንደ JSON (`scripts/release/facts.mjs`) ያትማል። `--key=code.mcpTools` አንድ እሴት ያትማል፣ `--snapshot` ከቀጥታ ዛፍ ይልቅ የተፈጸመውን ቅጽበታዊ ገጽ እይታ ያነባል። እውነታውን መሰብሰብ በማይቻልበት ጊዜ 2 ውጣ።
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) የተገኙትን ፋይሎች በአንድ ማለፊያ እንደገና ያሰላል፣ በዚህ ቅደም ተከተል (የደረጃ መታወቂያዎች ለ `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`)፣ `facts` (ቅጽበተ-ፎቶው)፣ `docker-pulls`፣ `numbers` — የቆጠራው በር እንደገና የመፃፍ እቅድ በሰነዶቹ ላይ ተተግብሯል፣ ከዚያም ወደ `docs/i18n/` መስታወቶቻቸው ተሸክሞ)፣ `readme-diagrams`), `skills` (prunes keys `SKILL.md` ወድቋል `e2e-timings` ፣ `--rewritten-since=<ref>` `ui-keys` `syncE2eTimings` `origin/main` — ድጋሚ ወረፋዎች የእንግሊዘኛ እሴቶች ከመጨረሻው እትም ጀምሮ እንደገና ተፅፈዋል፣ እሴቶቹ የሚተረጎሙት በአከባቢው ወይም በ `.env` (`OMNIROUTE_TRANSLATION_*`፣ `en.json` ቁልፎች ብቻ ነው የሚነበቡት) ወይም በ Google ኢንጂነሩ በጭራሽ አይፃፍም ፣ ያለ ምንም የኋላ መለቀቅ `__MISSING__` ። ቁልፎቹን ይዘለላል፣ እና `--allow-untranslated` ሆን ብሎ ይጽፋቸዋል)፣ `llm-mirrors` እና `verify-generated` (ከተፃፈ በኋላ፣ `check:generated-artifacts` እና `check:agent-skills-sync` በመልቀቂያ ሁነታ ማለፍ አለባቸው፣ `--check` ውስጥ መዝለል እና `--only` ሲወጣ፣ ውድቀት 2 ነው)። የ `changelog` እርምጃ መርጦ መግባት ነው (`--with-changelog`፣ የመልቀቂያ መገለጫ ብቻ)። `--profile=nightly` የስሪት ይገባኛል ጥያቄን በጭራሽ አይነካም። በ `-- --check` ምንም አይጽፍም እና ማንኛውም ፋይል ሲቀየር ወይም የሚተዳደር እሴት በእጅ ማስተካከያ ሲፈልግ (ሁለቱንም መዘርዘር) የመሠረተ ልማት ውድቀት ላይ 2 መውጣት. `--json` ውጤቱን እንደ JSON ያትማል። የ `docker-pulls` እርምጃ የ `diegosouzapw/omniroute` እና `cheaperinference/omniroute` የመሳብ ቆጠራዎችን በ Docker Hub ላይ ያጠቃለለ እና የተቀረፀውን ባጅ ወደ `docs/badges/docker-pulls.json` ይጽፋል። ደረጃው በ `--check` ውስጥ ተዘሏል፣ እና የ Docker Hub ጥያቄ ካልተሳካ ማደስ በማንኛውም ነባር ባጅ ፋይል ይቀጥላል።
- `docs/reference/derived-facts.json` የመጨረሻው ማደስ ጥቅም ላይ የዋለው የእውነታዎች ቅጽበታዊ ገጽ እይታ ነው። ማደስ ብቻ ነው የሚጽፈው። የ README SVG ጀነሬተሮች አንብበውታል፣ እና የPR-time ዩኒት ሙከራዎች የተፈጸሙትን ሰነዶች እና የመነጩ ፋይሎች ከእሱ ጋር — በጭራሽ ከቀጥታ ኮድ ጋር ያወዳድራሉ። የስብስቡ ነጠላ የቀጥታ ንፅፅር በ `tests/unit/check-docs-counts-sync.test.ts` ውስጥ "የልቀት መታደስ ዑደቱን ይዘጋል" ነው፡ ከቀጥታ እውነታዎች ጋር፣ የማደስ ዳግም መፃፍ እቅድ በማህደረ ትውስታ ውስጥ የተተገበረው ምንም STRICT መንቀጥቀጥ አይተወውም፣ እና እንደገና እቅድ ማውጣት ምንም አይቀይረውም።

በአካባቢው ለመራባት (አካባቢያዊ አሂድ ወደ `release` ነባሪዎች)፡-

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

ሊፈታ የሚችል መሠረት ከሌለ ( `BASE_SHA`/`BASE_REF` የለም፣ ምንም የአካባቢ `origin/release/v<version>` የለም) የአካባቢያዊ `pr` ሩጫ ማስጠንቀቂያ ያትማል እና ከመውደቁ ይልቅ ልዩነቱን ይዘላል።

### ሥራ `i18n-ui-coverage`

| ስክሪፕት                               | ያረጋግጣል                                                                                                                                           | ማገድ              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `check-ui-keys-coverage` (ውስጥ መስመር) | UI i18n ቁልፍ ሽፋን ≥ 65% ነው                                                                                                                         | አዎ (ሁለቱም ሁነታዎች)  |
| `check:ui-icu`                      | እያንዳንዱ UI ካታሎግ መልእክት በ `IntlMessageFormat` ያጠናቅራል።                                                                                               | አዎ (ሁለቱም ሁነታዎች)  |
| `check-ui-value-drift` (ውስጥ መስመር)   | እንደገና የተጻፈ እንግሊዝኛ** ዋጋ** ከኋላው የቆየ ትርጉም አይተውም።                                                                                                    | አዎ (የልቀት ሁነታ ብቻ) |
| `check-new-key-coverage` (ውስጥ መስመር) | ሀ** አዲስ** የእንግሊዘኛ ቁልፍ በየአካባቢው — ተተርጉሟል የ `__MISSING__:` ማርከር ውድቅ ተደርጓል                                                                           | አዎ (የልቀት ሁነታ ብቻ) |
| `check-key-completeness` (ውስጥ መስመር) | እያንዳንዱ UI ካታሎግ (እና፣ ከ `--catalog=cli` ጋር፣ እያንዳንዱ CLI ካታሎግ) `en.json` ቁልፍ ስብስብ በትክክል ይይዛል። በ `pr` ሁነታ፣ እያንዳንዱ ካታሎግ PR በውህደት መሰረት በራሱ ላይ ተቀይሯል።    | አዎ (ሁለቱም ሁነታዎች)  |
| `check-translation-ratio`           | ትክክለኛ የትርጉም ምጥጥን በየአካባቢው (ከእንግሊዝኛ ጋር ተመሳሳይ / ቦታ ያዥ / ከተፈቀደው ዝርዝር ውጭ የጎደሉ ቅጠሎች) `config/quality/i18n-translation-baseline.json` + ዝግተኛ መብለጥ የለበትም | አዎ (የልቀት ሁነታ ብቻ) |

`fetch-depth: 0` — ያስፈልገዋል የእሴት ተንሳፋፊ በር `en.json` ከውህደቱ መሰረት ይለያል።

**ሁለት ሁነታዎች (ከ2026-11-13 ጀምሮ)።** አንድ ባህሪ PR በ `en.json` (እና `bin/cli/locales/en.json`) ውስጥ ቁልፎችን ይጨምራል ወይም እንደገና ይጽፋል እና ሌላ አካባቢ አይነካም; `check:pr-derived-paths` (ስራ `pr-test-policy`፣ ቤተሰብ `config/quality/derived-paths/translation.json`) የሚያደርገውን ባህሪ PR ወድቋል። ሌሎቹ አከባቢዎች የሚጠናቀቁት በ `release:refresh-derived` አንድ ጊዜ ነው፣ እሱም `syncUiKeys()` በ `scripts/i18n/sync-ui-keys.mjs` (የጎደሉትን ቁልፎች ጨምር፣የተጣሉትን መከርከም፣ እንደገና የተፃፈ እንግሊዝኛን በ `rewrittenSinceRef`፣ መተርጎም) ወይም በትርጉም ማዕበል። በሮቹ ሁነታውን ከ `scripts/check/lib/gateMode.mjs` ያነባሉ: በ `pr` ሁነታ (ባህሪ PRs, `merge_group`, `omni-queue/**`) የመልቀቂያ ሁነታ በሮች ከ `SKIP reason=pr-mode` በላይ ያትሙ እና 0 ይውጡ; በ `release` ሁነታ (የሚለቀቀው PR፣ ወደ `main` ይገፋፋል፣ `workflow_dispatch`፣ የአካባቢ ሩጫዎች) ልክ እንደበፊቱ ጥብቅ ናቸው፣ እና በተለቀቀው PR ላይ ልዩ እውቀት ያላቸው `BASE_REF=origin/main` ያገኛሉ፣ ስለዚህ ዑደቱ የተጨመረው ወይም የሚፃፍበትን እያንዳንዱን ቁልፍ ይፈርዳሉ። የባህሪ-PR ብይን ከአካባቢው `--mode=pr` ጋር አስቀድመው ይመልከቱ።

አሁንም የአካባቢ ካታሎጎችን በ `pr` ሁነታ የሚቀይር PR (የትርጉም ሞገድ፣ የተለቀቀው እድሳት፣ የትርጉም-ብቻ ማስተካከያ) አልተዘለለም `check-key-completeness` እያንዳንዱን ካታሎግ የለወጠው በተመሳሳይ ካታሎግ በውህደቱ መሰረት (`scripts/i18n/lib/touched-catalogs.mjs`) ላይ ይፈርዳል እና ካታሎጉ በጠፋ ቁልፍ ላይ አልተሳካም፣ የ `en.json` ቁልፍ ይጎድላል፣ እውነተኛ ትርጉም ወደ እንግሊዝኛ ጽሁፍ የማይለውጠው ወይም ወደ `__MISSING__:` የማይለውጠው። placeholders/tags የእንግሊዝኛ ሕብረቁምፊ PR አልነካም። በ PR ውስጥ አዲስ ካታሎግ ሙሉውን `en.json` ቁልፍ ስብስብ መያዝ አለበት። ያ ለካታሎጎች አንድ PR የሚነካውን ጥምርታ እና የCLI-ተመጣጣኝ በሮች ምን እንደሚያዩ ይሸፍናል።

የአካባቢ-ተመጣጣኝ አሃድ ሙከራዎች (`cli-i18n-catalog`፣ `i18n-pt-br`፣ `i18n-vi-completeness`፣ `i18n-placeholder-parity`) በ `tests/_helpers/localeParityMode.ts` በኩል ተመሳሳይ ሁነታዎችን ይከተላሉ፡ በ `pr` ሁነታ የቁልፍ-ተመጣጣኝ ማረጋገጫዎችን ይዝለሉ እና ለመልቀቅ ይተዋሉ ከውህደት ጀምሮ እንግሊዘኛ የተቀየረባቸውን ቁልፎች እኩልነት ያድሳሉ (የክፍል ሙከራ ስራ ጥልቀት የሌለው ቼክ ማንበብ በማይችልበት ጊዜ እያንዳንዱ ቁልፍ)። ያ ረዳት ነው።** ብቻ** ማዕቀብ ያለበት ሁኔታዊ መዝለል `check:test-masking` `.skip(` እና `{ skip: true }` ይቆጥራል ነገር ግን የተሰላ `{ skip: "<reason>" }` አይመለስም ስለዚህ `tests/unit/locale-parity-mode.test.ts` እንዲጠቀምበት የተፈቀደላቸውን የፈተናዎች ዝርዝር ፒን ያደርጋል — አንዱን ማከል በዚያ ዝርዝር ላይ የተገመገመ አርትዖት ነው።

#### `check-ui-value-drift` — የቆየ-የትርጉም በር

አንዱን i18n regression ይይዛል ሌላኛው በመዋቅራዊ መልኩ በሮች ማየት አይችሉም፡ የእንግሊዘኛ እሴት እንደገና ይፃፋል እና ከ _ቀዳሚ_ እንግሊዘኛ የተገኙት ትርጉሞች ወደ ኋላ ይቆያሉ፣ ስለዚህ እንግሊዛዊ ያልሆኑ ተጠቃሚዎች በልበ ሙሉነት-ቃል ያለው አሁን የተሳሳተ ቅጂ ያነባሉ።

ይህ በእውነቱ ተልኳል። `oauthModal.googleOAuthWarning` እንደገና የተጻፈው Antigravity መግቢያ ረዳት ሲያርፍ (#5203);** 39 ከ 43 አከባቢዎች** ለኦፕሬተሮች "ሙሉውን URL ገልብጠው ከዚህ በታች ለጥፍ" የሚል ጽሁፍ ደጋግሞ ለአገልግሎት አቅራቢው ማጠናቀቅ የማይችል — ። እስከ #8463 ድረስ ሳይስተዋል ቀርቷል ምክንያቱም፡-

- `sync-ui-keys` ያሉትን ቁልፎች ብቻ ነው የሚሞላው።** የለም** ፣ በጭራሽ ያልሆኑት።** የቆየ** ;
- `check-ui-keys-coverage` ቁልፍ _presence_ ይቆጥራል፣ ስለዚህ የቆየ ትርጉም እንደተሸፈነ ይቆጠራል።
- `check-translation-drift` የ `docs/i18n/<locale>/**.md` ሰነዶችን መስተዋቶች ይከታተላል — በጭራሽ `src/i18n/messages/*.json` አያነብም። በስራ ላይ ይሰራል `docs-sync-strict`: ምክር በ PRs ላይ, በመግፋት እና በምሽት ላይ ጥብቅ; የትርጉም ሞገድ መስተዋቶቹን ያድሳል, ባህሪው አይደለም PR.

**ልዩነትን የሚያውቅ፣በመነሻ መስመር የተደገፈ አይደለም።** በማዋሃድ ላይ ያለውን `en.json` ከሚሠራው ዛፍ ጋር ያወዳድራል; የእንግሊዘኛ እሴቱ ለተቀየረ ለእያንዳንዱ ቁልፍ፣ አሁንም ያልተነካ ትርጉም የያዘ ማንኛውም አካባቢ የቆየ ነው። ይህ ሆን ተብሎ** ቀድሞ የነበረውን ዕዳ ያቆማል** — a diff ከየትኛው አሮጌ እንግሊዝኛ እንደመጣ ሊገልጽ አይችልም ፣ስለዚህ በሩ የሚዳኘው የአሁኑ ለውጥ የሚነካውን ብቻ ነው። አማራጩ (በየቁልፍ ሀሽ መነሻ መስመር) ~ 600 KB የመነጨ ፋይል፣ 3 × ትልቁ ነባር መነሻ መስመር በእያንዳንዱ i18n PR ያስከፍላል።

እሱን ለማርካት ሁለት መንገዶች:

1. የተጎዱትን ትርጉሞች ማዘመን ወይም
2. የሩጫ ሰዓቱን ወደ `__MISSING__:<new english>` — አስቀምጣቸው ከዚያም የተስተካከለውን እንግሊዝኛ (`src/i18n/request.ts::deepMergeFallback`፣ #7258) እና ለትርጉም ቁልፍ ወረፋዎችን ያገለግላል።

ሕብረቁምፊው ከሆነ** ትርጉም** ተለውጧል, ይመርጣሉ** ቁልፉን እንደገና መሰየም** አዲስ ቁልፍ የቆየ ትርጉም ሊወርስ አይችልም። ያ ጥቅም ላይ የዋለው #8463 ንድፍ ነው።

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

የመሠረት ካታሎግ ሊነበብ በማይችልበት ጊዜ (ጥልቀት የሌለው ክሎሎን ያለ ቤዝ ሪፍ)፣ `check-openapi-breaking` በማንጸባረቅ 0 በ `SKIP reason=base-unresolved` ይወጣል። የመልቀቂያ ሁነታ ብቻ፡ አንድ ባህሪ PR እንግሊዘኛውን እንደገና ይጽፋል እና እዚያ ይቆማል; የተለቀቀው እድሳት የተዋቸውን ትርጉሞች ምልክት ያደርጋል (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`፣ ተመሳሳይ `findStaleTranslations`)።

### ሥራ `i18n`

ሙሉ i18n የማረጋገጫ ማትሪክስ (በአካባቢው አንድ ሥራ)። ሥራው ሁሉ ምክር ነው።

| ስክሪፕት                           | ያረጋግጣል              | ማገድ                                           |
| ------------------------------- | ------------------- | --------------------------------------------- |
| `validate_translation.py quick` | የትርጉም ምሉዕነት በየአካባቢው | **ምክር** (`continue-on-error: true` በሙሉ ሥራ ላይ) |

### ሥራ `pr-test-policy`

በመጎተት ጥያቄዎች ላይ ብቻ ይሰራል።

| ስክሪፕት                  | ያረጋግጣል                                                                                                       | ማገድ |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ | --- |
| `check:pr-test-policy` | PRs በ `src/`፣ `open-sse/`፣ `electron/` ወይም `bin/` ውስጥ የምርት ኮድ የሚቀይር ሙከራዎችን ማካተት ወይም ማዘመን አለበት (Hard Rule #8) | አዎ  |
| `check:test-masking`   | የተቀየሩ የፍተሻ ፋይሎች የተጣራ ቁጥርን አይቀንሱም ወይም `assert.ok(true)` tautologiesን አይጨምሩም።                                  | አዎ  |
| `check:pr-evidence`    | PR አካል ለለውጡ test/VPS ማስረጃን ጠቅሷል (mechanizes Hard Rule #18 by grepping PR prose — fragile, Backlogን ይመልከቱ)    | አዎ  |

### ሥራ `test-vitest`

ከ `build` በኋላ ይሮጣል. እገዳዎች ውድቀት ላይ ይቀላቀላሉ.

| ስዊት              | ያረጋግጣል                                  | ማገድ                                                                              |
| ---------------- | --------------------------------------- | -------------------------------------------------------------------------------- |
| `test:vitest`    | MCP አገልጋይ ፣ autoCombo፣ መሸጎጫ — vitest ሯጭ | አዎ                                                                               |
| `test:vitest:ui` | UI ክፍል — vitest ሯጭ ይሞክራል።               | **ማገድ** — ቅድመ-ነባር ውድቀቶች በ `vitest.config.ts` ውስጥ በግልጽ አይካተቱም; አዲስ ውድቀቶች ሥራውን ያጣሉ |

### ሥራ `test-doc-pinned`

ሰነዶችን ወይም የመልእክት ካታሎጎችን (`code != 'true'` እና `docs == 'true'` ወይም `i18n == 'true'`) የሚቀይር ኮድ ሳይኖር በጉተታ ጥያቄ ላይ ይሰራል። እገዳዎች በውድቀት ላይ ይዋሃዳሉ (የመግቢያ ሁኔታ `pr-without-code`, የሥራውን `if` የሚያንፀባርቅ).

እንዲህ ዓይነቱ PR ክፍሉን, Vitest እና የመዋሃድ ስራዎችን ይዘለላል, ነገር ግን አንዳንድ ሙከራዎች ሰነድ ወይም ካታሎግ እንደ ፋይል (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`) ያነባሉ. እ.ኤ.አ. እስከ 2026-11-28 ድረስ የሚሮጡት በኦምኒ ወረፋ ባች ውስጥ ብቻ ሲሆን አንዱን የሰበረ ዶክስ PR ሙሉውን ስብስብ ወደ ቀይ ቀይሯል።

| ስክሪፕት                                         | ያደርጋል                                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | የተለወጠ ሰነድ ወይም ካታሎግ ወይም በውስጡ የያዘውን ማውጫ የሚሰይሙ ክትትል የሚደረግባቸውን የፈተና ፋይሎች ይዘረዝራል።                                                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | ያንን ዝርዝር በ `test:unit:ci:shard`፣ `test:integration:ci`፣ `test:vitest` እና `test:vitest:ui` ትዕዛዞችን ያስኬዳል ፣ ከ `package.json` ያንብቡ |

የተቀየሩት ፋይሎች የሚነበቡት ከፑትል ጥያቄ ውህደት ቁርጠኝነት፣ የመጀመሪያው ወላጅ በውህደቱ ላይ ነው (`git diff --name-only --no-renames HEAD^1 HEAD`): PR የሚለወጠው በመሠረቱ ጫፍ ላይ ሲሆን በሁለቱም የመልሶ መሰየም መንገዶች። ስራው ምንም አይነት ክስተት SHA አይሰይም እና ምንም አያመጣም እና ቼክ ማውጣቱ የሁለት ወላጅ ውህደት ካልሆነ አይሳካም።

አንድ ሙከራ ፋይሉን በትክክለኛ መንገድ፣ በማስመጣት (ዘመድ፣ ወይም በ `@/` እና `@omniroute/open-sse/` ተለዋጭ ስሞች) ወይም አብነት በኢንተርፖላሽን ይሰየማል፣ የማይንቀሳቀስ ማውጫው የሚቆጠር (`docs/i18n/${locale}/...` ስሞች `docs/i18n`)። አንድ የረዳቶች ደረጃ ይከተላል፡-የማይሞከር ሞጁል በ `tests/` ወይም `scripts/` ስር የተቀየረውን ፋይል ፒን ወደውጪ የሚያስገባውን እያንዳንዱን ሙከራ የሚሰይም ወይም መንገዱን የሚሰየም። ምርጫው ፈተናን ከማስኬዱ ጎን ለጎን ነው። የዚህ ሥራ ስብስብ የሌለበት ፋይል (e2e spec፣ የንዑስ ጥቅል ሙከራ) በስራው ማጠቃለያ ውስጥ ተዘርዝሯል እና አይሰራም።

ባዶ ምርጫ ከማንኛውም ጭነት በፊት ስራውን ያበቃል። በዲፍ ውስጥ ያለው ኮድ ስራው ያልፋል፡ አሃዱ፣ Vitest እና ውህደት ስራዎች እያንዳንዱን ፈተና ያካሂዳሉ።

ምርጫው አሁንም ማየት የማይችለው ፣ እና አሁንም የሚሠራው በቡድን ውስጥ ብቻ ነው-

- በሁለት ወይም ከዚያ በላይ ረዳት ሞጁሎች (የረዳት ረዳት) በኩል የደረሰ ሰነድ;
- በስክሪፕት የተነበበ ሰነድ ፈተናው የስክሪፕቱን መንገድ ቃል በቃል ሳይሰይም ወይም ፈተናው በሚያስመጣው `src/` ወይም `open-sse/` ስር ያለ ሞጁል ይፈጠራል።

### የምሽት የስራ ፍሰቶች (መርሃግብር የተያዘለት፣ ምክር)

እነዚህ በ cron መርሐግብር (እና `workflow_dispatch`) ይሰራሉ፣ በጭራሽ በ PRs ላይ። ሁሉም አማካሪዎች ናቸው።

| የስራ ፍሰት                | ያረጋግጣል                                                                                                            | ማገድ     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------- | ------- |
| `nightly-property`     | በፍጥነት-ቼክ የንብረት ሙከራዎች በዘፈቀደ ዘር + ከፍተኛ ሩጫ ብዛት                                                                       | **ምክር** |
| `nightly-resilience`   | ክምር-የእድገት በር፣ ትርምስ ጥፋት-መርፌ፣ k6 load/soak                                                                          | **ምክር** |
| `nightly-llm-security` | Quickfoo መርፌ ጠባቂ (የማገጃ ሁነታ) + garak መመርመሪያዎች (ያለ አቅራቢ ሚስጥር ተዘሏል)                                                  | **ምክር** |
| `nightly-schemathesis` | `docs/openapi.yaml` — surfaces spec ጥሰቶች/ያልተያዙ 500ዎች (ፋሴ 8 B.4) በመጠቀም የቀጥታ OmniRoute ላይ OpenAPI ውል ማደብዘዝ (መርሃግብር) | **ምክር** |
| `nightly-mutation`     | የስትሮከር ሚውቴሽን መፈተሻ ውጤት በፈጣኑ አሃድ መስመር — በሕይወት የተረፉ ሚውቴሽን ደካማ አስረጂዎች                                                 | **ምክር** |
| `nightly-compat`       | በሚደገፉት `engines.node` ክልሎች ውስጥ የመስቀለኛ ሞተር ተኳሃኝነት ማትሪክስ                                                            | **ምክር** |

መልቀቂያ-አረንጓዴ (`nightly-release-green.yml`) እንዲሁም `check:fresh-install-natives` በታቀደለት ጠራርጎ ያካሂዳል፣ በመግፋት በጭራሽ። ያለእኛ መቆለፊያ ፋይል ወይም `overrides` ያለ እኛ የታወጁ ጥገኛዎቻችንን `npm install -g omniroute` በሚያደርገው መንገድ ይፈታል እና ምንም ጥቅል አያወርድም። ለብዙ ስሪቶች የሚፈታ ቤተኛ ጥቅል HARD ነው። ከ `package-lock.json` አዲስ የሆነ ቤተኛ ጥቅል ብቻ ተዘርዝሯል። npm ካልፈታ፣ ንጥሉ DRIFT፣ `not measured` ተብሎ ሪፖርት ይደረጋል።

`tests/unit/build/package-rehearsal-contract.test.ts` `npm-publish.yml` ጥቅል ላይ `ci.yml`, `preview-artifact.yml`, መልቀቅ-አረንጓዴ እና `preflight-build.sh` ይይዛል: ይዘቱን የሚቀይሩ ተመሳሳይ ስክሪፕቶች, በተመሳሳይ ቅደም ተከተል እና ተመሳሳይ የማስነሻ አማራጮች. `check:pack-boot` የ CLI ትዕዛዞችን ለራሱ ጥቅል ያመነጫል እና ከዚያ የተፈጸሙ ፋይሎችን ወደነበረበት ይመልሳል።

የአፈጻጸም መነሻ መስመሮች (ክምር፣ TTFB፣ የግንባታ ጊዜ) የተመዘገቡ እንጂ የተከለሉ አይደሉም [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`)ን ይመልከቱ።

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

`check:file-size` ቤዝ ሪፍ በራሱ ውል ይጠቀማል (`scripts/check/check-file-size.mjs`፣ #8522)፡ በዛፉ ውስጥ ያለውን እያንዳንዱን ምንጭ እና የፈተና ፋይል ይፈትሻል፣ የእያንዳንዱን የመስመር ቆጠራ በ PR ቤዝ በ `git show` ያነባል እና ፋይሉን የሚወድቀው ከዋናው የመነሻ ጣሪያ (`frozen` / `testFrozen`፣ ወይም `cap` / `testCap` ለፋይል መነሻው ውጭ ላለ ፋይል) ሲያድግ ብቻ ነው። አስቀድሞ በመሠረቱ ላይ የተንሰራፋ ፋይል ስለዚህ ንፁህ PR በጭራሽ አይቀላም።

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

### `check-key-completeness` — ቁልፍ-የተዘጋጀ የፓርቲ በር

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, ሥራ `i18n-ui-coverage`). የእያንዳንዱን `src/i18n/messages/<locale>.json` የቅጠል ቁልፍ ስብስብ ከ `en.json` ጋር ያወዳድራል እና ቁልፉ የተጨመረበት ጊዜ ምንም ይሁን ምን በሌለበት ወይም ተጨማሪ ቅጠል ላይ አይሳካም። `__MISSING__:` ቦታ ያዢዎች እንደአሁኑ ይቆጠራሉ (ይዘታቸው የሬሾ ጌት ንግድ ነው)። የሁለቱ diff-based/percentage በሮች ፍፁም ማሟያ ነው `check-ui-keys-coverage` በየአካባቢው 80 % ወለል ያስፈጽማል ( ~ 43 የሌሉ ቁልፎች 13,000 አሁንም 99.7 ይነበባል) እና `check-new-key-coverage` የሚዳኘው PR ወደ `en.json` የሚጨምረውን ቁልፎች ብቻ ነው። የአካባቢ ባች የሚፈጠረው ቅርንጫፉ ከተቆረጠበት ቀን `en.json` ነው እና ለቀናት ሲተረጎም መሰረታዊ ቁልፎችን ሲጨምር; ባች PR በራሱ ምንም ቁልፍ አይጨምርም ስለዚህ ሁለቱም ወንድም እህቶች ባች 1 (#13044) 43 ቁልፎችን በዘጠኝ አከባቢዎች ሲያርፉ እና ባች 2 (#13660) 10 ቁልፎች በስምንት (2026-09-15) ሲያርፉ ዝም አሉ። ቀይ ቀለምን በ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` አስተካክል; `extra` ቅጠል ማለት ምንጩ ጣለው — `sync-ui-keys` ጣለው (`--prune-extra`፣ ነባሪ) ማለት ነው። `--warn` ሳይሳካለት ሪፖርት ያደርጋል። `--catalog=cli` በ `bin/cli/locales` (`npm run i18n:check-keys:cli`) ላይ ተመሳሳይ ንፅፅር ይሰራል; ሁለቱም ደረጃዎች በሥራ `i18n-ui-coverage` ውስጥ ይኖራሉ. ፍፁም ፍተሻው የመልቀቂያ ሁነታ ብቻ ነው፡ አንድ ባህሪ PR `SKIP reason=pr-mode` ያያል እና ጥገናው በተለቀቀው ማደስ ወይም በትርጉም ሞገድ ውስጥ ይሰራል፣ በጭራሽ በባህሪ PR ውስጥ ይሰራል። የአካባቢ ካታሎጎችን የሚቀይር PR እያንዳንዳቸው በውህደት መሰረት ይዳኛሉ (በስራ `i18n-ui-coverage` ስር "ሁለት ሁነታዎችን" ይመልከቱ)።

### `check-new-key-coverage` — አዲስ-ቁልፍ i18n በር

የዝቃ `check-ui-value-drift` እህት . ያ ሰው የነበረውን የእንግሊዝኛ እሴት ይይዛል** እንደገና ተፃፈ** የእሱ ትርጉሞች ወደ ኋላ ሲቀሩ; ይህ የእንግሊዝኛ ቁልፍ ይይዛል** ታክሏል** አንዳንድ አከባቢዎች ግን ፈጽሞ አልተቀበሉትም።

`check-ui-keys-coverage` ይህንን ክፍል ማየት አይችልም፡ በየአካባቢው መቶኛን ያስፈጽማል እና ከ ~ 13,000 የማይገኙ አስራ አንድ ቁልፎች 99.9% ሽፋን ይተዋል. በአንድ ቋንቋ መቶኛ "ይህ ባህሪ ሳይተረጎም ተልኳል" — መግለጽ አይችልም አንድ ሙሉ ባህሪ ምንም ጽሑፍ በሌለው አዲስ አካባቢ ውስጥ ሊያርፍ እና ቁጥሩን በፍፁም ማንቀሳቀስ ይችላል።

በኮድ ያስቀመጠው ክስተት፡ የኦርኬስትራ ሸራ ምዕራፍ 3 አስራ አንድ ቁልፎቹን በወቅቱ በነበሩት 42 አከባቢዎች ተርጉሟል። ከሰዓታት በኋላ የአውሮፓ ህብረት ቋንቋ ቡድን (#13044) ሪፖውን ወደ 51 አከባቢዎች ወሰደ እና ዘጠኙ አዲስ መጤዎች (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) በጭራሽ አልተቀበሏቸውም. `deepMergeFallback` እንግሊዘኛን በሌለ ቁልፍ ይተካዋል፣ስለዚህ የውድቀት ሁነታ ከባዶ UI — እውነተኛ ይልቅ UI አልተተረጎመም እና በግንባታ ፀጥታ ነበር።

ልክ እንደ ወንድም እህቱ ነው።** ልዩነትን የሚያውቅ** , እንግሊዘኛን በውህደቱ መሰረት ከሚሰራው ዛፍ ጋር በማነፃፀር ፣ስለዚህ ቀደም ሲል የነበሩት ክፍተቶች በረዶ ሆነው ይቆያሉ እና በሩ ለማብራት ፍልሰት አያስፈልገውም።

**`__MISSING__:<english>` ምልክት አያረካውም (ከ2026-09-17 ጀምሮ)።** በሰነድ የተዘገበው — የሩጫ ሰዓቱ ወደ ትክክለኛው የእንግሊዘኛ — ይመለሳል በ2026-09-16 ስምንት ባህሪ PRs 61 ቁልፎችን ጨምሯል እና ምልክት ማድረጊያውን ወደ ሁሉም 65 አካባቢዎች ከመተርጎም ይልቅ ማህተም አድርጓል፡ ይህ በር ሁሉንም ተቀብሏል፣ ምንም ነገር PRs አልዘጋውም፣ እና የእውነተኛ የትርጉም አካል ጥምርታ መግቢያ በር ላይ እገዳው ወድቋል። 2.5% > + )። ምልክት ማድረጊያ አሁን እንደሌለ ትርጉም ይገመገማል። የመልቀቂያ ሁነታ ከ2026-11-13 ጀምሮ ብቻ፡ ባህሪው PR `SKIP reason=pr-mode` ያያል፣ እና በተለቀቀው ላይ PR (`BASE_REF=origin/main`) በሩ የሚዳኘው ዑደቱ የተጨመረውን እያንዳንዱን ቁልፍ ነው። በመልቀቂያው አድስ ውስጥ ቀይ ወይም የትርጉም ማዕበልን ከ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ጋር አስተካክል ወይም ሁሉንም አከባቢዎች ከ `npm run i18n:translate-new-keys` ጋር በትይዩ (`scripts/i18n/translate-new-keys.sh`፣ የተነጠለ-አስተማማኝ፣ ያለ `OMNIROUTE_TRANSLATION_*` env መጀመር አሻፈረኝ)። እንግሊዘኛ መቆየት ያለበት ቁልፍ (የተሰካ product/engine/flag ስም) በ `scripts/i18n/untranslatable-keys.json` ውስጥ ነው እንጂ ከጠቋሚው ጀርባ በጭራሽ የለም። `vi` ምልክት ማድረጊያዎችን ያግዳል (`tests/unit/i18n-vi-completeness.test.ts`)።

### `check-vitest-exclusions` — የቆመ-የሙከራ በር

በ `vitest.config.ts`'s `exclude` ዝርዝር ውስጥ ያለ ፋይል የማይሰራ ፈተና ነው፣ እና ዛፉን ላነበበ ሰው ሽፋን ይመስላል። ከአስተያየቱ በስተጀርባ ስልሳ ሁለት ፋይሎች ተከማችተዋል `// #8618 — pre-existing failure; remove this exclusion when fixed`. እትም #8618 እ.ኤ.አ. በ2026-08-11 ተዘግቷል ፣ የተከታተለው ዝርዝር ከ45 ግቤቶች ወደ 62 አድጓል ፣ እያንዳንዱ አዲስ ወደ የሞተ ጉዳይ የሚያመለክት አስተያየት ይወርሳል። ዝርዝሩ በመጨረሻ ፋይል በፋይል ሲለካ (#13204) ፣** ከ 62 ቱ 51 ቱ አሁን ባለው ዛፍ ላይ ምንም ምንጭ ሳይለወጥ አልፏል** .

በሩ ወደ እውነተኛ ፋይል የሚፈታውን (ሀ) የመከታተያ ችግርን ለመሰየም እና (ለ) በ `config/quality/vitest-exclusions.json` ከሚለካው ሁኔታ ጋር የሚመጣ እያንዳንዱን ማግለል ይፈልጋል፣ ስለዚህ አንድ ማከል በ60-የመግቢያ ድርድር ውስጥ ከአንድ ተጨማሪ መስመር ይልቅ በልዩ ፋይል ውስጥ ሊገመገም የሚችል ልዩነት ነው። ሆን ብሎ ~ 10 ደቂቃ የሚያስከፍለውን እና በየጊዜው በሚሰራ ስራ ላይ ያለውን ያልተካተቱትን — ፈተናዎች ዳግም አያሄድም። እያንዳንዱ ለመጨረሻ ጊዜ ሲለካ የእቃው መዛግብት.
