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

## Orodha ya milango na wasifu wa utekelezaji

### Uandikishaji wa wagombea

Workflows za CI na Quality Gates kila moja hutoa uamuzi thabiti: `Gate / CI` na
`Gate / Quality`. Sera yao ya uandikishaji yenye matoleo huorodhesha kila kazi ya
juu kama ya lazima au ya ushauri. Kazi ya lazima inayotumika lazima ifanikiwe: matokeo
yanayokosekana, yaliyoghairiwa, yaliyorukwa, yanayosubiri na yasiyojulikana hayawezi
kuanzisha PASS. Uainishaji halali wa docs-only au catalog-only unaweza kufanya lane ya
msimbo isitumikike; PR isiyo na msimbo basi inadaiwa kazi ya `test-doc-pinned` (sharti
`pr-without-code`) badala yake; PR ya rasimu si mgombea aliyekubaliwa. Lebo ya `hotfix`
haitoi msamaha wa ushahidi.

Workflows zote mbili hushughulikia PR zinazoingia kwenye matawi ya main/release, push
kwenda `main`, dispatch ya mwongozo na matukio ya merge-group. Push, dispatch na
merge-group huendesha uteuzi kamili. Pushes kwenda `release/**` hazizianzishi
(2026-10-18): kila mabadiliko tayari yaliendesha matrix kwenye PR yake na mchanganyiko
ulio-merge ni jukumu la Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forks na merge groups hutumia hosted runners kwa kazi ambazo vinginevyo huchagua
self-hosted runners; uwezo wa kutosha wa hosted lazima uthibitishwe kabla ya
uzinduzi.

PR ya kawaida huendesha uteuzi wa haraka. Lanes za `full-code` za sera ya uandikishaji
(package artifact, Electron smoke, Bun SQLite, ecosystem na protocol clients)
huendeshwa tu kwenye rasimu ya foleni ya Mergify au kwenye uendeshaji kamili:
`gh workflow run ci.yml --ref <branch>`. Suite ya ujumuishaji (`test-integration`, shards
mbili) iliondoka kwenye lanes hizo tarehe 2026-11-28 na huendeshwa kwenye kila PR ya
msimbo iliyo tayari: ilipokuwa ikiendeshwa tu kwenye kundi la omni-queue, PR iliyovunja
test ya ujumuishaji ilikuwa ya kijani yenyewe na nyekundu kwenye kundi.

Browser E2E (`test-e2e`, shards tisa, sharti `e2e-surface`) iliondoka kwenye hizo tarehe
2026-11-29 kwa sababu hiyo hiyo: #21442 ilibadilisha modal ya dashboard, ikaruka E2E kwenye
CI yake yenyewe na ikafeli spec kwenye kundi la omni-queue. Uendeshaji kamili bado
huiendesha kwa kila diff yenye msimbo ambao si wa tests-only. PR iliyo tayari huiendesha,
na `Gate / CI` huihitaji, wakati diff inagusa eneo la E2E; PR nyingine hui­rukisha. Eneo
hilo ni matokeo moja ya classifier, `e2eSurface`
(`touchesE2eSurface()` katika `scripts/quality/classify-pr-changes.mjs`), linalosomwa na
`if` ya kazi pamoja na sharti la uandikishaji. Husoma kile ambacho PR inabadilisha juu
ya tip ya msingi: faili za merge commit ambazo uendeshaji hu-checkout, dhidi ya mzazi
wake wa kwanza
(`scripts/quality/pr-merge-files.mjs`, hupitishwa kwa `--e2e-surface-from`). Bendera
nyingine husoma `base.sha..head.sha`, na kwenye PR iliyo nyuma ya msingi wake diff hiyo
pia huorodhesha, kinyume, kile ambacho msingi ulibadilisha tangu sehemu ya matawi
(#21344, commits 103 nyuma: faili 333 dhidi ya 8). Wakati orodha ya merge commit
haiwezi kusomwa, `e2eSurface` huwa `true`. Eneo hilo ni:

- kiolesura: domain ya mabadiliko ya `ui` (`src/app/(dashboard)/**` na
  `src/shared/components/**`), sehemu iliyobaki ya `src/app/**` bila `src/app/api/**`
  na bila route handlers (kurasa zilizo nje ya dashboard, layouts, `globals.css`, kurasa
  za hitilafu) na kit iliyowekwa ndani ya mradi `packages/ui-kit/**`, kila moja ikiwa
  bila tests na nyaraka zake;
- maingizo ambayo kila ukurasa hupitia: `src/proxy.ts` na `src/server/authz/**`
  (pipeline ya authz huamua ufikiaji wa kila ukurasa, ikijumuisha njia ya kwenda
  `/login`), `next.config.*`, `postcss.config.*`, `package-lock.json` (kuinuliwa kwa
  `next`, `react` au `@playwright/test` hubadilisha app au runner ya suite yenyewe),
  `src/i18n/request.ts` na `src/i18n/routeNamespaces.generated.json`, bila tests na
  nyaraka zake;
- faili za suite yenyewe: `tests/e2e/**` bila faili za `*.test.*` humo (`ecosystem`,
  `protocol-clients` na `system-failover` ni za kazi nyingine; `testMatch` ya Playwright
  ni `**/*.spec.ts`, kwa hiyo kinachohesabiwa ni specs na modules zilizo kando yake
  ambazo hu-import), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` na `scripts/dev/run-next-playwright.mjs` (server
  ambayo Playwright huanzisha).

Vilivyoachwa kimakusudi, ili PR kama hiyo bado itimize specs za E2E kwanza kwenye kundi
la omni-queue:

- `package.json` pekee: scripts zake hubadilika mara kwa mara na hazibadilishi app
  (kuinuliwa kwa dependency pia hubadilisha `package-lock.json`, ambayo huhesabiwa);
- `public/**`: faili tuli ambazo server huhudumia zilivyo;
- `src/i18n/messages/**`: diff ya catalog-only si msimbo, kwa hiyo build ambayo kazi ya
  E2E inahitaji haiendeshwi kwa ajili yake, na wimbi la tafsiri ni la release;
- hooks na stores zilizoshirikiwa zilizo nje ya njia hizo: hakuna prefix ya njia
  inayozitenganisha bila graph ya imports;
- msimbo wa backend: `src/app/api/**` na kila Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) kwingineko chini ya `src/app/**`, kama
  `src/app/a2a/route.ts` na `src/app/healthz/route.ts`. Handler iliyo chini ya
  `src/app/(dashboard)/**` hubaki kwenye domain ya `ui`.

PR zinazodai shards hizo tisa kabla ya `Gate / CI` kutokana na sharti hili, kando na PR
za vipengele zilizo kwenye eneo hilo:

- PR ya release kwenda `main`, mara inapoondoka kwenye rasimu: merge commit yake hubeba
  mzunguko mzima;
- PR za sync-back (`main` kwenda kwenye `release/vX.Y.Z` inayofuata) ambazo merge yake
  huleta faili ya kiolesura au mojawapo ya maingizo yaliyo hapo juu;
- PR ya roboti kutoka `chore/derived-refresh` inapobadilisha
  `config/quality/e2e-timings.json`.

Kila receipt ya JSON hutambua SHA iliyofanyiwa checkout, uendeshaji wa workflow na
jaribio. CLI hukataa kutolingana kwa SHA ya checkout/event. Tests za workflow hufunga
uanachama wa sera kwenye orodha ya `needs` ya kazi ya uamuzi ili lane mpya au iliyoondolewa
isiweze kutoweka kimya kimya. Receipts hushughulikia workflow yao wenyewe, si
uchapishaji, deployment au mambo ya ndani ya scanner ya ushauri iliyopo. Kuamilisha
majina yote mawili ya check katika sheria za matawi ni mabadiliko tofauti ya kiutawala;
kuongeza kazi hizi pekee hakulindi tawi.

### Foleni ya merge

> **2026-11-19: foleni ya kuunganisha ya Mergify imestaafishwa** (uamuzi wa mmiliki). `.mergify.yml` haitangazi tena foleni na inakataa amri za Mergify zinazounganisha au kuandika upya pull request.
> PR za matoleo zinaunganishwa kwa mkono chini ya seti ya sheria ya hazina "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) hadi omni-queue iendeshe katika hali ya moja kwa moja, na kupitia
> omni-queue baada ya hapo ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Ushughulikiaji wa drafts za Mergify katika mtiririko wa kazi ulioelezwa hapa chini bado uko kwenye `ci.yml` na `quality.yml`, lakini hakuna draft ya Mergify inayofunguliwa tena.

Lebo ya `queue` hutuma PR kwenye foleni ya Mergify (`.mergify.yml`). Mergify hufungua PR ya draft kwenye
tawi la `mergify/merge-queue/`, CI huendesha uteuzi kamili hapo, na PR ya awali huunganishwa
wakati `Gate / CI`, `Gate / Quality` na `Merge integrity (changelog + generated skills)` zinapofaulu.

Baada ya kuondolewa kwenye foleni, push haiweki PR tena kwenye foleni kila wakati. Toa maoni `@mergifyio queue` kwenye PR hiyo.

### Marekebisho ya kichwa/maelezo ya PR na ulengaji upya

`ci.yml`, `quality.yml` na `api-route-typecheck.yml` husikiliza tukio la `edited` la `pull_request`,
ambalo GitHub hutuma kwa mambo mawili tofauti:

- **Mabadiliko ya msingi** (ulengaji upya, kama ilivyo katika kila kusimamisha matoleo). Tukio hubeba
  `changes.base`. Uendeshaji huthibitisha head kwenye msingi wake mpya kama vile `synchronize`,
  katika kikundi cha pamoja cha concurrency, hivyo hughairi uendeshaji wa zamani kwenye msingi wa awali.
- **Marekebisho ya kichwa au maelezo** (`changes.title` au `changes.body`, bila `changes.base`). Boti hufanya
  kadhaa kwa kila pull request: Mergify huandika muhtasari wa foleni yake kwenye drafts zake, CodeRabbit huandika
  muhtasari wake, na programu ya Blacksmith huandika kijachini chake. Uendeshaji kama huo huchukua kikundi chake
  cha concurrency (`-metadata-edit-<run_id>`), hivyo hauwezi kughairi uendeshaji halisi kwenye head hiyo hiyo,
  na kila job hurukwa, ikiwemo `Merge integrity`. Uendeshaji huhitimishwa kama `skipped`.

Tukio la `edited` ambalo halitaji mabadiliko yoyote huendesha kila kitu.

Job iliyorukwa hupewa jina na usemi wake wa `name:` ambao haujatathminiwa, kwa hivyo kila job ambayo ukaguzi wake
unasomwa na mtumiaji kwa jina (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) ina jina la usemi. Job iliyorukwa ya uendeshaji wa marekebisho basi
haichukui kamwe jina linalohitajika, na ukaguzi wa uendeshaji halisi hubaki kuwa mpya zaidi wa jina hilo
kwa sheria za tawi, Mergify na omni-queue. Ukaguzi uliorukwa wenye jina linalohitajika ungesomwa kama
umefaulu na sheria za tawi na kama umeshindwa na Mergify, jambo lililoondoa #18961 kwenye foleni mara moja (2026-11-04).
omni-queue hairuhusu uendeshaji uliohitimishwa kama `skipped` kuchukua nafasi ya uendeshaji halisi
kwenye head hiyo ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Mkataba huu umewekwa bayana na `tests/unit/ci-mergify-candidate.test.mjs` na
`tests/unit/merge-queue/workflows.test.mjs`.

### Ushahidi uliohifadhiwa katika kipunguza acceptance

`scripts/quality/validate-release-acceptance.mjs` hupunguza mpango uliotolewa na manifest zake; haiamui
kwamba mpango huo unashughulikia mchakato kamili wa toleo.
Ripoti zake huweka wazi `releaseAcceptance: false`, hata wakati mpango huo ni
`VERIFIED`. Mtiririko wa kazi wa `release-acceptance.yml` bado hutumia fixtures za kivuli, si risiti halisi za
ujenzi, kifurushi, uanzishaji au upandishaji.

CLI inahitaji `--evidence-root` ili kuthibitisha ushahidi uliohifadhiwa. Faili hutatuliwa kama `<evidence-root>/<artifact_id>/<member>` na kuhashiwa kama SHA-256. Rekodi ya PASS
isiyo na ushahidi, faili lililokosekana au lililobadilishwa, njia isiyo salama au symlink huzuia
uthibitishaji. Faili zilizokosekana si sawa na kumbukumbu tupu zilizofaulu. Ukaguzi uliopo wa
SHA/run/attempt hubaki huru: baiti zinazolingana haziwezi kuokoa risiti iliyopitwa na wakati. Uadilifu wa faili si uthibitisho wa uhalisi wa utekelezaji au upandishaji wa artifact.

### Orodha ya msimbo tuli

Orodha ya matamshi ya npm yenye alias yenye matoleo na uanachama wa uchanganuzi tuli iko kwenye
`config/quality/gate-manifest.json`. Endesha `npm run check:gate-manifest` ili kuthibitisha majina ya
script na amri kamili dhidi ya `package.json`; nyongeza, uondoaji na mabadiliko ya amri hushindwa katika
hook ya ndani na job za uainishaji wa mabadiliko kwenye CI.
Alias si job ya workflow, tukio la matrix au kisa cha jaribio: hesabu hizi
hazipaswi kuwasilishwa kama vitu vinavyobadilishana.

Tumia `npm run quality:scan -- --list` au `npm run quality:scan:fast -- --list`
kukagua alias zilizochaguliwa bila kuzitekeleza. Runner huanzisha entrypoint ya npm, kwa hivyo runtime yake
(ikiwemo Bun pale iliposanidiwa) huhifadhiwa.
Manifest hurekodi alias zilizo nje ya profaili hizo kama zinazoombwa kando, na amri za matengenezo
haziruhusiwi katika profaili za uchanganuzi za kusoma pekee.

Profaili hizi hushughulikia uchanganuzi tuli pekee. Hazithibitishi majaribio ya bidhaa,
coverage, ufungashaji, ukaguzi wa nje au acceptance kamili ya toleo la candidate.
Uandikishaji wa workflow hutumia `config/quality/admission-policy.json` iliyounganishwa na
`scripts/quality/admission-verdict.mjs`. Profaili za release-observer hubaki tofauti;
kagua ukaguzi na risiti zinazotumika kwao kwa kujitegemea. Amri tuli za observer kamili zimetangazwa katika
`config/quality/release-green-static-profile.json`, zikiwemo `audit:deps`, uteuzi wa mutation-test na
ukaguzi wa tafsiri. Loader huthibitisha amri za npm dhidi ya package.json na matamko yaliyoigwa ya CI/Quality;
inakataa mabadiliko badala ya kutekeleza tokeni za shell kama arguments. Matokeo ya lazima ya SKIP/INCOMPLETE ya scanner
hayawezi kuthibitisha PASS. Profaili hurekodi vizuizi vyake vya nje na haichukui nafasi ya coverage
inayopangishwa, matrix za majaribio, ushahidi wa kifurushi au wa deployment. Orodha ya maelezo hapa chini
ni rejeleo, si uthibitisho kwamba gate iliendeshwa.

Script ziko chini ya `scripts/check/` (gates za sera) na `scripts/quality/` (injini ya ratchet).
Chanzo cha ukweli cha CI ni `.github/workflows/ci.yml`.

### Njia ya haraka ya PR ya toleo (`quality.yml`)

`.github/workflows/quality.yml` inakamilisha CI kwenye PR za main/release, push
kwenye `main`, dispatch na vikundi vya merge. PR hutumia ukaguzi wa haraka
unaotegemea vichujio vya njia. Build nakala iliyozimwa kabisa iliondolewa; ukaguzi
halisi wa build/package/boot bado upo kwenye CI. Suite ya unit na vitest huendeshwa
tu kwenye CI (`Unit Tests (N/16)` na `Vitest`).

| Job                                              | Wigo                                                                                                                                                    | Inazuia                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Docs Gates (fast-path)`                         | PR za docs/code; marejeo ya API docs na docs-all                                                                                                        | Ndiyo                    |
| `Fast Quality Gates`                             | PR za code; ukaguzi tuli ambao hakuna job ya ci.yml huendesha, ratchets za code mpya, ratchet ya TS7, majaribio ya sibling yaliyosahaulika (ya ushauri) | Ndiyo                    |
| `Impacted unit tests (TIA shadow)`               | PR za code; unit tests zinazoathiriwa na mabadiliko, kama ushahidi wa #8084 (nje ya `Gate / Quality`)                                                   | Hapana                   |
| `Merge integrity (changelog + generated skills)` | PR zisizo draft; ulandanishi wa changelog na generated skill                                                                                            | Ndiyo, ikijumuisha forks |

#### Ripoti ya majaribio ya sibling yaliyosahaulika

`npm run check:forgotten-sibling-tests` huendeshwa kama hatua ya ushauri ya `Fast Quality Gates` na kutumia tena
import resolver iliyo nyuma ya ramani ya athari za majaribio.
Kwa kila production module iliyobadilishwa, huripoti minyororo ya
`changed module/symbol -> static consumer -> candidate sibling test` iliyo bainishwa kwa uthabiti wakati candidate
test haipo kwenye diff ya pull request. Muhtasari wa Markdown na matokeo ya JSON huhifadhiwa kama
artifact ya workflow ya `forgotten-sibling-tests` kwa ajili ya calibration kabla ya rollout yoyote ya kuzuia.

Uuzaji wa nje wa barrel na imports zinazobadilika ni uchunguzi wa resolution pekee; haziundi kamwe
finding ya kuzuia. Vighairi vilivyopitiwa vinaishi katika
`config/quality/forgotten-sibling-allowlist.json`. Kila ingizo lazima litaje consumer na candidate
test, litoe mantiki mahususi, na liunganishe issue au pull request ya GitHub. Maingizo yenye muundo usio sahihi hushindikana
kwa usalama. Vighairi haviwezi kukandamiza candidate test iliyofutwa au diff inayoongeza `.skip`/`.todo`;
kupunguzwa kwa assertions na ufichaji mwingine vinaendelea kusimamiwa na gate ya `check:test-masking`, ambayo inazuia kwa kujitegemea.

### Job: `lint`

Huendeshwa kwa mabadiliko ya code katika PR zilizokubaliwa kwenda `main` au `release/**`. Huzuia merge ikishindwa.

| Script (`npm run ...`)            | Huthibitisha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Inazuia                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Toleo la Node.js liko ndani ya masafa yanayotumika                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ndiyo                                      |
| `check:cycles`                    | Uingizaji wa mzunguko katika `src/` + `open-sse/` yote (kulingana na AST, `paths` ya tsconfig imetatuliwa). Bare hutoka kwa msimbo 1 wakati wowote mzunguko wowote unapopatikana (imefungwa kwa kutofaulu tangu #15281) na huorodhesha SCC. `check:cycles:ratchet` (kile CI huendesha) huzuia wakati idadi inapozidi kikomo cha `metrics.cycles` katika `quality-baseline.json` — kwa sasa ni 14, `direction: down`, kwa hiyo inaweza tu kupungua (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ndiyo (ratchet)                            |
| `check:boundary`                  | Muunganiko wa `open-sse → src`: uingizaji wa kipekee kutoka faili hadi faili kutoka injini kwenda kwenye programu (`scripts/quality/measure-boundary.mjs`; orodha ya kingo ni kumbukumbu ya kazi ya urekebishaji ya mgawanyo wa msingi/moduli wa v4). Bare = ripoti ya ushauri (sawa na `quality:boundary`). `check:boundary:ratchet` (kile CI huendesha, pia katika mzunguko wa ratchet wa milango ya haraka ya `quality.yml`) huzuia wakati idadi inapozidi kikomo cha `metrics.boundaryOpenSseToSrc` katika `quality-baseline.json` — imeanzishwa kwa kipimo cha 771, `direction: down`; `--update` hupunguza tu; inahusiana na msingi kwenye PR (`--base-ref`, tazama hapa chini)                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo (ratchet)                            |
| `check:route-validation:t06`      | Mipangilio ya Zod ipo kwenye njia zote (sera ya Daraja la 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ndiyo                                      |
| `check:any-budget:t11`            | Hesabu ya `@ts-expect-error // any` haizidi bajeti (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ndiyo                                      |
| `check:provider-consistency`      | Kila mtoa huduma katika `providers.ts` ana ingizo linalolingana katika `providerRegistry.ts` (na kinyume chake, ndani ya allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ndiyo                                      |
| `check:model-lifecycle`           | Majedwali matatu ya uelekezaji yanayotunzwa kwa mkono yanasalia kuwa na ulinganifu na picha ya hali ya mzunguko wa maisha iliyowekwa kwenye hifadhi (#11503): `FITNESS_TABLE` (`taskFitness.ts`) haipeani alama kwa kitambulishi chochote kilichostaafishwa ambacho `REGISTRY` inaweza kuelekeza; kila lengwa la `BUILT_IN_ALIASES` lipo katika `REGISTRY` na halipo kwenye picha ya vitambulishi vilivyostaafishwa; kila kitambulishi kilichostaafishwa ambacho bado kiko katika `REGISTRY` kinaelekezwa mbele au kimeorodheshwa katika `allowedRetiredInCatalog`; na hakuna chanzo au lengwa la `DEFAULT_DEGRADATION_MAP` linaloonekana kuwa limestaafishwa katika picha hiyo. Hii haithibitishi kuwa modeli inatolewa kwa sasa na upstream inayofanya kazi. Nje ya mtandao — inalinganisha na `config/quality/model-lifecycle.json`, ambayo husasishwa kwa mkono kwa kutumia `npm run quality:refresh-model-lifecycle` (mtandao; haijaunganishwa na CI). `allowedRetiredInCatalog` ni ratchet ya kupunguza taratibu: ongeza ingizo tu ukiwa na suala la ufuatiliaji. | Ndiyo                                      |
| `check:fetch-targets`             | Kila `fetch("/api/...")` katika `src/` ya upande wa mteja hutatuliwa kuwa `route.ts` halisi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ndiyo                                      |
| `check:deps`                      | Vitegemezi vyote vinavyoweza kusakinishwa kwa `npm install` katika kila `package.json` kwenye hifadhi vimo katika `dependency-allowlist.json`; vifurushi vipya visivyowekewa toleo maalum au vilivyo na majina yanayofanana na vifurushi halali huripotiwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ndiyo                                      |
| `audit:deps`                      | Ukaguzi wa npm wa faili zote tano huru za kufunga (mzizi, Electron, programu-jalizi za OpenCode v1/v2 na mtoa huduma). Ushauri wa usalama wa kiwango cha juu na muhimu huzuia ombi la kuvuta linalobadilisha `package.json` au `package-lock.json` ya mizizi hiyo, pamoja na kila utekelezaji usio wa PR (toleo la kila usiku la Release-Green hufungua msingi wenye hitilafu); maombi mengine ya kuvuta hupokea onyo. Vighairi vilivyopitiwa na vyenye muda wa kuisha katika `config/quality/dependency-audit-exceptions.json` (vinavyoshirikiwa na `check:vuln-ratchet`) vinaweza kushughulikia ushauri ulioorodheshwa usio muhimu wa kifurushi cha wakati wa usanidi pekee; tazama "Vighairi vya ushauri wa vitegemezi" hapa chini. Ukaguzi unaokosekana au ulioshindikana ni HAUJAKAMILIKA na huzuia. Hashi za kufunga kwa kila eneo na ripoti huhifadhiwa.                                                                                                                                                                                                         | Ndiyo                                      |
| `check:lockfile`                  | Uadilifu wa `package-lock.json` — sajili ya https, heshi za uadilifu, hakuna ubatilishaji wa seva pangishi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ndiyo                                      |
| `check:licenses`                  | Orodha ya leseni za SPDX zinazoruhusiwa kwa vitegemezi vya uzalishaji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo                                      |
| `check:tracked-artifacts`         | Hakuna vizalia vya ujenzi / viungo vya mfano vya `node_modules` vilivyowekwa kwenye hazina (huendeshwa pia katika pre-commit ya husky; pre-push ni nyepesi kimakusudi — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ndiyo                                      |
| `check:ai-attribution`            | Hakuna trela ya `Co-Authored-By` ya AI/boti au kijachini cha uundaji wa AI katika komiti za PR, kichwa au mwili — Kanuni Ngumu #16 (katika mzunguko wa fast-gates wa `quality.yml` kwa PR→`release/**` — husoma mzigo wa tukio, haifanyi chochote nje ya PR — na hatua ya PR pekee katika lint ya `ci.yml` kwa PR→`main`; pia ndoano ya `commit-msg` ya husky; waandishi wenza binadamu wanaruhusiwa; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:vitest-exclusions`         | Kila kutengwa kwa Vitest hutaja suala la ufuatiliaji na huonekana katika `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ndiyo                                      |
| `check:file-size`                 | Faili za chanzo (`.ts`/`.tsx` katika `src/`, `open-sse/`, `electron/`, `bin/`) hubaki ndani ya `cap` na faili za majaribio (`*.test.ts(x)`) ndani ya `testCap`; faili zilizogandishwa katika `file-size-baseline.json` (`frozen` / `testFrozen`) hazipaswi kukua kupita ukubwa uliorekodiwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ndiyo                                      |
| `check:error-helper`              | Majibu ya hitilafu katika executors/handlers hutumia `buildErrorBody()` / `sanitizeErrorMessage()` (Kanuni Kuu #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ndiyo                                      |
| `check:migration-numbering`       | Majina ya faili za migration: mfululizo wa zamani wa `001`–`241` umehifadhiwa na faili mpya ni `YYYYMMDDHHMMSS_<description>.sql`. Ikilinganishwa na msingi wa PR, hukataa migration iliyoondolewa, iliyobadilishwa jina bila ingizo la uoanifu, na migration iliyo nje ya mpangilio au iliyohaririwa ambayo schema yake ya mwisho haibadiliki kwa mpangilio wowote. Pia huendeshwa katika ndoano ya husky ya pre-commit wakati commit inaandaa faili iliyo chini ya `src/lib/db/migrations/` (majina, nakala rudufu na mfululizo uliogandishwa pekee; ulinganisho na msingi hubaki kwenye CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:public-creds`              | Hakuna `client_id`/`client_secret` halisi za OAuth au funguo za Web za Firebase nje ya `publicCreds.ts` (Kanuni Kuu #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ndiyo                                      |
| `check:db-rules`                  | Hakuna SQL ghafi nje ya moduli za `src/lib/db/`; hakuna uagizaji wa barrel kutoka `localDb.ts` (Kanuni Kuu #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ndiyo                                      |
| `check:known-symbols`             | Executors za watoa huduma, mikakati ya uelekezaji, na watafsiri waliosajiliwa katika majedwali yao ya dispatch zinalingana na faili zilizo kwenye diski — hakuna alama zilizotengwa au zisizotangazwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ndiyo                                      |
| `check:route-guard-membership`    | Kila route inayozindua mchakato wa mtoto imeainishwa na `isLocalOnlyPath()` (Kanuni Kuu #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ndiyo                                      |
| `check:test-discovery`            | Kila faili la `*.test.ts` / `*.spec.ts` katika hazina linakusanywa na angalau zana moja ya kuendesha majaribio (ratchet: orodha ya faili yatima katika `test-discovery-baseline.json` inaweza tu kupungua)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ndiyo                                      |
| `check:test-tla-order`            | Hakuna faili la `node:test` lililo chini ya `tests/unit` linalosajili jaribio, kufikia `await` ya kiwango cha juu, kisha kusajili majaribio zaidi (#18045; ratchet: `test-tla-order-allowlist.json` inaweza tu kupungua)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ndiyo                                      |
| `check:agent-skills-sync`         | Vijenzi vilivyotengenezwa vya ujuzi wa mawakala vinaoana na katalogi yake ya chanzo (hakuna mkengeuko). Hali ya toleo hukagua kila ujuzi; ombi la kipengele (hali ya `pr`) hukagua tu ujuzi ambao maandishi yake yaliyotengenezwa yanahaririwa — tazama [Faili zilizotengenezwa na misingi inayotokana](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | Nembo/vijenzi vya watoa huduma vina ingizo lililorekodiwa la asili                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `lint:json`                       | Faili za usanidi za JSON zinachanganuliwa na kutimiza kanuni za lint za hazina                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | Mkusanyiko wa TypeScript bila hitilafu (maonyo ya ushauri pekee)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ndiyo                                      |
| `typecheck:noimplicit:core`       | `noImplicitAny` kali — ya kutazamia mbele; sehemu nyingi za kuita zilizokuwepo awali bado zinahitaji maelezo ya aina                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **Ya ushauri** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` inayolenga `src/app/(dashboard)/**` (#7033) — orodha iliyoruhusiwa ya faili 27 iliyochaguliwa na `typecheck:core` haijumuishi TSX yoyote ya dashboard, na `next build` pia haiwahi kukagua aina zake (`next.config.mjs` huweka `ignoreBuildErrors: true`), kwa hiyo urekebishaji wa vitambulishi vilivyotengwa humo (#6625/#6909) haukuonekana kwenye CI. Hulinganisha tofauti dhidi ya msingi uliogandishwa wa idadi kwa kila faili/kodi ya TypeScript (`config/quality/dashboard-typecheck-baseline.json`, kwa muundo uleule wa utekelezaji wa zamani kama `check:known-symbols`) — ni makosa MAPYA pekee yanayozidi idadi ya msingi ndiyo husababisha lango kushindwa; punguza hatua kwa hatua kwa `--update` kosa lililokuwepo awali linaporekebishwa.                                                                                                                                                                                                                                                                                                        | Ndiyo                                      |
| `check:build-typecheck`           | Ukaguzi wa aina wa uzalishaji wa programu nzima kupitia `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), ambao maeneo ya orodha iliyoruhusiwa ya faili 27 ya `typecheck:core` na lango la dashboard hayafikii. Hulinganisha tofauti dhidi ya `config/quality/build-typecheck-baseline.json`; idadi mpya au iliyoongezeka kwa kila jozi ya (faili, kodi) husababisha kushindwa, huku idadi iliyopungua ikikuomba upunguze hatua. `--update` hukataa wakati utekelezaji una jozi mpya au iliyoongezeka isipokuwa `--force-regressions` itumike, na hukataa faili iliyonyamazishwa hivi karibuni isipokuwa `--force-nocheck` itumike, kwa hiyo kupanua msingi ili kupata hali ya kijani na kutoa ukimya wa kudumu ni vitendo viwili tofauti vinavyokusudiwa. `--force` pekee hukataliwa. Pia hukagua eneo la ujenzi kutafuta `@ts-nocheck` dhidi ya `config/quality/ts-nocheck-baseline.json`, kwa sababu faili inayoitumia hairipoti uchunguzi wowote wa makosa na vinginevyo isingeonekana na lango lolote.                | Ndiyo                                      |

#### Programu mbili za typecheck hujibu kwa njia tofauti

`typecheck:core` na `check:build-typecheck` hukompili programu tofauti kwa
chaguo tofauti, na faili ileile inaweza kuwa safi katika moja na kujaa makosa katika nyingine.

`tsconfig.build.json` huweka `"strict": false`, kwa hiyo `noImplicitAny` imezimwa. Mipangilio ya core
hukompili orodha iliyoruhusiwa ya faili 27 iliyochaguliwa kwa chaguo kali zaidi na hufuata
grafu ya uingizaji ya kila ingizo, kwa hiyo faili ambazo hazionekani kamwe katika programu ya ujenzi
bado hukaguliwa humo.

Matokeo yake ni muhimu unapohukumu ikiwa faili imewekewa aina: **uchunguzi sufuri wa makosa
chini ya `check:build-typecheck` haumaanishi sufuri**. Kuondoa `@ts-nocheck` kutoka kwa faili 26
kulionyesha kuwa 23 kati yake zilikuwa safi katika programu ya ujenzi; kumi na sita kati ya hizo
zilionyesha takriban makosa 120 ya `implicit-any` katika ile kali. Kagua zote mbili kabla ya kutangaza faili kuwa safi.

### Kazi: `quality-gate`

Huendeshwa baada ya `lint` (husoma ripoti ya ESLint ya kazi ya lint), kwa sambamba na vipande vya unit na
`test-coverage`: haisubiri coverage. Huzuia muunganiko inaposhindwa.

| Script                       | Huthibitisha                                                                                                                                                                                        | Inazuia                |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | Hutoa `quality-metrics.json` (idadi za maonyo/makosa ya ESLint kutoka kwenye ripoti ya kazi ya lint, ufunikaji wa UI wa OpenAPI na i18n; hakuna ripoti ya ufunikaji katika kazi hii)                | Ndiyo (juu ya ratchet) |
| `quality:ratchet`            | Kila kipimo katika `quality-baseline.json` isipokuwa `coverage.*` hakijarudi nyuma (`--allow-missing --except coverage.`; maonyo ya ESLint ≤ msingi)                                                | Ndiyo                  |
| `check:duplication`          | Urudufu wa msimbo (jscpd@4) hauzidi msingi katika `quality-baseline.json`                                                                                                                           | Ndiyo                  |
| `check:complexity`           | Utata wa mzunguko wa kiwango cha faili hauzidi kikomo (`complexity` ya msingi ya ESLint + `max-lines-per-function`)                                                                                 | Ndiyo                  |
| `check:cognitive-complexity` | Ratchet ya utata wa kiutambuzi (`eslint-plugin-sonarjs`) — upitishaji tofauti wa ESLint; CI huendesha yote mawili yakiwa yameunganishwa kama hatua moja ya `check:complexity-ratchets`              | Ndiyo                  |
| `check:dead-code`            | Ratchet ya exports / faili ambazo hazitumiki (knip) hairudi nyuma ikilinganishwa na msingi                                                                                                          | Ndiyo                  |
| `check:compression-budget`   | Bajeti ya kipimo cha ukandamizaji — viwango vya chini vya uokoaji wa tokeni kwa kila injini havipaswi kurudi nyuma                                                                                  | Ndiyo                  |
| `check:type-coverage`        | Ratchet ya asilimia iliyoandikwa aina (`type-coverage`) hairudi nyuma; kwa kiasi kikubwa inachukua nafasi ya `typecheck:noimplicit:core`                                                            | Ndiyo                  |
| `check:codeql-ratchet`       | Idadi ya arifa wazi za CodeQL hairudi nyuma (inasoma kupitia `gh api`; huruka kwa utaratibu bila tokeni) — mzunguko wa kusasisha na kichochezi cha mwenyewe: angalia "Ratchet ya CodeQL" hapa chini | Ndiyo                  |
| `check:type-scale-ratchet`   | Kipimo cha aina cha Kit: saizi zilizo chini ya 12 px na `font-bold` katika `src/` pekee hupungua tu (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pia katika hook ya pre-commit                  | Ndiyo                  |

#### Ratchet ya ufunikaji huendeshwa katika `test-coverage`

Vipimo vya `coverage.*` vya `quality-baseline.json` havihukumiwi katika `quality-gate`. Kazi ya
`test-coverage` ("Ufunikaji") huvihukumu yenyewe, mara tu baada ya hatua inayounda ripoti iliyounganishwa
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` huhifadhi vipimo ambavyo majina yake yanaanza na kiambishi awali, `--except <prefix>`
  huhifadhi kila kipimo kingine (`scripts/quality/lib/metric-filter.mjs`). Kwa `--only coverage.`
  mkusanyaji husoma muhtasari wa ufunikaji pekee: hakuna matembezi ya ESLint wala artifact ya lint, kwa hiyo `test-coverage` haitegemei `lint`.
- Uendeshaji katika `test-coverage` ni mkali: hauna `--allow-missing`, kwa hiyo kipimo cha
  `coverage.*` cha msingi ambacho ripoti haijabeba husababisha kazi ishindwe. Kichujio kinachochagua
  hakuna kipimo cha msingi (kosa la kuandika kiambishi awali) hutoka na 2 badala ya kufaulu ikiwa na vipimo sifuri.
- Kila kipimo cha msingi huhukumiwa na kazi moja tu kati ya hizi mbili;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` husoma msingi na `ci.yml` na
  hushindwa vipande viwili vinapopishana au kuacha kipimo nje.

Kwa nini mgawanyo huu: `quality-gate` hapo awali ilisubiri `test-coverage` ili kusoma tu muhtasari wa ufunikaji,
jambo lililoweka kazi nzima mwishoni mwa njia muhimu ya CI, na `--allow-missing`
iligeuza ripoti ya ufunikaji iliyokosekana kuwa ratchet ya ufunikaji iliyorukwa. Ratchet
zinazoamuliwa sasa huendeshwa bila kujali kinachotokea kwenye vipande vya unit au kwenye kazi ya ufunikaji. Kurudi nyuma kwa ufunikaji husababisha kazi ya `test-coverage` ishindwe (angalia "Ufunikaji"), si tena "Ratchet ya Ubora".

#### Ufunikaji wa unit: umeunganishwa kwa kila kipande

Kila kipande cha `test-unit` hukusanya ufunikaji wake wa V8 usiochakatwa, na `test-coverage` hukusanya matokeo 16
kuwa ripoti inayofanya uamuzi. Kwenye kila tukio (ombi la kuvuta, push, mgombea wa omni-queue,
`merge_group`, dispatch):

- kila kipande huendesha suite ikiwa na ufunikaji ghafi wa V8, huufunga (`prepare-v8-coverage.mjs pack`),
  hukusanya artifact iliyofungwa kuwa jumla moja ya sehemu (`prepare-v8-coverage.mjs merge-shard`,
  kwa kutumia uandikishaji, uthibitishaji na ukusanyaji ambao `prepare` hutumia) na kuipakia kama
  `coverage-partial-<attempt>-<shard>`. Sehemu hiyo hubeba manifest ghafi iliyofungwa ambayo ilikusanywa
  kutoka kwake (`pack-manifest.json`, byte kwa byte). Kipande kilichofaulu hakipakii kitu kingine; kipande
  kilichoshindwa bado hupakia faili zake ghafi kama `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` huchagua mtayarishaji wa kila kipande kwa `select-v8-coverage.mjs <receipt> 16
partial` (jaribio la hivi karibuni la kipande, lililofaulu, likiwa na hatua zake za kufunga,
  kukusanya na kupakia zimekamilika: kanuni ambayo artifacts ghafi ilifuata, chini ya sera yake yenyewe ya receipt
  `v8-shard-partial-provenance-v1`), hupakua sehemu hizo 16 kwa kutumia kitambulisho cha artifact, huzikusanya
  (`prepare-v8-coverage.mjs combine`) na kutoa ripoti ya c8 ikiwa na viwango vya chini na ratchet ya ufunikaji hapo juu.

Inafeli kwa kufunga. `combine` husimamisha kazi kabla ya c8 kuanza wakati partial haipo, ni ya jaribio, run au candidate nyingine, ilibadilishwa (hash yake iliyopakiwa au ghafi), ni artefakti ghafi chini ya jina la partial, si ile iliyochaguliwa na receipt, iliunganishwa chini ya mzizi wa checkout tofauti na nyingine, au inataja ingizo ghafi, baiti au vyanzo vya candidate tofauti na manifesti iliyofungwa iliyoibeba. `prepare` na `merge-shard` hukataa partial iliyo chini ya jina la artefakti ghafi, na kila shard inayotarajiwa lazima ilete coverage yenye instrumentation. Ukaguzi dhidi ya manifesti iliyofungwa ni wa kimaelezo: unathibitisha kwamba partial na manifesti inayobebwa nayo zinakubaliana, si kwamba partial iliundwa kutoka kwenye faili hizo ghafi, kwa hiyo partial iliyoghushiwa na kufungwa tena kwa manifesti inayolingana hupita, kama vile artefakti ghafi iliyoghushiwa ilivyopita hapo awali. `tests/unit/build/v8-shard-partials.test.mjs` na `tests/unit/build/v8-partial-selection.test.mjs` zinaweka wazi ukataaji huo;
`tests/unit/build/ci-coverage-per-shard.test.mjs` inaweka wazi mtiririko wa kazi na kuendesha hatua zake kutoka mwanzo hadi mwisho.

Vipimo vilivyofanywa kwenye runs halisi (46251359087 na 46277472990): partial ina uzito wa MB 25–29, ambapo artefakti ghafi ya shard ilikuwa na uzito wa GB 2.6–2.8. Shard huchukua sekunde 40–70 zaidi: `merge-shard` huchukua sekunde 55–90 na upakiaji wa ghafi unaochukua nafasi yake ulichukua sekunde 15–26. Shard iliyokuwa polepole zaidi, ikiwa na muunganisho ndani yake, ilichukua dakika 27.8, takribani dakika 7 chini ya kikomo cha `test-unit` cha dakika 35 (kwenye kila tukio). Hatua ya muunganisho ina vikomo viwili, kwa hiyo muunganisho uliokwama husababisha hatua kufeli na shard bado huhifadhi faili zake ghafi: amri huendeshwa chini ya `timeout --kill-after=30s 300` ndani ya shell ya kazi, na `timeout-minutes` ya hatua ya dakika 6 hubaki kuwa kinga ya mwisho ya wakala wa runner. Kikomo cha wakala pekee hakikufikiwa wakati shard 3 ya candidate b156 ilikwama (job 142010779551, iliyoghairiwa baada ya dakika 30 kwa kikomo cha job). Heap yake ni MB 2048 kwa kila isolate ya V8: thread kuu na hadi thread 4 za uthibitishaji hubaki ndani ya GB 16 za runner, ambapo MB 8192 kwa kila moja ziliruhusu GB 40. Muda huo unarudi katika `test-coverage`: hai-download tena artefakti ghafi (sekunde 126–259; MB 211 za partials badala ya GB 21.8), haiwachi tena diski ya runner kwanza (sekunde 52–147; runner mwenyeji alikuwa na GB 87 za nafasi kabla ya hatua hiyo kuendeshwa), na haiendeshi tena muunganiko wa ghafi, ambao ulifanya Merge + report + gate kuchukua sekunde 711–764; `combine` ilichukua sekunde 26–29.

**Mabadiliko moja katika namba.** Muunganiko wa kila shard unalingana na muunganiko kamili wa kila ingizo ghafi kwenye hesabu ya utekelezaji katika kila offset ya kila function (functions 87,079 zililinganishwa katika run hiyo, hakuna iliyokuwa na hesabu tofauti), na vivyo hivyo kwenye statements, lines na functions, ambazo zilikuwa sawa. Hailingani katika namna ambavyo safu zilizo karibu zinavyopachikwa: maktaba ya muunganisho huunganisha safu zilizo karibu zenye hesabu sawa katika kila hatua, kwa hiyo upachikaji hutegemea mpangilio ambao samples zinakutana, na c8 huhesabu branch moja kwa kila safu. Katika run hiyo muunganiko wa kila shard ulihesabu branches zilizofunikwa zaidi kwa 1,360 na branches kwa jumla zaidi kwa 1,359: 84.86% ikawa 84.93% (+0.07 pointi). Hili ni badiliko la mara moja la mbinu, si kelele: kupanga upya ingizo zilezile za muunganiko kamili kulibadilisha hesabu yake ya branch kwa kiwango cha juu cha 5 kati ya 10,838 kwenye sampuli ya faili ghafi 159. Ratchet ya coverage haisogei kwa sababu yake: `coverage.branches` (baseline 65.08, mwelekeo wa juu) hufeli tu inaposhuka, na `--require-tighten` ni ya ushauri wakati `_policy.requireTighten` ni `false` (awamu ya velocity). Baseline hupimwa tena na release, kamwe si na badiliko hili.

**Jinsi uamuzi wa kubadili ulivyofanywa.** Hadi kubadili kulipofanywa, muunganiko wa kila shard uliendeshwa kwa siri kwenye pull requests, sambamba na muunganiko kamili, na `scripts/ci/compare-v8-coverage-shadow.mjs` ililinganisha miwili hiyo (artefakti `coverage-shadow-compare`, iliyohifadhiwa kwa siku 14). `acceptable` yake pia ilihitaji jumla za branch zibaki ndani ya kelele ya mpangilio iliyopimwa (0.05% ya rejeleo), ambayo tofauti ya upachikaji iliyo hapo juu huzidi kwa lazima, kwa hiyo kigezo cha kubadili ni `equivalent`: ingizo zilezile, scripts, functions na source maps zilezile, hesabu ileile katika kila offset, na statements, lines na functions zinazofanana. Muunganiko kamili
(`prepare`, ambao `select-v8-coverage.mjs` bado huhudumia wakati hakuna kind iliyotajwa) na ulinganishaji vinaendelea kuwepo kwa matumizi ya ndani: unganisha artefakti ghafi zilizofungwa zilezile kwa njia zote mbili na uzilinganishe.

**Kikomo kinachojulikana.** Partial haina ushahidi wa transform, kwa hiyo `combine` haiwezi kuonyesha mpangilio wa source wa shard moja kwenye mwingine: hukataa partial zilizounganishwa chini ya mizizi tofauti ya checkout mapema (`partial-checkout-roots-differ`). Runners wenyeji hufanya checkout chini ya njia moja, kwa hiyo shards huko hazitofautiani. Kigezo cha repository kinachotuma test shards za pull request kwenye slots za self-hosted (kimezimwa tangu 2026-10-28) huzendesha chini ya njia tofauti: kikiwashwa, Coverage job ya kila pull request kama hiyo hufeli kwa ukataaji huo hadi partial zibebe ushahidi huo (`docs/ops/RUNNER_BOX.md`).

Kuna kisa kimoja kinachojulikana kubadilisha hesabu za utekelezaji: sample ya kiwango cha function (isiyo na maelezo ya block) inayobeba hesabu. V8 huripoti functions zisizo na maelezo ya block pale tu ambazo hazikuwahi kuendeshwa, na hakuna yenye hesabu iliyotokea katika samples halisi za functions 171 elfu; muunganiko wa incremental ungehifadhi hesabu ya samples mbili za kwanza kama hizo, kwa hiyo matokeo yangetegemea ni samples zipi zinakutana kwanza.

### Kazi: `quality-extended`

Kazi mchanganyiko, isiyo na `continue-on-error` ya kiwango cha kazi: hatua inayopitisha `--ratchet` hufelisha kazi inapokuwa na regression iliyopimwa dhidi ya `quality-baseline.json`. `check:circular-deps` na hatua ya usakinishaji wa scanner pekee ndizo za ushauri (`continue-on-error: true` ya kiwango cha hatua). Scanners za nje husakinishwa kupitia `gh release download`; `check:secrets` hujiruka yenyewe (exit 0) wakati gitleaks haipo, huku `check:vuln-ratchet`, `check:workflows` na `check:openapi-breaking` zikifeli kwa kufunga wakati kipimo chao hakipo.

| Script                   | Inathibitisha                                                                                                                                                                                                                                  | Kuzuia                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Hakuna utegemezi wa mzunguko (dpdm)                                                                                                                                                                                                            | **Ushauri**                                              |
| `check:bundle-size`      | Ukubwa wa bundle hauzidi kikomo; ukubwa usioweza kupimika pia husababisha kushindwa                                                                                                                                                            | **Kuzuia kwa --ratchet**                                 |
| `check:secrets`          | Uchanganuzi wa siri (gitleaks) — hurukwa ikiwa binary haipo                                                                                                                                                                                    | **Kuzuia kwa --ratchet**                                 |
| `check:vuln-ratchet`     | Athari za kiusalama za utegemezi (osv-scanner) hazirudi nyuma — `--ratchet` husababisha kushindwa kama INCOMPLETE (msimbo wa kutoka 2) ikiwa haijapimwa                                                                                        | **Kuzuia kwa --ratchet**                                 |
| `check:workflows`        | Ukaguzi wa workflow (actionlint + zizmor); vichanganuzi vilivyokosekana/vilivyoharibika, ripoti batili au msingi wa ratchet uliokosekana husababisha hali ya INCOMPLETE. Matokeo halali hufuata sera iliyochaguliwa ya strict/advisory/ratchet | Utekelezaji unahitajika; zizmor ratchet huzuia katika CI |
| `check:openapi-breaking` | Mkataba wa API ya umma dhidi ya commits za matukio zilizobandikwa (merge-base ya PR, kabla ya push, msingi wa merge-group; checkout ya ratiba/mwongozo hutumia mzazi wa kwanza); kipimo kinachohitajika hushindwa kwa usalama                  | **Kuzuia kwa --ratchet**                                 |

### Kazi: `docs-sync-strict`

Huendeshwa kwa mabadiliko ya nyaraka au msimbo katika PR zinazoruhusiwa kwenda `main` au `release/**`. Huzuia kuunganisha ikiwa itashindwa.  
Kazi ya `docs-gates` katika `quality.yml` pia huendesha `check:docs-all` kwa mabadiliko hayo.

| Script                         | Inathibitisha                                                                                                                                                                                  | Kuzuia                               |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `check:docs-all`               | Meta-gate inayoendesha sub-gate 6 zilizo hapa chini kwa kufuatana                                                                                                                              | Ndiyo                                |
| ↳ `check:docs-sync`            | Ulinganifu wa matoleo ya CHANGELOG na OpenAPI, vioo vya `llm.txt` vilivyo strict wakati PR inahariri mzizi, na ukaguzi kamili wa vioo katika hali ya release                                   | Ndiyo                                |
| ↳ `check:docs-counts`          | Hesabu katika maelezo (idadi ya watoa huduma, idadi ya uhamishaji, n.k.). Hali mbili: `pr` kwenye PR za vipengele, `release` kwingine — tazama "Thamani zinazotokana" hapa chini               | Ndiyo                                |
| ↳ `check:env-doc-sync`         | Kila env var katika `.env.example` imeandikwa katika jedwali la nyaraka, na kinyume chake                                                                                                      | Ndiyo                                |
| ↳ `check:deprecated-versions`  | Hualamisha matoleo yaliyohusishwa wazi na OmniRoute (3.6.x na ya awali). Hupuuza tarehe.                                                                                                       | Ni pamoja na `--strict`              |
| ↳ `check:doc-links`            | Viungo vya ndani vya markdown katika nyaraka vinaelekeza kwenye faili halisi (`[text]`/`(path)`)                                                                                               | Ndiyo                                |
| ↳ `check:fabricated-docs`      | Routes, env vars, amri za CLI, majina ya hook, na njia za faili zilizotajwa kwenye nyaraka zipo kwenye codebase. Kizuizi kikali kupitia `--strict`; bila flag husababisha kushindwa kwa upole. | Ndiyo (kupitia `--strict` katika CI) |
| `check:cli-i18n`               | Funguo za CLI `t()` zipo katika `bin/cli/locales/en.json` (hali zote mbili); ulinganifu wa pt-BR / zh-CN / zh-TW na `en.json` katika hali ya release pekee                                     | Ndiyo                                |
| `check:openapi-coverage`       | Spec ya OpenAPI inashughulikia angalau kiwango cha chini kilichowekwa na ratchet cha routes halisi                                                                                             | Ndiyo                                |
| `check:openapi-security-tiers` | Maelezo ya viwango vya usalama katika `openapi.yaml` yanaendana na uainishaji wa `routeGuard.ts`                                                                                               | **Ushauri**                          |
| `check:openapi-routes`         | Kila njia katika `openapi.yaml` inaelekeza kwenye `route.ts` halisi (kinga dhidi ya udanganyifu)                                                                                               | Ndiyo                                |
| `check:docs-symbols`           | Kila rejeleo la `/api/...` katika `docs/**/*.md` linaelekeza kwenye `route.ts` halisi (kinga dhidi ya udanganyifu)                                                                             | Ndiyo                                |
| `i18n translation drift`       | Vioo vya `docs/i18n/**` dhidi ya `.i18n-state.json` — ushauri kwenye PR (vioo huburudishwa na translation wave), strict kwenye push na nightly                                                 | **Ushauri** kwenye PR                |

#### Vioo vya tafsiri ni faili zinazotokana (hali ya PR dhidi ya hali ya release)

Wimbi la tafsiri (`docs/i18n-*` / `chore/i18n-*`, ikijumuisha
`i18n-mirror-refresh.yml`) na uonyeshaji upya wa toleo huandika upya vioo vilivyotafsiriwa na `.i18n-state.json`.
PR za vipengele zinazobadilisha `llm.txt` ya mzizi pia huwasilisha nakala zake za kimakanika. Milango ya vioo
hutatua hali yake kupitia `scripts/check/lib/gateMode.mjs` kwa mpangilio huu: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, kisha tukio la Actions. Uendeshaji wa ndani kwa chaguomsingi hutumia `release`.

- `check:docs-sync` huendesha kila ukaguzi katika hali ya release. Hali ya PR hukagua matoleo ya package.json/OpenAPI, vichwa vya mzizi vya CHANGELOG na nyaraka zilizopitwa na wakati. Tawi la kichwa lililotangazwa kuwa mwandishi wa tafsiri katika `config/quality/derived-paths/*.json` huendesha ukaguzi wote wa vioo kwa masharti makali. PR inayohariri `llm.txt` au nakala zake huendesha ukaguzi mkali wa `llm.txt`, na PR inayohariri vioo vya CHANGELOG vilivyotafsiriwa huendesha ukaguzi mkali wa CHANGELOG. Kazi zote mbili za nyaraka hutumia mzazi wa kwanza wa commit ya merge ya PR ya Actions kama msingi wa tofauti. PR inapobadilisha `llm.txt` ya mzizi, endesha
  `node scripts/i18n/sync-llm-mirrors.mjs` na uwasilishe matokeo yake pamoja na mabadiliko ya mzizi. Kwa
  PR nyingine, ukaguzi wa uthabiti huvumilia mkengeuko wa `llm.txt` uliorithiwa wakati kila kioo kipo,
  kina kitenganishi chake cha `---` na kinabeba ama mwili wa mzizi au mwili unaoshirikiwa na vioo vingi.
- `check:pr-derived-paths` huruhusu nakala hizi za kimakanika pamoja na mabadiliko ya mzizi ya `llm.txt` wakati nakala zilizowasilishwa zinaendana na matokeo ya kinakili kutoka matoleo ya msingi, ikijumuisha vichwa vya lugha zao. Tafsiri nyingine hufuata kanuni zilizopo za familia za vitu vilivyotokana.
- Hook ya pre-commit huendesha `check-docs-sync.mjs --mode=pr` kwa sababu uendeshaji wa kawaida wa ndani kwa chaguomsingi hutumia hali ya release, ambapo kioo kilichopitwa na wakati kilichorithiwa kutoka kwenye msingi kingezuia kila commit inayofuata hadi wimbi la tafsiri liendeshwe. Kanuni hiyo hiyo inatumika kwa lango lolote linalotambua hali linaloendeshwa na hook ya Husky, huku hook ikipitisha `--mode=pr` na uendeshaji wa hali ya release ukitoa uamuzi mkali.
- Majaribio ya unit ya maudhui ya vioo (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — hali ya release huhakikisha kila lugha. Hali ya PR huhakikisha vioo pekee vilivyo
  vya sasa kulingana na chanzo cha Kiingereza, kwa mujibu wa `.i18n-state.json` (hashi ya faili zima, au hashi ya sehemu iliyorekodiwa ya sehemu ambayo jaribio linabandika) na kuruka vilivyopitwa na wakati pamoja na sababu. Ukaguzi wa asili wa `target_hash` huendeshwa kwa kila lugha katika hali zote mbili. Usasishaji ni wa kila sehemu ya `## `;
  kitengo `run-translation.mjs` huhesabu hashi; sehemu ndefu (orodha ya milango ya faili hii ni takribani nusu yake) inamaanisha kuwa uhariri wowote ndani yake huacha vioo hivyo vikiwa vimepitwa na wakati, na madai yake katika hali ya PR hurukwa hadi wimbi linalofuata. Nanga ambayo chanzo cha Kiingereza hakina tena hurudi kwenye ulinganisho wa faili zima.
- `i18n translation drift` — ni ya ushauri kwenye PR, kali kwenye push, kila usiku na wakati wa kukata toleo, ili kioo kilichopitwa na wakati kisiweze kusafirishwa katika toleo.

`scripts/i18n/sync-llm-mirrors.mjs` (pia hutolewa kama `syncLlmMirrors()`, pamoja na `--dry-run`)
huandika upya vioo vya `llm.txt` katika PR inayobadilisha chanzo chake. Uonyeshaji upya wa toleo, wimbi la tafsiri na `i18n-mirror-refresh.yml` iliyoratibiwa pia huiendesha. Uonyeshaji upya ulioratibiwa hugundua mkengeuko uliorithiwa kwa uendeshaji wa majaribio na husawazisha nakala kabla ya `check:docs-all`.

SVG kumi na mbili za README chini ya `docs/diagrams/` huzalishwa (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` huzalisha upya zote). Kila moja ina jaribio la unit la ulinganisho wa baiti
(`tests/unit/docs/readme-*-svg.test.ts`, kazi `test-unit`) ambalo hushindwa faili iliyowasilishwa inapokuwa imepitwa na wakati katika hali ya release; katika PR, `check:generated-artifacts` hutathmini SVG ambayo PR imehariri na mkengeuko wa msingi huachwa kwa uonyeshaji upya wa toleo (tazama [Faili zilizozalishwa na misingi inayotokana iliyoandikwa wakati wa toleo](#generated-files-and-derived-baselines-written-at-release)) — na `check:docs-counts` husoma nambari za kisheria kutoka kwenye nodi zake za `<text>` — ndiyo sababu hatua ya kugeuza maandishi kuwa mipaka huweka kila mfuatano uliogeuzwa kuwa mipaka ndani ya faili kama `<text>` isiyoonekana. Ukaguzi wa nambari za kisheria za SVG husoma faili zilizoorodheshwa katika
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, pamoja na `public/images/tier-flow-dark.svg` na `tier-flow-light.svg`; madai ya
free-forever, catalog-entry, recurring-pool na scoring-factors pia husoma
`promise-pillars.svg`, `free-tier-budget.svg` na `strategies-grid.svg`. Hesabu ambazo
vizalishaji hivi huchora (jumla ya watoa huduma, zana za MCP, mikakati ya uelekezaji, watoa huduma wa free-forever, …) hutoka kwenye picha ya ukweli `docs/reference/derived-facts.json` kupitia `scripts/docs/readmeFacts.mjs`,
si kutoka kwa thamani halisi, kwa hiyo kuzalisha upya mchoro kwenye tawi lolote huunda tena faili iliyowasilishwa.
`free-tier-budget.svg` huchora safu zake kutoka kwenye picha hiyo hiyo (`code.freeTierBudget`, muhtasari wa katalogi unaorekodiwa na uchunguzi wa ukweli), kwa hiyo mabadiliko ya `FREE_MODEL_BUDGETS` hufikia kadi wakati wa uonyeshaji upya unaofuata badala ya kufanya CI iwe nyekundu.

### Thamani zinazotokana: hali za lango za `pr` na `release`

PR ya kipengele haiandiki kamwe thamani inayotegemea hali ya msingi wake: hesabu za watoa huduma,
uhamishaji, zana za MCP na mikakati, nambari za SVG za README, au picha ya ukweli. Hatua moja huzihesabu
zote upya, `npm run release:refresh-derived`, ikiendeshwa na toleo na PR ya uonyeshaji upya wa
vitu vinavyotokana ya kila usiku. Kwa hiyo **kati ya matoleo msingi huwa nyuma ya msimbo hai kwa makusudi**, na lango au jaribio linalolinganisha mti na msimbo hai lingekuwa nyekundu kwenye kila PR baada ya ndugu kuongeza mtoa huduma. Milango inayotathmini thamani zinazotokana kwa hiyo huendeshwa katika mojawapo ya hali mbili, zinazotatuliwa na `scripts/check/lib/gateMode.mjs` (ulinganifu wa kwanza hushinda):

1. `--mode=pr|release` kwenye mstari wa amri;
2. kigezo cha mazingira `OMNIROUTE_GATE_MODE` (`pr` au `release`);
3. kiotomatiki, kutoka kwenye tukio la GitHub Actions: `pull_request` ambayo head yake si `release/v*`,
   `merge_group`, au push kwenda `omni-queue/**` → `pr`; kila kitu kingine (push, schedule,
   dispatch, release PR `release/v* → main`, uendeshaji wowote wa ndani) → `release`.

Kile ambacho `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) hushindwa nacho katika kila hali:

| Hali      | Hushindwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Inahitaji taarifa halisi |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | Kila ukaguzi, usawa mkali dhidi ya taarifa zilizokusanywa kutoka kwenye mti (tabia ambayo lango limekuwa nayo daima): hesabu, toleo, kiwango cha chini cha coverage au namba ya SVG iliyopitwa na wakati ni mkengeuko wa STRICT                                                                                                                                                                                                                                                                    | Ndiyo                    |
| `pr`      | Ni kile tu kilichofanywa na mabadiliko, kikilinganishwa na msingi wa PR kwa kutumia vichanganua madai vilevile: (1) thamani inayosimamiwa ambayo haikuwepo kwenye msingi kwa ukaguzi na faili hiyo ("PR ilihariri namba inayosimamiwa — rejesha mstari kwenye maandishi ya msingi"); (2) dai lililohitajika ambalo msingi ulikuwa nalo lakini head imeliondoa. Invarianti za maudhui zisizohitaji taarifa huendeshwa kama katika hali ya release; ukaguzi wa release pekee huorodheshwa na kurukwa | Hapana                   |

Faili za maagizo ya wakala hazibebi hesabu yoyote inayotokana: `AGENTS.md`, `llm.txt` (na
nakala zake za `docs/i18n/*/llm.txt`), fork ya bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` na kila `skills/*/SKILL.md` huelekeza kwenye chanzo (kwa mfano
`ROUTING_STRATEGY_VALUES` katika `src/shared/constants/routingStrategies.ts`) na kwenye
`npm run facts` badala yake. Invarianti ya "No derived counts (agent-instruction file …)" hushindwa ikiwa na hesabu
humo (watoa huduma, migrations, zana na scopes za MCP, mikakati ya uelekezaji, vipengele vya
scoring, vifurushi vya mode) katika hali zote mbili, kwa hivyo uonyeshaji upya wa release hauhitaji kamwe kuandika upya faili ya maagizo.

Katika hali ya `pr`, matawi ya waandishi yanaweza kuhariri thamani zinazosimamiwa: `chore/derived-*` (PR ya
uonyeshaji upya wa kila usiku), `release/v*`, na mawimbi ya tafsiri `docs/i18n-*` na `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Batches za foleni (`merge_group`, rasimu za Mergify,
`omni-queue/**`) hazitathminiwi tena: zinajumlisha PR ambazo lango lilishatathmini moja baada ya nyingine.

Misimbo ya kutoka: `0` safi · `1` mkengeuko wa STRICT (au mkengeuko laini wenye `--strict`) au ukiukaji wa
thamani inayosimamiwa · `2` miundombinu — taarifa za msimbo hazikuweza kukusanywa (uchunguzi wa tsx
ulishindwa au ulizidi muda; muda wa mwisho ni `OMNIROUTE_FACTS_TIMEOUT_MS`, chaguo-msingi 600000 ms) au, katika CI, msingi wa tofauti ya PR
haukuweza kutatuliwa. Msimbo wa kutoka 2 kamwe si mkengeuko wa nyaraka: endesha kazi tena au rekebisha
mazingira.

Kila hali huendeshwa wapi:

| Mahali                                                                                                                     | Modi                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR ya kipengele — kazi ya `ci.yml` `docs-sync-strict`, hatua ya "Usahihi wa nyaraka" katika `quality.yml`                  | `pr` (otomatiki); kazi hupitisha msingi kama `BASE_SHA` na huangalia kwa kutumia `fetch-depth: 2`                                                                                                                             |
| Waombaji wa `merge_group`, `omni-queue/**`, orodha kamili ya milango ya treni ya merge                                     | `pr`                                                                                                                                                                                                                          |
| PR ya toleo (`release/v* → main`), push, utekelezaji uliopangwa na wa mikono                                               | `release`                                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                               | Vipengee vya HARD huendeshwa kwa `OMNIROUTE_GATE_MODE=pr` ("je, msingi uliharibu?"); kipengee cha DRIFT `derived-refresh` huendesha `npm run release:refresh-derived -- --check` (mwonekano mkali, hakifungui base-red kamwe) |
| Release (awamu za 0a na 1 za `/generate-release`; uunganishaji wa skill ni mabadiliko tofauti yaliyoidhinishwa na mmiliki) | `npm run release:refresh-derived` huandika faili zinazotokana; ukaguzi wenyewe wa PR ya toleo huendeshwa katika modi ya `release`                                                                                             |
| `nightly-derived-refresh.yml` (kila siku, `release/vX.Y.Z` ya juu zaidi, hurukwa wakati wa release-freeze)                 | `npm run release:refresh-derived -- --profile=nightly`; panapokuwa na tofauti huacha PR MOJA ikiwa wazi kutoka `chore/derived-refresh`; haiunganishi kamwe                                                                    |

Amri zinazoendesha mchakato huu:

- `npm run facts` huchapisha kila nambari inayotokana kama JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` huchapisha thamani moja, `--snapshot` husoma snapshot iliyowasilishwa badala ya mti wa moja kwa moja. Hutoka na 2 wakati facts haziwezi kukusanywa.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) hukokotoa upya
  faili zinazotokana kwa mzunguko mmoja, kwa mpangilio huu (vitambulisho vya hatua kwa `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (mpango wa kuandika upya wa lango la hesabu ukitumika kwenye nyaraka, kisha kuhamishiwa kwenye vioo vyake vya `docs/i18n/`),
  `readme-diagrams`, `skills` (`SKILL.md` iliyozalishwa), `e2e-timings` (hurukwa hadi mti
  utakapokuwa na `syncE2eTimings`), `ui-keys` (huondoa funguo ambazo `en.json` imeacha na, kwa `--rewritten-since=<ref>` —
  chaguo-msingi ni `origin/main` — huweka tena kwenye foleni thamani za Kiingereza zilizoandikwa upya tangu toleo
  la mwisho; thamani hizo hutafsiriwa katika utekelezaji huo huo na backend iliyosanidiwa katika mazingira au kwenye `.env`
  (`OMNIROUTE_TRANSLATION_*`, funguo hizo pekee ndizo husomwa) au na injini ya Google. Bila backend haiandiki kamwe
  alama za `__MISSING__`: wasifu wa toleo hushindwa, wa usiku huruka funguo hizo, na `--allow-untranslated` huziandika
  kwa makusudi), `llm-mirrors` na `verify-generated` (baada ya kuandika, `check:generated-artifacts`
  na `check:agent-skills-sync` katika modi ya toleo lazima zipite; hurukwa katika `--check` na wakati `--only`
  inapoiacha; kushindwa hutoka na 2). Hatua ya
  `changelog` ni ya kuchaguliwa (`--with-changelog`, wasifu wa toleo pekee). `--profile=nightly`
  haigusi dai la toleo kamwe. Kwa `-- --check` haiandiki chochote na hutoka na 1 wakati faili yoyote
  ingebadilika au thamani inayodhibitiwa inahitaji uhariri wa mikono (ikiorodhesha yote mawili); hutoka na 2 iwapo kuna
  hitilafu ya miundombinu. `--json` huchapisha matokeo kama JSON. Hatua ya `docker-pulls` hujumlisha
  idadi ya mapakio ya `diegosouzapw/omniroute` na `cheaperinference/omniroute` kwenye Docker Hub na kuandika
  beji iliyoumbizwa kwenye `docs/badges/docker-pulls.json`. Hatua hii hurukwa katika `--check`, na
  uonyeshaji upya huendelea ikiwa faili yoyote iliyopo ya beji haijaguswa iwapo ombi la Docker Hub litashindwa.
- `docs/reference/derived-facts.json` ni snapshot ya facts zilizotumiwa na uonyeshaji upya wa mwisho. Ni uonyeshaji upya pekee
  unaoiandika. Vizalishaji vya SVG vya README huisoma, na majaribio ya unit ya wakati wa PR hulinganisha
  nyaraka zilizowasilishwa na faili zilizozalishwa nayo — kamwe na msimbo wa moja kwa moja. Ulinganisho mmoja tu wa moja kwa moja wa
  suite ni "uonyeshaji upya wa toleo hufunga mzunguko" katika
  `tests/unit/check-docs-counts-sync.test.ts`: kwa facts za moja kwa moja, mpango wa kuandika upya wa uonyeshaji upya
  ukitumika kwenye kumbukumbu hauachi drift yoyote ya STRICT ambayo hairipoti, na kupanga upya hakubadilishi chochote.

Ili kuzalisha hili hapa kwa mashine yako (utekelezaji wa ndani kwa chaguo-msingi hutumia `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bila msingi unaoweza kutatuliwa (hakuna `BASE_SHA`/`BASE_REF`, hakuna `origin/release/v<version>` ya ndani), utekelezaji wa ndani wa
`pr` huchapisha onyo na huruka tofauti badala ya kushindwa.

### Kazi: `i18n-ui-coverage`

| Script                            | Huthibitisha                                                                                                                                                                                                 | Inazuia                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| `check-ui-keys-coverage` (inline) | Ufunikaji wa funguo za UI i18n ni ≥ 65%                                                                                                                                                                      | Ndiyo (hali zote mbili)       |
| `check:ui-icu`                    | Kila ujumbe wa kila katalogi ya UI hukompile kwa `IntlMessageFormat`                                                                                                                                         | Ndiyo (hali zote mbili)       |
| `check-ui-value-drift` (inline)   | **value** ya Kiingereza iliyoandikwa upya haiwachi tafsiri ya zamani                                                                                                                                         | Ndiyo (hali ya release pekee) |
| `check-new-key-coverage` (inline) | Funguo mpya ya Kiingereza imetafsiriwa katika kila locale — alama ya `__MISSING__:` hukataliwa                                                                                                               | Ndiyo (hali ya release pekee) |
| `check-key-completeness` (inline) | Kila katalogi ya UI (na, kwa `--catalog=cli`, kila katalogi ya CLI) ina seti kamili ya funguo ya `en.json`; katika hali ya `pr`, kila katalogi iliyobadilishwa na PR hukaguliwa dhidi yake kwenye merge base | Ndiyo (hali zote mbili)       |
| `check-translation-ratio`         | Uwiano wa tafsiri halisi kwa kila locale (inayofanana na Kiingereza / placeholder / inayokosekana nje ya allowlist) haupaswi kuzidi `config/quality/i18n-translation-baseline.json` + slack                  | Ndiyo (hali ya release pekee) |

Inahitaji `fetch-depth: 0` — lango la value-drift hulinganisha `en.json` na merge base.

**Hali mbili (tangu 2026-11-13).** PR ya kipengele huongeza au kuandika upya funguo katika `en.json` (na
`bin/cli/locales/en.json`) na haigusi locale nyingine; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) hushindwa kwa PR ya kipengele inayofanya hivyo. Locale nyingine hukamilishwa mara moja kwa kila release na `release:refresh-derived`, ambayo huita
`syncUiKeys()` katika `scripts/i18n/sync-ui-keys.mjs` (huongeza funguo zinazokosekana, huondoa zilizofutwa, huweka alama ya
`rewrittenSinceRef` kwenye tafsiri za Kiingereza zilizoandikwa upya, na kutafsiri), au kupitia awamu ya tafsiri.
Lango husoma hali kutoka `scripts/check/lib/gateMode.mjs`: katika hali ya `pr` (PR za vipengele,
`merge_group`, `omni-queue/**`) malango ya hali ya release yaliyo hapo juu huchapisha `SKIP reason=pr-mode` na kutoka kwa
0; katika hali ya `release` (PR ya release, push kwenda `main`, `workflow_dispatch`, uendeshaji wa ndani) huwa
makali kama hapo awali, na kwenye PR ya release malango yanayotambua tofauti hupokea `BASE_REF=origin/main`, hivyo
huhukumu kila funguo ambayo mzunguko umeongeza au kuandika upya. Hakiki uamuzi wa PR ya kipengele ndani ya kompyuta yako kwa
`--mode=pr`.

PR ambayo bado inabadilisha katalogi za locale katika hali ya `pr` (awamu ya tafsiri, uonyeshaji upya wa release,
marekebisho ya tafsiri pekee) hairukwi: `check-key-completeness` hukagua kila katalogi iliyobadilishwa
dhidi ya katalogi hiyo hiyo kwenye merge base (`scripts/i18n/lib/touched-catalogs.mjs`) na hushindwa iwapo kuna
funguo ambayo katalogi imepoteza, funguo ambayo `en.json` haina, tafsiri halisi iliyogeuzwa kuwa alama ya `__MISSING__:`
au kuwa maandishi ya Kiingereza, au thamani ambayo haitumii tena placeholders/tags za mfuatano wa Kiingereza ambao PR
haikugusa. Katalogi mpya katika PR lazima iwe na seti kamili ya funguo ya `en.json`. Hilo linashughulikia, kwa
katalogi ambazo PR imegusa, kile ambacho malango ya uwiano na CLI-parity yangeona.

Majaribio ya kitengo ya locale-parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) hufuata hali hizo hizo kupitia `tests/_helpers/localeParityMode.ts`: katika
hali ya `pr` huruka madai ya key-parity na huacha kwa uonyeshaji upya wa release parity ya placeholders
ya funguo ambazo Kiingereza chake kilibadilika tangu merge base (kila funguo wakati checkout ya shallow ya job ya
majaribio ya kitengo haiwezi kuisoma). Msaidizi huyo ndiye **skip pekee iliyoidhinishwa yenye kutegemea hali**:
`check:test-masking` huhesabu `.skip(` na `{ skip: true }` lakini si `{ skip: "<reason>" }` iliyokokotwa
unayorudisha, kwa hiyo `tests/unit/locale-parity-mode.test.ts` huweka orodha thabiti ya
majaribio yanayoruhusiwa kuitumia — kuongeza moja ni uhariri unaopitiwa wa orodha hiyo.

#### `check-ui-value-drift` — lango la tafsiri zilizopitwa na wakati

Hugundua urejeshaji wa i18n ambao malango mengine hayawezi kuuona kimuundo: thamani ya Kiingereza
imeandikwa upya na tafsiri zilizotokana na Kiingereza _cha awali_ zikaachwa nyuma, hivyo
watumiaji wasio wa Kiingereza huendelea kusoma maudhui yenye maneno ya kuaminika lakini ambayo sasa si sahihi.

Hii ilitolewa rasmi. `oauthModal.googleOAuthWarning` iliandikwa upya wakati msaidizi wa kuingia wa Antigravity
alipoletwa (#5203); **39 kati ya locale 43** ziliendelea kuwaambia waendeshaji "copy the
full URL and paste it below" — mtiririko ambao hauwezi kukamilika kwa mtoa huduma huyo. Hili
halikugunduliwa hadi #8463 kwa sababu:

- `sync-ui-keys` hujaza funguo ambazo **hazipo** pekee, kamwe zile ambazo **zimepitwa na wakati**;
- `check-ui-keys-coverage` huhesabu _uwepo_ wa funguo, hivyo tafsiri iliyopitwa na wakati huhesabiwa kuwa imefunikwa;
- `check-translation-drift` hufuatilia nakala za nyaraka za `docs/i18n/<locale>/**.md` —
  haisomi kamwe `src/i18n/messages/*.json`. Huendeshwa katika job `docs-sync-strict`: ya ushauri kwenye PR,
  kali kwenye push na uendeshaji wa kila usiku; awamu ya tafsiri huonyesha upya nakala hizo, si PR ya kipengele.

**Inatambua tofauti, si msingi wa awali.** Inalinganisha `en.json` katika msingi wa merge dhidi ya
working tree; kwa kila ufunguo ambao thamani yake ya Kiingereza imebadilika, locale yoyote ambayo bado
ina tafsiri ambayo haijaguswa imepitwa na wakati. Hii **hugandisha deni lililokuwepo awali** kwa makusudi — diff
haiwezi kufichua ni Kiingereza gani cha zamani ambacho tafsiri ya muda mrefu ilitokana nacho, kwa hiyo lango
linahukumu tu kile ambacho mabadiliko ya sasa yamegusa. Mbadala (hash ya msingi kwa kila ufunguo) ungegharimu
faili linalozalishwa la takriban KB 600, mara 3 ya msingi mkubwa zaidi uliopo, na kusababisha mabadiliko kila
wakati wa PR ya i18n.

Njia mbili za kukidhi hilo:

1. sasisha tafsiri zilizoathiriwa, au
2. ziweke kuwa `__MISSING__:<new english>` — runtime kisha itatoa Kiingereza kilichorekebishwa
   (`src/i18n/request.ts::deepMergeFallback`, #7258) na ufunguo utawekwa kwenye foleni ya kutafsiri.

Ikiwa **maana** ya mfuatano imebadilika, pendelea **kubadilisha jina la ufunguo**: ufunguo mpya hauwezi kurithi
tafsiri iliyopitwa na wakati. Huo ndio muundo uliotumiwa na #8463.

```bash
npm run i18n:check-value-drift          # kali (ndivyo CI inavyoendesha)
npm run i18n:check-value-drift:warn     # toa ripoti pekee
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Huondoka kwa msimbo 0 ikiwa na `SKIP reason=base-unresolved` wakati katalogi ya msingi haiwezi kusomwa (clone
ya kina kifupi bila ref ya msingi), kama inavyofanywa na `check-openapi-breaking`. Hali ya release pekee: PR ya
feature huandika upya Kiingereza na kuishia hapo; uonyeshaji upya wa release huweka alama kwenye tafsiri
zilizoachwa nyuma (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, kwa kutumia
`findStaleTranslations` hiyo hiyo).

### Kazi: `i18n`

Mchanganuo kamili wa uthibitishaji wa i18n (kazi moja kwa kila locale). Kazi nzima ni ya ushauri.

| Hati                            | Huthibitisha                         | Inazuia                                                   |
| ------------------------------- | ------------------------------------ | --------------------------------------------------------- |
| `validate_translation.py quick` | Ukamilifu wa tafsiri kwa kila locale | **Ushauri** (`continue-on-error: true` kwenye kazi nzima) |

### Kazi: `pr-test-policy`

Huendeshwa kwenye pull request pekee.

| Hati                   | Huthibitisha                                                                                                                                        | Inazuia |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PR zinazobadilisha msimbo wa uzalishaji katika `src/`, `open-sse/`, `electron/`, au `bin/` lazima zijumuishe au zisasishe vipimo (Kanuni Kuu #8)    | Ndiyo   |
| `check:test-masking`   | Faili za vipimo zilizobadilishwa hazipunguzi jumla halisi ya madai wala kuongeza tautolojia za `assert.ok(true)`                                    | Ndiyo   |
| `check:pr-evidence`    | Mwili wa PR unataja ushahidi wa vipimo/VPS wa mabadiliko (unatekeleza Kanuni Kuu #18 kwa kutafuta katika maelezo ya PR — ni dhaifu, tazama Backlog) | Ndiyo   |

### Kazi: `test-vitest`

Huendeshwa baada ya `build`. Huzuia merge ikiwa itashindwa.

| Suite            | Huthibitisha                                                      | Inazuia                                                                                                                  |
| ---------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | Seva ya MCP (zana 110), autoCombo, akiba — kiendeshaji cha vitest | Ndiyo                                                                                                                    |
| `test:vitest:ui` | Vipimo vya vipengele vya UI — kiendeshaji cha vitest              | **Inazuia** — kushindwa kulikokuwepo awali kumeondolewa wazi katika `vitest.config.ts`; kushindwa kupya kutashindwa kazi |

### Kazi: `test-doc-pinned`

Huendeshwa kwenye pull request isiyo na msimbo unaobadilisha hati au katalogi za ujumbe
(`code != 'true'` na `docs == 'true'` au `i18n == 'true'`). Huzuia merge ikiwa itashindwa
(sharti la kuingizwa `pr-without-code`, linalolingana na `if` ya kazi).

PR kama hiyo huruka kazi za unit, Vitest na integration, lakini baadhi ya vipimo husoma hati au
katalogi kama faili (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Hadi 2026-11-28 viliendeshwa tu katika kundi la omni-queue, ambapo
PR ya hati iliyoharibu kimoja ilifanya kundi zima liwe jekundu.

| Hati                                          | Hufanya nini                                                                                                                                        |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Huorodhesha faili za vipimo zinazofuatiliwa zinazotaja hati au katalogi iliyobadilishwa, au saraka inayoihifadhi                                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Huendesha orodha hiyo kwa amri za `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` na `test:vitest:ui`, zinazosomwa kutoka `package.json` |

Faili zilizobadilishwa husomwa kutoka kwenye merge commit ya pull request, mzazi wa kwanza dhidi ya
merge (`git diff --name-only --no-renames HEAD^1 HEAD`): kile PR inachobadilisha juu ya
kilele cha msingi, pamoja na njia zote mbili za rename. Kazi haitaji SHA ya tukio wala kuchota chochote,
na hushindwa ikiwa checkout si merge yenye wazazi wawili.

Kipimo hutaja faili kwa literal ya njia, kwa import (ya jamaa, au kupitia alias za `@/` na
`@omniroute/open-sse/`), au kwa template yenye interpolation, ambayo saraka yake tuli huhesabiwa
(`docs/i18n/${locale}/...` hutaja `docs/i18n`). Kiwango kimoja cha wasaidizi hufuatiliwa: moduli isiyo ya
kipimo iliyo chini ya `tests/` au `scripts/` inayotaja faili iliyobadilishwa huweka kwenye orodha kila
kipimo kinachoi-import au kutaja njia yake. Uteuzi hupendelea kuendesha kipimo. Faili ambayo hakuna
suite ya kazi hii inayokusanya (kama e2e spec au kipimo cha sub-package) huorodheshwa katika muhtasari wa
kazi na haiendeshwi.

Uteuzi tupu unamaliza kazi kabla ya usakinishaji wowote. Kunapokuwa na msimbo kwenye diff, kazi huruka: kazi za
unit, Vitest na ujumuishaji huendesha kila jaribio.

Kile ambacho uteuzi bado hauwezi kuona, na hivyo bado huendeshwa kwenye kundi pekee:

- hati inayofikiwa kupitia moduli mbili au zaidi za msaidizi (msaidizi wa msaidizi);
- hati inayosomwa na hati ya script ambayo jaribio linaanzisha bila kutaja njia ya script kama literal,
  au na moduli iliyo chini ya `src/` au `open-sse/` ambayo jaribio linaingiza.

### Mitiririko ya kazi ya kila usiku (imepangwa, ya ushauri)

Hii huendeshwa kwa ratiba ya cron (na `workflow_dispatch`), kamwe si kwenye PR. Yote ni ya ushauri.

| Mtiririko wa kazi      | Huthibitisha                                                                                                                                                                                  | Inayozuia      |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | majaribio ya sifa ya fast-check yenye seed ya nasibu + idadi kubwa ya uendeshaji                                                                                                              | **Ya ushauri** |
| `nightly-resilience`   | kizuizi cha ukuaji wa heap, uingizaji wa hitilafu wa chaos, mzigo wa k6 na majaribio ya soak                                                                                                  | **Ya ushauri** |
| `nightly-llm-security` | kizuizi cha sindano cha promptfoo (hali ya kuzuia) + probes za garak (hurukwa bila siri ya mtoa huduma)                                                                                       | **Ya ushauri** |
| `nightly-schemathesis` | fuzzing ya mkataba wa OpenAPI (schemathesis) dhidi ya OmniRoute inayofanya kazi kwa kutumia `docs/openapi.yaml` — huonyesha ukiukaji wa spec / 500 ambazo hazijashughulikiwa (Awamu ya 8 B.4) | **Ya ushauri** |
| `nightly-mutation`     | alama ya majaribio ya mutation ya Stryker katika njia ya haraka ya unit — mutants wanaosalia huonyesha asserts dhaifu                                                                         | **Ya ushauri** |
| `nightly-compat`       | matriki ya uoanifu wa engine ya Node katika masafa yanayotumika ya `engines.node`                                                                                                             | **Ya ushauri** |

Misingi ya utendaji (heap, TTFB, muda wa kujenga) hurekodiwa, si kuwekwa kama kizuizi: tazama [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

#### `check-key-completeness` — muhimu-kuweka lango la usawa

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, kazi `i18n-ui-coverage`). Inalinganisha seti ya vitufe vya kila `src/i18n/messages/<locale>.json` na `en.json` na inashindikana kwenye jani lolote ambalo halipo au la ziada, bila kujali wakati ufunguo uliongezwa. `__MISSING__:` vishika nafasi vinahesabiwa kama vilivyopo (maudhui yao ni biashara ya lango la uwiano). Ni kijalizo kamili cha milango miwili diff-based/percentage : `check-ui-keys-coverage` hutekeleza 80% ya sakafu kwa kila eneo (funguo 43 ambazo hazipo kati ya ~ 13,000 bado zinasomwa 99.7%) na `check-new-key-coverage` huamua funguo PR inaongeza kwa `en.json`. Kundi la eneo linatolewa kutoka `en.json` ya siku tawi lake linakatwa na kutafsiriwa kwa siku wakati msingi unaendelea kuongeza funguo; kundi PR haliongezi ufunguo wenyewe, kwa hivyo ndugu wote wawili walinyamaza wakati kundi 1 (#13044) lilipopata funguo 43 fupi katika lugha tisa na bechi 2 (#13660) funguo 10 fupi kati ya nane (2026-09-15). Rekebisha nyekundu na `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; jani la `extra` linamaanisha chanzo kiliidondosha — `sync-ui-keys` inaiangusha (`--prune-extra`, chaguo-msingi). `--warn` inaripoti bila kushindwa. `--catalog=cli` inaendesha ulinganisho sawa juu ya `bin/cli/locales` (`npm run i18n:check-keys:cli`); hatua zote mbili zinaishi kazini `i18n-ui-coverage`. Ukaguzi kamili ni hali ya uchapishaji pekee: kipengele PR huona `SKIP reason=pr-mode` na urekebishaji unaendelea katika uonyeshaji upya wa toleo au wimbi la tafsiri, kamwe katika kipengele PR; PR inayobadilisha katalogi za eneo kila moja imehukumiwa dhidi ya msingi wa kuunganisha badala yake (tazama "Njia mbili" chini ya kazi `i18n-ui-coverage`).

#### `check-new-key-coverage` — lango jipya la ufunguo wa i18n

Ndugu wa `check-ui-value-drift`. Huyo anapata thamani ya Kiingereza ambayo ilikuwa** imeandikwa upya** huku tafsiri zake zikiachwa nyuma; huyu anashika ufunguo wa Kiingereza ambao ulikuwa** aliongeza** wakati baadhi ya wenyeji hawakuwahi kuipokea.

`check-ui-keys-coverage` haiwezi kuona darasa hili: inatekeleza asilimia ya sakafu kwa kila eneo, na funguo kumi na moja ambazo hazipo kati ya ~ 13,000 huacha ufikiaji kwa 99.9%. Asilimia kwa kila lugha haiwezi kueleza "kipengele hiki kimesafirishwa bila kutafsiriwa" — kipengele kizima kinaweza kutua katika lugha mpya bila maandishi na kamwe kutosogeza nambari.

Tukio ambalo linasimba: Awamu ya 3 ya Turubai ya Orchestration ilitafsiri funguo zake kumi na moja katika lugha 42 zilizokuwepo wakati huo. Saa kadhaa baadaye kundi la lugha ya Umoja wa Ulaya (#13044) lilichukua repo kwa maeneo 51, na wageni tisa (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) hawakuwahi kuzipokea. `deepMergeFallback` inabadilisha Kiingereza kwa ufunguo ambao haupo, kwa hivyo hali ya kutofaulu haikutafsiriwa UI badala ya UI — tupu halisi, na kimya kwa ujenzi.

Ni kama ndugu yake** tofauti-kufahamu** , ikilinganisha Kiingereza kwenye msingi wa kuunganisha dhidi ya mti unaofanya kazi, kwa hivyo mapengo yaliyokuwepo hapo awali hubaki yakiwa yameganda na lango halihitaji uhamiaji ili kuwasha.

**Alama ya `__MISSING__:<english>` hairidhishi (tangu 2026-09-17).** Ilikuwa ni uhawilishaji uliorekodiwa — wakati wa kutekelezwa unarejea kusahihisha — ya Kiingereza hadi kipengele cha nane PRs mnamo 2026-09-16 kiliongeza funguo 61 na kugonga alama katika lugha zote 65 badala ya kutafsiri: lango hili lilikubali kila moja, hakuna kilichozuia PRs, na kizuizi cha kuzuia kilishindwa kwa kila lango la utafsiri wa 2% kisha kushindikana kwa kila lango la kutafsiri 2. > 2.5 % + 0.5). Alama sasa inahukumiwa kama tafsiri isiyopo. Hali ya toleo pekee tangu 2026-11-13: kipengele PR kinaonekana `SKIP reason=pr-mode`, na kwenye toleo PR (`BASE_REF=origin/main`) lango huamua kila funguo mzunguko unaoongezwa. Rekebisha nyekundu katika uonyeshaji upya wa toleo au wimbi la tafsiri na `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, au lugha zote sambamba na `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, inakataa kuanza bila `OMNIROUTE_TRANSLATION_*` env). Ufunguo ambao lazima ubakie Kiingereza (jina lililobandikwa product/engine/flag ) ni katika `scripts/i18n/untranslatable-keys.json`, kamwe nyuma ya alama. `vi` inapiga marufuku alama moja kwa moja (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — lango la majaribio lililoegeshwa

Faili katika orodha ya `vitest.config.ts`'s `exclude` ni jaribio ambalo halifanyiki, na inaonekana kama chanjo kwa yeyote anayesoma mti. Faili sitini na mbili zimekusanywa nyuma ya maoni `// #8618 — pre-existing failure; remove this exclusion when fixed`. Toleo la #8618 lilifungwa mnamo 2026-08-11 huku orodha iliyofuatilia ilikua kutoka maingizo 45 hadi 62, kila moja mpya ikirithi maoni yanayoelekeza kwenye suala lililokufa. Wakati orodha hatimaye ilipimwa faili kwa faili (#13204),** 51 kati ya 62 zilipita dhidi ya mti wa sasa bila mabadiliko ya chanzo** .

Lango linahitaji kila kutengwa ambalo linasuluhisha faili halisi ili (a) kutaja suala la ufuatiliaji na (b) kuonekana katika `config/quality/vitest-exclusions.json` na hali yake iliyopimwa, kwa hivyo kuongeza moja ni tofauti inayoweza kukaguliwa katika faili maalum badala ya safu moja zaidi katika safu ya ingizo 60. Kwa makusudi haifanyi tena majaribio yaliyotengwa — ambayo yanagharimu ~ dakika 10 na ni ya kazi ya mara kwa mara; rekodi za hesabu wakati kila moja ilipimwa mara ya mwisho.
