# Quality Gates Reference (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

આ દસ્તાવેજ OmniRoute માંના તમામ CI ગુણવત્તા ગેટ્સ માટેનો અધિકૃત સંદર્ભ છે.
તે દરેક ગેટ, તે શું માન્ય કરે છે, તે કયા CI જોબમાં ચાલે છે, તે
ratchet baseline અથવા pass/fail policy નો ઉપયોગ કરે છે કે કેમ, અને તે બિલ્ડને અવરોધે છે કે માત્ર સલાહકારી છે તે વર્ણવે છે.

ટૂંકા સારાંશ અને allowlist policy માટે, `AGENTS.md` માંનો "Quality Gates & Ratchets" વિભાગ જુઓ.
આ જ સિસ્ટમના નિર્ણાયક મૂલ્યાંકન, પરિપક્વતા વર્ગીકરણ અને ટૂલ-અજ્ઞેયી
પુનરાવર્તન પ્લાન માટે,
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md) જુઓ.

---

## ગેટ ઇન્વેન્ટરી અને એક્ઝિક્યુશન પ્રોફાઇલ્સ

### ઉમેદવાર સ્વીકૃતિ

CI અને Quality Gates વર્કફ્લો દરેક એક સ્થિર નિર્ણય આપે છે: `Gate / CI` અને
`Gate / Quality`. તેમની વર્ઝન કરેલી સ્વીકૃતિ નીતિ દરેક અપસ્ટ્રીમ જૉબને આવશ્યક અથવા
સલાહકાર તરીકે દર્શાવે છે. લાગુ પડતી આવશ્યક જૉબ સફળ થવી આવશ્યક છે: ગેરહાજર,
રદ કરેલી, સ્કિપ કરેલી, બાકી અને અજ્ઞાત પરિણામો PASS સ્થાપિત કરી શકતા નથી. માન્ય
docs-only અથવા catalog-only વર્ગીકરણ કોડ લેનને લાગુ ન પડે તેવી બનાવી શકે છે;
કોડ વિનાની PR ને તેના બદલે `test-doc-pinned` જૉબ (શરત `pr-without-code`) પૂર્ણ કરવી પડે છે;
ડ્રાફ્ટ PR સ્વીકાર્ય ઉમેદવાર નથી. `hotfix` લેબલ પુરાવામાંથી છૂટ આપતું નથી.

બંને વર્કફ્લો main/release બ્રાન્ચમાં જતી PRs, `main` પરના પુશ, મેન્યુઅલ ડિસ્પેચ
અને merge-group ઇવેન્ટ્સને આવરી લે છે. પુશ, ડિસ્પેચ અને merge-group સંપૂર્ણ પસંદગી
ચલાવે છે. `release/**` પરના પુશ તેમને શરૂ કરતા નથી (2026-10-18): દરેક ફેરફાર તેની PR પર
મેટ્રિક્સ પહેલેથી ચલાવી ચૂક્યો છે અને મર્જ થયેલા સંયોજનનું કામ Release-Greenનું છે
(`docs/ops/RUNNER_BOX.md` → Hosted લેન). ફોર્ક્સ અને મર્જ ગ્રુપ્સ એવા જૉબ્સ માટે
હોસ્ટેડ રનર્સ વાપરે છે જે અન્યથા self-hosted રનર્સ પસંદ કરે; રોલઆઉટ પહેલાં પૂરતી
હોસ્ટેડ ક્ષમતા ચકાસવી આવશ્યક છે.

સામાન્ય PR ઝડપી પસંદગી ચલાવે છે. સ્વીકૃતિ નીતિની `full-code` લેન (પેકેજ આર્ટિફેક્ટ,
Electron smoke, Bun SQLite, ecosystem અને protocol clients) માત્ર Mergify queue ડ્રાફ્ટ
પર અથવા સંપૂર્ણ રન દરમિયાન ચાલે છે:
`gh workflow run ci.yml --ref <branch>`. ઇન્ટિગ્રેશન સ્યુટ (`test-integration`, બે
શાર્ડ્સ) એ લેનમાંથી 2026-11-28ના રોજ બહાર આવી અને હવે દરેક તૈયાર કોડ PR પર ચાલે છે:
જ્યારે તે માત્ર omni-queue બેચમાં ચાલતું હતું, ત્યારે ઇન્ટિગ્રેશન ટેસ્ટ તોડતી PR પોતાની
રીતે લીલી અને બેચમાં લાલ રહી શકતી હતી.

બ્રાઉઝર E2E (`test-e2e`, નવ શાર્ડ્સ, શરત `e2e-surface`) પણ એ જ કારણસર 2026-11-29ના રોજ
તેમાંથી બહાર આવી: #21442 એ ડેશબોર્ડ મોડલ બદલ્યું, પોતાની CI પર E2E સ્કિપ કર્યું અને
omni-queue બેચમાં એક સ્પેક નિષ્ફળ કરી. સંપૂર્ણ રન હજુ પણ tests-only ન હોય તેવા કોડ ધરાવતા
દરેક ડિફ માટે તેને ચલાવે છે. તૈયાર PR તેને ચલાવે છે અને જ્યારે ડિફ E2E સપાટીને સ્પર્શે છે
ત્યારે `Gate / CI` તેને જરૂરી ગણે છે; અન્ય PRs તેને સ્કિપ કરે છે. સપાટી એક જ વર્ગીકરણ
આઉટપુટ છે, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs` માં `touchesE2eSurface()`), જે જૉબની
`if` અને સ્વીકૃતિ શરત બંને દ્વારા વાંચવામાં આવે છે. તે બેઝ ટિપની ઉપર PR શું બદલે છે તે
વાંચે છે: રન જે મર્જ કમિટ ચેકઆઉટ કરે છે તેની ફાઇલો, તેના પ્રથમ પેરન્ટની સામે
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` સાથે પાસ કરેલું). અન્ય ફ્લેગ્સ
`base.sha..head.sha` વાંચે છે અને બેઝથી પાછળ રહેલી PR પર તે ડિફ પણ, ઉલટા ક્રમમાં, બ્રાન્ચ
પોઇન્ટ પછી બેઝે શું બદલ્યું તે દર્શાવે છે (#21344, 103 કમિટ પાછળ: 8ની સામે 333 ફાઇલો).
જ્યારે મર્જ કમિટની યાદી વાંચી ન શકાય, ત્યારે `e2eSurface` `true` થાય છે. સપાટી:

- ઇન્ટરફેસ: `ui` ફેરફાર ડોમેન (`src/app/(dashboard)/**` અને
  `src/shared/components/**`), `src/app/api/**` વિના અને રૂટ હેન્ડલર્સ વિના
  `src/app/**`નો બાકીનો ભાગ (ડેશબોર્ડની બહારનાં પેજ, લેઆઉટ્સ, `globals.css`, એરર
  પેજિસ) અને વેન્ડર્ડ કિટ `packages/ui-kit/**`, દરેક કિસ્સામાં તેમની ટેસ્ટ્સ અને
  દસ્તાવેજો વિના;
- દરેક પેજ જ્યાંથી પસાર થાય છે તે એન્ટ્રીઓ: `src/proxy.ts` અને `src/server/authz/**`
  (authz પાઇપલાઇન દરેક પેજની ઍક્સેસ નક્કી કરે છે, `/login` સુધી જવાનો માર્ગ પણ),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` અથવા
  `@playwright/test`માં બમ્પ એપ્લિકેશન અથવા સ્યુટના પોતાના રનરને બદલે છે),
  `src/i18n/request.ts` અને `src/i18n/routeNamespaces.generated.json`, તેમની ટેસ્ટ્સ અને
  દસ્તાવેજો વિના;
- સ્યુટની પોતાની ફાઇલો: ત્યાંની `*.test.*` ફાઇલો વિના `tests/e2e/**` (`ecosystem`,
  `protocol-clients` અને `system-failover` અન્ય જૉબ્સના છે; Playwrightનું `testMatch`
  `**/*.spec.ts` છે, તેથી ગણતરીમાં સ્પેક્સ અને તેઓ ઇમ્પોર્ટ કરતા તેમની બાજુનાં મોડ્યુલો
  આવે છે), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` અને `scripts/dev/run-next-playwright.mjs`
  (જે સર્વર Playwright શરૂ કરે છે).

જાણપૂર્વક બહાર રાખેલી વસ્તુઓ, જેથી આવી PR હજુ પણ પહેલા omni-queue બેચમાં E2E સ્પેક્સ
પૂર્ણ કરે:

- માત્ર `package.json`: તેની સ્ક્રિપ્ટ્સ વારંવાર બદલાય છે અને એપ્લિકેશન બદલતી નથી
  (ડિપેન્ડન્સી બમ્પ `package-lock.json` પણ બદલે છે, જે ગણાય છે);
- `public/**`: સર્વર જેમની તેમ સર્વ કરે છે તેવી સ્ટેટિક ફાઇલો;
- `src/i18n/messages/**`: માત્ર કેટલોગનો ડિફ કોડ નથી, તેથી તેના માટે E2E જૉબને જરૂરી
  બિલ્ડ ચાલતું નથી અને અનુવાદની લહેર રિલીઝને સોંપાયેલી છે;
- તે પાથની બહારના શેર કરેલા hooks અને stores: ઇમ્પોર્ટ ગ્રાફ વિના કોઈ પાથ પ્રીફિક્સ
  તેમને સીમિત કરી શકતું નથી;
- બેકએન્ડ કોડ: `src/app/api/**` અને `src/app/**` હેઠળના બાકીના દરેક Next રૂટ હેન્ડલર
  (`route.ts`, `.tsx`, `.js`, `.mjs`), જેમ કે `src/app/a2a/route.ts`
  અને `src/app/healthz/route.ts`. `src/app/(dashboard)/**` હેઠળનો હેન્ડલર
  `ui` ડોમેનમાં જ રહે છે.

આ શરતને કારણે `Gate / CI` પહેલાં નવ શાર્ડ્સ આપવાની જવાબદારી ધરાવતી PRs, સપાટી પરની
ફીચર PRs ઉપરાંત:

- `main` માટેની રિલીઝ PR, ડ્રાફ્ટમાંથી બહાર આવ્યા પછી: તેની મર્જ કમિટમાં સમગ્ર ચક્ર
  સામેલ હોય છે;
- સિંક-બેક PRs (`main` ને આગામી `release/vX.Y.Z`માં), જેમનું મર્જ ઇન્ટરફેસ ફાઇલ અથવા
  ઉપરની એન્ટ્રીઓમાંથી કોઈ એક લાવે છે;
- `chore/derived-refresh`ની રોબોટ PR, જ્યારે તે `config/quality/e2e-timings.json` બદલે છે.

દરેક JSON રસીદ ચેકઆઉટ કરાયેલ SHA, વર્કફ્લો રન અને પ્રયાસ ઓળખાવે છે.
CLI ચેકઆઉટ/ઇવેન્ટ SHAનો અસંગત મેળ નકારી કાઢે છે. વર્કફ્લો ટેસ્ટ્સ નીતિની સભ્યતાને
વર્ડિક્ટ જૉબની `needs` યાદી સાથે બાંધે છે, જેથી નવી અથવા દૂર કરેલી લેન શાંતિથી
અદૃશ્ય ન થઈ શકે. રસીદો પોતાના વર્કફ્લોને આવરી લે છે, પ્રકાશન, ડિપ્લોયમેન્ટ અથવા
હાલના સલાહકાર સ્કેનરના આંતરિક ભાગોને નહીં. બ્રાન્ચ નિયમોમાં બંને ચેક નામ સક્રિય કરવું
અલગ વહીવટી ફેરફાર છે; આ જૉબ્સ ઉમેરવાથી પોતે કોઈ બ્રાન્ચ સુરક્ષિત થતી નથી.

### મર્જ કતાર

> **2026-11-19: Mergify મર્જ કતાર નિવૃત્ત કરવામાં આવી છે** (માલિકનો નિર્ણય). `.mergify.yml` હવે
> કતાર વ્યાખ્યાયિત કરતું નથી અને pull request ને મર્જ અથવા ફરીથી લખતા Mergify આદેશોને નકારી દે છે.
> રિલીઝ PR ને રિપોઝિટરી નિયમસેટ "Require green gates on the active release" (`Gate / CI` +
> `Gate / Quality`) હેઠળ omni-queue લાઇવ મોડમાં ચાલે ત્યાં સુધી હાથથી મર્જ કરવામાં આવે છે, અને
> ત્યારબાદ omni-queue દ્વારા ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). નીચે વર્ણવાયેલ Mergify ડ્રાફ્ટનું
> workflow સંચાલન હજી પણ `ci.yml` અને `quality.yml` માં છે, પરંતુ હવે કોઈ Mergify ડ્રાફ્ટ ખોલવામાં આવતો નથી.

`queue` લેબલ PR ને Mergify કતારમાં (`.mergify.yml`) મોકલે છે. Mergify
`mergify/merge-queue/` બ્રાન્ચ પર ડ્રાફ્ટ PR ખોલે છે, ત્યાં CI સંપૂર્ણ પસંદગી ચલાવે છે, અને જ્યારે
`Gate / CI`, `Gate / Quality` અને `Merge integrity (changelog + generated skills)` પાસ થાય ત્યારે મૂળ PR મર્જ થાય છે.

dequeue પછી push કરવાથી PR હંમેશાં ફરી કતારમાં જતું નથી. તેના પર `@mergifyio queue` ટિપ્પણી કરો.

### PR શીર્ષક/મુખ્ય ભાગમાં ફેરફારો અને retarget

`ci.yml`, `quality.yml` અને `api-route-typecheck.yml` `pull_request` `edited`
ઇવેન્ટ સાંભળે છે, જે GitHub બે અલગ બાબતો માટે મોકલે છે:

- **Base માં ફેરફાર** (retarget, જેમ દરેક release-freeze પર થાય છે). ઇવેન્ટમાં
  `changes.base` હોય છે. રન નવા base પર head ને `synchronize` જેવી જ રીતે, શેર કરેલા
  concurrency group માં ચકાસે છે, જેથી જૂના base પરનો stale run રદ થાય.
- **શીર્ષક અથવા મુખ્ય ભાગમાં ફેરફાર** (`changes.title` અથવા `changes.body`, `changes.base` નહીં).
  બૉટ્સ દરેક pull request માટે આવા અનેક ફેરફારો કરે છે: Mergify પોતાના ડ્રાફ્ટમાં તેની queue summary
  લખે છે, CodeRabbit પોતાની summary લખે છે, અને Blacksmith app પોતાનું footer લખે છે. આવો run પોતાનું
  concurrency group (`-metadata-edit-<run_id>`) લે છે, જેથી તે એ જ head પરના વાસ્તવિક run ને રદ ન કરી શકે,
  અને દરેક job, `Merge integrity` સહિત, skip થાય છે. Run `skipped` તરીકે પૂર્ણ થાય છે.

જે `edited` ઇવેન્ટમાં કોઈપણ ફેરફારનું નામ ન હોય તે બધું ચલાવે છે.

Skipped job નું નામ તેના unevaluated `name:` expression દ્વારા નક્કી થાય છે, તેથી દરેક job જેના check ને
consumer નામ દ્વારા વાંચે છે (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) પાસે expression name હોય છે. ત્યારબાદ edit run નું skipped job જરૂરી
નામ ક્યારેય લેતું નથી, અને branch rules, Mergify તથા omni-queue માટે વાસ્તવિક run નું check એ નામનું
સૌથી નવું check રહે છે. જરૂરી નામ ધરાવતું skipped check branch rules માટે passed અને Mergify માટે
failed તરીકે વાંચાત, જેના કારણે એક પ્રસંગે (2026-11-04) #18961 dequeue થયું.
omni-queue એ જ head પરના વાસ્તવિક runs ને `skipped` તરીકે પૂર્ણ થયેલા run દ્વારા supersede થવા દેતું નથી
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
આ કરાર `tests/unit/ci-mergify-candidate.test.mjs` અને
`tests/unit/merge-queue/workflows.test.mjs` દ્વારા નિશ્ચિત કરવામાં આવ્યો છે.

### acceptance reducer માં જાળવાયેલ પુરાવો

`scripts/quality/validate-release-acceptance.mjs` આપેલ plan અને તેના
manifests ને ઘટાડે છે; તે plan સંપૂર્ણ release pipeline આવરી લે છે કે નહીં તે સ્થાપિત કરતું નથી.
તેના અહેવાલો સ્પષ્ટપણે `releaseAcceptance: false` સેટ કરે છે, ભલે તે plan
`VERIFIED` હોય. `release-acceptance.yml` workflow હજી પણ વાસ્તવિક build, package, boot અથવા
promotion receipts ને બદલે shadow fixtures વાપરે છે.

જાળવાયેલા પુરાવાની ચકાસણી કરવા CLI ને `--evidence-root` જરૂરી છે. Files ને
`<evidence-root>/<artifact_id>/<member>` તરીકે resolve કરવામાં આવે છે અને SHA-256 તરીકે hash કરવામાં આવે છે.
Evidence વગરનો PASS record, ગુમ અથવા બદલાયેલી file, અસુરક્ષિત path અથવા symlink verification અટકાવે છે.
ગુમ થયેલી files ખાલી સફળ logs સમકક્ષ નથી. હાલની SHA/run/attempt checks સ્વતંત્ર રહે છે:
મેળ ખાતા bytes stale receipt ને બચાવી શકતા નથી. File integrity execution authenticity અથવા artifact promotion નો પુરાવો નથી.

### Static scan inventory

Versioned npm-alias inventory અને static-scan membership
`config/quality/gate-manifest.json` માં છે. `package.json` સામે script names અને exact commands
ચકાસવા માટે `npm run check:gate-manifest` ચલાવો; additions, removals અને
command drift સ્થાનિક hook તથા CI માંના change-classification jobs બંનેને નિષ્ફળ બનાવે છે.
Alias workflow job, matrix instance અથવા test case નથી: આ ગણતરીઓને એકબીજાના બદલે રજૂ કરવી નહીં.

પસંદ કરેલા aliases ને ચલાવ્યા વિના તપાસવા માટે `npm run quality:scan -- --list` અથવા
`npm run quality:scan:fast -- --list` વાપરો. Runner npm entrypoint ચલાવે છે, તેથી તેનું runtime
(ગોઠવાયેલ હોય ત્યાં Bun સહિત) જળવાઈ રહે છે. Manifest તે profiles બહારના aliases ને અલગથી
ચલાવવાના તરીકે નોંધે છે, અને read-only scan profiles માં maintenance commands પ્રતિબંધિત છે.

આ profiles માત્ર static scan આવરી લે છે. તે product tests, coverage, packaging, external checks અથવા
candidate ના સંપૂર્ણ release acceptance નું પ્રમાણપત્ર આપતા નથી. Workflow admission જોડાયેલ
`config/quality/admission-policy.json` અને `scripts/quality/admission-verdict.mjs` નો ઉપયોગ કરે છે.
Release-observer profiles અલગ રહે છે; તેમના લાગુ checks અને receipts સ્વતંત્ર રીતે તપાસો. સંપૂર્ણ
observer ના static commands `config/quality/release-green-static-profile.json` માં જાહેર કરાયેલા છે,
જેમાં `audit:deps`, mutation-test selection અને translation checks સામેલ છે. Loader package.json સામે
npm commands અને modeled CI/Quality declarations ચકાસે છે; shell tokens ને arguments તરીકે ચલાવવાને બદલે
તે drift નકારે છે. જરૂરી scanner SKIP/INCOMPLETE output PASS સ્થાપિત કરી શકતું નથી. Profile તેના
external exclusions નોંધે છે અને hosted coverage, test matrices, package અથવા deployment evidence નું
સ્થાન લેતું નથી. નીચેનો prose inventory સંદર્ભ છે, gate ખરેખર ચાલ્યો હોવાનો પુરાવો નથી.

Scripts `scripts/check/` (policy gates) અને `scripts/quality/` (ratchet engine) હેઠળ છે.
CI માટેનું source of truth `.github/workflows/ci.yml` છે.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs, pushes to `main`,
dispatch અને merge groups પર CI ને પૂરક બનાવે છે. PRs path-filtered ઝડપી તપાસોનો ઉપયોગ કરે છે. કાયમી
રીતે અક્ષમ કરાયેલ duplicate build દૂર કરવામાં આવ્યું છે; વાસ્તવિક build/package/boot તપાસો CI માં
હજુ પણ રહે છે. Unit suite અને vitest માત્ર CI માં ચાલે છે (`Unit Tests (N/16)` અને `Vitest`).

| Job                                              | Scope                                                                                                                        | Blocking       |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs અને docs-all                                                                                    | હા             |
| `Fast Quality Gates`                             | Code PRs; ci.yml નો કોઈ job ચલાવતો નથી તેવી static checks, new-code ratchets, TS7 ratchet, ભૂલાયેલા sibling tests (advisory) | હા             |
| `Impacted unit tests (TIA shadow)`               | Code PRs; ફેરફારથી પ્રભાવિત unit tests, #8084 માટેના પુરાવા તરીકે (`Gate / Quality` ની બહાર)                                 | ના             |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; changelog અને generated skill sync                                                                            | હા, forks સહિત |

#### ભૂલાયેલા sibling tests નો અહેવાલ

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` ના advisory પગલા તરીકે ચાલે છે અને
test-impact map પાછળના import resolver નો પુનઃઉપયોગ કરે છે.
દરેક બદલાયેલા production module માટે, જ્યારે candidate
test pull-request diff માં હાજર ન હોય ત્યારે તે નિર્ધારિત
`changed module/symbol -> static consumer -> candidate sibling test` chains નો અહેવાલ આપે છે. Markdown summary અને JSON result ને
calibration માટે `forgotten-sibling-tests` workflow artifact તરીકે જાળવી રાખવામાં આવે છે, blocking rollout પહેલાં.

Barrel re-exports અને dynamic imports માત્ર resolution diagnostics છે; તેઓ ક્યારેય
blocking finding બનાવતા નથી. Reviewed exceptions
`config/quality/forgotten-sibling-allowlist.json` માં રહે છે. દરેક entry માં consumer અને candidate
test ના નામ, ચોક્કસ rationale અને GitHub issue અથવા pull request ની link આપવી આવશ્યક છે. ખોટી રચનાવાળી
entries fail closed થાય છે. Exceptions deleted candidate test અથવા `.skip`/`.todo` ઉમેરતા diff ને
suppress કરી શકતી નથી; assertion weakening અને અન્ય masking ની જવાબદારી સ્વતંત્ર રીતે blocking
`check:test-masking` gate ની રહે છે.

### Job: `lint`

`main` અથવા `release/**` માટે સ્વીકારાયેલા PRs માં code changes માટે ચાલે છે. નિષ્ફળતા પર merge અટકાવે છે.

| સ્ક્રિપ્ટ (`npm run ...`)         | માન્ય કરે છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | અવરોધક                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Node.js વર્ઝન સમર્થિત શ્રેણીની અંદર છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | હા                                           |
| `check:cycles`                    | `src/` + `open-sse/`ના સમગ્ર ભાગમાં પરિપથ આયાતો (AST-આધારિત, tsconfig `paths`નું નિરાકરણ કરેલું). જ્યારે પણ કોઈ ચક્ર અસ્તિત્વમાં હોય ત્યારે Bare હંમેશાં 1 સાથે બહાર નીકળે છે ( #15281થી fail-closed) અને SCCsની યાદી આપે છે. `check:cycles:ratchet` (CI જે ચલાવે છે) જ્યારે ગણતરી `quality-baseline.json`માં આવેલી `metrics.cycles` મર્યાદા કરતાં વધી જાય ત્યારે અવરોધે છે — હાલમાં 14, `direction: down`, તેથી તે માત્ર ઘટી શકે છે (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | હા (રૅચેટ)                                   |
| `check:boundary`                  | `open-sse → src` કપલિંગ: એન્જિનમાંથી ઍપમાં થતી અનન્ય ફાઇલ-થી-ફાઇલ આયાતો (`scripts/quality/measure-boundary.mjs`; એજની યાદી v4 કોર/મૉડ્યુલ-વિભાજન સુધારણા બૅકલૉગ છે). Bare = સલાહરૂપ અહેવાલ (`quality:boundary` સમાન). `check:boundary:ratchet` (CI જે ચલાવે છે, અને `quality.yml` ફાસ્ટ-ગેટ્સ રૅચેટ લૂપમાં પણ છે) જ્યારે ગણતરી `quality-baseline.json`માં આવેલી `metrics.boundaryOpenSseToSrc` મર્યાદા કરતાં વધી જાય ત્યારે અવરોધે છે — માપવામાં આવેલી 771 પર સીડ કરાયેલ, `direction: down`; `--update` તેને માત્ર ઘટાડે છે; PR પર બેઝ-સાપેક્ષ (`--base-ref`, નીચે જુઓ)                                                                                                                                                                                                                                                                                                                                                                                                                                       | હા (રૅચેટ)                                   |
| `check:route-validation:t06`      | તમામ રૂટ પર Zod સ્કીમા હાજર છે (Tier 6 નીતિ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | હા                                           |
| `check:any-budget:t11`            | `@ts-expect-error // any` ની ગણતરી બજેટ કરતાં વધુ નથી (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | હા                                           |
| `check:provider-consistency`      | `providers.ts` માંના દરેક પ્રોવાઇડર માટે `providerRegistry.ts` માં મેળ ખાતી એન્ટ્રી છે (અને મંજૂર સૂચિની મર્યાદામાં, તેનાથી વિપરીત પણ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | હા                                           |
| `check:model-lifecycle`           | હાથથી જાળવવામાં આવતી ત્રણ રૂટિંગ કોષ્ટકો ચેક-ઇન કરેલા લાઇફસાયકલ સ્નૅપશૉટ (#11503) સાથે સુસંગત રહે છે: `FITNESS_TABLE` (`taskFitness.ts`) કોઈ એવા નિવૃત્ત id ને સ્કોર કરતું નથી જેને `REGISTRY` રૂટ કરી શકે; દરેક `BUILT_IN_ALIASES` લક્ષ્ય `REGISTRY` માં હાજર અને નિવૃત્ત-id સ્નૅપશૉટમાં ગેરહાજર છે; `REGISTRY` માં હજી પણ રહેલું દરેક નિવૃત્ત id ફોરવર્ડ થાય છે અથવા `allowedRetiredInCatalog` માં સૂચિબદ્ધ છે; અને કોઈપણ `DEFAULT_DEGRADATION_MAP` સ્રોત અથવા લક્ષ્ય તે સ્નૅપશૉટમાં નિવૃત્ત તરીકે દેખાતું નથી. આથી કોઈ મોડેલ હાલમાં સક્રિય અપસ્ટ્રીમ દ્વારા સર્વ કરવામાં આવે છે તે સાબિત થતું નથી. ઑફલાઇન — `config/quality/model-lifecycle.json` સાથે સરખામણી કરે છે, જેને `npm run quality:refresh-model-lifecycle` દ્વારા હાથથી તાજું કરવામાં આવે છે (નેટવર્ક; CI માં જોડાયેલ નથી). `allowedRetiredInCatalog` એ બાકી કામ ઘટાડવા માટેનો રૅચેટ છે: એન્ટ્રી માત્ર ટ્રૅકિંગ ઇશ્યૂ સાથે જ ઉમેરો.                                                                                                             | હા                                           |
| `check:fetch-targets`             | ક્લાયન્ટ-સાઇડ `src/` માંનો દરેક `fetch("/api/...")` વાસ્તવિક `route.ts` સુધી ઉકેલાય છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | હા                                           |
| `check:deps`                      | રિપોઝિટરીના દરેક `package.json` માંની તમામ `npm install`-થી ઇન્સ્ટોલ કરી શકાય તેવી ડિપેન્ડન્સીઓ `dependency-allowlist.json` માં છે; નવી અનપિન કરેલી અથવા સ્લૉપસ્ક્વૉટ કરેલી પૅકેજોને ફ્લૅગ કરવામાં આવે છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | હા                                           |
| `audit:deps`                      | તમામ પાંચ સ્વતંત્ર લૉકફાઇલ્સ (રૂટ, Electron, OpenCode પ્લગઇન્સ v1/v2 અને પ્રોવાઇડર)નું npm ઑડિટ. ઉચ્ચ અને ગંભીર સલાહો એવા પુલ રિક્વેસ્ટને બ્લૉક કરે છે જે આ રૂટ્સની `package.json` અથવા `package-lock.json` માં ફેરફાર કરે છે, તેમજ દરેક નોન-PR રનને પણ બ્લૉક કરે છે (નાઇટલી Release-Green base-red ખોલે છે); અન્ય પુલ રિક્વેસ્ટને ચેતવણી મળે છે. `config/quality/dependency-audit-exceptions.json` માંની સમીક્ષિત, સમયસીમા ધરાવતી અપવાદો (જે `check:vuln-ratchet` સાથે શેર થાય છે) ડેવ-ઓન્લી પૅકેજની સૂચિબદ્ધ, બિન-ગંભીર સલાહોને આવરી શકે છે; નીચે આપેલા "ડિપેન્ડન્સી સલાહ અપવાદો" જુઓ. ગુમ થયેલા અથવા નિષ્ફળ ઑડિટ INCOMPLETE ગણાય છે અને બ્લૉક કરે છે. દરેક સ્કોપના લૉક હૅશ અને રિપોર્ટ જાળવી રાખવામાં આવે છે.                                                                                                                                                                                                                                                                                              | હા                                           |
| `check:lockfile`                  | `package-lock.json` integrity — https registry, integrity hashes, no host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | હા                                           |
| `check:licenses`                  | ઉત્પાદન નિર્ભરતાઓ માટેની SPDX લાઇસન્સ મંજૂર-સૂચિ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | હા                                           |
| `check:tracked-artifacts`         | કોઈ બિલ્ડ આર્ટિફેક્ટ્સ / કમિટ કરેલી `node_modules` સિમલિંક્સ નહીં (husky pre-commit માં પણ ચાલે છે; pre-push ઇરાદાપૂર્વક હલકું છે — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | હા                                           |
| `check:ai-attribution`            | PR કમિટ્સ, શીર્ષક અથવા બોડીમાં કોઈ AI/bot `Co-Authored-By` ટ્રેલર અથવા AI-generation ફૂટર નહીં — Hard Rule #16 (`quality.yml` fast-gates લૂપમાં PR→`release/**` માટે — ઇવેન્ટ પેલોડ વાંચે છે, PR સિવાયની પરિસ્થિતિમાં no-op — અને PR→`main` માટે `ci.yml` lint માં માત્ર PR માટેનું પગલું; તેમજ husky `commit-msg` હૂકમાં; માનવ સહ-લેખકોને મંજૂરી છે; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:vitest-exclusions`         | દરેક Vitest exclusion માં tracking issue નું નામ હોવું જોઈએ અને તે `config/quality/vitest-exclusions.json` માં દેખાવું જોઈએ (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | હા                                           |
| `check:file-size`                 | સ્રોત ફાઇલો (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` ની મર્યાદામાં રહે અને ટેસ્ટ ફાઇલો (`*.test.ts(x)`) `testCap` ની મર્યાદામાં રહે; `file-size-baseline.json` માં સ્થિર કરેલી ફાઇલો (`frozen` / `testFrozen`) તેમનાં નોંધાયેલા કદથી વધુ ન વધવી જોઈએ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | હા                                           |
| `check:error-helper`              | executors/handlers માં error responses `buildErrorBody()` / `sanitizeErrorMessage()` નો ઉપયોગ કરે છે (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | હા                                           |
| `check:migration-numbering`       | Migration ફાઇલનાં નામો: જૂની `001`–`241` શ્રેણી સ્થિર છે અને નવી ફાઇલો `YYYYMMDDHHMMSS_<description>.sql` હોય છે. PR base સામે તે દૂર કરાયેલી migration, compatibility entry વિના rename કરાયેલી migration, તેમજ ક્રમબાહ્ય અથવા સંપાદિત migration કે જેનું અંતિમ schema commute ન કરે તેને નકારે છે. જ્યારે commit માં `src/lib/db/migrations/` હેઠળની ફાઇલ stage કરવામાં આવે ત્યારે તે husky pre-commit hook માં પણ ચાલે છે (ફક્ત નામો, duplicates અને સ્થિર શ્રેણી; base સાથેની સરખામણી CI માં જ રહે છે — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:public-creds`              | `publicCreds.ts` ની બહાર કોઈ literal OAuth `client_id`/`client_secret` અથવા Firebase Web keys નથી (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | હા                                           |
| `check:db-rules`                  | `src/lib/db/` modules ની બહાર કોઈ raw SQL નથી; `localDb.ts` માંથી કોઈ barrel-imports નથી (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | હા                                           |
| `check:known-symbols`             | તેમની dispatch tables માં નોંધાયેલા Provider executors, routing strategies અને translators ડિસ્ક પરની ફાઇલો સાથે મેળ ખાતા હોવા જોઈએ — કોઈ અનાથ અથવા અઘોષિત symbols ન હોવા જોઈએ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | હા                                           |
| `check:route-guard-membership`    | child process શરૂ કરતો દરેક route `isLocalOnlyPath()` દ્વારા વર્ગીકૃત થયેલો હોવો જોઈએ (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | હા                                           |
| `check:test-discovery`            | રિપોઝિટરીની દરેક `*.test.ts` / `*.spec.ts` ફાઇલ ઓછામાં ઓછા એક ટેસ્ટ રનર દ્વારા એકત્રિત કરવામાં આવે છે (રૅચેટ: `test-discovery-baseline.json` માંની અનાથ સૂચિ માત્ર નાની થઈ શકે છે)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | હા                                           |
| `check:test-tla-order`            | `tests/unit` હેઠળની કોઈપણ `node:test` ફાઇલ ટેસ્ટ રજિસ્ટર કરતી નથી, પછી ટોચ-સ્તરના `await` સુધી પહોંચતી નથી અને ત્યારબાદ વધુ ટેસ્ટ રજિસ્ટર કરતી નથી (#18045; રૅચેટ: `test-tla-order-allowlist.json` માત્ર નાની થઈ શકે છે)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | હા                                           |
| `check:agent-skills-sync`         | જનરેટ કરેલી agent-skills આર્ટિફેક્ટ્સ તેમના સ્રોત કૅટલૉગ સાથે મેળ ખાય છે (કોઈ ફેરફાર નથી). રિલીઝ મોડ દરેક સ્કિલ તપાસે છે; ફીચર PR (`pr` મોડ) માત્ર તે સ્કિલ્સ તપાસે છે જેમના જનરેટ કરેલા ટેક્સ્ટમાં તે ફેરફાર કરે છે — [જનરેટ કરેલી ફાઇલો અને ડેરાઇવ્ડ બેઝલાઇન](#generated-files-and-derived-baselines-written-at-release) જુઓ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:provider-asset-provenance` | પ્રોવાઇડરના લોગો/ઍસેટ્સ સાથે નોંધાયેલ પ્રોવેનન્સ એન્ટ્રી જોડાયેલી હોય છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `lint:json`                       | JSON કૉન્ફિગ ફાઇલો પાર્સ થાય છે અને રિપોઝિટરીના લિન્ટ નિયમોનું પાલન કરે છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `typecheck:core`                  | ભૂલો વિના TypeScript કમ્પાઇલેશન (માત્ર સૂચનાત્મક ચેતવણીઓ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | હા                                           |
| `typecheck:noimplicit:core`       | કડક `noImplicitAny` — આગાહી આધારિત; અગાઉના ઘણા call sites માટે હજુ પણ annotations જરૂરી છે                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **સલાહકારાત્મક** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ને `src/app/(dashboard)/**` સુધી મર્યાદિત કરવામાં આવ્યું છે (#7033) — `typecheck:core`ની પસંદ કરેલી 27-ફાઇલ allowlistમાં કોઈપણ dashboard TSX સામેલ નથી, અને `next build` પણ તેનું ક્યારેય type-check કરતું નથી (`next.config.mjs` માં `ignoreBuildErrors: true` સેટ છે), તેથી ત્યાંના અનાથ identifier regressions (#6625/#6909) CI માટે અદૃશ્ય રહ્યા હતા. દરેક ફાઇલ અને TS કોડ દીઠ સ્થિર baseline ગણતરી સામે તફાવત કરે છે (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` જેવી જ stale-enforcement પદ્ધતિ) — baselined ગણતરીથી આગળની માત્ર NEW errors જ gate નિષ્ફળ બનાવે છે; અગાઉની error ઠીક થાય ત્યારે `--update` વડે ratchet down કરો.                                                                                                                                                                                                                                                                                                                                   | હા                                           |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) પર સમગ્ર એપ્લિકેશનનું production type check કરે છે; આ સપાટી `typecheck:core`ની 27-ફાઇલ allowlist અને dashboard gate દ્વારા આવરી લેવાતી નથી. `config/quality/build-typecheck-baseline.json` સામે તફાવત કરે છે; નવા અથવા વધેલા પ્રતિ-(file, code) countથી નિષ્ફળતા થાય છે, જ્યારે ઓછો count તમને ratchet કરવા કહે છે. રન દરમિયાન કોઈ નવું અથવા વધેલું pair હોય ત્યારે `--update` ઇનકાર કરે છે, જ્યાં સુધી `--force-regressions` આપવામાં ન આવે; અને નવી રીતે silenced ફાઇલને પણ ઇનકાર કરે છે, જ્યાં સુધી `--force-nocheck` આપવામાં ન આવે. તેથી green મેળવવા માટે baseline વિસ્તૃત કરવું અને કાયમી silence મંજૂર કરવું — આ બે અલગ અને જાણપૂર્વક કરવાના પગલાં છે. એકલું `--force` નામંજૂર કરવામાં આવે છે. ઉપરાંત, build scopeમાં `@ts-nocheck` માટે `config/quality/ts-nocheck-baseline.json` સામે સ્કેન કરે છે, કારણ કે તેનો ઉપયોગ કરતી ફાઇલ કોઈ diagnostics દર્શાવતી નથી અને અન્યથા દરેક gate માટે અદૃશ્ય બની જાય. | હા                                           |

#### બે typecheck પ્રોગ્રામ અલગ રીતે જવાબ આપે છે

`typecheck:core` અને `check:build-typecheck` અલગ options હેઠળ અલગ પ્રોગ્રામ compile કરે છે,
અને એક જ ફાઇલ એકમાં સ્વચ્છ તથા બીજામાં errorsથી ભરેલી હોઈ શકે છે.

`tsconfig.build.json` માં `"strict": false` સેટ છે, તેથી `noImplicitAny` બંધ છે. Core
config વધુ કડક options સાથે પસંદ કરેલી 27-ફાઇલ allowlist compile કરે છે અને દરેક
entryના import graphને અનુસરે છે, તેથી build programમાં ક્યારેય દેખાતી નથી તેવી ફાઇલો પણ
ત્યાં ચકાસાય છે.

ફાઇલ typed છે કે નહીં તે નક્કી કરતી વખતે આ પરિણામ મહત્વનું છે: **`check:build-typecheck` હેઠળ
શૂન્ય diagnosticsનો અર્થ શૂન્ય errors નથી**. 26 ફાઇલોમાંથી `@ts-nocheck` દૂર કરતાં build
programમાં તેમાંથી 23 સ્વચ્છ હોવાનું જણાયું; તેમાંથી સોળમાં strict programમાં આશરે 120
implicit-any errors સામે આવ્યા. ફાઇલને સ્વચ્છ કહેતા પહેલાં બંને ચકાસો.

### Job: `quality-gate`

`lint` પછી ચાલે છે (તે lint jobનો ESLint report વાંચે છે), unit shards અને
`test-coverage` સાથે સમાંતર રીતે: તે coverageની રાહ જોતું નથી. નિષ્ફળતા mergeને અવરોધે છે.

| Script                       | માન્ય કરે છે                                                                                                                                                                | અવરોધક                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | `quality-metrics.json` ઉત્પન્ન કરે છે (lint jobના અહેવાલમાંથી ESLint ચેતવણીઓ/ભૂલોની સંખ્યા, OpenAPI અને i18n UI કવરેજ; આ jobમાં કોઈ coverage અહેવાલ નથી)                    | હા (ratchetના upstreamમાં) |
| `quality:ratchet`            | `quality-baseline.json`માંના `coverage.*` સિવાયના દરેક મેટ્રિકમાં regression થયું નથી (`--allow-missing --except coverage.`; ESLint ચેતવણીઓ ≤ baseline)                     | હા                         |
| `check:duplication`          | કોડ duplication (jscpd@4) `quality-baseline.json`માંના baselineથી વધુ નથી                                                                                                   | હા                         |
| `check:complexity`           | ફાઇલ-સ્તરની cyclomatic complexity મર્યાદાથી વધુ નથી (core ESLint `complexity` + `max-lines-per-function`)                                                                   | હા                         |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — અલગ ESLint pass; CI બંનેને એકમાત્ર `check:complexity-ratchets` પગલાં તરીકે મર્જ કરે છે                             | હા                         |
| `check:dead-code`            | વપરાયા વિનાના exports / files માટેનો ratchet (knip) baselineની સરખામણીએ regression કરતો નથી                                                                                 | હા                         |
| `check:compression-budget`   | Compression benchmark budget — દરેક engine માટેની token-savings floorsમાં regression થતું નથી                                                                               | હા                         |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`)માં regression થતું નથી; મોટાભાગે `typecheck:noimplicit:core`ને આવરી લે છે                                                           | હા                         |
| `check:codeql-ratchet`       | Open CodeQL alertsની સંખ્યામાં regression થતું નથી (`gh api` મારફતે વાંચે છે; token વિના graceful-skip) — refresh cadence અને manual trigger માટે નીચે "CodeQL ratchet" જુઓ | હા                         |
| `check:type-scale-ratchet`   | Kit type scale: `src/`માં જ 12 pxથી નાની sizes અને `font-bold` માત્ર ઘટે છે (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hookમાં પણ                          | હા                         |

#### coverage ratchet `test-coverage`માં ચાલે છે

`quality-baseline.json`ના `coverage.*` મેટ્રિક્સને `quality-gate`માં ચકાસવામાં આવતા નથી.
`test-coverage` job ("Coverage") તેને પોતે જ ચકાસે છે, merged અહેવાલ
(`coverage/coverage-summary.json`) બનાવતા પગલાં પછી તરત જ:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` એવા મેટ્રિક્સ રાખે છે જેમના નામની શરૂઆત prefixથી થાય છે, જ્યારે `--except <prefix>`
  દરેક અન્ય મેટ્રિક રાખે છે (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.` સાથે
  collector coverage summary અને બીજું કશું જ વાંચે છે: કોઈ ESLint walk નહીં અને કોઈ lint
  artifact નહીં, તેથી `test-coverage` `lint` પર આધારિત નથી.
- `test-coverage`માં ચાલતું run strict છે: તેમાં `--allow-missing` નથી, તેથી અહેવાલમાં ન હોય એવા
  baselineના `coverage.*` મેટ્રિકને કારણે job નિષ્ફળ જાય છે. કોઈ baseline મેટ્રિક પસંદ ન કરતું filter
  (prefixમાં typo) શૂન્ય મેટ્રિક્સ સાથે સફળ થવાને બદલે exit 2 કરે છે.
- baselineના દરેક મેટ્રિકને બેમાંથી ચોક્કસ એક job દ્વારા ચકાસવામાં આવે છે;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline અને `ci.yml` વાંચે છે અને
  જ્યારે બંને slices એકબીજા સાથે overlap કરે અથવા કોઈ મેટ્રિક છૂટી જાય ત્યારે નિષ્ફળ જાય છે.

વિભાજનનું કારણ: coverage summary વાંચવા માટે `quality-gate` પહેલાં `test-coverage`ની રાહ જોતું હતું,
જેને કારણે સમગ્ર job CI critical pathના અંતે જ ચાલતું હતું, અને તેના `--allow-missing`ને કારણે
ગેરહાજર coverage અહેવાલ coverage ratchetને skip કરાવતો હતો. હવે deterministic ratchets unit shards
અથવા coverage jobમાં જે કંઈ થાય તેના આધારે ચાલે છે. Coverageમાં regression થાય તો
`test-coverage` job ("Coverage" ચકાસો) નિષ્ફળ જાય છે, હવે "Quality Ratchet" નહીં.

#### Unit coverage: દરેક shard માટે મર્જ કરેલું

દરેક `test-unit` shard પોતાનું raw V8 coverage fold કરે છે, અને `test-coverage` નિર્ણય લેતા અહેવાલમાં
16 પરિણામો fold કરે છે. દરેક event પર (pull request, push, omni-queue candidate,
`merge_group`, dispatch):

- દરેક shard raw V8 coverage સાથે suite ચલાવે છે, તેને seal કરે છે (`prepare-v8-coverage.mjs pack`),
  sealed artifactને એક partial aggregateમાં fold કરે છે (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification અને fold માટે `prepare` જેનો ઉપયોગ કરે છે તે જ સાથે) અને તેને
  `coverage-partial-<attempt>-<shard>` તરીકે upload કરે છે. Partialમાં તે જે sealed raw manifestમાંથી
  fold કરવામાં આવ્યું હતું તે સામેલ હોય છે (`pack-manifest.json`, byte for byte). સફળ shard બીજું કશું
  upload કરતો નથી; નિષ્ફળ shard હજી પણ પોતાની raw filesને `failed-unit-coverage-<attempt>-<shard>` તરીકે
  upload કરે છે;
- `test-coverage` દરેક shard માટેના producerને `select-v8-coverage.mjs <receipt> 16
partial` વડે પસંદ કરે છે (shardનો સૌથી તાજેતરનો પ્રયાસ, સફળ, જેના packaging, merge અને upload
  પગલાં પૂર્ણ થયેલા હોય: પોતાના receipt policy
  `v8-shard-partial-provenance-v1` હેઠળ raw artifactsએ અનુસરેલો નિયમ), artifact id દ્વારા તે 16
  partials download કરે છે, તેમને fold કરે છે (`prepare-v8-coverage.mjs combine`) અને ઉપરોક્ત
  thresholds તથા coverage ratchet સાથે c8 અહેવાલ render કરે છે.

તે નિષ્ફળતા સમયે સુરક્ષિત રીતે બંધ થઈ જાય છે. જ્યારે કોઈ partial ગુમ હોય, અન્ય attempt, run અથવા candidateનું હોય, તેમાં ફેરફાર થયો હોય (તેનો packed અથવા raw hash), partialના નામ હેઠળ raw artifact હોય, receipt દ્વારા પસંદ કરાયેલ ન હોય, અન્ય partials કરતાં અલગ checkout root હેઠળ merge કરવામાં આવ્યું હોય, અથવા તે પોતાના સાથે ધરાવતા sealed manifest સિવાયના raw inputs, bytes અથવા candidate sources દર્શાવતું હોય, ત્યારે `combine` c8 ચાલે તે પહેલાં job અટકાવી દે છે. `prepare` અને `merge-shard` raw artifactના નામ હેઠળના partialને નકારે છે, અને દરેક અપેક્ષિત shardએ instrumented coverage લાવવી આવશ્યક છે. sealed manifest સામેની તપાસ ઘોષણાત્મક છે: તે સાબિત કરે છે કે partial અને તે ધરાવતું manifest એકબીજા સાથે સંમત છે, પરંતુ partial તે raw filesમાંથી જ બનાવવામાં આવ્યું હતું એવું સાબિત કરતી નથી; તેથી matching manifest સાથે ફરી forge કરીને seal કરાયેલ partial પસાર થઈ જાય છે, જેમ forge કરાયેલ raw artifact પહેલાં પસાર થઈ જતું હતું. `tests/unit/build/v8-shard-partials.test.mjs` અને
`tests/unit/build/v8-partial-selection.test.mjs` આ અસ્વીકારોને નિશ્ચિત કરે છે;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflowને નિશ્ચિત કરે છે અને તેના stepsને end to end ચલાવે છે.

વાસ્તવિક runs (46251359087 અને 46277472990) પર માપવામાં આવ્યું: partialનું કદ 25–29 MB હોય છે, જ્યારે shardના raw artifactનું કદ 2.6–2.8 GB હતું. એક shard 40–70 s વધુ લે છે: `merge-shard` 55–90 s લે છે અને તેના સ્થાને થતું raw upload 15–26 s લેતું હતું. merge અંદર રાખીને માપવામાં આવેલો સૌથી ધીમો shard 27.8 મિનિટનો હતો, જે દરેક event પર `test-unit`ની 35 મિનિટની મર્યાદાથી આશરે 7 મિનિટ ઓછો છે. merge stepની બે મર્યાદાઓ છે, તેથી અટકેલું merge stepને નિષ્ફળ બનાવે છે અને shard પોતાની raw files જાળવી રાખે છે: command jobના shellની અંદર `timeout --kill-after=30s 300` હેઠળ ચાલે છે, અને stepનું 6-minute `timeout-minutes` runner agentના backstop તરીકે યથાવત્ રહે છે. જ્યારે candidate b156નો shard 3 અટકી ગયો હતો ત્યારે માત્ર agentની મર્યાદા લાગુ પડી નહોતી (job 142010779551, job limit પછી 30 મિનિટે cancel થયું). તેની heap દરેક V8 isolate દીઠ 2048 MB છે: main thread અને વધુમાં વધુ 4 verification threads runnerની 16 GB મર્યાદાની અંદર રહે છે, જ્યારે દરેક માટે 8192 MB આપવાથી કુલ 40 GB જરૂરી બનતું. સમય `test-coverage`માં પાછો મળે છે: હવે તે raw artifacts download કરતું નથી (126–259 s; 21.8 GBને બદલે partialsના 211 MB), runner diskને પહેલાં ખાલી કરતું નથી (52–147 s; તે step ચાલે તે પહેલાં hosted runner પર 87 GB ખાલી હતું), અને raw fold પણ ચલાવતું નથી, જેના કારણે Merge + report + gateમાં 711–764 s લાગતા હતા; `combine`માં 26–29 s લાગ્યા.

**આંકડાઓમાં એક ફેરફાર.** દરેક functionના દરેક offset પર execution count માટે દરેક raw inputના full fold સાથે per-shard fold સંમત છે (તે runમાં 87,079 functionsની સરખામણી કરવામાં આવી, જેમાં એકેયનો count અલગ નહોતો), અને statements, lines તથા functions માટે પણ, જે સમાન હતા. પરંતુ adjacent ranges કેવી રીતે nested થાય છે તેમાં તે સંમત નથી: merge library દરેક પગલે સમાન count ધરાવતા adjacent rangesને જોડે છે, તેથી samples કયા ક્રમમાં મળે છે તેના પર nesting આધારિત રહે છે, અને c8 દરેક range માટે એક branch ગણે છે. તે runમાં per-shard foldએ 1,360 વધુ covered branches અને કુલ 1,359 વધુ branches ગણ્યા: 84.86% 84.93% થયું (+0.07 point). આ પદ્ધતિમાં એક વખતનો ફેરફાર છે, noise નહીં: full foldના એ જ inputsને ફરી ગોઠવવાથી 159 raw filesના sampleમાં તેનો branch count 10,838માંથી વધુમાં વધુ 5 જેટલો બદલાયો. Coverage ratchet તેના કારણે બદલાતું નથી: `coverage.branches` (baseline 65.08, direction up) માત્ર ઘટાડો થાય ત્યારે નિષ્ફળ જાય છે, અને `--require-tighten` સલાહરૂપ છે જ્યારે `_policy.requireTighten` `false` છે (velocity phase). baselineનું ફરી માપન release દ્વારા થાય છે, આ ફેરફાર દ્વારા ક્યારેય નહીં.

**Switch કેવી રીતે નક્કી કરવામાં આવ્યો.** switch સુધી pull requests પર per-shard merge, full foldની બાજુમાં shadowમાં ચાલતો હતો, અને `scripts/ci/compare-v8-coverage-shadow.mjs` બંનેની સરખામણી કરતું હતું (artifact `coverage-shadow-compare`, 14 દિવસ સુધી જાળવવામાં આવતું). તેના `acceptable` માટે branch totals માપવામાં આવેલા order noise (referenceના 0.05%)ની અંદર રહેવા પણ જરૂરી હતા, જે ઉપરનો nesting difference સ્વભાવતઃ વટાવી જાય છે; તેથી switchનું criterion `equivalent` છે: એ જ inputs, scripts, functions અને source maps, દરેક offset પર એ જ count, અને statements, lines તથા functions identical. Full fold
(`prepare`, જેને કોઈ kindનું નામ આપવામાં ન આવે ત્યારે `select-v8-coverage.mjs` હજુ પણ serve કરે છે) અને comparison સ્થાનિક ઉપયોગ માટે ચાલુ રહે છે: એ જ sealed raw artifactsને બંને રીતે fold કરીને સરખામણી કરો.

**જાણીતી મર્યાદા.** Partialમાં transform evidence હોતો નથી, તેથી `combine` એક sourceના layoutને બીજા shard પર project કરી શકતું નથી: તે શરૂઆતમાં જ અલગ checkout roots હેઠળ merge કરાયેલા partialsને નકારે છે (`partial-checkout-roots-differ`). Hosted runners એક જ path હેઠળ checkout કરે છે, તેથી ત્યાંના shards ક્યારેય અલગ પડતા નથી. Pull requestના test shardsને self-hosted slots પર મોકલતું repository variable (2026-10-28થી બંધ) તેમને અલગ paths હેઠળ ચલાવે છે: ચાલુ કરવામાં આવે તો આવા દરેક pull requestનું Coverage job આ અસ્વીકારને કારણે નિષ્ફળ જાય છે, જ્યાં સુધી partialsમાં તે evidence ઉમેરવામાં ન આવે (`docs/ops/RUNNER_BOX.md`).

એક એવો કિસ્સો જાણીતો છે જેમાં execution counts બદલાઈ શકે છે: function-level sample (block detail વિના) જે count ધરાવે છે. V8 block detail વિના functionsની જાણ માત્ર ત્યારે કરે છે જ્યારે તે ક્યારેય ચાલ્યા ન હોય, અને 171 હજાર વાસ્તવિક function samplesમાં count ધરાવતો એકેય sample મળ્યો નહોતો; incremental merge આવા પ્રથમ બે samplesમાંથી પહેલાનો count જાળવી રાખશે, તેથી કયા samples પહેલાં મળે છે તેના પર પરિણામ આધારિત રહેશે.

### Job: `quality-extended`

Job-level `continue-on-error` વિના mixed job: `--ratchet` પાસ કરતું step `quality-baseline.json`ની સરખામણીમાં માપવામાં આવેલ regression હોય તો jobને નિષ્ફળ બનાવે છે. માત્ર `check:circular-deps` અને scanner install step સલાહરૂપ છે (step-level `continue-on-error: true`). External scanners `gh release download` દ્વારા install થાય છે; gitleaks હાજર ન હોય ત્યારે `check:secrets` પોતે skip થાય છે (exit 0), જ્યારે તેનું measurement ગુમ હોય ત્યારે `check:vuln-ratchet`, `check:workflows` અને `check:openapi-breaking` નિષ્ફળતા સમયે સુરક્ષિત રીતે બંધ થઈ જાય છે.

| Script                   | Validates                                                                                                                                                                                                                    | Blocking                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:circular-deps`    | કોઈ ચક્રાકાર નિર્ભરતાઓ નથી (dpdm)                                                                                                                                                                                            | **સલાહાત્મક**                           |
| `check:bundle-size`      | બંડલનું કદ નિર્ધારિત મર્યાદા કરતાં વધુ નથી; માપી ન શકાય તેવું કદ પણ નિષ્ફળ ગણાય છે                                                                                                                                           | **`--ratchet` સાથે અવરોધક**             |
| `check:secrets`          | રહસ્યોનું સ્કેનિંગ (gitleaks) — બાઇનરી ઉપલબ્ધ ન હોય તો તેને છોડી દે છે                                                                                                                                                       | **`--ratchet` સાથે અવરોધક**             |
| `check:vuln-ratchet`     | નિર્ભરતાની નબળાઈઓ (osv-scanner) માં ઘટાડો થતો નથી — માપણી ન થઈ હોય તો `--ratchet` INCOMPLETE તરીકે નિષ્ફળ થાય છે (exit 2)                                                                                                    | **`--ratchet` સાથે અવરોધક**             |
| `check:workflows`        | વર્કફ્લો લિંટ (actionlint + zizmor); સ્કેનર્સ ગુમ હોય અથવા બગડેલા હોય, રિપોર્ટ અમાન્ય હોય અથવા ratchet baseline ગુમ હોય તો INCOMPLETE તરીકે નિષ્ફળ થાય છે. માન્ય શોધો પસંદ કરેલી strict/advisory/ratchet નીતિનું પાલન કરે છે | અમલ જરૂરી; CI માં zizmor ratchet અવરોધક |
| `check:openapi-breaking` | પિન કરાયેલા event commits સામે જાહેર API કરાર (PR merge-base, push પહેલાં, merge-group base; scheduled/manual checkout માટે first parent); જરૂરી માપણી નિષ્ફળતાને બંધ સ્થિતિમાં લઈ જાય છે                                    | **અવરોધક `--ratchet` સાથે**             |

### Job: `docs-sync-strict`

`main` અથવા `release/**` માટેના સ્વીકારાયેલા PR માં દસ્તાવેજો અથવા કોડમાં ફેરફારો થાય ત્યારે ચાલે છે. નિષ્ફળતા પર merge અટકાવે છે.  
`quality.yml` માંનું `docs-gates` job પણ આવા ફેરફારો માટે `check:docs-all` ચલાવે છે.

| Script                         | Validates                                                                                                                                                         | Blocking                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | નીચેના 6 sub-gates ને ક્રમશઃ ચલાવતું meta-gate                                                                                                                    | હા                          |
| ↳ `check:docs-sync`            | CHANGELOG અને OpenAPI આવૃત્તિની સુસંગતતા, PR root માં ફેરફાર કરે ત્યારે કડક `llm.txt` mirrors, અને release mode માં સંપૂર્ણ mirror checks                         | હા                          |
| ↳ `check:docs-counts`          | ગદ્યમાં દર્શાવેલી ગણતરીઓ (provider count, migration count વગેરે). બે modes: feature PR પર `pr`, અન્યત્ર `release` — નીચેના "Derived values" જુઓ                   | હા                          |
| ↳ `check:env-doc-sync`         | `.env.example` માંનો દરેક env var દસ્તાવેજોના કોષ્ટકમાં દર્શાવેલો છે અને તેનો વિપરીત પણ સાચું છે                                                                  | હા                          |
| ↳ `check:deprecated-versions`  | OmniRoute ને સ્પષ્ટપણે સોંપાયેલી આવૃત્તિઓ (3.6.x અને તે પહેલાંની) માટે ચેતવણી આપે છે. તારીખોને અવગણે છે.                                                          | ફક્ત `--strict` સાથે        |
| ↳ `check:doc-links`            | દસ્તાવેજોમાંની આંતરિક markdown links વાસ્તવિક ફાઇલો સુધી પહોંચે છે (`[text]`/`(path)` સ્વરૂપ)                                                                     | હા                          |
| ↳ `check:fabricated-docs`      | દસ્તાવેજોમાં ઉલ્લેખિત routes, env vars, CLI commands, hook names અને file paths codebase માં અસ્તિત્વ ધરાવે છે. `--strict` દ્વારા hard gate; flag વિના soft-fail. | CI માં `--strict` દ્વારા હા |
| `check:cli-i18n`               | CLI `t()` keys `bin/cli/locales/en.json` માં અસ્તિત્વ ધરાવે છે (બંને modes); release mode માં જ pt-BR / zh-CN / zh-TW ની `en.json` સાથે સમાનતા                    | હા                          |
| `check:openapi-coverage`       | OpenAPI spec વાસ્તવિક routes માટે ઓછામાં ઓછા ratcheted floor ને આવરી લે છે                                                                                        | હા                          |
| `check:openapi-security-tiers` | `openapi.yaml` માં security tier annotations `routeGuard.ts` ની classifications સાથે સુસંગત છે                                                                    | **સલાહાત્મક**               |
| `check:openapi-routes`         | `openapi.yaml` માંનો દરેક path વાસ્તવિક `route.ts` સુધી પહોંચે છે (anti-hallucination)                                                                            | હા                          |
| `check:docs-symbols`           | `docs/**/*.md` માંનો દરેક `/api/...` reference વાસ્તવિક `route.ts` સુધી પહોંચે છે (anti-hallucination)                                                            | હા                          |
| `i18n translation drift`       | `docs/i18n/**` mirrors અને `.i18n-state.json` વચ્ચેનો તફાવત — PR પર સલાહાત્મક (translation wave દ્વારા mirrors refresh થાય છે), push અને nightly પર strict        | PR પર **સલાહાત્મક**         |

#### Translation mirrors derived files છે (`pr` mode વિરુદ્ધ `release` mode)

અનુવાદ તરંગ (`docs/i18n-*` / `chore/i18n-*`, જેમાં શેડ્યૂલ કરાયેલ
`i18n-mirror-refresh.yml` પણ સામેલ છે) અને રિલીઝ રિફ્રેશ અનુવાદિત મિરર્સ અને `.i18n-state.json` ફરી લખે છે.
રૂટ `llm.txt` બદલતી ફીચર PRs તેની મિકેનિકલ નકલો પણ કમિટ કરે છે. મિરર ગેટ્સ
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, પછી Actions ઇવેન્ટના આ ક્રમમાં
`scripts/check/lib/gateMode.mjs` દ્વારા પોતાનો મોડ નક્કી કરે છે. સ્થાનિક રન માટે ડિફૉલ્ટ `release` છે.

- `check:docs-sync` દરેક ચેકને release મોડમાં ચલાવે છે. PR મોડ package.json/OpenAPI
  વર્ઝન, રૂટ CHANGELOG હેડિંગ્સ અને superseded દસ્તાવેજો ચેક કરે છે. `config/quality/derived-paths/*.json` માં
  translation writer તરીકે જાહેર કરેલી head branch બંને મિરર ચેક કડક રીતે ચલાવે છે. `llm.txt` અથવા તેની નકલો
  સંપાદિત કરતી PR કડક `llm.txt` ચેક ચલાવે છે, અને અનુવાદિત CHANGELOG
  મિરર્સ સંપાદિત કરતી PR કડક CHANGELOG ચેક ચલાવે છે. બંને docs jobs diff base તરીકે Actions PR
  merge commit ના પ્રથમ parent નો ઉપયોગ કરે છે. જ્યારે કોઈ PR રૂટ `llm.txt` બદલે, ત્યારે
  `node scripts/i18n/sync-llm-mirrors.mjs` ચલાવો અને તેનું output રૂટ ફેરફાર સાથે કમિટ કરો. અન્ય
  PRs માટે consistency check વારસામાં મળેલા `llm.txt` drift ને સહન કરે છે, જો દરેક મિરર અસ્તિત્વમાં હોય,
  તેનું `---` separator જાળવે અને રૂટ body અથવા મોટાભાગના મિરર્સમાં સામાન્ય bodyમાંથી કોઈ એક ધરાવે.
- `check:pr-derived-paths` રૂટ `llm.txt` ફેરફાર સાથે આ મિકેનિકલ નકલોને મંજૂરી આપે છે, જો કમિટ કરેલી
  નકલો base versionsમાંથી copier output સાથે મેળ ખાતી હોય, જેમાં તેમના locale headers પણ સામેલ છે.
  અન્ય અનુવાદો હાલના derived-family નિયમો અનુસરે છે.
- pre-commit hook `check-docs-sync.mjs --mode=pr` ચલાવે છે, કારણ કે સાદો સ્થાનિક રન
  release મોડમાં ડિફૉલ્ટ થાય છે, જ્યાં baseમાંથી વારસામાં મળેલો જૂનો મિરર અનુવાદ તરંગ ચાલે
  ત્યાં સુધીના દરેક અનુગામી કમિટને અટકાવશે. આ જ નિયમ Husky hook દ્વારા ચલાવવામાં આવતા કોઈપણ
  mode-aware gate પર લાગુ પડે છે, જેમાં hook `--mode=pr` પસાર કરે છે અને release-mode રન
  કડક verdict આપે છે.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode દરેક localeને assert કરે છે. PR mode માત્ર તે મિરર્સને assert કરે છે જે
  `.i18n-state.json` અનુસાર English source સાથે વર્તમાન છે (whole-file hash, અથવા test જે sectionને
  pin કરે છે તેનો recorded section hash) અને જૂનાને કારણ સાથે skip કરે છે. `target_hash` provenance
  checks બંને modesમાં દરેક locale માટે ચાલે છે. Freshness દરેક `## `
  section માટે છે, unit `run-translation.mjs` hash કરે છે; લાંબો section (આ ફાઇલની gate inventory
  તેની લગભગ અડધી છે) એટલે તેમાં કોઈપણ edit તે મિરર્સને stale બનાવે છે, અને આગામી wave સુધી
  તેમના PR-mode assertions skip થાય છે. English sourceમાં હવે ન રહેલો anchor આખી ફાઇલની
  સરખામણી પર fallback થાય છે.
- `i18n translation drift` — PRs પર advisory, push, nightly અને release cut પર strict છે, જેથી
  stale મિરર releaseમાં ship ન થઈ શકે.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` તરીકે પણ export થાય છે, `--dry-run` સાથે)
તેના sourceમાં ફેરફાર કરતી PRમાં `llm.txt` મિરર્સ ફરી લખે છે. Release refresh, અનુવાદ તરંગ અને
શેડ્યૂલ કરાયેલ `i18n-mirror-refresh.yml` પણ તેને ચલાવે છે. શેડ્યૂલ કરાયેલ refresh dry run દ્વારા
વારસામાં મળેલો drift શોધે છે અને `check:docs-all` પહેલાં નકલો sync કરે છે.

`docs/diagrams/` હેઠળના બાર README SVGs generated છે (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` તે બધાને ફરી generate કરે છે). દરેક માટે byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) છે, જે release modeમાં કમિટ કરેલી
ફાઇલ stale હોય ત્યારે નિષ્ફળ જાય છે; PRમાં `check:generated-artifacts` PR દ્વારા સંપાદિત SVGનું
મૂલ્યાંકન કરે છે અને baseનું drift release refresh માટે છોડી દે છે ([Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release) જુઓ) — અને `check:docs-counts` તેમના `<text>` nodesમાંથી canonical numbers વાંચે છે — તેથી
outlining step ફાઇલમાં દરેક outlined string ને invisible `<text>` તરીકે જાળવે છે. SVG canonical-numbers check
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`)માં સૂચિબદ્ધ ફાઇલો વાંચે છે:
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, ઉપરાંત `public/images/tier-flow-dark.svg` અને `tier-flow-light.svg`;
free-forever, catalog-entry, recurring-pool અને scoring-factors claims પણ
`promise-pillars.svg`, `free-tier-budget.svg` અને `strategies-grid.svg` વાંચે છે. આ
generators દોરે છે તે counts (provider total, MCP tools, routing strategies, free-forever providers, …)
facts snapshot `docs/reference/derived-facts.json`માંથી `scripts/docs/readmeFacts.mjs` દ્વારા
આવે છે, literalsમાંથી નહીં, તેથી કોઈપણ branch પર diagram ફરી generate કરવાથી કમિટ કરેલી
ફાઇલ પુનઃઉત્પન્ન થાય છે. `free-tier-budget.svg` તેની rows પણ એ જ snapshot
(`code.freeTierBudget`, facts probe દ્વારા નોંધાયેલ catalog summary)માંથી દોરે છે, તેથી
`FREE_MODEL_BUDGETS`માં ફેરફાર આગામી refresh વખતે card સુધી પહોંચે છે, CIને લાલ બનાવ્યા વગર.

### Derived values: `pr` અને `release` gate modes

Feature PR ક્યારેય પોતાના baseની સ્થિતિ પર આધારિત value લખતી નથી: provider, migration,
MCP-tool અને strategy counts, README SVG numbers, facts snapshot. એક પગલું આ બધાને ફરી
ગણે છે, `npm run release:refresh-derived` દ્વારા, જે release અને nightly
derived-refresh PR દ્વારા ચલાવવામાં આવે છે. તેથી **releases વચ્ચે base live codeથી પાછળ હોય છે — આ જાણપૂર્વક છે**, અને sibling દ્વારા provider ઉમેરાયા પછી live code સાથે treeની
સરખામણી કરતો gate અથવા test દરેક PR પર લાલ થશે. Derived valuesનું મૂલ્યાંકન કરતા gates તેથી
બેમાંથી એક modeમાં ચાલે છે, જે `scripts/check/lib/gateMode.mjs` દ્વારા નક્કી થાય છે (પ્રથમ મેળ
મળે તે લાગુ પડે છે):

1. કમાન્ડ લાઇન પર `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` પર્યાવરણ વેરિએબલ (`pr` અથવા `release`);
3. GitHub Actions ઇવેન્ટ પરથી આપમેળે: એવો `pull_request` જેના headનું નામ `release/v*` ન હોય,
   `merge_group`, અથવા `omni-queue/**` પર push → `pr`; બાકી બધું (push, schedule,
   dispatch, release PR `release/v* → main`, કોઈપણ સ્થાનિક રન) → `release`.

દરેક modeમાં `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) કઈ બાબતમાં નિષ્ફળ જાય છે:

| Mode      | નિષ્ફળતા                                                                                                                                                                                                                                                                                                                                                                                                                 | જીવંત તથ્યો જરૂરી છે |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `release` | દરેક ચેક, treeમાંથી એકત્ર કરાયેલા તથ્યો સામે strict સમાનતા (gateમાં હંમેશાં રહેલું વર્તન): જૂની ગણતરી, version, coverage floor અથવા SVG નંબર STRICT drift છે                                                                                                                                                                                                                                                             | હા                   |
| `pr`      | માત્ર ફેરફારે જે કર્યું તે, સમાન claim extractors સાથે PR base સામે diff કરેલું: (1) આ ચેક અને ફાઇલ માટે baseમાં અસ્તિત્વમાં ન હોય તેવી managed value ("PR એ managed number સંપાદિત કર્યો — line ને base text પર પુનઃસ્થાપિત કરો"); (2) baseમાં રહેલો અને headમાંથી ગુમ થયેલો જરૂરી claim. તથ્યોની જરૂર ન હોય તેવા content invariants release modeની જેમ ચાલે છે; release-only checks સૂચિબદ્ધ કરીને skip કરવામાં આવે છે | ના                   |

Agent-instruction ફાઇલોમાં કોઈપણ derived count નથી: `AGENTS.md`, `llm.txt` (અને તેની
`docs/i18n/*/llm.txt` નકલો), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` અને દરેક `skills/*/SKILL.md`
source (ઉદાહરણ તરીકે `src/shared/constants/routingStrategies.ts`માં
`ROUTING_STRATEGY_VALUES`) અને તેના બદલે `npm run facts` તરફ સંદર્ભ આપે છે. "No derived counts (agent-instruction file …)" invariant બંને modesમાં ત્યાં કોઈ count (providers, migrations, MCP tools અને scopes, routing strategies, scoring factors, mode packs) શોધાય તો નિષ્ફળ જાય છે, તેથી release refresh માટે instruction file ફરીથી લખવાની જરૂર પડતી નથી.

`pr` modeમાં writer branches managed values સંપાદિત કરી શકે છે: `chore/derived-*` (nightly refresh
PR), `release/v*`, અને translation waves `docs/i18n-*` અને `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batches (`merge_group`, Mergify drafts,
`omni-queue/**`)નું ફરીથી મૂલ્યાંકન થતું નથી: gate દ્વારા એકેક કરીને પહેલેથી મૂલ્યાંકિત PRનો સરવાળો કરવામાં આવે છે.

Exit codes: `0` સ્વચ્છ · `1` STRICT drift (અથવા `--strict` સાથે soft drift) અથવા managed-value
violation · `2` infrastructure — code facts એકત્ર કરી શકાયા નહીં (tsx probe નિષ્ફળ ગયું અથવા timeout થયું; timeout
`OMNIROUTE_FACTS_TIMEOUT_MS` છે, default 600000 ms) અથવા, CIમાં, PR diff
base resolve કરી શકાયો નહીં. Exit 2 ક્યારેય documentation divergence નથી: job ફરી ચલાવો અથવા
environment ઠીક કરો.

દરેક mode ક્યાં ચાલે છે:

| ક્યાં                                                                                                   | મોડ                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ફીચર PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                           | `pr` (આપમેળે); job આધારને `BASE_SHA` તરીકે પાસ કરે છે અને `fetch-depth: 2` સાથે checkout કરે છે                                                                                                     |
| `merge_group`, `omni-queue/**` ઉમેદવારો, merge train ની સંપૂર્ણ gate યાદી                               | `pr`                                                                                                                                                                                                |
| Release PR (`release/v* → main`), pushes, scheduled અને manual runs                                     | `release`                                                                                                                                                                                           |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                            | HARD items `OMNIROUTE_GATE_MODE=pr` સાથે ચાલે છે ("શું base તૂટ્યું?"); DRIFT item `derived-refresh` `npm run release:refresh-derived -- --check` ચલાવે છે (કડક દૃશ્ય, ક્યારેય base-red ખોલતું નથી) |
| Release (`/generate-release` phases 0a અને 1; skill wiring અલગ owner-approved change છે)                | `npm run release:refresh-derived` derived files લખે છે; ત્યારબાદ release PR ની પોતાની checks `release` mode માં ચાલે છે                                                                             |
| `nightly-derived-refresh.yml` (દૈનિક, સૌથી ઊંચું `release/vX.Y.Z`, release-freeze હેઠળ છોડવામાં આવે છે) | `npm run release:refresh-derived -- --profile=nightly`; diff હોય તો `chore/derived-refresh` પરથી ONE PR ખુલ્લું રાખે છે; ક્યારેય merge કરતું નથી                                                    |

તેની પાછળના commands:

- `npm run facts` દરેક derived number ને JSON તરીકે છાપે છે (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` એક value છાપે છે, `--snapshot` live tree ને બદલે committed snapshot વાંચે છે. Facts એકત્રિત ન થઈ શકે ત્યારે Exit 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) derived
  files ને એક જ pass માં, આ ક્રમમાં ફરીથી ગણે છે (`--only=` માટેના step ids): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate ની rewrite plan docs પર લાગુ કરીને, પછી તેમના `docs/i18n/` mirrors માં લઈ જવામાં આવે છે),
  `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (tree
  `syncE2eTimings` મોકલે ત્યાં સુધી છોડવામાં આવે છે), `ui-keys` (`en.json` માંથી કાઢી નાખેલી keys ને prune કરે છે અને, `--rewritten-since=<ref>` — default `origin/main` — સાથે, છેલ્લી release પછી ફરી લખાયેલા English values ને ફરી queue કરે છે; values એ જ run માં environment માં અથવા `.env` માં configured backend (`OMNIROUTE_TRANSLATION_*`, માત્ર તે keys વાંચવામાં આવે છે) દ્વારા અથવા Google engine દ્વારા translate થાય છે. Backend વિના તે ક્યારેય `__MISSING__` markers લખતું નથી: release profile નિષ્ફળ જાય છે, nightly keys ને skip કરે છે, અને `--allow-untranslated` તેમને જાણપૂર્વક લખે છે), `llm-mirrors` અને `verify-generated` (write પછી, `check:generated-artifacts`
  અને `check:agent-skills-sync` release mode માં pass થવું આવશ્યક છે; `--check` માં અને જ્યારે `--only`
  તેને બહાર રાખે ત્યારે skip થાય છે; failure એ exit 2 છે). `changelog` step opt-in છે (`--with-changelog`, માત્ર release profile). `--profile=nightly`
  ક્યારેય version claim ને સ્પર્શતું નથી. `-- --check` સાથે તે કંઈ લખતું નથી અને જ્યારે કોઈ file
  બદલાવાની હોય અથવા managed value ને manual edit જરૂરી હોય ત્યારે exit 1 કરે છે (બંનેની યાદી આપે છે); infrastructure failure પર exit 2. `--json` પરિણામને JSON તરીકે છાપે છે. `docker-pulls` step Docker Hub પર `diegosouzapw/omniroute` અને `cheaperinference/omniroute` ના pull counts નો સરવાળો કરે છે અને formatted badge ને `docs/badges/docker-pulls.json` માં લખે છે. `--check` માં step skip થાય છે, અને Docker Hub request નિષ્ફળ જાય તો refresh કોઈપણ હાલની badge file અખંડિત રાખીને આગળ વધે છે.
- `docs/reference/derived-facts.json` છેલ્લી refresh એ વાપરેલા facts નો snapshot છે. માત્ર
  refresh જ તેને લખે છે. README SVG generators તેને વાંચે છે, અને PR-time unit tests
  committed docs અને generated files ની તેની સાથે તુલના કરે છે — live code સાથે ક્યારેય નહીં. Suite ની એકમાત્ર
  live comparison `tests/unit/check-docs-counts-sync.test.ts` માં "release refresh cycle બંધ કરે છે" છે: live facts સાથે, refresh ની rewrite plan ને memory માં લાગુ કર્યા પછી એવો કોઈ STRICT drift બાકી રહેતો નથી જેને તે report ન કરે, અને ફરીથી planning કરવાથી કંઈ બદલાતું નથી.

સ્થાનિક રીતે પુનઃઉત્પાદન કરવા માટે (local run મૂળભૂત રીતે `release` પર ચાલે છે):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR નું મૂલ્યાંકન જેના આધારે થાય છે
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release શું rewrite કરશે
```

ઉકેલી શકાય તેવો base ન હોય (`BASE_SHA`/`BASE_REF` ન હોય, સ્થાનિક `origin/release/v<version>` ન હોય) ત્યારે સ્થાનિક
`pr` run warning છાપે છે અને નિષ્ફળ થવાને બદલે diff ને skip કરે છે.

### Job: `i18n-ui-coverage`

| સ્ક્રિપ્ટ                         | માન્ય કરે છે                                                                                                                                                                                 | અવરોધક              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `check-ui-keys-coverage` (ઇનલાઇન) | UI i18n કી કવરેજ ≥ 65% છે                                                                                                                                                                    | હા (બંને મોડ્સ)     |
| `check:ui-icu`                    | દરેક UI કેટલૉગનો દરેક સંદેશ `IntlMessageFormat` સાથે કમ્પાઇલ થાય છે                                                                                                                          | હા (બંને મોડ્સ)     |
| `check-ui-value-drift` (ઇનલાઇન)   | ફરી લખાયેલ અંગ્રેજી **મૂલ્ય** પાછળ કોઈ જૂનો અનુવાદ છોડતું નથી                                                                                                                                | હા (ફક્ત રિલીઝ મોડ) |
| `check-new-key-coverage` (ઇનલાઇન) | **નવી** અંગ્રેજી કી દરેક લોકેલમાં અનુવાદિત છે — `__MISSING__:` માર્કર નામંજૂર થાય છે                                                                                                         | હા (ફક્ત રિલીઝ મોડ) |
| `check-key-completeness` (ઇનલાઇન) | દરેક UI કેટલૉગ (અને, `--catalog=cli` સાથે, દરેક CLI કેટલૉગ) તેના `en.json`નો ચોક્કસ કી સેટ ધરાવે છે; `pr` મોડમાં, દરેક કેટલૉગ જેને PRએ બદલ્યો છે તે મર્જ બેઝ પર પોતાના સમકક્ષ સામે તપાસાય છે | હા (બંને મોડ્સ)     |
| `check-translation-ratio`         | દરેક લોકેલનો વાસ્તવિક-અનુવાદ ગુણોત્તર (અંગ્રેજી સમાન / પ્લેસહોલ્ડર / ગેરહાજર, allowlistની બહાર રહે છે) `config/quality/i18n-translation-baseline.json` + slackથી વધુ ન હોવો જોઈએ             | હા (ફક્ત રિલીઝ મોડ) |

`fetch-depth: 0` જરૂરી છે — value-drift ગેટ `en.json`ની મર્જ બેઝ સામે તફાવત કરે છે.

**બે મોડ્સ (2026-11-13થી).** એક ફીચર PR `en.json` (અને
`bin/cli/locales/en.json`)માં કીઓ ઉમેરે અથવા ફરી લખે છે અને અન્ય કોઈ લોકેલને સ્પર્શતું નથી;
`check:pr-derived-paths` (`pr-test-policy` જોબ, `config/quality/derived-paths/translation.json`
પરિવાર) આવું કરનાર ફીચર PRને નિષ્ફળ બનાવે છે. અન્ય લોકેલો દરેક રિલીઝમાં એક વખત
`release:refresh-derived` દ્વારા પૂર્ણ થાય છે, જે
`scripts/i18n/sync-ui-keys.mjs`માં `syncUiKeys()`ને કૉલ કરે છે (ગુમ કીઓ ઉમેરે છે, કાઢી નાખેલી
કીઓ દૂર કરે છે, ફરી લખાયેલા અંગ્રેજીના અનુવાદોને `rewrittenSinceRef`થી ચિહ્નિત કરે છે, અનુવાદ કરે છે),
અથવા અનુવાદ તરંગ દ્વારા પૂર્ણ થાય છે. ગેટ્સ મોડને `scripts/check/lib/gateMode.mjs`માંથી વાંચે છે:
`pr` મોડમાં (ફીચર PRs, `merge_group`, `omni-queue/**`) ઉપરના રિલીઝ-મોડ ગેટ્સ
`SKIP reason=pr-mode` છાપે છે અને 0 સાથે બહાર નીકળે છે; `release` મોડમાં (રિલીઝ PR,
`main` પરના pushes, `workflow_dispatch`, સ્થાનિક runs) તે પહેલાંની જેમ કડક રહે છે, અને રિલીઝ PR પર
diff-aware ગેટ્સને `BASE_REF=origin/main` મળે છે, જેથી તેઓ આ ચક્રમાં ઉમેરાયેલી અથવા ફરી લખાયેલી
દરેક કીનું મૂલ્યાંકન કરે છે. `--mode=pr` સાથે સ્થાનિક રીતે ફીચર-PRનો નિર્ણય પૂર્વાવલોકિત કરો.

`pr` મોડમાં પણ લોકેલ કેટલૉગ્સ બદલતો PR (અનુવાદ તરંગ, રિલીઝ refresh,
અનુવાદ-માત્ર સુધારો) સ્કિપ થતો નથી: `check-key-completeness` મર્જ બેઝ પરના એ જ કેટલૉગ સામે
બદલાયેલા દરેક કેટલૉગનું મૂલ્યાંકન કરે છે (`scripts/i18n/lib/touched-catalogs.mjs`) અને નીચેની
સ્થિતિઓમાં નિષ્ફળ જાય છે: કેટલૉગે ગુમાવેલી કી, `en.json`માં ન હોય તેવી કી, વાસ્તવિક અનુવાદનું
`__MISSING__:` માર્કરમાં અથવા અંગ્રેજી લખાણમાં રૂપાંતર, અથવા PRએ ન સ્પર્શેલી અંગ્રેજી સ્ટ્રિંગના
પ્લેસહોલ્ડર્સ/ટૅગ્સને હવે ઇન્ટરપોલેટ ન કરતું મૂલ્ય. PRમાં નવો કેટલૉગ આખો `en.json` કી સેટ
ધરાવવો જોઈએ. PR જે કેટલૉગ્સને સ્પર્શે છે, તેમના માટે ratio અને CLI-parity ગેટ્સ જે જુએ તે આથી
આવરી લેવાય છે.

લોકેલ-parity યુનિટ ટેસ્ટ્સ (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` દ્વારા એ જ મોડ્સ અનુસરે છે:
`pr` મોડમાં તેઓ key-parity assertions સ્કિપ કરે છે અને મર્જ બેઝ પછી જેની અંગ્રેજી બદલાઈ છે તેવી
કીઓની placeholder parity release refresh માટે છોડી દે છે (જ્યારે યુનિટ-ટેસ્ટ જોબનું shallow
checkout તે વાંચી શકતું ન હોય ત્યારે દરેક કી). આ helper એ એકમાત્ર મંજૂર mode-conditional skip છે:
`check:test-masking` `.skip(` અને `{ skip: true }`ની ગણતરી કરે છે, પરંતુ તે પરત કરતું computed
`{ skip: "<reason>" }` ગણતું નથી, તેથી `tests/unit/locale-parity-mode.test.ts` તેનો ઉપયોગ કરી
શકતી ટેસ્ટ્સની યાદી નિશ્ચિત કરે છે — તેમાં એક ઉમેરો એ યાદીમાં સમીક્ષા કરાયેલ ફેરફાર હોવો જોઈએ.

#### `check-ui-value-drift` — જૂના અનુવાદ માટેનો ગેટ

અન્ય ગેટ્સ માળખાકીય રીતે જોઈ ન શકે તેવી એક i18n રિગ્રેશનને પકડે છે: અંગ્રેજી મૂલ્ય
ફરી લખાય છે અને અગાઉના અંગ્રેજી પરથી ઉતરી આવેલા અનુવાદો પાછળ રહી જાય છે, તેથી
બિન-અંગ્રેજી વપરાશકર્તાઓ વિશ્વાસપૂર્વક લખાયેલું, હવે ખોટું લખાણ વાંચતા રહે છે.

આ વાસ્તવમાં ડિપ્લૉય થયું હતું. Antigravity
લૉગિન helper આવ્યા ત્યારે `oauthModal.googleOAuthWarning` ફરી લખાયું (#5203); **43માંથી 39 લોકેલો**
ઑપરેટર્સને “આખું URL કૉપી કરીને નીચે પેસ્ટ કરો” કહેતા લખાણ સાથે જ રહ્યા — આ પ્રદાતા માટે
પૂર્ણ ન થઈ શકતી પ્રક્રિયા. #8463 સુધી તેની જાણ થઈ નહીં, કારણ કે:

- `sync-ui-keys` ફક્ત **ગેરહાજર** કીઓ માટે backfill કરે છે, **જૂની** કીઓ માટે ક્યારેય નહીં;
- `check-ui-keys-coverage` કીની _હાજરી_ ગણે છે, તેથી જૂનો અનુવાદ covered તરીકે ગણાય છે;
- `check-translation-drift` `docs/i18n/<locale>/**.md` દસ્તાવેજીકરણ મિરર્સને ટ્રૅક કરે છે —
  તે ક્યારેય `src/i18n/messages/*.json` વાંચતું નથી. તે `docs-sync-strict` જોબમાં ચાલે છે:
  PR પર સલાહરૂપ, push અને nightly પર કડક; અનુવાદ તરંગ મિરર્સને refresh કરે છે, ફીચર PRને નહીં.

**બેઝલાઇન-આધારિત નહીં, ડિફ-જાગૃત.** તે મર્જ બેઝ પરના `en.json` ની સરખામણી
વર્કિંગ ટ્રી સાથે કરે છે; જે કી માટે અંગ્રેજી મૂલ્ય બદલાયું હોય, તે દરેક લોકેલમાં હજુ
અસ્પર્શિત અનુવાદ હોય તો તે જૂનો છે. આ ઇરાદાપૂર્વક **પહેલેથી રહેલા ઋણને સ્થિર રાખે છે** — કોઈ જૂના અંગ્રેજી લખાણ પરથી લાંબા સમયથી રહેલો અનુવાદ આવ્યો છે કે નહીં તે ડિફ બતાવી શકતું નથી, તેથી ગેટ ફક્ત વર્તમાન ફેરફારને સ્પર્શતી બાબતોનું જ મૂલ્યાંકન કરે છે. વિકલ્પ (દરેક કી માટે હેશ બેઝલાઇન) માટે આશરે 600 KB ની જનરેટ કરેલી ફાઇલનો ખર્ચ થાય, જે હાલની સૌથી મોટી બેઝલાઇન કરતાં 3× છે અને દરેક i18n PR માં બદલાતી રહે.

તેને સંતોષવાની બે રીતો છે:

1. અસરગ્રસ્ત અનુવાદો અપડેટ કરો, અથવા
2. તેમને `__MISSING__:<new english>` પર સેટ કરો — ત્યારબાદ રનટાઇમ સુધારેલું અંગ્રેજી પીરસે છે
   (`src/i18n/request.ts::deepMergeFallback`, #7258) અને કી અનુવાદ માટે કતારમાં ઉમેરાય છે.

જો સ્ટ્રિંગનો **અર્થ** બદલાયો હોય, તો કીનું નામ બદલવાનું પસંદ કરો: નવી કી જૂનો અનુવાદ વારસામાં લઈ શકતી નથી. #8463 એ આ પેટર્નનો ઉપયોગ કર્યો હતો.

```bash
npm run i18n:check-value-drift          # કડક (CI જે ચલાવે છે)
npm run i18n:check-value-drift:warn     # ફક્ત રિપોર્ટ
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

જ્યારે બેઝ કૅટલોગ વાંચી શકાતો ન હોય ત્યારે `SKIP reason=base-unresolved` સાથે 0 એક્ઝિટ કરે છે (બેઝ રેફ વગરનું શેલો ક્લોન), અને `check-openapi-breaking` જેવું જ વર્તન કરે છે. ફક્ત રિલીઝ મોડ: ફીચર PR અંગ્રેજી લખાણ ફરીથી લખે છે અને ત્યાં અટકે છે; રિલીઝ રિફ્રેશ પાછળ રહી ગયેલા અનુવાદોને ચિહ્નિત કરે છે
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, એ જ `findStaleTranslations`).

### જોબ: `i18n`

સંપૂર્ણ i18n માન્યતા મેટ્રિક્સ (દરેક લોકેલ માટે એક જોબ). આખી જોબ સલાહરૂપ છે.

| સ્ક્રિપ્ટ                       | શું માન્ય કરે છે                 | અવરોધક                                             |
| ------------------------------- | -------------------------------- | -------------------------------------------------- |
| `validate_translation.py quick` | દરેક લોકેલ માટે અનુવાદની પૂર્ણતા | **સલાહરૂપ** (`continue-on-error: true` આખી જોબ પર) |

### જોબ: `pr-test-policy`

ફક્ત પુલ રિક્વેસ્ટ પર ચાલે છે.

| સ્ક્રિપ્ટ              | શું માન્ય કરે છે                                                                                                                       | અવરોધક |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, અથવા `bin/` માં પ્રોડક્શન કોડ બદલતા PR માં ટેસ્ટ સામેલ અથવા અપડેટ થયેલા હોવા જરૂરી છે (કઠોર નિયમ #8) | હા     |
| `check:test-masking`   | બદલાયેલી ટેસ્ટ ફાઇલો નેટ assert ગણતરી ઘટાડતી નથી અથવા `assert.ok(true)` ટૉટોલોજી ઉમેરતી નથી                                            | હા     |
| `check:pr-evidence`    | PR બોડીમાં ફેરફાર માટે ટેસ્ટ/VPS પુરાવાનો ઉલ્લેખ છે (PR ગદ્યમાં grep કરીને કઠોર નિયમ #18 ને મિકેનાઇઝ કરે છે — નાજુક, Backlog જુઓ)      | હા     |

### જોબ: `test-vitest`

`build` પછી ચાલે છે. નિષ્ફળતા પર મર્જ અટકાવે છે.

| સ્યુટ            | શું માન્ય કરે છે                                   | અવરોધક                                                                                                                          |
| ---------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP સર્વર (110 ટૂલ્સ), autoCombo, કૅશ — vitest રનર | હા                                                                                                                              |
| `test:vitest:ui` | UI કમ્પોનન્ટ ટેસ્ટ — vitest રનર                    | **અવરોધક** — પહેલેથી રહેલી નિષ્ફળતાઓને `vitest.config.ts` માં સ્પષ્ટપણે બહાર રાખવામાં આવી છે; નવી નિષ્ફળતાઓ જોબ નિષ્ફળ બનાવે છે |

### જોબ: `test-doc-pinned`

દસ્તાવેજો અથવા મેસેજ કૅટલોગ બદલતો કોડ ન ધરાવતા પુલ રિક્વેસ્ટ પર ચાલે છે
(`code != 'true'` અને `docs == 'true'` અથવા `i18n == 'true'`). નિષ્ફળતા પર મર્જ અટકાવે છે
(પ્રવેશ શરત `pr-without-code`, જે જોબની `if` ને અનુસરે છે).

આવો PR યુનિટ, Vitest અને ઇન્ટિગ્રેશન જોબ્સ છોડે છે, પરંતુ કેટલીક ટેસ્ટ દસ્તાવેજ અથવા
કૅટલોગને ફાઇલ તરીકે વાંચે છે (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 સુધી તે ફક્ત omni-queue બેચમાં ચાલતી હતી, જ્યાં
એક દસ્તાવેજ PR એ કોઈ એકને તોડી નાખે તો આખો બેચ લાલ થઈ જતો હતો.

| સ્ક્રિપ્ટ                                     | શું કરે છે                                                                                                                                    |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | બદલાયેલા દસ્તાવેજ અથવા કૅટલોગનું નામ લેતી, અથવા તેને ધરાવતા ડિરેક્ટરીનું નામ લેતી ટ્રૅક કરેલી ટેસ્ટ ફાઇલોની યાદી આપે છે                       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json` માંથી વાંચેલા `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` અને `test:vitest:ui` ના કમાન્ડ્સ વડે તે યાદી ચલાવે છે |

બદલાયેલી ફાઇલો પુલ રિક્વેસ્ટના મર્જ કમિટમાંથી વાંચવામાં આવે છે, મર્જ સામેના પ્રથમ પેરન્ટથી
(`git diff --name-only --no-renames HEAD^1 HEAD`): બેઝ ટિપની ઉપર PR શું બદલે છે તે, રિનેમની
બંને પાથ સાથે. જોબ કોઈ ઇવેન્ટ SHA નું નામ લેતી નથી અને કંઈ fetch કરતી નથી, તેમજ ચેકઆઉટ
બે-પેરન્ટ મર્જ ન હોય તો નિષ્ફળ જાય છે.

ટેસ્ટ ફાઇલનું નામ પાથ લિટરલ દ્વારા, ઇમ્પોર્ટ દ્વારા (સાપેક્ષ રીતે, અથવા `@/` અને
`@omniroute/open-sse/` એલિયાસ દ્વારા), અથવા ઇન્ટરપોલેશનવાળા ટેમ્પલેટ દ્વારા લે છે, જેમાં
સ્ટેટિક ડિરેક્ટરી ગણાય છે (`docs/i18n/${locale}/...` `docs/i18n` નું નામ આપે છે). હેલ્પર્સનું
એક સ્તર અનુસરવામાં આવે છે: `tests/` અથવા `scripts/` હેઠળનું નૉન-ટેસ્ટ મોડ્યુલ જે બદલાયેલી
ફાઇલનું નામ લે છે, તેમાંથી ઇમ્પોર્ટ કરતી અથવા તેનો પાથ નામતી દરેક ટેસ્ટને પિન કરે છે.
પસંદગી ટેસ્ટ ચલાવવાની તરફેણમાં ભૂલ કરે છે. આ જોબની કોઈ સ્યુટ એકત્રિત ન કરતી ફાઇલ
(e2e સ્પેક, સબ-પેકેજની ટેસ્ટ) જોબ સારાંશમાં સૂચિબદ્ધ થાય છે અને ચલાવવામાં આવતી નથી.

ખાલી પસંદગી કોઈપણ ઇન્સ્ટોલેશન પહેલાં જ કાર્ય સમાપ્ત કરે છે. diff માં કોડ સાથે કાર્ય સ્કિપ થાય છે: unit, Vitest અને integration કાર્યો દરેક ટેસ્ટ ચલાવે છે.

પસંદગી હજુ પણ જે જોઈ શકતી નથી, અને તેથી જે હજુ પણ માત્ર બેચમાં ચાલે છે:

- બે અથવા વધુ સહાયક મોડ્યુલો દ્વારા પહોંચવામાં આવતો દસ્તાવેજ (સહાયકનો સહાયક);
- ટેસ્ટ દ્વારા સ્પૉન કરવામાં આવેલી સ્ક્રિપ્ટ દ્વારા વાંચવામાં આવતો દસ્તાવેજ, જ્યારે સ્ક્રિપ્ટનો પાથ literal તરીકે નામિત ન હોય, અથવા ટેસ્ટ દ્વારા આયાત કરવામાં આવતા `src/` અથવા `open-sse/` હેઠળના મોડ્યુલ દ્વારા વાંચવામાં આવતો દસ્તાવેજ.

### રાત્રિકાલીન વર્કફ્લો (નિર્ધારિત, સલાહરૂપ)

આ ક્રોન શેડ્યૂલ (અને `workflow_dispatch`) પર ચાલે છે, PR પર ક્યારેય નહીં. બધા સલાહરૂપ છે.

| વર્કફ્લો               | માન્ય કરે છે                                                                                                                                                 | અવરોધક      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `nightly-property`     | રેન્ડમ seed + ઊંચી run count સાથેના fast-check property tests                                                                                                | **સલાહરૂપ** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                        | **સલાહરૂપ** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (provider secret વિના સ્કિપ થાય છે)                                                                    | **સલાહરૂપ** |
| `nightly-schemathesis` | લાઇવ OmniRoute વિરુદ્ધ OpenAPI contract fuzzing (schemathesis), જેમાં `docs/openapi.yaml` વપરાય છે — spec violations / unhandled 500s દેખાડે છે (Fase 8 B.4) | **સલાહરૂપ** |
| `nightly-mutation`     | fast unit lane પર Stryker mutation-testing score — બચી ગયેલા mutants નબળા asserts દેખાડે છે                                                                  | **સલાહરૂપ** |
| `nightly-compat`       | સમર્થિત `engines.node` રેન્જમાં Node engine compatibility matrix                                                                                             | **સલાહરૂપ** |

પરફોર્મન્સ બેઝલાઇન (heap, TTFB, build time) રેકોર્ડ કરવામાં આવે છે, તેના આધારે gate કરવામાં આવતું નથી: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) જુઓ (`npm run perf:lts-baseline`).

---

## વેગ તબક્કો (2026-08-30 → v4.0 LTS): દરેક આધારરેખા 20% દ્વારા ઢીલી

માલિકનો નિર્ણય (2026-08-30): v4.0 મોડ્યુલરાઇઝેશન સુધી, શિપિંગ સ્પીડ ડેટ લાઇનને પકડી રાખવા કરતાં વધુ મહત્વ ધરાવે છે. દરેક** સંખ્યાત્મક** એક ઓડિટેબલ પાસમાં રેચેટ બેઝલાઇન 20% દ્વારા ઢીલી કરવામાં આવી હતી, અને તબક્કો `config/quality/quality-baseline.json` માં જાહેર કરવામાં આવ્યો છે:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| શું બદલાયું                                                                                                                                                                           | જ્યાં                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — લોઅર-ઇઝ-બેટર કાઉન્ટ્સ × 1.2, ઉચ્ચ-છે-વધુ સારી ટકાવારી ÷ 1.2 (કવરેજ ફ્લોર 60 રાખવામાં આવ્યો, `eslintErrors` સ્ટે 0, `eslintWarnings` 0 → 20% સ્થિર સપ્રેસન કાઉન્ટ) | `quality-baseline.json` (`_relax_velocity_2026_08_30` નોંધ દરેક પછી → પહેલાં યાદી આપે છે)              |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                      | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, દરેક `frozen[*]` / `testFrozen[*]` લાઇન કેપ × 1.2                                                                                                                   | `file-size-baseline.json`                                                                              |
| પ્રતિ-ફાઇલ / પ્રતિ-TS-કોડની ગણતરી × 1.2                                                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                   | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` સલાહકાર બને છે જ્યારે `_policy.requireTighten === false`                                                                                                          | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| રાત્રિના `bank-ratchet-shrinks` વિરામ (તે માપેલા સંકોચનને બેંક કરશે અને હેડરૂમને પૂર્વવત્ કરશે)                                                                                       | `.github/workflows/nightly-release-green.yml`                                                          |

મંજૂર સૂચિઓ (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) છે** નથી** બજેટ અને સ્પર્શ કરવામાં આવ્યો ન હતો. Pass/fail પોલિસી ગેટ્સ (રહસ્યો, SQL નિયમો, docs/env કોન્ટ્રાક્ટ, i18n પેરિટી, યુનિટ ટેસ્ટ) યથાવત છે — એ રેડ ટેસ્ટ હજુ પણ રેડ ટેસ્ટ છે.

**ટૂલિંગ**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ધ વન-શોટ છૂટછાટ (`scripts/quality/relax-baselines.mjs`); એક જ નોંધ સાથે બે વાર ચલાવવાનો ઇનકાર કરે છે.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — દરેક આંકડાકીય ગેટને CI જે રીતે માપે છે અને બાકીના હેડરૂમ પ્રતિ ગેટ (`scripts/quality/baseline-headroom.mjs`) છાપે છે. રાત્રિનું `baseline-headroom` જોબ વર્કફ્લો રન સારાંશમાં કોષ્ટક પ્રકાશિત કરે છે અને તેના JSON/Markdown રિપોર્ટને `baseline-headroom-<run_id>` તરીકે અપલોડ કરે છે, જે 90 દિવસ માટે જાળવી રાખવામાં આવે છે. ચેતવણી અને નિર્ણાયક પંક્તિઓ તેમની કેપના 10% ની અંદર અથવા તેની ઉપર પહેલાથી જ દરવાજાને ઓળખે છે. આ અહેવાલોની સમીક્ષા કરો જે બજેટના વપરાશ માટે પ્રારંભિક ચેતવણી તરીકે છે; વાંધાજનક ગેટની `_rebaseline_*` નોંધોની તપાસ કરો. નોકરી લાંબા સમય સુધી કાયમી સમસ્યા બનાવે છે અથવા અપડેટ કરતી નથી; #12149 અગાઉના અહેવાલ ઇતિહાસને સાચવે છે.

**2026-08-30 થી નવો-કોડ મોડ (ક્લીન-એઝ-યુ-કોડ) —, ફક્ત PR ફાસ્ટ-પાથ**

`pull_request` ઇવેન્ટ્સ પર `quality.yml` `--base-ref <PR base SHA>` ને `check:file-size`, `check:complexity-ratchets` અને `check:dead-code` માં પસાર કરે છે. `check:complexity-ratchets` અને `check:dead-code` માટે ગેટ HEAD મર્જ-બેઝ સાથે સરખાવે છે** PR જે ફાઈલોને સ્પર્શ કરે છે તે માટે પ્રતિબંધિત છે** (`scripts/check/newCodeMode.mjs`: મર્જ-બેઝ એક ફેંકી દેનારી `git worktree` માં સાકાર થાય છે, ESLint/knip ત્યાં ચાલે છે અને HEAD પર, પ્રતિ-ફાઇલ ગણતરીઓ અલગ પડે છે):

- **અવરોધિત** — ધ PR એ બદલાયેલ ફાઇલોમાં cyclomatic/cognitive ઉલ્લંઘન અથવા મૃત નિકાસ ઉમેર્યા છે (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` લોગમાં);
- **સલાહકાર** — વૈશ્વિક કુલ વિ. સ્થિર આધારરેખા. વારસાગત ડ્રિફ્ટ ક્યારેય નિર્દોષ PR ને લાલ કરતું નથી; રીલીઝ સમાધાન સમયે ડ્રિફ્ટ ફરીથી સ્થિર થાય છે અને હેડરૂમ જોબ દ્વારા જોવામાં આવે છે.

`check:file-size` તેની પોતાની શરતો પર આધાર રેફનો ઉપયોગ કરે છે (`scripts/check/check-file-size.mjs`, #8522): તે વૃક્ષમાંના દરેક સ્ત્રોત અને પરીક્ષણ ફાઇલને તપાસે છે, `git show` સાથે PR બેઝ પર દરેકની લાઇનની ગણતરી વાંચે છે, અને ફાઇલ ત્યારે જ નિષ્ફળ જાય છે જ્યારે તે તેની બેઝલાઇન સીલિંગ (`frozen` / `testFrozen`/ `cap` / `testCap` ) માટે બેઝ લાઇનની બહાર વધે છે. કદ એક ફાઇલ જે પહેલાથી જ આધાર પર વહી ગઈ છે તેથી નિર્દોષ PR ક્યારેય લાલ કરતી નથી.

`check:boundary:ratchet` તેના સિંગલ નંબર પર સમાન નિયમ લાગુ કરે છે (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR ઇવેન્ટ્સ પર `quality.yml` ફાસ્ટ-ગેટ્સ અને `ci.yml` લિન્ટ જોબ બંને PR બેઝ SHA પાસ કરે છે, બેઝ કમિટને `git archive` નિકાસમાંથી માપવામાં આવે છે, અને PR ત્યારે જ નિષ્ફળ જાય છે જ્યારે તેની `open-sse → src` એજ કાઉન્ટ મોટા `metrics.boundaryOpenSseToSrc` ગણતરી કરતા વધી જાય છે. ટોચમર્યાદા ઉપર બેઝ ડ્રિફ્ટની જાણ કરવામાં આવે છે (`base drift herdado`) પરંતુ તે ક્યારેય નિર્દોષ PR ને લાલ કરતું નથી; push → મુખ્ય સંપૂર્ણ ટોચમર્યાદા રાખે છે, અને એક વણઉકેલાયેલ આધાર SHA ચેતવણી સાથે તેની પાસે પાછો આવે છે. સાપેક્ષ નિષ્ફળતા પર, ગેટ ચુકાદા પહેલા `[boundary] new edge: <from> → <to>` તરીકે બેઝમાંથી ગેરહાજર હોય તેવા દસ આયાત કિનારીઓની યાદી આપે છે અને તે કેટલા અવગણવામાં આવ્યા છે તેની જાણ કરે છે. GitHub ક્રિયાઓમાં, દરેક સૂચિબદ્ધ ધાર ભૂલની ટીકા પણ ઉત્પન્ન કરે છે, જ્યારે તેનો પાથ 200-અક્ષર પ્રદર્શન મર્યાદામાં બંધબેસે છે અને તેમાં કોઈ લેગસી `##[` વર્કફ્લો-કમાન્ડ માર્કર નથી હોતું ત્યારે આયાત કરતી ફાઇલ સાથે લિંક થાય છે.

એક સર્વશ્રેષ્ઠ-કતાર ઉમેદવાર ( `omni-queue/**` પર દબાણ, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) જુઓ) પુલ વિનંતી જેવી જ સારવાર મેળવે છે: બંને વર્કફ્લો ઉમેદવાર આધાર (`needs.changes.outputs.candidateBase`) ને `--base-ref` તરીકે પાસ કરે છે, અને `check:ts7-diagnostics-ratchet` તેની સામે પણ ચાલે છે. બે નવા-કોડ ગેટ માટે સરખામણીનો આધાર એ છે કે SHA પોતે, ટોચના મર્જ કમિટના પ્રથમ પેરેન્ટ નથી, તેથી બેચની દરેક પુલ વિનંતીનો નિર્ણય કરવામાં આવે છે.

`workflow_dispatch` રન, રીલીઝ-ગ્રીન સ્વીપ અને નાઇટલી હેડરૂમ જોબ પાસે PR બેઝ નથી અને સંપૂર્ણ (વૈશ્વિક) સરખામણી રાખે છે. કવરેજ, ડુપ્લિકેશન અને ટાઈપ-કવરેજ અત્યારે વૈશ્વિક રહે છે (તેમના સાધનો સસ્તામાં પ્રતિ-ફાઈલ તફાવત પેદા કરતા નથી) સમાન સારવાર માટે — ઉમેદવારો.

**v4.0 પર તબક્કો બંધ કરી રહ્યા છીએ (LTS = પહેલા કરતાં વધુ કડક, "પાછા સામાન્ય પર" નહીં)**

1. શુદ્ધ `release/v4.0.0` ટિપ પર: રેકોર્ડ માટે `npm run quality:headroom --json`, પછી `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, દરેક ટાઇપચેક ગેટની `--update` — દરેક બેઝલાઇન માપેલા મૂલ્ય સુધી જાય છે.
2. `quality-baseline.json` માંથી `_policy` કાઢી નાખો ( `--require-tighten` ફરીથી શસ્ત્રો અને રાત્રિ બેંકિંગ ), `check-openapi-coverage.mjs` માં `THRESHOLD = 36` (અથવા ઉચ્ચતર) પુનઃસ્થાપિત કરો.
3. જ્યાં મોડ્યુલરાઈઝેશન ચૂકવવામાં આવ્યું છે તે માપન કરતાં વધુ કડક કરો: ફાઈલ-સાઈઝ `cap` પાછું 1000 (અથવા 800), કવરેજ ફ્લોર + 5, મોડ્યુલરાઈઝ્ડ પેકેજો માટે ડેડ એક્સપોર્ટ્સ 0.

## રેચેટ બેઝલાઇન (`quality-baseline.json`)

રેચેટ એન્જિન (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` વાંચે છે
અને તેની તુલના તાજા એકત્રિત કરાયેલા `quality-metrics.json` સાથે કરે છે. કોઈપણ મેટ્રિક તેના
એપ્સિલોનથી વધુ ખરાબ થાય તો બિલ્ડ નિષ્ફળ જાય છે. `ci.yml` માં એન્જિન બેઝલાઇનના
અસંબંધિત બે ભાગો પર બે વાર ચાલે છે: `test-coverage` માં `--only coverage.` અને
`quality-gate` માં `--except coverage.` (જુઓ
[કવરેજ રેચેટ `test-coverage` માં ચાલે છે](#the-coverage-ratchet-runs-in-test-coverage)).

હાલમાં ટ્રૅક કરવામાં આવતા મેટ્રિક્સ:

| મેટ્રિક               | દિશા   | અર્થ                                |
| --------------------- | ------ | ----------------------------------- |
| `eslintWarnings`      | `down` | ESLint ચેતવણીઓની સંખ્યા વધવી ન જોઈએ |
| `coverage.statements` | `up`   | સ્ટેટમેન્ટ કવરેજ ઘટવું ન જોઈએ       |
| `coverage.lines`      | `up`   | લાઇન કવરેજ ઘટવું ન જોઈએ             |
| `coverage.functions`  | `up`   | ફંક્શન કવરેજ ઘટવું ન જોઈએ           |
| `coverage.branches`   | `up`   | બ્રાન્ચ કવરેજ ઘટવું ન જોઈએ          |

વાસ્તવિક સુધારા પછી બેઝલાઇન અપડેટ કરવા માટે:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` ફ્લેગ વર્તમાન માપેલા મૂલ્યોને `quality-baseline.json` માં લખે છે.
સુધારાને બેઝલાઇનમાં નોંધવું એ રિલીઝ/નાઇટલી કાર્ય છે, ફીચર PRનું કાર્ય નથી:
`--require-tighten` (તબક્કો 6A.5) રિલીઝ મોડમાં (push, schedule, રિલીઝ PR,
લોકલ રન) જ બેઝલાઇનમાં નોંધાયા ન હોય એવા સુધારાને નિષ્ફળ બનાવે છે. ફીચર PRમાં (`pr` ગેટ
મોડ) તે સુધારાને માહિતી તરીકે દર્શાવે છે અને પાસ થાય છે; રિગ્રેશન બંને મોડમાં નિષ્ફળ જાય છે.
વેગ તબક્કા દરમિયાન તે દરેક જગ્યાએ માત્ર સલાહરૂપ છે
(`_policy.requireTighten: false`). જુઓ
[રિલીઝ વખતે લખાતી જનરેટેડ ફાઇલો અને ડિરાઇવ્ડ બેઝલાઇન્સ](#generated-files-and-derived-baselines-written-at-release).

### CodeQL રેચેટ: રિફ્રેશ કેડન્સ અને મેન્યુઅલ ટ્રિગર

**ક્ષેત્ર.** પુલ રિક્વેસ્ટ પર (`ci.yml` → `quality-gate` અને
`quality.yml` → `lint-guard` માં `CODEQL_RATCHET_SCOPE: auto`) ગેટ PR શું ઉમેરે છે તેનો
નિર્ણય કરે છે: PRના પોતાના વિશ્લેષણના ખુલ્લા CodeQL એલર્ટ્સ
(`refs/pull/N/head`, હેડ કમિટ પર), જેમના એલર્ટ નંબર બેઝ બ્રાન્ચ પર ખુલ્લા નથી. PR ઓછામાં
ઓછું એક એલર્ટ ઉમેરે અને બેઝ કાઉન્ટ વત્તા ઉમેરાયેલા એલર્ટ્સ `metrics.codeqlAlerts.value`
પસાર કરે ત્યારે જ તે નિષ્ફળ જાય છે. તે હેડના વિશ્લેષણ માટે
`CODEQL_RATCHET_WAIT_SECONDS` (બંને વર્કફ્લોમાં 900; `--wait` તેને પ્રાધાન્ય આપે છે) સુધી
રાહ જુએ છે અને દર 60 સેકન્ડે પોલ કરે છે. 5xx ને એક વાર ફરી પ્રયાસ કરવામાં આવે છે. કોઈ
વિશ્લેષણ ન મળે અથવા બીજી API ભૂલ થાય તો તે નીચેના રિલીઝ સ્કોપ પર પાછું ફરે છે અને
લોગમાં તે જણાવે છે. જ્યારે બેઝ પહેલેથી જ મર્યાદા કરતાં ઉપર હોય, ત્યારે PR સ્કોપ PR ચેક પર
`::warning` ઍનોટેશન ("release over the CodeQL ceiling: N > M") દર્શાવે છે, પરંતુ PRને
નિષ્ફળ બનાવતો નથી. સ્થાનિક રીતે PRનો નિર્ણય ફરી મેળવવા માટે
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` ચલાવો.

**રિલીઝ સ્કોપ ક્યાં અટકાવે છે.** રિલીઝ સ્કોપ ડિફૉલ્ટ બ્રાન્ચના ખુલ્લા એલર્ટ્સની ગણતરી
મર્યાદા સામે કરે છે. તે માત્ર `main` પરના pushesને અટકાવે છે: `ci.yml` અને `quality.yml`
માત્ર `main` અને `omni-queue/**` માટે push પર ચાલે છે, omni-queue ઉમેદવાર પરનું પગલું
`continue-on-error` છે, અને Release-Green તેને DRIFT આઇટમ તરીકે નોંધે છે, જે ક્યારેય
base-red ખોલતી નથી. તેથી `main` પહેલાં, મર્યાદા કરતાં ઉપરની રિલીઝ કંઈ અટકાવતી નથી:
5ના બેઝમાં એક-એક એલર્ટ ઉમેરતા બે PR બંને પાસ થાય છે અને રિલીઝ કોઈ red check વિના 7 સુધી
પહોંચે છે; પછીના PR પર માત્ર `::warning` આવે છે. વૈકલ્પિક
`validate-release-green.mjs --codeql-hard` (ડિફૉલ્ટ રૂપે બંધ; માલિકનો નિર્ણય) મર્યાદા
કરતાં ઉપરની માપેલી સંખ્યાને HARD બનાવે છે, જેથી merges અટકાવતી base-red issue ખૂલે.
સ્કિપ કરાયેલ માપન DRIFT જ રહે છે. તેને `nightly-release-green.yml` માં ચાલુ કરવા માટે
વૅલિડેશન પગલા પર `security-events: read` અને `GH_TOKEN` પણ જરૂરી છે. તે વિના રેચેટ
સ્કિપ થાય છે અને આઇટમમાં "not measured" નોંધાય છે.

રિલીઝ સ્કોપ **દરેક PR પ્રમાણે નહીં, પરંતુ શેડ્યૂલ પર રિફ્રેશ થતી રેપોઝિટરી સ્થિતિ વાંચે છે.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` અહેવાલ આપે છે
`state: configured`, `schedule: weekly`: આ GitHubનું default-setup સ્કેન છે, દરેક pushનું
વિશ્લેષણ નહીં. પરિણામે, એલર્ટ્સ **FIX** કરતો PR મર્જ થયા પછી રિલીઝ સ્કોપ આગામી શેડ્યૂલ્ડ
સ્કેન ચાલે ત્યાં સુધી જૂની, વધુ ઊંચી સંખ્યા વાંચતો રહે છે. ખુલ્લા PRનું મૂલ્યાંકન PR સ્કોપમાં
થાય છે, તેથી જૂની રિલીઝ સંખ્યા હવે તેમને red કરતી નથી.

**મેન્યુઅલ રિફ્રેશ**: `gh workflow run codeql.yml --ref release/vX.Y.Z` વિશ્લેષણ ફરી ચલાવે છે
અને થોડી જ મિનિટોમાં એલર્ટ્સ ફરી પ્રકાશિત કરે છે. પહેલાં `.github/workflows/codeql.yml`
વાંચો — તેના હેડરમાં સમજાવવામાં આવ્યું છે કે તે માત્ર **`workflow_dispatch`-only** છે,
કારણ કે તે **GitHubના "default setup" સાથે સંઘર્ષ કરે છે**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` ટ્રિગર્સ પુનઃસ્થાપિત કરવા પહેલાં **માલિકની કાર્યવાહી જરૂરી છે**: Settings → Code security →
CodeQL: Default → Advanced. તે સ્વિચ કર્યા વિના `schedule:` ટ્રિગર ઉમેરશો નહીં — તે
માત્ર નિષ્ફળ રન બનાવશે.

**સંખ્યા ઘટ્યા પછી બેઝલાઇન કડક બનાવો** — `node scripts/check/check-codeql-ratchet.mjs
--update` નવી માપેલી સંખ્યા `quality-baseline.json` →
`metrics.codeqlAlerts.value` માં લખે છે, જેથી રેચેટ જૂની મર્યાદા સુધી ફરી વધતા રિગ્રેશનને
ચૂપચાપ મંજૂરી ન આપે. કાર્યરત ઉદાહરણ (2026-09-02/03): PR #12502 એ 7 વાસ્તવિક એલર્ટ્સ
ઠીક કર્યા (13 → 6 માપેલા ખુલ્લા); PR #12530 એ સ્થિર બેઝલાઇનને મેળ ખાતી બનાવવા માટે
11 → 6 સુધી કડક કરી; ત્યારબાદ બાકીના 6ને દરેક એલર્ટ માટેના કારણ સાથે dismiss કરીને 0
ખુલ્લા સુધી લાવવામાં આવ્યા.

**Dismissals ઓપરેટરનો નિર્ણય છે (Hard Rule #14)** — dismissal ટિપ્પણીમાં તકનીકી કારણ
નોંધ્યા વિના ક્યારેય CodeQL એલર્ટ dismiss કરશો નહીં: અપસ્ટ્રીમ-પ્રોટોકોલની આવશ્યકતા માટે
`won't fix`, ટેસ્ટ ફિક્સ્ચર માટે `used in tests`, CodeQL જોઈ ન શકે એવા સેનિટાઇઝર માટે
`false positive` (પૂર્વદૃષ્ટાંત: `docs/security/ERROR_SANITIZATION.md`).

---

## પરીક્ષણ પુનઃપ્રયાસ નીતિ (WS5.4, v3.8.49)

પુનઃપ્રયાસ દરેક રનર માટે અલગ છે, ક્યારેય વૈશ્વિક blanket તરીકે નહીં — blanket પુનઃપ્રયાસ વાસ્તવિક રિગ્રેશનને
અદૃશ્ય flakesમાં ફેરવી દે છે:

| રનર              | નીતિ                                                                                                                           | કારણ                                                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CIમાં જ `retries: 2`, સાથે `trace: on-first-retry`                                                                             | બ્રાઉઝર/નેટવર્કનો સમય ખરેખર nondeterministic છે; trace સાથેનો કોઈપણ પુનઃપ્રયાસ flakeને નિદાન કરી શકાય તેવી artifactમાં ફેરવે છે |
| Vitest           | કોઈ વૈશ્વિક પુનઃપ્રયાસ નહીં. સાબિત રીતે flaky પરીક્ષણને સ્પષ્ટ પ્રતિ-પરીક્ષણ પુનઃપ્રયાસ મળે (diffમાં દેખાય, PRમાં સમીક્ષા થાય) | quarantine યાદી રિપોઝિટરીમાં જળવાઈ રહે છે, ક્યારેય અસ્પષ્ટ નહીં                                                                 |
| node:test (unit) | ક્યારેય પુનઃપ્રયાસ નહીં                                                                                                        | flaky unit પરીક્ષણ એ પરીક્ષણમાં જ bug છે — તેને ઠીક કરો, ફરીથી ચલાવશો નહીં                                                      |

flake telemetry ઉપલબ્ધ થયા પછીના લક્ષ્ય SLOs (WS5.2/5.3): પ્રતિ પરીક્ષણ <1% flake દર
("હમણાં જ ઠીક કરો" થ્રેશોલ્ડ), પ્રતિ pipeline ≥95% pass દર. ઉદ્યોગના સંદર્ભ મૂલ્યો —
આપણા પોતાના માપદંડો સામે ફરીથી માપાંકન કરો.

## રિલીઝ-સ્તરનું રૅચેટ ડ્રિફ્ટ (WS5.5, v3.8.49)

જ્યારે કોઈ રૅચેટ (ફાઇલ-કદ, જટિલતા, eslint ચેતવણીઓ) શુદ્ધ રિલીઝ
ટિપ પર રિગ્રેસ થાય — એટલે કે, મર્જોના સંયોજને તેમાં રિગ્રેશન કર્યું હોય અને કોઈ એક PR પોતાની
બ્રાન્ચ પર સ્વતંત્ર રીતે રિગ્રેશન પુનઃઉત્પન્ન ન કરતો હોય — ત્યારે તેને સુધારવાની જવાબદારી
**રિલીઝ કૅપ્ટનની છે, એક વખત, રિલીઝ બ્રાન્ચ પર**: એક્સ્ટ્રેક્શન/રિફેક્ટરને પ્રાધાન્ય આપો;
માત્ર દસ્તાવેજીકૃત વાજબીપણાની એન્ટ્રી સાથે જ રિબેઝલાઇન કરો. સંયોજનથી થતા ડ્રિફ્ટને ક્યારેય
યોગદાનકર્તાના PR પર ન ધકેલો અને પ્રતિ-PR રિબેઝલાઇન ક્યારેય ન કરો (તે વાસ્તવિક રિગ્રેશન્સ છુપાવે છે).
પહેલા ભેદ પારખો: તમારા PRને કારણ માનતા પહેલાં પ્રોબ worktreeમાં શુદ્ધ ટિપ સામેની
લાલ સ્થિતિ પુનઃઉત્પન્ન કરો.

## જનરેટેડ ફાઇલો અને ડેરાઇવ્ડ બેઝલાઇન્સ (રિલીઝ સમયે લખાય છે)

યોજના 2026-11-13 ("ડેરાઇવ્ડ સંખ્યાઓ અને લખાણોનું નિરાકરણ માત્ર રિલીઝ સમયે"): એક ફીચર PR
**સ્રોત** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, સ્કિલ કૅટલૉગ, ફ્રી-ટિયર કૅટલૉગ, નવી e2e સ્પેક — માં ફેરફાર કરે છે. તે આ સ્રોતમાંથી ગણતરી કરાયેલી ફાઇલોને ફરી જનરેટ કરતું નથી અને બેઝલાઇનમાં માપેલો સુધારો પણ દાખલ કરતું નથી. આ ફાઇલો એક જ વાર, રિલીઝ રિફ્રેશ (`release:refresh-derived`) અથવા રાત્રિકાળીન રિફ્રેશ PR દ્વારા ફરી લખાય છે. આ પહેલાં, દરેક સાથી PR પોતાની ફરી જનરેટ કરેલી નકલ સાથે આવતું અને આગામી મર્જ સાથે સંઘર્ષ કરતું (2026-11-13: ખુલ્લા 321 PRમાંથી 30 PR એ `PROVIDER_REFERENCE.md` ફરી લખ્યું, 26–28 PR એ README આકૃતિઓ ફરી લખી).

**ગાર્ડ.** `check:pr-derived-paths` (`pr-test-policy` જૉબ) એવી ફીચર PR નિષ્ફળ બનાવે છે જે
`config/quality/derived-paths/` માંના કોઈ પરિવારની ફાઇલને સ્પર્શે છે:

| પરિવાર      | ફાઇલો                                                                                                                                                                                                                                              | ફરી લખનાર                                                                                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; બાર જનરેટેડ README SVGs; `skills/*/references/**`; કસ્ટમ બ્લૉક ધરાવતી ન હોય તેવી `SKILL.md` ફાઇલો | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (રાત્રિકાળીન), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                         |

રાઇટર્સ (`release/v*`, `chore/derived-*`, અને બેઝલાઇન્સ માટે `chore/bank-ratchet-*`) મુક્તિ ધરાવે છે; તેવી જ રીતે એવી PR પણ મુક્તિ ધરાવે છે જે માત્ર એક પરિવાર ઉપરાંત તેના સાથીઓમાં ફેરફાર કરે છે (`generated` માટે: જનરેટર સ્ક્રિપ્ટ્સ, તેમની ટેસ્ટ્સ, એજન્ટ-સ્કિલ ઇનપુટ્સ — `src/shared/constants/agentSkills.ts`, હાથથી લખાયેલા `skills/**` દસ્તાવેજો, `docs/openapi.yaml` — અને `changelog.d/**`), જેમ કે ફરી જનરેટ કરેલી SVG સાથેનો હીરો લેઆઉટ ફેરફાર, અથવા એવી સ્કિલનો સુધારો જે ફરી જનરેટ કરેલી `SKILL.md` ફાઇલો વાંચતી ટેસ્ટ ધરાવે છે. હાથથી લખાયેલો `<!-- skill:custom-start -->` બ્લૉક ધરાવતી `SKILL.md` પરિવારનો ભાગ નથી: તેનો કસ્ટમ બ્લૉક ફીચરની બાજુમાં સંપાદનયોગ્ય રહે છે.

ઓર્ફન ક્લીનઅપનું પણ પરિવારો દ્વારા મૂલ્યાંકન થતું નથી: જ્યારે મર્જ બેઝમાં તે મિરર હાજર હોય અને PRના હેડમાં `<doc>` હવે અસ્તિત્વમાં ન હોય, ત્યારે PR `docs/i18n/<locale>/<doc>` કાઢી શકે છે, અને આવા દસ્તાવેજોને `sources`માંથી દૂર કરવા માટે જ `.i18n-state.json` સંપાદિત કરી શકે છે. ગાર્ડ આ ફાઇલોને `orphan-cleanup` હેઠળ સૂચિબદ્ધ કરે છે. જે દસ્તાવેજ હજી અસ્તિત્વમાં હોય તેનું મિરર કાઢવું ઉલ્લંઘન જ રહે છે: અન્ય કોઈ પાઇપલાઇન આ સ્થિતિને ટ્રૅક કરતી નથી, અને `llm.txt` તથા `CHANGELOG.md` મિરર્સના પોતાના રાઇટર્સ છે.

**દરેક ગેટ મોડ મુજબની ચેક્સ** (`scripts/check/lib/gateMode.mjs`; સહાયક
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                          | `pr` (feature PR, queue batch)                                                                                                                                                                                                          |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | દરેક skill જનરેટરના આઉટપુટ સમાન હોવી આવશ્યક છે                                         | PR જેની જનરેટ થયેલી ટેક્સ્ટ (custom blockની બહાર) અથવા `references/`માં ફેરફાર કરે છે માત્ર તે skills; અન્યથા `SKIP reason=pr-mode`                                                                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | દરેક SVG તેના જનરેટર સમાન હોવું આવશ્યક છે; દરેક spec માટે timings entry હોવી આવશ્યક છે | PR જે artifactsમાં ફેરફાર કરે છે માત્ર તે; બાકીના માટે `SKIP reason=pr-mode`; diff base ન હોય → દરેક artifactનું મૂલ્યાંકન (fail-closed)                                                                                                |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | દરેક SVG                                                                               | base resolve થાય ત્યારે PR જે SVGમાં ફેરફાર કરે છે માત્ર તે; `test-unit`ના shallow PR checkoutમાં base નથી, તેથી ત્યાં test `SKIP reason=base-unresolved` સાથે skip થાય છે અને `check:generated-artifacts` સરખામણીની જવાબદારી સંભાળે છે |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | દરેક spec માટે entry હોવી આવશ્યક છે                                                    | SVG tests જેવો જ નિયમ (નવો spec median weight સાથે ચાલે છે)                                                                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                               | bank ન કરેલો સુધારો નિષ્ફળ જાય છે (`_policy` સિવાય)                                    | સુધારો report થાય છે, ક્યારેય નિષ્ફળતા નથી; regression હજુ પણ નિષ્ફળ જાય છે                                                                                                                                                             |

Release mode આ checksના split પહેલાંના verdicts, exit codes અને messages જાળવી રાખે છે; વધુમાં વધુ
એક line ઉમેરાય છે, જેમાં resolved modeનું નામ હોય છે (`[agent-skills-sync] mode=release (auto: local run)`).
Tests node:testના `{ skip: releaseOnlyUnlessTouched(...) }` option દ્વારા skip થાય છે, જેને
`check:test-masking` report-only blockમાં સૂચિબદ્ધ કરે છે (તે `.skip(` કે `{ skip: true }` નથી, તેથી
તે hard skip તરીકે ગણાતું નથી). `check:generated-artifacts` ત્યાં ચાલે છે જ્યાં base resolve થઈ શકે:
job `lint` (`fetch-depth: 0`)માં, `check:agent-skills-sync` પછી તરત. સ્થાનિક રીતે,
`npm run check:generated-artifacts -- --mode=pr` બતાવે છે કે PR પર તે step કયા ભાગનું મૂલ્યાંકન કરે છે. `check:docs-counts`નું
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gateનો ભાગ છે અને
તે gateના પોતાના modesને અનુસરે છે.

કોઈ familyમાં નથી, હેતુપૂર્વક: લોકો દ્વારા નક્કી થતી policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) અને એવી ceilings જેને
feature PRને code સાથે એકસાથે edit કરવાની જરૂર પડી શકે છે (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — જ્યારે PR frozen violation સુધારે ત્યારે
pre-commit ESLint run દ્વારા prune થાય છે). `src/i18n/routeNamespaces.generated.json` પણ generated છે, પરંતુ
feature PRsમાં જ રહે છે: app તેને run time પર import કરે છે, તેથી તે refresh સુધી રાહ જોઈ શકતું નથી.

## રૅચેટના ઘટાડાને બેન્ક કરવું — નીચેની દિશા (#8584)

રૅચેટ માત્ર અર્ધ-સ્વચાલિત છે અને એ પણ ખોટો અર્ધભાગ છે. કૅપને **વધારવી** એ
દસ સેકન્ડ લેતો મેન્યુઅલ JSON ફેરફાર છે અને લાલ PRને અનબ્લોક કરવાની સૌથી ઝડપી રીત છે.
કૅપને **ઘટાડવા** માટે કોઈએ `--update` ચલાવીને પરિણામ કમિટ કરવું પડે છે — અને
`bank-ratchet-shrinks` જૉબ આવ્યા પહેલાં કોઈ workflow તેને ચલાવતું નહોતું. માપવામાં આવેલ પરિણામ
(2026-07-25): 800-લાઇનની નવી-ફાઇલ કૅપ જેટલી કે તેનાથી ઓછી લાઇન ધરાવતી 18 ફ્રોઝન ફાઇલો,
જેમાં સૌથી ખરાબ 132× હતી (`src/shared/validation/schemas.ts`, 19 લાઇન્સ માટે 2,523ની કૅપ);
જટિલતાની મહત્તમ મર્યાદા લગભગ 37 રિબેઝલાઇન નોંધો દરમિયાન `1794 → 2169` સુધી વધી, જેમાં
બરાબર એક ઘટાડો (−1) હતો; અને "આગલા ચક્રમાં `--update` દ્વારા કડક કરો" 31 વખત લખાયું અને
એક વખત અમલમાં મુકાયું. જે કૅપ તેને વાજબી બનાવનાર કોડ કરતાં વધુ સમય ટકી રહે છે, તે પૂર્ણ થયેલા
દરેક વિઘટનને ત્યારબાદ ફાઇલ સંપાદિત કરનાર માટે ચૂપચાપ વૃદ્ધિની છૂટમાં ફેરવે છે.

`nightly-release-green.yml` → જૉબ **`bank-ratchet-shrinks`** તે ચક્રને પૂર્ણ કરે છે:

|          |                                                                                                           |
| -------- | --------------------------------------------------------------------------------------------------------- |
| ચાલે છે  | `schedule` (દિવસમાં 3×) + `workflow_dispatch` — ઇરાદાપૂર્વક **`push` નહીં**                               |
| માપે છે  | સૌથી ઉચ્ચ `release/vX.Y.Z`, `release-green` જેવી જ રિઝોલ્યુશન + ઇન્જેક્શન ગાર્ડ                           |
| લખે છે   | `check:file-size --update` અને `check:complexity-ratchets --update` (બંને બંધારણ મુજબ માત્ર ઘટાડો કરે છે) |
| ચકાસે છે | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                  |
| મોકલે છે | રિલીઝ બ્રાન્ચ સામે હંમેશા અદ્યતન રહેતો એક PR — ફોર્સ-અપડેટ થાય છે, ક્યારેય સ્પૅમ થતો નથી                  |

બેન્કિંગ પ્રતિ-push કરવાને બદલે બૅચમાં થાય છે, કારણ કે તેની કોઈ લેટન્સી આવશ્યકતા નથી
(8 કલાકની અંદર બેન્ક થયેલો ઘટાડો સ્વીકાર્ય છે), જ્યારે પ્રતિ-મર્જ રન મર્જ અભિયાનો દરમિયાન
PR બ્રાન્ચને વારંવાર ફરીથી બિલ્ડ કરશે અને દરેક વખતે સંપૂર્ણ ESLint વૉકનો ખર્ચ કરશે.
શોધ `push` (`release-green`) પર ચાલુ રહે છે; માત્ર બેન્કિંગ બૅચમાં થાય છે.

### સુરક્ષા ચકાસણીકાર

જૉબ કોઈ દેખરેખ વિના બેઝલાઇન્સમાં લખે છે, તેથી `verify-ratchet-bank.mjs` જ તેને
સ્વીકાર્ય બનાવે છે. તે `HEAD` સામે `--update` પછીના ટ્રીનો diff કરે છે અને જ્યાં સુધી
દરેક ફેરફાર નીચેનામાંથી કોઈ એક ન હોય ત્યાં સુધી **કોઈ કમિટ અસ્તિત્વમાં આવે તે પહેલાં જ જૉબને
અબોર્ટ કરે છે** — અને કોઈ PR ખોલતું નથી:

- `frozen` / `testFrozen` સંખ્યાત્મક એન્ટ્રી **ઘટાડવામાં** અથવા **દૂર કરવામાં** આવી હોય
- `complexity-baseline.json` → `count` **ઘટાડવામાં** આવ્યું હોય
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **ઘટાડવામાં** આવ્યું હોય

બીજું કંઈપણ નિષ્ફળ જાય છે: સંખ્યા વધારવી, એન્ટ્રી ઉમેરવી, `cap`/`testCap` બદલવું અથવા
`_rebaseline_*` નોંધ કાઢી નાખવી/ફરી લખવી (આ નોંધો દરેક મહત્તમ મર્યાદા શા માટે અસ્તિત્વમાં છે
તેની ઑડિટ ટ્રેઇલ છે અને ફાઇલ એન્ટ્રીઓ સાથે એ જ `frozen` ઑબ્જેક્ટમાં સંગ્રહિત છે).
કૅપ વધારી શકે તેવો બૉટ વર્તમાન સ્થિતિ કરતાં નિશ્ચિતપણે વધુ ખરાબ હશે. રિગ્રેશન
ગાર્ડ: `tests/unit/verify-ratchet-bank.test.ts`.

જૉબ ક્યારેય `release/*` પર push કરતી નથી — કોઈ માનવી PR મર્જ કરે છે, તેથી ખોટું માપન
સમીક્ષા વિના સામેલ થઈ શકતું નથી.

## મંજૂર સૂચિ નીતિ

દરેક ગેટ કે જે પહેલાથી અસ્તિત્વમાં રહેલા ઉલ્લંઘનો પર નિષ્ફળ ન થઈ શકે તે સ્થિર અનુમતિ સૂચિનો ઉપયોગ કરે છે (દા.ત., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). નીતિ છે:

**મૂળ કારણને ઠીક કરો; મંજૂર સૂચિનો ઉપયોગ ફક્ત ત્યારે જ કરો જ્યારે ઉલ્લંઘન પહેલાથી અસ્તિત્વમાં હોય અને તે જ PR માં સુધારી ન શકાય.**

મંજૂર સૂચિમાં એન્ટ્રી ઉમેરતી વખતે:

1. વાજબીતા સાથે ટિપ્પણી શામેલ કરો.
2. ટ્રેકિંગ સમસ્યાનો સંદર્ભ લો (દા.ત., `// #3498 — Phase 2 feature, not yet implemented`).
3. એ જ PR માં એન્ટ્રીને દૂર કરો જે ઉલ્લંઘનને ઠીક કરે છે — એક જૂની એન્ટ્રી કે જે સક્રિય ઉલ્લંઘનને લાંબા સમય સુધી દબાવી શકતી નથી તે પોતે જ એક ખામી છે (6A.3 વાસી-અમલીકરણ એકવાર અમલમાં આવ્યા પછી અનાથ મંજૂર સૂચિની એન્ટ્રી પર ગેટને નિષ્ફળ કરશે).

કરો** નથી** પરીક્ષણો ઝડપથી પાસ કરવા માટે મંજૂર સૂચિમાં પ્રવેશો ઉમેરો. વધતી જતી મંજૂર સૂચિ સાથેનો લીલો દરવાજો એ ગુણવત્તાની ખોટી સમજ છે.

### જ્યારે તમારા PR પર ગેટ નિષ્ફળ જાય છે

1. **ગેટ આઉટપુટ કાળજીપૂર્વક વાંચો** — તે તમને બરાબર કહે છે કે કઈ ફાઇલ અથવા પ્રતીકે નિયમનું ઉલ્લંઘન કર્યું છે.
2. **ઉલ્લંઘનને ઠીક કરો** — મોટાભાગના દરવાજા નિર્ધારિત ફાઇલસિસ્ટમ તપાસો છે જે કોડ સાચો હોય કે તરત જ પસાર થાય છે.
3. **જો ઉલ્લંઘન પહેલાથી અસ્તિત્વમાં છે** (એટલે કે, તમે તેનો પરિચય આપ્યો નથી પરંતુ ગેટ હવે તેને આવરી લે છે): વાજબી ટિપ્પણી અને ટ્રેકિંગ સમસ્યા સાથે મંજૂરી સૂચિમાં પ્રવેશ ઉમેરો.
4. **જો દરવાજો રેચેટ છે** (કવરેજ, ESLint ચેતવણીઓ, ડુપ્લિકેશન, જટિલતા): તમારા ફેરફારથી મેટ્રિક વધુ ખરાબ થઈ ગયું છે. અંતર્ગત સમસ્યાને ઠીક કરો, અથવા (ભાગ્યે જ) `npm run quality:ratchet -- --update` ચલાવો જો ફેરફાર ઇરાદાપૂર્વક કરવામાં આવ્યો હોય અને મેટ્રિક ડિગ્રેડેશન સ્વીકાર્ય — છે પરંતુ શા માટે PR વર્ણનમાં દસ્તાવેજ કરો.
5. **સલાહકાર દરવાજા** (`continue-on-error: true`) માહિતીપ્રદ — છે તેઓ મર્જને અવરોધિત કરતા નથી પરંતુ CI સારાંશમાં દેખાય છે. કોઈપણ રીતે તેમને ઠીક કરો.

---

## નવો ગેટ ઉમેરવો

1. `scripts/check/check-<name>.mjs` (અથવા `.ts`) બનાવો. નીતિ ગેટ 0/1 સાથે બહાર નીકળે છે.
   રૅચેટ-શૈલીના ગેટ `collect-metrics.mjs` મારફતે `quality-metrics.json`માં મેટ્રિક લખે છે.
2. `package.json`માં `"check:<name>": "node scripts/check/check-<name>.mjs"` ઉમેરો.
3. તેને યોગ્ય જોબ હેઠળ `.github/workflows/ci.yml`માં જોડો
   (નીતિ → `lint` અથવા `docs-sync-strict`; રૅચેટ → `quality-gate`).
4. જો તેની પાસે મંજૂર-યાદી હોય, તો `scripts/check/lib/allowlist.mjs`માંથી
   `reportStaleEntries()` લાગુ કરો જેથી જૂની એન્ટ્રીઓ આપમેળે શોધાય.
5. ગેટના શોધ-તર્કને આવરી લેતું પરીક્ષણ `tests/unit/build/`માં લખો.
6. આ દસ્તાવેજ અપડેટ કરો (સંબંધિત જોબ ટેબલમાં એક પંક્તિ ઉમેરો).

---

## એજન્ટ ટૂલિંગ: LSP-ઇન-ધ-લૂપ (વૈકલ્પિક)

CI ગેટ ઉપરાંત, OmniRoute એક **વૈકલ્પિક** `agent-lsp` સ્કેફોલ્ડ પ્રદાન કરે છે
(પ્રોજેક્ટ-સ્તરનું `.mcp.json`, Fase 7 Task 15). કોડિંગ એજન્ટો માટે TypeScript ભાષા સર્વર
ઉપલબ્ધ કરાવવા `.mcp.json` બનાવો, જેથી તેઓ કોડ લખતા **પહેલાં** સિમ્બલ /
ડાયગ્નોસ્ટિક્સનું નિરાકરણ કરે — આ `typecheck:core`નું કમ્પાઇલ-બિફોર-ક્લેમ સાથી છે,
જે "કલ્પિત સિમ્બલ" ભૂલોને તેમના સ્ત્રોતે જ ઘટાડે છે. તેને ઇરાદાપૂર્વક આપમેળે લોડ કરવામાં
આવતું નથી (તમે MCP↔LSP બ્રિજ પસંદ કરીને ચકાસો છો); ખામીયુક્ત એન્ટ્રી માત્ર કનેક્શન ભૂલને
લૉગ કરે છે અને ક્યારેય સેશનોને વિક્ષેપિત કરતી નથી.

---

## તર્કસંગતીકરણ બેકલોગ (ROI સમીક્ષા — તબક્કો 9 લહેર 3)

આ ઇન્વેન્ટરીનું `ci.yml` સામે 2026-06-17ના રોજ સમાધાન કરવામાં આવ્યું હતું (અગાઉની આવૃત્તિમાં
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` સામેલ નહોતા). સમાધાન કરાયેલા સમૂહની ROI સમીક્ષામાં
નીચેના તર્કસંગતીકરણ ઉમેદવારો ઓળખાયા. **મર્જ યાંત્રિક CI ફેરફારો છે; ફ્લિપ/ડ્રોપ ઓપરેટર માટે
અનામત નીતિગત નિર્ણયો છે.** નીચેનું કંઈપણ હજી લાગુ કરવામાં આવ્યું નથી.

**ઉપરોક્તમાં હજી દસ્તાવેજીકૃત નથી** (સલાહરૂપ, ઓછો સંકેત): `docs-lint` જોબ
(markdownlint + Vale, આખી જોબ `continue-on-error`) અને સ્વતંત્ર સ્કેનર વર્કફ્લો
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` `quality-baseline.json`માં
છે, પરંતુ તે `ci.yml`માં બ્લોકિંગ રૅચેટ સાથે જોડાયેલું નથી — આ મેટ્રિક હાલમાં અનાથ છે.

### મર્જ / ડિડુપ (યાંત્રિક, ઓછું જોખમ)

દરેક ઉમેદવારને 2026-06-17ના રોજ સક્રિય ગેટ સ્થિતિ સામે માન્ય કરવામાં આવ્યો હતો (વિશ્વાસ રાખો,
પરંતુ ચકાસો); કેટલાક "સ્પષ્ટ" મર્જમાં છુપાયેલું દેવું બહાર આવ્યું અને તે **સ્વચ્છ ડ્રોપ-ઇન નથી**.

- **`check:docs-sync` બે વાર ચાલે છે** — `lint` જોબમાં સ્વતંત્ર રીતે અને ફરી `check:docs-all` (`docs-sync-strict`) તથા husky pre-commit hookની અંદર. ✅ **પૂર્ણ** — સ્વતંત્ર `lint` ઇન્વોકેશન દૂર કરવામાં આવ્યું.
- **CVE સ્કેનિંગ** — ❌ **સ્વચ્છ મર્જ નથી.** `audit:deps` ઉચ્ચ અને ગંભીર એડવાઇઝરીઝને બ્લોક કરે છે (નોન-PR રન પર અને ડિપેન્ડન્સી મેનિફેસ્ટમાં ફેરફાર કરતા pull requests પર) તેમજ તમામ પાંચ lockfilesમાં અધૂરી ઑડિટને અટકાવે છે. `check:vuln-ratchet` (osv) ચેક-ઇન કરેલા બેઝલાઇનની સરખામણીમાં _regression_ પર નિષ્ફળ જાય છે અને જરૂરી હોય ત્યારે ગુમ માપનોને નકારે છે. નિશ્ચિત npm ગંભીરતા થ્રેશોલ્ડ, સ્વતંત્ર પૅકેજ ઑડિટ રસીદો અને OSV બેઝલાઇન ચેક જાળવવા માટે બંને રાખો.

### ડિપેન્ડન્સી એડવાઇઝરી અપવાદો

`config/quality/dependency-audit-exceptions.json`માં `audit:deps` અને
`check:vuln-ratchet` દ્વારા અલગ રાખવામાં આવેલી એડવાઇઝરીઝ છે, જ્યાં સુધી ફિક્સ લાગુ ન થઈ શકે
(`scripts/lib/dependency-audit-exceptions.mjs`). દરેક એન્ટ્રીમાં એક વર્ઝનથી નીચેનું એક પૅકેજ,
તે આવરી લેતી GHSA ids, તેને જરૂરી બનાવી શકતા મંજૂર dev parents, એક `expiresAt`, ટ્રૅકિંગ ઇશ્યૂ
અને કારણનો ઉલ્લેખ હોય છે. એન્ટ્રી માત્ર ત્યારે લાગુ પડે છે જ્યારે:

- તે lockfileમાં ફિક્સથી નીચેના પૅકેજની દરેક કૉપી `dev: true` હોય અને માત્ર સૂચિબદ્ધ dev parents દ્વારા જરૂરી હોય (પ્રોડક્શન પાથ ગેટને નિષ્ફળ બનાવે છે);
- એડવાઇઝરી સૂચિબદ્ધ હોય અને ગંભીર ન હોય (નવી અથવા ગંભીર એડવાઇઝરી હજી પણ બ્લોક કરે છે);
- તેની મુદત પૂરી ન થઈ હોય અને `retireWhenLatest`માંના નવીનતમ રિલીઝો હજી ફિક્સ થયેલા મેજર પર આધારિત ન હોય.

એન્ટ્રી ઉમેરવી અથવા તેની મુદત લંબાવવી એ માલિકનો નિર્ણય છે. વર્તમાન એન્ટ્રી: 8.0.0થી નીચેનું
`tar` (#21921).

- **સાયકલ શોધ** — ✅ **પૂર્ણ** (#15159 G-01/G-02). અહીંનો જૂનો લખાણ `check:cycles`ને "ગ્રીન, ક્યુરેટેડ" ગેટ કહેતો હતો અને તેને બ્લોકિંગ રાખવાનું કારણ આપતો હતો, કારણ કે `check:circular-deps` (dpdm)એ 91 સાયકલ રિપોર્ટ કર્યા હતા. તે ગ્રીન **ખોટું ગ્રીન** હતું: `check:cycles`એ 5 સબડિરેક્ટરીઝ (450 ફાઇલો) સ્કેન કરી, માત્ર સ્થિર `import|export … from` સાથે મેળ બેસાડ્યો અને દરેક `@/` તથા `@omniroute/open-sse/` સ્પેસિફાયર કાઢી નાખ્યો, તેથી રિપોઝિટરીમાં પ્રભુત્વ ધરાવતા dynamic-import + alias સાયકલ તે જોઈ શકતું નહોતું. સુધારો: ગેટ હવે `src` + `open-sse` (5023 ફાઇલો)માં ચાલે છે, TypeScript ASTમાંથી સ્પેસિફાયર એકત્રિત કરે છે (તેથી `import("…")` ગણાય છે અને type-position `typeof import("…")` ગણાતું નથી), અને tsconfig `paths`નું રિઝોલ્યુશન કરે છે. તેને 0 નહીં, પરંતુ **14** સાયકલ મળે છે. ગેટ PRમાં અગાઉથી રહેલી 14 સાયકલ ઠીક કરી શકાતી ન હોવાથી, `check:cycles` હવે **રૅચેટ** છે (`--ratchet`, `quality-baseline.json`માં `metrics.cycles.value = 14` સીલિંગ, `direction: down`) — તે કોઈપણ _regression_ને બ્લોક કરે છે અને સંખ્યા માત્ર ઘટી શકે છે. CI `npm run check:cycles:ratchet` ચલાવે છે. બાકી ઘટાડો **A-01** સાથે આગળ વધશે. `check:circular-deps` (dpdm) વધુ વ્યાપક બીજા અભિપ્રાય તરીકે સલાહરૂપ જ રહે છે.
- **જટિલતા** — ✅ **પૂર્ણ** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): એક ESLint વૉક, ruleId પ્રમાણે ગણતરી કરે છે જેથી cyclomatic+max-lines અને cognitive બેઝલાઇન સ્વતંત્ર રહે; વ્યક્તિગત `check:complexity` / `check:cognitive-complexity` સ્થાનિક `--update` માટે યથાવત્ રહે છે.
- **`/api` ભ્રમ-વિરોધી ચકાસણી** — ✅ **પૂર્ણ** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`ની એક FS ઇન્વેન્ટરી; openapi-routes + docs-symbols હજી પણ સ્વતંત્ર રીતે રિપોર્ટ કરે છે; વ્યક્તિગત ચેક્સ સ્થાનિક રન માટે યથાવત્ રહે છે.
- **`check:node-runtime` 11 જોબમાં ચાલે છે** — ⚠️ **ઓછું ROI.** દરેક અલગ runner છે અને ચેક <1s છે; સસ્તા પ્રતિ-જોબ ગાર્ડ ગુમાવવાની સામે કુલ બચત ~10s છે. આટલો ફેરફાર કરવો યોગ્ય નથી.
- **CI lint પર `typecheck:noimplicit:core`** — ✅ **lint જોબમાંથી દૂર કરવામાં આવ્યું** (તે સલાહરૂપ `continue-on-error` હતું); બ્લોકિંગ type surface `typecheck:core` + `check:type-coverage` છે. સ્થાનિક સ્ક્રિપ્ટ જાળવી રાખવામાં આવી છે.

### ફ્લિપ / નિર્ણય (ઓપરેટર નીતિ)

- `check:openapi-security-tiers` (સલાહરૂપ) — ❌ **સ્વચ્છ રીતે ફ્લિપ કરી શકાય તેમ નથી.** તે 0 સાથે બહાર આવે છે, પરંતુ ચેતવણી આપે છે કે `LOCAL_ONLY_API_PREFIXES` હેઠળના કેટલાક `traffic-inspector` રૂટમાં `x-loopback-only: true` ઍનોટેશનનો અભાવ છે. તેને લાગુ કરવા પહેલાં `openapi.yaml`માં તે ઍનોટેશન ઉમેરવા પડશે.
- `typecheck:noimplicit:core` (સલાહરૂપ) — મોટાભાગે બ્લોકિંગ `check:type-coverage` રૅચેટ દ્વારા આવરી લેવાયેલું છે. તેને રૅચેટમાં ફ્લિપ કરો અથવા બિનજરૂરી બીજી `tsc` પાસ દૂર કરો.
- `test:vitest:ui` (હવે **બ્લોકિંગ**) — અગાઉથી રહેલી નિષ્ફળતાઓને `vitest.config.ts`માં `// #8618` ટ્રૅકિંગ ટિપ્પણીઓ સાથે સ્પષ્ટપણે બાકાત રાખવામાં આવી છે; નવી નિષ્ફળતાઓ જોબને નિષ્ફળ બનાવે છે.
- `check:secrets` (gitleaks, 3 દસ્તાવેજીકૃત false-positives પર બ્લોકિંગ રૅચેટ સ્થિર) — 0 સુધી પહોંચવા માટે તે 3ને allowlistમાં ઉમેરો, અથવા તેને સલાહરૂપ સ્તરે ઉતારો. GitHub native secret-scanning + `check:public-creds` સાથે ઓવરલેપ થાય છે.
- `check:pr-evidence` (બ્લોકિંગ, PR-body proseમાં grep કરે છે) — ખોટા-હકારાત્મક પરિણામોનું જોખમ ઊંચું છે; તેને દૂર કરવાથી Hard Rule #18નું અમલીકરણ નબળું પડે છે, તેથી આ વાસ્તવિક નીતિગત નિર્ણય છે.
- `semgrep` (સ્વતંત્ર સલાહરૂપ) — OWASP પરિવારો માટે CodeQL સાથે ઓવરલેપ થાય છે; તેના બેઝલાઇનને રૅચેટ સાથે જોડો અથવા તેને દૂર કરો.

## સંબંધિત દસ્તાવેજીકરણ

- સપ્લાય-ચેઈન (પ્રોવેનન્સ, SBOM, ટ્રીવી, સ્કોરકાર્ડ): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — કી-સેટ પેરિટી ગેટ

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, જોબ `i18n-ui-coverage`). દરેક `src/i18n/messages/<locale>.json` ના લીફ કી સેટને `en.json` સાથે સરખાવે છે અને કોઈપણ ગેરહાજર અથવા વધારાના પાંદડા પર નિષ્ફળ જાય છે, ચાવી ક્યારે ઉમેરવામાં આવી હતી તે ધ્યાનમાં લીધા વગર. `__MISSING__:` પ્લેસહોલ્ડર્સ હાજર તરીકે ગણાય છે (તેમની સામગ્રી એ રેશિયો ગેટનો વ્યવસાય છે). તે બે diff-based/percentage ગેટનું સંપૂર્ણ પૂરક છે: `check-ui-keys-coverage` લોકેલ દીઠ 80 % ફ્લોર લાગુ કરે છે ( ~ 13,000 માંથી 43 ગેરહાજર કી હજુ પણ 99.7 % વાંચે છે) અને `check-new-key-coverage` માત્ર PR એ `en.json` માં ઉમેરે છે તે જ ચાવીઓ નક્કી કરે છે. એક લોકેલ બેચ જે દિવસે તેની શાખા કાપવામાં આવે છે તે દિવસના `en.json` થી જનરેટ થાય છે અને દિવસો સુધી ભાષાંતર કરે છે જ્યારે આધાર ચાવીઓ ઉમેરતો રહે છે; બેચ PR પોતે કોઈ કી ઉમેરતી નથી, તેથી જ્યારે બેચ 1 (#13044) નવ લોકેલમાં 43 કી અને બેચ 2 (#13660) 10 કી આઠમાં ટૂંકી આવી ત્યારે બંને ભાઈ-બહેન ચૂપ રહ્યા (2026-09-15). `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` સાથે લાલ ફિક્સ કરો; એક `extra` લીફ એટલે કે સ્ત્રોતે તેને — `sync-ui-keys` ડ્રોપ કર્યું (`--prune-extra`, ડિફોલ્ટ). `--warn` નિષ્ફળ થયા વિના અહેવાલ આપે છે. `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) પર સમાન સરખામણી કરે છે; બંને પગલાં જોબ `i18n-ui-coverage` માં રહે છે. સંપૂર્ણ તપાસ ફક્ત રીલીઝ મોડ છે: એક લક્ષણ PR `SKIP reason=pr-mode` જુએ છે અને ફિક્સ રીલીઝ રીફ્રેશ અથવા અનુવાદ તરંગમાં ચાલે છે, PR લક્ષણમાં ક્યારેય નહીં; PR કે જે લોકેલ કેટલોગમાં ફેરફાર કરે છે તેમાંના દરેકને બદલે મર્જ બેઝ સામે નિર્ણય લેવામાં આવે છે (જોબ `i18n-ui-coverage` હેઠળ "બે સ્થિતિઓ" જુઓ).

#### `check-new-key-coverage` — નવી-કી i18n ગેટ

`check-ui-value-drift` ની બહેન. તે એક અંગ્રેજી મૂલ્ય ધરાવે છે જે હતું** ફરીથી લખાયેલ** જ્યારે તેના અનુવાદો પાછળ રહી ગયા હતા; આ એક અંગ્રેજી કી પકડે છે જે હતી** ઉમેર્યું** જ્યારે કેટલાક સ્થાનિકોએ તે ક્યારેય પ્રાપ્ત કર્યું નથી.

`check-ui-keys-coverage` આ વર્ગને જોઈ શકતું નથી: તે લોકેલ દીઠ ટકાવારી માળખું લાગુ કરે છે, અને ~ 13,000 માંથી અગિયાર ગેરહાજર કી 99.9% પર કવરેજ છોડે છે. ભાષા દીઠ ટકાવારી "આ સુવિધાને અનઅનુવાદિત મોકલેલ" — વ્યક્ત કરી શકતી નથી, સમગ્ર સુવિધા નવા લોકેલમાં કોઈ ટેક્સ્ટ વિના ઉતરી શકે છે અને નંબરને ક્યારેય ખસેડી શકતી નથી.

તે જે ઘટનાને એન્કોડ કરે છે: ઓર્કેસ્ટ્રેશન કેનવાસના તબક્કો 3 એ તે સમયે અસ્તિત્વમાં રહેલા 42 લોકેલમાં તેની અગિયાર કીનો અનુવાદ કર્યો. કલાકો પછી EU-ભાષાની બેચ (#13044) રેપોને 51 લોકેલ પર લઈ ગઈ, અને નવ નવા આવનારાઓ (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) તેમને ક્યારેય પ્રાપ્ત કરી શક્યા નહીં. `deepMergeFallback` એ ગેરહાજર કી માટે અંગ્રેજીને બદલે છે, તેથી નિષ્ફળતા મોડ ખાલી UI — વાસ્તવિકને બદલે અનઅનુવાદિત UI હતો અને બાંધકામ દ્વારા શાંત હતો.

તે તેના ભાઈની જેમ છે** ભિન્ન-જાણ** , વર્કિંગ ટ્રી સામે મર્જ બેઝ પર અંગ્રેજીની સરખામણી કરો, જેથી પહેલાથી અસ્તિત્વમાં રહેલા ગાબડાઓ સ્થિર રહે છે અને ગેટને ચાલુ કરવા માટે કોઈ સ્થળાંતરની જરૂર નથી.

**`__MISSING__:<english>` માર્કર તેને સંતુષ્ટ કરતું નથી (2026-09-17 થી).** 2026-09-16 ના રોજ આઠ ફીચર PRs સુધી 61 કી ઉમેરી અને તમામ 65 લોકેલમાં માર્કર સ્ટેમ્પ કર્યા ત્યાં સુધી તે દસ્તાવેજીકૃત ડિફરલ — તરીકે ઉપયોગમાં લેવાતો હતો જ્યારે રનટાઈમ અંગ્રેજી — ઠીક કરવા માટે પાછો આવે છે: આ ગેટ દરેકને સ્વીકારે છે, કંઈપણ PRs ને અવરોધિત કરતું નથી, અને દરેક ટીપીઆરટીઓ રીલીઝ માટે બ્લોકીંગ નિષ્ફળ થયું હતું. 3.2 % > 2.5 % + 0.5). માર્કરને હવે ગેરહાજર અનુવાદ તરીકે ગણવામાં આવે છે. રીલીઝ મોડ ફક્ત 2026-11-13 થી: એક લક્ષણ PR જુએ છે `SKIP reason=pr-mode`, અને રીલીઝ PR (`BASE_REF=origin/main`) પર ગેટ ચક્રમાં ઉમેરવામાં આવેલી દરેક કીને ન્યાય આપે છે. રીલીઝ રીફ્રેશમાં લાલ અથવા `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` સાથે અનુવાદ તરંગને ઠીક કરો, અથવા `npm run i18n:translate-new-keys` સાથે સમાંતર તમામ લોકેલ (`scripts/i18n/translate-new-keys.sh`, ડિટેચ્ડ-સેફ, `OMNIROUTE_TRANSLATION_*` env વિના પ્રારંભ કરવાનો ઇનકાર કરે છે). એક કી કે જે અંગ્રેજીમાં રહેવી જોઈએ (એક પિન કરેલ product/engine/flag નામ) `scripts/i18n/untranslatable-keys.json` માં છે, ક્યારેય માર્કર પાછળ નથી. `vi` માર્કર્સ પર સંપૂર્ણ પ્રતિબંધ મૂકે છે (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — પાર્ક કરેલ-ટેસ્ટ ગેટ

`vitest.config.ts` ની `exclude` સૂચિમાંની ફાઇલ એ એક પરીક્ષણ છે જે ચાલતું નથી, અને તે વૃક્ષ વાંચનારને કવરેજ જેવું લાગે છે. ટિપ્પણી `// #8618 — pre-existing failure; remove this exclusion when fixed` પાછળ 62 ફાઇલો એકઠી થઈ. ઇશ્યૂ #8618 2026-08-11 ના રોજ બંધ કરવામાં આવ્યો હતો જ્યારે તેણે ટ્રેક કરેલી સૂચિ 45 એન્ટ્રીઓથી વધીને 62 થઈ ગઈ હતી, દરેક નવી એન્ટ્રીને મૃત મુદ્દા પર નિર્દેશ કરતી ટિપ્પણી વારસામાં મળી હતી. જ્યારે સૂચિ આખરે ફાઇલ દ્વારા માપવામાં આવી હતી (#13204),** 62માંથી 51 વર્તમાન વૃક્ષ સામે કોઈ સ્ત્રોતમાં ફેરફાર કર્યા વિના પસાર થયા** .

ગેટને દરેક બાકાતની જરૂર છે જે વાસ્તવિક ફાઇલને (a) ટ્રેકિંગ સમસ્યાને નામ આપવા માટે અને (b) `config/quality/vitest-exclusions.json` માં તેની માપેલી સ્થિતિ સાથે દેખાય છે, તેથી 60-એન્ટ્રી એરેમાં વધુ એક લાઇનને બદલે સમર્પિત ફાઇલમાં એકને ઉમેરવા એ સમીક્ષાયોગ્ય તફાવત છે. તે ઇરાદાપૂર્વક બાકાત કરાયેલા — પરીક્ષણોને ફરીથી ચલાવતું નથી કે જેની કિંમત ~ 10 મિનિટ છે અને તે સામયિક નોકરીમાં છે; ઇન્વેન્ટરી રેકોર્ડ કરે છે જ્યારે દરેકને છેલ્લે માપવામાં આવ્યું હતું.
