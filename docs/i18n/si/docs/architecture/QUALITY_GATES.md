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

## ගේට් ඉන්වෙන්ටරි සහ ක්‍රියාත්මක කිරීමේ පැතිකඩ

### අපේක්ෂක ඇතුළත් කිරීම

CI සහ Quality Gates කාර්ය ප්‍රවාහයන් එක් එක් ස්ථාවර තීන්දුවක් නිකුත් කරයි: `Gate / CI` සහ `Gate / Quality`. ඔවුන්ගේ අනුවාදගත ඇතුළත් වීමේ ප්‍රතිපත්තිය අවශ්‍ය හෝ උපදේශන ලෙස සෑම ඉහළ ප්‍රවාහ රැකියාවක්ම ගණන් කරයි. අදාළ අවශ්‍ය කාර්යයක් සාර්ථක විය යුතුය: අතුරුදහන්, අවලංගු, මඟ හැරුණු, පොරොත්තු සහ නොදන්නා ප්‍රතිඵලවලට PASS පිහිටුවිය නොහැක. වලංගු ලේඛන-පමණක් හෝ නාමාවලිය-පමණක් වර්ගීකරණයක් කේත මංතීරුවක් අදාළ නොවන බවට පත් කළ හැක; කේතයක් නොමැති PR එකක් ඒ වෙනුවට `test-doc-pinned` කාර්යයට (තත්ත්වය `pr-without-code`) ණයයි; PR කෙටුම්පතක් පිළිගත් අපේක්ෂකයෙකු නොවේ. `hotfix` ලේබලයක් සාක්ෂි අත්හරින්නේ නැත.

කාර්ය ප්‍රවාහ දෙකම PRs main/release ශාඛාවලට ආවරණය කරයි, `main` වෙත තල්ලු කරයි, අතින් යැවීම සහ සමූහ සිදුවීම් ඒකාබද්ධ කරයි. තල්ලු කිරීම, යැවීම සහ ඒකාබද්ධ-කණ්ඩායම සම්පූර්ණ තේරීම ධාවනය කරන්න. `release/**` වෙත තල්ලු කිරීම් ඒවා ආරම්භ නොකරන්න (2026-10-18): සෑම වෙනස්කමක්ම දැනටමත් එහි PR මත න්‍යාසය ධාවනය කර ඇති අතර ඒකාබද්ධ කළ සංයෝජනය වන්නේ Release-Green's job (`docs/ops/RUNNER_BOX.md` → Hosted lane) ය. ගෑරුප්පු සහ ඒකාබද්ධ කණ්ඩායම් වෙනත් ආකාරයකින් ස්වයං-සත්කාරක ධාවකයන් තෝරා ගන්නා රැකියා සඳහා සත්කාරක ධාවකයන් භාවිතා කරයි; ප්‍රමාණවත් සත්කාරක ධාරිතාව ප්‍රචාරණයට පෙර සත්‍යාපනය කළ යුතුය.

සාමාන්‍ය PR එකක් වේගවත් තේරීම ක්‍රියාත්මක කරයි. ඇතුළත් වීමේ ප්‍රතිපත්තියේ `full-code` මංතීරු (පැකේජ පුරාවස්තු, Electron දුම, Bun SQLite, පරිසර පද්ධතිය සහ ප්‍රොටෝකෝල සේවාලාභීන්) ධාවනය වන්නේ Mergify පෝලිම් කෙටුම්පතක් මත හෝ සම්පූර්ණ ධාවන කාලයකදී පමණි: `gh workflow run ci.yml --ref <branch>`. ඒකාබද්ධ කිරීමේ කට්ටලය (`test-integration`, කැබලි දෙකක්) 2026-11-28 දින එම මංතීරුවලින් ඉවත් වී සෑම සූදානම් කේතයක්ම PR මත ධාවනය වේ: එය omni-පෝලිම් කණ්ඩායම තුළ පමණක් ධාවනය වන අතර, ඒකාබද්ධතා පරීක්ෂණයක් බිඳ දැමූ PR තනිව කොළ සහ කණ්ඩායම තුළ රතු විය.

බ්‍රවුසරය E2E (`test-e2e`, කැබලි නවයක්, කොන්දේසිය `e2e-surface`) එම හේතුව නිසාම 2026-11-29 දින ඒවා අත්හැරියේය: #21442 උපකරණ පුවරුවේ මාදිලියක් වෙනස් කර, තමන්ගේම CI මත E2E මඟ හැර omni-පෝලිම් කණ්ඩායම තුළ පිරිවිතරයක් අසාර්ථක විය. සම්පූර්ණ ධාවනයක් තවමත් පරීක්ෂණ-පමණක් නොවන කේතය සමඟ සෑම වෙනසකටම එය ධාවනය කරයි. සූදානම් PR එය ධාවනය කරයි, සහ `Gate / CI` එය අවශ්ය වේ, වෙනස E2E මතුපිට ස්පර්ශ කරන විට; අනෙක් PRs එය මඟ හරින්න. මතුපිට එක් වර්ගීකරණ ප්‍රතිදානයකි, `e2eSurface` ( `scripts/quality/classify-pr-changes.mjs` හි`touchesE2eSurface()` ), රැකියාවේ `if` සහ ඇතුළත් වීමේ තත්ත්වය යන දෙකින්ම කියවනු ලැබේ. එය පාදක තුඩට උඩින් PR වෙනස් වන දේ කියවයි: ඒකාබද්ධයේ ගොනු එහි පළමු මාපිය (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` සමඟ සම්මත කරන ලද) ට එරෙහිව ධාවනය පරීක්ෂා කරයි. අනෙක් කොඩි `base.sha..head.sha` කියවයි, සහ එහි පාදයට පිටුපසින් ඇති PR එකක එම වෙනසද ලැයිස්තුගත කරයි, ආපසු හරවා, ශාඛා ලක්ෂ්‍යයේ සිට පාදම වෙනස් වූ දේ (#21344, 103 පිටුපසින්: 8ට එරෙහිව ගොනු 333). ඒකාබද්ධ කිරීමේ වගකීම් ලැයිස්තුව කියවිය නොහැකි විට, `e2eSurface` යනු `true` වේ. මතුපිට:

- අතුරුමුහුණත: `ui` වෙනස් කිරීමේ වසම (`src/app/(dashboard)/**` සහ `src/shared/components/**`), `src/app/api/**` නොමැතිව සහ මාර්ග හසුරුවන්නන් නොමැතිව ඉතිරි `src/app/**` (උපකරණ පුවරුවෙන් පිටත පිටු, පිරිසැලසුම්, `globals.css`, දෝෂ පිටු) සහ විකුණුම් කට්ටලය `packages/ui-kit/**`, සෑම අවස්ථාවකදීම ඔවුන්ගේ පරීක්ෂණ සහ ලේඛන නොමැතිව;
- සෑම පිටුවක්ම හරහා යන ඇතුළත් කිරීම්: `src/proxy.ts` සහ `src/server/authz/**` (authz නල මාර්ගය සෑම පිටුවකටම ප්‍රවේශය තීරණය කරයි, `/login` වෙත යන මාර්ගය ඇතුළත් වේ), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` හෝ `@playwright/test` bump එකක් යෙදුම හෝ කට්ටලයේම ධාවකය වෙනස් කරයි), සහ test `src/i18n/request.ts` සහ `src/i18n/routeNamespaces.generated.json` නොමැතිව
- කට්ටලයේම ගොනු: එහි ඇති `*.test.*` ගොනු නොමැතිව `tests/e2e/**` (`ecosystem`, `protocol-clients` සහ `system-failover` වෙනත් රැකියාවලට අයත් වේ; Playwright හි `testMatch` `**/*.spec.ts` වේ, එබැවින් සැලකිය යුතු වන්නේ ඔවුන් ආනයනය කරන පිරිවිතර සහ ඒවා අසල ඇති මොඩියුලයන් වේ) `config/quality/e2e-timings.json` `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs` Playwright `scripts/dev/run-next-playwright.mjs`.

හිතාමතාම අත්හැර දමා ඇත, එබැවින් එවැනි PR තවමත් E2E පිරිවිතර මුලින්ම හමුවන්නේ සර්ව පෝලිම් කාණ්ඩයේ:

- `package.json` පමණක්: එහි ස්ක්‍රිප්ට් නිතර වෙනස් වන අතර යෙදුම වෙනස් නොකරයි (පරාධීන බම්ප් එකක් ද වෙනස් වේ `package-lock.json`, එය ගණන් ගනී);
- `public/**`: සේවාදායකය විසින් සේවය කරන ස්ථිතික ගොනු;
- `src/i18n/messages/**`: නාමාවලිය-පමණක් වෙනස කේතය නොවේ, එබැවින් E2E කාර්යයට අවශ්‍ය ගොඩනැගීම ඒ සඳහා ක්‍රියාත්මක නොවන අතර පරිවර්තන තරංගය නිකුත් කිරීමට අයත් වේ;
- එම මාර්ගවලින් පිටත හවුල් කොකු සහ ගබඩා: ආයාත ප්‍රස්ථාරයකින් තොරව කිසිදු මාර්ග උපසර්ගයක් ඒවා සීමා නොකරයි;
- පසුපෙළ කේතය: `src/app/api/**` සහ සෑම ඊළඟ මාර්ග හසුරුවන්නක්ම (`route.ts`, `.tsx`, `.js`, `.mjs`) `src/app/**` යටතේ වෙනත් තැනක, `src/app/a2a/route.ts` සහ `src/app/healthz/route.ts` වැනි. `src/app/(dashboard)/**` යටතේ හසුරුවන්නෙකු `ui` වසම තුළ රැඳී සිටියි.

PRs මෙම තත්වයේ සිට `Gate / CI` පෙර කොටස් නවයට ණයයි, මතුපිට PRs විශේෂාංගයට අමතරව:

- PR `main` වෙත මුදා හැරීම, එය කෙටුම්පතෙන් ඉවත් වූ පසු: එහි ඒකාබද්ධ කිරීමේ වගකීම සම්පූර්ණ චක්‍රය දරයි;
- සමමුහුර්ත-ආපසු PRs (ඊළඟ `release/vX.Y.Z` වෙත `main` ) එහි ඒකාබද්ධ කිරීම අතුරු මුහුණත් ගොනුවක් හෝ ඉහත ඇතුළත් කිරීම් වලින් එකක් ගෙන එයි;
- එය `config/quality/e2e-timings.json` වෙනස් වන විට `chore/derived-refresh` සිට රොබෝ PR.

සෑම JSON කුවිතාන්සියක්ම පරීක්ෂා කළ SHA, කාර්ය ප්‍රවාහ ධාවනය සහ උත්සාහය හඳුනා ගනී. CLI checkout/event SHA නොගැලපීම ප්‍රතික්ෂේප කරයි. කාර්ය ප්‍රවාහ පරීක්‍ෂණ මගින් ප්‍රතිපත්ති සාමාජිකත්වය තීරන කාර්යයේ `needs` ලැයිස්තුවට බැඳී ඇත, එබැවින් නව හෝ ඉවත් කරන ලද මංතීරුවක් නිහඬව අතුරුදහන් විය නොහැක. රිසිට්පත් ඔවුන්ගේම කාර්ය ප්‍රවාහය ආවරණය කරයි, ප්‍රකාශනය, යෙදවීම හෝ පවතින උපදේශක ස්කෑනරයක අභ්‍යන්තරය නොවේ. ශාඛා නීතිවල චෙක්පත් නාම දෙකම සක්රිය කිරීම වෙනම පරිපාලනමය වෙනසක් වේ; මෙම රැකියා එකතු කිරීමෙන් ශාඛාවක් ආරක්ෂා නොවේ.

### පෝලිම ඒකාබද්ධ කරන්න

> **2026-11-19: Mergify ඒකාබද්ධ කිරීමේ පෝලිම විශ්‍රාම ගොස් ඇත** (අයිතිකරුගේ තීරණය). `.mergify.yml` තවදුරටත් පෝලිමක් නිර්වචනය නොකරන අතර අදින්න ඉල්ලීමක් ඒකාබද්ධ කරන හෝ නැවත ලියන Mergify විධාන ප්‍රතික්ෂේප කරයි. Release PRs "සක්‍රීය නිකුතුවේදී හරිත දොරටු අවශ්‍යයි" (`Gate / CI` + `Gate / Quality`) නිධිය යටතේ අතින් ඒකාබද්ධ කරනු ලබන්නේ සජීවී මාදිලියේ සර්ව පෝලිම ක්‍රියාත්මක වන තෙක් සහ ඉන් පසුව ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). පහත විස්තර කර ඇති Mergify කෙටුම්පත් වල කාර්ය ප්‍රවාහ හැසිරවීම තවමත් `ci.yml` සහ `quality.yml` හි ඇත, නමුත් Mergify කෙටුම්පතක් තවදුරටත් විවෘත නොවේ.

`queue` ලේබලය Mergify පෝලිමට (`.mergify.yml`) PR යවයි. Mergify විසින් `mergify/merge-queue/` ශාඛාවක් මත PR කෙටුම්පතක් විවෘත කරයි, CI එහි සම්පූර්ණ තේරීම ධාවනය කරයි, සහ `Gate / CI`, `Gate / Quality` සහ `Merge integrity (changelog + generated skills)` සමත් වූ විට මුල් PR ඒකාබද්ධ වේ.

dequeue එකකින් පසු, push එකක් සෑම විටම PR ඉල්ලන්නේ නැත. ඒකට `@mergifyio queue` කමෙන්ට් කරන්න.

### PR title/body සංස්කරණ සහ retargets

`ci.yml`, `quality.yml` සහ `api-route-typecheck.yml` වෙනස් දේවල් දෙකක් සඳහා GitHub `pull_request` `edited` සිදුවීමට සවන් දෙන්න:

- **මූලික වෙනසක්** (සෑම නිකුතුවකදීම මෙන් නැවත ඉලක්ක කර ගැනීමකි). උත්සවය `changes.base` දරයි. දිවීම බෙදාගත් සමගාමී සමූහයේ හරියටම `synchronize` එකක් මෙන් එහි නව පදනම මත හිස වලංගු කරයි, එබැවින් එය පැරණි පදනම මත පරණ ධාවනය අවලංගු කරයි.
- **මාතෘකාවක් හෝ ශරීර සංස්කරණයක්** (`changes.title` හෝ `changes.body`, `changes.base` නැත). බොට්ස් එක් ඇදීමේ ඉල්ලීමකට කිහිපයක් කරයි: Mergify එහි පෝලිම් සාරාංශය එහි කෙටුම්පත් වලට ලියයි, CodeRabbit එහි සාරාංශය, Blacksmith යෙදුම එහි පාදකය. එවැනි ධාවනයක් එහිම සමගාමී කණ්ඩායමක් ගනී (`-metadata-edit-<run_id>`), එබැවින් එය එකම හිස මත සැබෑ ධාවනය අවලංගු කළ නොහැකි අතර, සෑම කාර්යයක්ම මඟ හරිනු ලැබේ, `Merge integrity` ඇතුළත් වේ. ධාවනය `skipped` අවසන් වේ.

නම් හෝ වෙනස් නොවන `edited` සිදුවීමක් සියල්ල ධාවනය කරයි.

මඟ හැරුණු රැකියාවක් එහි ඇගයීමට ලක් නොකළ `name:` ප්‍රකාශනය මගින් නම් කරනු ලැබේ, එබැවින් පාරිභෝගිකයකුගේ චෙක්පත නම (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) කියවන සෑම රැකියාවකටම ප්‍රකාශන නාමයක් ඇත. සංස්කරණ ධාවනයක මඟ හැරුණු කාර්යය කිසි විටෙක අවශ්‍ය නම නොගන්නා අතර, සැබෑ ධාවන චෙක්පත ශාඛා රීති, Mergify සහ omni-පෝලිම සඳහා එම නමේ අලුත්ම ලෙස පවතී. අවශ්‍ය නම සහිත මඟ හැරුණු චෙක්පතක් ශාඛා රීතිවලට සම්මත වූ ලෙසත්, Mergify වෙත අසමත් වූ ලෙසත් කියවනු ඇත, එය #18961 එකකින් වෙන් කර ඇත (2026-11-04). ඕම්නි පෝලිම `skipped` අවසන් කළ ධාවනයකට එම හිසෙහි ඇති සැබෑ ලකුණු ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) අභිබවා යාමට ඉඩ නොදේ. කොන්ත්රාත්තුව `tests/unit/ci-mergify-candidate.test.mjs` සහ `tests/unit/merge-queue/workflows.test.mjs` විසින් පින් කර ඇත.

### පිළිගැනීම් අඩු කරන්නා තුළ රඳවා ගත් සාක්ෂි

`scripts/quality/validate-release-acceptance.mjs` විසින් සපයන ලද සැලැස්මක් අඩු කරන අතර එහි ප්‍රකාශනය; සැලැස්ම සම්පූර්ණ මුදා හැරීමේ නල මාර්ගය ආවරණය කරන බව තහවුරු නොවේ. එම සැලැස්ම `VERIFIED` වන විට පවා එහි වාර්තා පැහැදිලිවම `releaseAcceptance: false` සකසා ඇත. `release-acceptance.yml` කාර්ය ප්‍රවාහය තවමත් සෙවනැලි සවිකිරීම් භාවිතා කරයි, සැබෑ ගොඩනැගීම, පැකේජය, ඇරඹුම් හෝ ප්‍රවර්ධන ලදුපත් නොවේ.

රඳවාගත් සාක්ෂි සත්‍යාපනය කිරීමට CLI හට `--evidence-root` අවශ්‍ය වේ. ගොනු `<evidence-root>/<artifact_id>/<member>` ලෙස විසඳා SHA-256 ලෙස හැෂ් කර ඇත. සාක්ෂි නොමැති PASS වාර්තාවක්, නැතිවූ හෝ වෙනස් වූ ගොනුවක්, අනාරක්ෂිත මාර්ගයක් හෝ symlink එකක් සත්‍යාපනය වළක්වයි. නැතිවූ ගොනු හිස් සාර්ථක ලොගවලට සමාන නොවේ. පවතින SHA/run/attempt චෙක්පත් ස්වාධීනව පවතී: ගැළපෙන බයිට් වලට පරණ ලදුපතක් සුරැකිය නොහැක. ගොනු අඛණ්ඩතාව ක්‍රියාත්මක කිරීමේ සත්‍යතාව හෝ කෞතුක භාණ්ඩ ප්‍රවර්ධනය පිළිබඳ සාක්ෂි නොවේ.

### ස්ථිතික ස්කෑන් ඉන්වෙන්ටරි

අනුවාදිත npm-අන්වර්ථ ඉන්වෙන්ටරි සහ ස්ථිතික-ස්කෑන් සාමාජිකත්වය `config/quality/gate-manifest.json` හි ජීවත් වේ. `package.json` ට එරෙහිව ස්ක්‍රිප්ට් නම් සහ නියම විධාන වලංගු කිරීමට `npm run check:gate-manifest` ධාවනය කරන්න; එකතු කිරීම්, ඉවත් කිරීම් සහ විධාන ප්ලාවිතය CI හි දේශීය කොක්ක සහ වෙනස් කිරීමේ වර්ගීකරණ කාර්යයන් දෙකම අසාර්ථක වේ. අන්වර්ථයක් යනු කාර්ය ප්‍රවාහ කාර්යයක්, න්‍යාස අවස්ථාවක් හෝ පරීක්ෂණ අවස්ථාවක් නොවේ: මෙම ගණන් එකිනෙකට හුවමාරු කළ හැකි ලෙස ඉදිරිපත් නොකළ යුතුය.

තෝරාගත් අන්වර්ථ ක්‍රියාත්මක නොකර ඒවා පරීක්ෂා කිරීමට `npm run quality:scan -- --list` හෝ `npm run quality:scan:fast -- --list` භාවිතා කරන්න. ධාවකය npm පිවිසුම් ලක්ෂ්‍යය ආයාචනා කරයි, එබැවින් එහි ධාවන කාලය (වින්‍යාස කර ඇති Bun ඇතුළුව) සංරක්ෂණය කර ඇත. මැනිෆෙස්ට් වාර්තා එම පැතිකඩවලින් පිටත අන්වර්ථ නාමයන් වෙන වෙනම ඉල්ලා ඇති අතර, කියවීමට පමණක් ස්කෑන් පැතිකඩවල නඩත්තු විධාන තහනම් වේ.

මෙම පැතිකඩ ස්ථිතික ස්කෑන් කිරීම පමණක් ආවරණය කරයි. ඔවුන් නිෂ්පාදන පරීක්ෂණ, ආවරණය, ඇසුරුම්කරණය, බාහිර චෙක්පත් හෝ අපේක්ෂකයෙකුගේ සම්පූර්ණ නිකුතුව පිළිගැනීම සහතික නොකරයි. කාර්ය ප්‍රවාහ ඇතුළත් කිරීම සම්බන්ධිත `config/quality/admission-policy.json` සහ `scripts/quality/admission-verdict.mjs` භාවිතා කරයි. නිකුතු-නිරීක්ෂක පැතිකඩ වෙන්ව පවතී; ඔවුන්ගේ අදාළ චෙක්පත් සහ රිසිට්පත් ස්වාධීනව පරීක්ෂා කරන්න. සම්පූර්ණ නිරීක්ෂකයාගේ ස්ථිතික විධාන `audit:deps`, විකෘති-පරීක්ෂණ තේරීම සහ පරිවර්තන චෙක්පත් ඇතුළුව `config/quality/release-green-static-profile.json` හි ප්‍රකාශ කර ඇත. පූරකය package.json සහ ආකෘතිගත CI/Quality ප්‍රකාශයන්ට එරෙහිව npm විධාන වලංගු කරයි; එය ෂෙල් ටෝකන තර්ක ලෙස ක්‍රියාත්මක කිරීම වෙනුවට ප්ලාවිතය ප්‍රතික්ෂේප කරයි. අවශ්‍ය ස්කෑනර් SKIP/INCOMPLETE ප්‍රතිදානයට PASS ස්ථාපිත කළ නොහැක. පැතිකඩ එහි බාහිර බැහැර කිරීම් වාර්තා කරන අතර සත්කාරක ආවරණය, පරීක්ෂණ න්‍යාස, පැකේජය හෝ යෙදවීමේ සාක්ෂි ප්‍රතිස්ථාපනය නොකරයි. පහත ගද්‍ය ඉන්වෙන්ටරිය යොමුවකි, ගේට්ටුවක් සැබවින්ම ක්‍රියාත්මක වූ බවට සාක්ෂි නොවේ.

ස්ක්‍රිප්ට් `scripts/check/` (ප්‍රතිපත්ති දොරටු) සහ `scripts/quality/` (රැට්චෙට් එන්ජිම) යටතේ ජීවත් වේ. සත්‍යයේ CI මූලාශ්‍රය `.github/workflows/ci.yml` වේ.

### PR වේගවත් මාවත මුදා හරින්න (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs මත CI සම්පූර්ණ කරයි, `main` වෙත තල්ලු කරයි, කණ්ඩායම් යැවීම සහ ඒකාබද්ධ කිරීම. PRs මාර්ගයෙන් පෙරන ලද වේගවත් චෙක්පත් භාවිතා කරයි. ස්ථිරවම අබල කළ අනුපිටපත් ගොඩනැගීම ඉවත් කරන ලදී; සැබෑ build/package/boot චෙක්පත් CI හි පවතී. ඒකක කට්ටලය සහ vitest ධාවනය වන්නේ CI (`Unit Tests (N/16)` සහ `Vitest`) තුළ පමණි.

| රැකියාව                                          | විෂය පථය                                                                                                                       | අවහිර කිරීම          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs සහ docs-all                                                                                       | ඔව්                  |
| `Fast Quality Gates`                             | කේතය PRs; ස්ථිතික ci.yml රැකියා ධාවනය, නව-කේත රැට්චට්, TS7 රැට්චෙට්, අමතක වූ සහෝදර සහෝදරියන්ගේ පරීක්ෂණ (උපදේශන) පරීක්ෂා නොකරයි | ඔව්                  |
| `Impacted unit tests (TIA shadow)`               | කේතය PRs; ඒකකය #8084 ( `Gate / Quality` පිටත) සඳහා සාක්ෂි ලෙස වෙනස් බලපෑම් පරීක්ෂා කරයි.                                       | නැත                  |
| `Merge integrity (changelog + generated skills)` | කෙටුම්පත් නොවන PRs; changelog සහ ජනනය කරන ලද කුසලතා සමමුහුර්තකරණය                                                              | ඔව්, ගෑරුප්පු ඇතුළුව |

#### අමතක වූ සහෝදර සහෝදරියන්ගේ පරීක්ෂණ වාර්තාව

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` හි උපදේශන පියවරක් ලෙස ක්‍රියාත්මක වන අතර පරීක්ෂණ-බලපෑම් සිතියම පිටුපස ආයාත විසදුම නැවත භාවිතා කරයි. වෙනස් කරන ලද සෑම නිෂ්පාදන මොඩියුලයක් සඳහාම, අපේක්ෂක පරීක්ෂණය අදින්න-ඉල්ලීමේ වෙනසෙන් නොමැති විට එය නියතිවාදී `changed module/symbol -> static consumer -> candidate sibling test` දාමයන් වාර්තා කරයි. Markdown සාරාංශය සහ JSON ප්‍රතිඵලය ඕනෑම අවහිර කිරීම් පෙරළීමකට පෙර ක්‍රමාංකනය සඳහා `forgotten-sibling-tests` කාර්ය ප්‍රවාහ කෞතුක වස්තුව ලෙස රඳවා තබා ගනී.

බැරල් ප්‍රති-අපනයන සහ ගතික ආනයනයන් විභේදන රෝග විනිශ්චයන් පමණි; ඔවුන් කිසි විටෙකත් අවහිර සොයාගැනීමක් නිර්මාණය නොකරයි. සමාලෝචිත ව්‍යතිරේක සජීවීව `config/quality/forgotten-sibling-allowlist.json`. සෑම ප්‍රවේශයක්ම පාරිභෝගික සහ අපේක්ෂක පරීක්‍ෂණය නම් කළ යුතුය, නිශ්චිත තාර්කිකත්වයක් ලබා දිය යුතුය, සහ GitHub නිකුතුවක් හෝ අදින්න ඉල්ලීමක් සම්බන්ධ කළ යුතුය. විකෘති ඇතුළත් කිරීම් අසාර්ථකයි වසා ඇත. ව්‍යතිරේකවලට මකා දැමූ අපේක්ෂක පරීක්ෂණයක් හෝ `.skip`/`.todo` එකතු කරන වෙනස මැඩපැවැත්විය නොහැක ; ප්‍රකාශය දුර්වල කිරීම සහ අනෙකුත් ආවරණ ස්වාධීනව අවහිර කරන `check:test-masking` ගේට්ටුව සතු වේ.

### රැකියාව: `lint`

පිළිගත් PRs සිට `main` හෝ `release/**` දක්වා කේත වෙනස් කිරීම් සඳහා ධාවනය වේ. අසාර්ථක වූ විට අවහිර කිරීම් ඒකාබද්ධ වේ.

| පිටපත (`npm run ...`)             | වලංගු කරයි                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | අවහිර කිරීම                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| `check:node-runtime`              | Node.js අනුවාදය සහය දක්වන පරාසය තුළ ඇත                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | ඔව්                                    |
| `check:cycles`                    | සියලුම `src/` + `open-sse/` හරහා චක්‍රලේඛ ආයාත (AST-පාදක, tsconfig `paths` විසඳා ඇත). ඕනෑම චක්‍රයක් පවතින විට Bare පිටවීම් 1 ( #15281 සිට අසාර්ථක-වසා ඇත) සහ SCCs ලැයිස්තුගත කරයි. `check:cycles:ratchet` `direction: down` CI ධාවනය වන G-01/G-02) `quality-baseline.json` — #15159 `metrics.cycles` සිවිලිම ඉක්මවා යන විට අවහිර කරයි                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ඔව් (රැට්චෙට්)                         |
| `check:boundary`                  | `open-sse → src` සම්බන්ධ කිරීම: එන්ජිමේ සිට යෙදුම වෙතට අනන්‍ය ගොනු-ගොනු ආයාත කිරීම (`scripts/quality/measure-boundary.mjs`; දාර ලැයිස්තුව v4 core/module-split ප්‍රතිකර්ම පසුබෑම වේ). Bare = උපදේශන වාර්තාව ( `quality:boundary` ලෙසම). `check:boundary:ratchet` ( CI දිවෙන දේ, `quality.yml` fast-gates ratchet loop තුළද) මනින ලද 771, `direction: down` හි `quality-baseline.json` — බීජයේ ගණන් කිරීම `metrics.boundaryOpenSseToSrc` සිවිලිම ඉක්මවන විට අවහිර කරයි; `--update` එය අඩු කරයි; PRs මත පදනම්-සාපේක්ෂ (`--base-ref`, පහත බලන්න)                                                                                                                                                                                                                                                                                                                                                                                                                            | ඔව් (රැට්චෙට්)                         |
| `check:route-validation:t06`      | Zod යෝජනා ක්‍රම සියලු මාර්ගවල පවතී (ස්ථර 6 ප්‍රතිපත්තිය)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ඔව්                                    |
| `check:any-budget:t11`            | `@ts-expect-error // any` ගණන අයවැය ඉක්මවා නොයයි (ස්ථර 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ඔව්                                    |
| `check:provider-consistency`      | `providers.ts` හි සෑම සැපයුම්කරුවෙකුටම `providerRegistry.ts` හි ගැළපෙන ප්‍රවේශයක් ඇත (සහ අනෙක් අතට, අවසර ලැයිස්තුව තුළ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ඔව්                                    |
| `check:model-lifecycle`           | අතින් නඩත්තු කරන ලද මාර්ගගත කිරීමේ වගු තුන පිරික්සූ ජීවන චක්‍ර සැණෙපොට (#11503) අනුකූලව පවතී: `FITNESS_TABLE` (`taskFitness.ts`) ලකුණු `REGISTRY` හට ගමන් කළ හැකි විශ්‍රාමික හැඳුනුම්පතක් නොමැත; සෑම `BUILT_IN_ALIASES` ඉලක්කයක්ම `REGISTRY` හි පවතින අතර විශ්‍රාමික-id සැණරුවෙන් නොමැත; තවමත් `REGISTRY` හි ඇති සෑම විශ්‍රාමික හැඳුනුම්පතක්ම ඉදිරියට යවනු ලැබේ හෝ `allowedRetiredInCatalog` හි ලැයිස්තුගත කර ඇත; සහ එම ස්නැප්ෂොට් එකේ `DEFAULT_DEGRADATION_MAP` මූලාශ්‍රයක් හෝ ඉලක්කයක් විශ්‍රාම ගොස් ඇති බවක් නොපෙනේ. ආකෘතියක් දැනට සජීවී උඩු ප්‍රවාහයක් මගින් සපයන බව මින් ඔප්පු නොවේ. නොබැඳි — `config/quality/model-lifecycle.json` සමඟ සංසන්දනය කරයි, `npm run quality:refresh-model-lifecycle` සමඟ අතින් නැවුම් කර ඇත (ජාලය; CI වෙත රැහැන්ගත නොවේ). `allowedRetiredInCatalog` යනු දැවී යාමකි: ලුහුබැඳීමේ ගැටලුවක් සමඟ පමණක් ප්‍රවේශයක් එක් කරන්න.                                                                                                                 | ඔව්                                    |
| `check:fetch-targets`             | සේවාදායක පැත්තේ `src/` හි සෑම `fetch("/api/...")` සැබෑ `route.ts` බවට නිරාකරණය වේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ඔව්                                    |
| `check:deps`                      | repo හි සෑම `package.json` හරහා ඇති සියලුම `npm install` -able deps `dependency-allowlist.json` හි ඇත; නව ඇමිණුම් නොකළ හෝ බෑවුම් සහිත පැකේජ සලකුණු කර ඇත                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ඔව්                                    |
| `audit:deps`                      | ස්වාධීන අගුළු ගොනු පහේම npm විගණනය (root, Electron, OpenCode ප්ලගීන v1/v2 සහ සපයන්නා). ඉහළ සහ තීරනාත්මක උපදේශන මගින් එම මුල්වල `package.json` හෝ `package-lock.json` වෙනස් කරන ඇදීමේ ඉල්ලීමක් අවහිර කරයි, සහ සෑම PR නොවන ධාවනයක්ම (රාත්‍රී නිකුතුව-කොළ පාදම-රතු විවෘත කරයි); වෙනත් ඇදීමේ ඉල්ලීම් වලට අනතුරු ඇඟවීමක් ලැබේ. `config/quality/dependency-audit-exceptions.json` හි ( `check:vuln-ratchet` සමඟ බෙදාගත්) සමාලෝචනය කරන ලද, කල් ඉකුත්වන ව්‍යතිරේක, dev-only පැකේජයක ලැයිස්තුගත, විවේචනාත්මක නොවන උපදේශන ආවරණය කළ හැක; පහත "යැපුම් උපදේශන ව්‍යතිරේක" බලන්න. නැතිවූ හෝ අසාර්ථක වූ විගණන INCOMPLETE සහ block වේ. එක් විෂය පථයකට අගුළු හෑෂ් සහ වාර්තා රඳවා තබා ඇත.                                                                                                                                                                                                                                                                                                   | ඔව්                                    |
| `check:lockfile`                  | ලුහුබැඳ ගිය සෑම `package-lock.json` හි අඛණ්ඩතාව (root, Electron සහ OpenCode පැකේජ) — https රෙජිස්ට්‍රිය, අඛණ්ඩතා හැෂ්, ධාරක අභිබවා යාමක් නැත                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ඔව්                                    |
| `check:licenses`                  | නිෂ්පාදන පරායත්තතා සඳහාSPDX බලපත්‍ර අවසර ලැයිස්තුව                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ඔව්                                    |
| `check:tracked-artifacts`         | ගොඩනැංවීමේ කෞතුක වස්තු / කැපවූ `node_modules` symlinks නැත (husky pre-commit තුළ ද ධාවනය වේ; පෙර තල්ලු කිරීම හිතාමතාම සැහැල්ලු — #6716 වේ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ඔව්                                    |
| `check:ai-attribution`            | PR කැපවීම්වල AI/bot `Co-Authored-By` ට්‍රේලරයක් හෝ AI-පරම්පරාවේ පාදකයක් නොමැත, මාතෘකාව හෝ ශරීර — දෘඪ රීතිය #16 ( PR→ `release/**` — සඳහා `quality.yml` fast-gates loop හි සිදුවීම් ගෙවීම කියවන, `ci.yml` -op off PRs — `main` PR→ `commit-msg` හක්ක #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:vitest-exclusions`         | සෑම Vitest බැහැර කිරීමක් ලුහුබැඳීමේ ගැටලුවක් නම් කරන අතර `config/quality/vitest-exclusions.json` (#13204) හි දිස් වේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ඔව්                                    |
| `check:file-size`                 | මූලාශ්‍ර ගොනු (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` තුළ පවතින අතර ගොනු (`*.test.ts(x)`) `testCap` තුළ පරීක්ෂා කරන්න; `file-size-baseline.json` (`frozen` / `testFrozen`) හි ශීත කළ ගොනු ඒවායේ වාර්තාගත ප්‍රමාණය ඉක්මවා වර්ධනය නොවිය යුතුය.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ඔව්                                    |
| `check:error-helper`              | executors/handlers හි දෝෂ ප්‍රතිචාර `buildErrorBody()` / `sanitizeErrorMessage()` භාවිතා කරයි (දෘඩ රීතිය #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ඔව්                                    |
| `check:migration-numbering`       | සංක්‍රමණ ගොනු නාම: පැරණි `001`–`241` ශ්‍රේණිය ශීත කළ අතර නව ගොනු `YYYYMMDDHHMMSS_<description>.sql` වේ. PR පදනමට එරෙහිව එය ඉවත් කරන ලද සංක්‍රමණයක්, ගැළපුම් ප්‍රවේශයක් නොමැතිව නැවත නම් කරන ලද එකක් සහ අවසාන ක්‍රමානුකුලව ගමන් නොකරන පිළිවෙලින් බැහැර හෝ සංස්කරණය කළ එකක් ප්‍රතික්ෂේප කරයි. කැපවීම `src/lib/db/migrations/` (නම්, අනුපිටපත් සහ ශීත කළ ශ්‍රේණි පමණක්; පාදය සමඟ සැසඳීම CI — #20578 හි පවතිනු ඇත) යටතේ ගොනුවක් වේදිකාගත කරන විට husky පෙර-කමිටු කොක්කෙහි ද ධාවනය වේ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | `publicCreds.ts` පිටත වචනාර්ථයෙන් OAuth `client_id`/`client_secret` හෝ Firebase Web යතුරු නැත (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ඔව්                                    |
| `check:db-rules`                  | `src/lib/db/` මොඩියුලවලින් පිටත අමු SQL නැත; `localDb.ts` වෙතින් බැරල්-ආනයන නැත (දැඩි නීති #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ඔව්                                    |
| `check:known-symbols`             | සපයන්නන් ක්‍රියාත්මක කරන්නන්, මාර්ගගත කිරීමේ ක්‍රමෝපායන් සහ පරිවර්තකයින් ඔවුන්ගේ යැවීමේ වගු වල ලියාපදිංචි වී ඇති — තැටියේ ඇති ලිපිගොනු වලට අනාථ හෝ ප්‍රකාශ නොකළ සංකේත ගැලපේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | ඔව්                                    |
| `check:route-guard-membership`    | ළමා ක්‍රියාවලියක් ඇති කරන සෑම මාර්ගයක්ම `isLocalOnlyPath()` (දෘඪ රීති #15/#17) මගින් වර්ග කෙරේ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ඔව්                                    |
| `check:test-discovery`            | Repo හි ඇති සෑම `*.test.ts` / `*.spec.ts` ගොනුවක්ම අවම වශයෙන් එක් ටෙස්ට් ධාවකයෙකු විසින් එකතු කරනු ලැබේ (රැට්චෙට්: `test-discovery-baseline.json` හි අනාථ ලැයිස්තුව හැකිලීම පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | ඔව්                                    |
| `check:test-tla-order`            | `tests/unit` යටතේ ඇති කිසිදු `node:test` ගොනුවක් පරීක්‍ෂණයක් ලියාපදිංචි නොකරයි, ඉහළ මට්ටමේ `await` වෙත පහර දෙයි, පසුව තවත් ලියාපදිංචි වේ (#18045; ratchet: `test-tla-order-allowlist.json` හැකිලීම පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ඔව්                                    |
| `check:agent-skills-sync`         | උත්පාදනය කරන ලද නියෝජිත කුසලතා කෞතුක වස්තු ඒවායේ මූලාශ්‍ර නාමාවලියට ගැලපේ (ප්ලාවිතය නැත). මුදා හැරීමේ මාදිලිය සෑම කුසලතාවයක්ම පරීක්ෂා කරයි; විශේෂාංගයක් PR (`pr` මාදිලිය) පරීක්‍ෂා කරන්නේ එය — සංස්කරණය කරන ජනනය කරන ලද පෙළ සහිත කුසලතා පමණක් [උත්පාදනය කරන ලද ගොනු සහ ව්‍යුත්පන්න පාදක](#generated-files-and-derived-baselines-written-at-release) බලන්න                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:provider-asset-provenance` | සපයන්නා logos/assets වාර්තාගත මූලාරම්භයක් දරයි                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lint:json`                       | JSON config ගොනු විග්‍රහ කර repo lint රීති තෘප්තිමත් කරයි                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `typecheck:core`                  | දෝෂයකින් තොරව TypeScript සම්පාදනය (උපදේශන අනතුරු ඇඟවීම් පමණි)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ඔව්                                    |
| `typecheck:noimplicit:core`       | දැඩි `noImplicitAny` — ඉදිරි දැක්ම; බොහෝ පෙර පැවති ඇමතුම් අඩවි වලට තවමත් අනුසටහන් අවශ්‍ය වේ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **උපදේශන** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` විෂය පථය `src/app/(dashboard)/**` (#7033) — `typecheck:core` හි සංක්ෂිප්ත ගොනු 27 අවසර ලැයිස්තුවේ කිසිදු උපකරණ පුවරුවක් TSX ඇතුළත් නොවේ, සහ `next build` කිසි විටෙක එය ටයිප්-පරීක්ෂා නොකරයි (`next.config.mjs` සකසයි `ignoreBuildErrors: true`), එබැවින් අනාථ-හඳුනාගැනීමේ ප්‍රතික්‍ෂේපයන් එහි විය (#6625.#6909CI ශීත කළ per-file/per-TS-code ගණන් කිරීමේ මූලික රේඛාවට එරෙහිව ඇති වෙනස්කම් (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` වැනි පරණ-බලාත්මක කිරීමේ රටාව) NEW — පමණක් ගේට්ටුව අසාර්ථක වේ; කලින් පැවති දෝෂයක් නිවැරදි කළ විට `--update` සමඟ ratchet down කරන්න.                                                                                                                                                                                                                                                                                                                                                            | ඔව්                                    |
| `check:build-typecheck`           | `tsconfig.build.json` හරහා සම්පූර්ණ යෙදුම් නිෂ්පාදන වර්ගය පරීක්ෂා කිරීම (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), මතුපිට `typecheck:core` හි 27-ගොනු අවසර ලැයිස්තුව සහ උපකරණ පුවරු ගේට්ටුව ආවරණය නොවේ. `config/quality/build-typecheck-baseline.json` වලට එරෙහිව වෙනස්කම්; නව හෝ ඉහළ නැංවූ එක්-(ගොනුව, කේතය) ගණන අසමත් වේ, අඩු සංඛ්‍යාවක් ඔබෙන් රැට්චෙට් කිරීමට අසයි. `--update` ප්‍රතික්‍ෂේප කරයි, ධාවනයේ `--force-regressions` සමත් වුවහොත් මිස නව හෝ උස් වූ යුගලයක් අඩංගු වන අතර, `--force-nocheck` සම්මත නොකළහොත් අලුතින් නිශ්ශබ්ද කරන ලද ගොනුවක් ප්‍රතික්ෂේප කරයි, එබැවින් හරිත වර්ණ ලබා ගැනීම සඳහා මූලික රේඛාව පුළුල් කිරීම සහ ස්ථිර නිශ්ශබ්දතාවයක් ලබා දීම වෙනම හිතාමතා ක්‍රියා දෙකකි. හිස් `--force` ප්‍රතික්ෂේප වේ. `config/quality/ts-nocheck-baseline.json` එරෙහිව `@ts-nocheck` සඳහා ගොඩනැගීමේ විෂය පථය පරිලෝකනය කරයි, මන්ද එය භාවිතා කරන ගොනුවක් කිසිදු රෝග විනිශ්චයක් වාර්තා නොකරන අතර එසේ නොමැතිනම් සෑම ගේට්ටුවකටම නොපෙනේ. | ඔව්                                    |

#### ටයිප් චෙක් වැඩසටහන් දෙකක් වෙනස් ලෙස පිළිතුරු දෙයි

`typecheck:core` සහ `check:build-typecheck` විවිධ විකල්ප යටතේ විවිධ වැඩසටහන් සම්පාදනය කරන අතර එකම ගොනුව එකක පිරිසිදු විය හැකි අතර අනෙකෙහි දෝෂ වලින් පිරී ඇත.

`tsconfig.build.json` `"strict": false` සකසයි, එබැවින් `noImplicitAny` අක්‍රියයි. මූලික වින්‍යාසය දැඩි විකල්ප සමඟ සංක්‍ෂිප්ත ගොනු 27 අවසර ලැයිස්තුවක් සම්පාදනය කරන අතර එක් එක් ප්‍රවේශයේ ආයාත ප්‍රස්ථාරය අනුගමනය කරයි, එබැවින් ගොඩනැගීමේ වැඩසටහනේ කිසිදා නොපෙන්වන ගොනු තවමත් එහි පරීක්ෂා කෙරේ.

ගොනුවක් ටයිප් කර ඇත්ද යන්න විනිශ්චය කිරීමේදී ප්‍රතිවිපාකය වැදගත් වේ:** `check:build-typecheck` යටතේ zero diagnostics යන්නෙන් අදහස් වන්නේ ශුන්‍ය නොවේ** . ගොනු 26 කින් `@ts-nocheck` ඉවත් කිරීමෙන් ඒවායින් 23 ක් ගොඩනැගීමේ වැඩසටහනේ පිරිසිදු බව පෙන්නුම් කරයි; ඒවායින් 16ක් 120ක් පමණ මතු විය - දැඩි දෝෂයේ කිසියම් දෝෂයක් තිබේ. ගොනුවක් පිරිසිදු කිරීමට පෙර දෙකම පරීක්ෂා කරන්න.

### රැකියාව: `quality-gate`

`lint` පසු ධාවනය වේ (එය lint job's ESLint වාර්තාව කියවයි), ඒකක කැබලි හා `test-coverage` සමග සමාන්තරව : එය ආවරණය සඳහා රැඳී සිටින්නේ නැත. අසාර්ථක වූ විට අවහිර කිරීම් ඒකාබද්ධ වේ.

| පිටපත                        | වලංගු කරයි                                                                                                                                                        | අවහිර කිරීම         |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `quality:collect`            | `quality-metrics.json` නිකුත් කරයි (lint job's වාර්තාවෙන්ESLint warning/error ගණන්, OpenAPI සහ i18n UI ආවරණය; මෙම කාර්යයේ ආවරණ වාර්තාවක් නොමැත)                   | ඔව් (රැට්චෙට් ඉහළට) |
| `quality:ratchet`            | `coverage.*` හැර `quality-baseline.json` හි සෑම මෙට්‍රික් එකක්ම ප්‍රතිගාමී වී නොමැත (`--allow-missing --except coverage.`; ESLint අනතුරු ඇඟවීම් ≤ මූලික රේඛාව)    | ඔව්                 |
| `check:duplication`          | කේත අනුපිටපත් කිරීම (jscpd@4) `quality-baseline.json` හි මූලික රේඛාව නොඉක්මවයි                                                                                    | ඔව්                 |
| `check:complexity`           | ගොනු මට්ටමේ චක්‍රීය සංකීර්ණත්වය සීමාව ඉක්මවා නොයයි (core ESLint `complexity` + `max-lines-per-function`)                                                          | ඔව්                 |
| `check:cognitive-complexity` | සංජානන සංකීර්ණතා ratchet (`eslint-plugin-sonarjs`) — වෙනම ESLint සමත්; CI දෙකම එක `check:complexity-ratchets` පියවර ලෙස ඒකාබද්ධ කර ධාවනය කරයි                     | ඔව්                 |
| `check:dead-code`            | භාවිතයට නොගත් නිර්යාත / ගොනු රැට්චෙට් (knip) මූලික පදනමට එරෙහිව ප්‍රතිගාමී නොවේ                                                                                   | ඔව්                 |
| `check:compression-budget`   | සම්පීඩන මිණුම් ලකුණ අයවැය — එක් එන්ජිමක් ටෝකන-ඉතුරුම් තට්ටු ප්‍රතිගාමී නොවිය යුතුය                                                                                | ඔව්                 |
| `check:type-coverage`        | ප්‍රතිශත-ටයිප් කළ රැට්චෙට් (`type-coverage`) ප්‍රතිගාමී නොවේ; බොහෝ දුරට `typecheck:noimplicit:core` යටපත් කරයි                                                    | ඔව්                 |
| `check:codeql-ratchet`       | විවෘත CodeQL ඇඟවීම් ගණන ප්‍රතික්‍ෂේප නොවේ ( `gh api` හරහා කියවයි; මනරම්-ටෝකනයකින් තොරව මඟ හරින්න) — refresh cadence සහ manual trigger: පහත "CodeQL ratchet" බලන්න | ඔව්                 |
| `check:type-scale-ratchet`   | කට්ටල වර්ගයේ පරිමාණය: 12 px ට අඩු ප්‍රමාණයන් සහ `src/` හි `font-bold` පමණක් පහළට යයි (`typeScaleSubFloorSizes`, `typeScaleFontBold`); පූර්ව කැපවීමේ කොක්කෙහි ද    | ඔව්                 |

#### ආවරණ රැට්චෙට් `test-coverage` හි ධාවනය වේ

`quality-baseline.json` හි `coverage.*` මෙට්‍රික්ස් `quality-gate` හි විනිශ්චය නොකෙරේ. `test-coverage` කාර්යය ("ආවරණය") ඒකාබද්ධ වාර්තාව (`coverage/coverage-summary.json`) ගොඩනඟන පියවරෙන් පසුව, ඒවා ම විනිශ්චය කරයි:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` උපසර්ගයෙන් නම ආරම්භ වන ප්‍රමිතික තබා ගනී, `--except <prefix>` අනෙක් සෑම මෙට්‍රික් එකක්ම (`scripts/quality/lib/metric-filter.mjs`) තබා ගනී. `--only coverage.` සමඟ එකතුකරන්නා ආවරණ සාරාංශය කියවන අතර වෙන කිසිවක් නැත: ESLint ඇවිදීමක් සහ ලින්ට් කෞතුක වස්තුවක් නැත, එබැවින් `test-coverage` `lint` මත රඳා නොපවතී.
- `test-coverage` හි ධාවනය දැඩි ය: එයට `--allow-missing` නොමැත, එබැවින් වාර්තාව ගෙන නොයන මූලික රේඛාවේ `coverage.*` මෙට්‍රික් කාර්යය අසාර්ථක වේ. පාදක මෙට්‍රික් (උපසර්ගයේ ටයිප් කිරීමේ දෝෂයක්) තෝරා නොගන්නා පෙරහනක් ශුන්‍ය ප්‍රමිතික සමඟින් ගමන් කරනවා වෙනුවට 2 න් පිටවේ.
- මූලික රේඛාවේ සෑම මෙට්‍රික් එකක්ම හරියටම රැකියා දෙකෙන් එකක් මගින් විනිශ්චය කරනු ලැබේ; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` මූලික සහ `ci.yml` කියවන අතර පෙති දෙක අතිච්ඡාදනය වන විට හෝ මෙට්‍රික් එකක් හැර ගිය විට අසාර්ථක වේ.

බෙදීමට හේතුව: `quality-gate` `test-coverage` සඳහා රැඳී සිටියේ ආවරණ සාරාංශය කියවීමට පමණක් වන අතර, එය මුළු කාර්යයම CI විවේචනාත්මක මාවතේ අවසානයේ තබන අතර එහි `--allow-missing` නොපැමිණෙන ආවරණ වාර්තාවක් මඟ හැරුණු ආවරණයක් බවට පත් කළේය. ඒකක කැබලිවලට හෝ ආවරණ කාර්යයට සිදු වන ඕනෑම දෙයක් තීරණාත්මක රැට්චට් දැන් ක්‍රියාත්මක වේ. ආවරණ ප්‍රතිගමනයක් `test-coverage` කාර්යය අසාර්ථක වේ ("ආවරණය" පරීක්ෂා කරන්න), තවදුරටත් "තත්ත්ව රැට්චෙට්" නොවේ.

#### ඒකක ආවරණය: කොටසකට ඒකාබද්ධ

සෑම `test-unit` shard එකක්ම තමන්ගේම raw V8 ආවරණය නවන අතර, `test-coverage` විසින් තීරණය කරන වාර්තාවට ප්‍රතිඵල 16 නමනවා. සෑම සිදුවීමකදීම (අදින්න ඉල්ලීමක්, තල්ලුවක්, සර්ව පෝලිම් අපේක්ෂකයෙක්, `merge_group`, යැවීමක්):

- සෑම කැබැල්ලක්ම අමු V8 ආවරණයක් සහිතව කට්ටලය ධාවනය කරයි, එය මුද්‍රා කරයි (`prepare-v8-coverage.mjs pack`), මුද්‍රා තැබූ කෞතුක වස්තුව එක් අර්ධ එකතුවකට (`prepare-v8-coverage.mjs merge-shard`, ඇතුළත් කිරීම, සත්‍යාපනය සහ `prepare` භාවිතා කිරීම සමඟ) සහ එය `coverage-partial-<attempt>-<shard>` ලෙස උඩුගත කරයි. අර්ධය එය නැමූ මුද්‍රා තැබූ අමු මැනිෆෙස්ටය රැගෙන යයි (`pack-manifest.json`, byte සඳහා byte). කොළ පැහැති කැබැල්ලක් අන් කිසිවක් උඩුගත නොකරයි; රතු කැබැල්ලක් තවමත් එහි අමු ගොනු `failed-unit-coverage-<attempt>-<shard>` ලෙස උඩුගත කරයි;
- `test-coverage` විසින් `select-v8-coverage.mjs <receipt> 16 partial` සමඟ එක් එක් ෂාර්ඩ් නිෂ්පාදකයා තෝරා ගනී (ෂර්ඩ් එකෙහි නවතම උත්සාහය, සාර්ථක, එහි ඇසුරුම් සමඟ, ඒකාබද්ධ කිරීම සහ උඩුගත කිරීමේ පියවර සිදු කර ඇත: අමු කෞතුක වස්තු අනුගමනය කරන රීතිය, එහිම රිසිට්පත් ප්‍රතිපත්තිය යටතේ `v8-shard-partial-provenance-v1`), එම කොටස් 16 කෞතුක ID මගින් බාගත කර, ඒවා නැවී (`prepare-v8-coverage.mjs combine` 8 වන වාර්තාව සමඟ වාර්තා කරයි) ඉහත.

එය වසා දැමීමට අසමත් වේ. `combine` අර්ධයක් අතුරුදහන් වූ විට, වෙනත් උත්සාහයක, ධාවනය වූ හෝ අපේක්ෂකයෙකු වෙනස් වූ විට c8 ධාවනයට පෙර රැකියාව නවත්වයි (එහි ඇසුරුම් කළ හෝ අමු හෑෂ්), එය අර්ධ නාමයක් යටතේ ඇති අමු කෞතුක වස්තුවකි, රිසිට්පතක් තෝරා ගත් එකක් නොවේ, අනෙක් ඒවාට වඩා වෙනත් චෙක්අවුට් මූලයක් යටතේ ඒකාබද්ධ කර ඇත, නැතහොත් අමු යෙදවුම්, බයිට් හෝ වෙනත් අපේක්ෂකයින් සඳහන් කරයි. `prepare` සහ `merge-shard` අමු කෞතුක වස්තුවක නම යටතේ කොටසක් ප්‍රතික්ෂේප කරන අතර, අපේක්ෂා කරන සෑම කැබැල්ලක්ම උපකරණ සහිත ආවරණයක් ගෙන ආ යුතුය. මුද්‍රා තැබූ මැනිෆෙස්ටයට එරෙහි චෙක්පත ප්‍රකාශනාත්මක ය: එය ඔප්පු කරන්නේ එය රැගෙන යන පාර්ශවික සහ මැනිෆෙස්ටය එකඟ වන බව මිස, එම අමු ලිපිගොනු වලින් කොටස නැවී ඇති බව නොවේ, එබැවින් අර්ධ ව්‍යාජ ලෙස සකස් කර නැවත මුද්‍රා තැබූ මැනිෆෙස්ටයක් ගැළපෙන මැනිෆෙස්ටයක් සමඟ, පෙර සම්මත කරන ලද ව්‍යාජ අමු කෞතුක වස්තුවක් ලෙස. `tests/unit/build/v8-shard-partials.test.mjs` සහ `tests/unit/build/v8-partial-selection.test.mjs` ප්‍රතික්ෂේප කිරීම් සම්බන්ධ කරන්න; `tests/unit/build/ci-coverage-per-shard.test.mjs` කාර්ය ප්‍රවාහය සවි කර එහි පියවර අග සිට අවසානය දක්වා ධාවනය කරයි.

නියම ලකුණු මත මනිනු ලැබේ (46251359087 සහ 46277472990): කොටසක් බර 25-29 MB වන අතර එහිදී 2.6-2.8 GB බරින් යුත් අමු කෞතුක වස්තුව . කැබැල්ලක් තත්පර 40-70ක් දිගු කාලයක් ධාවනය වේ: `merge-shard` තත්පර 55-90ක් ගත වන අතර එය ප්‍රතිස්ථාපනය කරන අමු උඩුගත කිරීම තත්පර 15-26ක් ගතවේ. ඇතුළත ඒකාබද්ධ කිරීම සමඟ මනින ලද මන්දගාමීම කොටස මිනිත්තු 27.8 ක් ගත විය, `test-unit` සීමාව 35 (සෑම සිදුවීමකම) යටතේ 7 ක් පමණ ගත විය. ඒකාබද්ධ කිරීමේ පියවරට සිවිලිම් දෙකක් ඇත, එබැවින් එල්ලා ඒකාබද්ධ කිරීම පියවර අසාර්ථක වන අතර ෂාර්ඩ් තවමත් එහි අමු ගොනු තබා ගනී: විධානය රැකියා කවචය තුළ `timeout --kill-after=30s 300` යටතේ ක්‍රියාත්මක වන අතර පියවරේ මිනිත්තු 6 `timeout-minutes` ධාවකයේ නියෝජිතයාගේ පසු නැවතුම ලෙස පවතී. අපේක්ෂක b156 හි 3 ෂර්ට් එල්ලා ඇති විට නියෝජිතයාගේ සිවිලිම පමණක් ගිනි නොගත්තේය (රැකියා 142010779551, රැකියා සීමාවෙන් විනාඩි 30 කට පසුව අවලංගු කරන ලදි). එහි ගොඩ V8 හුදකලාවකට 2048 MB වේ: ප්‍රධාන නූල් සහ සත්‍යාපන නූල් 4ක් දක්වා ධාවකයාගේ 16 GB තුළ පවතී, එහිදී 8192 MB බැගින් 40 GB ඉඩ දී ඇත. කාලය නැවත `test-coverage` වලින් පැමිණේ: එය තවදුරටත් අමු කෞතුක වස්තු බාගත නොකරයි (තත්පර 126-259; 21.8 GB වෙනුවට 211 MB ), තවදුරටත් ධාවන තැටිය පළමුව නිදහස් නොකරයි (තත් 52-147; ධාරක ධාවකයෙකුට 87 GB තිබුනි), සහ එම පියවරට පෙර ධාවනය නොකළ, + වාර්තාව + ගේට්ටුව 711-764 s; `combine` තත්පර 26-29 ක් ගත විය.

**සංඛ්යා වල එක් වෙනසක්.** සෑම ශ්‍රිතයකම සෑම ඕෆ්සෙට් එකකදීම ක්‍රියාත්මක කිරීමේ සංඛ්‍යාවේ සෑම අමු ආදානයකම සම්පූර්ණ නැමීම සමඟ එක්-ෂර්ඩ් ගුණය එකඟ වේ (එම ධාවනයේදී සසඳන විට ශ්‍රිත 87,079, කිසිවක් වෙනස් ගණන් කිරීමක් නොවේ), සහ එසේ වූ ප්‍රකාශ, රේඛා සහ ශ්‍රිතයන් සමාන විය. යාබද පරාස කැදලි කරන්නේ කෙසේද යන්න පිළිබඳව එය එකඟ නොවේ: ඒකාබද්ධ පුස්තකාලය සෑම පියවරකදීම සමාන ගණන්වල යාබද පරාසවලට සම්බන්ධ වේ, එබැවින් කූඩුව සාම්පල හමුවන අනුපිළිවෙල මත රඳා පවතී, සහ c8 පරාසයකට එක් ශාඛාවක් ගණන් කරයි. එම ධාවනයේදී එක්-ෂර්ඩ් නැමීම තවත් ආවරණය කරන ලද ශාඛා 1,360 ක් සහ තවත් ශාඛා 1,359 ක් ගණනය කරන ලදී: 84.86% 84.93% (+ 0.07 ලක්ෂ්‍ය) බවට පත් විය. එය ක්‍රමයේ එක්-වරක් මාරුවක් මිස ශබ්දයක් නොවේ: සම්පූර්ණ නැමීමේ එකම යෙදවුම් නැවත අනුපිළිවෙලට සැකසීමෙන් එහි ශාඛා ගණන 10,838 න් 5 කින් අමු ගොනු 159 ක නියැදියක ගෙන ගියේය. ආවරණ රැට්ටුව එය නිසා චලනය නොවේ: `coverage.branches` (මූලික රේඛාව 65.08, දිශාව ඉහළට) බිඳ වැටීමකදී පමණක් අසාර්ථක වන අතර `--require-tighten` උපදේශාත්මක වන අතර `_policy.requireTighten` `false` වේ (වේග අවධිය). මෙම වෙනස් කිරීම මගින් කිසිවිටෙකත්, නිකුතුව මගින් මූලික රේඛාව නැවත මනිනු ලැබේ.

**ස්විචය තීරණය කළ ආකාරය.** ස්විචය තෙක් එක්-ෂර්ඩ් ඒකාබද්ධ කිරීම ඇදීමේ ඉල්ලීම් මත සෙවනැල්ලේ, සම්පූර්ණ නැමීමට යාබදව ධාවනය වූ අතර, `scripts/ci/compare-v8-coverage-shadow.mjs` දෙක සංසන්දනය කළේය (කෞතුක භාණ්ඩ `coverage-shadow-compare`, දින 14ක් තබා ඇත). එහි `acceptable` සඳහා ශාඛා එකතුව මනින ලද අනුපිළිවෙලෙහි ඝෝෂාව (යොමුවෙන් 0.05%) රැඳී සිටීම අවශ්‍ය වේ, ඉහත කැදලි වෙනස ඉදිකිරීම් අනුව ඉක්මවයි, එබැවින් ස්විචයේ නිර්ණායකය `equivalent` වේ : එකම යෙදවුම්, ස්ක්‍රිප්ට්, ශ්‍රිත සහ මූලාශ්‍ර සිතියම්, සෑම ඕෆ්සෙට් එකකම එකම ගණන්, සහ ප්‍රකාශ, රේඛා සහ ශ්‍රිත අනන්‍ය වේ. සම්පූර්ණ නැමීම (`prepare`, කිසිදු ආකාරයක නම් කර නොමැති විට `select-v8-coverage.mjs` තවමත් සේවය කරයි) සහ දේශීය භාවිතය සඳහා සංසන්දනය රැඳීම: එකම මුද්‍රා තැබූ අමු කෞතුක වස්තු දෙකටම නමා සංසන්දනය කරන්න.

**දන්නා සීමාව.** අර්ධයක් පරිවර්තන සාක්ෂි රැගෙන නොයයි, එබැවින් `combine` මූලාශ්‍රයක එක් කැබැල්ලක සැකැස්ම තවත් එකක් මතට ප්‍රක්ෂේපණය කළ නොහැක: එය ඉදිරිපසින් විවිධ පිරික්සුම් මූලයන් යටතේ ඒකාබද්ධ වූ කොටස් ප්‍රතික්ෂේප කරයි (`partial-checkout-roots-differ`). සත්කාරක ධාවකයන් එක් මාර්ගයක් යටතේ පරීක්ෂා කරයි, එබැවින් එහි ඇති කැබලි කිසි විටෙකත් වෙනස් නොවේ. ස්වයං-සත්කාරක තව් වෙත ඇදීමේ ඉල්ලීමක පරීක්ෂණ කොටස් යවන ගබඩා විචල්‍යය (2026-10-28 සිට ක්‍රියා විරහිත) ඒවා විවිධ මාර්ග යටතේ ධාවනය කරයි: සක්‍රිය කර ඇත, පාර්ශවයන් එම සාක්ෂි රැගෙන යන තෙක් එවැනි සෑම ඇදීමේ ඉල්ලීමකම ආවරණ කාර්යය එම ප්‍රතික්ෂේප කිරීමත් සමඟ අසාර්ථක වේ (`docs/ops/RUNNER_BOX.md`).

එක් අවස්ථාවක් ක්‍රියාත්මක කිරීමේ ගණන් වෙනස් කිරීමට දන්නා කරුණකි: ගණන් කිරීමක් ගෙන යන ශ්‍රිත මට්ටමේ සාම්පලයක් (බ්ලොක් විස්තරයක් නැත). V8 වාර්තතා විස්තර නොමැතිව ක්‍රියා කරන්නේ ඒවා කිසිදා ක්‍රියාත්මක නොවූ විට පමණක් වන අතර සැබෑ ක්‍රියාකාරී සාම්පල 171 දහසක් තුළ ගණන් කිරීමක් ඇති කිසිවක් දර්ශනය නොවීය; වර්ධක ඒකාබද්ධ කිරීම එවැනි පළමු සාම්පල දෙකේ ගණන් කිරීම තබා ගනී, එබැවින් ප්‍රතිඵලය රඳා පවතින්නේ කුමන සාම්පල පළමුව හමුවන්නේද යන්න මතය.

### රැකියාව: `quality-extended`

රැකියා මට්ටමේ `continue-on-error` නොමැතිව මිශ්‍ර රැකියාව: `--ratchet` පසු කරන පියවරක් මනින ලද ප්‍රතිගාමීත්වය එදිරිව `quality-baseline.json` මත කාර්යය අසාර්ථක වේ. `check:circular-deps` සහ ස්කෑනර් ස්ථාපන පියවර පමණක් උපදේශාත්මක වේ (පියවර මට්ටමේ `continue-on-error: true`). බාහිර ස්කෑනර් `gh release download` හරහා ස්ථාපනය කරයි; gitleaks නොමැති විට `check:secrets` self-skips (පිටවීම 0), `check:vuln-ratchet`, `check:workflows` සහ `check:openapi-breaking` අසාර්ථක වන විට ඒවායේ මිනුම් නොමැති විට වසා ඇත.

| පිටපත                    | වලංගු කරයි                                                                                                                                                                                                                   | අවහිර කිරීම                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `check:circular-deps`    | වෘත්තාකාර පරායත්තතා නොමැත (dpdm)                                                                                                                                                                                             | **උපදේශන**                                                  |
| `check:bundle-size`      | බණ්ඩල් ප්රමාණය තොප්පිය ඉක්මවා නැත; මැනිය නොහැකි ප්රමාණය ද අසාර්ථක වේ                                                                                                                                                         | **--ratchet සමඟ අවහිර කිරීම**                               |
| `check:secrets`          | ද්විමය නොමැති නම් රහස් පරිලෝකනය (gitleaks) — මඟ හැරේ                                                                                                                                                                         | **--ratchet සමඟ අවහිර කිරීම**                               |
| `check:vuln-ratchet`     | යැපුම් දුර්වලතා (osv-scanner) ප්‍රතික්‍ෂේප නොකරන්න — `--ratchet` INCOMPLETE ලෙස අසමත් වේ (පිටවීම 2) මැනිය නොහැකි නම්                                                                                                         | **--ratchet සමඟ අවහිර කිරීම**                               |
| `check:workflows`        | වැඩ ප්‍රවාහ ලින්ට් (actionlint + zizmor); missing/broken ස්කෑනර්, වලංගු නොවන වාර්තා හෝ අතුරුදහන් වූ රැට්චෙට් මූලික රේඛාව INCOMPLETE ලෙස අසමත් වේ. වලංගු සොයාගැනීම් තෝරාගත් strict/advisory/ratchet ප්‍රතිපත්තිය අනුගමනය කරයි | ක්රියාත්මක කිරීම අවශ්ය වේ; CI හි zizmor ratchet අවහිර කිරීම |
| `check:openapi-breaking` | Pinned event commits (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent) එරෙහිව පොදු API ගිවිසුම; අවශ්ය මිනුම් අසාර්ථකයි වසා ඇත                                                           | **--ratchet සමඟ අවහිර කිරීම**                               |

### රැකියාව: `docs-sync-strict`

පිළිගත් PRs සිට `main` හෝ `release/**` දක්වා ලේඛන හෝ කේත වෙනස් කිරීම් සඳහා ධාවනය වේ. අසාර්ථක වූ විට අවහිර කිරීම් ඒකාබද්ධ වේ. `quality.yml` හි `docs-gates` job ද එම වෙනස්කම් සඳහා `check:docs-all` ධාවනය කරයි.

| පිටපත                          | වලංගු කරයි                                                                                                                                   | අවහිර කිරීම                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | පහත උප දොරටු 6 අනුක්‍රමිකව ධාවනය කරන මෙටා-ගේට්ටුව                                                                                            | ඔව්                           |
| ↳ `check:docs-sync`            | CHANGELOG සහ OpenAPI අනුවාද අනුකූලතාව, PR මූල සංස්කරණය කරන විට දැඩි `llm.txt` දර්පණ, සහ මුදා හැරීමේ මාදිලියේ සම්පූර්ණ දර්පණ පරීක්ෂා කිරීම    | ඔව්                           |
| ↳ `check:docs-counts`          | ගද්‍යයේ ගණන් (සැපයුම්කරු ගණන, සංක්‍රමණ ගණන, ආදිය). මාතයන් දෙකක්: විශේෂාංගය මත `pr` PRs, `release` වෙනත් තැනක — පහත "ව්‍යුත්පන්න අගයන්" බලන්න | ඔව්                           |
| ↳ `check:env-doc-sync`         | `.env.example` හි සෑම env var එකක්ම docs වගුවක ලේඛනගත කර ඇත, සහ අනෙක් අතට                                                                    | ඔව්                           |
| ↳ `check:deprecated-versions`  | කොඩි අනුවාද පැහැදිලිවම OmniRoute වෙත ආරෝපණය කර ඇත (3.6.x සහ ඊට පෙර). දිනයන් නොසලකා හරියි.                                                    | `--strict` සමඟ පමණි           |
| ↳ `check:doc-links`            | ලේඛනවල අභ්‍යන්තර සලකුණු සබැඳි සැබෑ ගොනු වෙත විසඳයි (`[text]`/`(path)` ආකෘතිය)                                                                | ඔව්                           |
| ↳ `check:fabricated-docs`      | ලේඛනවල දක්වා ඇති මාර්ග, env vars, CLI විධාන, හක්ක නම් සහ ගොනු මාර්ග කේත පදනමේ පවතී. `--strict` හරහා දෘඪ ගේට්ටුව; ධජය නොමැතිව soft-fail.      | ඔව් ( CI හි `--strict` හරහා)  |
| `check:cli-i18n`               | CLI `t()` යතුරු `bin/cli/locales/en.json` හි පවතී (මාදි දෙකම); pt-BR / zh-CN / zh-TW සමානාත්මතාවය `en.json` සමඟ මුදා හැරීමේ මාදිලියේ පමණි    | ඔව්                           |
| `check:openapi-coverage`       | OpenAPI spec අවම වශයෙන් සැබෑ මාර්ගවල ratcheted තට්ටුවක් ආවරණය කරයි                                                                           | ඔව්                           |
| `check:openapi-security-tiers` | `openapi.yaml` හි ආරක්ෂක ස්ථර විවරණ `routeGuard.ts` වර්ගීකරණයන්ට අනුකූල වේ                                                                   | **අවහිර කිරීම (එක් දිශාවක්)** |
| `check:openapi-routes`         | `openapi.yaml` හි සෑම මාර්ගයක්ම සැබෑ `route.ts` (ප්‍රති-මායාව) වෙත නිරාකරණය වේ.                                                              | ඔව්                           |
| `check:docs-symbols`           | `docs/**/*.md` හි සෑම `/api/...` සඳහනක්ම සැබෑ `route.ts` (ප්‍රති-මායාව) වෙත නිරාකරණය වේ.                                                     | ඔව්                           |
| `i18n translation drift`       | `docs/i18n/**` දර්පණ එදිරිව `.i18n-state.json` — උපදේශනය PRs (පරිවර්තන තරංගයෙන් දර්පණ ප්‍රබෝධමත් වේ), තල්ලු කිරීම සහ රාත්‍රී කාලයේ දැඩි      | **උපදේශන** PRs මත             |

#### පරිවර්තන දර්පණ ව්‍යුත්පන්න ගොනු වේ (PR මාදිලිය එදිරිව මුදා හැරීමේ මාදිලිය)

පරිවර්තන තරංගය ( කාලසටහන්ගත `i18n-mirror-refresh.yml` ඇතුළුව `docs/i18n-*` / `chore/i18n-*`) සහ නිකුතුව refresh නැවත ලියන්න පරිවර්තනය කරන ලද දර්පණ සහ `.i18n-state.json`. මූල `llm.txt` වෙනස් කරන PRs විශේෂාංගය එහි යාන්ත්‍රික පිටපත් ද සිදු කරයි. දර්පණ දොරටු මෙම අනුපිළිවෙලෙහි `scripts/check/lib/gateMode.mjs` හරහා ඔවුන්ගේ මාදිලිය විසඳයි, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, පසුව ක්‍රියා සිදුවීම. `release` වෙත දේශීය ධාවනය පෙරනිමියෙන්.

- `check:docs-sync` සෑම චෙක්පතක්ම නිකුත් කිරීමේ මාදිලියේ ධාවනය කරයි. PR ප්‍රකාරය package.json/OpenAPI අනුවාද, root CHANGELOG ශීර්ෂයන් සහ අධිකරන ලද ලේඛන පරීක්ෂා කරයි. `config/quality/derived-paths/*.json` හි පරිවර්තන ලේඛකයෙකු ලෙස ප්‍රකාශ කරන ලද ප්‍රධාන ශාඛාවක් දර්පණ චෙක්පත් දෙකම දැඩි ලෙස ක්‍රියාත්මක කරයි. `llm.txt` සංස්කරණය කරන PR හෝ එහි පිටපත් දැඩි `llm.txt` චෙක්පත ක්‍රියාත්මක කරන අතර පරිවර්තනය කළ CHANGELOG දර්පණ සංස්කරණය කරන PR දැඩි CHANGELOG චෙක්පත ධාවනය කරයි. docs jobs දෙකම Diff Base ලෙස Action PR merge commit හි පළමු මාපිය භාවිතා කරයි. PR එකක් `llm.txt` මූලය වෙනස් කරන විට, `node scripts/i18n/sync-llm-mirrors.mjs` ධාවනය කර එහි ප්‍රතිදානය මූල වෙනස සමඟ සිදු කරන්න. අනෙකුත් PRs සඳහා, සෑම දර්පණයක්ම පවතින විට, එහි `---` බෙදුම්කරු තබා ගන්නා අතර, මූල ශරීරය හෝ බොහෝ දර්පණ බෙදා ගන්නා ශරීරය රැගෙන යන විට, අනුකූලතා පරීක්ෂාව උරුම වූ `llm.txt` ප්ලාවිතය ඉවසයි.
- `check:pr-derived-paths` මෙම යාන්ත්‍රික පිටපත් වලට මූල `llm.txt` වෙනස් කිරීමක් සමඟ අවසර ලබා දෙන්නේ කැපවූ පිටපත් ඒවායේ ප්‍රාදේශීය ශීර්ෂයන් ඇතුළුව මූලික අනුවාද වලින් කොපියර් ප්‍රතිදානයට ගැලපෙන විටය. අනෙකුත් පරිවර්තන පවතින ව්‍යුත්පන්න-පවුල් නීති අනුගමනය කරයි.
- පූර්ව-කමිටු හක්ක `check-docs-sync.mjs --mode=pr` ක්‍රියාත්මක වන්නේ සාමාන්‍ය දේශීය ධාවනයක් මුදා හැරීමේ මාදිලියට පෙරනිමි වන බැවිනි, එහිදී පාදමෙන් උරුම වූ පරණ කැඩපතක් පරිවර්තන තරංගය ක්‍රියාත්මක වන තෙක් ඊළඟ සෑම කැපවීමක්ම අවහිර කරයි. හස්කි කොක්කක් මඟින් ධාවනය වන ඕනෑම මාදිලියේ දැනුවත් ද්වාරයකට එම රීතියම අදාළ වේ, හක්ක `--mode=pr` පසුකරමින් සහ මුදා හැරීමේ මාදිලියේ ධාවනය දැඩි තීන්දුවක් සපයයි.
- දර්පණ-අන්තර්ගත ඒකක පරීක්ෂණ (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — මුදා හැරීමේ මාදිලිය සෑම පෙදෙසක්ම තහවුරු කරයි. PR මාදිලිය `.i18n-state.json` (සම්පූර්ණ-ගොනු හෑෂ්, හෝ කොටසේ පටිගත කරන ලද කොටස් හෑෂ් පරීක්ෂණ පින්) අනුව ඉංග්‍රීසි මූලාශ්‍රය සමඟ පවතින දර්පණ පමණක් ප්‍රකාශ කරන අතර පරණ ඒවා හේතුවක් ඇතිව මඟ හරියි. `target_hash` ප්‍රොවෙන්න්ස් චෙක්පත් සෑම පෙදෙසක් සඳහාම ක්‍රම දෙකෙන්ම ක්‍රියාත්මක වේ. නැවුම්බව `## ` කොටසකට, ඒකකය `run-translation.mjs` හෑෂ්; දිගු කොටසක් (මෙම ගොනුවේ ද්වාර ඉන්වෙන්ටරිය එයින් අඩක් පමණ වේ) යන්නෙන් අදහස් වන්නේ එහි ඇති ඕනෑම සංස්කරණයක් එම දර්පණ යල් පැන ගිය අතර, ඔවුන්ගේ PR මාදිලියේ ප්‍රකාශයන් ඊළඟ තරංගය දක්වා මඟ හැරේ. ඉංග්‍රීසි මූලාශ්‍රයේ තවදුරටත් අඩංගු නොවන නැංගුරමක් සම්පූර්ණ ගොනු සංසන්දනය වෙත ආපසු වැටේ.
- PRs මත `i18n translation drift` — උපදේශනය, තල්ලු කිරීම, රාත්‍රී සහ මුදා හැරීමේ කප්පාදුව තදින්, එබැවින් පරණ දර්පණයකට නිකුතුවක් තුළ නැව්ගත කළ නොහැක.

`scripts/i18n/sync-llm-mirrors.mjs` ( `syncLlmMirrors()` ලෙසද අපනයනය කරයි, `--dry-run` සමඟ) PR හි ඇති `llm.txt` දර්පණ ඒවායේ මූලාශ්‍රය වෙනස් කරයි. මුදා හැරීම නැවුම් කිරීම, පරිවර්තන තරංගය සහ නියමිත `i18n-mirror-refresh.yml` ද එය ක්‍රියාත්මක කරයි. නියමිත නැවුම් කිරීම වියළි ධාවනයකින් උරුම වූ ප්ලාවිතය හඳුනාගෙන `check:docs-all` ට පෙර පිටපත් සමමුහුර්ත කරයි.

`docs/diagrams/` යටතේ ඇති README SVGs දොළහ ජනනය වේ (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ඒවා සියල්ල නැවත උත්පාදනය කරයි). සෑම එකකටම බයිට් සංසන්දනය කිරීමේ ඒකක පරීක්ෂණයක් ඇත (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) එය කැපවූ ගොනුව මුදා හැරීමේ මාදිලියේ පරණ වූ විට අසමත් වේ; PR හි, `check:generated-artifacts` විසින් SVG විනිශ්චය කරයි, PR සංස්කරණය කරන අතර පාදයේ ප්ලාවිතය මුදා හැරීමේ නැවුම් කිරීමට ඉතිරි වේ ( [උත්පාදනය කරන ලද ගොනු සහ ව්‍යුත්පන්න මූලික රේඛා](#generated-files-and-derived-baselines-written-at-release) බලන්න) — සහ `check:docs-counts` ඔවුන්ගේ `<text>` නෝඩ් වලින් කැනොනිකල් සංඛ්‍යා — කියවයි, එම නිසා ලුහුඬු සටහන් කරන ලද සෑම පියවරක්ම ගොනුව තුළ `<text>` වේ. SVG කැනොනිකල්-සංඛ්‍යා චෙක්පත `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) හි ලැයිස්තුගත කර ඇති ගොනු කියවයි: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` සහ `tier-flow-light.svg`; free-forever, catalog-entry, recurring-pool සහ ලකුණු කිරීමේ සාධක හිමිකම් ද `promise-pillars.svg`, `free-tier-budget.svg` සහ `strategies-grid.svg` කියවනු ලැබේ. මෙම උත්පාදක යන්ත්‍ර අඳින ගණන් (සැපයුම්කරුගේ මුළු, MCP මෙවලම්, මාර්ගගත කිරීමේ උපාය මාර්ග, නොමිලේ-සදහටම සපයන්නන්, ...) `scripts/docs/readmeFacts.mjs` හරහා `docs/reference/derived-facts.json` snapshot වලින් පැමිණේ, වචන වලින් නොවේ, එබැවින් ඕනෑම ශාඛාවක රූප සටහනක් ප්‍රතිනිර්මාණය කිරීම කැප වූ ගොනුව ප්‍රතිනිෂ්පාදනය කරයි. `free-tier-budget.svg` එහි පේළි අඳින්නේ එකම ස්නැප්ෂොට් එකෙන් (`code.freeTierBudget`, නාමාවලිය කරුණු විමර්ශන වාර්තා සාරාංශ කරයි), එබැවින් `FREE_MODEL_BUDGETS` වෙත වෙනස් කිරීමක් CI රතු පැහැයට හැරවීම වෙනුවට ඊළඟ නැවුම් කිරීමේදී කාඩ්පතට ළඟා වේ.

### ව්‍යුත්පන්න අගයන්: `pr` සහ `release` ද්වාර මාතයන්

විශේෂාංගයක් PR කිසිවිටක එහි පාදයේ තත්ත්වය මත රඳා පවතින අගයක් ලියන්නේ නැත: සපයන්නා, සංක්‍රමණය, MCP-මෙවලම් සහ උපාය මාර්ග ගණන්, README SVG අංක, කරුණු සැණ රුව. එක් පියවරක් ඒවා සියල්ල නැවත ගණනය කරයි, `npm run release:refresh-derived`, නිකුත් කිරීම සහ රාත්‍රී ව්‍යුත්පන්න-refresh PR මගින් ධාවනය වේ. ඉතින්** මුදා හැරීම් අතර පදනම නිර්මාණය අනුව සජීවී කේතය පිටුපස ඇත** , සහ සජීවී කේතය සමඟ ගස සංසන්දනය කළ ගේට්ටුවක් හෝ පරීක්ෂණයක් සහෝදරයෙකු සැපයුම්කරුවෙකු එක් කළ පසු සෑම PR මත රතු වනු ඇත. එබැවින් ව්‍යුත්පන්න අගයන් විනිශ්චය කරන ද්වාර ක්‍රම දෙකෙන් එකකින් ක්‍රියාත්මක වේ, `scripts/check/lib/gateMode.mjs` මගින් විසඳනු ලැබේ (පළමු තරගයේ ජයග්‍රහණ):

1. විධාන රේඛාවේ`--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` පරිසර විචල්‍යය (`pr` හෝ `release`);
3. ස්වයංක්‍රීය, GitHub ක්‍රියා ඉසව්වෙන්: හිස `release/v*` නොවන `pull_request`, `merge_group` හෝ `omni-queue/**` → `pr` වෙත තල්ලු කිරීම; අනෙක් සියල්ල (තල්ලු කිරීම, කාලසටහන, යැවීම, මුදා හැරීම PR `release/v* → main`, ඕනෑම දේශීය ධාවනය) → `release`.

එක් එක් මාදිලියේ `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) අසමත් වන්නේ කුමක්ද:

| මාදිලිය   | අසාර්ථකයි                                                                                                                                                                                                                                                                                                                                                                                                                 | සජීවී කරුණු අවශ්‍යයි |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `release` | සෑම චෙක්පතක්ම, ගසෙන් එකතු කරන ලද කරුණු වලට එරෙහිව දැඩි සමානාත්මතාවය (ගේට්ටුව සැමවිටම පැවති හැසිරීම): පරණ ගණන් කිරීම, අනුවාදය, ආවරණ තට්ටුව හෝ SVG අංකය STRICT ප්ලාවිතය වේ                                                                                                                                                                                                                                                  | ඔව්                  |
| `pr`      | එකම හිමිකම් නිස්සාරක සහිත PR පදනමට එරෙහිව වෙනස් වූ වෙනස සිදු කළ දේ පමණි: (1) එම චෙක්පත සහ ගොනුව සඳහා පාදකයේ නොතිබූ කළමනාකරණය කළ අගයක් ("PR සංස්කරණය කළ කළමනාකරණය කළ අංකයක් — රේඛාව පාදක පෙළට ප්‍රතිසාධනය කරයි"); (2) අත්‍යවශ්‍ය හිමිකම් පෑමක් ගෙන යන ලද පදනම සහ හිස නැති විය. කිසිදු කරුණක් අවශ්‍ය නොවන අන්තර්ගත විචල්‍යයන් මුදා හැරීමේ ආකාරයෙන් ක්‍රියාත්මක වේ; මුදා හැරීමට පමණක් වන චෙක්පත් ලැයිස්තුගත කර මඟ හරිනු ලැබේ | නැත                  |

නියෝජිත උපදෙස් ගොනු රැගෙන යයි** නැත** ව්‍යුත්පන්න ගණන මුළුමනින්ම: `AGENTS.md`, `llm.txt` (සහ එහි `docs/i18n/*/llm.txt` පිටපත්), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` සහ සෑම `skills/*/SKILL.md` ලක්ෂ්‍යයක්ම ප්‍රභවයට (උදාහරණයක් ලෙස `src/shared/constants/routingStrategies.ts` හි `ROUTING_STRATEGY_VALUES` ) සහ ඒ වෙනුවට `npm run facts` වෙත. වෙනස් නොවන "ව්‍යුත්පන්න ගණන් නොමැත (නියෝජිත-උපදෙස් ගොනුව ...)" එහි ගණන් කිරීම අසාර්ථක වේ (සැපයුම්කරුවන්, සංක්‍රමණයන්, MCP මෙවලම් සහ විෂය පථයන්, මාර්ගගත කිරීමේ උපාය මාර්ග, ලකුණු කිරීමේ සාධක, මාදිලි ඇසුරුම්), එබැවින් නිකුතු නැවුම් කිරීම කිසි විටෙක උපදෙස් ගොනුවක් නැවත ලිවිය යුතු නොවේ.

`pr` ප්‍රකාරයේදී ලේඛක ශාඛාවලට කළමනා කළ අගයන් සංස්කරණය කළ හැක: `chore/derived-*` (රාත්‍රී නැවුම් කිරීම PR), `release/v*`, සහ පරිවර්තන තරංග `docs/i18n-*` සහ `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). පෝලිම් කාණ්ඩ (`merge_group`, Mergify drafts, `omni-queue/**`) නැවත විනිශ්චය නොකෙරේ: ඒවා දැනටමත් එකින් එක විනිශ්චය කර ඇති ගේට්ටුව PRs එකතු කරයි.

පිටවීමේ කේත: `0` clean · `1` STRICT ප්ලාවිතය (හෝ `--strict` සමඟ මෘදු ප්ලාවිතය ) හෝ කළමනාකරණය කළ අගය උල්ලංඝනය කිරීම · `2` යටිතල පහසුකම් — කේත කරුණු රැස් කළ නොහැකි විය (tsx පරීක්ෂණය අසාර්ථක වී හෝ කල් ඉකුත් වී ඇත; කල් ඉකුත්වීම `OMNIROUTE_FACTS_TIMEOUT_MS`, CI 0, පෙරනිමිය 00 PR diff පදනම විසඳිය නොහැක. පිටවීම 2 කිසි විටෙක ලේඛන අපසරනය නොවේ: කාර්යය නැවත ධාවනය කිරීම හෝ පරිසරය නිවැරදි කිරීම.

එක් එක් මාදිලිය ක්‍රියාත්මක වන තැන:

| කොහෙද                                                                                                            | මාදිලිය                                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| විශේෂාංගය PR — `ci.yml` job `docs-sync-strict`, `quality.yml` පියවර "Docs නිරවද්‍යතාවය"                          | `pr` (ස්වයංක්රීය); කාර්යය `BASE_SHA` ලෙස පදනම පසුකර `fetch-depth: 2` සමඟ පරීක්ෂා කරයි                                                                                                                         |
| `merge_group`, `omni-queue/**` අපේක්ෂකයින්, ඒකාබද්ධ දුම්රියේ සම්පූර්ණ ගේට්ටු ලැයිස්තුව                           | `pr`                                                                                                                                                                                                          |
| PR (`release/v* → main`), තල්ලු කිරීම්, කාලසටහන්ගත සහ අතින් ධාවනය මුදා හරින්න                                    | `release`                                                                                                                                                                                                     |
| නිකුතුව-කොළ (`scripts/quality/validate-release-green.mjs`)                                                       | HARD අයිතම `OMNIROUTE_GATE_MODE=pr` සමඟ ධාවනය වේ ("පාදම කැඩී ගියේද?"); DRIFT අයිතමය `derived-refresh` `npm run release:refresh-derived -- --check` ධාවනය කරයි (දැඩි දසුන, කිසි විටෙකත් පාදම-රතු විවෘත නොකරයි) |
| මුදා හැරීම (`/generate-release` අදියර 0a සහ 1; නිපුණතා රැහැන්වීම වෙනම හිමිකරු විසින් අනුමත කරන ලද වෙනස් කිරීමකි) | `npm run release:refresh-derived` ව්‍යුත්පන්න ගොනු ලියයි; PR ගේම චෙක්පත් නිකුත් කර පසුව `release` ආකාරයෙන් ක්‍රියාත්මක වේ                                                                                     |
| `nightly-derived-refresh.yml` (දෛනික, ඉහළම `release/vX.Y.Z`, මුදා හැරීම-කැටි කිරීම යටතේ මඟ හැරිය)                | `npm run release:refresh-derived -- --profile=nightly`; වෙනසක් මත එය `chore/derived-refresh` සිට ONE PR විවෘතව තබයි; කිසි විටෙකත් ඒකාබද්ධ නොවේ                                                                |

එය පිටුපස ඇති විධාන:

- `npm run facts` සෑම ව්‍යුත්පන්න සංඛ්‍යාවක්ම JSON (`scripts/release/facts.mjs`) ලෙස මුද්‍රණය කරයි. `--key=code.mcpTools` එක අගයක් මුද්‍රණය කරයි, `--snapshot` සජීවී ගස වෙනුවට කැප වූ සැණ රුව කියවයි. කරුණු එකතු කළ නොහැකි වූ විට 2 පිටවන්න.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ව්‍යුත්පන්න ගොනු මෙම අනුපිළිවෙලින් එක් අවසරයකින් නැවත ගණනය කරයි ( `--only=` සඳහා පියවර ids ): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers` (ගණන ද්වාරයෙහි නැවත ලිවීමේ සැලැස්ම ඔවුන්ගේ ලේඛනවලට යොදනු ලැබේ), පසුව `docs/i18n/` වෙත `readme-diagrams` යනු ලැබේ (උත්පාදනය කරන ලද `SKILL.md`), `skills` (ගස නැව් `syncE2eTimings` වන තුරු මඟ හැර `OMNIROUTE_TRANSLATION_*`), `e2e-timings` `ui-keys` ප්රූන්ස් යතුරු `en.json` පහත වැටී ඇත, සහ `--rewritten-since=<ref>` — පෙරනිමියෙන් `origin/main` — සමඟ ඉංග්‍රීසි අගයන් නැවත පෝලිම් කරයි, අවසාන නිකුතුවේ සිට නැවත ලියා ඇත; අගයන් පරිවර්තනය කරනු ලබන්නේ පසුගිය නිකුතුවේ සිට එම වටපිටාවේ හෝ `.env` හි ධාවනය වන පරිසරය තුළ පමණි. යතුරු කියවනු ලැබේ) හෝ Google එන්ජිම මගින් එය කිසි විටෙකත් `__MISSING__` සලකුණු ලියන්නේ නැත: මුදා හැරීමේ පැතිකඩ අසමත් වේ, රාත්‍රියේදී යතුරු මඟ හරියි, සහ `--allow-untranslated` ඒවා හිතාමතාම ලියයි), `llm-mirrors` සහ `verify-generated` (ලිවිමකින් පසු, `check:generated-artifacts` සහ `check:agent-skills-sync` මුදා හැරීමේ මාදිලියේ සමත් විය යුතුය; `--check` ඉවත් වූ විට `--only` මග හැරිය යුතුය). `changelog` පියවර තේරීම වේ (`--with-changelog`, මුදා හැරීමේ පැතිකඩ පමණි). `--profile=nightly` කිසි විටෙකත් අනුවාද හිමිකම් පෑමක් ස්පර්ශ නොකරයි. ඕනෑම ගොනුවක් වෙනස් වන විට හෝ කළමනාකරණය කළ අගයකට අතින් සංස්කරණයක් අවශ්‍ය වූ විට (දෙකම ලැයිස්තුගත කිරීම) `-- --check` සමඟින් එය කිසිවක් නොලියන අතර 1න් පිටවෙයි; යටිතල පහසුකම් අසාර්ථක වීමක් මත 2 පිටවීම. `--json` ප්රතිඵලය JSON ලෙස මුද්රණය කරයි. `docker-pulls` පියවර Docker Hub මත `diegosouzapw/omniroute` සහ `cheaperinference/omniroute` හි ඇදීමේ ගණන් එකතු කර ආකෘතිගත ලාංඡනය `docs/badges/docker-pulls.json` වෙත ලියයි. `--check` හි පියවර මඟ හරින අතර, Docker Hub ඉල්ලීමක් අසාර්ථක වුවහොත්, පවතින ඕනෑම ලාංඡන ගොනුවක් සමඟ නැවුම් කිරීම දිගටම සිදුවේ.
- `docs/reference/derived-facts.json` යනු අවසන් වරට භාවිතා කළ කරුණු වල සැණෙපොට් එකයි. එය ලියන්නේ නැවුම් කිරීම පමණි. README SVG උත්පාදක යන්ත්‍ර එය කියවන අතර, PR-කාල ඒකක පරීක්ෂණ මගින් කැප වූ ලේඛන සහ ජනනය කරන ලද ගොනු — සමඟ සජීවී කේතය සමඟ සසඳන්නේ නැත. කට්ටලයේ තනි සජීවී සංසන්දනය වන්නේ `tests/unit/check-docs-counts-sync.test.ts` හි "නිදහස් නැවුම් කිරීම චක්‍රය වසා දමයි" : සජීවී කරුණු සමඟ, මතකයේ යෙදෙන refresh හි නැවත ලිවීමේ සැලැස්ම එය වාර්තා නොකරන STRICT ප්ලාවිතයක් ඉතිරි නොකරන අතර නැවත සැලසුම් කිරීම කිසිවක් වෙනස් නොකරයි.

දේශීයව ප්‍රතිනිෂ්පාදනය කිරීමට (දේශීය ධාවනයක් පෙරනිමියෙන් `release` වෙත ):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

විසඳිය හැකි පදනමක් නොමැතිව ( `BASE_SHA`/`BASE_REF` නැත, දේශීය `origin/release/v<version>` නැත) දේශීය `pr` ධාවනය අනතුරු ඇඟවීමක් මුද්‍රණය කර අසාර්ථක වීම වෙනුවට වෙනස මඟ හරියි.

### රැකියාව: `i18n-ui-coverage`

| පිටපත                             | වලංගු කරයි                                                                                                                                                                             | අවහිර කිරීම               |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (පේළිගත) | UI i18n යතුරු ආවරණය ≥ 65% වේ                                                                                                                                                           | ඔව් (මාදි දෙකම)           |
| `check:ui-icu`                    | සෑම UI නාමාවලියකම සෑම පණිවිඩයක්ම `IntlMessageFormat` සමඟ සම්පාදනය වේ                                                                                                                   | ඔව් (මාදි දෙකම)           |
| `check-ui-value-drift` (පේළිගත)   | නැවත ලියූ ඉංග්‍රීසියකි** වටිනාකම** කිසිදු පරණ පරිවර්තනයක් ඉතිරි නොකරයි                                                                                                                 | ඔව් (නිදහස් මාදිලිය පමණි) |
| `check-new-key-coverage` (පේළිගත) | ඒ** අලුත්** ඉංග්‍රීසි යතුර සෑම පෙදෙසියකම පරිවර්තනය කර ඇත — a `__MISSING__:` ලකුණුකරය ප්‍රතික්ෂේප වේ                                                                                    | ඔව් (නිදහස් මාදිලිය පමණි) |
| `check-key-completeness` (පේළිගත) | සෑම UI නාමාවලියක්ම (සහ, `--catalog=cli` සමඟ සෑම CLI නාමාවලියක්ම) එහි `en.json` හි යතුරු කට්ටලය හරියටම දරයි; `pr` ප්‍රකාරයේදී, එක් එක් නාමාවලිය PR ඒකාබද්ධ පදනමේදී තමන්ටම වෙනස් විය     | ඔව් (මාදි දෙකම)           |
| `check-translation-ratio`         | එක් පෙදෙසකට තත්‍ය පරිවර්තන අනුපාතය (ඉංග්‍රීසියට සමාන / තැන් දරන්නා / අවසර ලැයිස්තුවෙන් පිටත අතුරුදහන් වූ කොළ) `config/quality/i18n-translation-baseline.json` + ස්ලැක් නොඉක්මවිය යුතුය | ඔව් (නිදහස් මාදිලිය පමණි) |

`fetch-depth: 0` — අගය-ප්ලාවිත ද්වාරය ඒකාබද්ධ පදනමට එරෙහිව `en.json` වෙනස් වේ.

**ආකාර දෙකක් (2026-11-13 සිට).** විශේෂාංගයක් PR `en.json` (සහ `bin/cli/locales/en.json`) හි යතුරු එකතු කරයි හෝ නැවත ලියයි සහ වෙනත් ස්ථාන ස්පර්ශ නොකරයි; `check:pr-derived-paths` (රැකියාව `pr-test-policy`, Family `config/quality/derived-paths/translation.json`) විශේෂාංග PR අසමත් වේ. අනෙක් පෙදෙසි නිකුතුවකට වරක් `release:refresh-derived` මගින් සම්පූර්ණ වේ, එය `scripts/i18n/sync-ui-keys.mjs` හි `syncUiKeys()` ලෙස හඳුන්වයි (අතුරුදහන් යතුරු එකතු කරන්න, වැටුණු ඒවා කප්පාදු කරන්න, නැවත ලියන ලද ඉංග්‍රීසි පරිවර්තන `rewrittenSinceRef` සමඟ ලකුණු කරන්න, පරිවර්තනය කරන්න) හෝ පරිවර්තන තරංගයකින්. දොරටු `scripts/check/lib/gateMode.mjs` වෙතින් මාදිලිය කියවයි: `pr` මාදිලියේ (විශේෂාංග PRs, `merge_group`, `omni-queue/**`) මුදා හැරීමේ මාදිලියේ දොරටු `SKIP reason=pr-mode` මුද්‍රණය කර 0 පිටවීම; `release` ප්‍රකාරයේදී ( PR මුදා හැරීම, `main`, `workflow_dispatch`, local run වෙත තල්ලු කරයි) ඒවා පෙර පරිදිම දැඩි වන අතර, PR මුදා හැරීමේදී diff-aware අයට `BASE_REF=origin/main` ලැබේ, එබැවින් ඔවුන් චක්‍රය එකතු කරන ලද හෝ නැවත ලියන ලද සෑම යතුරක්ම විනිශ්චය කරයි. විශේෂාංග-PR තීන්දුව දේශීයව `--mode=pr` සමඟින් පෙරදසුන් කරන්න.

තවමත් `pr` ප්‍රකාරයේදී ස්ථාන නාමාවලි වෙනස් කරන PR (පරිවර්තන තරංගයක්, මුදා හැරීම නැවුම් කිරීම, පරිවර්තනයට පමණක් නිවැරදි කිරීමක්) මඟ හරිනු නොලැබේ: `check-key-completeness` එය වෙනස් කරන ලද එක් එක් නාමාවලිය එකම නාමාවලියට එරෙහිව ඒකාබද්ධ කිරීමේ පදනමේදී විනිශ්චය කරයි (`scripts/i18n/lib/touched-catalogs.mjs`) සහ යතුරක් මත අසමත් වීම, නාමාවලිය නැති වී යයි, යතුරු `en.json` තවදුරටත් ඉංග්‍රීසි පරිවර්තනයක් බවට පත් නොවේ, සැබෑ පරිවර්තනයක් බවට පරිවර්තනය නොවේ `__MISSING__:` ස්පර්ශ නොකළ ඉංග්‍රීසි තන්තුවක placeholders/tags අන්තර් ඛණ්ඩනය PR. PR හි නව නාමාවලියක් මුළු `en.json` යතුරු කට්ටලයම රැගෙන යා යුතුය. එය PR ස්පර්ශ කරන නාමාවලි සඳහා, අනුපාතය සහ CLI සමානාත්මතාවයේ දොරටු දකින දේ ආවරණය කරයි.

ප්‍රාදේශීය සමානාත්මතා ඒකක පරීක්ෂණ (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` හරහා එම මාතයන් අනුගමනය කරයි: `pr` ප්‍රකාරයේදී ඔවුන් ප්‍රධාන සමානාත්මතා ප්‍රකාශයන් මඟහරින අතර ඒකාබද්ධ කිරීමේ සිට ඉංග්‍රීසියෙන් වෙනස් වූ යතුරුවල තැන් දරන්නා සමානාත්මතාවය යාවත්කාලීන කිරීමට පිටත් වේ (සෑම යතුරක්ම ඒකක පාදය කියවීමට නොහැකි වූ විට) ඒ උපකාරකයා තමයි** පමණි** අනුමත ප්‍රකාරය-කොන්දේසි සහිත මඟ හැරීම: `check:test-masking` ගණන් කරන්නේ `.skip(` සහ `{ skip: true }` නමුත් එය ආපසු ලබා දෙන ගණනය කළ `{ skip: "<reason>" }` නොවේ, එබැවින් `tests/unit/locale-parity-mode.test.ts` එය භාවිතා කිරීමට අවසර දී ඇති පරීක්ෂණ ලැයිස්තුව pins — එකක් එකතු කිරීම එම ලැයිස්තුවට සමාලෝචනය කළ සංස්කරණයකි.

#### `check-ui-value-drift` — පරණ-පරිවර්තන දොරටුව

එක් i18n ප්‍රතිගාමීත්වය අනෙක් දොරටුවලට ව්‍යුහාත්මකව නොපෙනේ: ඉංග්‍රීසි අගයක් නැවත ලියා ඇති අතර _previous_ ඉංග්‍රීසියෙන් ලබාගත් පරිවර්තන පිටුපසින් පවතිනු ඇත, එබැවින් ඉංග්‍රීසි නොවන පරිශීලකයින් විශ්වාසයෙන් වචන සහිත, දැන් වැරදි පිටපතක් කියවමින් සිටිති.

මෙය සැබෑ ලෙස නැව්ගත කරන ලදී. `oauthModal.googleOAuthWarning` නැවත ලියා ඇත්තේ Antigravity පිවිසුම් සහායකයා ගොඩ බැස්ස විට (#5203);** ස්ථාන 43න් 39ක්** එම සැපයුම්කරුට සම්පූර්ණ කළ නොහැකි ප්‍රවාහයක් — "සම්පූර්ණ URL පිටපත් කර පහතින් අලවන්න" ලෙස ක්‍රියාකරුවන්ට කියමින් පෙළ තබා ඇත. එය #8463 දක්වා නොපෙනී ගියේ මන්ද:

- `sync-ui-keys` නැවත පිරවීමේ යතුරු පමණි** නොපැමිණීම** , කවදාවත් එහෙම නැති ඒවා** පරණයි** ;
- `check-ui-keys-coverage` යතුර _පැමිණීම_ ගණන් කරයි, එබැවින් පරණ පරිවර්තනයක් ආවරණය කර ඇති පරිදි ලකුණු කරයි;
- `check-translation-drift` `docs/i18n/<locale>/**.md` ලේඛන දර්පණ — නිරීක්ෂණය කරයි එය කිසි විටෙකත් `src/i18n/messages/*.json` කියවන්නේ නැත. එය ජොබ් `docs-sync-strict` හි ක්‍රියාත්මක වේ: PRs මත උපදේශනය, තල්ලු කිරීම සහ රාත්‍රියේදී දැඩි; පරිවර්තන තරංගය දර්පණ නැවුම් කරයි, විශේෂාංගය නොවේ PR.

**වෙනස්-දැනුවත්, මූලික පිටුබලය සහිත නොවේ.** එය වැඩ කරන ගසට එරෙහිව ඒකාබද්ධ පදනමේ `en.json` සංසන්දනය කරයි; ඉංග්‍රීසි අගය වෙනස් වූ සෑම යතුරක් සඳහාම, තවමත් ස්පර්ශ නොකළ පරිවර්තනයක් ඇති ඕනෑම පෙදෙසක් පරණ වේ. මෙය හිතාමතාම** පෙර පැවති ණය කැටි කරයි** — a diff දිගුකාලීන පරිවර්තනයක් පැමිණියේ කුමන පැරණි ඉංග්‍රීසියෙන්දැයි හෙළි කළ නොහැක, එබැවින් ගේට්ටුව විනිශ්චය කරන්නේ වත්මන් වෙනස ස්පර්ශ කරන දේ පමණි. විකල්පය (එක් ප්‍රධාන හෑෂ් බේස්ලයින් එකක්) සඳහා ~ 600 KB ජනනය කරන ලද ගොනුවක්, 3 × දැනට පවතින විශාලතම බේස්ලයින් එකක්, සෑම i18n PR මතම වැය වේ.

එය තෘප්තිමත් කිරීමට ක්රම දෙකක්:

1. බලපෑමට ලක් වූ පරිවර්තන යාවත්කාලීන කරන්න, හෝ
2. ඒවා `__MISSING__:<new english>` — ලෙස සකසන්න ධාවන කාලය පසුව නිවැරදි කරන ලද ඉංග්‍රීසි (`src/i18n/request.ts::deepMergeFallback`, #7258) සහ පරිවර්තනය සඳහා ප්‍රධාන පෝලිම් සේවය කරයි.

තන්තුව නම්** අර්ථය** වෙනස්, කැමති** යතුර නැවත නම් කිරීම** : නව යතුරකට පරණ පරිවර්තනයක් උරුම විය නොහැක. එනම් #8463 රටාවයි.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

පාදක නාමාවලිය කියවිය නොහැකි විට `SKIP reason=base-unresolved` සමඟින් 0 පිටවෙයි (පදනම ref නොමැති නොගැඹුරු ක්ලෝනය), `check-openapi-breaking` පිළිබිඹු කරයි. මුදා හැරීමේ මාදිලිය පමණි: විශේෂාංගයක් PR ඉංග්‍රීසි නැවත ලියන අතර එහි නතර වේ; නිකුතුව refresh එය අත්හැර දැමූ පරිවර්තන සලකුණු කරයි (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### රැකියාව: `i18n`

සම්පූර්ණ i18n වලංගුකරණ න්‍යාසය (එක් ස්ථානයකට එක් කාර්යයක්). සම්පූර්ණ කාර්යය උපදේශන වේ.

| පිටපත                           | වලංගු කරයි                        | අවහිර කිරීම                                                |
| ------------------------------- | --------------------------------- | ---------------------------------------------------------- |
| `validate_translation.py quick` | එක් පෙදෙසකට පරිවර්තන සම්පූර්ණත්වය | **උපදේශන** (සම්පූර්ණ කාර්යය මත `continue-on-error: true` ) |

### රැකියාව: `pr-test-policy`

ඇදීමේ ඉල්ලීම් මත පමණක් ධාවනය වේ.

| පිටපත                  | වලංගු කරයි                                                                                                                                       | අවහිර කිරීම |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, හෝ `bin/` හි නිෂ්පාදන කේතය වෙනස් කරන PRs පරීක්ෂණ ඇතුළත් කළ යුතුය හෝ යාවත්කාලීන කළ යුතුය (Hard Rule #8)         | ඔව්         |
| `check:test-masking`   | වෙනස් කරන ලද පරීක්ෂණ ගොනු ශුද්ධ තහවුරු කිරීම් ගණන අඩු නොකරයි හෝ `assert.ok(true)` tautologies එකතු නොකරයි                                        | ඔව්         |
| `check:pr-evidence`    | PR ශරීරය වෙනස් කිරීම සඳහා test/VPS සාක්ෂි උපුටා දක්වයි ( PR ගද්‍ය — බිඳෙනසුලු ග්‍රේප් කිරීමෙන් Hard Rule #18 යාන්ත්‍රිකකරණය කරයි, Backlog බලන්න) | ඔව්         |

### රැකියාව: `test-vitest`

`build` පසු ධාවනය වේ. අසාර්ථක වූ විට අවහිර කිරීම් ඒකාබද්ධ වේ.

| කට්ටලය           | වලංගු කරයි                                                  | අවහිර කිරීම                                                                                                                |
| ---------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP සේවාදායකය (මෙවලම් 110), autoCombo, cache — vitest ධාවකය | ඔව්                                                                                                                        |
| `test:vitest:ui` | UI සංරචක පරීක්ෂණ — vitest ධාවකය                             | **අවහිර කිරීම** — පෙර පවතින අසාර්ථකත්වයන් `vitest.config.ts` හි පැහැදිලිවම බැහැර කර ඇත; නව අසාර්ථකත්වයන් කාර්යය අසාර්ථක වේ |

### රැකියාව: `test-doc-pinned`

ලේඛන හෝ පණිවිඩ නාමාවලි (`code != 'true'` සහ `docs == 'true'` හෝ `i18n == 'true'`) වෙනස් කරන කේතයකින් තොරව ඇදීමේ ඉල්ලීමක් මත ධාවනය වේ. අසාර්ථක වූ විට අවහිර කිරීම් ඒකාබද්ධ වේ (ඇතුළත් වීමේ කොන්දේසිය `pr-without-code`, එය රැකියාවේ `if` පිළිබිඹු කරයි).

එවැනි PR ඒකකය, Vitest සහ ඒකාබද්ධ කිරීමේ කාර්යයන් මඟ හරියි, නමුත් සමහර පරීක්ෂණ ලේඛනයක් හෝ නාමාවලියක් ගොනුවක් ලෙස කියවයි (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). 2026-11-28 දක්වා ඔවුන් දිව ගියේ සර්ව පෝලිම් කණ්ඩායම තුළ පමණි, එහිදී එකක් බිඳ දැමූ docs PR මුළු කණ්ඩායමම රතු කර ඇත.

| පිටපත                                         | කරයි                                                                                                                                                  |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | වෙනස් කරන ලද ලේඛනයක් හෝ නාමාවලියක් හෝ එය අඩංගු නාමාවලියක් නම් කරන ලුහුබැඳ ගිය පරීක්ෂණ ගොනු ලැයිස්තුගත කරයි                                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | එම ලැයිස්තුව `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` සහ `test:vitest:ui` යන විධානයන් සමඟ ධාවනය කරයි, `package.json` වෙතින් කියවන්න |

වෙනස් කරන ලද ගොනු අදින්න ඉල්ලීමේ ඒකාබද්ධ කිරීමේ කැපවීමෙන් කියවනු ලැබේ, ඒකාබද්ධ කිරීමට එරෙහිව පළමු මාපිය (`git diff --name-only --no-renames HEAD^1 HEAD`): නැවත නම් කිරීමක මාර්ග දෙකම සමඟ, පාදක ඉඟිය මත PR වෙනස් වන දේ. කාර්යය කිසිදු සිදුවීමක් SHA නම් කර කිසිවක් ලබා නොගන්නා අතර, පිටවීම දෙමාපිය ඒකාබද්ධ කිරීමක් නොවේ නම් එය අසාර්ථක වේ.

පරීක්ෂණයක් මඟින් ගොනුවක් පදාර්ථයෙන්, ආයාත කිරීමකින් (සාපේක්ෂ, හෝ `@/` සහ `@omniroute/open-sse/` අන්වර්ථයන් හරහා) හෝ ස්ථිතික නාමාවලි ගණන් කරන (`docs/i18n/${locale}/...` නම් `docs/i18n`) මැදිහත්වීමක් සහිත අච්චුවකින් ගොනුවක් නම් කරයි. සහායකයින්ගේ එක් මට්ටමක් අනුගමනය කරනු ලැබේ: `tests/` හෝ `scripts/` යටතේ පරීක්ෂණ නොවන මොඩියුලයක් වෙනස් කරන ලද ගොනුව ආයාත කරන හෝ එහි මාර්ගය නම් කරන සෑම පරීක්ෂණයක්ම නම් කරයි. පරීක්ෂණයක් ධාවනය කිරීමේදී තේරීම වැරදියි. මෙම කාර්යයේ කිසිදු කට්ටලයක් එකතු නොකරන ගොනුවක් (e2e පිරිවිතරයක්, උප පැකේජයක පරීක්ෂණයක්) රැකියා සාරාංශයේ ලැයිස්තුගත කර ඇති අතර ධාවනය නොවේ.

හිස් තේරීමක් ඕනෑම ස්ථාපනයකට පෙර කාර්යය අවසන් කරයි. වෙනස තුළ කේතය සමඟ කාර්යය මඟ හැරේ: ඒකකය, Vitest සහ ඒකාබද්ධ කිරීමේ රැකියා සෑම පරීක්ෂණයක්ම ධාවනය කරයි.

තේරීම තවමත් දැකිය නොහැකි දේ, සහ තවමත් ක්‍රියාත්මක වන්නේ කණ්ඩායම තුළ පමණි:

- උපකාරක මොඩියුල දෙකක් හෝ වැඩි ගණනක් හරහා ළඟා වූ ලේඛනයක් (සහායකයෙකුගේ සහායකයෙක්);
- ස්ක්‍රිප්ට් එකකින් කියවන ලේඛනයක්, ස්ක්‍රිප්ටයේ මාර්ගය වචනාර්ථයක් ලෙස නම් නොකර, හෝ පරීක්ෂණය ආයාත කරන `src/` හෝ `open-sse/` යටතේ ඇති මොඩියුලයක් මඟින් පරීක්ෂණය බිහි වේ.

### රාත්‍රී කාර්ය ප්‍රවාහ (කාලසටහන්ගත, උපදේශන)

මේවා ක්‍රෝන් කාලසටහනකට (සහ `workflow_dispatch`) ක්‍රියාත්මක වේ, කිසි විටෙක PRs මත නොවේ . සියල්ල උපදේශන වේ.

| කාර්ය ප්රවාහය          | වලංගු කරයි                                                                                                                                                                        | අවහිර කිරීම |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | අහඹු බීජ + ඉහළ ධාවන සංඛ්‍යාවක් සමඟ දේපල පරීක්ෂණ වේගයෙන් පරීක්ෂා කරන්න                                                                                                             | **උපදේශන**  |
| `nightly-resilience`   | ගොඩ-වර්ධන දොරටුව, අවුල් දෝෂ-එන්නත්, k6 load/soak                                                                                                                                  | **උපදේශන**  |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (සැපයුම්කරු රහසක් නොමැතිව මග හැරිය)                                                                                         | **උපදේශන**  |
| `nightly-schemathesis` | `docs/openapi.yaml` — මතුපිට පිරිවිතර උල්ලංඝනය කිරීම් / හසුරුවා නොගත් 500s (Fase 8 B.4) භාවිතා කරමින් සජීවී OmniRoute එකකට එරෙහිව OpenAPI කොන්ත්‍රාත් ව්‍යාකූල කිරීම (ක්‍රමලේඛනය) | **උපදේශන**  |
| `nightly-mutation`     | ස්ට්‍රයිකර් විකෘති-පරීක්ෂණ ලකුණු වේගවත් ඒකක පටුමග — දිවි ගලවා ගත් විකෘති මතුපිට දුර්වල ප්‍රකාශයන්                                                                                 | **උපදේශන**  |
| `nightly-compat`       | සහාය දක්වන `engines.node` පරාසයන් හරහා නෝඩ් එන්ජින් අනුකූලතා අනුකෘතිය                                                                                                             | **උපදේශන**  |

කාර්ය සාධන මූලික (ගොඩ, TTFB, ගොඩනැගීමේ කාලය) වාර්තා කර ඇත, දොරටු නොවේ: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) බලන්න (`npm run perf:lts-baseline`).

---

## ප්‍රවේග අදියර (2026-08-30 → v4.0 LTS): සෑම මූලික රේඛාවක්ම 20% කින් ලිහිල් කර ඇත

හිමිකරුගේ තීරණය (2026-08-30): v4.0 මොඩියුලීකරණය තෙක්, නැව්ගත කිරීමේ වේගය ණය රේඛාව රඳවා තබා ගැනීමට වඩා වැදගත් වේ. සෑම** සංඛ්යාත්මක** එක් විගණනය කළ හැකි සාමාර්ථයකින් රැට්චෙට් බේස්ලයින් 20% කින් ලිහිල් කරන ලද අතර අදියර `config/quality/quality-baseline.json` හි ප්‍රකාශ කර ඇත:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| වෙනස් වූ දේ                                                                                                                                                  | කොහෙද                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — අඩු-හොඳ ගණන් × 1.2, ඉහළ-වඩා හොඳ ප්‍රතිශත ÷ 1.2 (ආවරණ මහල 60 තබා ඇත, `eslintErrors` රැඳී 0, `eslintWarnings` 0 → ශීත කළ මර්දන ගණනින් 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` සටහන සෑම → ට පෙර ලැයිස්තුගත කරයි)                |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                             | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, සෑම `frozen[*]` / `testFrozen[*]` රේඛා කැප් × 1.2                                                                                          | `file-size-baseline.json`                                                                              |
| එක්-ගොනුවකට / එක්-ටීඑස්-කේතයකට × 1.2 ගණන් කරයි                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                          | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` උපදෙස් දෙන අතර `_policy.requireTighten === false` වේ                                                                                     | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| රාත්‍රී `bank-ratchet-shrinks` විරාම (එය මනින ලද හැකිලීම බැංකු කර ප්‍රධාන කාමරය අහෝසි කරයි)                                                                  | `.github/workflows/nightly-release-green.yml`                                                          |

අවසර ලත් ලැයිස්තු (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) වේ** නැත** අයවැය සහ ස්පර්ශ නොකළේය. Pass/fail ප්‍රතිපත්ති දොරටු (රහස්, SQL රීති, docs/env ගිවිසුම, i18n සමානාත්මතාවය, ඒකක පරීක්ෂණ) නොවෙනස්ව පවතී — රතු පරීක්ෂණය තවමත් රතු පරීක්ෂණයකි.

**මෙවලම් කිරීම**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — එක-වෙඩි ලිහිල් කිරීම (`scripts/quality/relax-baselines.mjs`); එකම නෝට්ටුව සමඟ දෙවරක් ධාවනය කිරීම ප්රතික්ෂේප කරයි.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — සෑම සංඛ්‍යාත්මක ගේට්ටුවක්ම CI කරන ආකාරයට මනිනු ලබන අතර ගේට්ටුවකට ඉතිරි ප්‍රධාන කාමරය මුද්‍රණය කරයි (`scripts/quality/baseline-headroom.mjs`). රාත්‍රී `baseline-headroom` කාර්යය කාර්ය ප්‍රවාහ ධාවන සාරාංශයේ වගුව ප්‍රකාශයට පත් කරන අතර එහි JSON/Markdown වාර්තාව `baseline-headroom-<run_id>` ලෙස උඩුගත කරයි, එය දින 90ක් සඳහා රඳවා තබා ගනී. අනතුරු ඇඟවීමේ සහ විවේචනාත්මක පේළි ඒවායේ තොප්පියෙන් 10% ක් ඇතුළත හෝ දැනටමත් ඊට ඉහළින් ඇති ගේට්ටු හඳුනා ගනී. අයවැය පරිභෝජනය සඳහා පූර්ව අනතුරු ඇඟවීමක් ලෙස මෙම වාර්තා සමාලෝචනය කරන්න; වැරදි ගේට්ටුවේ `_rebaseline_*` සටහන් පරීක්ෂා කරන්න. රැකියාව තවදුරටත් ස්ථිර ගැටලුවක් නිර්මාණය හෝ යාවත්කාලීන නොකරයි; #12149 කලින් වාර්තා ඉතිහාසය සංරක්ෂණය කරයි.

**නව-කේත මාදිලිය (Clean-as-You-Code) — 2026-08-30 සිට, PR වේගවත් මාර්ගය පමණි**

`pull_request` සිදුවීම්වලදී `quality.yml` `--base-ref <PR base SHA>` සිට `check:file-size`, `check:complexity-ratchets` සහ `check:dead-code` දක්වා ගමන් කරයි. `check:complexity-ratchets` සහ `check:dead-code` සඳහා ද්වාරය HEAD ඒකාබද්ධ කිරීමේ පදනම සමඟ සංසන්දනය කරයි** PR ස්පර්ශ කරන ලද ගොනු වලට සීමා වේ** (`scripts/check/newCodeMode.mjs`: ඒකාබද්ධ-පදනම ඉවතලන `git worktree`, ESLint/knip එහි ධාවනය වන අතර HEAD මත, එක් ගොනුවකට ගණන් වෙනස් වේ):

- **අවහිර කිරීම** — PR විසින් වෙනස් කරන ලද ගොනු වල cyclomatic/cognitive උල්ලංඝනය කිරීම් හෝ මිය ගිය අපනයන එකතු කරන ලදී (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` ලොගයේ);
- **උපදේශන** — ගෝලීය එකතුව එදිරිව ශීත කළ මූලික රේඛාව. උරුම වූ ප්ලාවිතය කිසි විටෙකත් අහිංසක PR රතු නොකරයි; ප්ලාවිතය මුදා හැරීමේ ප්‍රතිසන්ධානයේදී නැවත ශීත කළ අතර ප්‍රධාන කාමරය විසින් නිරීක්ෂණය කරනු ලැබේ.

`check:file-size` එහිම නියමයන් මත පදනම් ref භාවිතා කරයි (`scripts/check/check-file-size.mjs`, #8522): එය ගසේ ඇති සෑම මූලාශ්‍රයක්ම සහ පරීක්ෂණ ගොනුවක්ම පරීක්ෂා කරයි, PR පාදයේ එක් එක් අයගේ රේඛා ගණන `git show` සමඟ කියවයි, සහ ගොනුවක් අසාර්ථක වන්නේ එය එහි මූලික සිවිලිමෙන් විශාල වූ විට පමණක් (`frozen` `testCap` `testFrozen`, හෝ `cap` සඳහා පාදක ප්‍රමාණයෙන් පිටත) දැනටමත් පදනම මත ගසාගෙන ගොස් ඇති ගොනුවක් එබැවින් අහිංසක PR කිසි විටෙකත් රතු නොවේ.

`check:boundary:ratchet` එහි තනි අංකයට (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) එකම රීතිය යොදයි: PR සිද්ධි වලදී `quality.yml` fast-gates සහ `ci.yml` lint job යන දෙකම PR පාදම SHA පසු කරයි, මූලික කැපවීම `git archive` අපනයනයකින් මනිනු ලැබේ, සහ PR අසාර්ථක වන්නේ එහි `open-sse → src` පාදයේ `metrics.boundaryOpenSseToSrc` පාදය සහ දාර ගණන ඉක්මවා ගිය විට පමණි. සිවිලිමට ඉහලින් පාදම ප්ලාවිතය වාර්තා වේ (`base drift herdado`) නමුත් කිසි විටෙක අහිංසක PR රතු නොවේ; push → main නිරපේක්ෂ සිවිලිම තබා ගන්නා අතර, නොවිසඳෙන පදනමක් SHA අනතුරු ඇඟවීමක් සමඟ නැවත එයට වැටේ. සාපේක්ෂ අසාර්ථක වීමක් මත, තීන්දුවට පෙර `[boundary] new edge: <from> → <to>` ලෙස පාදයෙන් නොමැති ආයාත දාර දහයක් දක්වා ද්වාරය ලැයිස්තුගත කර එය කොපමණ ප්‍රමාණයක් ඉවත් කර ඇත්දැයි වාර්තා කරයි. GitHub ක්‍රියා වලදී, ලැයිස්තුගත කර ඇති සෑම දාරයක්ම දෝෂ විවරණයක් ද නිපදවයි, එහි මාර්ගය අක්ෂර 200 සංදර්ශක සීමාව තුළට ගැළපෙන විට සහ උරුම `##[` කාර්ය ප්‍රවාහ-විධාන සලකුණු කාරකයක් අඩංගු නොවන විට ආයාත කරන ගොනුවට සම්බන්ධ වේ.

සර්ව පෝලිම් අපේක්ෂකයෙකුට ( `omni-queue/**` වෙත තල්ලුවක්, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) බලන්න) ඇදීමේ ඉල්ලීමකට සමාන සැලකිල්ලක් ලැබේ: කාර්ය ප්‍රවාහ දෙකම අපේක්ෂක පදනම (`needs.changes.outputs.candidateBase`) `--base-ref` ලෙස සමත් වන අතර `check:ts7-diagnostics-ratchet` එයට එරෙහිව ද ධාවනය වේ. නව-කේත ද්වාර දෙක සඳහා සංසන්දනාත්මක පදනම වන්නේ SHA විසින්ම, ඉහළ ඒකාබද්ධයේ පළමු මාපියන් නොවේ, එබැවින් කණ්ඩායමේ සෑම ඇදීමේ ඉල්ලීමක්ම විනිශ්චය කරනු ලැබේ.

`workflow_dispatch` ධාවනය, මුදා හැරීම-හරිත අතුගා දැමීම සහ රාත්‍රී ප්‍රධාන කාමර කාර්යය සඳහා PR පදනමක් නොමැති අතර නිරපේක්ෂ (ගෝලීය) සංසන්දනය තබා ගන්න. ආවරණය, අනුපිටපත් කිරීම සහ වර්ග-ආවරණය දැනට ගෝලීයව පවතී (ඔවුන්ගේ මෙවලම් ලාභදායි ලෙස ගොනුවකට වෙනසක් නිපදවන්නේ නැත) එකම ප්‍රතිකාරය සඳහා — අපේක්ෂකයින්.

**අදියර v4.0 හිදී වසා දැමීම (LTS = පෙරට වඩා තදින්, "නැවත සාමාන්‍ය තත්ත්වයට" නොවේ)**

1. පිරිසිදු `release/v4.0.0` ඉඟිය මත: වාර්තාව සඳහා `npm run quality:headroom --json`, පසුව `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, එක් එක් ටයිප් චෙක් ගේට්ටුවේ `--update` — සෑම මූලික රේඛාවක්ම මනින ලද අගයට වැටේ.
2. `quality-baseline.json` වෙතින් `_policy` මකන්න (නැවත ආයුධ `--require-tighten` සහ රාත්‍රී බැංකුකරණය), `check-openapi-coverage.mjs` හි `THRESHOLD = 36` (හෝ ඉහළ) ප්‍රතිසාධනය කරන්න.
3. මොඩියුලීකරණය ගෙවූ තැන මනින ලද සීමාවෙන් ඔබ්බට තද කරන්න: ගොනු ප්‍රමාණය `cap` 1000 (හෝ 800), ආවරණ බිම් + 5, මොඩියුලීකරණය කළ පැකේජ සඳහා ඩෙඩ් අපනයන 0.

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
