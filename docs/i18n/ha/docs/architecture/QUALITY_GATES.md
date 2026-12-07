# Quality Gates Reference (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Wannan takarda ita ce madogara mafi inganci ga dukkan ƙofofin ingancin CI a OmniRoute.
Tana bayyana kowace ƙofa, abin da take tantancewa, aikin CI da take gudana a cikinsa, ko tana amfani da
ma’aunin ratchet ko tsarin wucewa/faɗuwa, da kuma ko tana hana ginin ci gaba ko kuwa shawara ce kawai.

Don taƙaitaccen bayani da tsarin allowlist, duba sashen "Quality Gates & Ratchets"
a cikin `AGENTS.md`. Don nazari mai zurfi, rarrabuwar matakin balaga, da tsarin
maimaitawa wanda bai dogara da takamaiman kayan aiki ba na wannan tsarin, duba
[Jagorar Ƙofofin Inganci](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Jerin gate da bayanan martabar aiwatarwa

### Karɓar ɗan takara

Tsarin aikin CI da na Quality Gates kowannensu yana fitar da tabbataccen hukunci: `Gate / CI` da
`Gate / Quality`. Manufar karɓarsu mai sigar da aka kayyade tana lissafa kowane aikin da ke gaba
a matsayin wajibi ko na shawara. Duk aikin wajibi da ya shafa dole ne ya yi nasara: sakamakon da
babu, wanda aka soke, aka tsallake, yake jiran kammalawa ko wanda ba a sani ba ba zai iya tabbatar
da PASS ba. Ingantaccen rarrabuwar docs-only ko catalog-only na iya sa lane na code bai shafa ba;
PR marar code zai zama dole ya kammala aikin `test-doc-pinned` (sharaɗi `pr-without-code`) a maimakonsa;
ba a karɓar draft PR a matsayin ɗan takara. Lakabin `hotfix` ba ya kawar da buƙatar shaida.

Dukkan tsarin aikin biyu suna ɗaukar PRs zuwa rassan main/release, pushes zuwa `main`, manual dispatch
da abubuwan merge-group. Push, dispatch da merge-group suna gudanar da cikakken zaɓi. Pushes zuwa
`release/**` ba sa fara su (2026-10-18): kowane canji ya riga ya gudanar da matrix a PR ɗinsa,
kuma haɗaɗɗiyar sigar da aka merge aikin Release-Green ce (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks
da merge groups suna amfani da hosted runners ga ayyukan da in ba haka ba za su zaɓi self-hosted
runners; dole ne a tabbatar da isasshen ƙarfin hosted kafin rollout.

PR na yau da kullum yana gudanar da zaɓi mai sauri. Lanes na `full-code` a manufar karɓa
(package artifact, Electron smoke, Bun SQLite, ecosystem da protocol clients) suna gudana ne kawai a
Mergify queue draft ko a cikakken run:
`gh workflow run ci.yml --ref <branch>`. Integration suite (`test-integration`, shards guda biyu)
ya bar waɗannan lanes a 2026-11-28 kuma yana gudana a kowane ready code PR: lokacin da yake gudana kawai
a omni-queue batch, PR da ya lalata integration test yana zama kore shi kaɗai amma ja a cikin
batch.

Browser E2E (`test-e2e`, shards tara, sharaɗi `e2e-surface`) ya bar su a 2026-11-29 saboda
dalili iri ɗaya: #21442 ya canja dashboard modal, ya tsallake E2E a CI nasa kuma ya fadi spec a
omni-queue batch. Cikakken run har yanzu yana gudanar da shi ga kowane diff mai code wanda ba tests-only ba.
Ready PR yana gudanar da shi, kuma `Gate / CI` yana buƙatarsa, idan diff ya taɓa E2E surface; sauran
PRs suna tsallake shi. Surface ɗin fitarwa guda ɗaya ce ta classifier, `e2eSurface`
(`touchesE2eSurface()` a cikin `scripts/quality/classify-pr-changes.mjs`), wadda duka `if` na aikin
da sharaɗin karɓa suke karantawa. Tana karanta abin da PR ya canja a saman base tip: fayilolin
merge commit da run ɗin ya checkout, idan aka kwatanta da parent ɗinsa na farko
(`scripts/quality/pr-merge-files.mjs`, wanda aka miƙa da `--e2e-surface-from`). Sauran flags suna karanta
`base.sha..head.sha`, kuma a PR da yake bayan base ɗinsa wannan diff ɗin yana kuma lissafa, a juye, abin da base
ya canja tun daga branch point (#21344, yana baya da commits 103: fayiloli 333 idan aka kwatanta da 8). Idan ba
za a iya karanta jerin merge commit ba, `e2eSurface` zai zama `true`. Surface ɗin ya ƙunshi:

- interface: change domain na `ui` (`src/app/(dashboard)/**` da
  `src/shared/components/**`), sauran `src/app/**` ban da `src/app/api/**` kuma ban da
  route handlers (shafukan da ke wajen dashboard, layouts, `globals.css`, error
  pages) da vendored kit `packages/ui-kit/**`, a kowane hali ba tare da tests da
  documents nasu ba;
- wuraren shigarwa da kowane shafi yake bi: `src/proxy.ts` da `src/server/authz/**` (authz
  pipeline yana yanke shawarar damar shiga kowane shafi, ciki har da hanyar zuwa `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (ƙarin sigar `next`, `react` ko `@playwright/test`
  yana canja app ko runner na suite ɗin kansa), `src/i18n/request.ts` da
  `src/i18n/routeNamespaces.generated.json`, ba tare da tests da documents nasu ba;
- fayilolin suite ɗin kansa: `tests/e2e/**` ban da fayilolin `*.test.*` da ke wurin (`ecosystem`,
  `protocol-clients` da `system-failover` suna ƙarƙashin wasu ayyuka; `testMatch` na Playwright shi ne
  `**/*.spec.ts`, don haka abin da ake ƙirgawa shi ne specs da modules da ke kusa da su waɗanda suke import),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` da `scripts/dev/run-next-playwright.mjs` (server da
  Playwright yake farawa).

An bar waɗannan da gangan, don haka irin wannan PR har yanzu zai fara haɗuwa da E2E specs a cikin omni-queue batch:

- `package.json` shi kaɗai: scripts nasa suna yawan canjawa kuma ba sa canja app (ƙarin sigar dependency
  kuma yana canja `package-lock.json`, wanda ake ƙirgawa);
- `public/**`: static files da server yake bayarwa yadda suke;
- `src/i18n/messages/**`: diff na catalog-only ba code ba ne, don haka build ɗin da aikin E2E yake buƙata ba
  ya gudana dominsa, kuma translation wave na release ne;
- shared hooks da stores da ke wajen waɗannan paths: babu path prefix da zai iyakance su ba tare da import
  graph ba;
- backend code: `src/app/api/**` da kowane Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) a wani wuri ƙarƙashin `src/app/**`, kamar `src/app/a2a/route.ts`
  da `src/app/healthz/route.ts`. Handler da ke ƙarƙashin `src/app/(dashboard)/**` yana ci gaba da kasancewa a
  domain na `ui`.

PRs da suke bin bashin shards tara kafin `Gate / CI` tun bayan wannan sharaɗin, baya ga feature PRs da ke kan
surface:

- release PR zuwa `main`, da zarar ya fita daga draft: merge commit nasa yana ɗauke da dukkan cycle;
- sync-back PRs (`main` zuwa `release/vX.Y.Z` na gaba) waɗanda merge ɗinsu ya kawo interface
  file ko ɗaya daga cikin wuraren shigarwa da ke sama;
- robot PR daga `chore/derived-refresh` idan ya canja `config/quality/e2e-timings.json`.

Kowane JSON receipt yana bayyana SHA da aka checkout, workflow run da attempt.
CLI yana ƙin rashin daidaituwa tsakanin checkout/event SHA. Workflow tests suna ɗaure kasancewa a policy
da jerin `needs` na verdict job domin kada sabon lane ko wanda aka cire ya ɓace a ɓoye.
Receipts suna rufe workflow nasu ne, ba publication, deployment, ko abubuwan ciki
na advisory scanner da yake akwai ba. Kunna dukkan check names biyun a branch rules
wani canjin gudanarwa ne na daban; ƙara waɗannan ayyuka ba ya kare branch da kansa.

### Merge queue

> **2026-11-19: an yi ritayar jerin gwano na Mergify** (shawarar mai shi). `.mergify.yml` ba
> ya sake ayyana jerin gwano kuma yana ƙin umarnin Mergify da ke haɗa ko sake rubuta pull request.
> Ana haɗa Release PRs da hannu bisa tsarin ma'ajiyar "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) har sai omni-queue ya fara aiki a yanayin live, sannan
> ta hanyar omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Har yanzu tsarin workflow da ke sarrafa drafts na Mergify da aka bayyana a ƙasa yana cikin `ci.yml` da `quality.yml`, amma ba a
> sake buɗe wani Mergify draft ba.

Label ɗin `queue` yana aika PR zuwa jerin gwanon Mergify (`.mergify.yml`). Mergify yana buɗe draft PR a
reshe na `mergify/merge-queue/`, CI yana gudanar da cikakken zaɓi a can, sannan a haɗa PR na asali
idan `Gate / CI`, `Gate / Quality` da `Merge integrity (changelog + generated skills)` sun wuce.

Bayan cirewa daga jerin gwano, turawa ba koyaushe yake sake saka PR cikin jerin gwano ba. Yi sharhi da `@mergifyio queue` a kansa.

### Gyaran take/jikin PR da sake nufa

`ci.yml`, `quality.yml` da `api-route-typecheck.yml` suna sauraron taron `pull_request` `edited`
wanda GitHub ke aikawa saboda abubuwa biyu mabambanta:

- **Canjin tushe** (sake nufa, kamar yadda yake a kowane daskarar da sakin). Taron yana ɗauke da
  `changes.base`. Gudun yana tantance head ɗin a sabon tushensa kamar `synchronize`, a cikin
  rukunin concurrency na bai ɗaya, don haka yana soke tsohon gudun da ke kan tsohon tushe.
- **Gyaran take ko jiki** (`changes.title` ko `changes.body`, ba `changes.base` ba). Bots suna yin
  da yawa a kowace pull request: Mergify yana rubuta taƙaitaccen jerin gwanonsa a cikin drafts ɗinsa,
  CodeRabbit yana rubuta taƙaitaccensa, manhajar Blacksmith kuma tana saka ƙasan saƙonta. Irin wannan
  gudun yana ɗaukar nasa rukunin concurrency (`-metadata-edit-<run_id>`), don haka ba zai iya soke
  ainihin gudun da ke kan head ɗin nan ba, kuma ana tsallake kowane job, har da `Merge integrity`.
  Gudun yana kammalawa da `skipped`.

Taron `edited` da bai ambaci wani canji ba yana gudanar da komai.

Ana kiran skipped job da kalmar `name:` da ba a kimanta ta ba, don haka kowane job wanda wani mabukaci
ke karanta check ɗinsa da suna (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) yana da sunan expression. Skipped job na edit run saboda haka ba ya
taɓa ɗaukar sunan da ake buƙata, kuma check na ainihin gudun yana ci gaba da kasancewa mafi sabo da
wannan sunan ga dokokin reshe, Mergify da omni-queue. Skipped check mai sunan da ake buƙata zai
karanta a matsayin ya wuce ga dokokin reshe, amma a matsayin ya fāɗi ga Mergify, wanda ya cire #18961
daga jerin gwano a wani lokaci (2026-11-04). omni-queue ba ya barin gudun da ya kammala da `skipped`
ya maye gurbin ainihin gudunan da ke kan wannan head
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
An kulle wannan yarjejeniya ta `tests/unit/ci-mergify-candidate.test.mjs` da
`tests/unit/merge-queue/workflows.test.mjs`.

### Shaidar da aka riƙe a cikin acceptance reducer

`scripts/quality/validate-release-acceptance.mjs` yana rage wani plan da aka bayar da manifests ɗinsa; ba
ya tabbatar da cewa plan ɗin ya rufe cikakken tsarin sakin ba.
Rahotanninsa suna sa `releaseAcceptance: false` a sarari, ko da wannan plan ɗin
`VERIFIED` ne. Har yanzu workflow na `release-acceptance.yml` yana amfani da shadow fixtures, ba
rasitocin gini, kunshi, boot ko promotion na ainihi ba.

CLI yana buƙatar `--evidence-root` don tabbatar da shaidar da aka riƙe. Ana warware fayiloli
a matsayin `<evidence-root>/<artifact_id>/<member>` kuma ana yi musu hash da SHA-256. Record na PASS
ba tare da shaida ba, fayil da ya ɓace ko aka canza, hanya mara aminci ko symlink yana hana
tabbatarwa. Fayilolin da suka ɓace ba su yi daidai da log ɗin nasara mara komai ba. Binciken
SHA/run/attempt da ke akwai har yanzu masu zaman kansu ne: daidaituwar bytes ba za ta iya ceto
rasit da ya tsufa ba. Ingancin fayil ba hujjar sahihancin aiwatarwa ko promotion na artifact ba ne.

### Jerin kayan aikin static scan

Jerin npm-alias mai sigar da kuma kasancewa cikin static-scan suna cikin
`config/quality/gate-manifest.json`. Gudanar da `npm run check:gate-manifest` don tantance sunayen
scripts da ainihin umarnai bisa `package.json`; ƙari, cirewa da sauyin umarni suna sa duka local hook
da jobs na change-classification a CI su fāɗi.
Alias ba workflow job, matrix instance ko test case ba ne: kada a gabatar da waɗannan ƙididdiga a matsayin
abu guda da za a musanya.

Yi amfani da `npm run quality:scan -- --list` ko `npm run quality:scan:fast -- --list`
don duba aliases da aka zaɓa ba tare da gudanar da su ba. Runner yana kiran npm entrypoint, don haka
ana kiyaye runtime ɗinsa (har da Bun inda aka tsara shi).
Manifest yana rubuta aliases da ke wajen waɗannan profiles a matsayin waɗanda ake kiran su daban,
kuma an hana maintenance commands a cikin read-only scan profiles.

Waɗannan profiles sun shafi static scan ne kawai. Ba sa tabbatar da product tests,
coverage, packaging, external checks ko cikakkiyar release acceptance ta candidate.
Shigar da workflow yana amfani da linked `config/quality/admission-policy.json` da
`scripts/quality/admission-verdict.mjs`. Release-observer profiles suna nan dabam;
duba checks da rasitocin da suka dace da su daban. Cikakken static commands na observer an ayyana su
a `config/quality/release-green-static-profile.json`, har da `audit:deps`, zaɓin mutation-test da
translation checks. Loader yana tantance umarnin npm bisa package.json da declarations na CI/Quality
da aka tsara; yana ƙin drift maimakon aiwatar da shell tokens a matsayin arguments. Fitarwar SKIP/INCOMPLETE
da scanner da ake buƙata ba za ta iya tabbatar da PASS ba. Profile yana rubuta exclusions na waje
kuma ba ya maye gurbin hosted coverage, test matrices, package ko shaidar deployment. Jerin bayanin
da ke ƙasa tunani ne kawai, ba hujjar cewa gate ya gudana ba.

Scripts suna ƙarƙashin `scripts/check/` (policy gates) da `scripts/quality/` (ratchet engine).
Asalin gaskiyar CI yana cikin `.github/workflows/ci.yml`.

### Hanyar saurin Release PR (`quality.yml`)

`.github/workflows/quality.yml` yana ƙara cika CI a kan PR na main/release, tura canje-canje zuwa `main`,
dispatch da rukunin merge. PR suna amfani da bincike mai sauri wanda aka tace bisa hanyoyi. An cire
gine-ginen kwafi da aka kashe na dindindin; ainihin binciken build/package/boot sun ci gaba da kasancewa a CI.
Rukunin unit da vitest suna gudana ne kawai a CI (`Unit Tests (N/16)` da `Vitest`).

| Aikin                                            | Iyakar aiki                                                                                                                                          | Mai hana ci gaba |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `Docs Gates (fast-path)`                         | PR na docs/code; nassoshi na takardun API da docs-all                                                                                                | Ee               |
| `Fast Quality Gates`                             | PR na code; binciken tsaye da babu wani aikin ci.yml da ke gudanarwa, new-code ratchets, TS7 ratchet, gwaje-gwajen sibling da aka manta (na shawara) | Ee               |
| `Impacted unit tests (TIA shadow)`               | PR na code; unit tests da canjin ya shafa, a matsayin hujja ga #8084 (a wajen `Gate / Quality`)                                                      | A'a              |
| `Merge integrity (changelog + generated skills)` | PR da ba draft ba; daidaita changelog da generated skill                                                                                             | Ee, har da forks |

#### Rahoton gwaje-gwajen sibling da aka manta

`npm run check:forgotten-sibling-tests` yana gudana a matsayin mataki na shawara na `Fast Quality Gates` kuma yana sake amfani
da import resolver da ke bayan taswirar tasirin gwaji.
Ga kowane production module da aka canza, yana bayar da rahoton jerin
`changed module/symbol -> static consumer -> candidate sibling test` masu tabbas a duk lokacin da candidate
test ɗin ba ya cikin bambancin pull-request. Ana adana taƙaitaccen Markdown da sakamakon JSON a matsayin
artifact na workflow na `forgotten-sibling-tests` don daidaitawa kafin a fara aiwatar da tsarin hana ci gaba.

Sake fitarwa daga barrel da imports masu canzawa kayan bincike ne kawai; ba sa taɓa ƙirƙirar
sakamakon da ke hana ci gaba. Banda da aka duba suna cikin
`config/quality/forgotten-sibling-allowlist.json`. Kowace shigarwa dole ta ambaci consumer da candidate
test, ta ba da takamaiman dalili, kuma ta haɗa GitHub issue ko pull request. Shigarwar da ba ta da tsari daidai
tana kasa ta hanyar rufewa. Banda ba za su iya ɓoye candidate test da aka share ko bambancin da ya ƙara `.skip`/`.todo` ba;
raunana assertions da sauran hanyoyin ɓoyewa suna ƙarƙashin ikon
`check:test-masking` gate mai zaman kansa wanda ke hana ci gaba.

### Aiki: `lint`

Yana gudana don canje-canjen code a cikin PR da aka amince da su zuwa `main` ko `release/**`. Yana hana merge idan ya gaza.

| Script (`npm run ...`)            | Yana tabbatarwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Toshewa                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Sigar Node.js tana cikin zangon da ake tallafawa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ee                                         |
| `check:cycles`                    | Shigo da fayiloli masu zagaye a dukkan `src/` + `open-sse/` (na tushen AST, an warware `paths` na tsconfig). Bare yana fita da lambar 1 duk lokacin da akwai wani zagaye (yana kin ci gaba idan akwai rashin tabbas tun daga #15281) kuma yana jera SCCs. `check:cycles:ratchet` (abin da CI ke gudanarwa) yana toshewa idan adadin ya wuce iyakar `metrics.cycles` da ke cikin `quality-baseline.json` — a halin yanzu 14, `direction: down`, don haka zai iya raguwa kawai (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ee (ratchet)                               |
| `check:boundary`                  | Haɗin `open-sse → src`: shigo da fayil-zuwa-fayil na musamman daga injin zuwa manhajar (`scripts/quality/measure-boundary.mjs`; jerin gefuna shi ne jerin ayyukan gyaran v4 core/module-split da ake jira). Bare = rahoton shawara (daidai da `quality:boundary`). `check:boundary:ratchet` (abin da CI ke gudanarwa, har ila yau yana cikin zagayen ratchet na fast-gates na `quality.yml`) yana toshewa idan adadin ya wuce iyakar `metrics.boundaryOpenSseToSrc` da ke cikin `quality-baseline.json` — an fara saita shi zuwa ma’aunin 771, `direction: down`; `--update` yana rage shi kawai; yana dogara da tushen PR (`--base-ref`, duba ƙasa)                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ee (ratchet)                               |
| `check:route-validation:t06`      | Tsare-tsaren Zod suna nan a dukkan hanyoyi (manufar Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ee                                         |
| `check:any-budget:t11`            | Ƙididdigar `@ts-expect-error // any` ba ta wuce kasafin kuɗi ba (ƙofar juyawa ta Tier 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ee                                         |
| `check:provider-consistency`      | Kowane mai samarwa a cikin `providers.ts` yana da shigarwa mai dacewa a cikin `providerRegistry.ts` (kuma akasin haka, a cikin jerin waɗanda aka amince da su)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ee                                         |
| `check:model-lifecycle`           | Teburan kewayawa guda uku da ake kula da su da hannu suna nan cikin daidaito da hoton rayuwar samfurin da aka shigar (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ba ya ƙididdige wani id da ya yi ritaya wanda `REGISTRY` zai iya kewayawa zuwa gare shi; kowace manufa ta `BUILT_IN_ALIASES` tana cikin `REGISTRY` kuma ba ta cikin hoton id-ɗin da suka yi ritaya; kowane id da ya yi ritaya wanda har yanzu yake cikin `REGISTRY` ana tura shi gaba ko kuma an jera shi a cikin `allowedRetiredInCatalog`; kuma babu wata tushe ko manufa ta `DEFAULT_DEGRADATION_MAP` da ta bayyana a matsayin wadda ta yi ritaya a cikin wannan hoton. Wannan ba ya tabbatar da cewa wani samfurin ana samar da shi a halin yanzu ta wani upstream mai aiki. Ba ya buƙatar hanyar sadarwa — yana kwatanta da `config/quality/model-lifecycle.json`, wanda ake sabunta shi da hannu ta hanyar `npm run quality:refresh-model-lifecycle` (hanyar sadarwa; ba a haɗa shi cikin CI ba). `allowedRetiredInCatalog` matakin rage ragowa ne: ƙara shigarwa ne kawai tare da batun bibiyar aiki.                    | Ee                                         |
| `check:fetch-targets`             | Kowane `fetch("/api/...")` a cikin `src/` na gefen abokin ciniki yana warwarewa zuwa ainihin `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ee                                         |
| `check:deps`                      | Duk abubuwan dogaro da za a iya girkawa ta `npm install` a cikin kowane `package.json` na ma'ajiyar suna cikin `dependency-allowlist.json`; ana nuna sabbin fakiti marasa kulle sigarsu ko fakitin slopsquatted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ee                                         |
| `audit:deps`                      | Binciken `npm audit` na duk fayilolin kulle masu zaman kansu guda biyar (tushen, Electron, plugins na OpenCode v1/v2 da mai samarwa). Shawarwarin tsaro masu matakin High da Critical suna toshe buƙatar haɗa canji idan ya shafi `package.json` ko `package-lock.json` na waɗannan tushen, da kuma duk wani gudanarwa da ba na PR ba (Release-Green na dare yana buɗe base-red); sauran buƙatun haɗa canji suna samun gargaɗi. Keɓancewa da aka duba, masu ƙarewa a cikin `config/quality/dependency-audit-exceptions.json` (wanda aka raba da `check:vuln-ratchet`) na iya rufe shawarwarin tsaro da aka jera waɗanda ba su da mahimmanci na fakitin da ake amfani da shi kawai wajen haɓakawa; duba "Keɓancewar shawarwarin dogaro" a ƙasa. Binciken da ya ɓace ko ya gaza ana ɗaukarsa BAI CIKA BA kuma yana toshewa. Ana adana hash na kulle da rahotanni bisa kowane yanki.                                                                                                                                                                                                                 | Ee                                         |
| `check:lockfile`                  | Ingancin `package-lock.json` — rajistar https, zaren integrity, babu sauye-sauyen host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Eh                                         |
| `check:licenses`                  | Jerin lasisin SPDX da aka amince da su don dogaro na samarwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Eh                                         |
| `check:tracked-artifacts`         | Babu kayan aikin gini / symlinks na `node_modules` da aka tura (yana kuma gudana a cikin husky pre-commit; pre-push an bar shi da sauƙi da gangan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Eh                                         |
| `check:ai-attribution`            | Babu trailer na `Co-Authored-By` na AI/bot ko rubutun ƙasa na samarwar AI a cikin commit, take ko jikin PR — Ka’ida Mai Tsauri #16 (a cikin madaukin fast-gates na `quality.yml` don PR→`release/**` — yana karanta bayanan taron, ba ya yin komai idan ba PR ba — da kuma mataki na PR kawai a cikin `ci.yml` lint don PR→`main`; haka kuma hook na `commit-msg` na husky; an yarda da masu haɗin gwiwa na mutane; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | Kowace keɓancewar Vitest tana ambaton batun bin diddigi kuma tana bayyana a cikin `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Eh                                         |
| `check:file-size`                 | Fayilolin tushe (`.ts`/`.tsx` a cikin `src/`, `open-sse/`, `electron/`, `bin/`) su kasance cikin `cap`, kuma fayilolin gwaji (`*.test.ts(x)`) su kasance cikin `testCap`; fayilolin da aka daskare a cikin `file-size-baseline.json` (`frozen` / `testFrozen`) ba su isa su girma fiye da girman da aka rubuta musu ba                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Eh                                         |
| `check:error-helper`              | Amsoshin kuskure a cikin executors/handlers suna amfani da `buildErrorBody()` / `sanitizeErrorMessage()` (Doka Mai Tsauri #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ee                                         |
| `check:migration-numbering`       | Sunayen fayilolin ƙaura: tsohuwar jerin `001`–`241` an daskarar da ita, kuma sabbin fayiloli su ne `YYYYMMDDHHMMSS_<description>.sql`. Bisa ga tushen PR, yana ƙin fayil ɗin ƙaura da aka cire, wanda aka sake masa suna ba tare da shigarwar daidaitawa ba, da wanda ba ya cikin tsari ko aka gyara shi ta yadda tsarin ƙarshe ba ya yin daidai. Haka kuma yana gudana a cikin ƙugiyar husky pre-commit idan commit ɗin ya shirya fayil a ƙarƙashin `src/lib/db/migrations/` (sunaye, maimaitattu, da jerin da aka daskarar kawai; kwatanta da tushen yana nan a CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | Babu `client_id`/`client_secret` na OAuth a sarari ko maɓallan Web na Firebase a wajen `publicCreds.ts` (Doka Mai Tsauri #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ee                                         |
| `check:db-rules`                  | Babu SQL kai tsaye a wajen modules na `src/lib/db/`; babu barrel-imports daga `localDb.ts` (Dokoki Masu Tsauri #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ee                                         |
| `check:known-symbols`             | Masu aiwatarwa na Provider, dabarun routing, da masu fassara da aka yi wa rajista a cikin teburorin dispatch sun dace da fayilolin da ke kan faifai — babu alamomin da ba su da mai amfani ko waɗanda ba a ayyana su ba                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ee                                         |
| `check:route-guard-membership`    | Kowace hanya da ke ƙaddamar da tsarin yaro ana rarraba ta ta `isLocalOnlyPath()` (Dokoki Masu Tsauri #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ee                                         |
| `check:test-discovery`            | Ana tattara kowane fayil na `*.test.ts` / `*.spec.ts` da ke cikin ma'ajiyar lambar ta aƙalla mai gudanar da gwaji guda ɗaya (ratchet: jerin fayilolin da ba a haɗa su ba a cikin `test-discovery-baseline.json` na iya raguwa kawai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Eh                                         |
| `check:test-tla-order`            | Babu wani fayil na `node:test` da ke ƙarƙashin `tests/unit` da ke rijistar gwaji, ya isa ga `await` na matakin sama, sannan ya sake rijistar wasu (#18045; ratchet: `test-tla-order-allowlist.json` na iya raguwa kawai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Eh                                         |
| `check:agent-skills-sync`         | Abubuwan da aka samar na ƙwarewar wakili sun yi daidai da kundin tushensu (babu rashin daidaito). Yanayin fitarwa yana duba kowace ƙwarewa; PR na fasali (yanayin `pr`) yana duba ƙwarewar da rubutun da aka samar ya gyara kawai — duba [Fayilolin da aka samar da ma'aunin tushe da aka samo](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Tamburan masu samarwa/abubuwan kadara suna ɗauke da shigarwar asalin da aka yi rikodi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `lint:json`                       | Fayilolin saitin JSON suna tantancewa kuma suna cika dokokin lint na ma'ajiyar lambar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `typecheck:core`                  | Haɗawar TypeScript ba tare da kurakurai ba (gargaɗin shawara kawai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Eh                                         |
| `typecheck:noimplicit:core`       | Tsattsauran `noImplicitAny` — shiri ne na gaba; wuraren kira da yawa da suka riga sun kasance har yanzu suna buƙatar ƙarin bayanin nau’i                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | **Na shawara** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` da aka takaita ga `src/app/(dashboard)/**` (#7033) — jerin fayiloli 27 da aka zaɓa na `typecheck:core` bai ƙunshi kowane dashboard TSX ba, kuma `next build` ma ba ya duba nau’i (`next.config.mjs` yana saita `ignoreBuildErrors: true`), saboda haka koma-bayan masu gano abubuwan da ba a haɗa su ba a can (#6625/#6909) ba su bayyana ga CI ba. Yana kwatanta bambance-bambance da ƙayyadadden ma’aunin adadi na kowane fayil/kodin TS (`config/quality/dashboard-typecheck-baseline.json`, da irin tsarin tilasta tsohon ma’auni na `check:known-symbols`) — kurakurai SABBI ne kawai da suka wuce adadin da aka ajiye a ma’auni suke sa ƙofar ta fadi; a rage ma’aunin da `--update` idan an gyara wani kuskuren da ya riga ya kasance.                                                                                                                                                                                                                                                                                                                                               | Eh                                         |
| `check:build-typecheck`           | Cikakken duba nau’in samarwa na manhajar gaba ɗaya a kan `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), wanda jerin fayiloli 27 na `typecheck:core` da aka zaɓa da ƙofar dashboard ba su rufe ba. Yana kwatanta bambance-bambance da `config/quality/build-typecheck-baseline.json`; sabon ƙidaya ko ƙidayar (fayil, kod) da ta ƙaru tana sa binciken ya fadi, yayin da ƙidayar da ta ragu ke neman ka rage ma’aunin. `--update` yana ƙi aiki yayin da gudanarwar ta ƙunshi sabon ma’aurin ko wanda ya ƙaru sai an ba da `--force-regressions`, kuma yana ƙin sabon fayil da aka yi masa shiru sai an ba da `--force-nocheck`, don haka faɗaɗa ma’aunin domin a samu nasara da kuma ba da izinin shiru na dindindin ayyuka ne biyu dabam da ake yi da gangan. Ba a karɓar `--force` shi kaɗai. Haka kuma yana bincika iyakar ginin don `@ts-nocheck` bisa ga `config/quality/ts-nocheck-baseline.json`, domin fayil da ke amfani da shi ba ya bayar da wani bayanin kuskure kwata-kwata, kuma da ba haka ba zai kasance ba a gani ga kowace ƙofa. | Eh                                         |

#### Shirye-shiryen typecheck guda biyu suna ba da amsoshi daban-daban

`typecheck:core` da `check:build-typecheck` suna tattara shirye-shirye daban-daban
ƙarƙashin zaɓuɓɓuka daban-daban, kuma fayil ɗaya na iya kasancewa ba shi da matsala
a ɗaya, amma ya cika da kurakurai a ɗayan.

`tsconfig.build.json` yana saita `"strict": false`, don haka `noImplicitAny` a kashe
yake. Tsarin core yana tattara jerin fayiloli 27 da aka zaɓa tare da zaɓuɓɓuka mafi
tsauri, sannan yana bin jadawalin shigo da kaya na kowace shigarwa, don haka ana
duba fayilolin da ba su taɓa bayyana a cikin shirin gini ba a can.

Sakamakon yana da muhimmanci yayin tantance ko an rubuta nau’in fayil: **rashin
bayanan kuskure a ƙarƙashin `check:build-typecheck` ba yana nufin babu ko ɗaya ba**.
Cire `@ts-nocheck` daga fayiloli 26 ya nuna cewa 23 daga cikinsu ba su da matsala a
shirin gini; goma sha shida daga cikinsu sun bayyana kusan kurakuran implicit-any
120 a cikin shirin mai tsauri. Duba duka biyun kafin ka ce fayil ba shi da matsala.

### Aiki: `quality-gate`

Yana gudana bayan `lint` (yana karanta rahoton ESLint na aikin lint), a lokaci guda
da rabe-raben unit da `test-coverage`: ba ya jira coverage. Yana hana haɗa canji
idan ya gaza.

| Rubutun                      | Abin da yake tabbatarwa                                                                                                                                                                                       | Toshewa                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | Yana fitar da `quality-metrics.json` (ƙididdigar gargaɗi/kuskure ta ESLint daga rahoton aikin lint, ɗaukar OpenAPI da i18n UI; babu rahoton coverage a wannan aikin)                                          | Eh (a sama da ratchet) |
| `quality:ratchet`            | Kowace ƙididdiga a cikin `quality-baseline.json` ban da `coverage.*` ba ta koma baya ba (`--allow-missing --except coverage.`; gargaɗin ESLint ≤ baseline)                                                    | Eh                     |
| `check:duplication`          | Kwafin lamba (jscpd@4) bai wuce baseline da ke cikin `quality-baseline.json` ba                                                                                                                               | Eh                     |
| `check:complexity`           | Rikitarwar cyclomatic ta matakin fayil ba ta wuce iyaka ba (ainihin ESLint `complexity` + `max-lines-per-function`)                                                                                           | Eh                     |
| `check:cognitive-complexity` | Ratchet na rikitarwar fahimta (`eslint-plugin-sonarjs`) — wani zagayen ESLint na daban; CI yana gudanar da su biyun a haɗe a matsayin mataki guda na `check:complexity-ratchets`                              | Eh                     |
| `check:dead-code`            | Ratchet na abubuwan da aka fitar / fayilolin da ba a yi amfani da su ba (knip) bai koma baya ba idan aka kwatanta da baseline                                                                                 | Eh                     |
| `check:compression-budget`   | Kasafin ma’aunin matsawa — ƙaramin tanadin alamomi na kowane injin ba ya koma baya                                                                                                                            | Eh                     |
| `check:type-coverage`        | Ratchet na kaso mai nau’in bayanai (`type-coverage`) bai koma baya ba; galibi yana maye gurbin `typecheck:noimplicit:core`                                                                                    | Eh                     |
| `check:codeql-ratchet`       | Adadin faɗakarwar CodeQL da ke buɗe bai koma baya ba (yana karantawa ta `gh api`; yana tsallakewa cikin nutsuwa ba tare da token ba) — duba “CodeQL ratchet” a ƙasa don jadawalin sabuntawa da kunna da hannu | Eh                     |
| `check:type-scale-ratchet`   | Ma’aunin nau’in Kit: girman da ke ƙasa da 12 px da `font-bold` a cikin `src/` kawai suna raguwa (`typeScaleSubFloorSizes`, `typeScaleFontBold`); kuma yana cikin ƙugiyar pre-commit                           | Eh                     |

#### Ratchet na coverage yana gudana a cikin `test-coverage`

Ba a tantance ma’aunin `coverage.*` na `quality-baseline.json` a cikin `quality-gate` ba. Aikin
`test-coverage` (“Coverage”) shi da kansa yana tantance su, kai tsaye bayan matakin da ke gina
haɗaɗɗen rahoto (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` yana riƙe ma’aunin da sunansa ya fara da prefix ɗin, `--except <prefix>`
  yana riƙe duk sauran ma’aunai (`scripts/quality/lib/metric-filter.mjs`). Tare da `--only coverage.`
  mai tattarawa yana karanta taƙaitaccen coverage kaɗai ba tare da wani abu dabam ba: babu zagayen ESLint
  kuma babu kayan aikin lint, don haka `test-coverage` bai dogara da `lint` ba.
- Gudanarwar da ke cikin `test-coverage` tana da tsauri: ba ta da `--allow-missing`, don haka idan rahoton
  bai ƙunshi ma’aunin `coverage.*` na baseline ba, aikin zai gaza. Tace da ta zaɓi babu ma’aunin baseline
  (kuskure a prefix) tana fita da 2 maimakon wucewa da ma’aunai sifili.
- Ana tantance kowace ma’aunin baseline ta ɗaya tak daga cikin ayyukan biyu;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` yana karanta baseline da `ci.yml` kuma
  yana gaza idan ɓangarorin biyu sun haɗu ko suka bar wata ma’auni a waje.

Dalilin rarrabawar: a da `quality-gate` yana jiran `test-coverage` ne kawai don karanta taƙaitaccen coverage,
wanda ya sanya aikin gaba ɗaya a ƙarshen muhimmin hanyar CI, sannan `--allow-missing` ya mayar da rahoton
coverage da ya ɓace zuwa ratchet da aka tsallake. Yanzu ratchet ɗin da ba ya dogara da yanayi yana gudana
a duk inda gutsuttsuran unit ko aikin coverage suka faru. Koma bayan coverage yana gaza aikin
`test-coverage` (duba “Coverage”), ba “Quality Ratchet” ba.

#### Coverage na unit: an haɗa shi ta kowane shard

Kowane shard na `test-unit` yana haɗa raw coverage na V8 nasa, sannan `test-coverage` yana haɗa sakamako 16
zuwa rahoton da ke yanke hukunci. A kowane lamari (pull request, push, ɗan takarar omni-queue,
`merge_group`, dispatch):

- kowane shard yana gudanar da suite tare da raw coverage na V8, yana rufe shi (`prepare-v8-coverage.mjs pack`),
  yana haɗa kayan da aka rufe zuwa jimillar wani ɓangare guda (`prepare-v8-coverage.mjs merge-shard`,
  tare da admission, verification da fold da `prepare` ke amfani da su) sannan yana loda shi a matsayin
  `coverage-partial-<attempt>-<shard>`. Wannan ɓangaren yana ɗauke da sealed raw manifest ɗin da aka haɗa daga gare shi
  (`pack-manifest.json`, byte da byte). Shard mai nasara ba ya loda wani abu dabam; shard mai gazawa
  har yanzu yana loda raw files ɗinsa a matsayin `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` yana zaɓar wanda ya samar da kowane shard tare da `select-v8-coverage.mjs <receipt> 16
partial` (yunƙurin shard na ƙarshe, mai nasara, tare da kammala matakan packaging, merge da upload:
  ƙa’idar da raw artifacts suka bi, ƙarƙashin tsarin receipt nasa
  `v8-shard-partial-provenance-v1`), yana sauke waɗannan partial 16 ta ID na artifact, yana haɗa su
  (`prepare-v8-coverage.mjs combine`) sannan yana fitar da rahoton c8 tare da iyakoki da ratchet na
  coverage da aka bayyana a sama.

Yana rufewa idan akwai gazawa. `combine` yana dakatar da aikin kafin c8 ya fara aiki idan wani partial ya ɓace, yana na wani yunƙuri, run ko candidate, an sauya shi (hash ɗinsa na packed ko raw), artifact ne na raw mai sunan partial, ba wanda receipt ta zaɓa ba ne, an haɗa shi a ƙarƙashin wani tushen checkout dabam da sauran, ko kuma yana bayyana raw inputs, bytes ko tushen candidate dabam da sealed manifest ɗin da yake ɗauke da shi. `prepare` da `merge-shard` suna ƙin partial mai sunan raw artifact, kuma kowane shard da ake tsammani dole ne ya kawo instrumented coverage. Binciken da ake yi kan sealed manifest na bayyanawa ne: yana tabbatar da cewa partial da manifest ɗin da yake ɗauke da shi sun yi daidai, ba cewa an gina partial ɗin daga waɗannan raw files ba, don haka partial da aka ƙirƙira ta bogi kuma aka sake sealing tare da manifest mai dacewa zai wuce, kamar yadda forged raw artifact ya wuce a da. `tests/unit/build/v8-shard-partials.test.mjs` da `tests/unit/build/v8-partial-selection.test.mjs` suna tabbatar da waɗannan ƙin amincewar;
`tests/unit/build/ci-coverage-per-shard.test.mjs` yana tabbatar da workflow kuma yana gudanar da matakansa daga farko zuwa ƙarshe.

An auna a ainihin runs (46251359087 da 46277472990): partial tana da nauyin 25–29 MB, yayin da raw artifact na shard ɗin yana da nauyin 2.6–2.8 GB. Shard yana ɗaukar ƙarin 40–70 s: `merge-shard` yana ɗaukar 55–90 s, yayin da raw upload ɗin da ya maye gurbinsa ya ɗauki 15–26 s. Shard mafi jinkiri da aka auna tare da merge a cikinsa ya ɗauki mintuna 27.8, kusan mintuna 7 ƙasa da iyakar `test-unit` ta 35 (a kowane event). Matakin merge yana da iyakoki biyu, don haka merge da ya makale yana sa matakin ya gaza, kuma shard ɗin har yanzu yana riƙe da raw files ɗinsa: umarnin yana gudana ƙarƙashin `timeout --kill-after=30s 300` a cikin shell na job, yayin da `timeout-minutes` na matakin, wato mintuna 6, yake ci gaba da zama kariyar ƙarshe ta runner agent. Iyakar agent ita kaɗai ba ta kunna ba lokacin da shard 3 na candidate b156 ya makale (job 142010779551, an soke shi a iyakar job mintuna 30 daga baya). Heap ɗinsa 2048 MB ne ga kowane V8 isolate: babban thread da har zuwa threads 4 na tabbatarwa suna cikin runner mai 16 GB, inda 8192 MB ga kowanne ya ba da damar 40 GB. Lokacin ya dawo a `test-coverage`: ba ya sake sauke raw artifacts (126–259 s; 211 MB na partials maimakon 21.8 GB), ba ya sake fara sakin disk ɗin runner (52–147 s; hosted runner yana da 87 GB a buɗe kafin matakin ya gudana), kuma ba ya sake gudanar da raw fold, wanda ya sa Merge + report + gate suka ɗauki 711–764 s; `combine` ya ɗauki 26–29 s.

**Canji ɗaya a lambobin.** Per-shard fold ɗin ya yi daidai da cikakken fold na kowane raw input wajen ƙididdigar execution a kowane offset na kowace function (an kwatanta functions 87,079 a wannan run, babu ko ɗaya da ke da ƙidaya dabam), haka kuma a statements, lines da functions, waɗanda suka yi daidai. Ba ya yi daidai da yadda ranges masu kusa suke nested: merge library yana haɗa ranges masu kusa masu ƙidaya iri ɗaya a kowane mataki, don haka nesting ɗin ya dogara da tsarin da samples suka haɗu, kuma c8 yana ƙirga branch ɗaya ga kowane range. A wannan run, per-shard fold ya ƙirga branches 1,360 fiye da haka, da branches 1,359 fiye gaba ɗaya: 84.86% ya zama 84.93% (+0.07 point). Wannan sauyi ne na hanya na lokaci ɗaya, ba hayaniya ba: sake tsara inputs iri ɗaya na full fold ya motsa branch count da aƙalla 5 cikin 10,838 a wani samfurin raw files 159. Coverage ratchet ba ya motsawa saboda wannan: `coverage.branches` (baseline 65.08, direction up) yana gaza ne kawai idan an samu raguwa, kuma `--require-tighten` shawara ce yayin da `_policy.requireTighten` yake `false` (velocity phase). Release ne yake sake auna baseline, ba wannan canjin ba.

**Yadda aka yanke shawarar sauyawa.** Har zuwa sauyawar, per-shard merge yana gudana a shadow a kan pull requests, kusa da full fold, kuma `scripts/ci/compare-v8-coverage-shadow.mjs` yana kwatanta su biyun (artifact `coverage-shadow-compare`, ana riƙe shi na kwanaki 14). `acceptable` ɗinsa kuma yana buƙatar jimillar branches su kasance cikin hayaniyar tsarin da aka auna (0.05% na reference), wanda bambancin nesting na sama ya wuce ta hanyar da ba za a guje masa ba, don haka ma’aunin sauyawar shi ne `equivalent`: inputs, scripts, functions da source maps iri ɗaya, ƙidaya iri ɗaya a kowane offset, sannan statements, lines da functions su yi daidai. Full fold
(`prepare`, wanda `select-v8-coverage.mjs` har yanzu yake bayarwa idan ba a ambaci kind ba) da kwatancin suna nan don amfani na gida: a yi fold na sealed raw artifacts iri ɗaya ta hanyoyi biyun sannan a kwatanta.

**Iyakar da aka sani.** Partial ba ta ɗauke da shaidar transform, don haka `combine` ba zai iya project layout na source daga shard ɗaya zuwa wani ba: yana ƙin partials da aka haɗa a ƙarƙashin tushen checkout daban tun da farko (`partial-checkout-roots-differ`). Hosted runners suna yin checkout a ƙarƙashin hanya guda, don haka shards na can ba sa bambanta. Repository variable da ke aika test shards na pull request zuwa self-hosted slots (a kashe tun 2026-10-28) yana gudanar da su a ƙarƙashin hanyoyi daban-daban: idan aka kunna, Coverage job na kowane irin wannan pull request zai gaza da wannan ƙin amincewar har sai partials sun ɗauki wannan shaida (`docs/ops/RUNNER_BOX.md`).

Akwai wani yanayi da aka sani yana canza execution counts: sample na matakin function (ba tare da bayanin block ba) wanda yake ɗauke da ƙidaya. V8 yana bayar da functions ba tare da bayanin block ba ne kawai idan ba su taɓa gudana ba, kuma babu ko ɗaya mai ƙidaya da ya bayyana a cikin samples na functions na gaske 171 dubu; incremental merge zai riƙe ƙidayar samples biyu na farko irin waɗannan, don haka sakamakon zai dogara da waɗanne samples suka fara haɗuwa.

### Aiki: `quality-extended`

Mixed job ne, ba tare da `continue-on-error` na matakin job ba: matakin da ya wuce `--ratchet` yana sa job ya gaza idan aka auna regression idan aka kwatanta da `quality-baseline.json`. `check:circular-deps` da matakin shigar da scanner ne kawai suke da shawara (matakin yana da `continue-on-error: true`). External scanners suna shigarwa ta `gh release download`; `check:secrets` yana tsallake kansa (exit 0) idan gitleaks ba ya nan, yayin da `check:vuln-ratchet`, `check:workflows` da `check:openapi-breaking` suke rufewa idan ma’auninsu ya ɓace.

| Rubutun                  | Yana tantance                                                                                                                                                                                                                                                | Toshewa                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `check:circular-deps`    | Babu dogaron juna mai da'ira (dpdm)                                                                                                                                                                                                                          | **Shawara**                                             |
| `check:bundle-size`      | Girman bundle bai wuce iyakar da aka sa ba; girman da ba za a iya aunawa ba ma yana sa a kasa                                                                                                                                                                | **Toshewa tare da --ratchet**                           |
| `check:secrets`          | Binciken sirruka (gitleaks) — ana tsallake shi idan binary ɗin ba ya nan                                                                                                                                                                                     | **Toshewa tare da --ratchet**                           |
| `check:vuln-ratchet`     | Raunin dogaro (osv-scanner) ba ya ƙara muni — `--ratchet` yana kasa a matsayin INCOMPLETE (exit 2) idan ba a auna shi ba                                                                                                                                     | **Toshewa tare da --ratchet**                           |
| `check:workflows`        | Tantance workflow (actionlint + zizmor); rashin scanners ko lalacewarsu, rahotannin da ba su inganta ba, ko rashin ginshiƙin ratchet suna kasa a matsayin INCOMPLETE. Abubuwan da aka samu masu inganci suna bin manufar strict/advisory/ratchet da aka zaɓa | Ana buƙatar aiwatarwa; zizmor ratchet yana toshewa a CI |
| `check:openapi-breaking` | Yarjejeniyar API ta jama'a bisa ga pinned event commits (merge-base na PR, kafin push, tushen merge-group; checkout na scheduled/manual yana amfani da parent na farko); ma'aunin da ake buƙata yana kasa ta hanyar rufewa                                   | **Toshewa tare da --ratchet**                           |

### Aiki: `docs-sync-strict`

Yana gudana don canje-canjen docs ko lamba a cikin PR da aka amince zuwa `main` ko `release/**`. Yana toshe haɗewa idan ya kasa.
Aikin `docs-gates` da ke cikin `quality.yml` shi ma yana gudanar da `check:docs-all` don waɗannan canje-canjen.

| Rubutun                        | Yana tantance                                                                                                                                                                                | Toshewa                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check:docs-all`               | Meta-gate da ke gudanar da ƙananan gates 6 da ke ƙasa ɗaya bayan ɗaya                                                                                                                        | Ee                      |
| ↳ `check:docs-sync`            | Daidaiton sigar CHANGELOG da OpenAPI, madubin `llm.txt` mai tsauri lokacin da PR ya gyara tushen, da cikakken binciken madubi a yanayin release                                              | Ee                      |
| ↳ `check:docs-counts`          | Ƙididdiga a cikin rubutu (ƙididdigar masu samarwa, ƙididdigar migration, da sauransu). Yana da yanayi biyu: `pr` a feature PR, `release` a sauran wurare — duba “Ƙimomin da aka samo” a ƙasa | Ee                      |
| ↳ `check:env-doc-sync`         | Ana rubuta kowace env var da ke cikin `.env.example` a teburin docs, kuma akasin haka                                                                                                        | Ee                      |
| ↳ `check:deprecated-versions`  | Yana yi wa sigogin da aka danganta kai tsaye da OmniRoute alama (3.6.x da waɗanda suka gabata). Yana watsi da ranaku.                                                                        | Sai da `--strict`       |
| ↳ `check:doc-links`            | Hanyoyin markdown na cikin gida a docs suna warwarewa zuwa fayiloli na gaske (`[text]`/`(path)` form)                                                                                        | Ee                      |
| ↳ `check:fabricated-docs`      | Routes, env vars, CLI commands, sunayen hook, da hanyoyin fayil da aka ambata a docs suna wanzuwa a codebase. Ƙa'ida mai tsauri ta `--strict`; gazawa mai laushi ba tare da flag ɗin ba.     | Ee (ta `--strict` a CI) |
| `check:cli-i18n`               | Maɓallan CLI `t()` suna wanzuwa a `bin/cli/locales/en.json` (a duka yanayi); daidaiton pt-BR / zh-CN / zh-TW da `en.json` a yanayin release kawai                                            | Ee                      |
| `check:openapi-coverage`       | Bayanin OpenAPI ya rufe aƙalla ƙaramin matakin da aka sa na routes na gaske                                                                                                                  | Ee                      |
| `check:openapi-security-tiers` | Bayanan matakin tsaro a `openapi.yaml` sun yi daidai da rarrabawar da `routeGuard.ts` ya yi                                                                                                  | **Shawara**             |
| `check:openapi-routes`         | Kowace hanya a `openapi.yaml` tana warwarewa zuwa `route.ts` na gaske (hana ƙirƙirar bayanan ƙarya)                                                                                          | Ee                      |
| `check:docs-symbols`           | Kowace magana ta `/api/...` a `docs/**/*.md` tana warwarewa zuwa `route.ts` na gaske (hana ƙirƙirar bayanan ƙarya)                                                                           | Ee                      |
| `i18n translation drift`       | Madubin `docs/i18n/**` idan aka kwatanta da `.i18n-state.json` — shawara a kan PR (translation wave ne ke sabunta madubai), mai tsauri a kan push da nightly                                 | **Shawara** a kan PRs   |

#### Madubin fassara fayiloli ne da ake samu ta atomatik (yanayin PR da yanayin release)

Motsin fassara (`docs/i18n-*` / `chore/i18n-*`, har da jadawalin
`i18n-mirror-refresh.yml`) da sabunta sakin sigar suna sake rubuta madubin da aka fassara da `.i18n-state.json`.
PRs na fasali da suka canza tushen `llm.txt` su ma suna miƙa kwafinsa na inji. Ƙofofin madubi
suna warware yanayinsu ta hanyar `scripts/check/lib/gateMode.mjs` cikin wannan tsari, `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, sannan taron Actions. Gudanarwa a na’ura ta gida yana amfani da `release` ta tsohuwa.

- `check:docs-sync` yana gudanar da kowace dubawa a yanayin release. Yanayin PR yana duba sigogin
  package.json/OpenAPI, taken CHANGELOG na tushe da takardun da aka maye gurbinsu. Reshen head da aka
  ayyana a matsayin marubucin fassara a `config/quality/derived-paths/*.json` yana gudanar da dukkan
  dubawar madubi biyu cikin tsauri. PR da ya gyara `llm.txt` ko kwafinsa yana gudanar da tsauraran
  dubawar `llm.txt`, kuma PR da ya gyara madubin CHANGELOG da aka fassara yana gudanar da tsauraran
  dubawar CHANGELOG. Ayyukan docs guda biyu suna amfani da parent na farko na merge commit na PR na
  Actions a matsayin tushen bambanci. Lokacin da PR ya canza tushen `llm.txt`, a gudanar da
  `node scripts/i18n/sync-llm-mirrors.mjs` sannan a miƙa abin da ya samar tare da canjin tushen.
  Ga sauran PRs, dubawar daidaito tana jure wa karkacewar `llm.txt` da aka gada idan kowane madubi
  yana nan, yana riƙe mai raba `---` ɗinsa kuma yana ɗauke da ko dai jikin tushen ko jikin da
  yawancin madubai suka yi tarayya da shi.
- `check:pr-derived-paths` yana ba da izinin waɗannan kwafe na inji tare da canjin tushen `llm.txt`
  idan kwafen da aka miƙa sun yi daidai da abin da mai kwafe ya samar daga sigogin tushe, har da
  taken yankunansu. Sauran fassarori suna bin ƙa’idodin iyalin derived da ake da su.
- Ƙugiyar pre-commit tana gudanar da `check-docs-sync.mjs --mode=pr` saboda gudanarwa ta gida kai
  tsaye tana amfani da yanayin release ta tsohuwa, inda madubin da aka gada daga tushe kuma ya
  tsufa zai hana kowace miƙa ta gaba har sai motsin fassara ya gudana. Wannan ƙa’ida tana aiki iri
  ɗaya ga kowace ƙofa mai sanin yanayi da ƙugiyar Husky ke gudanarwa, inda ƙugiyar ke aika
  `--mode=pr`, yayin da gudanarwar yanayin release ke bayar da hukunci mai tsauri.
- Gwaje-gwajen unit na abin da ke cikin madubi (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — yanayin release yana tabbatar da kowane yanki. Yanayin PR yana tabbatar da
  madubai ne kawai da suke sabo da tushen Turanci bisa ga `.i18n-state.json` (hashin fayil gaba ɗaya,
  ko hashin sashen da aka adana na sashen da gwajin ya kafa) kuma yana tsallake tsofaffin da dalili.
  Binciken asalin `target_hash` yana gudana ga kowane yanki a kowane yanayi. Sabo yana bisa kowane
  sashe na `## `, unit `run-translation.mjs` yana yin hash; dogon sashe (kundin ƙofofin wannan fayil
  ya kai kusan rabinsa) yana nufin cewa duk wani gyara a cikinsa zai sa waɗannan madubai su tsufa,
  kuma tabbatarwarsu a yanayin PR za ta tsallake su har zuwa motsi na gaba. Anchor da tushen
  Turanci ba ya ƙara ƙunsar sa yana komawa ga kwatancin fayil gaba ɗaya.
- `i18n translation drift` — shawara ce a kan PRs, mai tsauri a kan push, da dare da lokacin yanke
  sakin sigar, don kada madubi da ya tsufa ya shiga sakin sigar.

`scripts/i18n/sync-llm-mirrors.mjs` (wanda kuma ake fitarwa a matsayin `syncLlmMirrors()`, tare da
`--dry-run`) yana sake rubuta madubin `llm.txt` a cikin PR da ya canza tushensu. Sabunta sakin sigar,
motsin fassara da jadawalin `i18n-mirror-refresh.yml` su ma suna gudanar da shi. Sabuntawar da aka
jadawalta tana gano karkacewar da aka gada ta hanyar dry run sannan ta daidaita kwafen kafin
`check:docs-all`.

SVG goma sha biyu na README da ke ƙarƙashin `docs/diagrams/` ana samar da su (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` yana sake samar da dukkaninsu). Kowanne yana da gwajin unit na
kwatanta bytes (`tests/unit/docs/readme-*-svg.test.ts`, aiki `test-unit`) wanda ke faduwa idan fayil
da aka miƙa ya tsufa a yanayin release; a cikin PR, `check:generated-artifacts` yana hukunta SVG da
PR ya gyara, yayin da karkacewar tushe ake bari ga sabunta sakin sigar (duba [Fayilolin da aka samar da tushen da aka samu da aka rubuta lokacin sakin sigar](#generated-files-and-derived-baselines-written-at-release)) — kuma `check:docs-counts` yana karanta
lambobin canonical daga nodes ɗin `<text>` ɗinsu — shi ya sa matakin zayyana yake riƙe kowace
kirtani da aka zayyana a cikin fayil a matsayin `<text>` marar gani. Binciken lambobin canonical na
SVG yana karanta fayilolin da aka jera a cikin `SVG_DIAGRAM_FILES`
(`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, da `public/images/tier-flow-dark.svg` da `tier-flow-light.svg`; ikirarin
free-forever, catalog-entry, recurring-pool da scoring-factors su ma suna karanta
`promise-pillars.svg`, `free-tier-budget.svg` da `strategies-grid.svg`. Lambobin da waɗannan
masu samarwa ke zana (jimillar providers, kayan aikin MCP, dabarun routing, providers na free-forever, …)
suna fitowa daga hoton gaskiya `docs/reference/derived-facts.json` ta `scripts/docs/readmeFacts.mjs`,
ba daga literals ba, don haka sake samar da zane a kowane reshe yana sake samar da fayil ɗin da aka
miƙa. `free-tier-budget.svg` yana zana layukansa daga wannan hoton (`code.freeTierBudget`, taƙaitaccen
catalog da facts probe ya rubuta), don haka canjin `FREE_MODEL_BUDGETS` zai isa katin a sabuntawa
na gaba maimakon ya sa CI ya yi ja.

### Ƙimomin da aka samu: yanayin ƙofa na `pr` da `release`

PR na fasali ba ya taɓa rubuta ƙimar da ta dogara da yanayin tushensa: ƙididdigar provider,
migration, kayan aikin MCP da dabaru, lambobin SVG na README, da hoton facts. Mataki ɗaya yana
sake ƙididdige dukkaninsu, `npm run release:refresh-derived`, wanda sakin sigar da PR ɗin sabunta
derived na dare ke gudanarwa. Saboda haka **tsakanin sakin sigogi tushe yana bayan lambar da ke
aiki da gangan**, kuma ƙofa ko gwaji da ya kwatanta itacen da lambar da ke aiki zai yi ja a kowane
PR bayan wani ɗan’uwa ya ƙara provider. Don haka ƙofofin da ke hukunta ƙimomin derived suna gudana
a ɗaya daga cikin yanayi biyu, waɗanda `scripts/check/lib/gateMode.mjs` ke warwarewa (na farko da ya dace):

1. `--mode=pr|release` a layin umarni;
2. mabambanta `OMNIROUTE_GATE_MODE` (`pr` ko `release`);
3. ta atomatik, daga taron GitHub Actions: `pull_request` wanda `head` ɗinsa ba `release/v*` ba ne,
   `merge_group`, ko tura canje-canje zuwa `omni-queue/**` → `pr`; duk sauran abubuwa (push, jadawali,
   dispatch, PR ɗin sakin `release/v* → main`, duk wani gudu na cikin gida) → `release`.

Abin da `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ke gaza a kowane yanayi:

| Yanayi    | Yana gazawa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Yana buƙatar bayanan kai tsaye |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `release` | Kowane bincike, daidaito tsantsa da bayanan da aka tattara daga bishiyar (halin da ƙofar ta kasance tana da shi koyaushe): ƙidaya, sigar, ƙaramar matakin coverage ko lambar SVG da ta tsufa ƙauracewa STRICT ce                                                                                                                                                                                                                                                                                | Eh                             |
| `pr`      | Abin da canjin ya yi kawai, an kwatanta shi da tushen PR ta amfani da masu cire iƙirari iri ɗaya: (1) ƙimar da ake sarrafawa wadda ba ta wanzu a tushen don wannan bincike da fayil ba ("PR ya gyara lambar da ake sarrafawa — mayar da layin zuwa rubutun tushen"); (2) iƙirarin da ake buƙata wanda tushen ya ƙunsa amma `head` ya rasa. Ƙa'idodin abun ciki waɗanda ba sa buƙatar bayanai suna gudana kamar a yanayin release; an jera binciken da ya keɓanta ga release kuma an tsallake su | A'a                            |

Fayilolin umarnin wakili ba su ƙunshi wata ƙidaya da aka samo ba: `AGENTS.md`, `llm.txt` (da
kwafinsa na `docs/i18n/*/llm.txt`), cokali na bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` da kowane `skills/*/SKILL.md` suna nuna tushen (misali
`ROUTING_STRATEGY_VALUES` a cikin `src/shared/constants/routingStrategies.ts`) da kuma `npm run facts`.
Ƙa'idar "Babu ƙidayoyin da aka samo (fayil ɗin umarnin wakili …)" tana kasa idan ta sami ƙidaya a can
(masu samarwa, ƙaura, kayan aikin MCP da scopes, dabarun routing, abubuwan scoring, fakitin yanayi)
a duka yanayoyin, don haka sabuntawar release ba za ta sake rubuta fayil ɗin umarni ba.

A yanayin `pr`, rassan marubuta na iya gyara ƙimomin da ake sarrafawa: `chore/derived-*` (PR ɗin
sabuntawar dare), `release/v*`, da raƙuman fassara `docs/i18n-*` da `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Ba a sake tantance batches na layi (`merge_group`, zayyana na
Mergify, `omni-queue/**`) ba: suna tara PRs waɗanda ƙofar ta riga ta tantance ɗaya bayan ɗaya.

Lambobin fita: `0` babu matsala · `1` ƙauracewa STRICT (ko ƙauracewa mai laushi tare da `--strict`) ko
keta ƙimar da ake sarrafawa · `2` matsalar ababen more rayuwa — ba a iya tattara bayanan lambar ba
(probe ɗin tsx ya gaza ko ya ƙare lokaci; lokacin ƙarewa shi ne `OMNIROUTE_FACTS_TIMEOUT_MS`, tsoho
600000 ms) ko, a CI, ba a iya warware tushen bambancin PR ba. Fita da lamba 2 ba ta taɓa zama
bambancin takardu ba: sake gudanar da aikin ko gyara muhallin.

Inda kowane yanayi ke gudana:

| Inda                                                                                                           | Yanayi                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` aikin `docs-sync-strict`, mataki "Docs accuracy" na `quality.yml`                        | `pr` (na atomatik); aikin yana ba da tushen a matsayin `BASE_SHA` kuma yana fitar da shi da `fetch-depth: 2`                                                                                                                |
| `merge_group`, ’yan takarar `omni-queue/**`, cikakken jerin ƙofofin jirgin haɗewar                             | `pr`                                                                                                                                                                                                                        |
| Release PR (`release/v* → main`), turawa, gudanarwar da aka tsara da ta hannu                                  | `release`                                                                                                                                                                                                                   |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                   | Abubuwan HARD suna gudana da `OMNIROUTE_GATE_MODE=pr` ("shin tushen ne ya lalace?"); abin DRIFT `derived-refresh` yana gudana da `npm run release:refresh-derived -- --check` (ra'ayi mai tsauri, ba ya taɓa buɗe base-red) |
| Release (`/generate-release` matakai 0a da 1; haɗin skill wani canji ne dabam da mai shi ya amince da shi)     | `npm run release:refresh-derived` yana rubuta fayilolin da aka samo; binciken release PR ɗin kansa yana gudana a yanayin `release`                                                                                          |
| `nightly-derived-refresh.yml` (kowace rana, mafi girman `release/vX.Y.Z`, ana tsallakewa yayin release-freeze) | `npm run release:refresh-derived -- --profile=nightly`; idan aka samu bambanci yana barin PR ƊAYA a buɗe daga `chore/derived-refresh`; ba ya haɗawa                                                                         |

Umarnin da ke bayan wannan:

- `npm run facts` yana buga kowanne adadi da aka samo a matsayin JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` yana buga ƙima ɗaya, `--snapshot` yana karanta snapshot ɗin da aka tabbatar maimakon bishiyar aiki.
  Yana fita da 2 idan ba a iya tattara bayanan ba.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) yana sake ƙididdige fayilolin da aka samo gaba ɗaya, cikin wannan tsari (ID ɗin matakai na `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (ana aiwatar da tsarin sake rubutawa na ƙofar ƙididdiga ga takardun, sannan a ɗauke shi zuwa madubin `docs/i18n/`), `readme-diagrams`,
  `skills` (`SKILL.md` da aka samar), `e2e-timings` (ana tsallakewa har sai bishiyar ta samar da `syncE2eTimings`), `ui-keys` (yana cire maɓallan da
  `en.json` ya jefar, kuma tare da `--rewritten-since=<ref>` — tsoho `origin/main` — yana sake saka ƙimomin Turanci da aka sake rubutawa tun
  release na ƙarshe; ana fassara ƙimomin a cikin wannan gudu ta backend da aka tsara a muhalli ko a cikin `.env` (`OMNIROUTE_TRANSLATION_*`, waɗannan maɓallan kaɗai ake karantawa) ko ta injin Google. Idan babu backend ba ya taɓa rubuta alamomin `__MISSING__`: bayanin release yana kasa, nightly yana tsallake maɓallan, kuma `--allow-untranslated` yana rubuta su da gangan), `llm-mirrors` da `verify-generated` (bayan rubutu, `check:generated-artifacts`
  da `check:agent-skills-sync` a yanayin release dole su wuce; ana tsallake su a `--check` da kuma lokacin da `--only`
  ya bar su a waje; gazawa fita ce ta 2). Matakin
  `changelog` zaɓi ne (`--with-changelog`, bayanin release kaɗai). `--profile=nightly`
  ba ya taɓa iƙirarin sigar. Tare da `-- --check` ba ya rubuta komai kuma yana fita da 1 idan wani fayil zai
  canza ko wata ƙima da ake sarrafawa na buƙatar gyaran hannu (yana jera duka biyun); yana fita da 2 idan
  gazawar kayan aikin ta faru. `--json` yana buga sakamakon a matsayin JSON. Matakin `docker-pulls` yana tara
  adadin jan fayil na `diegosouzapw/omniroute` da `cheaperinference/omniroute` a Docker Hub kuma yana rubuta
  badge ɗin da aka tsara zuwa `docs/badges/docker-pulls.json`. Ana tsallake matakin a `--check`, kuma
  sabuntawar tana ci gaba da duk wani fayil ɗin badge da ya riga ya kasance idan buƙatar Docker Hub ta kasa.
- `docs/reference/derived-facts.json` shi ne snapshot na bayanan da sabuntawa na ƙarshe ya yi amfani da su. Sabuntawa kaɗai ne ke rubuta shi. Masu samar da SVG na README suna karanta shi, kuma gwaje-gwajen unit na lokacin PR suna kwatanta
  takardun da aka tabbatar da fayilolin da aka samar da shi — ba da lambar aiki kai tsaye ba. Kwatancin aiki kai tsaye guda ɗaya na rukunin shi ne "sabuntawar release tana rufe zagayen" a
  `tests/unit/check-docs-counts-sync.test.ts`: tare da bayanan aiki kai tsaye, tsarin sake rubutawa na sabuntawar da aka yi amfani da shi a ƙwaƙwalwa ba ya barin wani STRICT drift da bai bayar da rahoto ba, kuma sake tsara shirin ba ya canza komai.

Don maimaitawa a kwamfutarka (gudun gida yana tsoho zuwa `release`):

```bash
npm run check:docs-counts                                       # release: tsauri, bayanan aiki kai tsaye
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # abin da ake yi wa feature PR hukunci a kansa
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # abin da release zai sake rubutawa
```

Idan babu tushen da za a warware (babu `BASE_SHA`/`BASE_REF`, babu na gida `origin/release/v<version>`) gudun
`pr` na gida yana buga gargaɗi kuma yana tsallake bambancin maimakon ya kasa.

### Aiki: `i18n-ui-coverage`

| Script                            | Tabbatar da                                                                                                                                                                                                   | Toshewa                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | Rufe maɓallan i18n na UI ya kai ≥ 65%                                                                                                                                                                         | Ee (duka hanyoyin)      |
| `check:ui-icu`                    | Kowane saƙo na kowane kundin UI yana haɗuwa da `IntlMessageFormat`                                                                                                                                            | Ee (duka hanyoyin)      |
| `check-ui-value-drift` (inline)   | Sake rubuta Turanci **ƙima** ba ya barin wata tsohuwar fassara a baya                                                                                                                                         | Ee (yanayin saki kawai) |
| `check-new-key-coverage` (inline) | Ana fassara sabuwar maɓallin Turanci **a sabuwar** a kowane yare — ana ƙin alamar `__MISSING__:`                                                                                                              | Ee (yanayin saki kawai) |
| `check-key-completeness` (inline) | Kowane kundin UI (da, tare da `--catalog=cli`, kowane kundin CLI) yana ɗauke da ainihin saitin maɓallan `en.json`; a yanayin `pr`, kowane kundin da PR ta canza ana kwatanta shi da kansa a tushen haɗawa     | Ee (duka hanyoyin)      |
| `check-translation-ratio`         | Matsakaicin fassara ta gaske ga kowane yare (mai kama da Turanci / mai ɗauke da alamar wuri / wanda ya ɓace a wajen jerin izini) bai kamata ya wuce `config/quality/i18n-translation-baseline.json` + rata ba | Ee (yanayin saki kawai) |

Yana buƙatar `fetch-depth: 0` — ƙofar value-drift tana kwatanta `en.json` da tushen haɗawa.

**Hanyoyi biyu (tun daga 2026-11-13).** PR na fasali yana ƙara ko sake rubuta maɓallai a cikin `en.json` (da
`bin/cli/locales/en.json`) kuma ba ya taɓa wani yare; `check:pr-derived-paths` (a cikin aikin
`pr-test-policy`, iyali `config/quality/derived-paths/translation.json`) yana gaza PR na fasali da
ya yi haka. Ana kammala sauran yarukan sau ɗaya a kowane saki ta `release:refresh-derived`, wanda ke kiran
`syncUiKeys()` a cikin `scripts/i18n/sync-ui-keys.mjs` (ƙara maɓallan da suka ɓace, cire waɗanda aka
sauke, yi wa fassarar Turancin da aka sake rubutawa alama da `rewrittenSinceRef`, sannan a fassara), ko
ta hanyar igiyar fassara. Ƙofofin suna karanta yanayin daga `scripts/check/lib/gateMode.mjs`: a
yanayin `pr` (PR na fasali, `merge_group`, `omni-queue/**`) ƙofofin yanayin saki da ke sama suna buga
`SKIP reason=pr-mode` kuma su fita da lambar 0; a yanayin `release` (PR na saki, turawa zuwa `main`,
`workflow_dispatch`, gudanarwa na gida) suna da tsauri kamar da, kuma a kan PR na saki masu bambance-bambancen
suna samun `BASE_REF=origin/main`, don haka su tantance kowace maɓalli da zagayen ya ƙara ko ya sake rubutawa.
Duba hukuncin PR na fasali a gida ta amfani da `--mode=pr`.

PR da har yanzu yake canza kundin yaruka a yanayin `pr` (igiyar fassara, sabunta saki, gyaran
fassara-kawai) ba a tsallake shi: `check-key-completeness` yana tantance kowane kundin da ya canza
a kan kundin ɗin nan a tushen haɗawa (`scripts/i18n/lib/touched-catalogs.mjs`) kuma yana gaza idan
kundin ya rasa wata maɓalli, `en.json` bai ƙunshi wata maɓalli ba, an mayar da fassara ta gaske zuwa
alamar `__MISSING__:` ko zuwa rubutun Turanci, ko wata ƙima ba ta ƙara haɗa alamomin wuri/tags na
kirtaniyar Turanci da PR ba ta taɓa ba. Kundin da aka ƙara a cikin PR dole ne ya ɗauki cikakken
saitin maɓallan `en.json`. Wannan yana rufe, ga kundin da PR ta taɓa, abin da ƙofofin
ratio da CLI-parity za su gani.

Gwaje-gwajen unit na daidaiton yaruka (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) suna bin hanyoyin nan ta `tests/_helpers/localeParityMode.ts`: a
yanayin `pr` suna tsallake tabbacin daidaiton maɓallai kuma su bar wa sabuntawar saki daidaiton
alamomin wuri na maɓallan da Turancinsu ya canza tun tushen haɗawa (duk maɓallai idan checkout
mai zurfi kaɗan na aikin gwajin unit ba zai iya karanta shi ba). Wannan mataimaki shi ne **kawai**
tsallake mai dogaro da yanayi da aka amince da shi:
`check:test-masking` yana ƙirga `.skip(` da `{ skip: true }` amma ba ya ƙirga
`{ skip: "<reason>" }` da yake mayarwa, don haka `tests/unit/locale-parity-mode.test.ts` yana
kulle jerin gwaje-gwajen da aka yarda su yi amfani da shi — ƙara wani sabon gwaji gyara ne da ake
duba cikin wannan jerin.

#### `check-ui-value-drift` — ƙofar tsohuwar fassara

Yana gano koma-bayan i18n guda ɗaya da sauran ƙofofi ba za su iya gani ta tsarin ba: an sake rubuta
ƙimar Turanci, amma fassarorin da aka samo daga _tsohon_ Turancin sun tsaya a baya, don haka
masu amfani da waɗanda ba Turanci ba su ci gaba da karanta rubutu mai gamsarwa amma yanzu ba daidai ba.

An fitar da wannan a zahiri. An sake rubuta `oauthModal.googleOAuthWarning` lokacin da mataimakin
shiga na Antigravity ya shigo (#5203); **yaruka 39 cikin 43** sun ci gaba da gaya wa masu aiki su
“kwafi cikakkiyar URL sannan su manna ta a ƙasa” — tsarin da ba zai iya kammalawa ga wannan mai
bayarwa ba. Ba a lura da hakan ba sai #8463 saboda:

- `sync-ui-keys` yana cike maɓallan da **ba su nan** ne kawai, ba waɗanda suka **tsufa** ba;
- `check-ui-keys-coverage` yana ƙirga _kasancewar_ maɓalli, don haka tsohuwar fassara tana samun maki kamar an rufe ta;
- `check-translation-drift` yana bin madubin takardun `docs/i18n/<locale>/**.md` —
  ba ya taɓa karanta `src/i18n/messages/*.json`. Yana gudana a cikin aikin `docs-sync-strict`: mai ba da shawara a PR,
  mai tsauri a turawa da gudanarwar dare; igiyar fassara tana sabunta madubai, ba PR na fasali ba.

**Mai sane da bambanci, ba tare da dogaro da baseline ba.** Yana kwatanta `en.json` da ke merge base da bishiyar aiki; ga kowace maɓalli da darajar Turancinsa ta canza, duk locale da har yanzu ke riƙe da fassarar da ba a taɓa ta ba ta tsufa. Wannan da gangan yake **daskarar da bashin da ya riga ya kasance** — bambanci ba zai iya bayyana daga wane tsohon Turanci fassarar da ta daɗe ta samo asali ba, don haka ƙofar tantancewa tana hukunta abin da canjin yanzu kawai ya taɓa. Madadin haka (baseline mai hash na kowace maɓalli) zai kashe kusan fayil ɗin da aka samar mai girman ~600 KB, sau 3 girman baseline mafi girma da yake akwai, kuma zai yi canji a kowane PR na i18n.

Hanyoyi biyu na cika wannan:

1. sabunta fassarorin da abin ya shafa, ko
2. sa su zama `__MISSING__:<new english>` — runtime zai ba da Turancin da aka gyara (`src/i18n/request.ts::deepMergeFallback`, #7258), kuma maɓallin zai shiga jerin jiran fassara.

Idan **ma'anar** kirtani ta canza, an fi so a **sake sanya wa maɓallin suna**: sabon maɓalli ba zai iya gādon tsohuwar fassara ba. Wannan shi ne tsarin da #8463 ya yi amfani da shi.

```bash
npm run i18n:check-value-drift          # tsauri (abin da CI ke gudanarwa)
npm run i18n:check-value-drift:warn     # bayar da rahoto kawai
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Yana fita da 0 tare da `SKIP reason=base-unresolved` idan ba a iya karanta kundin bayanan tushe ba (shallow clone ba tare da base ref ba), daidai da `check-openapi-breaking`. Yanayin release kawai: PR na fasali yana sake rubuta Turancin sannan ya tsaya a nan; sabunta release yana yi wa fassarar da ya bari alama (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, `findStaleTranslations` iri ɗaya).

### Aiki: `i18n`

Cikakkiyar matrix ta tantancewar i18n (aiki ɗaya ga kowane locale). Aikin gaba ɗaya na ba da shawara ne.

| Rubutu                          | Yana tantancewa                | Toshewa                                                                |
| ------------------------------- | ------------------------------ | ---------------------------------------------------------------------- |
| `validate_translation.py quick` | Cikar fassara ga kowane locale | **Na ba da shawara** (`continue-on-error: true` a kan aikin gaba ɗaya) |

### Aiki: `pr-test-policy`

Yana gudana ne a kan pull request kawai.

| Rubutu                 | Yana tantancewa                                                                                                                                         | Toshewa |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PRs da suka canza lambar samarwa a cikin `src/`, `open-sse/`, `electron/`, ko `bin/` dole ne su ƙunshi ko su sabunta gwaje-gwaje (Ƙa'ida Mai Tsauri #8) | Eh      |
| `check:test-masking`   | Fayilolin gwaji da aka canza ba sa rage jimillar adadin assert ko ƙara tautology na `assert.ok(true)`                                                   | Eh      |
| `check:pr-evidence`    | Jikin PR yana kawo shaidar gwaji/VPS kan canjin (yana aiwatar da Ƙa'ida Mai Tsauri #18 ta hanyar bincika rubutun PR — yana da rauni, duba Backlog)      | Eh      |

### Aiki: `test-vitest`

Yana gudana bayan `build`. Rashin nasara yana hana merge.

| Rukunin gwaji    | Yana tantancewa                                                      | Toshewa                                                                                                                           |
| ---------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Sabar MCP (kayan aiki 110), autoCombo, cache — mai gudanar da vitest | Eh                                                                                                                                |
| `test:vitest:ui` | Gwaje-gwajen ɓangarorin UI — mai gudanar da vitest                   | **Yana toshewa** — an ware gazawar da ta riga ta kasance a sarari a cikin `vitest.config.ts`; sabbin gazawa suna sa aikin ya gaza |

### Aiki: `test-doc-pinned`

Yana gudana a kan pull request da ba shi da lamba da ke canza takardu ko kundin saƙonni
(`code != 'true'` da `docs == 'true'` ko `i18n == 'true'`). Yana hana merge idan ya gaza
(sharadin shigarwa `pr-without-code`, wanda ya yi daidai da `if` na aikin).

Irin wannan PR yana tsallake ayyukan unit, Vitest da integration, amma wasu gwaje-gwaje suna karanta takarda ko
kundin bayanai a matsayin fayil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Har zuwa 2026-11-28, suna gudana ne kawai a cikin batch na omni-queue, inda
PR na docs da ya karya ɗaya daga cikinsu zai sa batch ɗin gaba ɗaya ya nuna ja.

| Rubutu                                        | Abin da yake yi                                                                                                                                                     |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Yana jera fayilolin gwaji da aka bi diddigi waɗanda suka ambaci takarda ko kundin bayanai da aka canza, ko kundin adireshi da ke ƙunshe da shi                      |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Yana gudanar da wannan jeri tare da umarnin `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` da `test:vitest:ui`, waɗanda aka karanta daga `package.json` |

Ana karanta fayilolin da aka canza daga merge commit na pull request, wato parent na farko a kan merge
(`git diff --name-only --no-renames HEAD^1 HEAD`): abin da PR ya canza a saman tip na tushe,
tare da hanyoyin biyu na rename. Aikin ba ya sanya wa wani event SHA suna kuma ba ya fetch komai, kuma yana gaza
idan checkout ɗin ba merge ne mai parents biyu ba.

Gwaji yana ambaton fayil ta hanyar literal na hanya, ta import (na dangi, ko ta laƙabban `@/` da
`@omniroute/open-sse/`), ko ta template mai interpolation, inda kundin adireshi na tsaye yake ƙidaya (`docs/i18n/${locale}/...` yana
nufin `docs/i18n`). Ana bin mataki ɗaya na helpers: module da ba na gwaji ba a ƙarƙashin `tests/` ko `scripts/` wanda
ya ambaci fayil ɗin da aka canza yana ɗaure kowane gwajin da ya import ɗinsa ko ya ambaci hanyarsa. Zaɓin yana karkata
zuwa gudanar da gwaji. Fayil ɗin da babu wani rukunin wannan aikin da ya tattara shi (e2e spec, ko gwajin ƙaramin kunshin)
ana jera shi a taƙaicen aikin kuma ba a gudanar da shi.

Zaɓi mara komai yana ƙare aikin kafin a yi kowane girkawa. Idan akwai lamba a cikin diff, aikin yana tsallake: ayyukan
unit, Vitest da haɗewa suna gudanar da kowane gwaji.

Abin da zaɓin har yanzu ba zai iya gani ba, saboda haka har yanzu ana gudanar da shi ne kawai a cikin batch:

- takardar da aka isa gare ta ta hanyar modules masu taimako biyu ko fiye (mai taimakon mai taimako);
- takardar da wani script da gwajin ya ƙaddamar ya karanta ba tare da ambaton hanyar script ɗin a matsayin literal ba,
  ko kuma module da ke ƙarƙashin `src/` ko `open-sse/` wanda gwajin ya shigo da shi.

### Ayyukan Nightly (wanda aka tsara, na ba da shawara)

Waɗannan suna gudana bisa jadawalin cron (da kuma `workflow_dispatch`), ba sa gudana a kan PRs. Dukkansu na ba da shawara ne.

| Workflow               | Yana inganta                                                                                                                                                                       | Blocking             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `nightly-property`     | gwaje-gwajen property na fast-check tare da seed na bazuwar + adadin gudanarwa mai yawa                                                                                            | **Na ba da shawara** |
| `nightly-resilience`   | ƙofar haɓakar heap, allurar kurakuran chaos, da ɗaukar kaya/soak na k6                                                                                                             | **Na ba da shawara** |
| `nightly-llm-security` | kariyar allurar promptfoo (yanayin block) + probes na garak (ana tsallakewa ba tare da sirrin provider ba)                                                                         | **Na ba da shawara** |
| `nightly-schemathesis` | fuzzing na kwangilar OpenAPI (schemathesis) a kan OmniRoute mai gudana ta amfani da `docs/openapi.yaml` — yana fallasa take dokokin spec / 500s da ba a kula da su ba (Fase 8 B.4) | **Na ba da shawara** |
| `nightly-mutation`     | makin gwajin mutation na Stryker a kan layin unit mai sauri — mutant ɗin da suka tsira suna fallasa asserts marasa ƙarfi                                                           | **Na ba da shawara** |
| `nightly-compat`       | matrix na dacewar injin Node a cikin kewayon `engines.node` da ake tallafawa                                                                                                       | **Na ba da shawara** |

Ana yin rikodin ma’aunai na asali na aiki (heap, TTFB, lokacin ginawa), ba a sanya su a matsayin sharaɗin wucewa ba: duba [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Matsayin saurin gudu (2026-08-30 → v4.0 LTS): kowane tushe an sassauta shi da kashi 20%

Shawarar mai shi (2026-08-30): har zuwa modularization v4.0, saurin jigilar kaya yana da mahimmanci fiye da riƙe layin bashi. Kowanne** lamba** An sassauta tushen ratchet da kashi 20 cikin ɗari a cikin fasfo ɗaya da za a iya tantancewa, kuma an ayyana matakin a cikin `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Me ya canza                                                                                                                                                                                             | Ina                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — ƙananan-ne-mafi kyawun ƙirga × 1.2, mafi girma-shi-mafi kyaun kaso ÷ 1.2 (shafin bene 60 da aka ajiye, `eslintErrors` ya tsaya 0, `eslintWarnings` 0 → 20% na ƙididdige daskararre) | `quality-baseline.json` ( jerin bayanan `_relax_velocity_2026_08_30` kowane kafin → bayan)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                        | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kowane `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                   | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code yana ƙidaya × 1.2                                                                                                                                                                | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                     | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ta zama nasiha yayin da `_policy.requireTighten === false`                                                                                                                          | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` na dare yana tsayawa (zai bankado raguwar da aka auna kuma ya gyara dakin kai)                                                                                                   | `.github/workflows/nightly-release-green.yml`                                                          |

Masu ba da izini (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …).** ba** kasafin kudi kuma ba a taɓa su ba. Ƙofofin manufofin Pass/fail (asiri, dokokin SQL, kwangilar docs/env, i18n daidaito, gwaje-gwaje naúrar) ba su canzawa — gwajin ja har yanzu gwajin ja ne.

**Kayan aiki**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — hutun harbi daya (`scripts/quality/relax-baselines.mjs`); ya ƙi gudu sau biyu tare da rubutu iri ɗaya.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — yana auna kowace kofa na lamba kamar yadda CI yake yi kuma yana buga sauran ɗakin kwana a kowace kofa (`scripts/quality/baseline-headroom.mjs`). Aikin `baseline-headroom` na dare yana buga tebur a cikin taƙaitaccen tafiyar tafiyar aiki kuma yana loda rahoton JSON/Markdown ɗinsa azaman `baseline-headroom-<run_id>`, wanda aka riƙe har tsawon kwanaki 90. Gargadi da layuka masu mahimmanci suna gano ƙofofin cikin kashi 10% na hular su ko kuma sun riga sun wuce ta. Yi bitar waɗannan rahotanni a matsayin gargaɗin farko na kasafin kuɗi da ake cinyewa; duba bayanan `_rebaseline_*` na kofa mai laifi. Aikin baya ƙirƙira ko sabunta batun dindindin; #12149 tana adana tarihin rahoton farko.

**Yanayin sabon-ladi (Tsaftace-as-You-Code) — tun 2026-08-30, PR -hanyar sauri kawai**

Akan abubuwan `pull_request` `quality.yml` yana wuce `--base-ref <PR base SHA>` zuwa `check:file-size`, `check:complexity-ratchets` da `check:dead-code`. Don `check:complexity-ratchets` da `check:dead-code` ƙofar tana kwatanta HEAD da tushen haɗakarwa** iyakance ga fayilolin da PR ya taɓa** (`scripts/check/newCodeMode.mjs`: haɗin ginin yana samuwa a cikin jefar `git worktree`, ESLint/knip gudu a can kuma akan HEAD, ƙididdiga na kowane fayil yana bambanta):

- **tarewa** — da PR ya ƙara cin zarafin cyclomatic/cognitive ko fitarwar da aka mutu a cikin fayilolin da ya canza (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` a cikin log);
- **shawara** — jimlar duniya vs. tushen daskararre. Gado ba ya jan PR mara laifi; drift ɗin yana sake daskarar da shi a sakin sulhu kuma yana kallo ta aikin headroom.

`check:file-size` yana amfani da tushe ref akan sharuɗɗansa (`scripts/check/check-file-size.mjs`, #8522): yana bincika kowane tushe da fayil ɗin gwajin da ke cikin bishiyar, yana karanta ƙididdigar kowane layi a gindin PR tare da `git show`, kuma ya kasa fayil kawai lokacin da ya girma ya wuce mafi girma na rufin tushe (`frozen` / `testFrozen`, ko `cap` / `testCap` ga fayil a waje da tushe.) Fayil wanda ya riga ya yawo akan tushe saboda haka baya jan PR mara laifi.

`check:boundary:ratchet` tana aiki da ƙa'ida ɗaya ga lambarsa ɗaya (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): akan abubuwan da suka faru PR duka biyun `quality.yml` fast-gates da `ci.yml` lint job sun wuce PR tushe SHA, ƙaddamar da tushe ana auna shi daga `git archive` fitarwa, kuma PR ya gaza ne kawai lokacin da ƙididdige gefen `open-sse → src` ɗinsa ya wuce mafi girma na `metrics.boundaryOpenSseToSrc` da ƙidaya akan tushe. An ba da rahoton ƙwanƙwasa tushe sama da rufin (`base drift herdado`) amma ba zai taɓa jan PR mara laifi ba; tura → main yana kiyaye rufin kwata-kwata, sai wani gindin da ba SHA warware ba ya fado masa da gargadi. A kan gazawar dangi, ƙofar ta jera har zuwa gefuna shigo da guda goma waɗanda ba su nan daga tushe a matsayin `[boundary] new edge: <from> → <to>` kafin yanke hukunci kuma ya ba da rahoton nawa aka bari. A cikin Ayyukan GitHub, kowane gefen da aka jera shima yana samar da bayanin kuskure, wanda ke da alaƙa da shigo da fayil ɗin lokacin da hanyarsa ta yi daidai da iyakar nunin haruffa 200 kuma ba ta ƙunshi alamar umarni-zurfin aiki na gado `##[` ba.

Dan takara a jerin gwano (turawa zuwa `omni-queue/**`, duba [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) yana samun magani iri ɗaya kamar buƙatun ja: duka ayyukan aiki sun wuce tushen ɗan takara (`needs.changes.outputs.candidateBase`) kamar `--base-ref`, kuma `check:ts7-diagnostics-ratchet` yana adawa da shi shima. Ga sababbin kofofin guda biyu, tushen kwatanta shine SHA da kanta, ba iyaye na farko na babban haɗakarwa ba, don haka duk wani buƙatun ja na tsari ana yanke hukunci.

`workflow_dispatch` yana gudana, share kore-kore da aikin ɗakin kwana na dare ba su da tushe PR kuma suna kiyaye cikakkiyar kwatancen (duniya). Rufewa, kwafi da nau'in ɗaukar hoto suna kasancewa a duniya a yanzu (kayan aikinsu ba sa samar da bambancin kowane fayil da rahusa) ƴan takarar — don jiyya iri ɗaya.

**Rufe lokaci a v4.0 (LTS = mai ƙarfi fiye da da, ba "komawa zuwa al'ada ba")**

1. A kan tsattsauran tip `release/v4.0.0` : `npm run quality:headroom --json` don rikodin, sannan `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, kowane ƙofa ta bugu `--update` — kowane tushe yana faɗuwa zuwa ƙimar da aka auna.
2. Share `_policy` daga `quality-baseline.json` (sake makamai `--require-tighten` da bankin dare), mayar da `THRESHOLD = 36` (ko mafi girma) a cikin `check-openapi-coverage.mjs`.
3. Ƙarfafa fiye da ƙididdigewa inda aka biya kuɗin daidaitawa: girman fayil ɗin `cap` baya zuwa 1000 (ko 800), shimfidar benaye + 5, fitar da matattu 0 don fakitin da aka daidaita.

## Ratchet Baseline (`quality-baseline.json`)

Injin ratchet (`scripts/quality/check-quality-ratchet.mjs`) yana karanta `quality-baseline.json`
kuma yana kwatanta shi da sabon `quality-metrics.json` da aka tattara. Duk wani ma'auni da ya koma baya
fiye da epsilon ɗinsa yana sa ginin ya fadi. A cikin `ci.yml`, injin yana aiki sau biyu, a kan rabe-raben
baseline marasa haɗuwa: `--only coverage.` a cikin `test-coverage` da `--except coverage.` a cikin
`quality-gate` (duba
[The coverage ratchet runs in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Ma'aunan da ake bibiyarsu a yanzu:

| Ma'auni               | Hanya  | Ma'ana                                       |
| --------------------- | ------ | -------------------------------------------- |
| `eslintWarnings`      | `down` | Adadin gargadin ESLint bai kamata ya ƙaru ba |
| `coverage.statements` | `up`   | Coverage na statements bai kamata ya ragu ba |
| `coverage.lines`      | `up`   | Coverage na layuka bai kamata ya ragu ba     |
| `coverage.functions`  | `up`   | Coverage na functions bai kamata ya ragu ba  |
| `coverage.branches`   | `up`   | Coverage na branches bai kamata ya ragu ba   |

Don sabunta baseline bayan ingantawa ta gaske:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flag ɗin `--update` yana rubuta ƙimomin da aka auna a yanzu cikin `quality-baseline.json`.
Ajiye ingantawa aiki ne na fitar da siga/aikin dare, ba na PR na fasali ba: `--require-tighten`
(Fase 6A.5) yana sa ingantawar da ba a ajiye ba ta fadi ne kawai a yanayin fitar da siga (push, jadawali, PR ɗin fitar da siga,
da gudanarwar gida). A cikin PR na fasali (`pr` gate mode), yana nuna ingantawar a matsayin bayani kuma
ya wuce; koma baya yana faduwa a duka yanayin biyu. A lokacin matakin saurin isarwa, shawara ce kawai a ko'ina
(`_policy.requireTighten: false`). Duba
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: tsarin sabuntawa da kunnawa da hannu

**Iyakar aiki.** A kan pull request (`CODEQL_RATCHET_SCOPE: auto` a cikin `ci.yml` → `quality-gate` da
`quality.yml` → `lint-guard`), gate ɗin yana tantance abin da PR ɗin ya ƙara: faɗakarwar CodeQL da ke
buɗe daga binciken PR ɗin kansa (`refs/pull/N/head`, a commit ɗin ƙarshe), waɗanda lambar faɗakarwarsu ba ta buɗe a reshen
tushe ba. Yana faduwa ne kawai lokacin da PR ɗin ya ƙara aƙalla faɗakarwa guda ɗaya kuma adadin tushe tare da
waɗanda aka ƙara ya wuce `metrics.codeqlAlerts.value`. Yana jira har zuwa
`CODEQL_RATCHET_WAIT_SECONDS` (900 a duka workflows; `--wait` yana da fifiko a kansa), yana bincika kowane sakan 60,
don binciken head. Ana sake gwada kuskuren 5xx sau ɗaya. Idan babu bincike, ko kuma aka samu wani kuskuren API, yana
komawa zuwa iyakar fitar da siga da ke ƙasa kuma ya faɗi hakan a log. Lokacin da tushe ya riga ya wuce
iyakar, iyakar PR tana buga bayanin `::warning` ("release over the CodeQL ceiling: N > M")
a kan binciken PR ba tare da sa PR ɗin ya fadi ba. Za a iya maimaita hukuncin PR a gida da
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Inda iyakar fitar da siga ke hana ci gaba.** Iyakar fitar da siga tana ƙirga faɗakarwar da ke buɗe a reshen tsoho
a kan iyakar. Tana hana ci gaba ne kawai a push zuwa `main`: `ci.yml` da `quality.yml` suna aiki a push
kawai don `main` da `omni-queue/**`, matakin yana da `continue-on-error` a kan ɗan takarar omni-queue,
kuma Release-Green yana rubuta shi a matsayin abu na DRIFT, wanda ba ya taɓa buɗe base-red. Don haka kafin `main`,
fitar da siga da ta wuce iyaka ba ta hana komai: PR guda biyu da kowanne ya ƙara faɗakarwa guda ɗaya a tushe mai 5
dukansu suna wucewa, kuma fitar da sigar ta kai 7 ba tare da jan alamar bincike ba, sai dai `::warning` a kan PR na gaba.
Zaɓin `validate-release-green.mjs --codeql-hard` (a kashe ta tsohuwa; shawarar mai shi ce) yana mai da adadin da aka auna
wanda ya wuce iyaka ya zama HARD, ta yadda zai buɗe batun base-red da ke riƙe merges. Ma'aunin da aka tsallake yana zama
DRIFT. Kunna shi a cikin `nightly-release-green.yml` yana kuma buƙatar `security-events: read` da
`GH_TOKEN` a matakin tantancewar. Ba tare da su ba, ratchet yana tsallakewa kuma abin yana ba da rahoton "not
measured".

Iyakar fitar da siga tana karanta **yanayin repo, wanda ake sabuntawa bisa jadawali — ba ga kowane PR ba.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` yana bayar da
`state: configured`, `schedule: weekly`: binciken default-setup na GitHub ne, ba binciken kowane push ba.
Sakamakon haka: bayan PR da ya GYARA faɗakarwa ya yi merge, iyakar fitar da siga tana ci gaba da karanta
tsohon adadi mafi girma har sai binciken da aka tsara na gaba ya gudana. Ana tantance buɗaɗɗun PR a cikin
iyakar PR, don haka tsohon adadin fitar da siga ba ya sake sa su zama ja.

**Sabuntawa da hannu**: `gh workflow run codeql.yml --ref release/vX.Y.Z` yana sake gudanar da
binciken kuma ya sake wallafa faɗakarwa cikin 'yan mintuna. Karanta `.github/workflows/codeql.yml`
da farko — taken fayil ɗin yana bayyana cewa `workflow_dispatch`-only ne **saboda yana karo da
GitHub "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Mayar da triggers na `push`/`pull_request`/
`schedule` yana buƙatar **matakin mai shi da farko**: Settings → Code security →
CodeQL: Default → Advanced. Kada ka ƙara trigger na `schedule:` ba tare da wannan sauyin ba — zai
haifar da runs masu faduwa kawai.

**Ƙara tsaurin baseline bayan adadin ya ragu** — `node scripts/check/check-codeql-ratchet.mjs
--update` yana rubuta sabon adadin da aka auna cikin `quality-baseline.json` →
`metrics.codeqlAlerts.value`, don ratchet ɗin kada ya yarda a ɓoye da koma baya zuwa tsohuwar iyaka.
Misalin aiki (2026-09-02/03): PR #12502 ya gyara faɗakarwa 7 na gaske
(13 → 6 da aka auna suna buɗe); PR #12530 ya ƙara tsaurin baseline ɗin da aka daskarar daga 11 → 6 don ya dace;
daga nan aka yi dismiss na 6 da suka rage tare da hujjar kowane faɗakarwa, har suka koma 0 da ke buɗe.

**Dismissals shawarar mai gudanarwa ce (Hard Rule #14)** — kada a taɓa yin dismiss na faɗakarwar CodeQL
ba tare da rubuta hujjar fasaha a cikin sharhin dismissal ba: `won't fix` don buƙatar ƙa'idar upstream,
`used in tests` don fixture na gwaji, `false positive` don sanitizer da CodeQL ba zai iya gani ba
(misali na baya: `docs/security/ERROR_SANITIZATION.md`).

---

## Manufar Maimaita Gwaji (WS5.4, v3.8.49)

Maimaitawa tana kan kowane mai gudanarwa, ba maimaitawa ta gama-gari ba — maimaitawa ta gama-gari tana mayar da ainihin koma-baya
zuwa kurakuran lokaci-lokaci marasa ganuwa:

| Mai gudanarwa    | Manufa                                                                                                                                                                                 | Dalili                                                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` a CI kawai, tare da `trace: on-first-retry`                                                                                                                               | Lokacin mai bincike/yanar gizo ba ya da tabbas da gaske; duk wani maimaitawa tare da trace yana mayar da kuskuren lokaci-lokaci zuwa wani bayanin da za a iya gano dalilinsa |
| Vitest           | BABU maimaitawa ta duniya. Gwajin da aka tabbatar yana da kuskuren lokaci-lokaci yana samun maimaitawa ta musamman a kowane gwaji (a bayyane take a cikin diff, kuma ana duba ta a PR) | Yana kiyaye jerin gwaje-gwajen da aka ware a cikin ma'ajiyar lamba, ba a ɓoye ba                                                                                             |
| node:test (unit) | BABU maimaitawa, har abada                                                                                                                                                             | Gwajin unit mai kuskuren lokaci-lokaci matsala ce a cikin gwajin — gyara shi, kada a sake gudanar da shi kawai                                                               |

Manufofin SLO da ake nufi da zarar bayanan flake sun samu (WS5.2/5.3): ƙasa da <1% na kuskuren lokaci-lokaci a kowane gwaji
("ƙofar "gyara yanzu""), da ≥95% na nasarar wucewa a kowane pipeline. Ƙimomin tunani na masana'antu —
sake daidaita su bisa ma'auninmu na kanmu.

## Kaucewar Ratchet a Matakin Release (WS5.5, v3.8.49)

Lokacin da ratchet (girman fayil, sarƙaƙiya, gargadin eslint) ya koma baya a kan TSANTSAR tip na release
— wato, HAƊIN merges ne ya jawo koma-bayan, kuma babu wani PR guda da zai iya sake haifar da
koma-bayan a branch ɗinsa shi kaɗai — gyaran yana wuyan **release captain, sau ɗaya, a kan
release branch**: a fifita cirewa/refactor; a sake saita baseline ne kawai tare da rubutacciyar
shigar bayanin dalili. Kada a taɓa ɗora kaucewar haɗin kan PR na mai ba da gudummawa, kuma kada a taɓa
sake saita baseline ga kowane PR (hakan yana ɓoye ainihin koma-baya). Da farko a bambance: a sake haifar da
ja a kan tsantsar tip cikin probe worktree kafin a ɗauka cewa PR ɗinka ne ya jawo shi.

## Fayilolin da aka samar da su da ma’aunan tushe da aka samo (ana rubuta su a lokacin fitarwa)

Tsari na 2026-11-13 ("ana warware lambobi da rubutun da aka samo ne kawai a lokacin fitarwa"): PR na fasali yana
canza **tushen** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, kundin ƙwarewa,
kundin matakin kyauta, da sabon ƙayyadaddun e2e. Ba ya sake samar da fayilolin da aka ƙirƙira daga wannan tushen, kuma
ba ya adana wani ingantaccen sakamako da aka auna a cikin ma’aunin tushe. Ana sake rubuta waɗannan fayiloli sau ɗaya,
ta hanyar sabunta fitarwa (`release:refresh-derived`) ko kuma PR na sabuntawar dare. Kafin wannan, kowane PR na ’yan’uwa yana
ƙunshe da nasa kwafin da aka sake samar, wanda ke cin karo da haɗin gaba (2026-11-13: 30 daga cikin 321 buɗaɗɗun
PRs sun sake rubuta `PROVIDER_REFERENCE.md`, 26–28 sun sake rubuta zane-zanen README).

**Mai tsaron.** `check:pr-derived-paths` (aikin `pr-test-policy`) yana sa PR na fasali ya kasa idan ya taɓa
fayil na wani rukuni da ke cikin `config/quality/derived-paths/`:

| Rukuni      | Fayiloli                                                                                                                                                                                                                                                                     | Wanda ke sake rubutawa                                                                                                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; SVG goma sha biyu da aka samar na README; `skills/*/references/**`; fayilolin `SKILL.md` waɗanda ba su da toshe na musamman | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Masu rubutawa (`release/v*`, `chore/derived-*`, da `chore/bank-ratchet-*` don ma’aunan tushe) an keɓe su; haka kuma
PR ɗin da ke canza rukuni guda ɗaya kawai tare da fayilolin da ke tare da shi (don `generated`: rubutun samarwa, gwaje-gwajensu,
abubuwan shigar da agent-skill — `src/shared/constants/agentSkills.ts`, takardun `skills/**` da aka rubuta da hannu,
`docs/openapi.yaml` — da `changelog.d/**`), misali, canjin tsarin hero tare da SVG ɗinsa da aka sake samar, ko gyaran
skills wanda gwajinsa ke karanta fayilolin `SKILL.md` da aka sake samar. `SKILL.md` mai ɗauke da
toshe `<!-- skill:custom-start -->` da aka rubuta da hannu ba ya cikin rukunin: toshe na musamman ɗinsa yana nan
ana iya gyara shi kusa da fasali.

Haka kuma ba a tantance tsaftace marasa iyaka ta rukunan ba: PR na iya share `docs/i18n/<locale>/<doc>`
idan tushen haɗin yana da wannan madubin kuma `<doc>` ba ya wanzu a kan shugaban PR, kuma yana iya gyara
`.i18n-state.json` ne kawai don cire irin waɗannan takardu daga `sources`. Mai tsaron yana jera waɗannan fayiloli a ƙarƙashin
`orphan-cleanup`. Share madubin takardar da har yanzu take wanzu ya kasance keta doka: babu wani bututun aiki da ke bin wannan
yanayi, kuma madubin `llm.txt` da `CHANGELOG.md` suna da nasu masu rubutawa.

**Binciken, bisa ga yanayin kofa** (`scripts/check/lib/gateMode.mjs`; mataimaki
`scripts/check/lib/derivedArtifactScope.mjs`):

| Dubawa                                                                                 | `release` (turawa, jadawali, PR na saki, na gida)                                | `pr` (PR na fasali, rukunin layi)                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                              | kowane skill dole ya yi daidai da abin da generator ya samar                     | skills ɗin da aka samar waɗanda PR ɗin ya gyara ne kawai (a wajen custom block) ko kuma `references/`; in ba haka ba `SKIP reason=pr-mode`                                                                                                 |
| `check:generated-artifacts` (README SVGs + lokutan e2e; yana buƙatar cikakken tarihin) | kowane SVG ya yi daidai da generator ɗinsa; kowane spec yana da shigarwar lokaci | artifacts ɗin da PR ɗin ya gyara ne kawai; sauran su `SKIP reason=pr-mode`; idan babu diff base → ana tantance kowane artifact (fail-closed)                                                                                               |
| Gwaje-gwajen kwatanta byte na README SVG (`tests/unit/docs/readme-*-svg.test.ts`)      | kowane SVG                                                                       | SVG ɗin da PR ɗin ya gyara kawai, idan an warware base; `test-unit`'s shallow PR checkout ba shi da base, saboda haka gwajin yana tsallakewa da `SKIP reason=base-unresolved`, kuma `check:generated-artifacts` ne ke da alhakin kwatancen |
| Cikawar lokutan e2e (`tests/unit/balance-e2e-shards.test.ts`)                          | kowane spec yana da shigarwa                                                     | doka ɗaya da gwaje-gwajen SVG (sabon spec yana gudana da ma'aunin median)                                                                                                                                                                  |
| `check-quality-ratchet.mjs --require-tighten`                                          | ingantawar da ba a saka a banki ba tana faduwa (sai dai `_policy`)               | ana bayar da rahoton ingantawa, ba ta taɓa haifar da faduwa ba; koma baya har yanzu yana haifar da faduwa                                                                                                                                  |

Yanayin release yana riƙe da hukunce-hukunce, lambobin fita da saƙonnin da waɗannan dubawa suke da su kafin rarrabawar; a mafi yawanci ana ƙara layi ɗaya, wanda ke bayyana yanayin da aka warware (`[agent-skills-sync] mode=release (auto: local run)`). Gwaje-gwajen suna tsallakewa ta zaɓin `{ skip: releaseOnlyUnlessTouched(...) }` na node:test, wanda `check:test-masking` ke jera a cikin wani ɓangaren rahoto-kawai (ba `.skip(` ba ne kuma ba `{ skip: true }` ba ne, saboda haka ba a ƙirga shi a matsayin tsallakewa ta tilas). `check:generated-artifacts` yana gudana inda za a iya warware base: a aikin `lint` (`fetch-depth: 0`), nan da nan bayan `check:agent-skills-sync`. A gida, `npm run check:generated-artifacts -- --mode=pr` yana nuna abin da wannan matakin yake tantancewa a kan PR. Binciken daidaiton jimillar masu samarwa na `check:docs-counts` ("Jimillar bayanan mai samarwa (takardu da modules masu aiki)") ɓangare ne na ƙofar ƙidaya kuma yana bin yanayin ƙofar nan na kansa.

Ba a cikin wata ƙungiya ba, da gangan: fayilolin manufofi waɗanda mutane ke yanke shawara a kansu (`gate-manifest.json`, jerin izini, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) da kuma iyakokin da PR na fasali zai iya gyarawa tare da lambar (`quality-baseline.json` shigarwar ma'auni, ginshiƙan typecheck/file-size/complexity, `eslint-suppressions.json` — ana rage su ta aikin ESLint na pre-commit lokacin da PR ya gyara wata laifi da aka daskare). `src/i18n/routeNamespaces.generated.json` ma generated ne, amma yana nan a cikin PRs na fasali: app ɗin yana shigo da shi a lokacin aiki, saboda haka ba zai iya jira sabuntawa ba.

## Adana Raguwar Ratchet — alkiblar ƙasa (#8584)

Ratchet ɗin rabinsa kawai yake aiki ta atomatik, kuma wannan rabin ne mara dacewa. **Ɗaga** cap
gyaran JSON ne da hannu wanda ke ɗaukar daƙiƙa goma, kuma shi ne hanya mafi sauri ta warware toshewar jan PR.
**Rage** cap yana buƙatar wani ya gudanar da `--update` sannan ya commit sakamakon — kuma har sai
job ɗin `bank-ratchet-shrinks` ya fara aiki, babu workflow da ke gudanar da shi. Sakamakon da aka auna
(2026-07-25): frozen files guda 18 sun riga sun kai ko sun gaza cap na layi 800 na sabon fayil, mafi muni
yana da 132× (`src/shared/validation/schemas.ts`, layi 19 suna ɗauke da cap na 2,523); iyakar
sarƙaƙiya ta tashi daga `1794 → 2169` ta cikin bayanan sake saita baseline kusan 37 tare da raguwa
guda ɗaya tak (−1); sannan an rubuta “ƙara tsaurara ta `--update` a zagaye na gaba” sau 31 amma an aiwatar
sau ɗaya. Cap da ya daɗe fiye da lambar da ta jawo kafa shi yana mayar da duk wani kammalallen
rarrabawa a ɓoye zuwa izinin faɗaɗawa ga duk wanda zai gyara fayil ɗin a gaba.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** yana rufe wannan zagayen:

|                 |                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Yana gudana a   | `schedule` (sau 3/rana) + `workflow_dispatch` — da gangan **ba** `push` ba                                                          |
| Yana aunawa     | `release/vX.Y.Z` mafi girma, daidai da resolution + injection guard na `release-green`                                              |
| Yana rubutawa   | `check:file-size --update` da `check:complexity-ratchets --update` (dukansu an gina su don ragewa kawai)                            |
| Yana tabbatarwa | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                            |
| Yana aikawa     | PR guda ɗaya mai kasancewa na zamani koyaushe zuwa release branch — ana force-update ɗinsa, ba a taɓa cika shi da saƙonnin banza ba |

Ana tara aikin adanawa a rukuni maimakon yin sa ga kowane push saboda ba shi da buƙatar ƙarancin jinkiri (idan an adana raguwa
cikin awa 8 babu matsala), alhali gudanarwa ga kowane merge zai sake gina PR branch akai-akai
a lokacin kamfen na merge kuma ya biya cikakken zagayen ESLint kowane lokaci. Ganowa yana ci gaba a kan
push (`release-green`); adanawa kawai ake tarawa rukuni-rukuni.

### Mai tabbatar da aminci

Job ɗin yana rubuta zuwa baselines ba tare da kulawa ba, don haka `verify-ratchet-bank.mjs` ne yake sa
hakan ya zama abin karɓa. Yana yin diff na tree bayan `--update` da `HEAD` sannan ya **dakatar da job
kafin wani commit ya wanzu** — ba tare da buɗe PR ba — sai dai idan kowane canji yana ɗaya daga cikin:

- shigar lamba ta `frozen` / `testFrozen` da aka **rage** ko aka **cire**
- `complexity-baseline.json` → `count` da aka **rage**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` da aka **rage**

Duk wani abu dabam zai gaza: ɗaga lamba, ƙara shigarwa, canza `cap`/`testCap`, ko
share/sake rubuta bayanin `_rebaseline_*` (waɗannan bayanan su ne tarihin binciken dalilin da ya sa kowace
iyaka take wanzu, kuma ana adana su cikin object ɗin `frozen` guda ɗaya da shigarwar fayilolin).
Bot da zai iya ɗaga cap zai fi halin da ake ciki muni ƙwarai. Kariyar koma-baya:
`tests/unit/verify-ratchet-bank.test.ts`.

Job ɗin ba ya taɓa yin push zuwa `release/*` — mutum ne yake merge na PR, don haka mummunan ma’auni
ba zai iya shiga ba tare da an duba shi ba.

## Manufar Lissafin Bada izini

Kowace ƙofa da ba za ta iya yin kasala kan ƙetare da aka rigaya ba tana amfani da daskararre jerin izini (misali, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Manufar ita ce:

**Gyara tushen dalilin; yi amfani da lissafin izini kawai lokacin da cin zarafi ya riga ya kasance kuma ba za a iya gyarawa a cikin PR ɗaya ba.**

Lokacin ƙara shigarwa zuwa lissafin izini:

1. Haɗa sharhi tare da hujja.
2. Duba batun bin diddigin (misali, `// #3498 — Phase 2 feature, not yet implemented`).
3. Cire shigarwar a cikin PR guda ɗaya wanda ke gyara ƙetare — shigarwar da ba ta daina dakatar da cin zarafi ba ita kanta aibi ne (6A.3 stale-confirment will fail the ƙofa kan shigar marayu da zarar an aiwatar da shi).

Yi** ba** ƙara shigarwar lissafin izini don yin gwaje-gwaje su wuce da sauri. Ƙofar kore tare da lissafin izinin girma shine ma'anar inganci na ƙarya.

### Idan wata kofa ta gaza akan PR

1. **Karanta fitarwar ƙofar a hankali** — yana gaya muku ainihin fayil ko alamar da ta keta ka'ida.
2. **Gyara cin zarafi** — mafi yawan ƙofofin bincike ne na tsarin tsarin fayil waɗanda ke wucewa da zarar lambar ta yi daidai.
3. **Idan cin zarafin ya riga ya kasance** (watau, ba ku gabatar da shi ba amma ƙofar yanzu ta rufe ta): ƙara shigarwar lissafin izini tare da bayanin hujja da batun bin diddigi.
4. **Idan kofar bera ce** (shafi, gargadin ESLint, kwafi, rikitarwa): Canjin ku ya sa ma'aunin ya yi muni. Gyara al'amarin, ko (da wuya) gudanar da `npm run quality:ratchet -- --update` idan canjin na ganganci ne kuma lalacewar awo ta kasance karɓuwa — amma rubuta dalilin da yasa a cikin bayanin PR.
5. **Ƙofofin shawarwari** (`continue-on-error: true`) sune — na bayanai ba sa toshe haɗuwa amma suna bayyana a cikin taƙaitaccen CI. Gyara su ko ta yaya.

---

## Ƙara Sabuwar Ƙofa

1. Ƙirƙiri `scripts/check/check-<name>.mjs` (ko `.ts`). Ƙofofin manufofi suna fita da 0/1.
   Ƙofofi irin na ratchet suna fitar da ma'auni zuwa `quality-metrics.json` ta hanyar `collect-metrics.mjs`.
2. Ƙara `"check:<name>": "node scripts/check/check-<name>.mjs"` zuwa `package.json`.
3. Haɗa ta a cikin `.github/workflows/ci.yml` ƙarƙashin aikin da ya dace
   (manufa → `lint` ko `docs-sync-strict`; ratchet → `quality-gate`).
4. Idan tana da allowlist, yi amfani da `reportStaleEntries()` daga
   `scripts/check/lib/allowlist.mjs` domin a gano tsofaffin shigarwa ta atomatik.
5. Rubuta gwaji a cikin `tests/unit/build/` wanda ya ƙunshi dabarar gano ketawar ta ƙofar.
6. Sabunta wannan takarda (ƙara layi zuwa jadawalin aikin da ya dace).

---

## Kayan aikin wakili: LSP-in-the-loop (na zaɓi)

Baya ga ƙofofin CI, OmniRoute yana zuwa da tsarin farawa na **zaɓi** na `agent-lsp`
(`.mcp.json` na matakin aikin, Fase 7 Task 15). Ƙirƙiri `.mcp.json`
don samar wa wakilan rubuta lamba damar amfani da uwar garken harshen TypeScript, domin su tantance alamomi /
binciken kurakurai **kafin** rubuta lamba — abokin `typecheck:core` na tantancewa-kafin-da'awa
wanda ke rage kurakuran "alamar da aka ƙirƙira" tun daga tushe. Da gangan ba a
loda shi ta atomatik (kai ne za ka zaɓa kuma ka tabbatar da gadar MCP↔LSP); gurɓatacciyar shigarwa tana rubuta
kuskuren haɗi ne kawai kuma ba ta taɓa karya zaman aiki ba.

---

## Jerin Ayyukan Daidaitawa (Bitar ROI — Mataki na 9, Zagaye na 3)

An daidaita wannan kundin bisa `ci.yml` a ranar 2026-06-17 (sigar da ta gabata ba ta ƙunshi
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` ba). Bitar ROI na jerin da aka daidaita
ta gano waɗannan abubuwan da za a iya daidaitawa. **Haɗe-haɗen canje-canjen CI ne na inji; juyawa/yarwa yanke-shawarwarin manufa ne da aka tanada wa mai aiki.** Har yanzu ba a aiwatar da wani abu daga cikin waɗannan ba.

**Haka kuma ba a rubuta a sama ba** (shawarwari, sigina mara ƙarfi): aikin `docs-lint`
(markdownlint + Vale, aikin gaba ɗaya `continue-on-error`) da kuma workflows na scanner masu zaman kansu
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` yana cikin
`quality-baseline.json` amma ba a haɗa shi da ratchet mai hana wucewa a `ci.yml` ba — ma'aunin
a halin yanzu ya zama marar alaƙa.

### Haɗawa / cire maimaitawa (na inji, ƙaramin haɗari)

An tabbatar da kowane ɗan takara bisa halin gate na yanzu a ranar 2026-06-17 (amincewa amma tabbatarwa);
wasu haɗe-haɗen da suka yi kama da bayyane sun ɓoye basussuka kuma **ba su dace da haɗawa kai tsaye ba**.

- **`check:docs-sync` yana gudana sau biyu** — shi kaɗai a cikin aikin `lint` sannan kuma a cikin `check:docs-all` (`docs-sync-strict`) da hook ɗin husky pre-commit. ✅ **AN KAMMALA** — an cire kiran shi kaɗai daga `lint`.
- **Binciken CVE** — ❌ **BA haɗawa ce mai tsabta ba.** `audit:deps` yana toshe shawarwarin matsayi mai girma da na mahimmanci (a guduwan da ba na PR ba da kuma a pull request ɗin da ya canza manifest na dogaro) da kuma audits marasa cika a cikin dukkan lockfiles biyar. `check:vuln-ratchet` (osv) yana faduwa idan aka samu _komawa baya_ idan aka kwatanta da baseline da aka shigar, kuma yana ƙin ma'aunai da suka ɓace idan ana buƙatarsu. A riƙe su duka don kiyaye ƙayyadadden matakin tsananin npm, rasitocin audit masu zaman kansu na fakiti, da binciken baseline na OSV.

### Keɓancewar shawarwarin dogaro

`config/quality/dependency-audit-exceptions.json` yana ƙunshe da shawarwarin da `audit:deps` da
`check:vuln-ratchet` suke ware yayin da ba za a iya shigar da gyara ba (`scripts/lib/dependency-audit-exceptions.mjs`).
Shigarwa tana bayyana fakiti guda a ƙasa da wata siga, GHSA ids ɗin da take rufewa, iyayen dev da aka
yarda su buƙace shi, wani `expiresAt`, batun bin diddigi da dalili. Shigarwa tana aiki ne kawai yayin da:

- kowane kwafin fakitin da ke ƙasa da gyara a cikin wannan lockfile yake `dev: true` kuma iyayen dev da aka jera ne kaɗai suke buƙatarsa (hanyar production tana sa gate ya fadi);
- aka jera shawarwarin kuma ba shi da mahimmanci (sabuwar shawara ko mai mahimmanci har yanzu tana toshewa);
- bai ƙare ba, kuma sabbin sigogin da aka fitar a cikin `retireWhenLatest` ba su dogara da babban sigar da aka gyara ba tukuna.

Ƙara ko tsawaita shigarwa shawarar mai shi ce. Shigarwa ta yanzu: `tar` a ƙasa da 8.0.0 (#21921).

- **Gano zagaye** — ✅ **AN KAMMALA** (#15159 G-01/G-02). Tsohon rubutun nan ya kira `check:cycles` gate ɗin “mai kore, wanda aka tsara” kuma ya ba da hujjar a riƙe shi yana toshewa saboda `check:circular-deps` (dpdm) ya bayar da rahoton zagaye 91. Wannan koren ya kasance **koren ƙarya**: `check:cycles` ya duba ƙananan kundin adireshi 5 (fayil 450), ya dace da `import|export … from` na tsaye kaɗai, sannan ya watsar da duk masu ƙayyade `@/` da `@omniroute/open-sse/`, don haka bai iya ganin zagayen dynamic-import + alias da suka fi yawa a ma'ajiyar ba. An gyara: yanzu gate ɗin yana yawo cikin `src` + `open-sse` (fayil 5023), yana tattara masu ƙayyade daga TypeScript AST (don haka `import("…")` yana ƙirga, amma `typeof import("…")` na matsayin type ba ya ƙirguwa), kuma yana warware `paths` na tsconfig. Yana gano zagaye **14**, ba 0 ba. Saboda ba za a iya gyara zagaye 14 da suka riga suka kasance a cikin PR na gate ba, yanzu `check:cycles` ya zama **ratchet** (`--ratchet`, rufin `metrics.cycles.value = 14` a cikin `quality-baseline.json`, `direction: down`) — yana toshe duk wani _komawa baya_ kuma adadin zai iya raguwa kaɗai. CI yana gudanar da `npm run check:cycles:ratchet`. Rage bashin yana tafiya tare da **A-01**. `check:circular-deps` (dpdm) ya kasance shawara ce a matsayin ƙarin ra’ayi mai faɗi.
- **Rikitarwa** — ✅ **AN KAMMALA** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): yawo ESLint guda ɗaya, yana ƙirga bisa ruleId don tushe na cyclomatic+max-lines da na cognitive su kasance masu zaman kansu; `check:complexity` / `check:cognitive-complexity` na mutum ɗaya sun ci gaba da kasancewa don `--update` na gida.
- **`/api` na hana hallucination** — ✅ **AN KAMMALA** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): kundin bayanan FS guda ɗaya na `src/app/api`, openapi-routes + docs-symbols har yanzu suna ba da rahoto daban-daban; na mutum ɗaya sun ci gaba da kasancewa don gudanarwa na gida.
- **`check:node-runtime` yana gudana a cikin ayyuka 11** — ⚠️ **ROI kaɗan.** Kowanne daban ne a runner kuma binciken bai wuce daƙiƙa 1 ba; jimillar tanadi kusan daƙiƙa 10 ne, a kan rasa kariya mai arha ta kowane aiki. Bai cancanci wannan sauyin ba.
- **`typecheck:noimplicit:core` a CI lint** — ✅ **an cire shi daga aikin lint** (shawara ce `continue-on-error`); fuskar type mai toshewa ita ce `typecheck:core` + `check:type-coverage`. An riƙe script na gida.

### Juyawa / yanke shawara (manufar mai aiki)

- `check:openapi-security-tiers` (shawara) — ❌ **Ba za a iya juya shi cikin tsabta ba.** Yana fita da 0 amma yana gargaɗin cewa wasu hanyoyin `traffic-inspector` da ke ƙarƙashin `LOCAL_ONLY_API_PREFIXES` ba su da bayanin `x-loopback-only: true`. Tilasta hakan yana buƙatar fara ƙara waɗannan bayanai a `openapi.yaml`.
- `typecheck:noimplicit:core` (shawara) — blocking `check:type-coverage` ratchet ya mamaye yawancinsa. A juya shi zuwa ratchet ko a yar da wucewar `tsc` ta biyu da ba ta da amfani.
- `test:vitest:ui` (yanzu **mai toshewa**) — an ware gazawoyin da suka riga suka kasance a sarari a cikin `vitest.config.ts` tare da bayanan bibiyar `// #8618`; sabbin gazawoyi za su sa aikin ya fadi.
- `check:secrets` (gitleaks, ratchet mai toshewa da aka daskarar a ƙaryar tabbatattun abubuwa 3) — a saka waɗannan 3 cikin allowlist don kaiwa 0, ko a mayar da shi shawara. Yana maimaita GitHub native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (mai toshewa, yana binciken rubutun jikin PR) — babban haɗarin tabbataccen kuskure; idan aka yar da shi, zai raunana aiwatar da Dokar Tsauri #18, don haka wannan ainihin shawarar manufa ce.
- `semgrep` (shawara mai zaman kanta) — yana maimaita CodeQL ga iyalan OWASP; a haɗa baseline ɗinsa da ratchet ko a yar da shi.

## Takardu masu alaƙa

- Sarkar samarwa (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, aiki `i18n-ui-coverage`). Yana kwatanta saitin maɓallin ganye na kowane `src/i18n/messages/<locale>.json` tare da `en.json` kuma yana kasawa akan kowace ganye ko babu, ko da yaushe aka ƙara maɓallin. Masu sanya `__MISSING__:` suna ƙidaya a halin yanzu (abun ciki shine kasuwancin ƙofar rabo). Shi ne cikakken cikar kofofin diff-based/percentage guda biyu: `check-ui-keys-coverage` yana aiwatar da bene 80 % a kowane yanki (maɓallai 43 da ba su nan a cikin ~ 13,000 har yanzu suna karanta 99.7%) kuma `check-new-key-coverage` yana yin hukunci kawai maɓallan da PR ke ƙarawa zuwa `en.json`. Ana samar da rukunin yanki daga `en.json` na ranar da aka yanke reshensa kuma yana fassara tsawon kwanaki yayin da tushe ya ci gaba da ƙara maɓalli; batch din PR bai kara da kansa ba, don haka duk 'yan'uwan biyu sun yi shiru lokacin da batch 1 (#13044) ta sauka gajeriyar makullai 43 a cikin unguwanni tara sannan kuma batch 2 (#13660) gajere 10 a cikin takwas (2026-09-15). Gyara ja tare da `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ganyen `extra` yana nufin tushen jefa shi — `sync-ui-keys` ya sauke shi (`--prune-extra`, tsoho). `--warn` yayi rahoton ba tare da kasawa ba. `--catalog=cli` yana gudanar da kwatance iri ɗaya akan `bin/cli/locales` (`npm run i18n:check-keys:cli`); duka matakai suna rayuwa a cikin aiki `i18n-ui-coverage`. Cikakken rajistan shine yanayin sakin kawai: fasalin PR yana ganin `SKIP reason=pr-mode` kuma gyara yana gudana a cikin wartsakewa na sakewa ko fassarar fassarar, ba a cikin fasalin PR; PR da ke canza kasida ta gida an hukunta kowannen su a kan tushen haɗin gwiwa maimakon (duba "Hanyoyi biyu" ƙarƙashin aikin `i18n-ui-coverage`).

#### `check-new-key-coverage` — sabon-key i18n gate

Sibling of `check-ui-value-drift`. Wanda ya kama kimar Ingilishi wanda ya kasance** sake rubutawa** yayin da aka bar tafsirinsa a baya; wannan yana kama wani maɓalli na Ingilishi wanda yake** kara da cewa** yayin da wasu unguwanni ba su samu ba.

`check-ui-keys-coverage` ba zai iya ganin wannan ajin ba: yana aiwatar da kaso na kaso a kowane yanki, kuma maɓallai goma sha ɗaya da ba su nan a cikin ~ 13,000 sun bar ɗaukar hoto a 99.9%. Kashi na kowane harshe ba zai iya bayyana "wannan fasalin da aka aika ba a fassara shi ba" — gabaɗayan fasalin zai iya sauka a cikin sabon wuri ba tare da rubutu ba kuma ba zai taɓa motsa lambar ba.

Lamarin da ta ɓoye: Mataki na 3 na Canvas Orchestration ya fassara maɓallansa goma sha ɗaya a cikin yankuna 42 da suka wanzu a lokacin. Sa'o'i bayan haka rukunin yaren EU (#13044) ya ɗauki repo zuwa yankuna 51, kuma sabbin masu shigowa tara (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ba su taɓa karɓar su ba. `deepMergeFallback` ya musanya Turanci da maɓallin da ba ya nan, don haka yanayin gazawar ba a fassara shi UI maimakon UI — mara komai, kuma shiru ta hanyar gini.

Kamar dan uwansa** rarrabuwa** , kwatanta Turanci a wurin haɗakar da itacen aiki, don haka gibin da aka rigaya ya kasance a daskarewa kuma ƙofar ba ta buƙatar ƙaura don kunnawa.

**Alamar `__MISSING__:<english>` baya gamsar da ita (tun 2026-09-17).** Da ya kasance daftarin deferral — lokacin gudu yana komawa don daidaita — na Ingilishi har sai fasali takwas PRs akan 2026-09-16 sun ƙara maɓallai 61 kuma suka buga alamar a cikin duk yankuna 65 maimakon fassara: wannan ƙofar ta karɓi kowane ɗayan, babu abin da ya toshe PRs, kuma tare da toshe ainihin fassarar jiki ta ƙofa ta kasa ga kowane 3. 2.5% > + ). Yanzu ana yanke hukunci a matsayin fassarar da ba ta nan. Yanayin sakewa kawai tun 2026-11-13: fasalin PR yana ganin `SKIP reason=pr-mode`, kuma akan sakin PR (`BASE_REF=origin/main`) ƙofar yana yin hukunci akan kowane maɓalli da aka ƙara zagayowar. Gyara ja a cikin wartsakewa ko fassarar fassarar tare da `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ko duk wuraren da ke daidai da `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-lafiya, ya ƙi farawa ba tare da `OMNIROUTE_TRANSLATION_*` env ba). Maɓalli wanda dole ne ya tsaya Turanci (sunan product/engine/flag mai liƙa) yana cikin `scripts/i18n/untranslatable-keys.json`, ba zai taɓa bayan alamar ba. `vi` yana hana alamomi kai tsaye (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — fakin-kofar gwaji

Fayil a cikin `vitest.config.ts`'s list `exclude` gwajin ne wanda baya gudu, kuma yana kama da ɗaukar hoto ga duk wanda ya karanta itacen. Fayiloli sittin da biyu sun taru a bayan sharhin `// #8618 — pre-existing failure; remove this exclusion when fixed`. An rufe batun #8618 a ranar 2026-08-11 yayin da jerin da ta bi diddigin ya karu daga shigarwar 45 zuwa 62, kowanne sabo ya gaji sharhin da ke nuni da batun da ya mutu. Lokacin da aka auna lissafin ƙarshe ta fayil (#13204),** 51 daga cikin 62 sun wuce a kan itacen yanzu ba tare da wani canji ba** .

Ƙofar tana buƙatar kowane keɓancewa zuwa fayil na ainihi zuwa (a) suna batun bin diddigi da (b) ya bayyana a cikin `config/quality/vitest-exclusions.json` tare da auna matsayinsa, don haka ƙara ɗaya shine bambance-bambancen da za a iya bita a cikin fayil ɗin da aka keɓe maimakon layi ɗaya a cikin tsararrun shigarwa 60. Ba ya sake gudanar da gwaje-gwajen da aka cire da gangan — wanda ke biyan ~ mintuna 10 kuma yana cikin aikin lokaci-lokaci; lissafin lissafin lokacin da aka auna kowannensu na ƙarshe.
