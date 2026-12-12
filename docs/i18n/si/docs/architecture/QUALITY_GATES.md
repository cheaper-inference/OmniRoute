# Quality Gates Reference (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

මෙම ලේඛනය OmniRoute හි සියලුම CI තත්ත්ව ද්වාර සඳහා බලයලත් යොමුව වේ.
එය එක් එක් ද්වාරය, එය වලංගු කරන්නේ කුමක්ද, එය ක්රියාත්මක වන්නේ කුමන CI කාර්යයේද, එය
ratchet මූලික රේඛාවක් හෝ සමත්/අසමත් ප්රතිපත්තියක් භාවිත කරන්නේද, සහ එය build එක අවහිර කරන්නේද නැතහොත් උපදේශාත්මකද යන්න විස්තර කරයි.

කෙටි සාරාංශයක් සහ අවසර ලැයිස්තු ප්රතිපත්තිය සඳහා, `AGENTS.md` හි
"තත්ත්ව ද්වාර සහ Ratchets" කොටස බලන්න. එම පද්ධතියේ විවේචනාත්මක ඇගයීම, පරිණතභාව වර්ගීකරණය සහ මෙවලම්-ස්වාධීන
ප්රතිනිර්මාණ සැලැස්ම සඳහා,
[තත්ත්ව ද්වාර ක්රියාමාර්ග අත්පොත](../ops/QUALITY_GATE_PLAYBOOK.md) බලන්න.

---

## Gate ඉන්වෙන්ටරිය සහ ක්රියාත්මක කිරීමේ පැතිකඩ

### අපේක්ෂක ඇතුළත් කිරීම

CI සහ Quality Gates workflows දෙකම ස්ථාවර තීන්දුවක් නිකුත් කරයි: `Gate / CI` සහ
`Gate / Quality`। ඒවායේ අනුවාදගත ඇතුළත් කිරීමේ ප්රතිපත්තිය සෑම upstream job එකක්ම
අවශ්ය හෝ උපදේශාත්මක ලෙස ලැයිස්තුගත කරයි. අදාළ අවශ්ය job එකක් සාර්ථක විය යුතුය:
නොමැති, අවලංගු කළ, skip කළ, pending සහ නොදන්නා ප්රතිඵලවලින් PASS ස්ථාපිත කළ නොහැක.
වලංගු docs-only හෝ catalog-only වර්ගීකරණයකින් code lane එකක් අදාළ නොවන එකක් කළ හැක;
එවිට code නොමැති PR එකක් වෙනුවට `test-doc-pinned` job එකට (condition `pr-without-code`)
වගකිව යුතුය; draft PR එකක් පිළිගත් අපේක්ෂකයෙකු නොවේ. `hotfix` label එක evidence
අවශ්යතාව අත්හරින්නේ නැත.

Workflows දෙකම main/release branches වෙත යන PRs, `main` වෙත කරන pushes, manual dispatch
සහ merge-group events ආවරණය කරයි. Push, dispatch සහ merge-group මගින් සම්පූර්ණ
selection එක ක්රියාත්මක වේ. `release/**` වෙත කරන pushes ඒවා ආරම්භ නොකරයි (2026-10-18):
සෑම change එකක්ම දැනටමත් එහි PR මත matrix එක ධාවනය කර ඇති අතර, merge වූ එකතුව
Release-Green හි කාර්යය වේ (`docs/ops/RUNNER_BOX.md` → Hosted lane)।
Self-hosted runners තෝරන jobs සඳහා forks සහ merge groups hosted runners භාවිත කරයි;
rollout කිරීමට පෙර ප්රමාණවත් hosted capacity සත්යාපනය කළ යුතුය.

සාමාන්ය PR එකක් වේගවත් selection එක ධාවනය කරයි. Admission policy හි `full-code` lanes
(package artifact, Electron smoke, Bun SQLite, ecosystem සහ protocol clients) ධාවනය වන්නේ
Mergify queue draft එකක් මත හෝ full run එකකදී පමණි:
`gh workflow run ci.yml --ref <branch>`. Integration suite එක (`test-integration`, shards
දෙකක්) 2026-11-28 දින එම lanes වලින් ඉවත් කර, සූදානම් code PR සෑම එකකම ධාවනය වේ: එය
omni-queue batch එකේ පමණක් ධාවනය වූ කාලයේ, integration test එකක් බිඳ දැමූ PR එකක්
තමන්ගේම ධාවනයේදී green වී batch එකේදී red විය.

Browser E2E (`test-e2e`, shards නවයක්, condition `e2e-surface`) එකම හේතුව නිසා
2026-11-29 දින ඒවායින් ඉවත් කරන ලදී: #21442 dashboard modal එකක් වෙනස් කළ අතර, තමන්ගේ
CI මත E2E skip කර omni-queue batch එකේදී spec එකක් අසමත් විය. සම්පූර්ණ run එකක් තවමත්
tests-only නොවන code සහිත සෑම diff එකක් සඳහාම එය ධාවනය කරයි. Diff එක E2E surface එකට
අතගසන විට සූදානම් PR එකක් එය ධාවනය කරන අතර `Gate / CI` එය අවශ්ය කරයි; අනෙක් PRs එය
skip කරයි. Surface එක classifier output එකකි, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs` හි `touchesE2eSurface()`), එය job හි `if` සහ
admission condition දෙකම කියවයි. එය base tip එක මත PR එක වෙනස් කරන දේ කියවයි: run එක
checkout කරන merge commit හි files, එහි first parent ට සාපේක්ෂව
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` සමඟ pass කර ඇත). අනෙක් flags
`base.sha..head.sha` කියවන අතර, base එකට පිටුපසින් ඇති PR එකක එම diff එක branch point එකේ
සිට base එක වෙනස් කළ දේද ප්රතිවිරුද්ධ අනුපිළිවෙළින් ලැයිස්තුගත කරයි (#21344, commits
103කින් පිටුපසින්: 8කට එරෙහිව files 333ක්). Merge commit හි list එක කියවිය නොහැකි විට,
`e2eSurface` `true` වේ. Surface එක:

- interface එක: `ui` change domain එක (`src/app/(dashboard)/**` සහ
  `src/shared/components/**`), `src/app/api/**` නොමැතිව සහ route handlers නොමැතිව
  `src/app/**` හි ඉතිරි කොටස (dashboard එකෙන් පිටත pages, layouts, `globals.css`, error
  pages) සහ vendored kit එක `packages/ui-kit/**`, සෑම අවස්ථාවකම ඒවායේ tests සහ
  documents නොමැතිව;
- සෑම page එකක්ම හරහා යන entries: `src/proxy.ts` සහ `src/server/authz/**` (authz
  pipeline එක සෑම page එකකටම, `/login` වෙත යන මාර්ගයද ඇතුළුව, access තීරණය කරයි),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` හෝ
  `@playwright/test` bump කිරීම app එක හෝ suite හිම runner එක වෙනස් කරයි),
  `src/i18n/request.ts` සහ `src/i18n/routeNamespaces.generated.json`, ඒවායේ tests සහ
  documents නොමැතිව;
- suite එකේම files: එහි ඇති `*.test.*` files නොමැති `tests/e2e/**` (`ecosystem`,
  `protocol-clients` සහ `system-failover` වෙනත් jobs වලට අයත් වේ; Playwright හි
  `testMatch` යනු `**/*.spec.ts` බැවින් ගණන් ගන්නේ specs සහ ඒවා import කරන ඒවා අසල
  modules වේ), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` සහ `scripts/dev/run-next-playwright.mjs` (server
  Playwright ආරම්භ කරන).

හිතාමතාම ඉවත් කර ඇති දේවල්, එබැවින් එවැනි PR එකක් තවමත් omni-queue batch එකේදී E2E
specs පළමුව සපුරාලයි:

- `package.json` පමණක්: එහි scripts නිතර වෙනස් වන නමුත් app එක වෙනස් නොකරයි (dependency
  bump එකක් `package-lock.json` ද වෙනස් කරන බැවින් එය ගණන් ගනී);
- `public/**`: server එක එලෙසම serve කරන static files;
- `src/i18n/messages/**`: catalog-only diff එකක් code නොවන බැවින්, E2E job එකට අවශ්ය
  build එක ඒ සඳහා ධාවනය නොවන අතර translation wave එක release එකට අයත් වේ;
- එම paths වලින් පිටත shared hooks සහ stores: import graph එකක් නොමැතිව ඒවා වෙන් කරන
  path prefix එකක් නොමැත;
- backend code: `src/app/api/**` සහ `src/app/**` යටතේ වෙනත් ඕනෑම Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`), උදාහරණයක් ලෙස `src/app/a2a/route.ts` සහ
  `src/app/healthz/route.ts`. `src/app/(dashboard)/**` යටතේ ඇති handler එකක් `ui`
  domain එකේම පවතී.

මෙම condition නිසා `Gate / CI` ට පෙර shards නවය අවශ්ය වන PRs, surface එකේ feature PRs
වලට අමතරව:

- draft තත්ත්වයෙන් ඉවත් වූ පසු `main` වෙත යන release PR එක: එහි merge commit එක
  සම්පූර්ණ cycle එක රැගෙන එයි;
- sync-back PRs (`main` ඊළඟ `release/vX.Y.Z` වෙත) එහි merge එක interface file එකක්
  හෝ ඉහත entries වලින් එකක් ගෙන එන විට;
- `config/quality/e2e-timings.json` වෙනස් කරන විට `chore/derived-refresh` වෙතින් එන
  robot PR එක.

සෑම JSON receipt එකක්ම checkout කළ SHA, workflow run සහ attempt හඳුනා ගනී.
CLI එක checkout/event SHA mismatch එක ප්රතික්ෂේප කරයි. නව හෝ ඉවත් කළ lane එකක්
නිහඬව අතුරුදහන් විය නොහැකි බව තහවුරු කිරීමට, workflow tests policy membership එක
verdict job හි `needs` list එකට බැඳ තබයි. Receipts ඒවාගේම workflow එක ආවරණය කරන අතර
publication, deployment හෝ පවතින advisory scanner එකක අභ්යන්තරය ආවරණය නොකරයි.
Branch rules තුළ check names දෙකම සක්රීය කිරීම වෙනම පරිපාලන වෙනසකි; මෙම jobs එකතු
කිරීමෙන් පමණක් branch එකක් ආරක්ෂිත නොවේ.

### Merge queue

> **2026-11-19: Mergify merge queue විශ්රාම ගන්වා ඇත** (හිමිකරුගේ තීරණය). `.mergify.yml` තවදුරටත් queue එකක් නිර්වචනය නොකරන අතර, pull request එකක් merge කරන හෝ නැවත ලියන Mergify විධාන ප්රතික්ෂේප කරයි.
> Release PRs repository ruleset "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) යටතේ omni-queue live mode හි ක්රියාත්මක වන තෙක් අතින් merge කරනු ලබන අතර, ඉන්පසු omni-queue හරහා merge කරනු ලැබේ ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). පහත විස්තර කර ඇති Mergify drafts හැසිරවීමේ workflow තවමත් `ci.yml` සහ `quality.yml` තුළ ඇත, නමුත් තවදුරටත් Mergify draft එකක් විවෘත නොවේ.

`queue` label එකක් PR එකක් Mergify queue වෙත (`.mergify.yml`) යවයි. Mergify විසින් `mergify/merge-queue/` branch එකක් මත draft PR එකක් විවෘත කරයි, CI විසින් එහි සම්පූර්ණ තේරීම ක්රියාත්මක කරයි, සහ `Gate / CI`, `Gate / Quality` तथा `Merge integrity (changelog + generated skills)` සමත් වූ විට මුල් PR එක merge වේ.

dequeue කිරීමෙන් පසු, push එකක් PR එක නැවත queue කිරීමට සෑම විටම හේතු නොවේ. එය මත `@mergifyio queue` comment කරන්න.

### PR මාතෘකා/අන්තර්ගත සංස්කරණ සහ retarget කිරීම්

`ci.yml`, `quality.yml` සහ `api-route-typecheck.yml` workflows `pull_request` හි `edited` event එකට සවන් දෙයි; GitHub විසින් මෙය වෙනස් දේවල් දෙකක් සඳහා යවනු ලබයි:

- **Base එකේ වෙනසක්** (retarget එකක්, සෑම release-freeze එකකදීම මෙන්). Event එකේ `changes.base` අඩංගු වේ. Run එක එහි නව base මත head එක `synchronize` එකක් මෙන්ම වලංගු කරයි, shared concurrency group එක තුළ, එම නිසා පැරණි base එකේ stale run එක අවලංගු කරයි.
- **මාතෘකා හෝ අන්තර්ගත සංස්කරණයක්** (`changes.title` හෝ `changes.body`, `changes.base` නොමැතිව). Bots විසින් එක් pull request එකකට කිහිපයක් සාදයි: Mergify එහි drafts තුළ queue summary එක ලියයි, CodeRabbit එහි summary එක ලියයි, Blacksmith app එක එහි footer එක ලියයි. එවැනි run එකක් තමන්ගේම concurrency group එකක් (`-metadata-edit-<run_id>`) ගනී, එම නිසා එකම head එකේ සැබෑ run එක අවලංගු කළ නොහැකි අතර, `Merge integrity` ඇතුළුව සෑම job එකක්ම skip කරනු ලැබේ. Run එක `skipped` ලෙස අවසන් වේ.

වෙනසක් සඳහන් නොකරන `edited` event එකක් සියල්ල ක්රියාත්මක කරයි.

Skipped job එකක් එහි ඇගයීමට ලක් නොකළ `name:` expression මගින් නම් කරනු ලබයි. එබැවින්, consumer එකක් නම මගින් කියවන check එකක් ඇති සෑම job එකකටම (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) expression name එකක් ඇත. Edit run එකක skipped job එක එවිට අවශ්ය නම කිසිදා නොගන්නා අතර, branch rules, Mergify සහ omni-queue සඳහා සැබෑ run එකේ check එක එම නමේ නවතම එක ලෙස පවතී. අවශ්ය නම සහිත skipped check එකක් branch rules වෙත passed ලෙසත් Mergify වෙත failed ලෙසත් පෙනෙනු ඇත; මෙය එක් අවස්ථාවක (2026-11-04) #18961 dequeue වීමට හේතු විය.
omni-queue විසින් `skipped` ලෙස අවසන් වූ run එකකට එම head එකේ සැබෑ runs අභිබවා යාමට ඉඩ නොදේ
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). මෙම contract එක `tests/unit/ci-mergify-candidate.test.mjs` සහ
`tests/unit/merge-queue/workflows.test.mjs` මගින් ස්ථිර කර ඇත.

### acceptance reducer තුළ රඳවා ඇති සාක්ෂි

`scripts/quality/validate-release-acceptance.mjs` සපයන ලද plan එකක් සහ එහි manifests අඩු කරයි; එය සම්පූර්ණ release pipeline එක plan එක ආවරණය කරන බව තහවුරු නොකරයි. එහි reports `releaseAcceptance: false` යන්න පැහැදිලිව සකසයි, එම plan එක `VERIFIED` වූ විට පවා. `release-acceptance.yml` workflow එක තවමත් සැබෑ build, package, boot හෝ promotion receipts වෙනුවට shadow fixtures භාවිත කරයි.

රඳවා ඇති සාක්ෂි verify කිරීමට CLI එකට `--evidence-root` අවශ්ය වේ. Files `<evidence-root>/<artifact_id>/<member>` ලෙස resolve කර SHA-256 ලෙස hash කරනු ලැබේ. සාක්ෂි නොමැති PASS record එකක්, අස්ථානගත වූ හෝ වෙනස් කළ file එකක්, අනාරක්ෂිත path එකක් හෝ symlink එකක් verification වළක්වයි. අස්ථානගත files හිස් සාර්ථක logs වලට සමාන නොවේ. පවතින SHA/run/attempt checks ස්වාධීනව පවතී: ගැළපෙන bytes මගින් stale receipt එකක් නිවැරදි කළ නොහැක. File integrity යනු execution authenticity හෝ artifact promotion පිළිබඳ සාක්ෂියක් නොවේ.

### Static scan inventory

Version කර ඇති npm-alias inventory සහ static-scan membership `config/quality/gate-manifest.json` තුළ පවතී. `npm run check:gate-manifest` ධාවනය කර `package.json` සමඟ script names සහ නිශ්චිත commands වලංගු කරන්න; additions, removals සහ command drift යන සියල්ල local hook එක සහ CI හි change-classification jobs දෙකම fail කරයි. Alias එකක් workflow job එකක්, matrix instance එකක් හෝ test case එකක් නොවේ: මෙම ගණන් එකිනෙකට හුවමාරු කළ හැකි ලෙස ඉදිරිපත් නොකළ යුතුය.

තේරූ aliases ඒවා ක්රියාත්මක නොකර පරීක්ෂා කිරීමට `npm run quality:scan -- --list` හෝ `npm run quality:scan:fast -- --list` භාවිත කරන්න. Runner එක npm entrypoint එක invoke කරන බැවින්, එහි runtime එක (configure කර ඇති විට Bun ඇතුළුව) ආරක්ෂා වේ. එම profiles වලින් පිටත ඇති aliases වෙන වෙනම invoke කරන බව manifest එකේ සටහන් කර ඇති අතර, read-only scan profiles තුළ maintenance commands තහනම් වේ.

මෙම profiles static scan එක පමණක් ආවරණය කරයි. ඒවා product tests, coverage, packaging, external checks හෝ candidate එකක සම්පූර්ණ release acceptance සහතික නොකරයි. Workflow admission එක සම්බන්ධිත `config/quality/admission-policy.json` සහ `scripts/quality/admission-verdict.mjs` භාවිත කරයි. Release-observer profiles වෙනම පවතී; ඒවාට අදාළ checks සහ receipts ස්වාධීනව පරීක්ෂා කරන්න. සම්පූර්ණ observer හි static commands `config/quality/release-green-static-profile.json` තුළ ප්රකාශ කර ඇත; එයට `audit:deps`, mutation-test selection සහ translation checks ඇතුළත් වේ. Loader එක npm commands `package.json` සහ modeled CI/Quality declarations සමඟ වලංගු කරයි; shell tokens arguments ලෙස ක්රියාත්මක කිරීම වෙනුවට drift ප්රතික්ෂේප කරයි. අවශ්ය scanner SKIP/INCOMPLETE output මගින් PASS ස්ථාපිත කළ නොහැක. Profile එක එහි external exclusions සටහන් කරන අතර hosted coverage, test matrices, package හෝ deployment evidence වෙනුවට භාවිත කළ නොහැක. පහත prose inventory එක reference එකක් පමණක් වන අතර, gate එකක් සැබවින්ම ක්රියාත්මක වූ බවට සාක්ෂියක් නොවේ.

Scripts `scripts/check/` (policy gates) සහ `scripts/quality/` (ratchet engine) යටතේ පවතී. CI හි source of truth එක `.github/workflows/ci.yml` වේ.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` මඟින් main/release PR, `main` වෙත push කිරීම්, dispatch සහ merge groups සඳහා CI සම්පූර්ණ කරයි. PR සඳහා path-filtered වේගවත් පරීක්ෂණ භාවිත වේ. ස්ථිරව අක්රිය කර තිබූ අනුපිටපත් build එක ඉවත් කර ඇත; සැබෑ build/package/boot පරීක්ෂණ CI තුළ දිගටම පවතී.
Unit suite සහ vitest ධාවනය වන්නේ CI තුළ පමණි (`Unit Tests (N/16)` සහ `Vitest`).

| කාර්යය                                           | විෂය පථය                                                                                                                    | අවහිර කරයි         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PR; API docs යොමු සහ docs-all                                                                                     | ඔව්                |
| `Fast Quality Gates`                             | Code PR; කිසිදු ci.yml කාර්යයක් ධාවනය නොකරන static පරීක්ෂණ, නව-code ratchet, TS7 ratchet, අමතක වූ sibling test (උපදේශාත්මක) | ඔව්                |
| `Impacted unit tests (TIA shadow)`               | Code PR; #8084 සඳහා සාක්ෂි ලෙස, වෙනස්කමෙන් බලපෑමට ලක්වන unit test (`Gate / Quality` වෙතින් පිටත)                            | නැත                |
| `Merge integrity (changelog + generated skills)` | Draft නොවන PR; changelog සහ ජනනය කළ skill සමමුහුර්තකරණය                                                                     | ඔව්, fork ද ඇතුළුව |

#### අමතක වූ sibling test වාර්තාව

`npm run check:forgotten-sibling-tests` යනු `Fast Quality Gates` හි උපදේශාත්මක පියවරක් ලෙස ධාවනය වන අතර test-impact සිතියම පිටුපස ඇති import resolver එක නැවත භාවිත කරයි.
වෙනස් කළ සෑම production module එකක් සඳහාම, candidate test එක pull-request diff එකේ නොමැති විට එය නියත
`changed module/symbol -> static consumer -> candidate sibling test` දාම වාර්තා කරයි. අවහිර කිරීමේ rollout එකකට පෙර calibration සඳහා Markdown සාරාංශය සහ JSON ප්රතිඵලය
`forgotten-sibling-tests` workflow artifact එක ලෙස රඳවා තබා ගනී.

Barrel re-export සහ dynamic import යනු resolution diagnostic පමණි; ඒවා කිසිවිටෙක
අවහිර කරන සොයාගැනීමක් නිර්මාණය නොකරයි. සමාලෝචනය කළ exception
`config/quality/forgotten-sibling-allowlist.json` තුළ පවතී. සෑම entry එකකම consumer සහ candidate
test නම් කළ යුතු අතර, නිශ්චිත හේතුවක් ලබා දී GitHub issue එකකට හෝ pull request එකකට සබැඳියක් එක් කළ යුතුය. වැරදි ආකෘතියෙන් ඇති entry
අසාර්ථක ලෙස සලකනු ලැබේ. මකා දැමූ candidate test එකක් හෝ `.skip`/`.todo` එක් කරන diff එකක් exception මඟින් යටපත් කළ නොහැක;
assertion දුර්වල කිරීම සහ වෙනත් masking ක්රියා ස්වාධීනව merge අවහිර කරන
`check:test-masking` gate එක යටතේම පවතී.

### කාර්යය: `lint`

`main` හෝ `release/**` වෙත පිළිගත් PR තුළ ඇති code වෙනස්කම් සඳහා ධාවනය වේ. අසාර්ථක වුවහොත් merge කිරීම අවහිර කරයි.

| ස්ක්රිප්ට් (`npm run ...`)        | වලංගු කරන්නේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | අවහිර කිරීම                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js අනුවාදය සහාය දක්වන පරාසය තුළ තිබේද යන්න                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ඔව්                                        |
| `check:cycles`                    | `src/` + `open-sse/` සියල්ල හරහා චක්රීය ආයාත කිරීම් (AST-පාදක, tsconfig `paths` විසඳා ඇත). කිසියම් චක්රයක් පවතින සෑම අවස්ථාවකම Bare මඟින් 1 ලෙස පිටවේ ( #15281 සිට fail-closed) සහ SCCs ලැයිස්තුගත කරයි. CI ක්රියාත්මක කරන්නේ `check:cycles:ratchet` වන අතර, එය `quality-baseline.json` හි `metrics.cycles` සීමාව ඉක්මවන විට අවහිර කරයි — දැනට 14කි, `direction: down` බැවින් එය අඩු විය හැක්කේ පමණි (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | ඔව් (ratchet)                              |
| `check:boundary`                  | `open-sse → src` සම්බන්ධතාව: එන්ජිමෙන් යෙදුමට සිදුවන අනන්ය ගොනුවෙන්-ගොනුවට ආයාත කිරීම් (`scripts/quality/measure-boundary.mjs`; edge ලැයිස්තුව v4 core/module-split ප්රතිසංස්කරණ backlog එක වේ). Bare යනු උපදේශාත්මක වාර්තාවකි (`quality:boundary` හා සමාන). CI ක්රියාත්මක කරන්නේ `check:boundary:ratchet` වන අතර, එය `quality-baseline.json` හි `metrics.boundaryOpenSseToSrc` සීමාව ඉක්මවන විට අවහිර කරයි — මිනුම්ගත කළ 771 මත ආරම්භ කර ඇත, `direction: down`; `--update` මඟින් එය අඩු කළ හැක්කේ පමණි; `quality.yml` හි fast-gates ratchet loop එකෙහිද ඇතුළත් වන මෙය, PR සඳහා base-සාපේක්ෂ වේ (`--base-ref`, පහත බලන්න)                                                                                                                                                                                                                                                                                                                                                                                                 | ඔව් (ratchet)                              |
| `check:route-validation:t06`      | සියලු මාර්ගවල Zod schemas තිබීම (Tier 6 ප්රතිපත්තිය)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ඔව්                                        |
| `check:any-budget:t11`            | `@ts-expect-error // any` ගණන අයවැය ඉක්මවා නොයයි (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ඔව්                                        |
| `check:provider-consistency`      | `providers.ts` හි සෑම provider එකකටම `providerRegistry.ts` හි ගැළපෙන ප්රවේශයක් ඇත (සහ allowlist තුළ, එහි ප්රතිවිරුද්ධයද එසේම වේ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ඔව්                                        |
| `check:model-lifecycle`           | අතින් නඩත්තු කරන routing වගු තුන, check-in කර ඇති lifecycle snapshot (#11503) සමඟ අනුකූලව පවතී: `FITNESS_TABLE` (`taskFitness.ts`) විසින් `REGISTRY` හට route කළ හැකි, විශ්රාම ගත් කිසිදු id එකකට ලකුණු නොදේ; සෑම `BUILT_IN_ALIASES` ඉලක්කයක්ම `REGISTRY` තුළ තිබෙන අතර විශ්රාම ගත් id snapshot එකේ නොමැත; `REGISTRY` තුළ තවමත් තිබෙන සෑම විශ්රාම ගත් id එකක්ම forward කරනු ලැබේ හෝ `allowedRetiredInCatalog` හි ලැයිස්තුගත කර ඇත; තවද කිසිදු `DEFAULT_DEGRADATION_MAP` මූලාශ්රයක් හෝ ඉලක්කයක් එම snapshot එකේ විශ්රාම ගත් එකක් ලෙස නොපෙන්වයි. මෙයින් model එකක් දැනට සජීවී upstream එකක් මඟින් සේවය සපයන්නේද යන්න සනාථ නොවේ. Offline — `config/quality/model-lifecycle.json` සමඟ සංසන්දනය කරයි; එය අතින් `npm run quality:refresh-model-lifecycle` මඟින් යාවත්කාලීන කරනු ලැබේ (ජාලය අවශ්යය; CI වෙත සම්බන්ධ කර නැත). `allowedRetiredInCatalog` යනු අඩුකරගෙන යන ratchet එකකි: tracking issue එකක් සමඟ පමණක් ප්රවේශයක් එක් කරන්න.                                                                                           | ඔව්                                        |
| `check:fetch-targets`             | client-side `src/` තුළ ඇති සෑම `fetch("/api/...")` එකක්ම සැබෑ `route.ts` එකකට resolve වේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ඔව්                                        |
| `check:deps`                      | repo එක පුරා ඇති සෑම `package.json` එකකම `npm install` කළ හැකි සියලු deps `dependency-allowlist.json` තුළ ඇත; pin නොකළ හෝ slopsquatted packages අලුතින් එක් කළ විට flag කරනු ලැබේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ඔව්                                        |
| `audit:deps`                      | ස්වාධීන lockfile පහම (root, Electron, OpenCode plugins v1/v2 සහ provider) සඳහා npm audit සිදු කරයි. එම roots වල `package.json` හෝ `package-lock.json` වෙනස් කරන pull request එකක් සහ සෑම non-PR run එකක්ම (nightly Release-Green මඟින් base-red විවෘත කරයි) High සහ critical උපදේශන හේතුවෙන් අවහිර වේ; අනෙකුත් pull requests සඳහා අනතුරු ඇඟවීමක් ලැබේ. `config/quality/dependency-audit-exceptions.json` හි සමාලෝචනය කර කල් ඉකුත්වන exceptions (`check:vuln-ratchet` සමඟ බෙදාගනී) මඟින් dev-only package එකක ලැයිස්තුගත කර ඇති, critical නොවන උපදේශන ආවරණය කළ හැක; පහත “Dependency advisory exceptions” බලන්න. අස්ථානගත හෝ අසාර්ථක audits INCOMPLETE ලෙස සලකා අවහිර කරනු ලැබේ. එක් එක් scope එකට අදාළ lock hashes සහ reports රඳවා තබා ගනී.                                                                                                                                                                                                                                                                                | ඔව්                                        |
| `check:lockfile`                  | `package-lock.json` අඛණ්ඩතාව — https registry, integrity hashes, host overrides නොමැති වීම                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Yes                                        |
| `check:licenses`                  | නිෂ්පාදන dependencies සඳහා SPDX බලපත්ර allowlist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Yes                                        |
| `check:tracked-artifacts`         | build artifacts / commit කළ `node_modules` symlinks නොමැත (husky pre-commit තුළද ධාවනය වේ; pre-push හිතාමතාම සැහැල්ලුය — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes                                        |
| `check:ai-attribution`            | PR commits, title හෝ body තුළ AI/bot `Co-Authored-By` trailer හෝ AI-generation footer නොමැත — Hard Rule #16 (`quality.yml` fast-gates loop තුළ PR→`release/**` සඳහා ඇත — event payload කියවයි, PR නොවන අවස්ථාවල no-op වේ — සහ PR→`main` සඳහා `ci.yml` lint හි PR-only step එකක්; husky `commit-msg` hook එකද; මානව සම-කර්තෘවරුන්ට අවසර ඇත; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:vitest-exclusions`         | සෑම Vitest exclusion එකක්ම tracking issue එකක් නම් කළ යුතු අතර `config/quality/vitest-exclusions.json` හි දිස් විය යුතුය (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Yes                                        |
| `check:file-size`                 | Source files (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` සීමාව තුළද, test files (`*.test.ts(x)`) `testCap` සීමාව තුළද පවතී; `file-size-baseline.json` තුළ (`frozen` / `testFrozen`) freeze කර ඇති files, වාර්තා කර ඇති ප්රමාණය ඉක්මවා විශාල නොවිය යුතුය                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Yes                                        |
| `check:error-helper`              | executors/handlers හි දෝෂ ප්රතිචාර `buildErrorBody()` / `sanitizeErrorMessage()` භාවිතා කරයි (දැඩි නියමය #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ඔව්                                        |
| `check:migration-numbering`       | Migration ගොනු නාම: පැරණි `001`–`241` මාලාව ස්ථාවර කර ඇති අතර නව ගොනු `YYYYMMDDHHMMSS_<description>.sql` වේ. PR මූලය සමඟ සංසන්දනය කරමින්, ඉවත් කළ migration එකක්, ගැළපුම් ඇතුළත් කිරීමකින් තොරව නැවත නම් කළ migration එකක්, සහ අවසාන schema එක commute නොවන අනුපිළිවෙළින් පිටත හෝ සංස්කරණය කළ migration එකක් ප්රතික්ෂේප කරයි. Commit එකක් `src/lib/db/migrations/` යටතේ ගොනුවක් stage කරන විට husky pre-commit hook තුළද මෙය ක්රියාත්මක වේ (නාම, අනුපිටපත් සහ ස්ථාවර මාලාව පමණි; මූලය සමඟ සංසන්දනය CI තුළ පවතී — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:public-creds`              | `publicCreds.ts` පිටත සෘජු OAuth `client_id`/`client_secret` හෝ Firebase Web යතුරු නොමැත (දැඩි නියමය #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ඔව්                                        |
| `check:db-rules`                  | `src/lib/db/` මොඩියුලවලින් පිටත raw SQL නොමැත; `localDb.ts` වෙතින් barrel-imports නොමැත (දැඩි නියමයන් #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ඔව්                                        |
| `check:known-symbols`             | ඒවායේ dispatch tables තුළ ලියාපදිංචි කර ඇති Provider executors, routing strategies සහ translators තැටියේ ඇති ගොනු සමඟ ගැළපේ — අනාථ හෝ ප්රකාශ නොකළ symbols නොමැත                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ඔව්                                        |
| `check:route-guard-membership`    | child process එකක් ආරම්භ කරන සෑම route එකක්ම `isLocalOnlyPath()` මගින් වර්ගීකරණය කර ඇත (දැඩි නියමයන් #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ඔව්                                        |
| `check:test-discovery`            | ගබඩාවේ ඇති සෑම `*.test.ts` / `*.spec.ts` ගොනුවක්ම අවම වශයෙන් එක් test runner එකකින් එකතු කරනු ලැබේ (ratchet: `test-discovery-baseline.json` හි orphan ලැයිස්තුව අඩු විය හැක්කේ පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ඔව්                                        |
| `check:test-tla-order`            | `tests/unit` යටතේ ඇති කිසිදු `node:test` ගොනුවක් test එකක් ලියාපදිංචි කර, top-level `await` එකකට ළඟා වී, ඉන්පසු තවත් test ලියාපදිංචි නොකරයි (#18045; ratchet: `test-tla-order-allowlist.json` අඩු විය හැක්කේ පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ඔව්                                        |
| `check:agent-skills-sync`         | ජනනය කළ agent-skills artifacts ඒවායේ මූලාශ්ර catalog එකට ගැළපේ (drift නොමැත). Release mode එක සෑම skill එකක්ම පරීක්ෂා කරයි; feature PR එකක් (`pr` mode) පරීක්ෂා කරන්නේ එය ජනනය කළ පෙළ සංස්කරණය කරන skills පමණි — [ජනනය කළ ගොනු සහ ව්යුත්පන්න baselines](#generated-files-and-derived-baselines-written-at-release) බලන්න                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:provider-asset-provenance` | Provider logos/assets සඳහා වාර්තා කළ provenance entry එකක් ඇත                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `lint:json`                       | JSON config ගොනු parse වී repo lint නීති සපුරාලයි                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | දෝෂ රහිත TypeScript compilation (අවවාදාත්මක warnings පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ඔව්                                        |
| `typecheck:noimplicit:core`       | දැඩි `noImplicitAny` — අනාගතය ඉලක්ක කරගත්; පෙර සිට පවතින බොහෝ call site සඳහා තවමත් annotations අවශ්ය වේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **උපදේශාත්මක** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` `src/app/(dashboard)/**` වෙත සීමා කර ඇත (#7033) — `typecheck:core` හි තෝරාගත් ගොනු 27ක allowlist එකට කිසිදු dashboard TSX ගොනුවක් ඇතුළත් නොවන අතර, `next build` ද කිසිවිටෙක එය type-check නොකරයි (`next.config.mjs` හි `ignoreBuildErrors: true` සකසා ඇත). එබැවින් එහි orphaned-identifier regression (#6625/#6909) CI වෙත නොපෙනී පැවතුණි. එක් එක් ගොනුව/TS කේතය සඳහා ස්ථිර කළ ගණන් baseline එකකට (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` හි ඇති stale-enforcement රටාවට සමාන) වෙනස්කම් සසඳයි — baseline කළ ගණන ඉක්මවන **නව** දෝෂ පමණක් gate එක අසමත් කරයි; පෙර සිට පැවති දෝෂයක් නිවැරදි කළ විට `--update` සමඟ ratchet down කරන්න.                                                                                                                                                                                                                                                                                                                                               | ඔව්                                        |
| `check:build-typecheck`           | `tsconfig.build.json` හරහා සම්පූර්ණ යෙදුමේ production type check එකක් සිදු කරයි (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`); එය `typecheck:core` හි ගොනු 27ක allowlist එක සහ dashboard gate එක ආවරණය නොකරන surface එකයි. `config/quality/build-typecheck-baseline.json` සමඟ වෙනස්කම් සසඳයි; එක් ගොනුවකට සහ code එකකට අදාළ නව හෝ වැඩි වූ ගණනක් අසමත් කරයි, අඩු වූ ගණනක් ඔබට ratchet කිරීමට දන්වයි. ධාවනය තුළ නව හෝ වැඩි වූ යුගලයක් තිබේ නම් `--force-regressions` ලබා දෙන තුරු `--update` ප්රතික්ෂේප කරයි. එසේම, අලුතින් නිශ්ශබ්ද කළ ගොනුවක් තිබේ නම් `--force-nocheck` ලබා දෙන තුරු එය ප්රතික්ෂේප කරයි. එබැවින් green ලබා ගැනීම සඳහා baseline එක පුළුල් කිරීම සහ ස්ථිර silence එකක් ලබා දීම යනු හිතාමතා සිදු කළ යුතු වෙන් වූ ක්රියා දෙකකි. හිස් `--force` ප්රතික්ෂේප කරයි. තවද `@ts-nocheck` භාවිත කරන ගොනුවක් කිසිදු diagnostic එකක් වාර්තා නොකරන බැවින්, එසේ නොමැති නම් සෑම gate එකකටම නොපෙනී යන එම තත්ත්වය සඳහා build scope එක `config/quality/ts-nocheck-baseline.json` සමඟ පරීක්ෂා කරයි. | ඔව්                                        |

#### Typecheck වැඩසටහන් දෙක වෙනස් ආකාරයෙන් පිළිතුරු සපයයි

`typecheck:core` සහ `check:build-typecheck` විවිධ විකල්ප යටතේ විවිධ
වැඩසටහන් compile කරන අතර, එකම ගොනුවක් එකක දෝෂ රහිතව සහ අනෙකෙහි දෝෂවලින්
පිරී තිබිය හැක.

`tsconfig.build.json` හි `"strict": false` සකසා ඇති බැවින් `noImplicitAny` අක්රියයි. Core
config එක දැඩි විකල්ප සහිතව තෝරාගත් ගොනු 27ක allowlist එකක් compile කර එක් එක්
entry එකේ import graph එක අනුගමනය කරයි. එබැවින් build program එකෙහි කිසිවිටෙක
නොපෙන්වන ගොනු පවා එහිදී පරීක්ෂා කෙරේ.

ගොනුවක් typed ද යන්න තීරණය කිරීමේදී මෙම ප්රතිඵලය වැදගත් වේ: **`check:build-typecheck` යටතේ
diagnostic ශුන්ය වීම යනු ශුන්ය දෝෂ යන්න නොවේ**. ගොනු 26කින් `@ts-nocheck` ඉවත්
කිරීමෙන් 23ක් build program එකෙහි දෝෂ රහිත බව පෙන්වූ අතර, ඒවායින් දහසයක් strict
program එකෙහි implicit-any දෝෂ 120ක් පමණ මතු කළේය. ගොනුවක් clean යැයි
පැවසීමට පෙර දෙකම පරීක්ෂා කරන්න.

### Job: `quality-gate`

`lint` පසු ධාවනය වේ (එය lint job හි ESLint වාර්තාව කියවයි), unit shard සහ
`test-coverage` සමඟ සමාන්තරව ක්රියා කරයි: එය coverage අවසන් වන තෙක් රැඳී
නොසිටී. අසමත් වුවහොත් merge අවහිර කරයි.

| Script                       | වලංගු කරන්නේ                                                                                                                                                           | අවහිර කිරීම               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | `quality-metrics.json` නිකුත් කරයි (lint කාර්යයේ වාර්තාවෙන් ESLint අනතුරු ඇඟවීම්/දෝෂ ගණන්, OpenAPI සහ i18n UI ආවරණය; මෙම කාර්යයේ coverage වාර්තාවක් නොමැත)             | ඔව් (ratchet හි upstream) |
| `quality:ratchet`            | `quality-baseline.json` හි `coverage.*` හැර සෑම metric එකක්ම regression වී නොමැත (`--allow-missing --except coverage.`; ESLint අනතුරු ඇඟවීම් ≤ baseline)               | ඔව්                       |
| `check:duplication`          | කේත පුනරාවර්තනය (jscpd@4) `quality-baseline.json` හි baseline එක ඉක්මවා නොයයි                                                                                          | ඔව්                       |
| `check:complexity`           | ගොනු-මට්ටමේ cyclomatic complexity සීමාව ඉක්මවා නොයයි (core ESLint `complexity` + `max-lines-per-function`)                                                             | ඔව්                       |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — වෙනම ESLint pass එකක්; CI මඟින් දෙකම එකම `check:complexity-ratchets` පියවර ලෙස ඒකාබද්ධව ධාවනය කරයි            | ඔව්                       |
| `check:dead-code`            | භාවිත නොකරන exports / files සඳහා වන ratchet (knip) baseline සමඟ සසඳන විට regression නොපෙන්වයි                                                                          | ඔව්                       |
| `check:compression-budget`   | Compression benchmark budget — එක් එක් engine සඳහා token-savings floors regression නොපෙන්විය යුතුය                                                                     | ඔව්                       |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) regression නොපෙන්වයි; බොහෝ දුරට `typecheck:noimplicit:core` ආවරණය කරයි                                                         | ඔව්                       |
| `check:codeql-ratchet`       | විවෘත CodeQL alert ගණන regression නොපෙන්වයි (`gh api` හරහා කියවයි; token නොමැති විට graceful-skip) — refresh cadence සහ manual trigger සඳහා පහත "CodeQL ratchet" බලන්න | ඔව්                       |
| `check:type-scale-ratchet`   | Kit type scale: 12 px ට අඩු sizes සහ `font-bold` `src/` තුළ පමණක් අඩු විය යුතුය (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook තුළද ඇත               | ඔව්                       |

#### coverage ratchet එක `test-coverage` තුළ ධාවනය වේ

`quality-baseline.json` හි `coverage.*` metrics `quality-gate` තුළ විනිශ්චය නොකෙරේ. `test-coverage` කාර්යය ("Coverage") ඒවාම විනිශ්චය කරන්නේ ඒකාබද්ධ වාර්තාව (`coverage/coverage-summary.json`) ගොඩනඟන පියවරට වහාම පසුවය:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` මඟින් නම prefix එකෙන් ආරම්භ වන metrics තබා ගන්නා අතර, `--except <prefix>`
  මඟින් අනෙකුත් සෑම metric එකක්ම තබා ගනී (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  සමඟ collector coverage summary එක පමණක් කියවයි: ESLint walk එකක් හෝ lint
  artifact එකක් නොමැත. එබැවින් `test-coverage` `lint` මත රඳා නොපවතී.
- `test-coverage` තුළ ධාවනය strict වේ: එහි `--allow-missing` නොමැති බැවින්, වාර්තාවේ නොමැති baseline හි
  `coverage.*` metric එකක් තිබේ නම් කාර්යය අසමත් වේ. කිසිදු baseline metric එකක් තෝරා නොගන්නා filter එකක්
  (prefix එකේ typo එකක්) metrics ශුන්යයක් සමඟ pass වීම වෙනුවට 2 න් පිටවේ.
- baseline හි සෑම metric එකක්ම jobs දෙකෙන් හරියටම එකකින් විනිශ්චය කෙරේ;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline එක සහ `ci.yml` කියවා
  slices දෙක overlap වන්නේද metric එකක් ඉවත් වී තිබේද යන්න පරීක්ෂා කර අසමත් වේ.

මෙම split එකට හේතුව: `quality-gate` මීට පෙර coverage summary එක කියවීම සඳහා පමණක්
`test-coverage` අවසන් වන තෙක් බලා සිටි අතර, එමඟින් මුළු job එකම CI critical path හි අවසානයට ගියේය. එහි `--allow-missing`
මඟින් coverage වාර්තාවක් නොමැති වීම skipped coverage ratchet එකක් බවට පත් කළේය. දැන් deterministic ratchets
unit shards හෝ coverage job වෙත සිදුවන ඕනෑම දෙයක් නොසලකා ධාවනය වේ. Coverage regression එකක්
`test-coverage` job එක ("Coverage" check) අසමත් කරයි; තවදුරටත් "Quality Ratchet" නොවේ.

#### Unit coverage: shard එකකට ඒකාබද්ධ කර ඇත

සෑම `test-unit` shard එකක්ම තමන්ගේම raw V8 coverage fold කරන අතර, `test-coverage` තීරණය කරන වාර්තාවට
ප්රතිඵල 16 ඒකාබද්ධ කරයි. සෑම event එකකදීම (pull request එකක්, push එකක්, omni-queue
candidate එකක්, `merge_group`, dispatch එකක්):

- සෑම shard එකක්ම raw V8 coverage සමඟ suite එක ධාවනය කර, එය seal කරයි (`prepare-v8-coverage.mjs pack`),
  sealed artifact එක partial aggregate එකකට fold කරයි (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification සහ fold සඳහා `prepare` භාවිත කරන ක්රමය සමඟ) සහ එය
  `coverage-partial-<attempt>-<shard>` ලෙස upload කරයි. Partial එකට එය fold කළ sealed raw manifest එක
  (`pack-manifest.json`, byte for byte) ඇතුළත් වේ. සාර්ථක shard එකක් වෙනත් කිසිවක් upload නොකරයි; අසාර්ථක
  shard එකක් තවමත් තම raw files `failed-unit-coverage-<attempt>-<shard>` ලෙස upload කරයි;
- `test-coverage` සෑම shard එකකටම producer එක `select-v8-coverage.mjs <receipt> 16
partial` මඟින් තෝරා ගනී (එම shard හි නවතම attempt එක, සාර්ථක එක, එහි packaging, merge සහ upload
  පියවර අවසන් කර ඇති එක: raw artifacts අනුගමනය කළ නියමය, එහිම receipt policy
  `v8-shard-partial-provenance-v1` යටතේ), එම partials 16 artifact id මඟින් download කර, ඒවා
  fold කරයි (`prepare-v8-coverage.mjs combine`) සහ ඉහත thresholds සහ
  coverage ratchet සමඟ c8 වාර්තාව render කරයි.

එය අසමත් වූ විට ආරක්ෂිතව නතර වේ. partial එකක් නොමැති නම්, වෙනත් උත්සාහයකට, ධාවනයකට හෝ candidate එකකට අයත් නම්, වෙනස් කර තිබේ නම් (එහි packed හෝ raw hash එක), partial එකක නාමය යටතේ raw artifact එකක් නම්, receipt එක තෝරාගත් එකක් නොවේ නම්, අනෙක් ඒවාට වඩා වෙනස් checkout root එකක් යටතේ merge කර තිබේ නම්, හෝ එය රැගෙන යන sealed manifest එකේ සඳහන් ඒවාට වඩා වෙනත් raw inputs, bytes හෝ candidate sources සඳහන් කරන්නේ නම්, `combine` මඟින් c8 ධාවනය වීමට පෙර job එක නතර කරයි. `prepare` සහ `merge-shard` මඟින් raw artifact එකක නාමය යටතේ ඇති partial එකක් ප්රතික්ෂේප කරන අතර, අපේක්ෂිත සෑම shard එකක්ම instrumented coverage රැගෙන ආ යුතුය. sealed manifest එකට එරෙහි පරීක්ෂාව declarative එකකි: එය partial එක සහ එය රැගෙන යන manifest එක එකිනෙකට එකඟ බව ඔප්පු කරයි; partial එක එම raw files වලින්ම fold කර ඇති බව ඔප්පු නොකරයි. එබැවින්, matching manifest එකක් සමඟ නැවත forge කර sealed කළ partial එකක්, පෙර forge කළ raw artifact එකක් සමත් වූ ආකාරයටම සමත් වේ. `tests/unit/build/v8-shard-partials.test.mjs` සහ `tests/unit/build/v8-partial-selection.test.mjs` මඟින් මෙම ප්රතික්ෂේප කිරීම් ස්ථිර කරයි;
`tests/unit/build/ci-coverage-per-shard.test.mjs` මඟින් workflow එක ස්ථිර කර එහි පියවර end to end ධාවනය කරයි.

සැබෑ ධාවනයන්හි (46251359087 සහ 46277472990) මැනූ විට: partial එකක් 25–29 MB පමණ වන අතර, shard එකේ raw artifact එක 2.6–2.8 GB විය. shard එකක් තත්පර 40–70 කින් වැඩි කාලයක් ගනී: `merge-shard` සඳහා තත්පර 55–90 ක් ගත වන අතර, එය ප්රතිස්ථාපනය කළ raw upload සඳහා තත්පර 15–26 ක් ගත විය. merge එක ඇතුළත් කර මැනූ මන්දගාමීම shard එකට මිනිත්තු 27.8 ක් ගත විය; එය (සෑම event එකකදීම) `test-unit` හි මිනිත්තු 35 සීමාවට වඩා මිනිත්තු 7 කින් පමණ අඩුය. merge step එකට ceiling දෙකක් ඇත, එබැවින් merge එක hang වුවහොත් step එක අසමත් වන අතර shard එක තවමත් එහි raw files තබා ගනී: command එක job එකේ shell එක තුළ `timeout --kill-after=30s 300` යටතේ ධාවනය වන අතර, step එකේ මිනිත්තු 6 ක `timeout-minutes` අගය runner agent හි backstop එක ලෙස පවතී. shard 3 of candidate b156 hang වූ විට (job 142010779551, මිනිත්තු 30කට පසුව job සීමාවේදී අවලංගු කරන ලදී) agent හි ceiling එක පමණක් ක්රියාත්මක නොවීය. එහි heap එක V8 isolate එකකට 2048 MB කි: main thread එක සහ verification threads 4 ක් දක්වා runner හි 16 GB තුළ පවතී; එහිදී 8192 MB බැගින් ලබා දීමෙන් 40 GB ක් අවශ්ය විය. කාලය `test-coverage` තුළ නැවත ලබා ගනී: එය තවදුරටත් raw artifacts download නොකරයි (තත්පර 126–259; 21.8 GB වෙනුවට partials 211 MB), තවදුරටත් runner disk එක මුලින් නිදහස් නොකරයි (තත්පර 52–147; එම step එක ධාවනය වීමට පෙර hosted runner එකක 87 GB ක් නිදහස්ව තිබිණි), සහ තවදුරටත් raw fold ධාවනය නොකරයි. එම raw fold නිසා Merge + report + gate සඳහා තත්පර 711–764 ක් ගත වූ අතර, `combine` සඳහා තත්පර 26–29 ක් පමණක් ගත විය.

**සංඛ්යාවල එක් වෙනසක්.** Per-shard fold එක, සෑම function එකකම සෑම offset එකකදීම execution count සම්බන්ධයෙන් සෑම raw input එකකම full fold එකට එකඟ වේ (එම ධාවනයේ functions 87,079 ක් සංසන්දනය කළ අතර, වෙනස් count එකක් තිබුණේ එකකවත් නොවේ). statements, lines සහ functions සම්බන්ධයෙන්ද එය එසේම වන අතර ඒවා සම්පූර්ණයෙන්ම එකිනෙකට සමාන විය. නමුත් යාබද ranges nested වන ආකාරය සම්බන්ධයෙන් එය එකඟ නොවේ: merge library එක සෑම පියවරකදීම සමාන count එකක් ඇති යාබද ranges එකට සම්බන්ධ කරයි, එබැවින් nesting එක රඳා පවතින්නේ samples එකිනෙක හමුවන අනුපිළිවෙළ මතය; c8 මඟින් එක් range එකකට එක් branch එකක් ගණනය කරයි. එම ධාවනයේදී per-shard fold එක covered branches 1,360 කින් වැඩිද, මුළු branches 1,359 කින් වැඩිද ගණනය කළේය: 84.86% අගය 84.93% (+0.07 point) බවට පත් විය. මෙය noise එකක් නොව, ක්රමයේ එක්වරක් සිදුවන මාරුවකි: full fold එකේ එකම inputs නැවත අනුපිළිවෙළගත කළ විට, raw files 159 ක sample එකක 10,838 කින් branch count එක උපරිම වශයෙන් 5 කින් පමණක් වෙනස් විය. Coverage ratchet එක මෙය නිසා වෙනස් නොවේ: `coverage.branches` (baseline 65.08, direction up) පහත වැටීමකදී පමණක් අසමත් වන අතර, `_policy.requireTighten` `false` (velocity phase) වන බැවින් `--require-tighten` උපදේශාත්මක පමණි. Baseline එක release එක මඟින් නැවත මනින අතර, මෙම වෙනස මඟින් කිසිවිටෙක මනිනු නොලැබේ.

**මාරුව තීරණය කළ ආකාරය.** මාරුව සිදුවන තුරු, per-shard merge එක pull requests මත full fold එකට අමතරව shadow ලෙස ධාවනය වූ අතර, `scripts/ci/compare-v8-coverage-shadow.mjs` මඟින් දෙක සංසන්දනය කරන ලදී (artifact `coverage-shadow-compare`, දින 14 ක් තබා ගන්නා ලදී). එහි `acceptable` සඳහා branch totals, මැනූ order noise සීමාව තුළ (reference හි 0.05%) පැවතීමද අවශ්ය විය. ඉහත nesting වෙනස නිර්මාණාත්මකවම එම සීමාව ඉක්මවන බැවින්, මාරුවේ criterion එක `equivalent` වේ: එකම inputs, scripts, functions සහ source maps, සෑම offset එකකදීම එකම count එක, සහ statements, lines සහ functions සම්පූර්ණයෙන්ම සමාන වීම. Full fold එක
(`prepare`, කිසිදු kind එකක් නම් කර නොමැති විට `select-v8-coverage.mjs` තවමත් සපයන) සහ comparison එක local භාවිතය සඳහා පවතී: එකම sealed raw artifacts දෙආකාරයෙන්ම fold කර සංසන්දනය කරන්න.

**දන්නා සීමාව.** Partial එකක් transform evidence රැගෙන නොයන බැවින්, `combine` හට එක් shard එකක source එකක layout එක තවත් shard එකකට project කළ නොහැක: එය වෙනස් checkout roots යටතේ merge කළ partials මුලින්ම ප්රතික්ෂේප කරයි (`partial-checkout-roots-differ`). Hosted runners එකම path එකක් යටතේ checkout කරන බැවින්, එහි shards කිසිවිටෙක වෙනස් නොවේ. Pull request එකක test shards self-hosted slots වෙත යවන repository variable එක (2026-10-28 සිට අක්රියයි) ඒවා වෙනස් paths යටතේ ධාවනය කරයි: එය සක්රිය කළ විට, එවැනි සෑම pull request එකකම Coverage job එක partials එම evidence එක රැගෙන යන තුරු එම ප්රතික්ෂේප කිරීම සමඟ අසමත් වේ (`docs/ops/RUNNER_BOX.md`).

Execution counts වෙනස් කරන බව දන්නා එක් අවස්ථාවක් ඇත: block detail නොමැති, count එකක් රැගෙන යන function-level sample එකක්. V8 මඟින් block detail නොමැති functions වාර්තා කරන්නේ ඒවා කිසිවිටෙක ධාවනය නොවූ විට පමණක් වන අතර, සැබෑ function samples 171 දහසක count එකක් සහිත එකක්වත් හමු නොවීය; incremental merge එක එවැනි පළමු samples දෙකෙන් පළමුවැන්නෙහි count එක තබා ගනු ඇත, එබැවින් ප්රතිඵලය රඳා පවතින්නේ samples එකිනෙක හමුවන අනුපිළිවෙළ මතය.

### Job: `quality-extended`

Job-level `continue-on-error` නොමැති mixed job එකකි: `--ratchet` pass කරන step එකක් `quality-baseline.json` සමඟ සංසන්දනය කළ මිනුම්ගත regression එකක් ඇති විට job එක අසමත් කරයි. `check:circular-deps` සහ scanner install step එක පමණක් උපදේශාත්මක වේ (step-level `continue-on-error: true`). External scanners `gh release download` මඟින් install කරයි; gitleaks නොමැති විට `check:secrets` ස්වයංක්රීයව skip වේ (exit 0), නමුත් measurement එක නොමැති විට `check:vuln-ratchet`, `check:workflows` සහ `check:openapi-breaking` ආරක්ෂිතව අසමත් වේ.

| Script                   | Validates                                                                                                                                                                                                                  | Blocking                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `check:circular-deps`    | චක්රීය පරායත්තතා නොමැත (dpdm)                                                                                                                                                                                              | **උපදේශාත්මක**                                             |
| `check:bundle-size`      | Bundle ප්රමාණය සීමාව ඉක්මවා නොයයි; මැනිය නොහැකි ප්රමාණයක් ද අසමත් වේ                                                                                                                                                       | **--ratchet සමඟ අවහිර කිරීම**                              |
| `check:secrets`          | රහස් පරිලෝකනය (gitleaks) — binary එක නොමැති නම් මඟ හරියි                                                                                                                                                                   | **--ratchet සමඟ අවහිර කිරීම**                              |
| `check:vuln-ratchet`     | පරායත්තතා අවදානම් (osv-scanner) පිරිහෙන්නේ නැත — මිනුම් කර නොමැති නම් `--ratchet` මගින් INCOMPLETE ලෙස අසමත් වේ (පිටවීමේ කේතය 2)                                                                                           | **--ratchet සමඟ අවහිර කිරීම**                              |
| `check:workflows`        | Workflow lint (actionlint + zizmor); scanner නොමැතිවීම/බිඳී තිබීම, වලංගු නොවන වාර්තා හෝ ratchet මූලික තත්ත්වය නොමැතිවීම INCOMPLETE ලෙස අසමත් වේ. වලංගු සොයාගැනීම් තෝරාගත් strict/advisory/ratchet ප්රතිපත්තිය අනුගමනය කරයි | ක්රියාත්මක කිරීම අවශ්යයි; CI තුළ zizmor ratchet අවහිර කරයි |
| `check:openapi-breaking` | pin කර ඇති event commit වලට එරෙහි පොදු API ගිවිසුම (PR merge-base, push පෙර තත්ත්වය, merge-group base; scheduled/manual checkout සඳහා පළමු parent); අවශ්ය මිනුමක් අසාර්ථක වුවහොත් ආරක්ෂිතව අසමත් වේ                        | **--ratchet සමඟ අවහිර කිරීම**                              |

### Job: `docs-sync-strict`

`main` හෝ `release/**` වෙත ඇතුළත් කළ PR වල docs හෝ code වෙනස්කම් සඳහා ක්රියාත්මක වේ. අසමත් වුවහොත් merge කිරීම අවහිර කරයි.  
`quality.yml` හි `docs-gates` job එක ද එම වෙනස්කම් සඳහා `check:docs-all` ක්රියාත්මක කරයි.

| Script                         | Validates                                                                                                                                                      | Blocking                    |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | පහත sub-gate 6 අනුක්රමිකව ක්රියාත්මක කරන meta-gate එකකි                                                                                                        | ඔව්                         |
| ↳ `check:docs-sync`            | CHANGELOG සහ OpenAPI අනුවාද අනුකූලතාව, PR මගින් root එක සංස්කරණය කරන විට strict `llm.txt` mirror, සහ release mode තුළ සම්පූර්ණ mirror පරීක්ෂණ                  | ඔව්                         |
| ↳ `check:docs-counts`          | prose තුළ ඇති ගණන් (provider ගණන, migration ගණන ආදිය). Modes දෙකක් ඇත: feature PR සඳහා `pr`, අනෙක් අවස්ථාවල `release` — පහත "Derived values" බලන්න             | ඔව්                         |
| ↳ `check:env-doc-sync`         | `.env.example` හි ඇති සෑම env var එකක්ම docs වගුවක ලේඛනගත කර ඇති අතර, අනෙක් අතට ද එසේම වේ                                                                      | ඔව්                         |
| ↳ `check:deprecated-versions`  | OmniRoute වෙත පැහැදිලිව ආරෝපණය කර ඇති අනුවාද සලකුණු කරයි (3.6.x සහ ඊට පෙර). දින නොසලකා හරියි.                                                                  | `--strict` සමඟ පමණි         |
| ↳ `check:doc-links`            | docs තුළ ඇති අභ්යන්තර markdown සබැඳි සැබෑ ගොනු වෙත විසඳේ (`[text]`/`(path)` ආකාරය)                                                                             | ඔව්                         |
| ↳ `check:fabricated-docs`      | docs තුළ සඳහන් routes, env vars, CLI commands, hook names සහ file paths codebase එක තුළ පවතී. `--strict` හරහා hard gate එකකි; flag එක නොමැති විට soft-fail වේ. | CI තුළ `--strict` හරහා ඔව්) |
| `check:cli-i18n`               | CLI `t()` keys `bin/cli/locales/en.json` තුළ පවතී (modes දෙකේදීම); pt-BR / zh-CN / zh-TW සහ `en.json` අතර parity එක release mode තුළ පමණි                      | ඔව්                         |
| `check:openapi-coverage`       | OpenAPI spec එක සැබෑ routes සඳහා ratchet කර ඇති අවම මට්ටමටවත් ආවරණය සපයයි                                                                                      | ඔව්                         |
| `check:openapi-security-tiers` | `openapi.yaml` හි security tier annotations `routeGuard.ts` වර්ගීකරණ සමඟ අනුකූල වේ                                                                             | **උපදේශාත්මක**              |
| `check:openapi-routes`         | `openapi.yaml` හි ඇති සෑම path එකක්ම සැබෑ `route.ts` වෙත විසඳේ (hallucination-විරෝධී)                                                                          | ඔව්                         |
| `check:docs-symbols`           | `docs/**/*.md` හි ඇති සෑම `/api/...` යොමුවක්ම සැබෑ `route.ts` වෙත විසඳේ (hallucination-විරෝධී)                                                                 | ඔව්                         |
| `i18n translation drift`       | `.i18n-state.json` ට එරෙහි `docs/i18n/**` mirrors — PR වලදී උපදේශාත්මක (mirrors translation wave මගින් නැවත නැවුම් කරයි), push සහ nightly තුළ strict           | PR වලදී **උපදේශාත්මක**      |

#### Translation mirrors යනු ව්යුත්පන්න ගොනු වේ (PR mode එදිරිව release mode)

පරිවර්තන තරංගය (`docs/i18n-*` / `chore/i18n-*`, නියමිත
`i18n-mirror-refresh.yml` ද ඇතුළුව) සහ නිකුතු නැවුම් කිරීම පරිවර්තිත දර්පණ සහ `.i18n-state.json` නැවත ලියයි.
මූල `llm.txt` වෙනස් කරන විශේෂාංග PR ඒවායේ යාන්ත්රික පිටපත් ද commit කරයි. දර්පණ gate ඒවායේ මාදිලිය
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, ඉන්පසු Actions සිදුවීම යන මෙම අනුපිළිවෙළින්
`scripts/check/lib/gateMode.mjs` හරහා විසඳයි. දේශීය ධාවන පෙරනිමියෙන් `release` වේ.

- `check:docs-sync` සෑම පරීක්ෂාවක්ම release මාදිලියෙන් ධාවනය කරයි. PR මාදිලිය package.json/OpenAPI
  අනුවාද, මූල CHANGELOG ශීර්ෂ සහ superseded docs පරීක්ෂා කරයි. `config/quality/derived-paths/*.json` තුළ
  පරිවර්තන ලේඛකයෙකු ලෙස ප්රකාශිත head ශාඛාවක් දර්පණ පරීක්ෂා දෙකම දැඩිව ධාවනය කරයි. `llm.txt` හෝ එහි
  පිටපත් සංස්කරණය කරන PR එකක් දැඩි `llm.txt` පරීක්ෂාව ධාවනය කරයි, පරිවර්තිත CHANGELOG
  දර්පණ සංස්කරණය කරන PR එකක් දැඩි CHANGELOG පරීක්ෂාව ධාවනය කරයි. docs jobs දෙකම diff පදනම ලෙස
  Actions PR merge commit හි පළමු parent භාවිත කරයි. PR එකක් මූල `llm.txt` වෙනස් කරන විට,
  `node scripts/i18n/sync-llm-mirrors.mjs` ධාවනය කර එහි ප්රතිදානය මූල වෙනස සමඟ commit කරන්න. අනෙකුත්
  PR සඳහා, සෑම දර්පණයක්ම පවතින විට, එහි `---` වෙන්කාරකය තබාගෙන මූල body එක හෝ බොහෝ දර්පණ
  බෙදාගන්නා body එක රැගෙන යන විට, අනුකූලතා පරීක්ෂාව උරුම වූ `llm.txt` drift ඉවසයි.
- `check:pr-derived-paths` මූල `llm.txt` වෙනසක් සමඟ මෙම යාන්ත්රික පිටපත් ඉඩ දෙයි, commit කළ
  පිටපත් base අනුවාදවලින් copier ප්රතිදානයට, ඒවායේ locale headers ඇතුළුව, ගැළපෙන විටය. අනෙකුත්
  පරිවර්තන පවතින derived-family නීති අනුගමනය කරයි.
- pre-commit hook එක `check-docs-sync.mjs --mode=pr` ධාවනය කරයි, මන්ද සරල දේශීය ධාවනය
  release මාදිලියට පෙරනිමි වන අතර, base වෙතින් උරුම වූ පරණ දර්පණයක් පරිවර්තන තරංගය ධාවනය වන
  තෙක් සෑම පසුකාලීන commit එකක්ම අවහිර කරනු ඇත. Husky hook එකක් මඟින් ධාවනය කරන ඕනෑම
  mode-aware gate එකකටද එම නීතිය අදාළ වේ; hook එක `--mode=pr` යවන අතර release-mode ධාවන
  දැඩි තීන්දුව සපයයි.
- දර්පණ-අන්තර්ගත unit පරීක්ෂණ (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release මාදිලිය සෑම locale එකක්ම තහවුරු කරයි. PR මාදිලිය
  `.i18n-state.json` අනුව ඉංග්රීසි මූලාශ්රය සමඟ වර්තමාන වන දර්පණ පමණක් තහවුරු කරයි
  (සම්පූර්ණ-file hash එක හෝ පරීක්ෂණය pin කරන section හි සටහන් කළ section hash එක)
  සහ පරණ ඒවා හේතුවක් සමඟ මඟහරියි. `target_hash` provenance පරීක්ෂා දෙමාදිලියෙහිම
  සෑම locale එකක් සඳහාම ධාවනය වේ. freshness එක `## ` section අනුව වේ, unit `run-translation.mjs` hash කරයි;
  දිගු section එකක් (මෙම file හි gate inventory එක එහි අඩක් පමණ වේ) යනු එහි ඕනෑම සංස්කරණයක්
  එම දර්පණ පරණ කරවන බවයි, එබැවින් ඊළඟ තරංගය තෙක් ඒවායේ PR-mode assertions මඟහරියි. ඉංග්රීසි
  මූලාශ්රයේ තවදුරටත් නොමැති anchor එකක් සමස්ත-file සංසන්දනයට fallback වේ.
- `i18n translation drift` — PR මත උපදේශාත්මකය, push, nightly සහ release cut මත දැඩිය,
  එබැවින් පරණ දර්පණයකට release එකක ship වීමට නොහැක.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` ලෙසද export කර ඇති අතර `--dry-run` සමඟ)
මූලාශ්රය වෙනස් කරන PR එකේ `llm.txt` දර්පණ නැවත ලියයි. release refresh, පරිවර්තන තරංගය සහ
නියමිත `i18n-mirror-refresh.yml` ද එය ධාවනය කරයි. නියමිත refresh එක dry run එකකින් උරුම වූ drift
හඳුනාගෙන `check:docs-all` ට පෙර පිටපත් sync කරයි.

`docs/diagrams/` යටතේ ඇති README SVG දොළහ ජනනය කළ ඒවාය
(`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` මඟින් සියල්ල නැවත ජනනය කරයි).
සෑම එකකටම byte-compare unit පරීක්ෂාවක් ඇත
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`), එය release මාදිලියේ commit කළ
file එක පරණ වූ විට අසමත් වේ; PR එකකදී `check:generated-artifacts` මඟින් PR එක සංස්කරණය කරන SVG එක
තක්සේරු කරන අතර base හි drift release refresh වෙත ඉතිරි කරයි (බලන්න
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — සහ `check:docs-counts` `<text>` nodes වලින් canonical සංඛ්යා කියවයි — එම නිසා
outlining පියවර සෑම outlined string එකක්ම invisible `<text>` ලෙස file එක තුළ තබා ගනී. SVG
canonical-numbers පරීක්ෂාව `SVG_DIAGRAM_FILES` තුළ ලැයිස්තුගත files කියවයි
(`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, මෙන්ම `public/images/tier-flow-dark.svg` සහ `tier-flow-light.svg`;
free-forever, catalog-entry, recurring-pool සහ scoring-factors claims ද
`promise-pillars.svg`, `free-tier-budget.svg` සහ `strategies-grid.svg` කියවයි. මෙම
generators අඳින counts (provider total, MCP tools, routing strategies, free-forever providers, …)
literals වලින් නොව `scripts/docs/readmeFacts.mjs` හරහා facts snapshot
`docs/reference/derived-facts.json` වෙතින් පැමිණේ, එබැවින් ඕනෑම branch එකක diagram එකක් නැවත
ජනනය කිරීමෙන් commit කළ file එකම ප්රතිනිර්මාණය වේ. `free-tier-budget.svg` එහි rows එකම snapshot
(`code.freeTierBudget`, facts probe එක සටහන් කරන catalog summary) වෙතින් අඳියි, එබැවින්
`FREE_MODEL_BUDGETS` වෙනසක් CI රතු කිරීමට වඩා ඊළඟ refresh එකේ card එක වෙත ළඟා වේ.

### ව්යුත්පන්න අගයන්: `pr` සහ `release` gate modes

විශේෂාංග PR එකක් තම base හි තත්ත්වය මත රඳා පවතින value එකක් කිසිවිටෙක ලියන්නේ නැත: provider,
migration, MCP-tool සහ strategy counts, README SVG numbers, facts snapshot. එක් පියවරක් ඒවා
සියල්ල නැවත ගණනය කරයි; එය release එක සහ nightly derived-refresh PR මඟින්
`npm run release:refresh-derived` ලෙස ධාවනය කරයි. එබැවින් **releases අතර base එක live code එකට
පසුපසින් සිටීම සැලසුම්ගත දෙයකි**, සහ live code සමඟ tree එක සංසන්දනය කරන gate එකක් හෝ පරීක්ෂණයක්
sibling එකක් provider එකක් එක් කළ පසු සෑම PR එකකදීම රතු වනු ඇත. එබැවින් derived values
තීරණය කරන gates, `scripts/check/lib/gateMode.mjs` මඟින් (පළමු ගැළපීම ජය ගනී) විසඳන
මාදිලි දෙකෙන් එකක ධාවනය වේ:

1. විධාන පේළියේ `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` පරිසර විචල්යය (`pr` හෝ `release`);
3. GitHub Actions සිදුවීමෙන් ස්වයංක්රීයව: `release/v*` නොවන head එකක් සහිත `pull_request` එකක්,
   `merge_group` එකක්, හෝ `omni-queue/**` වෙත push කිරීමක් → `pr`; අනෙක් සියල්ල (push, schedule,
   dispatch, release PR එක `release/v* → main`, ඕනෑම දේශීය run එකක්) → `release`.

එක් එක් මාදිලියේදී `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) අසමත් වන්නේ කුමන අවස්ථාවලද:

| මාදිලිය   | අසමත් වන්නේ                                                                                                                                                                                                                                                                                                                                                                                                                | සජීවී දත්ත අවශ්යද |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `release` | ගස් ව්යුහයෙන් එකතු කළ facts සමඟ දැඩි සමානතාව පරීක්ෂා කරන සෑම check එකක්ම (gate එක සැමවිටම ක්රියා කළ ආකාරය): යල්පැනගිය count එකක්, version එකක්, coverage floor එකක් හෝ SVG අංකයක් යනු STRICT drift එකකි                                                                                                                                                                                                                    | ඔව්               |
| `pr`      | වෙනස මඟින් සිදු කළ දේ පමණක්, එම claim extractors භාවිතයෙන් PR base එකට සාපේක්ෂව diff කරයි: (1) එම check සහ file සඳහා base එකේ නොතිබූ managed value එකක් (එනම්, "PR edited a managed number — restore the line to the base text"); (2) base එකේ තිබූ නමුත් head එකෙන් නැති වූ required claim එකක්. facts අවශ්ය නොවන content invariants release mode හි මෙන් ක්රියාත්මක වේ; release-only checks ලැයිස්තුගත කර skip කරනු ලැබේ | නැත               |

Agent-instruction ගොනු කිසිදු derived count එකක් අඩංගු නොකරයි: `AGENTS.md`, `llm.txt` (සහ එහි
`docs/i18n/*/llm.txt` පිටපත්), bs `AGENTS.md` fork එක, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` සහ සෑම `skills/*/SKILL.md` ගොනුවක්ම
source එකට (උදාහරණයක් ලෙස `src/shared/constants/routingStrategies.ts` හි
`ROUTING_STRATEGY_VALUES`) සහ ඒ වෙනුවට `npm run facts` වෙත යොමු කරයි. "No derived counts (agent-instruction file …)" යන invariant එක
count එකක් එහි තිබේ නම් මාදිලි දෙකේදීම අසමත් වේ (providers, migrations, MCP tools සහ scopes,
routing strategies, scoring factors, mode packs), එබැවින් release refresh එකකට instruction file එකක්
නැවත ලිවීමට අවශ්ය නොවේ.

`pr` මාදිලියේදී writer branches හට managed values සංස්කරණය කළ හැක: `chore/derived-*` (රාත්රී refresh
PR එක), `release/v*`, සහ පරිවර්තන waves `docs/i18n-*` සහ `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`) නැවත විනිශ්චය නොකෙරේ: ඒවා gate එක විසින් එකින් එක දැනටමත් විනිශ්චය කළ PR එකතු කරයි.

Exit codes: `0` පිරිසිදු · `1` STRICT drift එකක් (හෝ `--strict` සමඟ soft drift එකක්) හෝ managed-value
උල්ලංඝනයක් · `2` infrastructure දෝෂයකි — code facts එකතු කළ නොහැකි විය (tsx probe එක අසමත් විය හෝ
කාලය ඉක්මවා ගියේය; timeout එක `OMNIROUTE_FACTS_TIMEOUT_MS` වන අතර පෙරනිමිය 600000 ms වේ) හෝ, CI තුළ,
PR diff base එක resolve කළ නොහැකි විය. Exit 2 කිසිවිටෙක documentation divergence එකක් නොවේ:
job එක නැවත ධාවනය කරන්න හෝ පරිසරය නිවැරදි කරන්න.

එක් එක් මාදිලිය ක්රියාත්මක වන ස්ථාන:

| ස්ථානය                                                                                     | මාදිලිය                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| විශේෂාංග PR — `ci.yml` job `docs-sync-strict`, `quality.yml` පියවර "Docs accuracy"         | `pr` (ස්වයංක්රීය); job එක මූලිකය `BASE_SHA` ලෙස ලබා දී `fetch-depth: 2` සමඟ checkout කරයි                                                                                                                                      |
| `merge_group`, `omni-queue/**` අපේක්ෂකයන්, merge train හි සම්පූර්ණ gate ලැයිස්තුව          | `pr`                                                                                                                                                                                                                           |
| Release PR (`release/v* → main`), pushes, නියමිත සහ manual runs                            | `release`                                                                                                                                                                                                                      |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                               | HARD අයිතම `OMNIROUTE_GATE_MODE=pr` සමඟ ක්රියාත්මක වේ ("මූලිකය බිඳ දැමුවේද?"); DRIFT අයිතමය `derived-refresh` `npm run release:refresh-derived -- --check` ක්රියාත්මක කරයි (strict view, කිසිවිටෙක base-red එකක් විවෘත නොකරයි) |
| Release (`/generate-release` අදියර 0a සහ 1; skill wiring වෙනම owner-approved වෙනසකි)       | `npm run release:refresh-derived` මගින් derived ගොනු ලියයි; release PR හිම checks පසුව `release` මාදිලියේ ක්රියාත්මක වේ                                                                                                        |
| `nightly-derived-refresh.yml` (දිනපතා, ඉහළම `release/vX.Y.Z`, release-freeze යටතේ skip වේ) | `npm run release:refresh-derived -- --profile=nightly`; වෙනසක් තිබේ නම් `chore/derived-refresh` වෙතින් ONE PR එකක් විවෘතව තබයි; කිසිවිටෙක merge නොකරයි                                                                         |

එය පිටුපස ඇති commands:

- `npm run facts` මඟින් සෑම derived අංකයක්ම JSON ලෙස මුද්රණය කරයි (`scripts/release/facts.mjs`)।
  `--key=code.mcpTools` මඟින් එක් අගයක් මුද්රණය කරයි, `--snapshot` මඟින් live tree වෙනුවට commit කළ snapshot එක කියවයි. facts එකතු කළ නොහැකි විට Exit 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) මඟින් derived
  ගොනු එකවර නැවත ගණනය කරයි, මෙම අනුපිළිවෙළට (`--only=` සඳහා step ids): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate හි rewrite plan එක docs වෙත යෙදූ පසු, ඒවායේ `docs/i18n/` mirrors වෙතද ගෙන යයි),
  `readme-diagrams`, `skills` (උත්පාදනය කළ `SKILL.md`), `e2e-timings` (tree එක
  `syncE2eTimings` සමඟ ship කරන තෙක් skip වේ), `ui-keys` (`en.json` වෙතින් ඉවත් කළ keys
  prune කරන අතර, `--rewritten-since=<ref>` — default `origin/main` — සමඟ අවසන් release එකෙන් පසු
  නැවත ලියන ලද English values නැවත queue කරයි; values එකම run එකේදී environment එකේ හෝ `.env` හි
  configure කර ඇති backend මඟින් (`OMNIROUTE_TRANSLATION_*`, එම keys පමණක් කියවයි) හෝ
  Google engine මඟින් translate කරයි. Backend එකක් නොමැති විට එය කිසිවිටෙක `__MISSING__` markers ලියන්නේ නැත:
  release profile එක fail වේ, nightly එක keys skip කරයි, සහ `--allow-untranslated` මඟින් ඒවා
  අරමුණින් ලියයි), `llm-mirrors` සහ `verify-generated` (write එකකින් පසු,
  `check:generated-artifacts` සහ `check:agent-skills-sync` release mode හි pass විය යුතුය;
  `--check` තුළ සහ `--only` මඟින් එය ඉවත් කළ විට skip වේ; failure එකක් exit 2 වේ).
  `changelog` step එක opt-in වේ (`--with-changelog`, release profile පමණි). `--profile=nightly`
  කිසිවිටෙක version claim එකක් ස්පර්ශ නොකරයි. `-- --check` සමඟ එය කිසිවක් නොලියා,
  ඕනෑම ගොනුවක් වෙනස් වනු ඇත්නම් හෝ managed value එකකට manual edit අවශ්ය නම් exit 1 ලබා දෙයි
  (දෙකම ලැයිස්තුගත කරමින්); infrastructure failure එකකදී exit 2 ලබා දෙයි. `--json` මඟින්
  ප්රතිඵලය JSON ලෙස මුද්රණය කරයි. `docker-pulls` step එක Docker Hub හි
  `diegosouzapw/omniroute` සහ `cheaperinference/omniroute` හි pull counts එකතු කර,
  formatted badge එක `docs/badges/docker-pulls.json` වෙත ලියයි. `--check` තුළ step එක skip වේ,
  සහ Docker Hub request එකක් fail වුවහොත් පවතින badge file එක නොවෙනස්ව තබාගෙන refresh එක
  දිගටම කරගෙන යයි.
- `docs/reference/derived-facts.json` යනු අවසන් refresh එක භාවිත කළ facts හි snapshot එකයි. එය
  ලියන්නේ refresh එක පමණි. README SVG generators එය කියවන අතර, PR-time unit tests commit කළ
  docs සහ generated files එය සමඟ සංසන්දනය කරයි — live code සමඟ කිසිවිටෙක නොවේ. Suite හි ඇති
  එකම live comparison එක වන්නේ `tests/unit/check-docs-counts-sync.test.ts` හි
  "the release refresh closes the cycle" යන්නයි: live facts සමඟ refresh හි rewrite plan එක
  memory තුළ යෙදූ විට, එය report නොකරන STRICT drift කිසිවක් ඉතිරි නොකරන අතර, නැවත
  planning කිරීමෙන් කිසිවක් වෙනස් නොවේ.

දේශීයව නැවත සිදු කිරීමට (දේශීය run එකක් පෙරනිමියෙන් `release` වෙත යොමු වේ):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

විසඳිය හැකි base එකක් නොමැති විට (`BASE_SHA`/`BASE_REF` නොමැති විට, හෝ දේශීය
`origin/release/v<version>` නොමැති විට), දේශීය
`pr` run එක warning එකක් මුද්රණය කර fail වීම වෙනුවට diff එක skip කරයි.

### Job: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                       | Blocking                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n යතුරු ආවරණය ≥ 65% වේ                                                                                                                                                                                    | ඔව් (මාතයන් දෙකෙහිම)    |
| `check:ui-icu`                    | සෑම UI catalog එකකම සෑම පණිවිඩයක්ම `IntlMessageFormat` සමඟ compile වේ                                                                                                                                           | ඔව් (මාතයන් දෙකෙහිම)    |
| `check-ui-value-drift` (inline)   | නැවත ලියූ ඉංග්රීසි **value** එකක් පරණ පරිවර්තනයක් ඉතිරි නොකරයි                                                                                                                                                  | ඔව් (release mode පමණි) |
| `check-new-key-coverage` (inline) | **නව** ඉංග්රීසි යතුරක් සෑම locale එකකම පරිවර්තනය කර ඇත — `__MISSING__:` marker එකක් ප්රතික්ෂේප කෙරේ                                                                                                             | ඔව් (release mode පමණි) |
| `check-key-completeness` (inline) | සෑම UI catalog එකක්ම (සහ `--catalog=cli` සමඟ සෑම CLI catalog එකක්ම) එහි `en.json` හි ඇති යතුරු කට්ටලයම සම්පූර්ණයෙන් දරයි; `pr` mode හිදී, PR එක වෙනස් කළ සෑම catalog එකක්ම merge base හිදී තමන් සමඟම සසඳනු ලැබේ | ඔව් (මාතයන් දෙකෙහිම)    |
| `check-translation-ratio`         | locale එකකට සැබෑ-පරිවර්තන අනුපාතය (allowlist එකෙන් පිටත ඇති ඉංග්රීසියට සමාන / placeholder / අතුරුදන් අයිතම) `config/quality/i18n-translation-baseline.json` + slack ඉක්මවා නොයා යුතුය                           | ඔව් (release mode පමණි) |

`fetch-depth: 0` අවශ්ය වේ — value-drift gate එක `en.json` merge base එකට සාපේක්ෂව diff කරයි.

**මාතයන් දෙකක් (2026-11-13 සිට).** Feature PR එකක් `en.json` (සහ
`bin/cli/locales/en.json`) හි යතුරු එක් කරයි හෝ නැවත ලියයි, වෙනත් locale එකක් ස්පර්ශ නොකරයි;
`check:pr-derived-paths` (`pr-test-policy` job එක, `config/quality/derived-paths/translation.json`
family එක) එසේ කරන feature PR එකක් අසමත් කරයි. අනෙකුත් locale, `scripts/i18n/sync-ui-keys.mjs`
හි `syncUiKeys()` කැඳවන `release:refresh-derived` මඟින් (අතුරුදන් යතුරු එක් කිරීම, ඉවත් කළ
යතුරු prune කිරීම, නැවත ලියූ ඉංග්රීසිවල පරිවර්තන `rewrittenSinceRef` ලෙස සලකුණු කිරීම,
පරිවර්තනය කිරීම) හෝ පරිවර්තන wave එකක් මඟින් release එකකට වරක් සම්පූර්ණ කෙරේ.
Gates මාතය කියවන්නේ `scripts/check/lib/gateMode.mjs` වෙතිනි: `pr` mode හි (feature PR,
`merge_group`, `omni-queue/**`) ඉහත release-mode gates `SKIP reason=pr-mode` මුද්රණය කර
0 සමඟ අවසන් වේ; `release` mode හි (release PR, `main` වෙත pushes, `workflow_dispatch`,
local runs) ඒවා පෙර පරිදි දැඩිව ක්රියාත්මක වන අතර, release PR හි diff-aware gates වෙත
`BASE_REF=origin/main` ලබා දේ. එබැවින් ඒවා cycle එක එක් කළ හෝ නැවත ලියූ සෑම යතුරක්ම
තීරණය කරයි. `--mode=pr` සමඟ feature-PR verdict එක locally පෙරදසුන් කරන්න.

`pr` mode හි locale catalogs තවමත් වෙනස් කරන PR එකක් (translation wave එකක්, release refresh එකක්,
translation-only fix එකක්) skip නොවේ: `check-key-completeness` එය වෙනස් කළ සෑම catalog එකක්ම
merge base හි ඇති එම catalog එකට සාපේක්ෂව තීරණය කරයි (`scripts/i18n/lib/touched-catalogs.mjs`),
සහ catalog එක අහිමි කළ යතුරක්, `en.json` හි නොමැති යතුරක්, සැබෑ පරිවර්තනයක්
`__MISSING__:` marker එකක් හෝ ඉංග්රීසි පෙළ බවට පත්වීමක්, හෝ PR එක ස්පර්ශ නොකළ ඉංග්රීසි
string එකක placeholders/tags තවදුරටත් interpolate නොකරන value එකක් තිබේ නම් අසමත් වේ.
PR එකේ අලුත් catalog එකක් නම් සම්පූර්ණ `en.json` යතුරු කට්ටලයම දරිය යුතුය. PR එකක්
ස්පර්ශ කරන catalogs සඳහා ratio සහ CLI-parity gates දකින දේ මෙයින් ආවරණය වේ.

Locale-parity unit tests (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` හරහා එකම මාතයන් අනුගමනය කරයි:
`pr` mode හිදී ඒවා key-parity assertions skip කරන අතර, merge base සිට ඉංග්රීසි වෙනස් වූ
යතුරුවල placeholder parity release refresh වෙත භාර දෙයි (unit-test job හි shallow
checkout එකට එය කියවිය නොහැකි නම් සෑම යතුරක්ම). එම helper එක **අවසර ලත් එකම**
mode-conditional skip එක වේ: `check:test-masking` `.skip(` සහ `{ skip: true }` ගණන් කරයි,
නමුත් එය ආපසු ලබා දෙන computed `{ skip: "<reason>" }` ගණන් නොකරයි. එබැවින්
`tests/unit/locale-parity-mode.test.ts` එය භාවිත කළ හැකි tests ලැයිස්තුව ස්ථිර කරයි —
එයට එකක් එක් කිරීම review කළ යුතු edit එකකි.

#### `check-ui-value-drift` — පරණ පරිවර්තන gate එක

අනෙකුත් gates වලට ව්යුහාත්මකව දැකිය නොහැකි එකම i18n regression එක හඳුනා ගනී: ඉංග්රීසි
value එකක් නැවත ලියන අතර පෙර ඉංග්රීසි මත පදනම් වූ පරිවර්තන පරණ තත්ත්වයේම පවතින අතර,
එමඟින් non-English පරිශීලකයන්ට විශ්වාසයෙන් ඉදිරිපත් කරන නමුත් දැන් වැරදි copy එක කියවීමට සිදුවේ.

මෙය සැබෑවටම නිකුත් කරන ලදී. Antigravity login helper එක එක් කළ විට
`oauthModal.googleOAuthWarning` නැවත ලියන ලදී (#5203); **locale 43 න් 39 ක්** operators හට
"copy the full URL and paste it below" යනුවෙන් පැවසෙන පෙළ තබා ගත්හ — එම provider සඳහා
සම්පූර්ණ කළ නොහැකි flow එකකි. #8463 තෙක් මෙය අවධානයට නොපැමිණියේ:

- `sync-ui-keys` **නොමැති** යතුරු පමණක් backfill කරයි, කිසි විටෙකත් **පරණ** ඒවා නොකරයි;
- `check-ui-keys-coverage` යතුරු _පවතිනවාද_ යන්න ගණන් කරයි, එබැවින් පරණ පරිවර්තනයක් covered ලෙස ලකුණු වේ;
- `check-translation-drift` `docs/i18n/<locale>/**.md` documentation mirrors නිරීක්ෂණය කරයි —
  එය කිසි විටෙකත් `src/i18n/messages/*.json` කියවන්නේ නැත. එය `docs-sync-strict` job එකේ
  ක්රියාත්මක වේ: PR වල advisory ලෙසත්, push සහ nightly වල strict ලෙසත්; translation wave එක
  feature PR එක නොව mirrors refresh කරයි.

**මූලික අනුවාදයක් මත පදනම් නොවූ, වෙනස්කම්-දැනුවත් පරීක්ෂාවකි.** එය merge base හි `en.json` සහ
working tree එක සංසන්දනය කරයි; වෙනස් වූ English අගයක් ඇති සෑම key එකක් සඳහාම, තවමත්
වෙනස් නොකළ පරිවර්තනයක් තබාගෙන සිටින ඕනෑම locale එකක් යල්පැන ඇත. මෙය හිතාමතාම
**පෙර සිට පැවති ණයගැතිභාවය ස්ථාවර කරයි** — දිගු කලක් පැවති පරිවර්තනයක් පැමිණියේ කුමන
පැරණි English අගයකින්දැයි diff එකකට හෙළි කළ නොහැකි බැවින්, gate එක විනිශ්චය කරන්නේ
වත්මන් වෙනස ස්පර්ශ කරන දේ පමණි. විකල්පය (එක් එක් key එක සඳහා hash baseline එකක්)
~600 KB ප්රමාණයේ generated file එකක් වැය කරනු ඇත, එය දැනට පවතින විශාලතම baseline එක මෙන්
3× වන අතර සෑම i18n PR එකකදීම අනවශ්ය වෙනස්කම් ඇති කරයි.

එය සපුරාලීමට ක්රම දෙකක් ඇත:

1. බලපෑමට ලක් වූ පරිවර්තන යාවත්කාලීන කරන්න, හෝ
2. ඒවා `__MISSING__:<new english>` ලෙස සකසන්න — එවිට runtime එක නිවැරදි කළ English අගය
   සපයයි (`src/i18n/request.ts::deepMergeFallback`, #7258), සහ key එක පරිවර්තනය සඳහා පෝලිම්ගත වේ.

string එකේ **අර්ථය** වෙනස් වී ඇත්නම්, **key එක නැවත නම් කිරීමට** ප්රමුඛත්වය දෙන්න:
නව key එකකට යල්පැන ගිය පරිවර්තනයක් උරුම කරගත නොහැක. #8463 භාවිත කළේ එම රටාවයි.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

base catalog එක කියවිය නොහැකි විට (base ref නොමැති shallow clone එකක්), `SKIP reason=base-unresolved`
සමඟ 0 ලෙස අවසන් වේ; මෙය `check-openapi-breaking` හි හැසිරීම අනුකරණය කරයි. Release mode පමණි:
feature PR එක English අගය නැවත ලියා එතැනින් නවතී; release refresh එක එය ඉතිරි කර ගිය
පරිවර්තන සලකුණු කරයි (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`,
එම `findStaleTranslations` භාවිත කරමින්).

### Job: `i18n`

සම්පූර්ණ i18n validation matrix එක (එක් locale එකකට එක් job එකක්). සම්පූර්ණ job එක
උපදේශාත්මක පමණි.

| Script                          | Validates                                | Blocking                                                        |
| ------------------------------- | ---------------------------------------- | --------------------------------------------------------------- |
| `validate_translation.py quick` | එක් එක් locale එකේ පරිවර්තන සම්පූර්ණත්වය | **උපදේශාත්මක** (`continue-on-error: true` සම්පූර්ණ job එක සඳහා) |

### Job: `pr-test-policy`

Pull request සඳහා පමණක් ක්රියාත්මක වේ.

| Script                 | Validates                                                                                                                                            | Blocking |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, හෝ `bin/` තුළ production code වෙනස් කරන PR වලට tests ඇතුළත් කිරීම හෝ යාවත්කාලීන කිරීම අනිවාර්ය කරයි (Hard Rule #8) | ඔව්      |
| `check:test-masking`   | වෙනස් කළ test files මඟින් සමස්ත assert count එක අඩු නොකරන බව හෝ `assert.ok(true)` tautologies එක් නොකරන බව තහවුරු කරයි                               | ඔව්      |
| `check:pr-evidence`    | වෙනස සඳහා test/VPS සාක්ෂි PR body එකේ සඳහන් කර ඇති බව තහවුරු කරයි (PR prose grep කිරීමෙන් Hard Rule #18 ක්රියාත්මක කරයි — Backlog බලන්න)             | ඔව්      |

### Job: `test-vitest`

`build` අවසන් වූ පසු ක්රියාත්මක වේ. අසමත් වුවහොත් merge අවහිර කරයි.

| Suite            | Validates                                                  | Blocking                                                                                                            |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (tools 110ක්), autoCombo, cache — vitest runner | ඔව්                                                                                                                 |
| `test:vitest:ui` | UI component tests — vitest runner                         | **අවහිර කරයි** — පෙර සිට පැවති failures `vitest.config.ts` තුළ පැහැදිලිව බැහැර කර ඇත; නව failures job එක අසමත් කරයි |

### Job: `test-doc-pinned`

documents හෝ message catalogs වෙනස් කරන code නොමැති pull request එකක ක්රියාත්මක වේ
(`code != 'true'` සහ `docs == 'true'` හෝ `i18n == 'true'`). අසමත් වුවහොත් merge අවහිර කරයි
(admission condition `pr-without-code`, එය job හි `if` අනුකරණය කරයි).

එවැනි PR එකක් unit, Vitest සහ integration jobs මඟහරියි, නමුත් සමහර tests document එකක් හෝ
catalog එකක් file එකක් ලෙස කියවයි (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 දක්වා ඒවා ක්රියාත්මක වූයේ omni-queue batch එක තුළ
පමණි; එහිදී එක් docs PR එකක් බිඳුණු test එකක් ඇති කළහොත් සම්පූර්ණ batch එකම අසමත් විය.

| Script                                        | Does                                                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | වෙනස් කළ document හෝ catalog එක සඳහන් කරන, හෝ එය අඩංගු directory එකක් සඳහන් කරන, tracked test files ලැයිස්තුගත කරයි                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` වෙතින් කියවන `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` සහ `test:vitest:ui` විධාන සමඟ එම ලැයිස්තුව ක්රියාත්මක කරයි |

වෙනස් කළ files pull request හි merge commit එකෙන්, merge එකට එරෙහිව පළමු parent එක
(`git diff --name-only --no-renames HEAD^1 HEAD`) භාවිතයෙන් කියවනු ලැබේ: base tip එක මත PR එක
වෙනස් කරන දේ, rename එකක path දෙකම ඇතුළුව. මෙම job එක කිසිදු event SHA එකක් නම් නොකරන අතර
කිසිවක් fetch නොකරයි, checkout එක two-parent merge එකක් නොවේ නම් අසමත් වේ.

test එකක් file එකක් නම් කරන්නේ path literal එකකින්, import එකකින් (relative එකක් හෝ
`@/` සහ `@omniroute/open-sse/` aliases හරහා), හෝ interpolation සහිත template එකකින් නම්,
එහි static directory එක ගණනය කරනු ලැබේ (`docs/i18n/${locale}/...` මඟින් `docs/i18n` නම් කරයි).
helpers එක් මට්ටමක් අනුගමනය කරයි: `tests/` හෝ `scripts/` යටතේ ඇති, වෙනස් කළ file එක නම් කරන
non-test module එකක් තිබේ නම්, එය import කරන හෝ එහි path එක නම් කරන සෑම test එකක්ම pin කරයි.
තේරීම test එකක් ක්රියාත්මක කිරීමේ පැත්තට නැඹුරු වේ. මෙම job එකේ කිසිදු suite එකක්
collect නොකරන file එකක් (e2e spec එකක් හෝ sub-package එකක test එකක් වැනි) job summary එකේ
ලැයිස්තුගත කරනු ලබන අතර ක්රියාත්මක නොකරයි.

හිස් තේරීමක් මඟින් කිසිදු ස්ථාපනයකට පෙරම job එක අවසන් කරයි. diff එකේ code තිබේ නම් job එක මඟහරියි: unit, Vitest සහ integration jobs සෑම test එකක්ම ධාවනය කරයි.

තේරීමකට තවමත් දැකිය නොහැකි, එබැවින් batch එක තුළ පමණක් ධාවනය වන දේ:

- helper modules දෙකක් හෝ වැඩි ගණනක් හරහා ළඟා වන document එකක් (helper එකක helper එකක්);
- test එක script එකේ path එක literal එකක් ලෙස නම් නොකර spawn කරන script එකකින් කියවන document එකක්, නැතහොත් test එක import කරන `src/` හෝ `open-sse/` යටතේ ඇති module එකක්.

### රාත්රී workflows (කාලසටහන්ගත, උපදේශාත්මක)

මේවා cron කාලසටහනකට (සහ `workflow_dispatch`) අනුව ධාවනය වන අතර, කිසිවිටෙක PR මත ධාවනය නොවේ. සියල්ල උපදේශාත්මක වේ.

| Workflow               | Validates                                                                                                                                                      | Blocking       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | අහඹු seed එකක් + ඉහළ run count එකක් සමඟ fast-check property tests වලංගු කරයි                                                                                   | **උපදේශාත්මක** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak වලංගු කරයි                                                                                               | **උපදේශාත්මක** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (provider secret එකක් නොමැති විට මඟහරියි)                                                                | **උපදේශාත්මක** |
| `nightly-schemathesis` | `docs/openapi.yaml` භාවිතයෙන් සජීවී OmniRoute එකකට එරෙහි OpenAPI contract fuzzing (schemathesis) — spec violations / හසුරුවා නොගත් 500s මතු කරයි (අදියර 8 B.4) | **උපදේශාත්මක** |
| `nightly-mutation`     | fast unit lane හරහා Stryker mutation-testing score — ඉතිරි mutants දුර්වල asserts මතු කරයි                                                                     | **උපදේශාත්මක** |
| `nightly-compat`       | සහාය දක්වන `engines.node` පරාස හරහා Node engine compatibility matrix එක වලංගු කරයි                                                                             | **උපදේශාත්මක** |

කාර්යසාධන මූලික මිනුම් (heap, TTFB, build time) වාර්තා කරන නමුත් gate නොකරයි: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) බලන්න (`npm run perf:lts-baseline`).

---

## වේග අදියර (2026-08-30 → v4.0 LTS): සෑම මූලික සීමාවක්ම 20% කින් ලිහිල් කර ඇත

හිමිකරුගේ තීරණය (2026-08-30): v4.0 මොඩියුලීකරණය සිදු වන තෙක්, තාක්ෂණික ණය සීමාව පවත්වාගෙන යාමට වඩා
නිකුත් කිරීමේ වේගය වැදගත් වේ. සෑම **සංඛ්යාත්මක** ratchet මූලික සීමාවක්ම විගණනය කළ හැකි එක් පියවරකින් 20% කින් ලිහිල් කර ඇති අතර, අදියර `config/quality/quality-baseline.json` තුළ ප්රකාශ කර ඇත:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| වෙනස් කළ දේ                                                                                                                                                                                      | ස්ථානය                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — අඩු වීම වඩා හොඳ ගණන් ×1.2, වැඩි වීම වඩා හොඳ ප්රතිශත ÷1.2 (coverage floor 60 එලෙසම තබා ඇත, `eslintErrors` තවමත් 0 වන අතර, `eslintWarnings` 0 → ස්ථාවර suppression ගණනෙන් 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` සටහන සෑම පෙර → පසු අගයක්ම ලැයිස්තුගත කරයි)       |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                 | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, සෑම `frozen[*]` / `testFrozen[*]` පේළි සීමාවක්ම ×1.2                                                                                                                           | `file-size-baseline.json`                                                                              |
| එක්-ගොනුවකට / එක්-TS-code එකකට ඇති ගණන් ×1.2                                                                                                                                                     | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                              | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `_policy.requireTighten === false` වන විට `--require-tighten` උපදේශාත්මක බවට පත් වේ                                                                                                              | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| රාත්රී `bank-ratchet-shrinks` විරාම කර ඇත (එය මනින ලද අඩුවීම bank කර headroom අවලංගු කරනු ඇත)                                                                                                    | `.github/workflows/nightly-release-green.yml`                                                          |

Allowlist (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **අයවැය නොවන** බැවින් ඒවාට වෙනස්කම් කර නැත. සම්මත/අසම්මත ප්රතිපත්ති දොරටු (secrets, SQL නීති,
docs/env ගිවිසුම, i18n සමාන්තරතාව, unit tests) වෙනස් කර නැත — අසමත් පරීක්ෂණයක් තවමත් අසමත් පරීක්ෂණයකි.

**මෙවලම්**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — එක් වරක් සිදු කරන
  ලිහිල් කිරීම (`scripts/quality/relax-baselines.mjs`); එකම සටහන සමඟ දෙවරක් ක්රියාත්මක වීම ප්රතික්ෂේප කරයි.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  CI සිදු කරන ආකාරයට සෑම සංඛ්යාත්මක දොරටුවක්ම මැන, එක් එක් දොරටුව සඳහා ඉතිරි headroom මුද්රණය කරයි
  (`scripts/quality/baseline-headroom.mjs`). රාත්රී `baseline-headroom` job එක workflow ක්රියාත්මක කිරීමේ සාරාංශයේ
  වගුව ප්රකාශයට පත් කරන අතර, එහි JSON/Markdown වාර්තාව `baseline-headroom-<run_id>` ලෙස upload කර
  දින 90ක් රඳවා තබයි. Warning සහ critical පේළි තම cap එකෙන් 10%ක් ඇතුළත ඇති හෝ දැනටමත් එය ඉක්මවා ඇති දොරටු හඳුනා ගනී. අයවැය වැය වෙමින් පවතින බවට පූර්ව අනතුරු ඇඟවීමක් ලෙස මෙම වාර්තා සමාලෝචනය කරන්න; ගැටලුව ඇති දොරටුවේ `_rebaseline_*` සටහන් පරීක්ෂා කරන්න. Job එක තවදුරටත් ස්ථිර issue එකක් සාදන්නේ හෝ යාවත්කාලීන කරන්නේ නැත; #12149 මඟින් පෙර වාර්තා ඉතිහාසය සුරක්ෂිත කරයි.

**නව-කේත මාදිලිය (Clean-as-You-Code) — 2026-08-30 සිට, PR fast-path සඳහා පමණි**

`pull_request` සිදුවීම්වලදී `quality.yml`, `check:file-size`,
`check:complexity-ratchets` සහ `check:dead-code` වෙත `--base-ref <PR base SHA>` ලබා දෙයි. `check:complexity-ratchets` සහ
`check:dead-code` සඳහා දොරටුව merge-base එක සමඟ HEAD සංසන්දනය කරන්නේ **PR එක වෙනස් කළ ගොනු වලට පමණක් සීමා කරමිනි**
(`scripts/check/newCodeMode.mjs`: merge-base එක තාවකාලික `git worktree` එකක materialize කර, එහි සහ HEAD මත ESLint/knip ක්රියාත්මක කර, එක්-ගොනුවකට ඇති ගණන් අතර වෙනස්කම් ගණනය කරයි):

- **blocking** — PR එක වෙනස් කළ ගොනු තුළ cyclomatic/cognitive උල්ලංඝනයන් හෝ dead exports එක් කර තිබේ
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` log එකේ දැක්වේ);
- **advisory** — ස්ථාවර මූලික අගයට සාපේක්ෂව ගෝලීය එකතුව. උරුම වූ drift එකක් නිර්දෝෂී PR එකක් කිසිවිටෙක reds නොකරයි; එම drift එක release reconciliation අවස්ථාවේදී නැවත ස්ථාවර කර headroom job එක මඟින් නිරීක්ෂණය කරයි.

`check:file-size` තමන්ගේම නියමයන්ට අනුව base ref භාවිත කරයි (`scripts/check/check-file-size.mjs`, #8522):
එය tree එකේ ඇති සෑම source සහ test ගොනුවක්ම පරීක්ෂා කර, `git show` භාවිතයෙන් PR base හි එක් එක් ගොනුවේ පේළි ගණන කියවා, ගොනුවක් අසමත් කරන්නේ එය එහි මූලික ceiling එක (`frozen` / `testFrozen`, හෝ baseline එකෙන් පිටත ගොනුවක් සඳහා `cap` / `testCap`) සහ එහි base size යන දෙකෙන් විශාල අගය ඉක්මවා වර්ධනය වූ විට පමණි. Base එකේදී දැනටමත් drift වී ඇති ගොනුවක් එබැවින් කිසිවිටෙක නිර්දෝෂී PR එකක් reds නොකරයි.

`check:boundary:ratchet` එක එහි එකම සංඛ්යාවට ද එම රීතියම යොදයි
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR සිදුවීම්වලදී
`quality.yml` fast-gates සහ `ci.yml` lint job යන දෙකම PR base SHA එක ලබා දෙයි, base commit එක
`git archive` export එකකින් මනිනු ලබයි, එසේම PR එක අසමත් වන්නේ එහි
`open-sse → src` edge count එක `metrics.boundaryOpenSseToSrc` සහ base එකේ count එක අතරින්
විශාලතම අගය ඉක්මවූ විට පමණි. ceiling එකට වඩා වැඩි base drift එක
(`base drift herdado`) ලෙස වාර්තා කරනු ලබන නමුත්, නිවැරදි PR එකක් කිසිවිටෙක අසමත් නොකරයි;
push → main අවස්ථාව නිරපේක්ෂ ceiling එකම පවත්වා ගනී, එසේම විසඳිය නොහැකි base SHA එකක්
අවවාදයක් සමඟ එම ceiling එකට fallback වේ.

Omni-queue candidate එකක් ( `omni-queue/**` වෙත push කිරීමක්, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)
බලන්න) pull request එකකට සමානව සලකනු ලබයි: workflows දෙකම candidate base එක
(`needs.changes.outputs.candidateBase`) `--base-ref` ලෙස ලබා දෙන අතර,
`check:ts7-diagnostics-ratchet` ද එයට එරෙහිව ක්රියාත්මක වේ. නව-code gates දෙක සඳහා comparison
base එක එම SHA එකම වන අතර, ඉහළ merge commit එකේ පළමු parent එක නොවේ; එබැවින් batch එකේ
සෑම pull request එකක්ම විනිශ්චය කරනු ලබයි.

`workflow_dispatch` runs, release-green sweep සහ nightly headroom job වලට PR base එකක් නොමැති
නිසා, ඒවා නිරපේක්ෂ (global) comparison එක පවත්වා ගනී. Coverage, duplication සහ type-coverage
දැනට global ලෙසම පවතී (ඒවායේ tools මඟින් එක් එක් file diff එකක් අඩු වියදමකින් නිපදවිය නොහැක) —
එම ප්රතිකාරය සඳහා candidates වේ.

**v4.0 හි අදියර අවසන් කිරීම (LTS = පෙරට වඩා දැඩි, “සාමාන්ය තත්ත්වයට ආපසු” නොවේ)**

1. පිරිසිදු `release/v4.0.0` tip එකේ: වාර්තාව සඳහා `npm run quality:headroom --json` ධාවනය කර,
   ඉන්පසු `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, සහ එක් එක් typecheck gate එකේ
   `--update` ධාවනය කරන්න — සෑම baseline එකක්ම මනින ලද අගයට පහත වැටේ.
2. `quality-baseline.json` වෙතින් `_policy` මකා දමන්න (`--require-tighten` සහ nightly
   banking නැවත සක්රිය කරයි), එසේම `check-openapi-coverage.mjs` හි
   `THRESHOLD = 36` (හෝ ඊට වැඩි) ප්රතිස්ථාපනය කරන්න.
3. modularization මඟින් ලැබුණු ප්රතිලාභය මත මනින ලද අගයටත් වඩා දැඩි කරන්න: file-size `cap`
   නැවත 1000 (හෝ 800) දක්වා, coverage floors +5 දක්වා, modularized packages සඳහා dead exports 0
   දක්වා.

## Ratchet මූලික මට්ටම (`quality-baseline.json`)

Ratchet එන්ජිම (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` කියවා, එය අලුතින් එකතු කරගත් `quality-metrics.json` සමඟ සසඳයි. කිසියම් මිනුමක් එහි epsilon සීමාව ඉක්මවා පිරිහුණහොත් build එක අසමත් වේ. `ci.yml` තුළ එන්ජිම baseline හි එකිනෙකට වෙන් වූ කොටස් දෙකක් මත දෙවරක් ක්රියාත්මක වේ: `test-coverage` තුළ `--only coverage.` සහ `quality-gate` තුළ `--except coverage.` (බලන්න [ආවරණ ratchet එක `test-coverage` තුළ ක්රියාත්මක වේ](#the-coverage-ratchet-runs-in-test-coverage)).

දැනට අනුගමනය කරන මිනුම්:

| මිනුම                 | දිශාව  | අර්ථය                                     |
| --------------------- | ------ | ----------------------------------------- |
| `eslintWarnings`      | `down` | ESLint අනතුරු ඇඟවීම් ගණන වැඩි නොවිය යුතුය |
| `coverage.statements` | `up`   | Statement ආවරණය අඩු නොවිය යුතුය           |
| `coverage.lines`      | `up`   | Line ආවරණය අඩු නොවිය යුතුය                |
| `coverage.functions`  | `up`   | Function ආවරණය අඩු නොවිය යුතුය            |
| `coverage.branches`   | `up`   | Branch ආවරණය අඩු නොවිය යුතුය              |

සත්ය වැඩිදියුණුවකින් පසු baseline එක යාවත්කාලීන කිරීමට:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` flag එක වත්මන් මිනුම් කළ අගයන් `quality-baseline.json` තුළ ලියයි. වැඩිදියුණුවක් baseline තුළ සටහන් කිරීම release/nightly කාර්යයකි, feature PR එකක කාර්යයක් නොවේ: `--require-tighten` (අදියර 6A.5) මඟින් සටහන් නොකළ වැඩිදියුණුවක් release mode තුළ පමණක් අසමත් කරයි (push, schedule, release PR, local runs). feature PR එකක (`pr` gate mode) එය වැඩිදියුණුවක් ලෙස තොරතුරු පෙන්වා pass වේ; regression එකක් modes දෙකෙහිම අසමත් වේ. velocity අදියර තුළ එය සෑම තැනකම උපදේශාත්මක වේ (`_policy.requireTighten: false`). බලන්න
[Release අවස්ථාවේ ලියන ලද ජනනය කළ ගොනු සහ ව්යුත්පන්න baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: refresh cadence සහ manual trigger

**පරාසය.** Pull request එකකදී (`ci.yml` → `quality-gate` සහ
`quality.yml` → `lint-guard` තුළ `CODEQL_RATCHET_SCOPE: auto`) gate එක මඟින් PR එක හඳුන්වා දෙන දේ විනිශ්චය කරයි: PR එකේම analysis එකේ (`refs/pull/N/head`, head commit එකේ) විවෘත CodeQL alerts, ඒවායේ alert number එක base branch එකේ විවෘතව නොමැති විට. PR එක අවම වශයෙන් එක් alert එකක් හඳුන්වා දෙන අතර, base count එකට හඳුන්වා දුන් alerts එකතු කළ අගය `metrics.codeqlAlerts.value` ඉක්මවා ගිය විට පමණක් එය අසමත් වේ. Head එකේ analysis එක සඳහා එය `CODEQL_RATCHET_WAIT_SECONDS` (workflows දෙකෙහිම 900; `--wait` එය අභිබවා යයි) දක්වා බලා සිටින අතර, සෑම තත්පර 60කටම polling කරයි. 5xx දෝෂයක් වරක් නැවත උත්සාහ කරයි. Analysis එකක් නොමැති විට හෝ වෙනත් API දෝෂයක් ඇති විට, එය පහත release පරාසයට fallback වී, log එකේ එය සඳහන් කරයි. Base එක දැනටමත් ceiling එක ඉක්මවා ඇති විට, PR පරාසය PR check එක මත `::warning` annotation එකක් ("release over the CodeQL ceiling: N > M") මුද්රණය කරයි; එහෙත් PR එක අසමත් නොකරයි. `node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` මඟින් PR verdict එක local ලෙස නැවත නිර්මාණය කළ හැක.

**Release පරාසය block කරන ස්ථානය.** Release පරාසය default branch එකේ විවෘත alerts ගණන ceiling එකට එරෙහිව ගණනය කරයි. එය `main` වෙත push කිරීම්වලදී පමණක් block කරයි: `ci.yml` සහ `quality.yml` push මත ක්රියාත්මක වන්නේ `main` සහ `omni-queue/**` සඳහා පමණි, omni-queue candidate එකකදී එම step එක `continue-on-error` වේ, සහ Release-Green එය කිසිවිටෙක base-red එකක් විවෘත නොකරන DRIFT item එකක් ලෙස සටහන් කරයි. එබැවින් `main` වෙත යාමට පෙර, ceiling එක ඉක්මවා ඇති release එකක් කිසිවක් block නොකරයි: 5ක base එකකට PR දෙකක් එක බැගින් alert එකක් එක් කළත් දෙකම pass වන අතර, පසුව release එක කිසිදු red check එකක් නොමැතිව 7 දක්වා ළඟා වේ; පසුව එන PR මත ඇති වන්නේ `::warning` එක පමණි. විකල්පයෙන් සක්රීය කළ හැකි `validate-release-green.mjs --codeql-hard` (පෙරනිමියෙන් අක්රීයයි; හිමිකරුගේ තීරණයයි) මඟින් ceiling එක ඉක්මවා ඇති මිනුම් කළ ගණනක් HARD ලෙස සලකා, merges රඳවා තබන base-red issue එක විවෘත කරයි. මිනුමක් skip කළහොත් එය DRIFT ලෙස පවතී. එය `nightly-release-green.yml` තුළ සක්රීය කිරීමට validation step එකේ `security-events: read` සහ `GH_TOKEN` ද අවශ්ය වේ. ඒවා නොමැති විට ratchet එක skip වන අතර item එක "not measured" ලෙස වාර්තා කරයි.

Release පරාසය **එක් එක් PR එකකට නොව, schedule එකකට refresh කරන repo state එක කියවයි.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` මඟින්
`state: configured`, `schedule: weekly` වාර්තා කරයි: එය එක් එක් push එකකට සිදු කරන analysis එකක් නොව GitHub හි default-setup scan එකකි. ප්රතිඵලය: alerts නිවැරදි කරන PR එකක් merge වූ පසු, ඊළඟ scheduled scan එක ක්රියාත්මක වන තෙක් release පරාසය පැරණි, ඉහළ count එක දිගටම කියවයි. විවෘත PR විනිශ්චය කරන්නේ PR පරාසය තුළ බැවින්, යල්පැනගිය release count එක තවදුරටත් ඒවා red කරන්නේ නැත.

**Manual refresh**: `gh workflow run codeql.yml --ref release/vX.Y.Z` මඟින් analysis එක නැවත ධාවනය කර, මිනිත්තු කිහිපයක් ඇතුළත alerts නැවත ප්රකාශයට පත් කරයි. පළමුව `.github/workflows/codeql.yml` කියවන්න — එහි header එක මෙය **"default setup" සමඟ ගැටෙන බැවින්** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`) **`workflow_dispatch`-only** බව පැහැදිලි කරයි. `push`/`pull_request`/
`schedule` triggers නැවත ස්ථාපනය කිරීමට පෙර **හිමිකරුගේ ක්රියාවක් අවශ්ය වේ**: Settings → Code security →
CodeQL: Default → Advanced. එම switch එක නොමැතිව `schedule:` trigger එකක් එක් නොකරන්න — එය සිදු කරන්නේ අසමත් runs පමණි.

**Count එක අඩු වූ පසු baseline එක තද කරන්න** — `node scripts/check/check-codeql-ratchet.mjs
--update` මඟින් නව මිනුම් කළ count එක `quality-baseline.json` →
`metrics.codeqlAlerts.value` වෙත ලියයි. එමඟින් පැරණි ceiling වෙත නැවත ඉහළ යන regression එකකට ratchet එක නිහඬව ඉඩ නොදේ. ක්රියාත්මක උදාහරණය (2026-09-02/03): PR #12502 මඟින් සැබෑ alerts 7ක් නිවැරදි කරන ලදී (මිනුම් කළ විවෘත alerts 13 → 6); PR #12530 මඟින් ගැළපෙන ලෙස frozen baseline එක 11 → 6 දක්වා තද කරන ලදී; ඉතිරි 6 පසුව එක් එක් alert සඳහා වූ සාධාරණීකරණ සමඟ dismiss කර, විවෘත alerts 0 දක්වා අඩු කරන ලදී.

**Dismissals operator ගේ තීරණයයි (Hard Rule #14)** — dismissal comment එකේ තාක්ෂණික සාධාරණීකරණය සටහන් නොකර කිසිවිටෙක CodeQL alert එකක් dismiss නොකරන්න: upstream-protocol requirement එකක් සඳහා `won't fix`, test fixture එකක් සඳහා `used in tests`, CodeQLට නොපෙනෙන sanitizer එකක් සඳහා `false positive` (පූර්වාදර්ශය: `docs/security/ERROR_SANITIZATION.md`)।

---

## පරීක්ෂණ නැවත උත්සාහ කිරීමේ ප්රතිපත්තිය (WS5.4, v3.8.49)

නැවත උත්සාහ කිරීම එක් runner එකකට අදාළ විය යුතු අතර, කිසිවිටෙක ගෝලීය blanket එකක් නොවිය යුතුය — blanket retry එකක් සැබෑ regression දෘශ්යමාන නොවන flake බවට පරිවර්තනය කරයි:

| Runner           | Policy                                                                                                                                                                  | Why                                                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI තුළ පමණක් `retries: 2`, `trace: on-first-retry` සමඟ                                                                                                                  | බ්රවුසරය/ජාලය සම්බන්ධ වේලාසටහන් සැබවින්ම නිරාකරණය කළ නොහැකි බැවින්; trace එකක් සමඟ සිදු කරන ඕනෑම නැවත උත්සාහ කිරීමක් flake එකක් හඳුනාගත හැකි artifact එකක් බවට පත් කරයි |
| Vitest           | ගෝලීය නැවත උත්සාහ කිරීමක් නොමැත. flake වන බව තහවුරු කළ පරීක්ෂණයකට පැහැදිලි එක්-පරීක්ෂණ නැවත උත්සාහ කිරීමක් ලබා දෙන්න (diff එක තුළ දෘශ්යමාන වන අතර PR තුළ සමාලෝචනය කරයි) | quarantine ලැයිස්තුව repository තුළම තබා ගන්නා අතර, කිසිවිටෙක පාරදෘශ්ය නොවන තත්ත්වයක නොතබයි                                                                             |
| node:test (unit) | කිසිවිටෙක නැවත උත්සාහ කිරීමක් නොමැත                                                                                                                                     | flake වන unit පරීක්ෂණයක් පරීක්ෂණයේ දෝෂයකි — එය නිවැරදි කරන්න, නැවත ධාවනය කරමින් වාසනාව උරගා නොබලන්න                                                                     |

flake telemetry ලැබුණු පසු (WS5.2/5.3) ඉලක්ක SLO: එක් පරීක්ෂණයකට <1% flake අනුපාතයක්
("fix now" සීමාව), pipeline එකකට ≥95% සමත් අනුපාතයක්. කර්මාන්ත සන්දර්භ අගයන් —
අපගේම මිනුම්වලට සාපේක්ෂව නැවත ක්රමාංකනය කරන්න.

## නිකුතු-මට්ටමේ Ratchet විස්ථාපනය (WS5.5, v3.8.49)

ratchet එකක් (ගොනු ප්රමාණය, සංකීර්ණත්වය, eslint අවවාද) පිරිසිදු නිකුතු
tip එක මත ප්රතිගමනය වන විට — එනම් merges වල **සංයෝජනය** එය ප්රතිගමනය කර ඇති අතර, කිසිදු තනි PR එකක් තමන්ගේම branch එක මත
එම ප්රතිගමනය ප්රතිනිෂ්පාදනය නොකරන විට — නිවැරදි කිරීම **release captainට, එක් වරක්,
release branch එක මත** අයත් වේ: extraction/refactor කිරීම වඩාත් සුදුසුය; ලේඛනගත
සාධාරණීකරණ සටහනක් සමඟ පමණක් rebaseline කරන්න. සංයෝජන විස්ථාපනයක් කිසිවිටෙකත් contributor PR එකකට පවරන්න එපා, එසේම
එක් එක් PR සඳහා rebaseline කරන්නත් එපා (එය සැබෑ ප්රතිගමන සඟවයි). පළමුව වෙනස හඳුනාගන්න: ඔබගේ PR එක එයට හේතු වූ බව උපකල්පනය කිරීමට පෙර
probe worktree එකක පිරිසිදු tip එකට එරෙහිව අසමත් තත්ත්වය ප්රතිනිෂ්පාදනය කරන්න.

## ජනනය කළ ගොනු සහ ව්යුත්පන්න මූලික මිනුම් (release අවස්ථාවේ ලියනු ලැබේ)

2026-11-13 සැලැස්ම ("ව්යුත්පන්න සංඛ්යා සහ පෙළ release අවස්ථාවේදී පමණක් විසඳනු ලැබේ"): feature PR එකක්
**මූලාශ්රය** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, skill catalog එක,
free-tier catalog එක සහ නව e2e spec එක — වෙනස් කරයි. එය එම මූලාශ්රයෙන් ගණනය කරන ලද ගොනු නැවත ජනනය නොකරන අතර,
මනින ලද වැඩිදියුණුවක් baseline එකකටද ඇතුළත් නොකරයි. එම ගොනු එක් වරක්, release refresh
(`release:refresh-derived`) මගින් හෝ nightly refresh PR එකක් මගින් නැවත ලියනු ලැබේ. මීට පෙර, සෑම sibling
PR එකක්ම තමන්ගේම නැවත ජනනය කළ පිටපතක් රැගෙන ආ අතර, ඊළඟ merge එක සමඟ ගැටුණි (2026-11-13: විවෘත
PR 321කින් 30ක් `PROVIDER_REFERENCE.md` නැවත ලිවූ අතර, 26–28ක් README රූපසටහන් නැවත ලිවීය).

**ආරක්ෂක පරීක්ෂාව.** `check:pr-derived-paths` (`pr-test-policy` job එක) මඟින්
`config/quality/derived-paths/` හි family එකකට අයත් ගොනුවක් ස්පර්ශ කරන feature PR එකක් අසමත් කරයි:

| Family      | Files                                                                                                                                                                                                                                        | Rewritten by                                                                                                                                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; ජනනය කළ README SVG දොළහ; `skills/*/references/**`; custom block එකක් නොමැති `SKILL.md` ගොනු | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Writers (`release/v*`, `chore/derived-*`, සහ baselines සඳහා `chore/bank-ratchet-*`) නිදහස් කර ඇත; එසේම
එක් family එකක් සහ එහි අනුබද්ධ ගොනු පමණක් වෙනස් කරන PR එකක්ද නිදහස් කර ඇත ( `generated` සඳහා:
generator scripts, ඒවායේ tests, agent-skill inputs — `src/shared/constants/agentSkills.ts`, අතින් ලියූ
`skills/**` docs, `docs/openapi.yaml` — සහ `changelog.d/**`), උදාහරණයක් ලෙස hero layout වෙනසක් එහි
නැවත ජනනය කළ SVG එක සමඟ හෝ නැවත ජනනය කළ `SKILL.md` ගොනු කියවන test එකක් සහිත skills fix එකක්.
අතින් ලියූ `<!-- skill:custom-start -->` block එකක් සහිත `SKILL.md` එකක් family එකට අයත් නොවේ: එහි
custom block එක feature එකක් අසලම සංස්කරණය කළ හැකිව පවතී.

Orphan cleanup එකද families මත පදනම්ව විනිශ්චය නොකෙරේ: merge base එකේ එම mirror එක තිබූ අතර `<doc>` එක
PR හි head එකේ තවදුරටත් නොපවතී නම්, PR එකකට `docs/i18n/<locale>/<doc>` මකා දැමිය හැකි අතර,
එවැනි documents `sources` වෙතින් ඉවත් කිරීමට පමණක් `.i18n-state.json` සංස්කරණය කළ හැකිය. Guard එක
එම ගොනු `orphan-cleanup` යටතේ ලැයිස්තුගත කරයි. තවමත් පවතින document එකක mirror එක මකා දැමීම
තවදුරටත් violation එකක් ලෙස පවතී: එම state එක වෙනත් pipeline එකක් track නොකරන අතර,
`llm.txt` සහ `CHANGELOG.md` mirrors සඳහා වෙනම writers ඇත.

**එක් එක් gate mode එක සඳහා checks** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| පරීක්ෂාව                                                                    | `release` (push, schedule, release PR, local)                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                                          |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | සෑම skill එකක්ම generator output එකට සමාන විය යුතුය                                           | PR මඟින් සංස්කරණය කරන generated text (custom block එකෙන් පිටත) හෝ `references/` අඩංගු skills පමණි; එසේ නොමැති නම් `SKIP reason=pr-mode`                                                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | සෑම SVG එකක්ම එහි generator එකට සමාන විය යුතුය; සෑම spec එකකටම timings entry එකක් තිබිය යුතුය | PR මඟින් සංස්කරණය කරන artifacts පමණි; අනෙක් ඒවා `SKIP reason=pr-mode`; diff base එකක් නොමැති නම් → සෑම artifact එකක්ම තීරණය කෙරේ (fail-closed)                                                                                          |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | සෑම SVG එකක්ම                                                                                 | base එක විසඳිය හැකි විට PR මඟින් සංස්කරණය කරන SVG එකක් පමණි; `test-unit` හි shallow PR checkout එකට base එකක් නොමැති බැවින්, එහිදී පරීක්ෂාව `SKIP reason=base-unresolved` සමඟ මඟ හැරෙන අතර `check:generated-artifacts` සංසන්දනය භාර ගනී |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | සෑම spec එකකටම entry එකක් තිබිය යුතුය                                                         | SVG පරීක්ෂාවලට සමාන නීතියකි (නව spec එකක් median weight සමඟ ධාවනය වේ)                                                                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                               | bank නොකළ improvement එකක් අසමත් වේ (`_policy` හැර)                                           | improvement වාර්තා කෙරේ, කිසිවිටෙකත් failure එකක් නොවේ; regression එකක් තවමත් අසමත් වේ                                                                                                                                                  |

Release mode මඟින් split කිරීමට පෙර මෙම checks සතුව තිබූ verdicts, exit codes සහ messages තබා ගනී; උපරිම වශයෙන්
resolved mode එක නම් කරන එක් පේළියක් එක් කෙරේ (`[agent-skills-sync] mode=release (auto: local run)`)।
පරීක්ෂා කිරීම් node:test හි `{ skip: releaseOnlyUnlessTouched(...) }` option එක හරහා skip වන අතර, `check:test-masking` එය
report-only block එකක ලැයිස්තුගත කරයි (එය `.skip(` හෝ `{ skip: true }` නොවන බැවින් hard skip එකක් ලෙස ගණන් නොගනී)।
`check:generated-artifacts` base එක විසඳිය හැකි ස්ථානවල ධාවනය වේ: job
`lint` (`fetch-depth: 0`), `check:agent-skills-sync` ට වහාම පසුව. Local වශයෙන්,
`npm run check:generated-artifacts -- --mode=pr` මඟින් PR එකකදී එම පියවර මඟින් විනිශ්චය කරන දේ පෙන්වයි. `check:docs-counts` හි
provider-total cross-check එක ("Provider reference total (doc vs live modules)") counts gate එකේ කොටසක් වන අතර,
එම gate එකේම modes අනුගමනය කරයි.

පවුලකට අයත් නොවන ඒවා, හිතාමතාම: පුද්ගලයන් විසින් තීරණය කරන policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) සහ feature PR එකකට
code සමඟ එක්ව සංස්කරණය කිරීමට සිදු විය හැකි ceilings (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR එකක් frozen violation එකක් නිවැරදි කරන විට
pre-commit ESLint run මඟින් prune කරනු ලැබේ). `src/i18n/routeNamespaces.generated.json` ද generated වුවද feature PR වලම පවතී:
app එක එය run time හි import කරන බැවින් refresh එකක් ලැබෙන තෙක් බලා සිටිය නොහැක.

## Ratchet හැකිළීම් බැංකුගත කිරීම — පහළට යන දිශාව (#8584)

ratchet එක අර්ධ වශයෙන් පමණක් ස්වයංක්රීය වන අතර, ස්වයංක්රීයව ඇත්තේ වැරදි අර්ධයයි. සීමාවක් **ඉහළ දැමීම**
තත්පර දහයක් ගතවන අතින් සිදුකරන JSON සංස්කරණයක් වන අතර, අසමත් PR එකක අවහිරතාව ඉවත් කිරීමට ඇති වේගවත්ම ක්රමයයි.
සීමාවක් **පහළ දැමීමට** යමෙකු `--update` ධාවනය කර ප්රතිඵලය commit කළ යුතුය — තවද
`bank-ratchet-shrinks` job එක එක් කරන තෙක්, කිසිදු workflow එකක් එය ධාවනය කළේ නැත. මනින ලද ප්රතිවිපාකය
(2026-07-25): frozen ගොනු 18ක් දැනටමත් පේළි 800ක නව-ගොනු සීමාවට හෝ ඊට පහළින් තිබූ අතර, නරකම එක
132× විය (`src/shared/validation/schemas.ts`, පේළි 19ක් සඳහා 2,523ක සීමාවක්); සංකීර්ණත්ව උපරිමය
~37 rebaseline සටහන් හරහා `1794 → 2169` දක්වා ගමන් කළ අතර අඩුවීමක් තිබුණේ හරියටම එකක් පමණි
(−1); තවද "ඊළඟ චක්රයේ `--update` හරහා තද කරන්න" යන්න 31 වතාවක් ලියා, ක්රියාත්මක කර තිබුණේ
එක් වරක් පමණි. එය උපයා දුන් කේතයට වඩා දිගුකල් පවතින සීමාවක්, සම්පූර්ණ කළ සෑම
විභජනයක්ම ඊළඟට එම ගොනුව සංස්කරණය කරන අය සඳහා වර්ධන දීමනාවක් බවට නිහඬව පරිවර්තනය කරයි.

`nightly-release-green.yml` → **`bank-ratchet-shrinks`** job එක එම චක්රය වසයි:

|                 |                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| ධාවනය වන්නේ     | `schedule` (දිනකට 3×) + `workflow_dispatch` මත — හිතාමතාම `push` මත **නොවේ**                                       |
| මනින්නේ         | ඉහළම `release/vX.Y.Z`, `release-green` හි ඇති resolution + injection guard එකම භාවිතයෙන්                           |
| ලියන්නේ         | `check:file-size --update` සහ `check:complexity-ratchets --update` (දෙකම සැලසුමෙන් හැකිළීමට පමණක් සීමා වේ)         |
| සත්යාපනය කරන්නේ | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                           |
| යවන්නේ          | release branch එකට එරෙහිව සෑමවිටම වත්මන්ව පවතින එක් PR එකක් — බලයෙන් යාවත්කාලීන කෙරෙන අතර, කිසිවිටෙකත් spam නොකෙරේ |

බැංකුගත කිරීම එක් එක් push එකකට නොව batch වශයෙන් සිදු කරන්නේ එයට ප්රමාද අවශ්යතාවක් නොමැති බැවිනි (පැය 8ක් ඇතුළත
බැංකුගත කළ හැකිළීමක් ප්රමාණවත්ය), නමුත් එක් එක් merge එකකට ධාවනය කිරීමක් merge ව්යාපාර අතරතුර
PR branch එක නැවත නැවත ගොඩනඟා, සෑම වරකම සම්පූර්ණ ESLint පරීක්ෂාවකට ගෙවීමට සිදුවනු ඇත. හඳුනාගැනීම
push මත (`release-green`) පවතී; batch කරන්නේ බැංකුගත කිරීම පමණි.

### ආරක්ෂිත සත්යාපකය

job එක අධීක්ෂණයකින් තොරව baselines වෙත ලියන බැවින්, එය පිළිගත හැකි කරන්නේ `verify-ratchet-bank.mjs` ය.
එය `--update` පසු tree එක `HEAD` සමඟ diff කර, සෑම වෙනස්කමක්ම පහත දැක්වෙන ඒවායින් එකක් නොවේ නම්
**කිසිදු commit එකක් සෑදීමට පෙර job එක නවතයි** — කිසිදු PR එකක් විවෘත නොකරයි:

- `frozen` / `testFrozen` සංඛ්යාත්මක ඇතුළත් කිරීමක් **පහළ දැමීම** හෝ **ඉවත් කිරීම**
- `complexity-baseline.json` → `count` **පහළ දැමීම**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **පහළ දැමීම**

වෙනත් ඕනෑම දෙයක් අසමත් වේ: අංකයක් ඉහළ දැමීම, ඇතුළත් කිරීමක් එක් කිරීම, `cap`/`testCap` වෙනස් කිරීම, හෝ
`_rebaseline_*` සටහනක් මකා දැමීම/නැවත ලිවීම (එම සටහන් එක් එක්
උපරිමය පවතින්නේ ඇයිද යන්න පිළිබඳ විගණන වාර්තාව වන අතර, ගොනු ඇතුළත් කිරීම් තිබෙන `frozen` object එක තුළම ගබඩා කර ඇත).
සීමාවක් ඉහළ දැමිය හැකි bot එකක් පවතින තත්ත්වයට වඩා නිසැකවම නරක වනු ඇත. ප්රතිගමන
guard: `tests/unit/verify-ratchet-bank.test.ts`.

job එක කිසිවිටෙකත් `release/*` වෙත push නොකරයි — මනුෂ්යයෙකු PR එක merge කරන බැවින්, වැරදි මිනුමක්
සමාලෝචනයකින් තොරව ඇතුළත් විය නොහැක.

## අවසර ලැයිස්තු ප්රතිපත්තිය

පෙර සිට පවතින උල්ලංඝනයන් හේතුවෙන් අසමත් විය නොහැකි සෑම ගේට්ටුවක්ම ස්ථාවර අවසර ලැයිස්තුවක් භාවිත කරයි
(උදා., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). ප්රතිපත්තිය මෙයයි:

**මූලික හේතුව නිවැරදි කරන්න; උල්ලංඝනය පෙර සිට පවතින එකක් නම් සහ එම PR එක තුළ
නිවැරදි කළ නොහැකි නම් පමණක් අවසර ලැයිස්තුව භාවිත කරන්න.**

අවසර ලැයිස්තුවකට ප්රවේශයක් එක් කරන විට:

1. සාධාරණීකරණය සහිත අදහස් දැක්වීමක් එක් කරන්න.
2. ට්රැකින් ඉෂ්යුව වෙත යොමුවක් දක්වන්න (උදා., `// #3498 — Phase 2 feature, not yet implemented`).
3. උල්ලංඝනය නිවැරදි කරන එම PR එක තුළම ප්රවේශය ඉවත් කරන්න — සක්රිය උල්ලංඝනයක් තවදුරටත්
   යටපත් නොකරන යල්පැන ගිය ප්රවේශයක්ම දෝෂයකි (ක්රියාත්මක කළ පසු 6A.3 stale-enforcement මඟින්
   අනාථ අවසර ලැයිස්තු ප්රවේශයක් හේතුවෙන් ගේට්ටුව අසමත් වේ).

පරීක්ෂණ වේගයෙන් සමත් කරවීම සඳහා අවසර ලැයිස්තු ප්රවේශ එක් **නොකරන්න**. වර්ධනය වන අවසර ලැයිස්තුවක් සහිත හරිත ගේට්ටුවක් ගුණාත්මකභාවය පිළිබඳ ව්යාජ විශ්වාසයකි.

### ඔබගේ PR එකේ ගේට්ටුවක් අසමත් වූ විට

1. **ගේට්ටුවේ ප්රතිදානය ප්රවේශමෙන් කියවන්න** — නීතිය උල්ලංඝනය කළේ කුමන ගොනුව හෝ සංකේතයදැයි එය නිශ්චිතව පෙන්වයි.
2. **උල්ලංඝනය නිවැරදි කරන්න** — බොහෝ ගේට්ටු නිර්ණායක ගොනු පද්ධති පරීක්ෂා වන බැවින් කේතය නිවැරදි වූ විගස සමත් වේ.
3. **උල්ලංඝනය පෙර සිට පවතින එකක් නම්** (එනම්, ඔබ එය හඳුන්වා නොදුන්නත් ගේට්ටුව දැන් එය ආවරණය කරන්නේ නම්): සාධාරණීකරණ අදහස් දැක්වීමක් සහ ට්රැකින් ඉෂ්යුවක් සහිත අවසර ලැයිස්තු ප්රවේශයක් එක් කරන්න.
4. **ගේට්ටුව රැචට් එකක් නම්** (ආවරණය, ESLint අනතුරු ඇඟවීම්, අනුපිටපත්භාවය, සංකීර්ණත්වය):
   ඔබගේ වෙනස්කම මිනුම වඩා නරක කර ඇත. යටින් පවතින ගැටලුව නිවැරදි කරන්න, නැතහොත් (ඉතා දුර්ලභ අවස්ථාවක) `npm run quality:ratchet -- --update` ක්රියාත්මක කරන්න
   වෙනස්කම චේතනාන්විත නම් සහ මිනුමේ පිරිහීම පිළිගත හැකි නම් පමණි — එයට හේතුව PR විස්තරය තුළ ලේඛනගත කරන්න.
5. **උපදේශාත්මක ගේට්ටු** (`continue-on-error: true`) තොරතුරු ලබාදීම සඳහා පමණි — ඒවා
   merge වීම අවහිර නොකරන නමුත් CI සාරාංශයේ දිස් වේ. ඒවා කෙසේ වෙතත් නිවැරදි කරන්න.

---

## නව Gate එකක් එක් කිරීම

1. `scripts/check/check-<name>.mjs` (හෝ `.ts`) සාදන්න. ප්රතිපත්ති gate 0/1 සමඟ පිටවෙයි.
   Ratchet-ආකාරයේ gate, `collect-metrics.mjs` හරහා `quality-metrics.json` වෙත metric එකක් නිකුත් කරයි.
2. `package.json` වෙත `"check:<name>": "node scripts/check/check-<name>.mjs"` එක් කරන්න.
3. සුදුසු job එක යටතේ `.github/workflows/ci.yml` තුළ එය සම්බන්ධ කරන්න
   (ප්රතිපත්තිය → `lint` හෝ `docs-sync-strict`; ratchet → `quality-gate`).
4. එයට අවසර ලැයිස්තුවක් තිබේ නම්, යල්පැනගිය ඇතුළත් කිරීම් ස්වයංක්රීයව හඳුනාගැනීමට
   `scripts/check/lib/allowlist.mjs` වෙතින් `reportStaleEntries()` යොදන්න.
5. gate එකේ හඳුනාගැනීමේ තර්කය ආවරණය කරමින් `tests/unit/build/` තුළ පරීක්ෂණයක් ලියන්න.
6. මෙම ලේඛනය යාවත්කාලීන කරන්න (අදාළ job වගුවට පේළියක් එක් කරන්න).

---

## Agent මෙවලම්කරණය: LSP-in-the-loop (තෝරාගත හැකි)

CI gate වලට අමතරව, OmniRoute විසින් **තෝරාගත හැකි** `agent-lsp` මූලික සැකිල්ලක්
(ව්යාපෘති මට්ටමේ `.mcp.json`, Fase 7 Task 15) සපයයි. coding agent වෙත TypeScript language server එකක්
නිරාවරණය කිරීමට `.mcp.json` සාදන්න, එවිට ඔවුන් code ලිවීමට **පෙර** symbol /
diagnostic විසඳයි — එය "invented symbol" දෝෂ මූලාශ්රයේදීම අඩු කරන
`typecheck:core` සඳහා compile-before-claim සහායකයකි. එය හිතාමතාම
ස්වයංක්රීයව load නොවේ (ඔබ MCP↔LSP bridge එක තෝරා සත්යාපනය කරයි); බිඳුණු ඇතුළත් කිරීමක්
connection error එකක් log කිරීම පමණක් කරන අතර session කිසිවිටෙක බිඳ නොදමයි.

---

## තාර්කීකරණ පසුබැසි ලැයිස්තුව (ROI සමාලෝචනය — අදියර 9 රැල්ල 3)

මෙම ඉන්වෙන්ටරිය 2026-06-17 දින `ci.yml` සමඟ ප්රතිසන්ධානය කරන ලදී (පෙර අනුවාදයේ
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` ඇතුළත් නොවීය). ප්රතිසන්ධානය කළ කට්ටලය පිළිබඳ ROI
සමාලෝචනයකින් පහත තාර්කීකරණ අපේක්ෂකයන් හඳුනා ගන්නා ලදී. **ඒකාබද්ධ කිරීම් යාන්ත්රික CI
වෙනස්කම් වන අතර; flip/drop තීරණ ක්රියාකරු සඳහා වෙන් කළ ප්රතිපත්ති තීරණ වේ.** පහත කිසිවක්
තවම යෙදවා නොමැත.

**ඉහතද ලේඛනගත කර නොමැති දේවල්** (උපදේශාත්මක, අඩු සංඥා): `docs-lint` job එක
(markdownlint + Vale, සම්පූර්ණ job එකම `continue-on-error`) සහ ස්වාධීන scanner workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` `quality-baseline.json` තුළ
ඇති නමුත් `ci.yml` තුළ blocking ratchet එකකට සම්බන්ධ කර නැත — එම මිනුම දැනට අනාථ වී ඇත.

### ඒකාබද්ධ කිරීම / අනුපිටපත් ඉවත් කිරීම (යාන්ත්රික, අඩු අවදානම)

සෑම අපේක්ෂකයෙකුම 2026-06-17 දින සජීවී gate තත්ත්වයට එරෙහිව වලංගු කරන ලදී (විශ්වාස කරන්න—නමුත්
තහවුරු කරන්න); "පැහැදිලි" ඒකාබද්ධ කිරීම් කිහිපයක් ණය සැඟවූ බවත් ඒවා **පිරිසිදු drop-in
විකල්ප නොවන** බවත් හෙළි විය.

- **`check:docs-sync` දෙවරක් ක්රියාත්මක වේ** — `lint` job එකේ ස්වාධීනව සහ `check:docs-all` (`docs-sync-strict`) තුළ නැවතත්, එමෙන්ම husky pre-commit hook එකේද. ✅ **සම්පූර්ණයි** — ස්වාධීන `lint` invocation එක ඉවත් කරන ලදී.
- **CVE ස්කෑන් කිරීම** — ❌ **පිරිසිදු ඒකාබද්ධ කිරීමක් නොවේ.** `audit:deps` මඟින් ඉහළ සහ critical උපදේශන (PR නොවන runs මත සහ dependency manifest එකක් වෙනස් කරන pull requests මත) මෙන්ම lockfiles පහම හරහා අසම්පූර්ණ audits අවහිර කරයි. `check:vuln-ratchet` (osv) මඟින් check-in කර ඇති baseline එකට සාපේක්ෂව _regression_ එකක් වූ විට අසමත් වන අතර, අවශ්ය විට missing measurements ප්රතික්ෂේප කරයි. ස්ථාවර npm severity threshold එක, ස්වාධීන package audit receipts සහ OSV baseline පරීක්ෂාව රඳවා ගැනීමට දෙකම තබා ගන්න.

### Dependency advisory exceptions

`config/quality/dependency-audit-exceptions.json` තුළ `audit:deps` සහ
`check:vuln-ratchet` මඟින් fix එකක් යෙදිය නොහැකි අතරතුර පසෙක තබන උපදේශන අඩංගු වේ
(`scripts/lib/dependency-audit-exceptions.mjs`). ප්රවේශයකින් එක් අනුවාදයකට අඩු එක් package එකක්,
එය ආවරණය කරන GHSA ids, එය අවශ්ය කිරීමට අවසර ඇති dev parents, `expiresAt`, tracking issue එකක්
සහ හේතුවක් නම් කරයි. ප්රවේශයක් අදාළ වන්නේ පහත සියල්ල සත්ය වන තුරු පමණි:

- එම lockfile එකේ fix එකට අඩු package එකේ සෑම පිටපතක්ම `dev: true` වන අතර, ලැයිස්තුගත කර ඇති dev parents මඟින් පමණක් අවශ්ය කර තිබිය යුතුය (production path එකක් තිබේ නම් gate එක අසමත් වේ);
- උපදේශනය ලැයිස්තුගත කර ඇති අතර critical නොවිය යුතුය (නව හෝ critical උපදේශනයක් තවමත් අවහිර කරයි);
- එය කල් ඉකුත් වී නොතිබිය යුතු අතර, `retireWhenLatest` තුළ ඇති නවතම releases තවමත් fixed major එක මත රඳා නොසිටිය යුතුය.

ප්රවේශයක් එක් කිරීම හෝ දිගු කිරීම හිමිකරුගේ තීරණයකි. වත්මන් ප්රවේශය: 8.0.0 ට අඩු `tar` (#21921).

- **Cycle හඳුනාගැනීම** — ✅ **සම්පූර්ණයි** (#15159 G-01/G-02). මෙහි පැරණි පෙළ `check:cycles` "හරිත, curated" gate එකක් ලෙස හැඳින්වූ අතර, `check:circular-deps` (dpdm) මඟින් cycles 91ක් වාර්තා කළ නිසා එය blocking ලෙස තබා ගැනීම සාධාරණීකරණය කළේය. එම හරිත තත්ත්වය **ව්යාජ හරිතයක්** විය: `check:cycles` උපනාමාවලි 5ක් (ගොනු 450ක්) පරීක්ෂා කර, static `import|export … from` පමණක් ගැළපූ අතර, සෑම `@/` සහ `@omniroute/open-sse/` specifier එකක්ම ඉවත් කළ නිසා, repository එකේ ප්රධාන වූ dynamic-import + alias cycles දැකිය නොහැකි විය. එය නිවැරදි කර ඇත: gate එක දැන් `src` + `open-sse` (ගොනු 5023ක්) හරහා ගමන් කරයි, TypeScript AST එකෙන් specifiers එකතු කරයි (`import("…")` ගණනය වන අතර type-position `typeof import("…")` ගණනය නොවේ), සහ tsconfig `paths` resolve කරයි. එය 0ක් නොව cycles **14**ක් සොයා ගනී. Gate PR එකකින් පෙර පැවති cycles 14ක් නිවැරදි කළ නොහැකි බැවින්, `check:cycles` දැන් **ratchet** එකකි (`--ratchet`, `quality-baseline.json` හි ceiling `metrics.cycles.value = 14`, `direction: down`) — එය _regression_ එකක් අවහිර කරන අතර ගණන අඩු විය හැක්කේ පමණි. CI මඟින් `npm run check:cycles:ratchet` ක්රියාත්මක කරයි. අඩු කිරීම **A-01** සමඟ සිදු වේ. `check:circular-deps` (dpdm) වඩා පුළුල් දෙවන මතයක් ලෙස advisory මට්ටමේ පවතී.
- **Complexity** — ✅ **සම්පූර්ණයි** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): එක් ESLint ගමනක්, ruleId අනුව ගණනය කරයි, එබැවින් cyclomatic+max-lines සහ cognitive baselines ස්වාධීනව පවතී; තනි `check:complexity` / `check:cognitive-complexity` local `--update` සඳහා තවමත් පවතී.
- **`/api` anti-hallucination** — ✅ **සම්පූර්ණයි** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` හි එක් FS inventory එකක්, openapi-routes + docs-symbols තවමත් ස්වාධීනව වාර්තා කරයි; තනි checks local runs සඳහා තවමත් පවතී.
- **`check:node-runtime` jobs 11ක ක්රියාත්මක වේ** — ⚠️ **අඩු ROI.** සෑම එකක්ම වෙනම runner එකක් වන අතර check එක <1s; ලාභය ~10sක් පමණ වන නමුත් අඩු වියදම් per-job guard එකක් අහිමි වේ. මෙම churn එක වටින්නේ නැත.
- **CI lint මත `typecheck:noimplicit:core`** — ✅ **lint job එකෙන් ඉවත් කරන ලදී** (advisory `continue-on-error` විය); blocking type surface එක `typecheck:core` + `check:type-coverage` වේ. Local script එක රඳවා ඇත.

### Flip / තීරණය කරන්න (ක්රියාකරුගේ ප්රතිපත්තිය)

- `check:openapi-security-tiers` (advisory) — ❌ **පිරිසිදුව flip කළ නොහැක.** එය 0 ලෙස අවසන් වුවත්, `LOCAL_ONLY_API_PREFIXES` යටතේ ඇති `traffic-inspector` routes කිහිපයක `x-loopback-only: true` annotation නොමැති බවට අනතුරු අඟවයි. එය බලාත්මක කිරීමට පෙර එම annotations `openapi.yaml` වෙත එක් කළ යුතුය.
- `typecheck:noimplicit:core` (advisory) — blocking `check:type-coverage` ratchet මඟින් බොහෝ දුරට ආවරණය වී ඇත. එය ratchet එකක් බවට flip කරන්න හෝ අතිරික්ත දෙවන `tsc` pass එක ඉවත් කරන්න.
- `test:vitest:ui` (දැන් **blocking**) — පෙර සිට පැවති failures `vitest.config.ts` තුළ `// #8618` tracking comments සමඟ පැහැදිලිව බැහැර කර ඇත; නව failures job එක අසමත් කරයි.
- `check:secrets` (gitleaks, ලේඛනගත false-positives 3කට ratchet එක 3කදී freeze කර ඇත) — 0ට ළඟා වීමට එම 3 allowlist කරන්න, නැතහොත් advisory මට්ටමට පහත දමන්න. GitHub native secret-scanning + `check:public-creds` සමඟ අතිච්ඡාදනය වේ.
- `check:pr-evidence` (blocking, PR-body prose grep කරයි) — false-positive අවදානම ඉහළය; එය ඉවත් කළහොත් Hard Rule #18 බලාත්මක කිරීම දුර්වල වන බැවින්, මෙය සැබෑ ප්රතිපත්ති තීරණයකි.
- `semgrep` (advisory standalone) — OWASP families සඳහා CodeQL සමඟ අතිච්ඡාදනය වේ; එහි baseline එක ratchet එකකට සම්බන්ධ කරන්න හෝ ඉවත් කරන්න.

## සම්බන්ධිත ලේඛන

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — යතුරු-සමුහ සමානතා ගේට්ටුව

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
සෑම `src/i18n/messages/<locale>.json` එකකම leaf යතුරු සමුහය `en.json` සමඟ සසඳා, යතුර එක් කළේ කවදාද යන්න නොසලකා, කිසියම් අස්ථානගත හෝ අතිරේක leaf එකක් තිබේ නම් අසමත් වේ. `__MISSING__:` placeholder යතුරු පවතින ඒවා ලෙස ගණන් ගනී (ඒවායේ අන්තර්ගතය ratio gate හි කාර්යභාරය වේ). මෙය diff මත පදනම් වූ/ප්රතිශත මත පදනම් වූ gate දෙකෙහි සම්පූර්ණ ප්රතිපූරකයයි: `check-ui-keys-coverage` සෑම locale එකක් සඳහාම 80 % අවම සීමාවක් බලාත්මක කරයි (යතුරු ~13,000කින් 43ක් අස්ථානගත වුවද 99.7 % ලෙස කියවිය හැක) සහ `check-new-key-coverage` විනිශ්චය කරන්නේ PR එකක් `en.json` වෙත එක් කරන යතුරු පමණි. Locale batch එකක් එහි branch එක cut කරන දිනයේ `en.json` වෙතින් ජනනය කර දින ගණනක් පරිවර්තනය කරන අතර base එක නව යතුරු එක් කරමින් පවතී; batch PR එකම යතුරක්වත් එක් නොකරන බැවින් siblings දෙකම batch 1 (#13044) locale නවයක යතුරු 43කින් අඩුවෙන් පැමිණි විට සහ batch 2 (#13660) locale අටක යතුරු 10කින් අඩුවෙන් පැමිණි විට (2026-09-15) නිහඬව සිටියේය. රතු ප්රතිඵලයක් `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` මඟින් නිවැරදි කරන්න; `extra` leaf එකක් යනු source එක එය ඉවත් කර ඇති බවයි — `sync-ui-keys` එය ඉවත් කරයි (`--prune-extra`, පෙරනිමිය). `--warn` අසමත් නොකර වාර්තා කරයි.
`--catalog=cli` මඟින් `bin/cli/locales` හරහා එකම සැසඳීම සිදු කරයි (`npm run i18n:check-keys:cli`); පියවර දෙකම `i18n-ui-coverage` job එක තුළ පවතී. මෙම absolute check එක release mode සඳහා පමණි: feature PR එකක් `SKIP reason=pr-mode` දකින අතර fix එක සිදු වන්නේ release refresh එකකදී හෝ translation wave එකකදී මිස feature PR එකකදී නොවේ; locale catalogs වෙනස් කරන PR එකක් සෑම catalog එකක්ම merge base එකට එරෙහිව විනිශ්චය කරයි (job `i18n-ui-coverage` යටතේ "Two modes" බලන්න).

#### `check-new-key-coverage` — නව-යතුරු i18n gate

`check-ui-value-drift` හි සහෝදරයාය. එය පරිවර්තන පසුපස තබා **නැවත ලියන ලද** English value එකක් හඳුනා ගනී; මෙය සමහර locale වෙත කිසිදා නොලැබුණු **එක් කළ** English key එකක් හඳුනා ගනී.

`check-ui-keys-coverage` හට මෙම පන්තිය දැකිය නොහැක: එය සෑම locale එකක් සඳහාම ප්රතිශත අවම සීමාවක් බලාත්මක කරන අතර, leaf ~13,000කින් යතුරු එකොළහක් අස්ථානගත වුවද coverage 99.9%ක් වේ. භාෂාවකට එක් ප්රතිශතයකට "මෙම feature එක පරිවර්තනය නොකර නිකුත් විය" යන්න ප්රකාශ කළ නොහැක — සම්පූර්ණ feature එකක් කිසිදු පෙළකින් තොරව නව locale එකකට එක් වී එම සංඛ්යාව කිසිදා වෙනස් නොකර සිටිය හැක.

එය සටහන් කරන සිදුවීම මෙයයි: Orchestration Canvas හි Phase 3 එවකට පැවති locale 42 පුරා සිය යතුරු එකොළහ පරිවර්තනය කළේය. පැය කිහිපයකට පසුව EU-language batch (#13044) මඟින් repo එක locale 51ක් දක්වා ගෙන ගිය අතර, අලුතින් එක් වූ locale නවය (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) වෙත ඒවා කිසිදා නොලැබුණි. `deepMergeFallback` අස්ථානගත key එකක් සඳහා English ආදේශ කරන බැවින්, අසාර්ථක ආකාරය හිස් UI එකක් නොව පරිවර්තනය නොකළ UI එකක් විය — එය සැබෑ වූ අතර සැලසුමෙන්ම නිහඬ විය.

එහි සහෝදරයා මෙන්ම මෙයද **diff-aware** වන අතර, merge base හි English එක working tree එකට එරෙහිව සසඳයි; එබැවින් පෙර සිට පැවති හිස්තැන් ස්ථාවරව තබා gate එක සක්රිය කිරීමට migration එකක් අවශ්ය නොවීය.

**`__MISSING__:<english>` marker එකක් මෙය සපුරාලන්නේ නැත (2026-09-17 සිට).** පෙර එය ලේඛනගත කළ deferral එක විය — runtime එක නිවැරදි English වෙත fallback වේ — එහෙත් 2026-09-16 දින feature PR අටක් යතුරු 61ක් එක් කර ඒවා පරිවර්තනය කරනවා වෙනුවට locale 65ම තුළ marker එක යෙදූ බැවින්, මෙම gate එක ඒ සෑම එකක්ම පිළිගත්තේය, කිසිවක් PR අවහිර නොකළේය, පසුව අවහිර කරන real-translation ratio gate එක release tip හි සියලු දෙනා සඳහා අසමත් විය (pt-BR 3.2 % > 2.5 % + 0.5). Marker එකක් දැන් අස්ථානගත පරිවර්තනයක් ලෙස විනිශ්චය කරයි. 2026-11-13 සිට release mode පමණි: feature PR එකක් `SKIP reason=pr-mode` දකින අතර release PR (`BASE_REF=origin/main`) මඟින් cycle එක එක් කළ සෑම යතුරක්ම gate එක විනිශ්චය කරයි. රතු ප්රතිඵලයක් release refresh එකකදී හෝ translation wave එකකදී `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` මඟින් නිවැරදි කරන්න, නැතහොත් `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, `OMNIROUTE_TRANSLATION_*` env නොමැතිව ආරම්භ වීම ප්රතික්ෂේප කරයි) මඟින් සියලු locale සමාන්තරව ක්රියාත්මක කරන්න. English ලෙසම පැවතිය යුතු යතුරක් (pin කළ product/engine/flag නාමයක්) `scripts/i18n/untranslatable-keys.json` තුළට අයත් වන අතර marker එකක් පිටුපස කිසිදා නොතැබිය යුතුය. `vi` marker සම්පූර්ණයෙන්ම තහනම් කරයි (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — නවතා තැබූ පරීක්ෂණ gate

`vitest.config.ts` හි `exclude` ලැයිස්තුවේ ඇති ගොනුවක් ධාවනය නොවන test එකක් වන අතර, tree එක කියවන ඕනෑම අයෙකුට එය coverage ලෙස පෙනේ. `// #8618 — pre-existing failure; remove this exclusion when fixed` යන comment එක පිටුපස ගොනු හැට දෙකක් එකතු වී තිබුණි. Issue #8618 2026-08-11 දින වසා දැමූ විට, එය අනුගමනය කළ ලැයිස්තුව entries 45කින් 62ක් දක්වා වර්ධනය වී තිබූ අතර, අලුත් සෑම එකක්ම මියගිය issue එකක් වෙත යොමු වන comment එකක් උරුම කරගෙන තිබුණි. ලැයිස්තුව අවසානයේ ගොනුවෙන් ගොනුව මැන බැලූ විට (#13204), **62න් 51ක් source එක වෙනස් නොකර වත්මන් tree එකට එරෙහිව සමත් විය**.

සැබෑ ගොනුවකට resolve වන සෑම exclusion එකක්ම (a) tracking issue එකක් නම් කළ යුතු අතර (b) මැනූ status එක සමඟ `config/quality/vitest-exclusions.json` තුළ පෙනී සිටිය යුතු බව gate එක ඉල්ලා සිටී. එමඟින් එකක් එක් කිරීම 60-entry array එකකට තවත් එක් පේළියක් එක් කිරීම වෙනුවට, වෙන් කළ ගොනුවක review කළ හැකි diff එකක් වේ. එය excluded tests නැවත ධාවනය නොකරයි — ඒ සඳහා විනාඩි ~10ක් වැය වන අතර periodic job එකකට අයත් වේ; inventory එක සෑම එකක්ම අවසන් වරට මැනූ වේලාව සටහන් කරයි.
