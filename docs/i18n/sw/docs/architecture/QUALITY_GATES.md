# Quality Gates Reference (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Hati hii ndiyo rejeleo rasmi la vizuizi vyote vya ubora vya CI katika OmniRoute.
Inaeleza kila kizuizi, kile kinachothibitisha, kazi ya CI ambamo kinaendeshwa, iwapo kinatumia
msingi wa ratchet au sera ya kufaulu/kufeli, na iwapo kinazuia uundaji au ni cha ushauri.

Kwa muhtasari mfupi na sera ya orodha ya kuruhusu, angalia sehemu ya "Vizuizi vya Ubora na Ratchet"
katika `AGENTS.md`. Kwa tathmini ya kina, uainishaji wa ukomavu, na mpango usiotegemea zana mahususi
wa kuiga mfumo huo huo, angalia
[Mwongozo wa Vizuizi vya Ubora](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Hesabu ya lango na profaili za utekelezaji

### Kiingilio cha mgombea

Mitiririko ya kazi CI na Quality Gates kila moja inatoa uamuzi thabiti: `Gate / CI` na `Gate / Quality`. Sera yao ya uandikishaji iliyobadilishwa inaorodhesha kila kazi ya juu kama inavyohitajika au ushauri. Kazi inayohitajika lazima ifaulu: kukosa, kughairiwa, kurukwa, inasubiri na matokeo yasiyojulikana hayawezi kuanzisha PASS. Uainishaji halali wa hati pekee au katalogi pekee unaweza kufanya njia ya msimbo isitumike; PR bila nambari basi inadaiwa kazi ya `test-doc-pinned` ( hali `pr-without-code`) badala yake; rasimu ya PR si mgombea anayekubalika. Lebo `hotfix` haiondoi ushahidi.

Mitiririko yote miwili ya kazi hufunika PRs katika matawi ya main/release, inasukuma hadi `main`, utumaji wa mikono na matukio ya kuunganisha kikundi. Sukuma, tuma na unganisha kikundi endesha uteuzi kamili. Misukumo hadi `release/**` haianzi (2026-10-18): kila badiliko tayari liliendesha matrix kwenye PR yake na mchanganyiko uliounganishwa ni kazi ya Release-Green (`docs/ops/RUNNER_BOX.md` → host lane). Uma na vikundi vya kuunganisha hutumia wakimbiaji waliopangishwa kwa kazi ambazo vinginevyo huchagua wakimbiaji wanaojitegemea; uwezo wa kutosha uliopangishwa lazima uthibitishwe kabla ya kusambaza.

PR ya kawaida huendesha uteuzi wa haraka. Njia za `full-code` za sera ya uandikishaji (vizalia vya programu vya kifurushi, moshi Electron, Bun SQLite, mfumo wa ikolojia na wateja wa itifaki) huendeshwa tu kwenye rasimu ya foleni ya Mergify au kwa kukimbia kamili: `gh workflow run ci.yml --ref <branch>`. Kitengo cha kuunganisha (`test-integration`, shards mbili) kiliacha njia hizo mnamo 2026-11-28 na huendesha kila msimbo tayari PR: wakati ilikimbia tu katika kundi la omni-foleni, PR ambayo ilivunja mtihani wa ushirikiano ilikuwa ya kijani yenyewe na nyekundu katika kundi.

Kivinjari E2E (`test-e2e`, shards tisa, condition `e2e-surface`) kiliwaacha mnamo 2026-11-29 kwa sababu hiyo hiyo: #21442 ilibadilisha modali ya dashibodi, iliruka E2E kwa CI yake yenyewe na imeshindwa maalum katika kundi la omni-foleni. Uendeshaji kamili bado unaiendesha kwa kila tofauti na msimbo ambao sio wa majaribio pekee. PR iliyo tayari inaiendesha, na `Gate / CI` inahitaji, wakati diff inagusa uso wa E2E ; PRs zingine ziruke. Uso ni pato la kiainishaji kimoja, `e2eSurface` (`touchesE2eSurface()` katika `scripts/quality/classify-pr-changes.mjs`), iliyosomwa na `if` ya kazi na hali ya uandikishaji. Inasoma kile PR inabadilika juu ya kidokezo cha msingi: faili za ujumuishaji hukagua, dhidi ya mzazi wake wa kwanza (`scripts/quality/pr-merge-files.mjs`, kupita na `--e2e-surface-from`). Bendera zingine zilisoma `base.sha..head.sha`, na kwenye PR nyuma ya msingi wake ambayo diff pia inaorodhesha, kinyume chake, ni nini msingi ulibadilika tangu hatua ya tawi (#21344, 103 inajitolea nyuma: faili 333 dhidi ya 8). Wakati orodha ya ahadi ya kuunganisha haiwezi kusomeka, `e2eSurface` ni `true`. Uso:

- kiolesura: kikoa cha mabadiliko cha `ui` (`src/app/(dashboard)/**` na `src/shared/components/**`), `src/app/**` iliyobaki bila `src/app/api/**` na bila vidhibiti vya njia (kurasa zilizo nje ya dashibodi, mipangilio, `globals.css`, kurasa za makosa) na vifaa vilivyouzwa `packages/ui-kit/**`, katika kila kesi bila majaribio na hati zao;
- maingizo kila ukurasa hupitia: `src/proxy.ts` na `src/server/authz/**` (bomba la uthibitisho huamua ufikiaji wa kila ukurasa, njia ya `/login` pamoja), `next.config.*`, `postcss.config.*`, `package-lock.json` (kipengele cha `next`, `react` au `@playwright/test` hubadilisha programu au mkimbiaji wa suite mwenyewe), `src/i18n/request.ts` na `src/i18n/routeNamespaces.generated.json` na hati zao;
- the suite's own files: `tests/e2e/**` without the `*.test.*` files there (`ecosystem`, `protocol-clients` and `system-failover` belong to other jobs; Playwright's `testMatch` is `**/*.spec.ts`, so what counts is the specs and the modules beside them that they import), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` and `scripts/dev/run-next-playwright.mjs` (the server Playwright starts).

Imeachwa kwa makusudi, kwa hivyo PR kama hiyo bado inakutana na vipimo vya E2E kwanza kwenye kundi la omni-foleni:

- `package.json` peke yake: maandishi yake hubadilika mara nyingi na haibadilishi programu (kipengele cha utegemezi pia kinabadilika `package-lock.json`, ambayo inahesabu);
- `public/**`: faili tuli ambazo seva hutumikia kama zilivyo;
- `src/i18n/messages/**`: diff ya katalogi pekee sio msimbo, kwa hivyo muundo wa mahitaji ya kazi E2E hauendeshwi nayo, na wimbi la tafsiri ni la kutolewa;
- ndoano zilizoshirikiwa na maduka nje ya njia hizo: hakuna kiambishi awali cha njia kinachozitenga bila grafu ya kuagiza;
- backend code: `src/app/api/**` na kila kidhibiti cha njia Inayofuata (`route.ts`, `.tsx`, `.js`, `.mjs`) mahali pengine chini ya `src/app/**`, kama vile `src/app/a2a/route.ts` na `src/app/healthz/route.ts`. Kidhibiti chini ya `src/app/(dashboard)/**` hubakia katika kikoa `ui`.

PRs ambayo ina deni la vipande tisa kabla ya `Gate / CI` tangu hali hii, kando na PRs kwenye uso:

- kutolewa PR kwa `main`, mara inapoondoka kwenye rasimu: ahadi yake ya kuunganisha hubeba mzunguko mzima;
- sync-back PRs (`main` kwenye `release/vX.Y.Z` inayofuata ) ambayo muunganisho wake huleta faili ya kiolesura au mojawapo ya maingizo hapo juu;
- robot PR kutoka `chore/derived-refresh` inapobadilika `config/quality/e2e-timings.json`.

Kila risiti ya JSON inabainisha SHA iliyoangaliwa, mtiririko wa kazi na jaribio. CLI inakataa kutolingana kwa checkout/event SHA. Majaribio ya mtiririko wa kazi hufunga uanachama wa sera kwenye orodha `needs` ya kazi ya uamuzi ili njia mpya au iliyoondolewa haiwezi kutoweka kimya kimya. Stakabadhi hufunika mtiririko wao wa kazi, si uchapishaji, utumaji, au mambo ya ndani ya kichanganuzi kilichopo cha ushauri. Kuamilisha majina ya hundi zote mbili katika sheria za tawi ni mabadiliko tofauti ya kiutawala; kuongeza kazi hizi yenyewe hailindi tawi.

### Unganisha foleni

> **2026-11-19: foleni ya kuunganisha ya Mergify imesimamishwa** (uamuzi wa mmiliki). `.mergify.yml` haifafanui tena foleni na inakataa amri za Mergify zinazounganisha au kuandika upya ombi la kuvuta. Toleo la PRs huunganishwa kwa mkono chini ya mpangilio wa kanuni wa hazina "Inahitaji milango ya kijani kwenye toleo amilifu" (`Gate / CI` + `Gate / Quality`) hadi omni-foleni iendeshe katika hali ya moja kwa moja, na kupitia omni-foleni baada ya hapo ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Ushughulikiaji wa mtiririko wa kazi wa rasimu za Mergify zilizofafanuliwa hapa chini bado uko katika `ci.yml` na `quality.yml`, lakini hakuna rasimu ya Mergify iliyofunguliwa tena.

Lebo `queue` hutuma PR kwenye foleni ya Mergify (`.mergify.yml`). Mergify hufungua rasimu ya PR kwenye tawi la `mergify/merge-queue/`, CI huendesha uteuzi kamili hapo, na PR asili huunganishwa wakati `Gate / CI`, `Gate / Quality` na `Merge integrity (changelog + generated skills)` zinapita.

Baada ya msururu, msukumo hauleti PR kila wakati. Toa maoni `@mergifyio queue` juu yake.

### PR title/body zilizohaririwa na kulenga upya

`ci.yml`, `quality.yml` na `api-route-typecheck.yml` sikiliza tukio la `pull_request` `edited`, ambalo GitHub hutuma kwa vitu viwili tofauti:

- **Mabadiliko ya msingi** (kulenga tena, kama katika kila kufungia-kutolewa). Tukio hilo linabeba `changes.base`. Uendeshaji hutumia kikundi cha sarafu zilizoshirikiwa, kwa hivyo hughairi ukimbiaji wa zamani kwenye msingi wa zamani. Kama a `synchronize`, hujaribu GitHub's test merge of the PR, lakini retarget haijengi tena muunganisho huo kila wakati: kwa kufungia-kufungia GitHub huweka mtu chini ya saa 12, na kukimbia hujaribu msingi wa zamani tena. `scripts/release/rehome-open-prs.mjs` hungoja kwa masaa hayo 12, na `--recheck` yake inaorodhesha PRs ambayo CI yake ilienda kwenye msingi wa zamani. Sheria iko katika `scripts/release/lib/test-merge.mjs`.
- **Kichwa au mabadiliko ya mwili** (`changes.title` au `changes.body`, hakuna `changes.base`). Boti hufanya mara kadhaa kwa kila ombi la kuvuta: Mergify huandika muhtasari wa foleni katika rasimu zake, CodeRabbit muhtasari wake, programu ya Blacksmith chini yake. Uendeshaji kama huo huchukua kikundi chake cha sarafu (`-metadata-edit-<run_id>`), kwa hivyo hauwezi kughairi kukimbia halisi kwenye kichwa sawa, na kila kazi imerukwa, `Merge integrity` ikiwa ni pamoja na. Kukimbia kunahitimisha `skipped`.

Tukio `edited` ambalo majina wala mabadiliko huendesha kila kitu.

Ukaguzi mbili zinazosoma maandishi huendeshwa tena kwenye kichwa au uhariri wa mwili, katika mtiririko mdogo wao wenyewe, `pr-metadata-checks.yml` (angalia `PR metadata checks`): `check-ai-attribution.mjs` kwenye kichwa na mwili, na `check-pr-evidence.mjs` kwenye mwili. Huruka rasimu na maombi yaliyofungwa ya kuvuta. Hakuna sheria ya tawi au foleni inayoihitaji, na haibadilishi uamuzi wa `Gate / CI`: ombi la kuvuta ambalo ni jekundu hapo kwa sababu ya mwili wake bado linahitaji msukumo baada ya kuhariri.

Kazi iliyoruka inaitwa kwa usemi wake `name:` ambao haujatathminiwa, kwa hivyo kila kazi ambayo hundi yake mtumiaji husoma kwa jina (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ina jina la kujieleza. Kazi iliyorukwa ya utekelezaji wa kuhariri basi kamwe haichukui jina linalohitajika, na ukaguzi halisi unasalia kuwa mpya zaidi ya jina hilo kwa sheria za tawi, Mergify na omni-foleni. Cheki iliyorukwa yenye jina linalohitajika ingesomwa kama ilivyopitishwa kwa sheria za tawi na kama imeshindwa kwa Mergify, ambayo ilitenganisha #18961 kwenye moja (2026-11-04). omni-queue hairuhusu kukimbia kulikohitimisha `skipped` kuchukua nafasi ya kukimbia halisi kwenye kichwa hicho ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Mkataba umebandikwa na `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` na `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Ushahidi uliobaki katika kipunguza kukubalika

`scripts/quality/validate-release-acceptance.mjs` inapunguza mpango uliotolewa na udhihirisho wake; haithibitishi kuwa mpango huo unashughulikia bomba kamili la kutolewa. Ripoti zake zimewekwa wazi `releaseAcceptance: false`, hata wakati mpango huo ni `VERIFIED`. Mtiririko wa kazi `release-acceptance.yml` bado unatumia urekebishaji wa vivuli, sio muundo halisi, kifurushi, risiti za kuwasha au ukuzaji.

CLI inahitaji `--evidence-root` ili kuthibitisha ushahidi uliobaki. Faili hutatuliwa kama `<evidence-root>/<artifact_id>/<member>` na kuharakishwa kama SHA-256. Rekodi ya PASS bila ushahidi, faili iliyokosekana au iliyobadilishwa, njia isiyo salama au ulinganifu huzuia uthibitishaji. Faili zinazokosekana si sawa na kumbukumbu tupu zilizofanikiwa. Hundi zilizopo za SHA/run/attempt zinasalia kuwa huru: baiti zinazolingana haziwezi kuokoa risiti ya zamani. Uadilifu wa faili si uthibitisho wa uhalali wa utekelezaji au ukuzaji wa vizalia vya programu.

### Orodha ya skanning tuli

Orodha ya toleo la npm-alias na uanachama wa kuchanganua tuli huishi `config/quality/gate-manifest.json`. Endesha `npm run check:gate-manifest` ili kuthibitisha majina ya hati na amri kamili dhidi ya `package.json`; nyongeza, uondoaji na utelezi wa amri hushindwa ndoano za kawaida na kazi za uainishaji wa mabadiliko ndani CI. Lakabu si kazi ya mtiririko wa kazi, mfano wa matrix au kesi ya jaribio: hesabu hizi hazipaswi kuwasilishwa kama zinazoweza kubadilishana.

Tumia `npm run quality:scan -- --list` au `npm run quality:scan:fast -- --list` kukagua lakabu zilizochaguliwa bila kuzitekeleza. Mkimbiaji anaomba kiingilio cha npm, kwa hivyo wakati wake wa kutekeleza (pamoja na Bun ambapo imesanidiwa) huhifadhiwa. Rekodi za faili ya maelezo lakabu nje ya wasifu huo kama zimeombwa kando, na amri za urekebishaji haziruhusiwi katika wasifu wa kuchanganua tu.

Profaili hizi hufunika utambazaji tuli pekee. Haziidhinishi majaribio ya bidhaa, chanjo, vifungashio, ukaguzi wa nje au kukubalika kwa toleo kamili la mtahiniwa. Uandikishaji wa mtiririko wa kazi hutumia `config/quality/admission-policy.json` na `scripts/quality/admission-verdict.mjs` zilizounganishwa. Wasifu wa waangalizi wa toleo hubaki tofauti; kagua hundi na risiti zao zinazotumika kwa kujitegemea. Amri tuli za mwangalizi kamili zinatangazwa katika `config/quality/release-green-static-profile.json`, ikijumuisha `audit:deps`, uteuzi wa jaribio la mutation na ukaguzi wa tafsiri. Kipakiaji huthibitisha amri za npm dhidi ya package.json na matamko CI/Quality yaliyowekwa mfano; inakataa kuteleza badala ya kutekeleza tokeni za ganda kama hoja. Kichanganuzi kinachohitajika pato la SKIP/INCOMPLETE haliwezi kuanzisha PASS. Wasifu hurekodi uondoaji wake wa nje na hauchukui nafasi ya chanjo iliyopangishwa, alama za majaribio, kifurushi au ushahidi wa matumizi. Hesabu ya nathari hapa chini ni marejeleo, sio uthibitisho kwamba lango liliendeshwa.

Hati huishi chini ya `scripts/check/` (milango ya sera) na `scripts/quality/` (injini ya ratchet). Chanzo cha ukweli cha CI ni `.github/workflows/ci.yml`.

### Toa njia ya haraka PR (`quality.yml`)

`.github/workflows/quality.yml` inakamilisha CI kwenye main/release PRs, inasukuma hadi `main`, kutuma na kuunganisha vikundi. PRs tumia ukaguzi wa haraka uliochujwa. Muundo wa nakala uliozimwa kabisa uliondolewa; hundi halisi build/package/boot zinabaki CI. Kitengo cha kitengo na vitest huendeshwa tu katika CI (`Unit Tests (N/16)` na `Vitest`).

| Kazi                                             | Upeo                                                                                                                                           | Kuzuia              |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API refs na hati-zote                                                                                                           | Ndiyo               |
| `Fast Quality Gates`                             | Kanuni PRs; ukaguzi wa tuli hakuna kazi ci.yml inayoendeshwa, ratchets za nambari mpya, ratchet TS7, vipimo vya ndugu waliosahaulika (ushauri) | Ndiyo               |
| `Impacted unit tests (TIA shadow)`               | Kanuni PRs; kitengo hujaribu athari za mabadiliko, kama ushahidi wa #8084 (nje `Gate / Quality`)                                               | Hapana              |
| `Merge integrity (changelog + generated skills)` | PRs zisizo na rasimu; changelog na upatanishi wa ujuzi unaozalishwa                                                                            | Ndio, pamoja na uma |

#### Ripoti ya majaribio ya ndugu waliosahau

`npm run check:forgotten-sibling-tests` huendesha kama hatua ya ushauri ya `Fast Quality Gates` na hutumia tena kisuluhishi cha uingizaji nyuma ya ramani ya athari ya majaribio. Kwa kila sehemu ya uzalishaji iliyobadilishwa, huripoti misururu ya `changed module/symbol -> static consumer -> candidate sibling test` bainifu wakati jaribio la mtahiniwa halipo kwenye tofauti ya ombi la kuvuta. Muhtasari wa Markdown na matokeo JSON huhifadhiwa kama vizalia vya utendakazi vya `forgotten-sibling-tests` kwa ajili ya kurekebishwa kabla ya uchapishaji wowote wa kuzuia.

Usafirishaji upya wa mapipa na uagizaji dhabiti ni uchunguzi wa azimio pekee; kamwe hazitengenezi ugunduzi wa kuzuia. Vighairi vilivyopitiwa vinapatikana katika `config/quality/forgotten-sibling-allowlist.json`. Kila ingizo lazima lipe jina la mtumiaji na jaribio la mgombea, litoe sababu mahususi, na liunganishe suala la GitHub au ombi la kuvuta. Maingizo yenye hitilafu yameshindwa kufungwa. Vighairi haviwezi kukandamiza jaribio la mtahiniwa lililofutwa au tofauti inayoongeza `.skip`/`.todo`; madai kudhoofika na ufunikaji mwingine hubakia kumilikiwa na lango `check:test-masking` linalojizuia.

### Kazi: `lint`

Huendesha mabadiliko ya msimbo katika PRs iliyokubaliwa hadi `main` au `release/**`. Vitalu vinaunganishwa kwenye kushindwa.

| Hati (`npm run ...`)              | Inathibitisha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Kuzuia                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | toleo la Node.js liko ndani ya safu inayotumika                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ndiyo                                   |
| `check:cycles`                    | Uagizaji wa mduara kote katika `src/` + `open-sse/` (kulingana na AST, tsconfig `paths` imetatuliwa). Bare hutoka 1 wakati wowote mzunguko wowote upo (imeshindwa-imefungwa tangu #15281) na kuorodhesha SCCs. `check:cycles:ratchet` (kile CI inaendesha) huzuia hesabu inapozidi dari `metrics.cycles` katika `quality-baseline.json` — kwa sasa 14, `direction: down`, kwa hivyo inaweza tu kuanguka (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ndio (ratchet)                          |
| `check:boundary`                  | uunganishaji wa `open-sse → src` : uagizaji wa kipekee wa faili-kwa-faili kutoka kwa injini hadi kwenye programu (`scripts/quality/measure-boundary.mjs`; orodha ya ukingo ni urejeshaji wa v4 core/module-split ). Ripoti ya ushauri ya Bare = (sawa na `quality:boundary`). `check:boundary:ratchet` (nini CI inaendesha, pia katika kitanzi cha `quality.yml` cha milango ya haraka-haraka) huzuia wakati hesabu inapozidi dari `metrics.boundaryOpenSseToSrc` katika `quality-baseline.json` — iliyopandwa kwa kipimo cha 771, `direction: down`; `--update` hupunguza tu; jamaa-msingi kwenye PRs (`--base-ref`, tazama hapa chini)                                                                                                                                                                                                                                                                                                                                   | Ndio (ratchet)                          |
| `check:route-validation:t06`      | Zod schema zilizopo kwenye njia zote (Sera ya Kiwango cha 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ndiyo                                   |
| `check:any-budget:t11`            | hesabu `@ts-expect-error // any` haizidi bajeti (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ndiyo                                   |
| `check:provider-consistency`      | Kila mtoa huduma katika `providers.ts` ana ingizo linalolingana katika `providerRegistry.ts` (na kinyume chake, ndani ya orodha ya ruhusa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ndiyo                                   |
| `check:model-lifecycle`           | Jedwali tatu za uelekezaji zinazodumishwa kwa mkono hukaa sawia na muhtasari wa mzunguko wa maisha uliowekwa (#11503): `FITNESS_TABLE` (`taskFitness.ts`) hupata alama zozote za kitambulisho ambacho `REGISTRY` inaweza kuelekeza; kila lengo la `BUILT_IN_ALIASES` lipo katika `REGISTRY` na halipo kwenye muhtasari wa kitambulisho kilichostaafu; kila kitambulisho kilichostaafu bado katika `REGISTRY` kinatumwa au kuorodheshwa katika `allowedRetiredInCatalog`; na hakuna chanzo au shabaha `DEFAULT_DEGRADATION_MAP` inaonekana imestaafu katika muhtasari huo. Hii haithibitishi kuwa mtindo unahudumiwa kwa sasa na mkondo wa moja kwa moja wa juu. — ya nje ya mtandao inalinganishwa dhidi ya `config/quality/model-lifecycle.json`, iliyoonyeshwa upya kwa mkono na `npm run quality:refresh-model-lifecycle` (mtandao; haujaunganishwa kwenye CI). `allowedRetiredInCatalog` ni ratchet ya kuchoma-chini: ongeza kiingilio tu na suala la ufuatiliaji.     | Ndiyo                                   |
| `check:fetch-targets`             | Kila `fetch("/api/...")` katika `src/` ya upande wa mteja hutatua kuwa `route.ts` halisi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo                                   |
| `check:deps`                      | Sehemu zote za `npm install` -able katika kila `package.json` kwenye repo ziko `dependency-allowlist.json`; vifurushi vipya ambavyo havijabandikwa au vilivyotiwa alama kwenye alama                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ndiyo                                   |
| `audit:deps`                      | ukaguzi wa npm wa faili zote tano za kufuli zinazojitegemea (root, Electron, OpenCode plugins v1/v2 na mtoaji). Ushauri wa hali ya juu na muhimu huzuia ombi la kuvuta ambalo hubadilisha `package.json` au `package-lock.json` ya mizizi hiyo, na kila uendeshaji usio wa PR (Kijani cha Kutolewa kwa usiku hufungua nyekundu-msingi); maombi mengine ya kuvuta hupata onyo. Vighairi vilivyopitiwa, vinavyokwisha muda wake katika `config/quality/dependency-audit-exceptions.json` (iliyoshirikiwa na `check:vuln-ratchet`) vinaweza kujumuisha mashauri yaliyoorodheshwa, yasiyo ya muhimu ya kifurushi cha dev-pekee; tazama "Vighairi vya ushauri wa utegemezi" hapa chini. Ukaguzi uliokosekana au umeshindwa ni INCOMPLETE na kuzuia. Heshi na ripoti za kufuli kwa kila wigo huhifadhiwa.                                                                                                                                                                        | Ndiyo                                   |
| `check:lockfile`                  | Uadilifu wa kila `package-lock.json` inayofuatiliwa (mizizi, Electron na vifurushi vya OpenCode ) — sajili ya https, chembechembe za uadilifu, anwani zinazolingana na jina la kifurushi, hakuna ubatilifu wa seva pangishi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ndiyo                                   |
| `check:licenses`                  | SPDX orodha ya vibali vya leseni kwa tegemezi za uzalishaji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ndiyo                                   |
| `check:tracked-artifacts`         | Hakuna mabaki ya ujenzi / ulinganifu wa `node_modules` uliojitolea (pia huendeshwa kwa dhamira ya awali ya husky; kusukuma kabla ni nyepesi kwa makusudi — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ndiyo                                   |
| `check:ai-attribution`            | No AI/bot `Co-Authored-By` trailer or AI-generation footer in PR commits, title or body — Hard Rule #16 (in the `quality.yml` fast-gates loop for PR→`release/**` — reads the event payload, no-op off PRs — and a PR-only step in `ci.yml` lint for PR→`main`; also the husky `commit-msg` hook; human co-authors allowed; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ndiyo (inapohitajika)                   |
| `check:vitest-exclusions`         | Kila kutengwa kwa Vitest kunataja suala la ufuatiliaji na inaonekana katika `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ndiyo                                   |
| `check:file-size`                 | Chanzo faili (`.ts`/`.tsx` katika `src/`, `open-sse/`, `electron/`, `bin/`) hukaa ndani ya `cap` na faili za majaribio (`*.test.ts(x)`) ndani ya `testCap`; faili zilizogandishwa katika `file-size-baseline.json` (`frozen` / `testFrozen`) hazipaswi kupita ukubwa wao uliorekodiwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ndiyo                                   |
| `check:error-helper`              | Majibu ya makosa katika matumizi ya executors/handlers `buildErrorBody()` / `sanitizeErrorMessage()` ( Kanuni Ngumu #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo                                   |
| `check:migration-numbering`       | Majina ya faili za uhamiaji: mfululizo wa zamani `001`–`241` umegandishwa na faili mpya `YYYYMMDDHHMMSS_<description>.sql`. Kinyume na msingi wa PR inakataa uhamaji ulioondolewa, uliopewa jina jipya bila ingizo la uoanifu, na usio wa mpangilio au uliohaririwa ambao schema yake ya mwisho haisafiri. Pia huendesha ndoano ya husky kabla ya ahadi wakati ahadi inaweka faili chini ya `src/lib/db/migrations/` (majina, nakala na safu zilizogandishwa tu; kulinganisha na msingi hukaa CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ndiyo                                   |
| `check:public-creds`              | Hakuna OAuth `client_id`/`client_secret` au funguo za Wavuti za Firebase nje ya `publicCreds.ts` (Kanuni Ngumu #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ndiyo                                   |
| `check:db-rules`                  | Hakuna SQL mbichi nje ya moduli `src/lib/db/` ; hakuna pipa-uagizaji kutoka `localDb.ts` (Kanuni Ngumu #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ndiyo                                   |
| `check:known-symbols`             | Watekelezaji watoa huduma, mikakati ya uelekezaji na watafsiri waliosajiliwa katika jedwali lao la kutuma hulingana na faili zilizo kwenye diski — hakuna alama za yatima au ambazo hazijatangazwa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ndiyo                                   |
| `check:route-guard-membership`    | Kila njia inayozalisha mchakato wa mtoto imeainishwa na `isLocalOnlyPath()` (Kanuni Ngumu #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ndiyo                                   |
| `check:test-discovery`            | Kila faili ya `*.test.ts` / `*.spec.ts` kwenye repo inakusanywa na angalau mkimbiaji mmoja wa majaribio (ratchet: orodha ya watoto yatima katika `test-discovery-baseline.json` inaweza tu kupungua)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ndiyo                                   |
| `check:test-tla-order`            | Hakuna faili `node:test` iliyo chini ya `tests/unit` inayosajili jaribio, kufikia kiwango cha juu `await`, kisha kusajili zaidi (#18045; ratchet: `test-tla-order-allowlist.json` inaweza tu kupungua)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ndiyo                                   |
| `check:agent-skills-sync`         | Vizalia vya programu vya ujuzi wa mawakala vinalingana na katalogi yao ya chanzo (hakuna mteremko). Hali ya kutolewa hukagua kila ujuzi; kipengele PR ( modi ya `pr` ) hukagua ujuzi pekee ambao maandishi yake huhariri — tazama [Faili Zilizozalishwa na misingi inayotokana](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ndiyo (inapohitajika)                   |
| `check:provider-asset-provenance` | Mtoa huduma logos/assets kubeba ingizo la asili lililorekodiwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ndiyo                                   |
| `lint:json`                       | JSON faili za usanidi huchanganua na kukidhi sheria za repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ndiyo                                   |
| `typecheck:core`                  | TypeScript mkusanyiko bila makosa (maonyo ya ushauri tu)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo                                   |
| `typecheck:noimplicit:core`       | `noImplicitAny` — mtazamo wa mbele; tovuti nyingi za simu zilizokuwepo bado zinahitaji maelezo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Ushauri** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` iliyopangwa hadi `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s orodha ya ruhusa iliyoratibiwa ya faili 27 haijumuishi dashibodi yoyote TSX, na `next build` haiangazii kamwe (`next.config.mjs` seti `ignoreBuildErrors: true`), kwa hivyo urejeleaji wa vitambulisho vya yatima hapo (#6625/#6909 CI. ) Hutofautiana dhidi ya hesabu ya msingi per-file/per-TS-code iliyogandishwa (`config/quality/dashboard-typecheck-baseline.json`, muundo wa utekelezaji wa zamani kama `check:known-symbols`) — hitilafu za NEW pekee zaidi ya hesabu ya msingi hushindwa lango; punguza na `--update` wakati kosa lililokuwepo limerekebishwa.                                                                                                                                                                                                                                                                                                                       | Ndiyo                                   |
| `check:build-typecheck`           | Aina ya uzalishaji wa programu nzima huangalia `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), orodha ya vibali vya faili 27 za uso wa `typecheck:core` na lango la dashibodi halifuniki. Inatofautiana dhidi ya `config/quality/build-typecheck-baseline.json`; hesabu mpya au iliyoinuliwa kwa-(faili, nambari) haifaulu, hesabu ya chini inakuuliza uchague. `--update` inakataa ilhali uendeshaji una jozi mpya au iliyoinuliwa isipokuwa `--force-regressions` ipitishwe, na inakataa faili mpya iliyonyamazishwa isipokuwa `--force-nocheck` haijapitishwa, kwa hivyo kupanua msingi ili kupata kijani kibichi na kutoa ukimya wa kudumu ni vitendo viwili tofauti vya kimakusudi. `--force` tupu imekataliwa. Pia huchanganua wigo wa ujenzi wa `@ts-nocheck` dhidi ya `config/quality/ts-nocheck-baseline.json`, kwa sababu faili inayoitumia huripoti uchunguzi wowote na vinginevyo isingeonekana kwa kila lango. | Ndiyo                                   |

#### Programu mbili za cheki hujibu tofauti

`typecheck:core` na `check:build-typecheck` hukusanya programu tofauti chini ya chaguo tofauti, na faili sawa inaweza kuwa safi katika moja na kamili ya makosa katika nyingine.

`tsconfig.build.json` inaweka `"strict": false`, kwa hivyo `noImplicitAny` imezimwa. Mipangilio ya msingi inakusanya orodha ya ruhusa ya faili 27 iliyoratibiwa na chaguo kali zaidi na hufuata grafu ya kila ingizo, kwa hivyo faili ambazo hazionekani kamwe kwenye mpango wa ujenzi bado huangaliwa hapo.

Matokeo ni muhimu wakati wa kuhukumu ikiwa faili imechapishwa:** utambuzi wa sifuri chini ya `check:build-typecheck` haimaanishi sifuri** . Kuondoa `@ts-nocheck` kutoka kwa faili 26 kulionyesha 23 kati yao safi kwenye programu ya ujenzi; kumi na sita kati ya hizo zilijitokeza kama makosa 120 - yoyote katika ile kali. Angalia zote mbili kabla ya kuita faili safi.

### Kazi: `quality-gate`

Huendesha baada ya `lint` (inasoma ripoti ESLint ya lint job), sambamba na shards za kitengo na `test-coverage`: haingojei chanjo. Vitalu vinaunganishwa kwenye kushindwa.

| Hati                         | Inathibitisha                                                                                                                                                                                   | Kuzuia                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `quality:collect`            | Hutoa `quality-metrics.json` ( hesabu ESLint warning/error kutoka ripoti ya lint job, OpenAPI na i18n UI chanjo; hakuna ripoti ya chanjo katika kazi hii)                                       | Ndio (mto wa juu wa ratchet) |
| `quality:ratchet`            | Kila kipimo katika `quality-baseline.json` isipokuwa `coverage.*` haijarudi nyuma (`--allow-missing --except coverage.`; maonyo ya ESLint ≤ msingi)                                             | Ndiyo                        |
| `check:duplication`          | Urudiaji wa msimbo (jscpd@4) hauzidi msingi katika `quality-baseline.json`                                                                                                                      | Ndiyo                        |
| `check:complexity`           | Utata wa saiklomatiki ya kiwango cha faili hauzidi kikomo (msingi ESLint `complexity` + `max-lines-per-function`)                                                                               | Ndiyo                        |
| `check:cognitive-complexity` | Utambuzi wa utata ratchet (`eslint-plugin-sonarjs`) — tofauti kupita ESLint ; CI inaendesha zote mbili zilizounganishwa kama hatua moja `check:complexity-ratchets`                             | Ndiyo                        |
| `check:dead-code`            | Uhamisho usiotumika / ratchet ya faili (knip) hairudi nyuma dhidi ya msingi                                                                                                                     | Ndiyo                        |
| `check:compression-budget`   | Bajeti ya kiwango cha mfinyazo — sakafu za akiba za tokeni kwa kila injini lazima zisirudi nyuma                                                                                                | Ndiyo                        |
| `check:type-coverage`        | Ratchet iliyoandikwa kwa asilimia (`type-coverage`) hairudi nyuma; kwa kiasi kikubwa inachukua `typecheck:noimplicit:core`                                                                      | Ndiyo                        |
| `check:codeql-ratchet`       | Fungua hesabu ya tahadhari ya CodeQL hairudi nyuma (husoma kupitia `gh api`; ruka kwa neema bila ishara) — onyesha upya mwanguko na kichochezi cha mwongozo: tazama "CodeQL ratchet" hapa chini | Ndiyo                        |
| `check:type-scale-ratchet`   | Kiwango cha aina ya kit: ukubwa chini ya 12 px na `font-bold` katika `src/` kwenda chini tu (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pia katika ndoano ya kabla ya ahadi                | Ndiyo                        |

#### Ratchet ya chanjo inaendesha `test-coverage`

Vipimo vya `coverage.*` vya `quality-baseline.json` havihukumiwi katika `quality-gate`. Kazi ya `test-coverage` ("Chanjo") inaihukumu yenyewe, mara tu baada ya hatua inayounda ripoti iliyounganishwa (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` huweka vipimo ambavyo jina lake huanza na kiambishi awali, `--except <prefix>` huweka kila metriki nyingine (`scripts/quality/lib/metric-filter.mjs`). Kwa `--only coverage.` mkusanyaji husoma muhtasari wa chanjo na hakuna kitu kingine chochote: hakuna kutembea ESLint na hakuna bandia ya pamba, kwa hivyo `test-coverage` haitegemei `lint`.
- Uendeshaji katika `test-coverage` ni mkali: hauna `--allow-missing`, kwa hivyo metriki ya `coverage.*` ya msingi ambayo ripoti haibebi inashindwa kazi. Kichujio ambacho hakiteuli kipimo cha msingi (typo katika kiambishi awali) hutoka kwenye 2 badala ya kupita na vipimo sifuri.
- Kila kipimo cha msingi kinahukumiwa kwa moja ya kazi mbili haswa; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` husoma msingi na `ci.yml` na kushindwa wakati vipande viwili vinapoingiliana au kuacha kipimo nje.

Kwa nini mgawanyiko: `quality-gate` ilikuwa ikingoja `test-coverage` pekee ili kusoma muhtasari wa chanjo, ambao uliweka kazi nzima mwishoni mwa njia muhimu CI, na `--allow-missing` yake iligeuza ripoti ya chanjo isiyokuwepo kuwa safu ya chanjo iliyorukwa. Ratchets za kuamua sasa zinaendesha chochote kitakachotokea kwa shards za kitengo au kazi ya kufunika. Urejeshaji wa chanjo hushindwa kazi ya `test-coverage` (angalia "Coverage"), sio tena "Quality Ratchet".

#### Chanjo ya kitengo: imeunganishwa kwa kila shard

Kila `test-unit` shard hukunja ufunikaji wake mbichi wa V8, na `test-coverage` hukunja matokeo 16 kwenye ripoti inayoamua. Kwenye kila tukio (ombi la kuvuta, kushinikiza, mgombeaji wa foleni, `merge_group`, kutuma):

- kila shard huendesha safu kwa ufunikaji mbichi wa V8, huifunga (`prepare-v8-coverage.mjs pack`), hukunja vizalia vya programu vilivyotiwa muhuri kuwa mkusanyiko mmoja wa sehemu (`prepare-v8-coverage.mjs merge-shard`, pamoja na kiingilio, uthibitishaji na mikunjo `prepare` hutumia) na kuipakia kama `coverage-partial-<attempt>-<shard>`. Sehemu hubeba faili mbichi iliyotiwa muhuri ambayo ilikunjwa kutoka (`pack-manifest.json`, byte for byte). Shard ya kijani haipakii chochote kingine; red shard bado inapakia faili zake mbichi kama `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` huchagua mtayarishaji wa kila shard kwa `select-v8-coverage.mjs <receipt> 16 partial` (jaribio la hivi punde zaidi la shard, limefaulu, pamoja na upakiaji wake, kuunganisha na kupakia hatua zilizofanywa: sheria ambayo vizalia vya zamani vibichi vilifuatwa, chini ya sera yake ya upokeaji `v8-shard-partial-provenance-v1`), inapakua sehemu hizo 16 kwa kitambulisho cha vizalia vya programu, kuzikunja (`prepare-v8-coverage.mjs combine` the c8hold) na kuripoti rejeshi juu.

Inashindwa kufungwa. `combine` husimamisha kazi kabla ya c8 kufanya kazi wakati sehemu inakosekana, ni ya jaribio lingine, kukimbia au mgombea, ilibadilishwa (iliyojaa au mbichi ya heshi), ni vizalia mbichi vilivyo chini ya jina la sehemu, sio risiti iliyochagua, iliunganishwa chini ya mzizi mwingine wa malipo kuliko zingine, au inasema pembejeo mbichi, baiti au vyanzo vya mtahiniwa hubeba vyanzo vingine. `prepare` na `merge-shard` zinakataa sehemu chini ya jina la vizalia mbichi, na kila shard inayotarajiwa lazima iambatane na kifaa. Cheki dhidi ya faili ya maelezo iliyotiwa muhuri ni ya kutangaza: inathibitisha kwamba sehemu na faili ya maelezo inayoibeba inakubaliana, si kwamba sehemu ilikunjwa kutoka kwenye faili hizo mbichi, kwa hivyo sehemu iliyoghushiwa na kufungwa tena kwa pasi ya wazi inayolingana, kama vibaki vya kughushi ghafi vilivyopitishwa hapo awali. `tests/unit/build/v8-shard-partials.test.mjs` na `tests/unit/build/v8-partial-selection.test.mjs` bandika kukataa; `tests/unit/build/ci-coverage-per-shard.test.mjs` hubandika mtiririko wa kazi na huendesha hatua zake mwisho hadi mwisho.

Imepimwa kwa kukimbia halisi (46251359087 na 46277472990): sehemu ina uzito wa MB 25-29 ambapo vizalia vya ghafi vya shard vilikuwa na uzito wa GB 2.6–2.8. Shard huchukua 40-70 s zaidi: `merge-shard` inachukua 55-90 s na upakiaji ghafi badala yake ilichukua 15-26 s. Sehemu ya polepole iliyopimwa kwa kuunganisha ndani ilichukua dakika 27.8, takriban 7 chini ya kikomo cha `test-unit` cha 35 (kwenye kila tukio). Hatua ya kuunganisha ina dari mbili, kwa hivyo muunganisho uliotundikwa hushindwa hatua hiyo na shard bado huhifadhi faili zake mbichi: amri inaendesha chini ya `timeout --kill-after=30s 300` ndani ya ganda la kazi, na `timeout-minutes` ya dakika 6 hukaa kama sehemu ya nyuma ya wakala. Dari ya wakala pekee haikuwaka wakati shard 3 ya mgombea b156 iliponing'inia (kazi 142010779551, iliyoghairiwa kwa kikomo cha kazi dakika 30 baadaye). Lundo lake ni 2048 MB kwa kutengwa kwa V8: uzi kuu na hadi nyuzi 4 za uthibitishaji hukaa ndani ya 16 GB ya mkimbiaji, ambapo 8192 MB kila moja inaruhusiwa 40 GB. Muda unarudi katika `test-coverage`: haipakui tena vizalia mbichi (126–259 s; 211 MB za sehemu badala ya 21.8 GB), haiachii tena diski ya mkimbiaji kwanza (sekunde 52–147; mkimbiaji mwenyeji alikuwa na GB 87 bila malipo na hakuripoti tena hatua hiyo), ambayo ilikimbia tena. lango + + 711-764 s; `combine` ilichukua 26–29 s.

**Mabadiliko moja katika nambari.** Mkunjo wa per-shard unakubaliana na mkunjo kamili wa kila ingizo mbichi kwenye hesabu ya utekelezaji katika kila utendakazi wa kila chaguo la kukokotoa (matumizi 87,079 ikilinganishwa na utendakazi huo, hakuna yenye hesabu tofauti), na kadhalika taarifa, mistari na utendaji, ambazo zilikuwa sawa. Haikubaliani juu ya jinsi safu zilizo karibu zinavyowekwa: maktaba ya kuunganisha huunganisha safu zilizo karibu za hesabu sawa katika kila hatua, kwa hivyo kuota kunategemea mpangilio ambao sampuli hukutana, na c8 huhesabu tawi moja kwa kila safu. Katika mwendo huo sehemu ya kukunja ya kila sehemu ilihesabu matawi 1,360 yaliyofunikwa zaidi na matawi 1,359 zaidi kwa jumla: 84.86% ikawa 84.93% (+ 0.07 point). Ni mabadiliko ya mara moja ya mbinu, si kelele: kupanga upya ingizo sawa za mkunjo kamili kulisogeza hesabu ya tawi lake kwa angalau 5 kati ya 10,838 kwenye sampuli ya faili 159 ghafi. Ratchet ya chanjo haisogei kwa sababu yake: `coverage.branches` (msingi 65.08, mwelekeo juu) inashindwa tu kwa kushuka, na `--require-tighten` ni ya ushauri wakati `_policy.requireTighten` ni `false` (awamu ya kasi). Msingi hupimwa upya na toleo, kamwe na mabadiliko haya.

**Jinsi swichi iliamuliwa.** Hadi swichi uunganisho wa kila-shard ulienda kwenye kivuli kwenye maombi ya kuvuta, karibu na mkunjo kamili, na `scripts/ci/compare-v8-coverage-shadow.mjs` ililinganisha hizo mbili (kibaki `coverage-shadow-compare`, kilichohifadhiwa kwa siku 14). `acceptable` yake pia ilihitaji jumla ya tawi kukaa ndani ya kelele ya utaratibu uliopimwa (0.05% ya rejeleo), ambayo tofauti ya kiota hapo juu inazidi kwa ujenzi, kwa hivyo kigezo cha swichi ni `equivalent`: pembejeo sawa, hati, kazi na ramani za chanzo, hesabu sawa katika kila kukabiliana, na taarifa, mistari na kazi sawa. Mkunjo kamili (`prepare`, ambao `select-v8-coverage.mjs` bado hutumika wakati hakuna aina iliyotajwa) na ukaaji wa kulinganisha kwa matumizi ya ndani: kukunja mabaki mbichi yale yale yaliyotiwa muhuri kwa njia zote mbili na ulinganishe.

**Kikomo kinachojulikana.** Sehemu haibebi uthibitisho wa mabadiliko, kwa hivyo `combine` haiwezi kuangazia mpangilio wa shard moja ya chanzo kwenye ya nyingine: inakataa sehemu zilizounganishwa chini ya mizizi tofauti ya malipo mbele (`partial-checkout-roots-differ`). Wakimbiaji waliopangishwa huangalia chini ya njia moja, kwa hivyo shards huko kamwe hazitofautiani. Tofauti ya hifadhi ambayo hutuma shards za majaribio ya ombi la kuvuta kwa nafasi zinazojisimamia (zimezimwa tangu 2026-10-28) huziendesha chini ya njia tofauti: zimewashwa, kazi ya Ufunikaji wa kila ombi kama hilo la kuvuta hushindwa na kukataa huko hadi sehemu zichukue ushahidi huo (`docs/ops/RUNNER_BOX.md`).

Kesi moja inajulikana kubadilisha hesabu za utekelezaji: sampuli ya kiwango cha utendaji (hakuna maelezo ya kizuizi) ambayo hubeba hesabu. V8 huripoti utendakazi bila maelezo ya kizuizi tu wakati hazijawahi kukimbia, na hakuna iliyo na hesabu iliyoonekana katika sampuli za kazi 171,000 halisi; muunganisho wa nyongeza ungeweka hesabu ya sampuli mbili za kwanza kama hizo, kwa hivyo matokeo yangetegemea ni sampuli zipi zinazokutana kwanza.

### Kazi: `quality-extended`

Kazi iliyochanganywa, isiyo na kiwango cha kazi `continue-on-error`: hatua inayopita `--ratchet` inashindwa kazi kwenye regression iliyopimwa vs `quality-baseline.json`. `check:circular-deps` pekee na hatua ya kusakinisha kichanganuzi ndizo za ushauri (ngazi ya hatua `continue-on-error: true`). Vichanganuzi vya nje husakinisha kupitia `gh release download`; `check:secrets` kujiruka (kutoka 0) wakati gitleaks haipo, wakati `check:vuln-ratchet`, `check:workflows` na `check:openapi-breaking` hushindwa kufungwa wakati kipimo chao kinakosekana.

| Hati                     | Inathibitisha                                                                                                                                                                                                                         | Kuzuia                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Hakuna utegemezi wa mviringo (dpdm)                                                                                                                                                                                                   | **Ushauri**                                              |
| `check:bundle-size`      | Ukubwa wa kifungu hauzidi kofia; saizi isiyoweza kupimika inashindwa pia                                                                                                                                                              | **Kuzuia na --ratchet**                                  |
| `check:secrets`          | Uchanganuzi wa siri (gitleaks) — huruka ikiwa binary haipo                                                                                                                                                                            | **Kuzuia na --ratchet**                                  |
| `check:vuln-ratchet`     | Udhaifu wa utegemezi (osv-skana) hairekebishi — `--ratchet` inashindwa kama INCOMPLETE (kutoka 2) ikiwa haijapimwa.                                                                                                                   | **Kuzuia na --ratchet**                                  |
| `check:workflows`        | pamba ya mtiririko wa kazi (actionlint + zizmor); vichanganuzi vya missing/broken, ripoti batili au msingi unaokosekana wa ratchet hushindwa kama INCOMPLETE. Matokeo sahihi yanafuata sera ya strict/advisory/ratchet iliyochaguliwa | Utekelezaji unahitajika; zizmor ratchet kuzuia katika CI |
| `check:openapi-breaking` | Mkataba wa API wa umma dhidi ya ahadi za tukio lililobandikwa (PR unganisha-msingi, sukuma kabla, unganisha msingi wa kikundi; scheduled/manual lipa mzazi wa kwanza); kipimo kinachohitajika kinashindwa kufungwa                    | **Kuzuia na --ratchet**                                  |

#### Chanjo ya siri ya skanning na historia ya Git

`check:secrets` huchanganua orodha ya saraka iliyo na mipaka (`SECRET_SCAN_DIRS`) pamoja na, katika saraka ya muda, faili zilizofuatiliwa kwenye mzizi wa hazina. Orodha hiyo inajumuisha `tests/` na `docs/`. Saraka ya mizizi ya muda huzuia `node_modules/` na saraka nyingine nje ya safari, kwa hivyo lango lisalie ndani ya bajeti ya muda wa kazi. Jaribio la urejeshaji halifaulu wakati mojawapo ya maeneo haya yanapoondolewa kwenye tambazo. Thamani bandia zinazojulikana katika urekebishaji wa majaribio na mifano ya hati zimeorodheshwa kibinafsi `.gitleaks.toml`, kila moja ikiwa na sababu yake; thamani mpya bado inahesabiwa kama matokeo.

Historia kamili ya Git ni** sivyo** imechanganuliwa kwa ratiba. Uchanganuzi wa CI work-tree unashughulikia kila eneo linalofuatiliwa hapo juu na utaftaji wa `--staged` wa kabla ya kujitolea unashughulikia faili zilizowekwa kwa hatua za kila ahadi, lakini hakuna madai ya kufunika historia. Matembezi ya mara kwa mara ya historia `gitleaks git` yangeondoa tena kila blob ya kihistoria kwa kila kukimbia, ingehitaji msingi wake wa marekebisho ya majaribio ambayo njia zake zimebadilika tangu zilipofanywa, na hukua bila kufungwa kadiri historia inavyokua; kwamba gharama inayoendelea haikukubaliwa kwa lango hili. Ikiwa uvujaji unashukiwa katika historia, endesha `gitleaks git` ndani ya nchi dhidi ya masafa yaliyoathiriwa na uzungushe kitambulisho.

### Kazi: `docs-sync-strict`

Huendesha hati au mabadiliko ya msimbo katika PRs iliyokubaliwa hadi `main` au `release/**`. Vitalu vinaunganishwa kwenye kushindwa. Kazi ya `docs-gates` katika `quality.yml` pia inaendesha `check:docs-all` kwa mabadiliko hayo.

| Hati                           | Inathibitisha                                                                                                                                                                       | Kuzuia                              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:docs-all`               | Meta-lango linaloendesha milango midogo 6 hapa chini kwa mfuatano                                                                                                                   | Ndiyo                               |
| ↳ `check:docs-sync`            | uthabiti wa toleo la CHANGELOG na OpenAPI, vioo vikali `llm.txt` wakati PR inapohariri mzizi, na kioo kamili hukagua katika hali ya kutolewa.                                       | Ndiyo                               |
| ↳ `check:docs-counts`          | Hesabu katika nathari (idadi ya watoa huduma, hesabu ya uhamiaji, n.k.). Njia mbili: `pr` kwenye kipengele PRs, `release` mahali pengine — tazama "Thamani zinazotokana" hapa chini | Ndiyo                               |
| ↳ `check:env-doc-sync`         | Kila env var katika `.env.example` imeandikwa katika jedwali la hati, na kinyume chake                                                                                              | Ndiyo                               |
| ↳ `check:deprecated-versions`  | Matoleo ya Bendera yanayohusishwa kwa uwazi na OmniRoute (3.6.x na awali). Hupuuza tarehe.                                                                                          | Na `--strict` pekee                 |
| ↳ `check:doc-links`            | Viungo vya alama za ndani katika hati hutatua kwa faili halisi ( fomu ya `[text]`/`(path)` )                                                                                        | Ndiyo                               |
| ↳ `check:fabricated-docs`      | Njia, env vars, amri za CLI, majina ya ndoano, na njia za faili zilizotajwa katika hati zipo kwenye msingi wa msimbo. Lango gumu kupitia `--strict`; laini-kushindwa bila bendera.  | Ndio (kupitia `--strict` katika CI) |
| `check:cli-i18n`               | CLI `t()` funguo zipo katika `bin/cli/locales/en.json` (modes zote mbili); pt-BR / zh-CN / zh-TW usawa na `en.json` katika hali ya kutoa pekee                                      | Ndiyo                               |
| `check:openapi-coverage`       | OpenAPI spec inashughulikia angalau sakafu iliyosawazishwa ya njia halisi                                                                                                           | Ndiyo                               |
| `check:openapi-security-tiers` | Ufafanuzi wa kiwango cha usalama katika `openapi.yaml` unalingana na uainishaji wa `routeGuard.ts`                                                                                  | **Kuzuia (mwelekeo mmoja)**         |
| `check:openapi-routes`         | Kila njia katika `openapi.yaml` hutatua hadi `route.ts` halisi (anti-hallucination)                                                                                                 | Ndiyo                               |
| `check:docs-symbols`           | Kila marejeleo ya `/api/...` katika `docs/**/*.md` huamua kuwa `route.ts` halisi (anti-hallucination)                                                                               | Ndiyo                               |
| `i18n translation drift`       | vioo vya `docs/i18n/**` dhidi ya ushauri wa `.i18n-state.json` — juu ya PRs (vioo huonyeshwa upya na wimbi la kutafsiri), kali wakati wa kusukuma na usiku.                         | **Ushauri** kwenye PRs              |

#### Vioo vya kutafsiri ni faili zinazotokana ( modi ya PR dhidi ya hali ya kutolewa)

Wimbi la tafsiri (`docs/i18n-*` / `chore/i18n-*`, ikijumuisha `i18n-mirror-refresh.yml` iliyoratibiwa ) na toleo onyesha upya vioo vilivyotafsiriwa na `.i18n-state.json`. Kipengele PRs kinachobadilisha mzizi `llm.txt` pia weka nakala zake za kiufundi. Milango ya kioo hutatua hali yao kupitia `scripts/check/lib/gateMode.mjs` kwa mpangilio huu, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, kisha tukio la Vitendo. Local huendesha chaguo-msingi kwa `release`.

- `check:docs-sync` huendesha kila hundi katika hali ya kutolewa. hali ya PR hukagua matoleo ya package.json/OpenAPI, vichwa vya CHANGELOG vya mizizi na hati zilizobadilishwa. Tawi kuu lililotangazwa kama mwandishi wa tafsiri katika `config/quality/derived-paths/*.json` husimamia ukaguzi wa vioo vyote kwa makini. PR inayohariri `llm.txt` au nakala zake huendesha ukaguzi mkali `llm.txt`, na PR ambayo huhariri vioo vya CHANGELOG iliyotafsiriwa huendesha ukaguzi mkali CHANGELOG. Kazi zote mbili za hati hutumia mzazi wa kwanza wa Actions PR merge commit kama msingi tofauti. Wakati PR inabadilisha mzizi `llm.txt`, endesha `node scripts/i18n/sync-llm-mirrors.mjs` na utoe matokeo yake na mabadiliko ya mzizi. Kwa PRs nyingine hundi ya uthabiti hustahimili utelezi wa `llm.txt` wa kurithi wakati kila kioo kipo, huweka kitenganishi chake `---` na kubeba aidha mwili wa mizizi au mwili ambao vioo vingi hushiriki.
- `check:pr-derived-paths` huruhusu nakala hizi za kiufundi pamoja na mabadiliko ya `llm.txt` ya mizizi wakati nakala zilizojitolea zinapolingana na utoaji wa kikopi kutoka kwa matoleo msingi, ikijumuisha vichwa vyao vya lugha. Tafsiri nyingine hufuata kanuni zilizopo za kifamilia.
- Ndoano ya ahadi ya awali inaendesha `check-docs-sync.mjs --mode=pr` kwa sababu uendeshaji wa ndani hubadilika chaguomsingi ili kutoa hali, ambapo kioo kichakavu kilichorithiwa kutoka kwa msingi kinaweza kuzuia kila ahadi inayofuata hadi wimbi la tafsiri liende. Sheria hiyo hiyo inatumika kwa lango lolote la ufahamu wa hali inayoendeshwa na ndoano ya Husky, na ndoano inayopita `--mode=pr` na njia za kutolewa hutoa uamuzi mkali.
- Majaribio ya kitengo cha maudhui ya kioo (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) hali ya uchapishaji — inathibitisha kila lugha. Hali ya PR inasisitiza vioo vilivyotumika tu na chanzo cha Kiingereza kulingana na `.i18n-state.json` (heshi ya faili nzima, au sehemu iliyorekodiwa ya sehemu ya pini za majaribio) na kuruka zile za zamani kwa sababu. Ukaguzi wa asili `target_hash` huendeshwa kwa kila eneo katika hali zote mbili. Usafi ni kwa `##` pamoja na sehemu ya nafasi, kitengo `run-translation.mjs` heshi; sehemu ndefu (hesabu ya lango la faili hii ni karibu nusu yake) inamaanisha uhariri wowote ndani yake huacha vioo hivyo vikiwa vimechakaa, na madai yao ya hali ya PR huruka hadi wimbi linalofuata. Nakala ambayo chanzo cha Kiingereza hakina tena inarudi kwenye ulinganisho wa faili nzima.
- `i18n translation drift` — ushauri juu ya PRs, kali juu ya kushinikiza, usiku na kukata kutolewa, hivyo kioo stale hawezi meli katika kutolewa.

`scripts/i18n/sync-llm-mirrors.mjs` (pia inasafirishwa kama `syncLlmMirrors()`, na `--dry-run`) huandika upya vioo `llm.txt` kwenye PR vinavyobadilisha chanzo chao. Kuonyesha upya toleo, wimbi la tafsiri na `i18n-mirror-refresh.yml` iliyoratibiwa pia huiendesha. Uonyeshaji upya ulioratibiwa hutambua mteremko uliorithiwa na kukauka na kusawazisha nakala kabla ya `check:docs-all`.

README SVGs kumi na mbili chini ya `docs/diagrams/` zinazalishwa (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` hutengeneza upya zote). Kila moja ina jaribio la kitengo cha kulinganisha kidogo (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) ambalo halifaulu wakati faili iliyojitolea imechakaa katika hali ya kutolewa; katika PR, `check:generated-artifacts` inahukumu SVG mabadiliko ya PR na mteremko wa msingi unaachwa kwenye uonyeshaji upya wa utoaji (tazama [Faili Zilizozalishwa na misingi inayotolewa](#generated-files-and-derived-baselines-written-at-release) ) — na `check:docs-counts` husoma nambari za kisheria kutoka kwa nodi zao za `<text>` — ndiyo maana hatua ya kubainisha huweka kila mfuatano ulioainishwa kama `<text>` kwenye faili. Ukaguzi wa nambari za kanuni SVG husoma faili zilizoorodheshwa katika `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, pamoja na `public/images/tier-flow-dark.svg` na `tier-flow-light.svg`; madai ya bure-everever, catalog-entry, pool-recurring-pool na mambo ya bao pia yanasoma `promise-pillars.svg`, `free-tier-budget.svg` na `strategies-grid.svg`. Hesabu ambazo jenereta hizi huchota (jumla ya mtoaji, zana za MCP, mikakati ya kuelekeza, watoa huduma bila malipo, ...) hutoka kwa muhtasari wa picha `docs/reference/derived-facts.json` kupitia `scripts/docs/readmeFacts.mjs`, sio kutoka kwa maandishi halisi, kwa hivyo kuunda upya mchoro kwenye tawi lolote huzalisha faili iliyojitolea. `free-tier-budget.svg` huchota safu mlalo zake kutoka kwa muhtasari uleule (`code.freeTierBudget`, muhtasari wa katalogi rekodi za uchunguzi wa ukweli), kwa hivyo mabadiliko ya `FREE_MODEL_BUDGETS` yafikie kadi kwenye uonyeshaji upya unaofuata badala ya kugeuza CI kuwa nyekundu.

### Thamani zinazotokana: njia za lango la `pr` na `release`

Kipengele PR hakiandiki kamwe thamani inayotegemea hali ya msingi wake: mtoa huduma, uhamaji, hesabu za zana za MCP na mikakati, nambari za README SVG, muhtasari wa ukweli. Hatua moja huzirudisha zote, `npm run release:refresh-derived`, zinazoendeshwa na kutolewa na kwa derived-refresh PR. Hivyo** kati ya matoleo msingi ni nyuma ya nambari ya moja kwa moja kwa muundo** , na lango au jaribio linalolinganisha mti na msimbo wa moja kwa moja litakuwa nyekundu kwa kila PR baada ya ndugu kuongeza mtoaji. Kwa hivyo lango ambalo huhukumu maadili yanayotokana huendeshwa katika moja ya njia mbili, kutatuliwa na `scripts/check/lib/gateMode.mjs` (mechi ya kwanza imeshinda):

1. `--mode=pr|release` kwenye mstari wa amri;
2. mabadiliko ya mazingira `OMNIROUTE_GATE_MODE` (`pr` au `release`);
3. moja kwa moja, kutoka kwa tukio la Vitendo GitHub : `pull_request` ambayo kichwa chake si `release/v*`, `merge_group`, au msukumo hadi `omni-queue/**` → `pr`; kila kitu kingine (sukuma, ratiba, kutuma, kutolewa PR `release/v* → main`, kukimbia yoyote ya ndani) → `release`.

Nini `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) inashindwa katika kila hali:

| Hali      | Inashindwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Inahitaji ukweli wa moja kwa moja |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `release` | Kila hundi, usawa mkali dhidi ya ukweli uliokusanywa kutoka kwa mti (tabia ambayo lango lilikuwa nayo kila wakati): hesabu ya zamani, toleo, sakafu ya chanjo au nambari ya SVG ni STRICT drift.                                                                                                                                                                                                                                                                                   | Ndiyo                             |
| `pr`      | Ni yale tu ambayo mabadiliko yalifanya, yalitofautiana dhidi ya msingi wa PR na vitoa madai sawa: (1) thamani inayodhibitiwa ambayo haikuwepo katika msingi wa hundi hiyo na faili ("PR ilihariri nambari inayosimamiwa — kurejesha mstari kwenye maandishi ya msingi"); (2) madai yanayohitajika msingi uliobebwa na kichwa kupotea. Vibadala vya maudhui ambavyo havihitaji ukweli huendeshwa kama katika hali ya uchapishaji; hundi za kutolewa pekee zimeorodheshwa na kurukwa | Hapana                            |

Faili za maagizo ya wakala hubeba** hapana** hesabu inayotokana kabisa: `AGENTS.md`, `llm.txt` (na nakala zake `docs/i18n/*/llm.txt` ), uma bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` na kila `skills/*/SKILL.md` huelekeza kwenye chanzo (kwa mfano `ROUTING_STRATEGY_VALUES` katika `src/shared/constants/routingStrategies.ts`) na `npm run facts` badala yake. Kibadala cha "Hakuna hesabu zinazotokana (faili ya maagizo ya wakala ...)" hushindwa kuhesabiwa hapo (watoa huduma, uhamaji, zana na upeo wa MCP, mikakati ya uelekezaji, vipengele vya bao, vifurushi vya hali) katika hali zote mbili, kwa hivyo uonyeshaji upya wa toleo haulazimiki kuandika tena faili ya maagizo.

Katika hali ya `pr` matawi ya mwandishi yanaweza kuhariri thamani zinazodhibitiwa: `chore/derived-*` ( onyesha upya kila usiku PR), `release/v*`, na mawimbi ya tafsiri `docs/i18n-*` na `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Vikundi vya foleni (`merge_group`, Rasimu za Mergify, `omni-queue/**`) hazihukumiwi tena: zinajumlisha PRs lango tayari kuhukumiwa moja baada ya nyingine.

Misimbo ya kutoka: `0` safi · `1` STRICT drift (au kusogea kwa upole na `--strict`) au ukiukaji wa thamani unaosimamiwa · miundombinu ya `2` — ukweli wa msimbo haukuweza kukusanywa (uchunguzi wa tsx umeshindwa au umeisha muda; muda wa kuisha ni `OMNIROUTE_FACTS_TIMEOUT_MS`, chaguo-msingi 600000 CI) au, kwa msingi hauwezi PR. Toka 2 kamwe sio tofauti ya hati: endesha tena kazi au rekebisha mazingira.

Ambapo kila modi inaendesha:

| Wapi                                                                                                                       | Hali                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kipengele PR — `ci.yml` job `docs-sync-strict`, `quality.yml` hatua "Usahihi wa Hati"                                      | `pr` (otomatiki); kazi hupita msingi kama `BASE_SHA` na kuangalia na `fetch-depth: 2`                                                                                                                                               |
| `merge_group`, watahiniwa wa `omni-queue/**`, orodha kamili ya lango la treni                                              | `pr`                                                                                                                                                                                                                                |
| Toa PR (`release/v* → main`), misukumo, miendeshaji iliyoratibiwa na mwongozo                                              | `release`                                                                                                                                                                                                                           |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                               | vitu vya HARD vinaendeshwa na `OMNIROUTE_GATE_MODE=pr` ("je, msingi ulivunjika?"); kipengee cha DRIFT `derived-refresh` kinaendesha `npm run release:refresh-derived -- --check` (mwonekano mkali, kamwe haufungui msingi-nyekundu) |
| Kutolewa (`/generate-release` awamu 0a na 1; uunganisho wa waya wa ustadi ni badiliko tofauti lililoidhinishwa na mmiliki) | `npm run release:refresh-derived` huandika faili zinazotokana; toleo la ukaguzi wa PR kisha uendeshe katika hali ya `release`                                                                                                       |
| `nightly-derived-refresh.yml` (kila siku, `release/vX.Y.Z` ya juu zaidi, ruka chini ya kufungia kwa kutolewa)              | `npm run release:refresh-derived -- --profile=nightly`; kwenye diff huweka ONE PR wazi kutoka `chore/derived-refresh`; kamwe hauunganishi                                                                                           |

Amri nyuma yake:

- `npm run facts` huchapisha kila nambari inayotolewa kama JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` huchapisha thamani moja, `--snapshot` husoma muhtasari wa kujitolea badala ya mti hai. Toka 2 wakati ukweli hauwezi kukusanywa.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) inarudisha faili zilizotolewa kwa njia moja, kwa mpangilio huu ( vitambulisho vya hatua vya `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (picha), `docker-pulls`, `numbers` (mpango wa uandishi wa lango la hesabu unaotumika kwa hati, `readme-diagrams` `docs/i18n/` `SKILL.md`), `skills` (imerukwa hadi mti usafiri `syncE2eTimings`), `e2e-timings` (vifunguo vya prunes `ui-keys` `en.json` na, kwa chaguo-msingi `--rewritten-since=<ref>` — `origin/main` — kupanga foleni maadili ya Kiingereza yameandikwa tena tangu toleo la mwisho; maadili yanatafsiriwa kwa njia ile ile na mandharinyuma iliyosanidiwa katika mazingira au kwa `.env` funguo zile zinazosomwa tu, au `OMNIROUTE_TRANSLATION_*` `verify-generated` injini. Bila backend haiandiki alama za `__MISSING__` : wasifu wa kutolewa hushindwa, usiku huruka funguo, na Google huandika kwa makusudi), `llm-mirrors` na `--allow-untranslated` (baada ya kuandika, `check:generated-artifacts` na `check:agent-skills-sync` katika hali ya kutolewa lazima ipite; ruka katika `--check` na wakati `--only` inaondoka; 2 kushindwa). Hatua ya `changelog` ni kuchagua kuingia (`--with-changelog`, toa wasifu pekee). `--profile=nightly` kamwe haigusi dai la toleo. Na `-- --check` haiandiki chochote na kutoka 1 wakati faili yoyote ingebadilika au thamani inayosimamiwa inahitaji uhariri wa mwongozo (kuorodhesha zote mbili); toka 2 kwa kushindwa kwa miundombinu. `--json` huchapisha matokeo kama JSON. Hatua ya `docker-pulls` inajumlisha hesabu za kuvuta za `diegosouzapw/omniroute` na `cheaperinference/omniroute` kwenye Docker Hub na kuandika beji iliyoumbizwa kuwa `docs/badges/docker-pulls.json`. Hatua hiyo imerukwa `--check`, na uonyeshaji upya unaendelea na faili yoyote iliyopo ya beji ikiwa ombi la Docker Hub halitafaulu.
- `docs/reference/derived-facts.json` ni muhtasari wa ukweli uliotumiwa mara ya mwisho. Kisasisho pekee ndicho kinachoandika. Jenereta za README SVG ziliisoma, na majaribio ya kitengo cha muda wa PR yanalinganisha hati zilizojitolea na faili zinazozalishwa nayo — kamwe na msimbo wa moja kwa moja. Ulinganisho wa moja kwa moja wa kundi hili ni "uonyeshaji upya wa toleo hufunga mzunguko" katika `tests/unit/check-docs-counts-sync.test.ts`: pamoja na ukweli wa moja kwa moja, mpango wa kuandika upya upya unaotumika kwenye kumbukumbu hauachi STRICT drift hauripoti, na kupanga upya hakubadilishi chochote.

Ili kuzaliana ndani ya nchi (chaguo-msingi la ndani la `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bila msingi unaoweza kutatuliwa (no `BASE_SHA`/`BASE_REF`, no local `origin/release/v<version>`) `pr` ya ndani inachapisha onyo na kuruka tofauti badala ya kushindwa.

### Kazi: `i18n-ui-coverage`

| Hati                              | Inathibitisha                                                                                                                                                                                                | Kuzuia                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| `check-ui-keys-coverage` (inline) | chanjo muhimu ya UI i18n ni ≥ 65%                                                                                                                                                                            | Ndio (njia zote mbili)         |
| `check:ui-icu`                    | Kila ujumbe wa kila katalogi ya UI unajumuisha `IntlMessageFormat`                                                                                                                                           | Ndio (njia zote mbili)         |
| `check-ui-value-drift` (inline)   | Kiingereza kilichoandikwa upya** thamani** haiachi tafsiri ya zamani nyuma                                                                                                                                   | Ndiyo (hali ya kutolewa pekee) |
| `check-new-key-coverage` (inline) | A** mpya** Kitufe cha Kiingereza kinatafsiriwa katika kila lugha — alama ya `__MISSING__:` imekataliwa                                                                                                       | Ndiyo (hali ya kutolewa pekee) |
| `check-key-completeness` (inline) | Kila katalogi UI (na, pamoja na `--catalog=cli`, kila katalogi ya CLI ) hubeba hasa seti muhimu ya `en.json` yake; katika hali ya `pr`, kila katalogi PR ilibadilika dhidi yake kwenye msingi wa kuunganisha | Ndio (njia zote mbili)         |
| `check-translation-ratio`         | Uwiano wa tafsiri halisi kwa kila lugha (sawa-kwa-Kiingereza / kishika nafasi / majani yanayokosekana nje ya orodha ya walioruhusiwa) lazima isizidi `config/quality/i18n-translation-baseline.json` + slack | Ndiyo (hali ya kutolewa pekee) |

Inahitaji `fetch-depth: 0` — lango la thamani-drift hutofautiana `en.json` dhidi ya msingi wa kuunganisha.

**Njia mbili (tangu 2026-11-13).** Kipengele PR huongeza au kuandika upya vitufe katika `en.json` (na `bin/cli/locales/en.json`) na hakigusi eneo lingine; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) inashindwa kipengele PR ambacho hufanya hivyo. Maeneo mengine hukamilishwa mara moja kwa kila toleo na `release:refresh-derived`, ambayo huita `syncUiKeys()` katika `scripts/i18n/sync-ui-keys.mjs` (ongeza funguo zinazokosekana, kata zilizodondoshwa, weka alama kwa tafsiri za Kiingereza kilichoandikwa upya na `rewrittenSinceRef`, translate), au kwa wimbi la tafsiri. Milango ilisoma hali kutoka `scripts/check/lib/gateMode.mjs`: katika hali ya `pr` (kipengele PRs, `merge_group`, `omni-queue/**`) milango ya hali ya kutolewa juu chapisha `SKIP reason=pr-mode` na kutoka 0; katika hali ya `release` (toleo PR, inasukuma hadi `main`, `workflow_dispatch`, local runs) ni kali kama hapo awali, na wakati wa kutolewa PR wanaofahamu tofauti wanapata `BASE_REF=origin/main`, kwa hivyo wanahukumu kila funguo mzunguko ulioongezwa au kuandika upya. Hakiki hukumu ya kipengele-PR ndani ya nchi ukitumia `--mode=pr`.

PR ambayo bado inabadilisha katalogi za eneo katika hali ya `pr` (wimbi la kutafsiri, onyesha upya toleo, urekebishaji wa tafsiri pekee) haijarukwa: `check-key-completeness` inahukumu kila katalogi ambayo ilibadilisha dhidi ya katalogi sawa kwenye msingi wa kuunganisha (`scripts/i18n/lib/touched-catalogs.mjs`) na kushindwa kwenye ufunguo ambao katalogi imepotea, ufunguo `en.json` haupo, tafsiri halisi imegeuzwa kuwa alama ya maandishi `__MISSING__:` au zq tena kuwa thamani ya maandishi ya Kiingereza. placeholders/tags ya kamba ya Kiingereza PR haikugusa. Katalogi mpya katika PR lazima iwe na seti nzima ya vitufe vya `en.json`. Hiyo inashughulikia, kwa katalogi PR inagusa, ni nini uwiano na milango ya usawa ya CLI ingeona.

Majaribio ya kitengo cha usawa wa eneo (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) hufuata hali zile zile kupitia `tests/_helpers/localeParityMode.ts`: katika hali ya `pr` wanaruka madai ya usawa wa ufunguo na kuacha kwenye uchapishaji onyesha upya usawa wa vishikilia nafasi ambavyo Kiingereza chake kilibadilika tangu msingi wa kuunganisha (kila funguo wakati kitengo cha mtihani wa chini hakiwezi kuisoma). Msaidizi huyo ndiye** pekee** kuruka kwa hali iliyoidhinishwa: `check:test-masking` huhesabu `.skip(` na `{ skip: true }` lakini si `{ skip: "<reason>" }` iliyokokotwa inarudi, kwa hivyo `tests/unit/locale-parity-mode.test.ts` hubandika orodha ya majaribio yanayoruhusiwa kuitumia — kuongeza moja ni hariri iliyopitiwa kwenye orodha hiyo.

#### `check-ui-value-drift` — mlango wa kutafsiri uliochakaa

Hukamata urejeo mmoja wa i18n ambao milango mingine kimuundo haiwezi kuona: thamani ya Kiingereza huandikwa upya na tafsiri zinazotokana na _previous_ Kiingereza hubaki nyuma, ili watumiaji wasio wa Kiingereza waendelee kusoma kwa kujiamini, nakala isiyo sahihi.

Hii imesafirishwa kwa kweli. `oauthModal.googleOAuthWarning` iliandikwa upya wakati msaidizi wa kuingia Antigravity alipotua (#5203);** 39 kati ya 43 za mitaa** iliweka maandishi kuwaambia waendeshaji "nakili URL kamili na kuibandika hapa chini" — mtiririko ambao hauwezi kukamilika kwa mtoaji huyo. Haikuonekana hadi #8463 kwa sababu:

- `sync-ui-keys` inajaza funguo tu ambazo ni** kutokuwepo** , kamwe wale walio** stale** ;
- `check-ui-keys-coverage` huhesabu ufunguo _uwepo_, kwa hivyo tafsiri ya zamani inapata alama kama ilivyofunikwa;
- `check-translation-drift` hufuatilia vioo vya nyaraka za `docs/i18n/<locale>/**.md` — haisomi kamwe `src/i18n/messages/*.json`. Inaendesha kazi `docs-sync-strict`: ushauri kwa PRs, kali kwa kusukuma na kila usiku; wimbi la tafsiri huburudisha vioo, sio kipengele PR.

**Diff-aware, si msingi-backed.** Inalinganisha `en.json` kwenye msingi wa kuunganisha dhidi ya mti unaofanya kazi; kwa kila ufunguo ambao thamani yake ya Kiingereza ilibadilika, lugha yoyote ambayo bado ina tafsiri ambayo haijaguswa ni ya zamani. Hii kwa makusudi** kufungia deni lililokuwepo hapo awali** — a diff haiwezi kufichua ni Kiingereza kipi cha zamani ambacho tafsiri ya muda mrefu ilitoka, kwa hivyo lango huamua tu kile ambacho mabadiliko ya sasa yanagusa. Njia mbadala (msingi wa kila ufunguo wa heshi) ingegharimu faili inayozalishwa ~ 600 KB,× 3 msingi mkubwa uliopo, unaoendelea kwa kila i18n PR.

Njia mbili za kukidhi:

1. sasisha tafsiri zilizoathiriwa, au
2. ziweke kuwa `__MISSING__:<new english>` — wakati wa utekelezaji kisha utumie Kiingereza kilichosahihishwa (`src/i18n/request.ts::deepMergeFallback`, #7258) na foleni muhimu za tafsiri.

Ikiwa kamba ni** maana** iliyopita, pendelea** kubadilisha jina la ufunguo** : ufunguo mpya hauwezi kurithi tafsiri ya zamani. Huo ndio muundo #8463 uliotumika.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Inatoka 0 na `SKIP reason=base-unresolved` wakati katalogi ya msingi haiwezi kusomeka (kloni ya kina bila ref msingi), ikionyesha `check-openapi-breaking`. Hali ya kutoa tu: kipengele PR huandika tena Kiingereza na kuacha hapo; uonyeshaji upya wa toleo unaashiria tafsiri zilizoacha nyuma (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, sawa `findStaleTranslations`).

### Kazi: `i18n`

Matrix kamili ya uthibitishaji wa i18n (kazi moja kwa kila eneo). Kazi nzima ni ya ushauri.

| Hati                            | Inathibitisha                      | Kuzuia                                                 |
| ------------------------------- | ---------------------------------- | ------------------------------------------------------ |
| `validate_translation.py quick` | Ukamilifu wa tafsiri kwa kila eneo | **Ushauri** (`continue-on-error: true` kwa kazi nzima) |

### Kazi: `pr-test-policy`

Huendesha ombi la kuvuta pekee.

| Hati                   | Inathibitisha                                                                                                                                        | Kuzuia |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `check:pr-test-policy` | PRs inayobadilisha msimbo wa uzalishaji katika `src/`, `open-sse/`, `electron/`, au `bin/` lazima ijumuishe au isasishe majaribio ( Kanuni Ngumu #8) | Ndiyo  |
| `check:test-masking`   | Faili za majaribio zilizobadilishwa hazipunguzi idadi ya madai halisi au kuongeza tautologies `assert.ok(true)`                                      | Ndiyo  |
| `check:pr-evidence`    | chombo PR kinataja ushahidi wa test/VPS wa mabadiliko (huandaa Kanuni Ngumu #18 kwa kuweka PR nathari — tete, angalia Backlog)                       | Ndiyo  |

### Kazi: `test-vitest`

Hukimbia baada ya `build`. Vitalu vinaunganishwa kwenye kushindwa.

| Suite            | Inathibitisha                                 | Kuzuia                                                                                                                       |
| ---------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP seva, autoCombo, kache — vitest mkimbiaji | Ndiyo                                                                                                                        |
| `test:vitest:ui` | UI vipengele vipimo — vitest mkimbiaji        | **Kuzuia** — mapungufu yaliyokuwepo hapo awali yametengwa kwa uwazi katika `vitest.config.ts`; kushindwa mpya kushindwa kazi |

### Kazi: `test-doc-pinned`

Huendesha ombi la kuvuta bila msimbo unaobadilisha hati au katalogi za ujumbe (`code != 'true'` na `docs == 'true'` au `i18n == 'true'`). Vitalu huunganishwa kwa kutofaulu (hali ya uandikishaji `pr-without-code`, ambayo inaakisi kazi `if`).

PR kama hiyo huruka kitengo, Vitest na kazi za ujumuishaji, lakini majaribio mengine husoma hati au katalogi kama faili (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Hadi 2026-11-28 walikimbia tu katika kundi la omni-queue, ambapo docs PR iliyovunja moja iligeuza kundi zima nyekundu.

| Hati                                          | Je!                                                                                                                                                 |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Huorodhesha faili za majaribio zinazofuatiliwa ambazo hutaja hati au katalogi iliyobadilishwa, au saraka iliyo nayo                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Huendesha orodha hiyo kwa amri za `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` na `test:vitest:ui`, zilizosomwa kutoka `package.json` |

Faili zilizobadilishwa zinasomwa kutoka kwa ahadi ya kuunganisha ya ombi la kuvuta, mzazi wa kwanza dhidi ya unganisho (`git diff --name-only --no-renames HEAD^1 HEAD`): ni nini PR inabadilika juu ya ncha ya msingi, na njia zote mbili za kubadilisha jina. Majina ya kazi hakuna tukio SHA na haileti chochote, na itashindikana ikiwa malipo sio muunganisho wa wazazi wawili.

Jaribio hutaja faili kwa njia halisi, kwa uingizaji (jamaa, au kupitia lakabu za `@/` na `@omniroute/open-sse/` ), au kwa kiolezo chenye tafsiri, ambacho saraka yake tuli huhesabiwa (`docs/i18n/${locale}/...` names `docs/i18n`). Kiwango kimoja cha wasaidizi kinafuatwa: moduli isiyo ya majaribio chini ya `tests/` au `scripts/` inayotaja pini za faili zilizobadilishwa kila jaribio linaloiingiza au kutaja njia yake. Uteuzi hukosea upande wa kufanya jaribio. Faili isiyo na kifurushi cha kazi hii inakusanywa (kielelezo cha e2e, jaribio la kifurushi kidogo) imeorodheshwa katika muhtasari wa kazi na haifanyiki.

Chaguo tupu humaliza kazi kabla ya usakinishaji wowote. Na nambari katika diff kazi inaruka: kitengo, Vitest na kazi za ujumuishaji huendesha kila jaribio.

Kile ambacho chaguo bado hakiwezi kuona, na kwa hivyo bado kinaendesha kwenye kundi tu:

- hati iliyofikiwa kupitia moduli mbili au zaidi za msaidizi (msaidizi wa msaidizi);
- hati iliyosomwa na hati jaribio huibua bila kutaja njia ya hati kama halisi, au kwa moduli iliyo chini ya `src/` au `open-sse/` ambayo jaribio huingizwa.

### Mitiririko ya kazi ya kila usiku (iliyoratibiwa, ushauri)

Hizi zinaendeshwa kwa ratiba ya cron (na `workflow_dispatch`), kamwe PRs. Yote ni ya ushauri.

| Mtiririko wa kazi      | Inathibitisha                                                                                                                                                                | Kuzuia      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | angalia haraka vipimo vya mali na hesabu ya mbegu isiyo ya kawaida + ya juu ya kukimbia                                                                                      | **Ushauri** |
| `nightly-resilience`   | lango la ukuaji wa lundo, machafuko sindano ya kosa, k6 load/soak                                                                                                            | **Ushauri** |
| `nightly-llm-security` | ulinzi wa sindano ya promptfoo (hali ya kuzuia) + garak probes (iliruka bila siri ya mtoa huduma)                                                                            | **Ushauri** |
| `nightly-schemathesis` | Mkataba wa OpenAPI unachanganya (schemathesis) dhidi ya OmniRoute hai kwa kutumia `docs/openapi.yaml` — ukiukaji maalum wa nyuso / 500s zisizoshughulikiwa (Msimbo wa 8 B.4) | **Ushauri** |
| `nightly-mutation`     | Alama ya majaribio ya mabadiliko ya Stryker juu ya njia ya mwendo kasi — waliosalia wanaleta madai dhaifu                                                                    | **Ushauri** |
| `nightly-compat`       | Matrix ya uoanifu wa injini ya nodi katika safu za `engines.node` zinazotumika                                                                                               | **Ushauri** |

Release-Green (`nightly-release-green.yml`) pia hutumia `check:fresh-install-natives` katika ufagiaji wake ulioratibiwa, kamwe kwa kusukuma. Inasuluhisha utegemezi wetu uliotangazwa jinsi `npm install -g omniroute` hufanya, bila faili yetu ya kufuli au `overrides`, na kupakua hakuna kifurushi. Kifurushi asili ambacho hutatua kwa matoleo kadhaa ni HARD. Kifurushi asili kipya zaidi ya `package-lock.json` kimeorodheshwa tu. Wakati npm haisuluhishi, kipengee kinaripotiwa kama DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` huweka `ci.yml`, `preview-artifact.yml`, Release-Green na `preflight-build.sh` kwenye kifurushi ambacho `npm-publish.yml` husafirisha: hati zile zile zinazobadilisha maudhui yake, kwa mpangilio sawa, na chaguo sawa za boot. `check:pack-boot` hutoa amri za CLI kwa pakiti yake na kisha kurejesha faili zilizojitolea.

Misingi ya utendakazi (lundo, TTFB, wakati wa kujenga) imerekodiwa, sio lango: tazama [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Awamu ya kasi (2026-08-30 → v4.0 LTS): kila msingi ulegezwe kwa 20%

Uamuzi wa mmiliki (2026-08-30): hadi uwekaji moduli wa v4.0, kasi ya usafirishaji ni muhimu zaidi ya kushikilia laini ya deni. Kila** nambari** msingi wa ratchet ulilegezwa kwa 20% katika pasi moja inayoweza kukaguliwa, na awamu inatangazwa `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Nini kilibadilika                                                                                                                                                                                                 | Wapi                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — hesabu za chini-ni-bora × 1.2, asilimia ya juu-ni-bora ÷ 1.2 (sakafu ya chanjo 60 iliyohifadhiwa, `eslintErrors` inakaa 0, `eslintWarnings` 0 → 20% ya hesabu ya ukandamizaji iliyogandishwa) | `quality-baseline.json` ( noti ya `_relax_velocity_2026_08_30` inaorodhesha kila kabla ya → baada)     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                  | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kila `frozen[*]` / `testFrozen[*]` kofia ya mstari × 1.2                                                                                                                                        | `file-size-baseline.json`                                                                              |
| kwa kila faili / kwa-TS-code huhesabu × 1.2                                                                                                                                                                       | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                               | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` inakuwa ya ushauri wakati `_policy.requireTighten === false`                                                                                                                                  | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` inasitisha kila usiku (itapunguza kipimo kilichopimwa na kutengua chumba cha kulala)                                                                                                       | `.github/workflows/nightly-release-green.yml`                                                          |

Orodha zinazoruhusiwa (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) ni** sivyo** bajeti na hawakuguswa. milango ya sera Pass/fail (siri, sheria za SQL, mkataba wa docs/env, usawa wa i18n, vipimo vya kitengo) haijabadilishwa — mtihani nyekundu bado ni mtihani nyekundu.

**Vifaa**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — utulivu wa risasi moja (`scripts/quality/relax-baselines.mjs`); anakataa kukimbia mara mbili na noti sawa.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — hupima kila lango la nambari jinsi CI hufanya na kuchapisha chumba cha kichwa kilichosalia kwa kila lango (`scripts/quality/baseline-headroom.mjs`). Kazi ya `baseline-headroom` ya kila usiku huchapisha jedwali katika muhtasari wa mtiririko wa kazi na kupakia ripoti yake JSON/Markdown kama `baseline-headroom-<run_id>`, iliyohifadhiwa kwa siku 90. Safu mlalo za onyo na muhimu hutambua lango ndani ya 10% ya kifuniko chake au tayari juu yake. Kagua ripoti hizi kama onyo la mapema kwa bajeti zinazotumiwa; kagua noti `_rebaseline_*` za lango lililokosea. Kazi haileti tena au kusasisha suala la kudumu; #12149 inahifadhi historia ya ripoti ya awali.

**Hali ya msimbo mpya (Safi-kama-Wewe-Msimbo) — tangu 2026-08-30, njia ya haraka PR pekee**

Kwenye matukio `pull_request` `quality.yml` hupitisha `--base-ref <PR base SHA>` hadi `check:file-size`, `check:complexity-ratchets` na `check:dead-code`. Kwa `check:complexity-ratchets` na `check:dead-code` lango linalinganisha HEAD na msingi wa kuunganisha** imezuiliwa kwa faili ambazo PR iligusa** (`scripts/check/newCodeMode.mjs`: merge-base inafanywa kwa njia ya kutupa `git worktree`, ESLint/knip kukimbia huko na kwa HEAD, hesabu za kila faili zimetofautishwa):

- **kuzuia** — the PR iliongeza ukiukaji wa cyclomatic/cognitive au usafirishaji uliokufa katika faili ulizobadilisha (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` kwenye logi);
- **ushauri** — jumla ya kimataifa dhidi ya msingi ulioganda. Kuteleza kwa kurithi kamwe huwa nyekundu PR asiye na hatia; drift inagandishwa tena wakati wa upatanisho wa kutolewa na kutazamwa na kazi ya kichwa.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522): it checks every source and test file in the tree, reads each one's line count at the PR base with `git show`, and fails a file only when it grows past the larger of its baseline ceiling (`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` inatumia kanuni hiyo hiyo kwa nambari yake moja (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): kwenye matukio PR milango ya haraka `quality.yml` na kazi ya `ci.yml` lint kupita msingi wa PR SHA, ahadi ya msingi hupimwa kutokana na mauzo ya nje `git archive`, na PR inashindwa tu wakati hesabu yake ya makali ya `open-sse → src` inapozidi idadi kubwa ya `metrics.boundaryOpenSseToSrc` na msingi. Kuteleza kwa msingi juu ya dari kunaripotiwa (`base drift herdado`) lakini kamwe haifanyi kuwa nyekundu PR isiyo na hatia ; push → main huweka dari kabisa, na msingi usioweza kutatuliwa SHA huangukia humo kwa onyo. Kwa kushindwa kwa jamaa, lango linaorodhesha hadi kingo kumi za uingizaji ambazo hazipo kwenye msingi kama `[boundary] new edge: <from> → <to>` kabla ya uamuzi na kuripoti ni ngapi ambazo zimeachwa. Katika Vitendo vya GitHub, kila ukingo ulioorodheshwa pia hutoa dokezo la hitilafu, iliyounganishwa na faili ya kuingiza wakati njia yake inapofikia kikomo cha onyesho cha herufi 200 na haina alama ya urithi wa amri ya mtiririko wa kazi `##[`.

Mgombea wa foleni nzima (kushinikiza kwa `omni-queue/**`, angalia [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) anapata matibabu sawa na ombi la kuvuta: mtiririko wa kazi zote mbili hupitisha msingi wa mgombea (`needs.changes.outputs.candidateBase`) kama `--base-ref`, na `check:ts7-diagnostics-ratchet` huendesha dhidi yake pia. Kwa milango miwili ya nambari mpya msingi wa kulinganisha ni kwamba SHA yenyewe, sio mzazi wa kwanza wa ahadi ya juu ya kuunganisha, kwa hivyo kila ombi la kuvuta la kundi linahukumiwa.

`workflow_dispatch` inaendeshwa, kufagia kwa kijani kibichi na kazi ya kila usiku ya chumba cha kulala haina msingi wa PR na huweka ulinganisho kamili (wa kimataifa). Chanjo, urudufu na aina ya chanjo hubaki ulimwenguni kwa sasa (zana zao hazitoi tofauti ya faili kwa bei nafuu) watahiniwa wa — kwa matibabu sawa.

**Kufunga awamu kwa v4.0 (LTS = inabana kuliko hapo awali, sio "kurudi kwa kawaida")**

1. Kwenye kidokezo cha `release/v4.0.0` safi: `npm run quality:headroom --json` kwa rekodi, kisha `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — ya kila lango la chapa kila msingi hushuka hadi thamani iliyopimwa.
2. Futa `_policy` kutoka `quality-baseline.json` (re-silaha `--require-tighten` na benki ya usiku), rejesha `THRESHOLD = 36` (au ya juu zaidi) katika `check-openapi-coverage.mjs`.
3. Kaza zaidi ya kipimo ambapo uwekaji moduli umelipia: saizi ya faili `cap` kurudi 1000 (au 800), kifuniko cha sakafu + 5, mauzo ya nje 0 kwa vifurushi vilivyoratibiwa.

## Msingi wa Ratchet (`quality-baseline.json`)

Injini ya ratchet (`scripts/quality/check-quality-ratchet.mjs`) husoma `quality-baseline.json`
na kuilinganisha na `quality-metrics.json` iliyokusanywa upya. Kipimo chochote kinachorudi nyuma
zaidi ya epsilon yake hushindwa kujenga. Katika `ci.yml`, injini huendeshwa mara mbili, kwenye
sehemu zisizokutana za msingi: `--only coverage.` katika `test-coverage` na `--except coverage.`
katika `quality-gate` (tazama
[Ratchet ya coverage huendeshwa katika `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Vipimo vinavyofuatiliwa sasa:

| Kipimo                | Mwelekeo | Maana                                         |
| --------------------- | -------- | --------------------------------------------- |
| `eslintWarnings`      | `down`   | Idadi ya maonyo ya ESLint haipaswi kuongezeka |
| `coverage.statements` | `up`     | Coverage ya statements haipaswi kupungua      |
| `coverage.lines`      | `up`     | Coverage ya mistari haipaswi kupungua         |
| `coverage.functions`  | `up`     | Coverage ya functions haipaswi kupungua       |
| `coverage.branches`   | `up`     | Coverage ya branches haipaswi kupungua        |

Ili kusasisha msingi baada ya uboreshaji halisi:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Alama ya `--update` huandika thamani za sasa zilizopimwa kwenye `quality-baseline.json`.
Kuweka uboreshaji kwenye msingi ni kazi ya toleo/usiku, si ya PR ya kipengele:
`--require-tighten` (Awamu ya 6A.5) hushindwa na uboreshaji ambao haujawekwa kwenye msingi katika
hali ya toleo pekee (push, ratiba, PR ya toleo, uendeshaji wa ndani). Katika PR ya kipengele
(`pr` gate mode) huonyesha uboreshaji kama taarifa na kufaulu; kurudi nyuma hushindwa katika
hali zote mbili. Wakati wa awamu ya kasi, ni ya ushauri kila mahali
(`_policy.requireTighten: false`). Tazama
[Faili zilizozalishwa na misingi inayotokana zilizoandikwa wakati wa toleo](#generated-files-and-derived-baselines-written-at-release).

### Ratchet ya CodeQL: mzunguko wa kusasisha na kichocheo cha mikono

**Wigo.** Kwenye pull request (`CODEQL_RATCHET_SCOPE: auto` katika `ci.yml` → `quality-gate` na
`quality.yml` → `lint-guard`), gate hutathmini kile PR inachoanzisha: arifa za CodeQL zilizo wazi
kutoka kwenye uchanganuzi wa PR yenyewe (`refs/pull/N/head`, kwenye commit ya mwisho) ambazo
namba ya arifa yake haiko wazi kwenye branch ya msingi. Hushindwa tu PR inapoanzisha angalau
arifa moja na idadi ya msingi pamoja na zilizoanzishwa inazidi `metrics.codeqlAlerts.value`.
Husubiri hadi `CODEQL_RATCHET_WAIT_SECONDS` (900 katika workflows zote mbili; `--wait` ina
kipaumbele juu yake), ikihoji kila sekunde 60, kwa uchanganuzi wa head. Hitilafu ya 5xx
hujaribiwa tena mara moja. Bila uchanganuzi, au kukitokea hitilafu nyingine ya API, hurudi
kwenye wigo wa toleo ulio hapa chini na kusema hivyo kwenye log. Msingi unapokuwa tayari
umevuka kikomo, wigo wa PR huchapisha maelezo ya `::warning` ("release over the CodeQL ceiling: N > M")
kwenye ukaguzi wa PR bila kuishinda PR. Zalisha tena uamuzi wa PR ndani ya mashine kwa
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Wigo wa toleo huzuia wapi.** Wigo wa toleo huhesabu arifa zilizo wazi za branch chaguo-msingi
dhidi ya kikomo. Huzuia push kwenda `main` pekee: `ci.yml` na `quality.yml` huendeshwa kwenye
push kwa `main` na `omni-queue/**` pekee, hatua hiyo ina `continue-on-error` kwenye mgombea wa
omni-queue, na Release-Green huihifadhi kama kipengee cha DRIFT, ambacho hakifungui base-red
kamwe. Kwa hiyo kabla ya `main`, toleo lililo juu ya kikomo halizuii chochote: PR mbili ambazo
kila moja huongeza arifa moja kwenye msingi wenye 5 zote hupita, na toleo hufikia 7 bila ukaguzi
mwekundu, isipokuwa `::warning` kwenye PR za baadaye. Chaguo la kujisajili
`validate-release-green.mjs --codeql-hard` (limezimwa kwa chaguo-msingi; uamuzi wa mmiliki)
hufanya idadi iliyopimwa iliyo juu ya kikomo iwe HARD, hivyo hufungua suala la base-red
linalozuia miunganisho. Kipimo kilichorukwa hubaki DRIFT. Kukiwasha katika
`nightly-release-green.yml` pia kunahitaji `security-events: read` na `GH_TOKEN` kwenye hatua
ya uthibitishaji. Bila hivyo, ratchet huruka na kipengee huripoti "not measured".

Wigo wa toleo husoma **hali ya repo, iliyosasishwa kwa ratiba — si kwa kila PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` huripoti
`state: configured`, `schedule: weekly`: uchanganuzi wa default-setup wa GitHub, si uchanganuzi
wa kila push. Matokeo yake: baada ya PR inayorekebisha arifa kuunganishwa, wigo wa toleo huendelea
kusoma idadi ya zamani na ya juu hadi uchanganuzi unaofuata uliopangwa uendeshwe. PR zilizo wazi
hutathminiwa katika wigo wa PR, kwa hiyo idadi ya zamani ya toleo haiwafanyi ziwe nyekundu tena.

**Usasishaji wa mikono**: `gh workflow run codeql.yml --ref release/vX.Y.Z` huendesha tena
uchanganuzi na kuchapisha upya arifa ndani ya dakika chache. Soma `.github/workflows/codeql.yml`
kwanza — kichwa chake kinaeleza kuwa ni ya `workflow_dispatch` pekee **kwa sababu inakinzana na
"mpangilio-msingi" wa GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Kurejesha vichocheo vya `push`/`pull_request`/
`schedule` kunahitaji **hatua ya mmiliki kwanza**: Settings → Code security →
CodeQL: Default → Advanced. Usiongeze kichocheo cha `schedule:` bila mabadiliko hayo — kitasababisha
tu uendeshaji unaoshindwa.

**Kaza msingi baada ya idadi kupungua** — `node scripts/check/check-codeql-ratchet.mjs
--update` huandika idadi mpya iliyopimwa kwenye `quality-baseline.json` →
`metrics.codeqlAlerts.value`, ili ratchet isiruhusu kimya kimya kurudi nyuma hadi kwenye kikomo
cha zamani. Mfano wa utekelezaji (2026-09-02/03): PR #12502 ilirekebisha arifa 7 halisi
(13 → 6 zilizo wazi zilizopimwa); PR #12530 ilikaza msingi uliogandishwa kutoka 11 → 6 ili
ulingane; arifa 6 zilizobaki zilikataliwa baadaye kwa uhalali wa kila arifa, hadi zikafikia
0 zilizo wazi.

**Uamuzi wa kukataa arifa ni wa mwendeshaji (Kanuni Kuu #14)** — usiwahi kukataa arifa ya CodeQL
bila kurekodi uhalali wa kiufundi katika maoni ya kukataa: `won't fix` kwa hitaji la itifaki ya
upstream, `used in tests` kwa fixture ya jaribio, `false positive` kwa sanitizer ambayo CodeQL
haiwezi kuiona (mfano wa awali: `docs/security/ERROR_SANITIZATION.md`).

---

## Sera ya Kujaribu Tena Majaribio (WS5.4, v3.8.49)

Kujaribu tena ni kwa kila runner, kamwe si sera ya jumla kwa kila kitu — kujaribu tena kila kitu hubadilisha regressions halisi
kuwa hitilafu za hapa na pale zisizoonekana:

| Runner           | Sera                                                                                                                                                                           | Sababu                                                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` katika CI pekee, pamoja na `trace: on-first-retry`                                                                                                                | Muda wa kivinjari/mtandao kwa kweli hauna uthabiti; kujaribu tena kukifuatisha trace hubadilisha hitilafu ya hapa na pale kuwa kumbukumbu inayoweza kutambuliwa |
| Vitest           | HAKUNA kujaribu tena kwa jumla. Jaribio lililothibitishwa kuwa na hitilafu za hapa na pale hupata kujaribu tena kwa kila jaribio (huonekana katika diff, hukaguliwa katika PR) | Huhifadhi orodha ya quarantine kwenye repo, kamwe si isiyo wazi                                                                                                 |
| node:test (unit) | HAKUNA kujaribu tena, kamwe                                                                                                                                                    | Jaribio la unit lenye hitilafu za hapa na pale ni hitilafu katika jaribio — lirekebishe, usiliendeshe tena                                                      |

SLO lengwa baada ya telemetry ya hitilafu za hapa na pale kuwasili (WS5.2/5.3): <1% ya kiwango cha hitilafu za hapa na pale kwa kila jaribio
(kizingiti cha “rekebisha sasa”), ≥95% ya kiwango cha kufaulu kwa kila pipeline. Thamani za marejeleo za sekta —
rekebisha upya kwa kuzingatia vipimo vyetu wenyewe.

## Mkengeuko wa Ratchet katika Kiwango cha Toleo (WS5.5, v3.8.49)

Ratchet (ukubwa wa faili, uchangamano, maonyo ya eslint) inapodorora kwenye ncha HALISI ya toleo
— yaani, MCHANGANYIKO wa merge ndio ulioisababisha idorore, na hakuna PR moja inayoweza kuzalisha tena
dororo hilo kwenye branch yake yenyewe — jukumu la marekebisho ni la **nahodha wa toleo, mara moja, kwenye
branch ya toleo**: pendelea kutoa sehemu/refactor; weka baseline upya tu ukiwa na ingizo la sababu
lililoandikwa. Kamwe usimsukumie mchangiaji mkengeuko unaotokana na mchanganyiko kupitia PR yake, na kamwe
usiweke baseline upya kwa kila PR (hilo huficha dororo halisi). Tofautisha kwanza: zalisha tena hali
nyekundu dhidi ya ncha halisi katika worktree ya uchunguzi kabla ya kudhani PR yako ndiyo iliisababisha.

## Faili zilizozalishwa na misingi inayotokana (huandikwa wakati wa kutolewa)

Mpango wa 2026-11-13 ("nambari na maandishi yanayotokana hutatuliwa wakati wa kutolewa pekee"): PR ya kipengele hubadilisha
**chanzo** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalogi ya ujuzi,
katalogi ya kiwango cha bure, na spec mpya ya e2e. Haizalishi upya faili zilizokokotolewa kutoka kwenye
chanzo hicho, wala haihifadhi uboreshaji uliopimwa kwenye msingi. Faili hizo huandikwa upya mara moja, na
usasaishaji wa toleo (`release:refresh-derived`) au PR ya usasaishaji wa kila usiku. Kabla ya hili, kila PR
jirani ilibeba nakala yake iliyozalishwa upya na kugongana na muunganisho uliofuata (2026-11-13: 30 kati ya PR
zilizo wazi 321 ziliandika upya `PROVIDER_REFERENCE.md`, 26–28 ziliandika upya michoro ya README).

**Kizuizi.** `check:pr-derived-paths` (kazi ya `pr-test-policy`) hushindwa kwa PR ya kipengele inayogusa
faili ya familia iliyo katika `config/quality/derived-paths/`:

| Familia     | Faili                                                                                                                                                                                                                                                                   | Huandikwa upya na                                                                                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; SVG kumi na mbili za README zilizozalishwa; `skills/*/references/**`; faili za `SKILL.md` ambazo hazina kizuizi maalum | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (kila usiku), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                       | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                        |

Waandishi (`release/v*`, `chore/derived-*`, na `chore/bank-ratchet-*` kwa misingi) hawahusishwi; vivyo hivyo
na PR inayobadilisha familia moja pekee pamoja na faili zake zinazoambatana (kwa `generated`: hati za
zalishaji, majaribio yake, pembejeo za ujuzi wa wakala — `src/shared/constants/agentSkills.ts`, nyaraka za
`skills/**` zilizoandikwa kwa mkono, `docs/openapi.yaml` — na `changelog.d/**`), kwa mfano mabadiliko ya
mpangilio wa hero pamoja na SVG yake iliyozalishwa upya, au marekebisho ya ujuzi ambayo jaribio lake linasoma
faili za `SKILL.md` zilizozalishwa upya. `SKILL.md` yenye kizuizi cha
`<!-- skill:custom-start -->` kilichoandikwa kwa mkono haimo kwenye familia: kizuizi chake maalum hubaki
kuharirika karibu na kipengele.

Usafishaji wa vilivyoachwa hauhukumiwi na familia pia: PR inaweza kufuta `docs/i18n/<locale>/<doc>` wakati
msingi wa muunganisho ulikuwa na kioo hicho na `<doc>` haipo tena kwenye kichwa cha PR, na inaweza kuhariri
`.i18n-state.json` ili kuondoa hati hizo pekee kutoka kwenye `sources`. Kizuizi huorodhesha faili hizo chini ya
`orphan-cleanup`. Kufuta kioo cha hati ambayo bado ipo hubaki kuwa ukiukaji: hakuna mkondo mwingine unaofuatilia
hali hiyo, na vioo vya `llm.txt` na `CHANGELOG.md` vina waandishi wao wenyewe.

**Ukaguzi, kwa kila hali ya lango** (`scripts/check/lib/gateMode.mjs`; msaidizi
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                                  | `release` (push, ratiba, PR ya release, ya ndani)                    | `pr` (PR ya kipengele, kundi la foleni)                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                              | kila skill lazima ilingane na matokeo ya generator                   | ni skills zile tu ambazo maandishi yake yaliyotengenezwa (nje ya bloku maalum) au `references/` yamehaririwa na PR; vinginevyo `SKIP reason=pr-mode`                                                                                       |
| `check:generated-artifacts` (README SVGs + muda wa e2e; inahitaji historia kamili)     | kila SVG ilingane na generator yake; kila spec iwe na ingizo la muda | ni artifacts zile tu ambazo PR imehariri; zilizosalia `SKIP reason=pr-mode`; hakuna diff base → kila artifact inahukumiwa (fail-closed)                                                                                                    |
| Majaribio ya kulinganisha baiti ya README SVG (`tests/unit/docs/readme-*-svg.test.ts`) | kila SVG                                                             | ni SVG ambayo PR imehariri tu, wakati base inapotatuliwa; checkout ya PR ya kiwango cha chini ya `test-unit` haina base, kwa hiyo jaribio linaruka kwa `SKIP reason=base-unresolved` na `check:generated-artifacts` inasimamia ulinganisho |
| Ukamilifu wa muda wa e2e (`tests/unit/balance-e2e-shards.test.ts`)                     | kila spec iwe na ingizo                                              | sheria sawa na majaribio ya SVG (spec mpya huendeshwa kwa uzito wa wastani)                                                                                                                                                                |
| `check-quality-ratchet.mjs --require-tighten`                                          | uboreshaji ambao haujawekwa benki hushindwa (isipokuwa `_policy`)    | uboreshaji huripotiwa, kamwe si kushindwa; regression bado hushindwa                                                                                                                                                                       |

Hali ya release huhifadhi verdicts, misimbo ya kutoka na ujumbe ambao ukaguzi huu ulikuwa nayo kabla ya
mgawanyiko; huongezwa angalau mstari mmoja, unaotaja hali iliyotatuliwa (`[agent-skills-sync] mode=release (auto: local run)`).
Majaribio huruka kupitia chaguo la `{ skip: releaseOnlyUnlessTouched(...) }` la node:test, ambalo
`check:test-masking` huorodhesha katika bloku ya ripoti pekee (si `.skip(` wala `{ skip: true }`, kwa hiyo
halihesabiwi kama kuruka kwa lazima). `check:generated-artifacts` huendeshwa pale base inaweza kutatuliwa: kazi ya
`lint` (`fetch-depth: 0`), mara tu baada ya `check:agent-skills-sync`. Kwa ndani,
`npm run check:generated-artifacts -- --mode=pr` huonyesha kile ambacho hatua hiyo inahukumu kwenye PR. Uhakiki
mtambuka wa jumla ya watoa huduma wa `check:docs-counts` ("Jumla ya marejeo ya mtoa huduma (hati dhidi ya moduli hai)") ni sehemu ya
gate ya counts na hufuata hali zake yenyewe.

Si katika familia yoyote, kwa makusudi: faili za sera zinazoamuliwa na watu (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) na viwango vya juu ambavyo
PR ya kipengele huenda ikalazimika kuhariri pamoja na msimbo (`quality-baseline.json` metric entries, viwango vya
typecheck/ukubwa wa faili/utata, `eslint-suppressions.json` — husafishwa na uendeshaji wa ESLint wa pre-commit wakati PR
inarekebisha ukiukaji uliogandishwa). `src/i18n/routeNamespaces.generated.json` pia inatengenezwa kiotomatiki lakini hubaki
katika PR za vipengele: programu huiingiza wakati wa utekelezaji, kwa hiyo haiwezi kusubiri uonyeshaji upya.

## Kuhifadhi Mapunguzo ya Ratchet — mwelekeo wa kushuka (#8584)

Ratchet ni nusu otomatiki tu, na ni nusu isiyofaa. **Kuongeza** kikomo ni uhariri wa JSON
wa mikono unaochukua sekunde kumi na ndiyo njia ya haraka zaidi ya kuondoa kizuizi kwenye PR nyekundu.
**Kupunguza** kikomo kunahitaji mtu aendeshe `--update` na aweke matokeo kwenye commit — na hadi
job ya `bank-ratchet-shrinks` ilipoanzishwa, hakuna workflow iliyokuwa ikifanya hivyo. Matokeo yaliyopimwa
(2026-07-25): faili 18 zilizogandishwa tayari zilikuwa na au chini ya kikomo cha faili mpya cha mistari 800, mbaya zaidi
ikiwa 132× (`src/shared/validation/schemas.ts`, mistari 19 ikiwa na kikomo cha 2,523); kiwango cha juu cha
uchangamano kilipanda `1794 → 2169` kupitia takribani madokezo 37 ya kuweka baseline upya huku kukiwa na punguzo moja tu
(−1); na "bana kupitia `--update` katika mzunguko unaofuata" iliandikwa mara 31 na kutekelezwa
mara moja. Kikomo kinachoendelea kuwepo baada ya msimbo uliokisababisha kuondolewa hubadilisha kimyakimya kila
utenganishaji uliokamilika kuwa ruhusa ya ukuaji kwa yeyote atakayehariri faili baadaye.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** hufunga mzunguko huo:

|                   |                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| Huendeshwa kwenye | `schedule` (3×/siku) + `workflow_dispatch` — kimakusudi **si** `push`                                         |
| Hupima            | `release/vX.Y.Z` ya juu zaidi, kwa utatuzi sawa + kinga dhidi ya injection kama `release-green`               |
| Huandika          | `check:file-size --update` na `check:complexity-ratchets --update` (zote zimeundwa kupunguza pekee)           |
| Huthibitisha      | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                      |
| Husafirisha       | PR moja inayosasishwa kila wakati dhidi ya branch ya toleo — husasishwa kwa lazima, kamwe haitumiwi kwa wingi |

Uhifadhi hufanywa kwa mafungu badala ya kwa kila push kwa sababu hauna sharti la muda wa kusubiri (punguzo
linalohifadhiwa ndani ya saa 8 linatosha), ilhali kuendesha kwa kila merge kungejenga upya branch ya PR mara kwa mara
wakati wa kampeni za merge na kugharamia ukaguzi kamili wa ESLint kila mara. Ugunduzi hubaki kwenye
push (`release-green`); uhifadhi pekee ndio unaofanywa kwa mafungu.

### Kithibitishaji cha usalama

Job huandika kwenye baseline bila usimamizi, kwa hivyo `verify-ratchet-bank.mjs` ndicho kinachofanya
hilo likubalike. Hulinganisha tree ya baada ya `--update` dhidi ya `HEAD` na **husitisha job
kabla commit yoyote haijaundwa** — bila kufungua PR — isipokuwa kila badiliko ni mojawapo ya:

- ingizo la nambari la `frozen` / `testFrozen` **limepunguzwa** au **limeondolewa**
- `complexity-baseline.json` → `count` **imepunguzwa**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **imepunguzwa**

Kitu kingine chochote husababisha kushindwa: kuongeza nambari, kuongeza ingizo, kubadilisha `cap`/`testCap`, au
kufuta/kuandika upya dokezo la `_rebaseline_*` (madokezo hayo ndiyo rekodi ya ukaguzi inayoeleza kwa nini kila
kiwango cha juu kipo na yanahifadhiwa ndani ya object ileile ya `frozen` pamoja na maingizo ya faili).
Bot inayoweza kuongeza kikomo ingekuwa mbaya zaidi kuliko hali ya sasa. Kinga dhidi ya dororo:
`tests/unit/verify-ratchet-bank.test.ts`.

Job haisukumi kamwe kwenye `release/*` — binadamu huunganisha PR, kwa hivyo kipimo kibaya
hakiwezi kuingizwa bila kukaguliwa.

## Sera ya Orodha ya Walioruhusiwa

Kila lango ambalo haliwezi kushindwa kwa ukiukaji uliokuwepo awali hutumia orodha ya vibali iliyogandishwa (km, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Sera ni:

**Rekebisha sababu ya mizizi; tumia orodha ya wanaoruhusiwa tu wakati ukiukaji upo awali na hauwezi kurekebishwa katika PR sawa.**

Wakati wa kuongeza kiingilio kwenye orodha ya ruhusa:

1. Jumuisha maoni na uhalalishaji.
2. Rejelea suala la ufuatiliaji (kwa mfano, `// #3498 — Phase 2 feature, not yet implemented`).
3. Ondoa ingizo katika PR ile ile inayorekebisha ukiukaji — ingizo la zamani ambalo halikandamii ukiukaji unaoendelea yenyewe ni kasoro (utekelezaji wa muda wa 6A.3 utashindwa lango kwenye ingizo la orodha ya ruhusa ya yatima pindi tu litakapotekelezwa).

Fanya** sivyo** ongeza maingizo ya orodha ya wanaoruhusiwa ili kufanya majaribio kupita haraka. Lango la kijani na orodha ya ruhusa inayoongezeka ni hisia ya uwongo ya ubora.

### Lango linaposhindikana kwenye PR yako

1. **Soma pato la lango kwa uangalifu** — inakuambia ni faili gani au ishara gani iliyokiuka sheria.
2. **Rekebisha ukiukaji** — milango mingi ni ukaguzi wa mfumo wa faili ambao hupita mara tu msimbo unapokuwa sahihi.
3. **Ikiwa ukiukwaji umekuwepo** (yaani, hukuitambulisha lakini lango sasa linaifunika): ongeza ingizo la orodha ya viingilio na maoni ya uhalalishaji na suala la ufuatiliaji.
4. **Ikiwa lango ni lango** (utangazaji, maonyo ESLint, urudufishaji, utata): mabadiliko yako yalifanya kipimo kibaya zaidi. Rekebisha suala la msingi, au (mara chache) endesha `npm run quality:ratchet -- --update` ikiwa mabadiliko ni ya kimakusudi na uharibifu wa kipimo unakubalika — lakini andika kwa nini katika maelezo ya PR.
5. **Milango ya ushauri** (`continue-on-error: true`) ni — za habari hazizuii kuunganisha lakini zinaonekana katika muhtasari wa CI. Zirekebishe hata hivyo.

---

## Kuongeza Lango Jipya

1. Unda `scripts/check/check-<name>.mjs` (au `.ts`). Malango ya sera hutoka kwa 0/1.
   Malango ya aina ya ratchet hutoa kipimo kwenda `quality-metrics.json` kupitia `collect-metrics.mjs`.
2. Ongeza `"check:<name>": "node scripts/check/check-<name>.mjs"` kwenye `package.json`.
3. Liunganishe katika `.github/workflows/ci.yml` chini ya kazi inayofaa
   (sera → `lint` au `docs-sync-strict`; ratchet → `quality-gate`).
4. Ikiwa lina orodha ya ruhusa, tumia `reportStaleEntries()` kutoka
   `scripts/check/lib/allowlist.mjs` ili maingizo yaliyopitwa na wakati yatambuliwe kiotomatiki.
5. Andika jaribio katika `tests/unit/build/` linaloshughulikia mantiki ya utambuzi ya lango.
6. Sasisha hati hii (ongeza safu kwenye jedwali la kazi husika).

---

## Zana za wakala: LSP-in-the-loop (hiari)

Zaidi ya malango ya CI, OmniRoute huja na kiunzi cha **hiari** cha `agent-lsp`
(`.mcp.json` ya kiwango cha mradi, Awamu ya 7 Jukumu la 15). Unda `.mcp.json`
ili kutoa seva ya lugha ya TypeScript kwa mawakala wa uandishi wa msimbo, ili watambue alama /
uchunguzi **kabla** ya kuandika msimbo — nyenzo ya kukamilisha `typecheck:core` inayotekeleza ukusanyaji kabla ya madai
na kupunguza makosa ya "alama zilizobuniwa" kuanzia kwenye chanzo. Kwa makusudi
haipakuliwi kiotomatiki (unachagua na kuthibitisha daraja la MCP↔LSP); ingizo lenye hitilafu hurekodi tu
kosa la muunganisho na kamwe halivunji vipindi.

---

## Orodha ya Kusawazisha (mapitio ya ROI — Awamu ya 9 Mzunguko wa 3)

Orodha hii ilipatanishwa na `ci.yml` tarehe 2026-06-17 (toleo la awali lilipuuza
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Mapitio ya ROI ya seti iliyopatanishwa
yalibainisha watahiniwa wafuatao wa kusawazisha. **Miuungano ni mabadiliko ya kimakanika ya CI; mabadiliko/kuondoa ni maamuzi ya sera yaliyohifadhiwa kwa mwendeshaji.** Hakuna kilicho hapa chini kimetekelezwa bado.

**Pia haijaandikwa hapo juu** (ushauri, ishara dhaifu): kazi ya `docs-lint`
(markdownlint + Vale, kazi nzima ikiwa `continue-on-error`) na mtiririko wa kazi wa
vichanganuzi huru `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` iko
katika `quality-baseline.json` lakini haijaunganishwa na ratchet inayozuia katika `ci.yml` — kipimo hiki kwa sasa kimeachwa bila matumizi.

### Muungano / kuondoa marudio (kimakanika, hatari ndogo)

Kila mtahiniwa alithibitishwa dhidi ya hali hai ya lango tarehe 2026-06-17 (amini-lakini-thibitisha);
miungano kadhaa iliyoonekana kuwa "wazi" ilificha deni na **si badala safi za moja kwa moja**.

- **`check:docs-sync` huendeshwa mara mbili** — pekee katika kazi ya `lint` na tena ndani ya `check:docs-all` (`docs-sync-strict`) na hook ya husky ya kabla ya commit. ✅ **IMEKAMILIKA** — mwito huru wa `lint` umeondolewa.
- **Uchanganuzi wa CVE** — ❌ **Si muungano safi.** `audit:deps` huzuia ushauri wa kiwango cha juu na muhimu (kwenye uendeshaji usio wa PR na kwenye maombi ya kuvuta yanayobadilisha manifest ya utegemezi) pamoja na ukaguzi usiokamilika katika lockfile zote tano. `check:vuln-ratchet` (osv) hushindwa ikitokea _regression_ ikilinganishwa na msingi uliowekwa kwenye hazina na hukataa vipimo vilivyokosekana vinapohitajika. Zihifadhi zote mbili ili kudumisha kiwango maalum cha ukali wa npm, risiti huru za ukaguzi wa vifurushi, na ukaguzi wa msingi wa OSV.

### Vighairi vya ushauri wa utegemezi

`config/quality/dependency-audit-exceptions.json` huhifadhi ushauri ambao `audit:deps` na
`check:vuln-ratchet` huweka kando wakati marekebisho hayawezi kuwasilishwa
(`scripts/lib/dependency-audit-exceptions.mjs`).
Ingizo hutaja kifurushi kimoja kilicho chini ya toleo moja, vitambulisho vya GHSA
vinavyohusika, wazazi wa dev wanaoruhusiwa kukihitaji, `expiresAt`, suala la ufuatiliaji na sababu. Ingizo hutumika tu wakati:

- kila nakala ya kifurushi iliyo chini ya marekebisho katika lockfile hiyo ni `dev: true` na inahitajika tu na wazazi wa dev waliotajwa (njia ya uzalishaji husababisha lango kushindwa);
- ushauri umeorodheshwa na si muhimu (ushauri mpya au muhimu bado huzuia);
- haujaisha muda wake, na matoleo ya hivi karibuni katika `retireWhenLatest` bado hayategemei major iliyorekebishwa.

Kuongeza au kurefusha ingizo ni uamuzi wa mmiliki. Ingizo la sasa: `tar` iliyo chini ya 8.0.0 (#21921).

- **Ugunduzi wa mizunguko** — ✅ **IMEKAMILIKA** (#15159 G-01/G-02). Maandishi ya zamani hapa yaliita `check:cycles` lango "la kijani, lililoratibiwa" na kuhalalisha kulifanya liwe la kuzuia kwa sababu `check:circular-deps` (dpdm) iliripoti mizunguko 91. Huo ukijani ulikuwa **kijani cha uwongo**: `check:cycles` ilichanganua saraka ndogo 5 (faili 450), ililingana tu na `import|export … from` za tuli, na ikaacha kila kibainishi cha `@/` na `@omniroute/open-sse/`, hivyo haikuweza kuona mizunguko ya dynamic-import + alias iliyotawala hazina. Imerekebishwa: lango sasa hupitia `src` + `open-sse` (faili 5023), hukusanya vibainishi kutoka AST ya TypeScript (hivyo `import("…")` huhesabiwa na `typeof import("…")` katika nafasi ya aina haihesabiwi), na kutatua `paths` za tsconfig. Hupata mizunguko **14**, si 0. Kwa kuwa mizunguko 14 iliyokuwepo awali haiwezi kurekebishwa katika PR ya lango, `check:cycles` sasa ni **ratchet** (`--ratchet`, dari `metrics.cycles.value = 14` katika `quality-baseline.json`, `direction: down`) — huzuia _regression_ yoyote na idadi inaweza tu kupungua. CI huendesha `npm run check:cycles:ratchet`. Kupunguza deni kunaenda pamoja na **A-01**. `check:circular-deps` (dpdm) inabaki kuwa ya ushauri kama maoni ya pili mapana zaidi.
- **Utata** — ✅ **IMEKAMILIKA** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): matembezi moja ya ESLint, huhesabu kwa ruleId ili misingi ya cyclomatic+max-lines na cognitive ibaki huru; `check:complexity` / `check:cognitive-complexity` binafsi zinasalia kwa `--update` ya ndani.
- **Kupinga udanganyifu kuhusu `/api`** — ✅ **IMEKAMILIKA** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): orodha moja ya FS ya `src/app/api`, openapi-routes + docs-symbols bado huripoti kwa kujitegemea; binafsi zinasalia kwa uendeshaji wa ndani.
- **`check:node-runtime` huendeshwa katika kazi 11** — ⚠️ **ROI ndogo.** Kila moja ni runner tofauti na ukaguzi huchukua chini ya sekunde 1; akiba yote ni takriban sekunde 10, huku ikipoteza ulinzi wa bei nafuu kwa kila kazi. Haifai usumbufu huo.
- **`typecheck:noimplicit:core` kwenye CI lint** — ✅ **imeondolewa kwenye kazi ya lint** (ilikuwa ya ushauri `continue-on-error`); eneo la aina linalozuia ni `typecheck:core` + `check:type-coverage`. Skripti ya ndani imehifadhiwa.

### Badilisha / amua (sera ya mwendeshaji)

- `check:openapi-security-tiers` (ya ushauri) — ❌ **Haiwezi kubadilishwa kwa usafi.** Hutoka na msimbo 0 lakini huonya kuwa njia kadhaa za `traffic-inspector` zilizo chini ya `LOCAL_ONLY_API_PREFIXES` hazina ufafanuzi wa `x-loopback-only: true`. Kuitekeleza kunahitaji kwanza kuongeza fafanuzi hizo kwenye `openapi.yaml`.
- `typecheck:noimplicit:core` (ya ushauri) — kwa kiasi kikubwa imefunikwa na ratchet inayozuia ya `check:type-coverage`. Ibadilishe iwe ratchet au ondoa upitishaji wa pili wa `tsc` unaojirudia.
- `test:vitest:ui` (sasa **inazuia**) — kushindwa kulikokuwepo awali kumeondolewa wazi katika `vitest.config.ts` kwa maoni ya ufuatiliaji ya `// #8618`; kushindwa kupya kunashindwa kazi.
- `check:secrets` (gitleaks, ratchet inayozuia iliyogandishwa katika chanya 3 za uwongo zilizoandikwa) — ruhusu hizo 3 ili kufikia 0, au ishushe iwe ya ushauri. Inaingiliana na uchanganuzi asilia wa siri wa GitHub + `check:public-creds`.
- `check:pr-evidence` (inazuia, hutafuta maandishi ya mwili wa PR) — hatari kubwa ya chanya za uwongo; kuiondoa hudhoofisha utekelezaji wa Kanuni Ngumu #18, kwa hiyo hili ni uamuzi halisi wa sera.
- `semgrep` (ya ushauri, huru) — inaingiliana na CodeQL kwa familia za OWASP; unganisha msingi wake na ratchet au uiondoe.

## Nyaraka Zinazohusiana

- Ugavi-mnyororo (mafanikio, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — muhimu-kuweka lango la usawa

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, kazi `i18n-ui-coverage`). Inalinganisha seti ya vitufe vya kila `src/i18n/messages/<locale>.json` na `en.json` na inashindikana kwenye jani lolote ambalo halipo au la ziada, bila kujali wakati ufunguo uliongezwa. `__MISSING__:` vishika nafasi vinahesabiwa kama vilivyopo (maudhui yao ni biashara ya lango la uwiano). Ni kijalizo kamili cha milango miwili diff-based/percentage : `check-ui-keys-coverage` hutekeleza 80% ya sakafu kwa kila eneo (funguo 43 ambazo hazipo kati ya ~ 13,000 bado zinasomwa 99.7%) na `check-new-key-coverage` huamua funguo PR inaongeza kwa `en.json`. Kundi la eneo linatolewa kutoka `en.json` ya siku tawi lake linakatwa na kutafsiriwa kwa siku wakati msingi unaendelea kuongeza funguo; kundi PR haliongezi ufunguo wenyewe, kwa hivyo ndugu wote wawili walinyamaza wakati kundi 1 (#13044) lilipopata funguo 43 fupi katika lugha tisa na bechi 2 (#13660) funguo 10 fupi kati ya nane (2026-09-15). Rekebisha nyekundu na `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; jani la `extra` linamaanisha chanzo kiliidondosha — `sync-ui-keys` inaiangusha (`--prune-extra`, chaguo-msingi). `--warn` inaripoti bila kushindwa. `--catalog=cli` inaendesha ulinganisho sawa juu ya `bin/cli/locales` (`npm run i18n:check-keys:cli`); hatua zote mbili zinaishi kazini `i18n-ui-coverage`. Ukaguzi kamili ni hali ya kutoa pekee: kipengele PR huona `SKIP reason=pr-mode` na urekebishaji unaendelea katika uonyeshaji upya wa toleo au wimbi la tafsiri, kamwe katika kipengele PR; PR inayobadilisha katalogi za eneo kila moja imehukumiwa dhidi ya msingi wa kuunganisha badala yake (tazama "Njia mbili" chini ya kazi `i18n-ui-coverage`).

### `check-new-key-coverage` — lango jipya la ufunguo wa i18n

Ndugu wa `check-ui-value-drift`. Huyo anapata thamani ya Kiingereza ambayo ilikuwa** imeandikwa upya** huku tafsiri zake zikiachwa nyuma; huyu anashika ufunguo wa Kiingereza ambao ulikuwa** aliongeza** wakati baadhi ya wenyeji hawakuwahi kuipokea.

`check-ui-keys-coverage` haiwezi kuona darasa hili: inatekeleza asilimia ya sakafu kwa kila eneo, na funguo kumi na moja ambazo hazipo kati ya ~ 13,000 huacha ufikiaji kwa 99.9%. Asilimia kwa kila lugha haiwezi kueleza "kipengele hiki kimesafirishwa bila kutafsiriwa" — kipengele kizima kinaweza kutua katika lugha mpya bila maandishi na kamwe kutosogeza nambari.

Tukio ambalo linasimba: Awamu ya 3 ya Turubai ya Orchestration ilitafsiri funguo zake kumi na moja katika lugha 42 zilizokuwepo wakati huo. Saa kadhaa baadaye kundi la lugha ya Umoja wa Ulaya (#13044) lilichukua repo kwa maeneo 51, na wageni tisa (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) hawakuwahi kuzipokea. `deepMergeFallback` inabadilisha Kiingereza kwa ufunguo ambao haupo, kwa hivyo hali ya kutofaulu haikutafsiriwa UI badala ya UI — tupu halisi, na kimya kwa ujenzi.

Ni kama ndugu yake** tofauti-kufahamu** , ikilinganisha Kiingereza kwenye msingi wa kuunganisha dhidi ya mti unaofanya kazi, kwa hivyo mapengo yaliyokuwepo hapo awali hubaki yakiwa yameganda na lango halihitaji uhamiaji ili kuwasha.

**Alama ya `__MISSING__:<english>` hairidhishi (tangu 2026-09-17).** Ilikuwa ni uhawilishaji uliorekodiwa — wakati wa kutekelezwa unarejea kusahihisha — ya Kiingereza hadi kipengele cha nane PRs mnamo 2026-09-16 kiliongeza funguo 61 na kugonga alama katika lugha zote 65 badala ya kutafsiri: lango hili lilikubali kila moja, hakuna kilichozuia PRs, na kizuizi cha kuzuia kilishindwa kwa kila lango la utafsiri wa 2% kisha kushindikana kwa kila lango la kutafsiri 2. > 2.5 % + 0.5). Alama sasa inahukumiwa kama tafsiri isiyopo. Hali ya toleo pekee tangu 2026-11-13: kipengele PR kinaonekana `SKIP reason=pr-mode`, na kwenye toleo PR (`BASE_REF=origin/main`) lango huamua kila funguo mzunguko unaoongezwa. Rekebisha nyekundu katika uonyeshaji upya wa toleo au wimbi la tafsiri na `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, au lugha zote sambamba na `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, inakataa kuanza bila `OMNIROUTE_TRANSLATION_*` env). Ufunguo ambao lazima ubakie Kiingereza (jina lililobandikwa product/engine/flag ) ni katika `scripts/i18n/untranslatable-keys.json`, kamwe nyuma ya alama. `vi` inapiga marufuku alama moja kwa moja (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — lango la majaribio lililoegeshwa

Faili katika orodha ya `vitest.config.ts`'s `exclude` ni jaribio ambalo halifanyiki, na inaonekana kama chanjo kwa yeyote anayesoma mti. Faili sitini na mbili zimekusanywa nyuma ya maoni `// #8618 — pre-existing failure; remove this exclusion when fixed`. Toleo la #8618 lilifungwa mnamo 2026-08-11 huku orodha iliyofuatilia ilikua kutoka maingizo 45 hadi 62, kila moja mpya ikirithi maoni yanayoelekeza kwenye suala lililokufa. Wakati orodha hatimaye ilipimwa faili kwa faili (#13204),** 51 kati ya 62 zilipita dhidi ya mti wa sasa bila mabadiliko ya chanzo** .

Lango linahitaji kila kutengwa ambalo linasuluhisha faili halisi ili (a) kutaja suala la ufuatiliaji na (b) kuonekana katika `config/quality/vitest-exclusions.json` na hali yake iliyopimwa, kwa hivyo kuongeza moja ni tofauti inayoweza kukaguliwa katika faili maalum badala ya safu moja zaidi katika safu ya ingizo 60. Kwa makusudi haifanyi tena majaribio yaliyotengwa — ambayo yanagharimu ~ dakika 10 na ni ya kazi ya mara kwa mara; rekodi za hesabu wakati kila moja ilipimwa mara ya mwisho.
