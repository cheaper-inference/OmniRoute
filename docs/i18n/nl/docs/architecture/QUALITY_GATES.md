# Quality Gates Reference (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dit document is de gezaghebbende referentie voor alle CI-kwaliteitspoorten in OmniRoute.
Het beschrijft elke poort, wat deze valideert, in welke CI-job deze wordt uitgevoerd, of deze
een ratchet-basislijn of een slaag/zak-beleid gebruikt en of deze de build blokkeert of adviserend is.

Zie voor een korte samenvatting en het beleid voor de allowlist de sectie "Quality Gates & Ratchets"
in `AGENTS.md`. Zie voor de kritische beoordeling, volwassenheidsclassificatie en toolagnostische
replicatieplanning van hetzelfde systeem het
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-inventaris en uitvoeringsprofielen

### Kandidaattoelating

De workflows CI en Quality Gates leveren elk een stabiel oordeel: `Gate / CI` en
`Gate / Quality`. Hun versiebeheerbeleid voor toelating somt elke upstream-job op als
verplicht of adviserend. Een van toepassing zijnde verplichte job moet slagen: ontbrekende,
geannuleerde, overgeslagen, nog lopende en onbekende resultaten kunnen geen PASS
vaststellen. Een geldige classificatie als alleen-documentatie of alleen-catalogus kan een
codebaan niet van toepassing maken; een PR zonder code moet in plaats daarvan de
`test-doc-pinned`-job (conditie `pr-without-code`) uitvoeren; een concept-PR is geen
geaccepteerde kandidaat. Een label `hotfix` doet niet af aan de vereiste bewijslast.

Beide workflows behandelen PR's naar main/release-branches, pushes naar `main`, handmatige
dispatches en merge-group-events. Pushes, dispatches en merge-groups voeren de volledige
selectie uit. Pushes naar `release/**` starten ze niet (2026-10-18): elke wijziging heeft
de matrix al op zijn PR doorlopen en de samengevoegde combinatie is de taak van
Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks en merge-groups gebruiken
hosted runners voor jobs die anders self-hosted runners selecteren; vóór de uitrol moet
voldoende hosted-capaciteit worden gecontroleerd.

Een gewone PR voert de snelle selectie uit. De `full-code`-banen van het toelatingsbeleid
(package-artifact, Electron smoke, Bun SQLite, ecosystem en protocol clients) worden alleen
uitgevoerd op een Mergify-queueconcept of tijdens een volledige run:
`gh workflow run ci.yml --ref <branch>`. De integratiesuite (`test-integration`, twee
shards) is op 2026-11-28 uit die banen gehaald en wordt uitgevoerd op elke code-PR die
gereed is: zolang deze alleen in de omni-queue-batch draaide, was een PR die een
integratietest brak afzonderlijk groen en in de batch rood.

Browser E2E (`test-e2e`, negen shards, conditie `e2e-surface`) is op 2026-11-29 om dezelfde
reden uit die banen gehaald: #21442 wijzigde een dashboardmodal, sloeg E2E over in zijn
eigen CI en liet een specificatie in de omni-queue-batch mislukken. Een volledige run voert
deze nog steeds uit voor elk verschil met code dat niet alleen tests bevat. Een gereedstaande
PR voert deze uit, en `Gate / CI` vereist deze, wanneer het verschil de E2E-oppervlakte
raakt; andere PR's slaan deze over. De oppervlakte is één classifieruitvoer, `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), die zowel door de
`if` van de job als door de toelatingsconditie wordt gelezen. Deze leest wat de PR boven op
de basistip wijzigt: de bestanden van de mergecommit die de run uitcheckt, vergeleken met
zijn eerste parent
(`scripts/quality/pr-merge-files.mjs`, doorgegeven met `--e2e-surface-from`). De andere
vlaggen lezen `base.sha..head.sha`, en bij een PR die achter zijn base ligt vermeldt dat
verschil ook, omgekeerd, wat de base sinds het vertakkingspunt heeft gewijzigd (#21344, 103
commits achter: 333 bestanden tegenover 8). Wanneer de lijst van de mergecommit niet kan
worden gelezen, is `e2eSurface` `true`. De oppervlakte:

- de interface: het wijzigingsdomein `ui` (`src/app/(dashboard)/**` en
  `src/shared/components/**`), de rest van `src/app/**` zonder `src/app/api/**` en zonder
  de route-handlers (de pagina's buiten het dashboard, de layouts, `globals.css`, de
  foutpagina's) en de meegeleverde kit `packages/ui-kit/**`, in elk geval zonder hun tests
  en documentatie;
- de toegangen waar elke pagina doorheen gaat: `src/proxy.ts` en `src/server/authz/**`
  (de authz-pipeline bepaalt de toegang tot elke pagina, inclusief de weg naar `/login`),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (een verhoging van `next`,
  `react` of `@playwright/test` wijzigt de app of de eigen runner van de suite),
  `src/i18n/request.ts` en `src/i18n/routeNamespaces.generated.json`, zonder hun tests en
  documentatie;
- de eigen bestanden van de suite: `tests/e2e/**` zonder de `*.test.*`-bestanden daarin
  (`ecosystem`, `protocol-clients` en `system-failover` horen bij andere jobs; Playwrights
  `testMatch` is `**/*.spec.ts`, dus het gaat om de specs en de modules ernaast die ze
  importeren), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` en `scripts/dev/run-next-playwright.mjs` (de server
  die Playwright start).

Bewust weggelaten, zodat zo'n PR in de omni-queue-batch nog steeds eerst aan de
E2E-specificaties voldoet:

- alleen `package.json`: de scripts daarin veranderen vaak en wijzigen de app niet (een
  dependencyverhoging wijzigt ook `package-lock.json`, dat wel meetelt);
- `public/**`: statische bestanden die de server ongewijzigd aanbiedt;
- `src/i18n/messages/**`: een catalogus-alleenverschil is geen code, dus de build die de
  E2E-job nodig heeft wordt hiervoor niet uitgevoerd, en de vertaalgolf hoort bij de release;
- gedeelde hooks en stores buiten die paden: zonder een importgrafiek begrenst geen
  padprefix ze;
- backendcode: `src/app/api/**` en elke Next-route-handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) elders onder `src/app/**`, zoals
  `src/app/a2a/route.ts` en `src/app/healthz/route.ts`. Een handler onder
  `src/app/(dashboard)/**` blijft binnen het domein `ui`.

PR's die sinds deze conditie de negen shards vóór `Gate / CI` moeten uitvoeren, naast
feature-PR's op de oppervlakte:

- de release-PR naar `main`, zodra deze de conceptstatus verlaat: de mergecommit bevat de
  volledige cyclus;
- de sync-back-PR's (`main` naar de volgende `release/vX.Y.Z`) waarvan de merge een
  interfacebestand of een van de bovenstaande toegangen toevoegt;
- de robot-PR vanuit `chore/derived-refresh` wanneer deze
  `config/quality/e2e-timings.json` wijzigt.

Elk JSON-ontvangstbewijs identificeert de uitgecheckte SHA, de workflowrun en de poging.
De CLI weigert een mismatch tussen checkout- en event-SHA. Workflows-tests koppelen
beleidslidmaatschap aan de `needs`-lijst van de verdict-job, zodat een nieuwe of verwijderde
baan niet stilletjes kan verdwijnen. De ontvangstbewijzen dekken hun eigen workflow, niet
publicatie, deployment of de interne werking van een bestaande adviserende scanner. Het
activeren van beide controlenamen in branchregels is een afzonderlijke administratieve
wijziging; het toevoegen van deze jobs beschermt een branch op zichzelf niet.

### Merge-queue

> **2026-11-19: de Mergify-mergewachtrij is buiten gebruik gesteld** (besluit van de eigenaar). `.mergify.yml` definieert niet langer een wachtrij en weigert de Mergify-opdrachten die een pull request mergen of herschrijven.
> Release-PR's worden handmatig gemergd volgens de repository-regelset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) totdat omni-queue in live-modus draait, en daarna via
> omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). De workflowafhandeling van Mergify-drafts die hieronder wordt beschreven, staat nog steeds in `ci.yml` en `quality.yml`, maar er wordt geen Mergify-draft meer geopend.

Het label `queue` stuurt een PR naar de Mergify-wachtrij (`.mergify.yml`). Mergify opent een draft-PR op
een `mergify/merge-queue/`-branch, CI voert daar de volledige selectie uit en de oorspronkelijke PR wordt gemergd
wanneer `Gate / CI`, `Gate / Quality` en `Merge integrity (changelog + generated skills)` slagen.

Na het verwijderen uit de wachtrij wordt een PR niet altijd opnieuw aan de wachtrij toegevoegd na een push. Plaats er een reactie op met `@mergifyio queue`.

### Bewerkingen van PR-titel/-body en retargets

`ci.yml`, `quality.yml` en `api-route-typecheck.yml` luisteren naar de gebeurtenis `pull_request` `edited`,
die GitHub voor twee verschillende zaken verzendt:

- **Een wijziging van de base** (een retarget, zoals bij elke release-freeze). De gebeurtenis bevat
  `changes.base`. De run valideert de head op de nieuwe base precies zoals bij een `synchronize`, in de
  gedeelde concurrency-groep, zodat de verouderde run op de oude base wordt geannuleerd.
- **Een bewerking van de titel of body** (`changes.title` of `changes.body`, zonder `changes.base`). Bots voeren er
  per pull request meerdere uit: Mergify schrijft zijn wachtrijsamenvatting in zijn drafts, CodeRabbit zijn
  samenvatting en de Blacksmith-app zijn voettekst. Zo'n run krijgt een eigen concurrency-groep
  (`-metadata-edit-<run_id>`), zodat deze de echte run op dezelfde head niet kan annuleren, en elke
  job wordt overgeslagen, inclusief `Merge integrity`. De run eindigt met de status `skipped`.

Een `edited`-gebeurtenis waarin geen van beide wijzigingen wordt genoemd, voert alles uit.

Een overgeslagen job krijgt de naam van zijn niet-geëvalueerde `name:`-expressie, zodat elke job waarvan de check
door een consument op naam wordt gelezen (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) een expressienaam heeft. De overgeslagen job van een edit-run krijgt dan nooit de
vereiste naam, en de check van de echte run blijft de nieuwste met die naam voor de branchregels, Mergify en omni-queue. Een overgeslagen check met de vereiste naam zou door de branchregels als geslaagd en door Mergify als mislukt worden gelezen, waardoor #18961 op één dag (2026-11-04) uit de wachtrij werd verwijderd.
omni-queue staat niet toe dat een run met de eindstatus `skipped` de echte runs op die head overschrijft
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). Het contract is vastgelegd door `tests/unit/ci-mergify-candidate.test.mjs` en
`tests/unit/merge-queue/workflows.test.mjs`.

### Bewaard bewijs in de acceptance-reducer

`scripts/quality/validate-release-acceptance.mjs` reduceert een aangeleverd plan en de bijbehorende
manifests; het stelt niet vast dat het plan de volledige releasepipeline dekt.
De rapporten stellen expliciet `releaseAcceptance: false` in, zelfs wanneer dat plan `VERIFIED` is. De workflow
`release-acceptance.yml` gebruikt nog steeds shadow-fixtures, geen echte build-, package-, boot- of promotion-ontvangstbewijzen.

De CLI vereist `--evidence-root` om bewaard bewijs te verifiëren. Bestanden worden opgelost als
`<evidence-root>/<artifact_id>/<member>` en gehasht als SHA-256. Een PASS-record zonder bewijs, een ontbrekend of gewijzigd bestand, een onveilig pad of een symlink verhindert verificatie. Ontbrekende bestanden zijn niet gelijkwaardig aan lege succesvolle logs. Bestaande SHA-/run-/attempt-controles blijven onafhankelijk: overeenkomende bytes kunnen een verouderd ontvangstbewijs niet redden. Bestandsintegriteit is geen bewijs van authenticiteit van de uitvoering of van artifact-promotie.

### Inventaris van statische scans

De versiebeheerste npm-aliasinventaris en het lidmaatschap van de statische scan staan in
`config/quality/gate-manifest.json`. Voer `npm run check:gate-manifest` uit om scriptnamen en exacte opdrachten tegen `package.json` te valideren; toevoegingen, verwijderingen en commandodrift laten zowel de lokale hook als de change-classification-jobs in CI falen. Een alias is geen workflowjob, matrixinstantie of testcase: deze aantallen mogen niet als uitwisselbaar worden gepresenteerd.

Gebruik `npm run quality:scan -- --list` of `npm run quality:scan:fast -- --list`
om de geselecteerde aliassen te inspecteren zonder ze uit te voeren. De runner roept het npm-entrypoint aan, zodat de runtime (inclusief Bun waar geconfigureerd) behouden blijft. Het manifest registreert aliassen buiten die profielen als afzonderlijk aangeroepen, en onderhoudsopdrachten zijn verboden in alleen-lezen scanprofielen.

Deze profielen dekken uitsluitend de statische scan. Ze certificeren geen producttests,
dekking, packaging, externe controles of de volledige release acceptance van een kandidaat.
Workflowtoelating gebruikt het gekoppelde `config/quality/admission-policy.json` en
`scripts/quality/admission-verdict.mjs`. Release-observerprofielen blijven gescheiden;
inspecteer hun toepasselijke checks en ontvangstbewijzen afzonderlijk. De volledige static commands van de observer
zijn gedeclareerd in `config/quality/release-green-static-profile.json`, inclusief
`audit:deps`, mutation-testselectie en vertaalcontroles. De loader valideert npm-opdrachten tegen package.json en gemodelleerde CI/Quality-declaraties; hij weigert drift in plaats van shelltokens als argumenten uit te voeren. Vereiste scanneruitvoer met SKIP/INCOMPLETE kan PASS niet vaststellen. Het profiel registreert zijn externe uitsluitingen en vervangt geen gehoste dekking, testmatrices, package- of deploymentbewijs. De onderstaande prozainventaris is een referentie, geen bewijs dat een gate daadwerkelijk is uitgevoerd.

Scripts staan onder `scripts/check/` (policy gates) en `scripts/quality/` (ratchet-engine).
De bron van waarheid voor CI is `.github/workflows/ci.yml`.

### Versnelde route voor release-PR's (`quality.yml`)

`.github/workflows/quality.yml` vormt een aanvulling op CI voor PR's naar `main`/release, pushes
naar `main`, dispatch- en mergegroepen. PR's gebruiken padgefilterde snelle controles. De permanent
uitgeschakelde dubbele build is verwijderd; de echte build-, package- en bootcontroles blijven in CI.
De unittestsuite en vitest draaien alleen in CI (`Unit Tests (N/16)` en `Vitest`).

| Job                                              | Scope                                                                                                                                           | Blocking            |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Docs Gates (fast-path)`                         | PR's voor documentatie/code; verwijzingen naar API-documentatie en docs-all                                                                     | Ja                  |
| `Fast Quality Gates`                             | Code-PR's; de statische controles die geen job uit ci.yml uitvoert, ratchets voor nieuwe code, TS7-ratchet, vergeten z zustertests (adviserend) | Ja                  |
| `Impacted unit tests (TIA shadow)`               | Code-PR's; de unittests die door de wijziging worden beïnvloed, als bewijs voor #8084 (buiten `Gate / Quality`)                                 | Nee                 |
| `Merge integrity (changelog + generated skills)` | Niet-concept-PR's; changelog en synchronisatie van gegenereerde skills                                                                          | Ja, inclusief forks |

#### Rapport over vergeten zustertests

`npm run check:forgotten-sibling-tests` wordt als adviserende stap van `Fast Quality Gates` uitgevoerd en hergebruikt
de importresolver achter de test-impactmap.
Voor elke gewijzigde productiemodule rapporteert deze deterministische ketens van
`changed module/symbol -> static consumer -> candidate sibling test` wanneer de kandidaat-
test ontbreekt in de diff van de pull request. De Markdown-samenvatting en het JSON-resultaat worden bewaard als
het `forgotten-sibling-tests`-workflowartefact voor kalibratie voordat een blokkerende uitrol plaatsvindt.

Barrel-re-exports en dynamische imports zijn alleen resolutiediagnostiek; ze leiden nooit tot een
blokkerende bevinding. Beoordeelde uitzonderingen staan in
`config/quality/forgotten-sibling-allowlist.json`. Elke vermelding moet de consumer en kandidaat-
test benoemen, een specifieke reden geven en naar een GitHub-issue of pull request verwijzen. Ongeldige
vermeldingen worden geweigerd. Uitzonderingen kunnen geen verwijderde kandidaat-test of een diff die
`.skip`/`.todo` toevoegt onderdrukken; het verzwakken van assertions en andere maskering blijven eigendom van de
onafhankelijk blokkerende `check:test-masking`-gate.

### Job: `lint`

Wordt uitgevoerd voor codewijzigingen in toegelaten PR's naar `main` of `release/**`. Blokkeert de merge bij een fout.

| Script (`npm run ...`)            | Valideert                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Blokkerend                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | De Node.js-versie valt binnen het ondersteunde bereik                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `check:cycles`                    | Circulaire imports in heel `src/` + `open-sse/` (op AST gebaseerde analyse, `paths` uit tsconfig opgelost). Bare beëindigt met exitcode 1 zodra er een cyclus bestaat (fail-closed sinds #15281) en vermeldt de SCC's. `check:cycles:ratchet` (wat CI uitvoert) blokkeert wanneer het aantal de limiet `metrics.cycles` in `quality-baseline.json` overschrijdt — momenteel 14, `direction: down`, dus het kan alleen dalen (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja (ratchet)                               |
| `check:boundary`                  | Koppeling `open-sse → src`: unieke imports van bestand naar bestand vanuit de engine naar de app (`scripts/quality/measure-boundary.mjs`; de lijst met verbindingen vormt de backlog voor de v4-core/module-split-remediatie). Bare = adviserend rapport (hetzelfde als `quality:boundary`). `check:boundary:ratchet` (wat CI uitvoert, ook in de ratchetlus voor snelle gates van `quality.yml`) blokkeert wanneer het aantal de limiet `metrics.boundaryOpenSseToSrc` in `quality-baseline.json` overschrijdt — ingesteld op de gemeten waarde 771, `direction: down`; `--update` verlaagt deze alleen; relatief ten opzichte van de base op PR's (`--base-ref`, zie hieronder)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja (ratchet)                               |
| `check:route-validation:t06`      | Zod-schema's zijn aanwezig op alle routes (Tier 6-beleid)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:any-budget:t11`            | Het aantal `@ts-expect-error // any` overschrijdt het budget niet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:provider-consistency`      | Elke provider in `providers.ts` heeft een overeenkomende vermelding in `providerRegistry.ts` (en omgekeerd, binnen de allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:model-lifecycle`           | De drie handmatig onderhouden routeringstabellen blijven consistent met de ingecheckte levenscyclussnapshot (#11503): `FITNESS_TABLE` (`taskFitness.ts`) kent geen gepensioneerde id een score toe die `REGISTRY` kan routeren; elk doel van `BUILT_IN_ALIASES` is aanwezig in `REGISTRY` en afwezig in de snapshot met gepensioneerde id's; elke gepensioneerde id die nog in `REGISTRY` staat, wordt doorgestuurd of vermeld in `allowedRetiredInCatalog`; en geen enkele bron of doel van `DEFAULT_DEGRADATION_MAP` komt in die snapshot als gepensioneerd voor. Dit bewijst niet dat een model momenteel door een actieve upstream wordt aangeboden. Offline — vergelijkt met `config/quality/model-lifecycle.json`, dat handmatig wordt vernieuwd met `npm run quality:refresh-model-lifecycle` (netwerk; niet gekoppeld aan CI). `allowedRetiredInCatalog` is een afbouwratchet: voeg alleen een vermelding toe met een tracking-issue.                                                                                                                                                                                                                                             | Ja                                         |
| `check:fetch-targets`             | Elke `fetch("/api/...")` in client-side `src/` verwijst naar een echte `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:deps`                      | Alle met `npm install` te installeren afhankelijkheden in elk `package.json` in de repository staan in `dependency-allowlist.json`; nieuwe niet-vastgezette of geslopsquatte pakketten worden gemarkeerd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `audit:deps`                      | npm-audit van alle vijf onafhankelijke lockfiles (root, Electron, OpenCode-plug-ins v1/v2 en provider). Adviezen met een hoge of kritieke ernst blokkeren een pull request die een `package.json` of `package-lock.json` van die roots wijzigt, evenals elke niet-PR-run (de nachtelijke Release-Green opent base-red); andere pull requests krijgen een waarschuwing. Beoordeelde, vervallende uitzonderingen in `config/quality/dependency-audit-exceptions.json` (gedeeld met `check:vuln-ratchet`) kunnen vermelde, niet-kritieke adviezen van een pakket dat alleen voor ontwikkeling wordt gebruikt afdekken; zie hieronder "Uitzonderingen voor afhankelijkheidsadviezen". Ontbrekende of mislukte audits zijn INCOMPLETE en blokkeren. Hashes van locks en rapporten per scope worden bewaard.                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:lockfile`                  | Integriteit van `package-lock.json` — https-register, integriteitshashes, geen hostoverschrijvingen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:licenses`                  | SPDX-licentieallowlist voor productieafhankelijkheden                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `check:tracked-artifacts`         | Geen buildartefacten / vastgelegde `node_modules`-symlinks (wordt ook uitgevoerd in husky pre-commit; pre-push is bewust beperkt — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:ai-attribution`            | Geen AI-/bot-trailer `Co-Authored-By` of AI-generatiefooter in PR-commits, titel of hoofdtekst — Harde regel #16 (in de `quality.yml`-lus voor snelle gates voor PR→`release/**` — leest de event-payload, doet niets buiten PR's — en een alleen voor PR's bedoelde stap in `ci.yml` lint voor PR→`main`; ook de husky-hook `commit-msg`; menselijke co-auteurs toegestaan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:vitest-exclusions`         | Elke Vitest-exclusie vermeldt een trackingissue en staat in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:file-size`                 | Bronbestanden (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) blijven binnen `cap` en testbestanden (`*.test.ts(x)`) binnen `testCap`; bestanden die zijn bevroren in `file-size-baseline.json` (`frozen` / `testFrozen`) mogen niet groter worden dan hun vastgelegde omvang                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:error-helper`              | Foutreacties in uitvoerders/handlers gebruiken `buildErrorBody()` / `sanitizeErrorMessage()` (Harde regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:migration-numbering`       | Namen van migratiebestanden: de oude reeks `001`–`241` is bevroren en nieuwe bestanden zijn `YYYYMMDDHHMMSS_<description>.sql`. Vergeleken met de PR-basis weigert deze controle een verwijderde migratie, een hernoemde migratie zonder compatibiliteitsvermelding en een migratie met een onjuiste volgorde of een bewerkte migratie waarvan het uiteindelijke schema niet commuteert. De controle wordt ook uitgevoerd in de husky pre-commit-hook wanneer de commit een bestand onder `src/lib/db/migrations/` staged (alleen namen, duplicaten en de bevroren reeks; de vergelijking met de basis blijft in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | Geen letterlijke OAuth `client_id`/`client_secret` of Firebase-websleutels buiten `publicCreds.ts` (Harde regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:db-rules`                  | Geen onbewerkte SQL buiten modules in `src/lib/db/`; geen barrel-imports vanuit `localDb.ts` (Harde regels #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:known-symbols`             | Provideruitvoerders, routeringsstrategieën en vertalers die in hun dispatchtabellen zijn geregistreerd, komen overeen met de bestanden op schijf — geen verweesde of niet-gedeclareerde symbolen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:route-guard-membership`    | Elke route die een onderliggend proces start, wordt geclassificeerd door `isLocalOnlyPath()` (Harde regels #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:test-discovery`            | Elk `*.test.ts`- en `*.spec.ts`-bestand in de repo wordt door ten minste één testrunner verzameld (ratchet: de verweesde lijst in `test-discovery-baseline.json` kan alleen korter worden)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:test-tla-order`            | Geen `node:test`-bestand onder `tests/unit` registreert een test, bereikt vervolgens een top-level `await` en registreert daarna meer tests (#18045; ratchet: `test-tla-order-allowlist.json` kan alleen korter worden)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:agent-skills-sync`         | Gegenereerde agent-skills-artefacten komen overeen met hun broncatalogus (geen afwijkingen). De releasemodus controleert elke skill; een feature-PR (`pr`-modus) controleert alleen de skills waarvan de gegenereerde tekst wordt gewijzigd — zie [Gegenereerde bestanden en afgeleide baselines](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:provider-asset-provenance` | Providerlogo's/-assets bevatten een vastgelegde herkomstvermelding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `lint:json`                       | JSON-configuratiebestanden kunnen worden geparseerd en voldoen aan de lintregels van de repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `typecheck:core`                  | TypeScript-compilatie zonder fouten (alleen adviserende waarschuwingen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `typecheck:noimplicit:core`       | Strikte `noImplicitAny` — toekomstgericht; veel bestaande aanroeppunten hebben nog annotaties nodig                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Adviserend** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, beperkt tot `src/app/(dashboard)/**` (#7033) — de samengestelde allowlist van 27 bestanden van `typecheck:core` bevat geen enkele dashboard-TSX, en `next build` voert daar ook nooit typecontrole op uit (`next.config.mjs` stelt `ignoreBuildErrors: true` in). Daardoor bleven regressies met verweesde identifiers daar (#6625/#6909) onzichtbaar voor CI. Vergelijkt wijzigingen met een bevroren baseline per bestand/per TS-code (`config/quality/dashboard-typecheck-baseline.json`, volgens hetzelfde patroon van verouderde afdwinging als `check:known-symbols`) — alleen NIEUWE fouten boven het gebaselinede aantal laten de gate mislukken; verlaag de baseline met `--update` wanneer een bestaande fout is opgelost.                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:build-typecheck`           | Typecontrole van de volledige productie-app over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`); het oppervlak dat door de allowlist van 27 bestanden van `typecheck:core` en de dashboard-gate wordt gedekt, valt hier niet onder. Vergelijkt wijzigingen met `config/quality/build-typecheck-baseline.json`; een nieuwe of verhoogde telling per (bestand, code) laat de controle mislukken, een lagere telling vraagt je om de baseline te verlagen. `--update` wordt geweigerd zolang de run een nieuw of verhoogd paar bevat, tenzij `--force-regressions` is doorgegeven, en wordt ook geweigerd voor een nieuw bestand dat stil is gemaakt, tenzij `--force-nocheck` is doorgegeven. Zo zijn het verbreden van de baseline om een groene status te krijgen en het toekennen van een permanente stilzwijging twee afzonderlijke, bewuste handelingen. Een kale `--force` wordt afgewezen. Scant het build-bereik ook op `@ts-nocheck` aan de hand van `config/quality/ts-nocheck-baseline.json`, omdat een bestand dat dit gebruikt helemaal geen diagnostische meldingen rapporteert en anders onzichtbaar zou zijn voor elke gate. | Ja                                         |

#### Twee typecheck-programma's geven verschillende antwoorden

`typecheck:core` en `check:build-typecheck` compileren verschillende programma's met
verschillende opties, en hetzelfde bestand kan in het ene programma foutloos zijn en in
het andere vol fouten staan.

`tsconfig.build.json` stelt `"strict": false` in, waardoor `noImplicitAny` is uitgeschakeld. De core-configuratie compileert een samengestelde allowlist van 27 bestanden met strengere opties en volgt de importgrafiek van elke
entry, waardoor bestanden die nooit in het build-programma voorkomen daar toch worden
gecontroleerd.

De consequentie is belangrijk bij het beoordelen of een bestand getypeerd is: **nul diagnostische meldingen
onder `check:build-typecheck` betekent niet nul**. Het verwijderen van `@ts-nocheck` uit 26
bestanden liet zien dat 23 daarvan schoon waren in het build-programma; bij zestien daarvan
kwamen in het strikte programma ongeveer 120 implicit-any-fouten aan het licht. Controleer
beide voordat je een bestand schoon verklaart.

### Job: `quality-gate`

Wordt uitgevoerd na `lint` (het leest het ESLint-rapport van de lint-job), parallel aan de unit-shards en
`test-coverage`: het wacht niet op coverage. Blokkeert de merge bij een fout.

| Script                       | Valideert                                                                                                                                                                                              | Blokkerend                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `quality:collect`            | Genereert `quality-metrics.json` (ESLint-waarschuwing/foutaantallen uit het rapport van de lint-taak, OpenAPI- en i18n-UI-dekking; geen dekkingsrapport in deze taak)                                  | Ja (voorafgaand aan ratchet) |
| `quality:ratchet`            | Elke metriek in `quality-baseline.json`, behalve `coverage.*`, is niet verslechterd (`--allow-missing --except coverage.`; ESLint-waarschuwingen ≤ baseline)                                           | Ja                           |
| `check:duplication`          | Coderepetitie (jscpd@4) overschrijdt de baseline in `quality-baseline.json` niet                                                                                                                       | Ja                           |
| `check:complexity`           | Cyclomatische complexiteit op bestandsniveau overschrijdt de limiet niet (core ESLint `complexity` + `max-lines-per-function`)                                                                         | Ja                           |
| `check:cognitive-complexity` | Ratchet voor cognitieve complexiteit (`eslint-plugin-sonarjs`) — afzonderlijke ESLint-doorgang; CI voert beide samengevoegd uit als de enkele stap `check:complexity-ratchets`                         | Ja                           |
| `check:dead-code`            | Ratchet voor ongebruikte exports/bestanden (knip) verslechtert niet ten opzichte van de baseline                                                                                                       | Ja                           |
| `check:compression-budget`   | Budget voor compressiebenchmark — besparingsdrempels voor tokens per engine mogen niet verslechteren                                                                                                   | Ja                           |
| `check:type-coverage`        | Ratchet voor het percentage getypeerde code (`type-coverage`) verslechtert niet; neemt `typecheck:noimplicit:core` grotendeels over                                                                    | Ja                           |
| `check:codeql-ratchet`       | Het aantal open CodeQL-meldingen verslechtert niet (wordt gelezen via `gh api`; wordt zonder token netjes overgeslagen) — vernieuwingsfrequentie en handmatige trigger: zie "CodeQL-ratchet" hieronder | Ja                           |
| `check:type-scale-ratchet`   | Kit-typeschaal: groottes onder 12 px en `font-bold` in alleen `src/` nemen uitsluitend af (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ook in de pre-commit-hook                                   | Ja                           |

#### De dekkingsratchet wordt uitgevoerd in `test-coverage`

De `coverage.*`-metrics van `quality-baseline.json` worden niet beoordeeld in `quality-gate`. De
taak `test-coverage` ("Coverage") beoordeelt ze zelf, direct na de stap die het samengevoegde
rapport (`coverage/coverage-summary.json`) bouwt:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` behoudt de metrics waarvan de naam met het prefix begint, `--except <prefix>`
  behoudt elke andere metriek (`scripts/quality/lib/metric-filter.mjs`). Met `--only coverage.`
  leest de collector uitsluitend het dekkingssamenvattingsbestand: geen ESLint-walk en geen lintartefact, zodat `test-coverage` niet afhankelijk is van `lint`.
- De run in `test-coverage` is strikt: er is geen `--allow-missing`, dus een `coverage.*`-metriek van
  de baseline die het rapport niet bevat, laat de taak mislukken. Een filter dat geen baselinemetriek selecteert (een typefout in het prefix) sluit af met 2 in plaats van te slagen met nul metrics.
- Elke metriek van de baseline wordt door exact één van de twee taken beoordeeld;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` leest de baseline en `ci.yml` en
  faalt wanneer de twee segmenten elkaar overlappen of een metriek buiten beschouwing laten.

Waarom de splitsing: `quality-gate` wachtte vroeger op `test-coverage`, alleen om het dekkingssamenvattingsbestand te lezen. Daardoor kwam de volledige taak aan het einde van het kritieke CI-pad terecht, en zorgde `--allow-missing` ervoor dat een ontbrekend dekkingsrapport resulteerde in een overgeslagen dekkingsratchet. De deterministische ratchets worden nu uitgevoerd ongeacht wat er met de unit-shards of de dekkingstaak gebeurt. Een verslechtering van de dekking laat de taak `test-coverage` mislukken (controleer "Coverage"), en niet langer "Quality Ratchet".

#### Unitdekking: samengevoegd per shard

Elke `test-unit`-shard vouwt zijn eigen onbewerkte V8-dekking samen, en `test-coverage` vouwt de 16
resultaten samen tot het rapport dat de beslissing bepaalt. Bij elke gebeurtenis (een pull request, een push, een omni-queue-
kandidaat, `merge_group`, een dispatch):

- elke shard voert de suite uit met onbewerkte V8-dekking, verzegelt deze (`prepare-v8-coverage.mjs pack`),
  vouwt het verzegelde artefact samen tot één gedeeltelijke aggregatie (`prepare-v8-coverage.mjs merge-shard`,
  met de toelating, de verificatie en de vouw die `prepare` gebruikt) en uploadt dit als
  `coverage-partial-<attempt>-<shard>`. Het gedeeltelijke bestand bevat het verzegelde raw-manifest waarvan het is
  samengevouwen (`pack-manifest.json`, byte voor byte). Een geslaagde shard uploadt niets anders; een mislukte shard
  uploadt de onbewerkte bestanden nog steeds als `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` selecteert de producent van elke shard met `select-v8-coverage.mjs <receipt> 16
partial` (de recentste poging van de shard, geslaagd, met de verpakkings-, samenvoegings- en uploadstappen voltooid:
  de regel die de raw-artefacten volgden, onder het eigen receiptbeleid
  `v8-shard-partial-provenance-v1`), downloadt die 16 partials op artefact-id, vouwt ze samen
  (`prepare-v8-coverage.mjs combine`) en genereert het c8-rapport met de drempelwaarden en de bovenstaande
  dekkingsratchet.

Het faalt gesloten. `combine` stopt de job voordat c8 wordt uitgevoerd wanneer een partial ontbreekt, van een andere poging, run of kandidaat is, is gewijzigd (de gepakte of onbewerkte hash), een onbewerkt artefact is onder de naam van een partial, niet door het ontvangstbewijs is gekozen, onder een andere checkout-root dan de andere is samengevoegd, of onbewerkte invoer, bytes of kandidaatbronnen vermeldt die afwijken van het verzegelde manifest dat het bevat. `prepare` en `merge-shard` weigeren een partial onder de naam van een onbewerkt artefact, en elke verwachte shard moet geïnstrumenteerde coverage bevatten. De controle tegen het verzegelde manifest is declaratief: ze bewijst dat de partial en het manifest dat deze bevat overeenkomen, niet dat de partial uit die onbewerkte bestanden is samengevoegd. Een partial die is vervalst en opnieuw is verzegeld met een overeenkomend manifest slaagt dus, net zoals een vervalst onbewerkt artefact eerder slaagde. `tests/unit/build/v8-shard-partials.test.mjs` en
`tests/unit/build/v8-partial-selection.test.mjs` leggen de weigeringen vast;
`tests/unit/build/ci-coverage-per-shard.test.mjs` legt de workflow vast en voert de stappen van begin tot eind uit.

Gemeten op de echte runs (46251359087 en 46277472990): een partial is 25–29 MB groot, terwijl het onbewerkte artefact van de shard 2,6–2,8 GB groot was. Een shard duurt 40–70 s langer: `merge-shard` duurt 55–90 s en de upload van het onbewerkte bestand die deze vervangt duurde 15–26 s. De langzaamste gemeten shard met de merge erin duurde 27,8 minuten, ongeveer 7 minuten onder de `test-unit`-limiet van 35 (bij elke gebeurtenis). De merge-stap heeft twee limieten, zodat een vastgelopen merge de stap laat mislukken en de shard zijn onbewerkte bestanden toch behoudt: het commando draait onder `timeout --kill-after=30s 300` binnen de shell van de job, en de `timeout-minutes` van 6 minuten voor de stap blijft de vangnetlimiet van de runner-agent. Alleen de limiet van de agent werd niet bereikt toen shard 3 van kandidaat b156 vastliep (job 142010779551, 30 minuten later geannuleerd toen de joblimiet werd bereikt). De heap is 2048 MB per V8-isolate: de hoofdthread en maximaal 4 verificatiethreads blijven binnen de 16 GB van de runner, terwijl met 8192 MB elk 40 GB nodig was. De tijd wordt teruggewonnen in `test-coverage`: deze downloadt de onbewerkte artefacten niet langer (126–259 s; 211 MB aan partials in plaats van 21,8 GB), maakt niet langer eerst runner-schijfruimte vrij (52–147 s; een gehoste runner had 87 GB vrij voordat die stap werd uitgevoerd) en voert de onbewerkte samenvoeging niet langer uit, waardoor Merge + report + gate 711–764 s duurden; `combine` duurde 26–29 s.

**Eén verandering in de cijfers.** De samenvoeging per shard komt voor elke onbewerkte invoer overeen met de volledige samenvoeging wat betreft het uitvoeringsaantal op elke offset van elke functie (87.079 functies vergeleken in die run, geen enkele met een verschillend aantal), en hetzelfde geldt voor statements, regels en functies, die identiek waren. Ze komt niet overeen in de manier waarop aangrenzende bereiken genest worden: de mergebibliotheek voegt bij elke stap aangrenzende bereiken met hetzelfde aantal samen, waardoor de nesting afhangt van de volgorde waarin samples elkaar tegenkomen, en c8 telt één branch per bereik. In die run telde de samenvoeging per shard 1.360 meer gedekte branches en in totaal 1.359 meer branches: 84,86% werd 84,93% (+0,07 procentpunt). Dit is een eenmalige verschuiving in de methode, geen ruis: het herschikken van dezelfde invoer van de volledige samenvoeging veranderde het aantal branches met maximaal 5 op 10.838 in een steekproef van 159 onbewerkte bestanden. De coverage-ratchet verschuift hierdoor niet: `coverage.branches` (baseline 65,08, richting omhoog) faalt alleen bij een daling, en `--require-tighten` is adviserend terwijl `_policy.requireTighten` `false` is (de velocity-fase). De baseline wordt door de release opnieuw gemeten, nooit door deze wijziging.

**Hoe de omschakeling werd besloten.** Tot aan de omschakeling draaide de samenvoeging per shard in de schaduw op pull requests, naast de volledige samenvoeging, en `scripts/ci/compare-v8-coverage-shadow.mjs` vergeleek de twee (artefact `coverage-shadow-compare`, 14 dagen bewaard). De `acceptable`-voorwaarde vereiste ook dat de totalen van de branches binnen de gemeten volgorde-ruis bleven (0,05% van de referentie). Dat overschrijdt het bovenstaande nestingverschil per constructie, dus het criterium voor de omschakeling is `equivalent`: dezelfde invoer, scripts, functies en sourcemaps, hetzelfde aantal op elke offset, en identieke statements, regels en functies. De volledige samenvoeging
(`prepare`, die `select-v8-coverage.mjs` nog steeds bedient wanneer geen kind is opgegeven) en de vergelijking blijven beschikbaar voor lokaal gebruik: voeg dezelfde verzegelde onbewerkte artefacten op beide manieren samen en vergelijk ze.

**Bekende beperking.** Een partial bevat geen bewijs van transformaties, dus `combine` kan de layout van één shard van een bron niet projecteren op die van een andere: het weigert vooraf partials die onder verschillende checkout-roots zijn samengevoegd (`partial-checkout-roots-differ`). Gehoste runners checken uit onder één pad, dus shards daar verschillen nooit. De repositoryvariabele die de testshards van een pull request naar de self-hosted slots stuurt (uitgeschakeld sinds 2026-10-28), voert ze uit onder verschillende paden: wanneer deze is ingeschakeld, faalt de Coverage-job van elke dergelijke pull request met die weigering totdat partials dat bewijs bevatten (`docs/ops/RUNNER_BOX.md`).

Er is één geval bekend dat de uitvoeringsaantallen verandert: een sample op functieniveau (zonder blokdetails) dat een aantal bevat. V8 rapporteert functies zonder blokdetails alleen wanneer ze nooit zijn uitgevoerd, en in 171 duizend echte functiesamples verscheen er geen enkele met een aantal; de incrementele samenvoeging zou het aantal van de eerste twee van dergelijke samples behouden, waardoor het resultaat zou afhangen van welke samples elkaar het eerst tegenkomen.

### Job: `quality-extended`

Gemengde job, zonder `continue-on-error` op jobniveau: een stap die `--ratchet` doorgeeft, laat de job mislukken bij een gemeten regressie ten opzichte van `quality-baseline.json`. Alleen `check:circular-deps` en de installatiestap van de scanner zijn adviserend (`continue-on-error: true` op stapniveau). De externe scanners worden geïnstalleerd via `gh release download`; `check:secrets` slaat zichzelf over (exit 0) wanneer gitleaks ontbreekt, terwijl `check:vuln-ratchet`, `check:workflows` en `check:openapi-breaking` gesloten falen wanneer hun meting ontbreekt.

| Script                   | Valideert                                                                                                                                                                                                                     | Blokkerend                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:circular-deps`    | Geen circulaire afhankelijkheden (dpdm)                                                                                                                                                                                       | **Advisory**                                        |
| `check:bundle-size`      | De bundelgrootte overschrijdt de limiet niet; een niet-meetbare grootte leidt ook tot een fout                                                                                                                                | **Blocking with --ratchet**                         |
| `check:secrets`          | Scannen op geheimen (gitleaks) — wordt overgeslagen als het binaire bestand ontbreekt                                                                                                                                         | **Blocking with --ratchet**                         |
| `check:vuln-ratchet`     | Kwetsbaarheden in afhankelijkheden (osv-scanner) nemen niet toe — `--ratchet` mislukt als INCOMPLETE (exit 2) wanneer er niet gemeten is                                                                                      | **Blocking with --ratchet**                         |
| `check:workflows`        | Workflow-lint (actionlint + zizmor); ontbrekende/defecte scanners, ongeldige rapporten of een ontbrekende ratchet-baseline leiden tot INCOMPLETE. Geldige bevindingen volgen het geselecteerde strict/advisory/ratchet-beleid | Uitvoering vereist; zizmor ratchet blokkerend in CI |
| `check:openapi-breaking` | Openbaar API-contract tegen vastgezette event-commits (PR-merge-base, push ervoor, merge-group-base; geplande/handmatige checkout van de eerste parent); verplichte meting faalt gesloten                                     | **Blocking with --ratchet**                         |

### Job: `docs-sync-strict`

Wordt uitgevoerd voor documentatie- of codewijzigingen in toegelaten PR's naar `main` of `release/**`. Blokkeert de merge bij een fout.
De job `docs-gates` in `quality.yml` voert voor die wijzigingen ook `check:docs-all` uit.

| Script                         | Valideert                                                                                                                                                                                 | Blokkerend                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | Metapoort die de 6 onderstaande subpoorten opeenvolgend uitvoert                                                                                                                          | Ja                        |
| ↳ `check:docs-sync`            | Consistentie van CHANGELOG- en OpenAPI-versies, strikte `llm.txt`-spiegels wanneer de PR de root bewerkt, en volledige spiegelcontroles in release-modus                                  | Ja                        |
| ↳ `check:docs-counts`          | Aantallen in proza (aantal providers, aantal migraties, enz.). Twee modi: `pr` voor feature-PR's, `release` elders — zie "Afgeleide waarden" hieronder                                    | Ja                        |
| ↳ `check:env-doc-sync`         | Elke env-var in `.env.example` is gedocumenteerd in een documentatietabel, en vice versa                                                                                                  | Ja                        |
| ↳ `check:deprecated-versions`  | Markeert versies die expliciet aan OmniRoute worden toegeschreven (3.6.x en eerder). Negeert datums.                                                                                      | Alleen met `--strict`     |
| ↳ `check:doc-links`            | Interne markdown-links in documentatie verwijzen naar bestaande bestanden (`[text]`/`(path)`-vorm)                                                                                        | Ja                        |
| ↳ `check:fabricated-docs`      | Routes, env-vars, CLI-opdrachten, hooknamen en bestandspaden die in documentatie worden genoemd, bestaan in de codebase. Harde poort via `--strict`; zonder vlag wordt de fout genegeerd. | Ja (via `--strict` in CI) |
| `check:cli-i18n`               | CLI-`t()`-sleutels bestaan in `bin/cli/locales/en.json` (beide modi); pariteit van pt-BR / zh-CN / zh-TW met `en.json` alleen in release-modus                                            | Ja                        |
| `check:openapi-coverage`       | De OpenAPI-specificatie dekt ten minste een geratchete ondergrens van echte routes                                                                                                        | Ja                        |
| `check:openapi-security-tiers` | Security-tierannotaties in `openapi.yaml` zijn consistent met de classificaties van `routeGuard.ts`                                                                                       | **Advisory**              |
| `check:openapi-routes`         | Elk pad in `openapi.yaml` verwijst naar een echte `route.ts` (anti-hallucinatie)                                                                                                          | Ja                        |
| `check:docs-symbols`           | Elke `/api/...`-verwijzing in `docs/**/*.md` verwijst naar een echte `route.ts` (anti-hallucinatie)                                                                                       | Ja                        |
| `i18n translation drift`       | Spiegels van `docs/i18n/**` tegenover `.i18n-state.json` — advisory op PR's (spiegels worden vernieuwd door de vertaalgolf), strict bij push en elke nacht                                | **Advisory** op PR's      |

#### Vertaalspiegels zijn afgeleide bestanden (PR-modus versus release-modus)

De vertaalgolf (`docs/i18n-*` / `chore/i18n-*`, inclusief de geplande
`i18n-mirror-refresh.yml`) en de release-refresh herschrijven vertaalde mirrors en `.i18n-state.json`.
Feature-PR's die de root-`llm.txt` wijzigen, committen ook de mechanische kopieën ervan. De mirror-gates
bepalen hun modus via `scripts/check/lib/gateMode.mjs` in deze volgorde: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, daarna de Actions-gebeurtenis. Lokale runs gebruiken standaard `release`.

- `check:docs-sync` voert elke controle uit in release-modus. De PR-modus controleert package.json/OpenAPI
  versies, root-CHANGELOG-kopteksten en vervangen documentatie. Een head-branch die in
  `config/quality/derived-paths/*.json` als vertaalwriter is gedeclareerd, voert beide mirror-controles
  strikt uit. Een PR die `llm.txt` of de kopieën ervan wijzigt, voert de strikte `llm.txt`-controle uit,
  en een PR die vertaalde CHANGELOG-mirrors wijzigt, voert de strikte CHANGELOG-controle uit. Beide
  documentatiejobs gebruiken de eerste parent van de Actions-PR-mergecommit als diff-basis. Wanneer een
  PR de root-`llm.txt` wijzigt, voer je `node scripts/i18n/sync-llm-mirrors.mjs` uit en commit je de
  uitvoer samen met de root-wijziging. Voor andere PR's staat de consistentiecontrole overgeërfde
  `llm.txt`-afwijkingen toe wanneer elke mirror bestaat, het `---`-scheidingsteken behoudt en ofwel de
  root-body bevat, ofwel de body die de meeste mirrors gemeen hebben.
- `check:pr-derived-paths` staat deze mechanische kopieën naast een wijziging van de root-`llm.txt` toe
  wanneer de gecommitte kopieën overeenkomen met de copier-uitvoer van de basisversies, inclusief hun
  locale-kopteksten. Voor andere vertalingen blijven de bestaande regels voor afgeleide families gelden.
- De pre-commit-hook voert `check-docs-sync.mjs --mode=pr` uit, omdat een gewone lokale run standaard
  de release-modus gebruikt, waarin een verouderde mirror die van de basis is overgeërfd elke volgende
  commit zou blokkeren totdat de vertaalgolf wordt uitgevoerd. Dezelfde regel geldt voor elke
  modusbewuste gate die door een Husky-hook wordt uitgevoerd, waarbij de hook `--mode=pr` doorgeeft en
  runs in release-modus het strikte oordeel leveren.
- Unit-tests voor mirror-inhoud (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — de release-modus controleert elke locale. De PR-modus controleert alleen de
  mirrors die volgens `.i18n-state.json` actueel zijn met de Engelse bron (de hash van het volledige
  bestand, of de vastgelegde sectiehash van de sectie waarop de test zich richt) en slaat de verouderde
  over met een reden. De provenance-controles van `target_hash` worden in beide modi voor elke locale
  uitgevoerd. Versheid geldt per `## `-sectie; de unit `run-translation.mjs` hasht; een lange sectie
  (de gate-inventaris van dit bestand beslaat ongeveer de helft ervan) betekent dat elke wijziging
  daarin die mirrors verouderd maakt, en dat hun PR-modus-asserties ze overslaan tot de volgende golf.
  Een anker dat de Engelse bron niet langer bevat, valt terug op vergelijking van het volledige bestand.
- `i18n translation drift` — adviserend op PR's, strikt bij push, 's nachts en bij de release-cut, zodat
  een verouderde mirror niet in een release kan worden opgenomen.

`scripts/i18n/sync-llm-mirrors.mjs` (ook geëxporteerd als `syncLlmMirrors()`, met `--dry-run`)
herschrijft de `llm.txt`-mirrors in de PR die hun bron wijzigt. De release-refresh, de vertaalgolf en
de geplande `i18n-mirror-refresh.yml` voeren dit ook uit. De geplande refresh detecteert overgeërfde
afwijkingen met een dry run en synchroniseert kopieën vóór `check:docs-all`.

De twaalf README-SVG's onder `docs/diagrams/` worden gegenereerd (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` genereert ze allemaal opnieuw). Elk heeft een unit-test die bytes vergelijkt
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) en faalt wanneer het gecommitte bestand in
release-modus verouderd is; in een PR beoordeelt `check:generated-artifacts` een SVG die de PR wijzigt,
terwijl de afwijking van de basis wordt overgelaten aan de release-refresh (zie [Gegenereerde bestanden
en afgeleide baselines die bij de release worden geschreven](#generated-files-and-derived-baselines-written-at-release)) — en `check:docs-counts` leest canonieke getallen uit hun `<text>`-nodes — en daarom houdt de
omlijningsstap elke omlijnde tekenreeks in het bestand als onzichtbare `<text>`. De controle op canonieke
SVG-getallen leest de bestanden die in `SVG_DIAGRAM_FILES` staan
(`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` en `tier-flow-light.svg`; de claims over
free-forever, catalog-entry, recurring-pool en scoring-factors lezen ook
`promise-pillars.svg`, `free-tier-budget.svg` en `strategies-grid.svg`. De aantallen die deze
generatoren tekenen (totaal aantal providers, MCP-tools, routeringsstrategieën, free-forever-providers,
…) komen uit de facts-snapshot `docs/reference/derived-facts.json` via `scripts/docs/readmeFacts.mjs`,
niet uit literals, zodat het opnieuw genereren van een diagram op elke branch het gecommitte bestand
reproduceert. `free-tier-budget.svg` tekent zijn rijen uit dezelfde snapshot
(`code.freeTierBudget`, de catalogussamenvatting die de facts-probe vastlegt), zodat een wijziging aan
`FREE_MODEL_BUDGETS` de kaart bij de volgende refresh bereikt in plaats van CI rood te laten worden.

### Afgeleide waarden: de gate-modi `pr` en `release`

Een feature-PR schrijft nooit een waarde die afhangt van de toestand van zijn basis: aantallen providers,
migraties, MCP-tools en strategieën, de README-SVG-getallen, de facts-snapshot. Eén stap berekent ze
allemaal opnieuw, `npm run release:refresh-derived`, uitgevoerd door de release en door de nightly
derived-refresh-PR. Dus **tussen releases loopt de basis doelbewust achter op de live code**, en een gate
of test die de tree met de live code zou vergelijken, zou rood zijn op elke PR nadat een sibling een
provider heeft toegevoegd. De gates die afgeleide waarden beoordelen, draaien daarom in een van twee
modi, bepaald door `scripts/check/lib/gateMode.mjs` (eerste overeenkomst wint):

1. `--mode=pr|release` op de opdrachtregel;
2. de omgevingsvariabele `OMNIROUTE_GATE_MODE` (`pr` of `release`);
3. automatisch, op basis van de GitHub Actions-gebeurtenis: een `pull_request` waarvan de head niet `release/v*` is,
   een `merge_group` of een push naar `omni-queue/**` → `pr`; al het overige (push, schedule,
   dispatch, de release-PR `release/v* → main`, elke lokale uitvoering) → `release`.

Wat `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) in elke modus laat mislukken:

| Modus     | Mislukt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Vereist de actuele feiten |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | Elke controle, met strikte gelijkheid ten opzichte van de uit de boom verzamelde feiten (het gedrag dat de gate altijd heeft gehad): een verouderde telling, versie, dekkingsondergrens of SVG-waarde is een STRICT-afwijking                                                                                                                                                                                                                                                                                                   | Ja                        |
| `pr`      | Alleen wat de wijziging heeft gedaan, vergeleken met de PR-basis met dezelfde claim-extractors: (1) een beheerde waarde die voor die controle en dat bestand niet in de basis bestond ("PR heeft een beheerd getal gewijzigd — herstel de regel naar de tekst uit de basis"); (2) een vereiste claim die de basis bevatte maar die in de head ontbreekt. Inhoudsinvarianten waarvoor geen feiten nodig zijn, worden uitgevoerd zoals in de release-modus; alleen voor release geldende controles worden vermeld en overgeslagen | Nee                       |

De agent-instructiebestanden bevatten helemaal geen afgeleide telling: `AGENTS.md`, `llm.txt` (en de
kopieën daarvan in `docs/i18n/*/llm.txt`), de bs-`AGENTS.md`-fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` en elk `skills/*/SKILL.md` verwijzen naar de bron (bijvoorbeeld
`ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) en naar
`npm run facts`. De invariant "Geen afgeleide tellingen (agent-instructiebestand …)" laat in beide
modi een telling mislukken (providers, migraties, MCP-tools en scopes,
routeringsstrategieën, scoringsfactoren, mode packs), zodat het vernieuwen van de release nooit een
instructiebestand hoeft te herschrijven.

In de modus `pr` mogen de writer-branches beheerde waarden wijzigen: `chore/derived-*` (de nachtelijke
vernieuwings-PR), `release/v*` en de vertaalrondes `docs/i18n-*` en `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue-batches (`merge_group`, Mergify-drafts,
`omni-queue/**`) worden niet opnieuw beoordeeld: ze voegen PR's samen die de gate al afzonderlijk
heeft beoordeeld.

Exitcodes: `0` schoon · `1` STRICT-afwijking (of soft-afwijking met `--strict`) of een schending van
een beheerde waarde · `2` infrastructuur — de codefeiten konden niet worden verzameld (de tsx-probe
is mislukt of verlopen; de time-out is `OMNIROUTE_FACTS_TIMEOUT_MS`, standaard 600000 ms) of, in CI,
de basis van het PR-diff kon niet worden bepaald. Een exitcode 2 is nooit een documentatieafwijking:
voer de job opnieuw uit of herstel de omgeving.

Waar elke modus wordt uitgevoerd:

| Waar                                                                                                                          | Modus                                                                                                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature-PR — taak `ci.yml` `docs-sync-strict`, stap "Docs accuracy" in `quality.yml`                                          | `pr` (automatisch); de taak geeft de basis door als `BASE_SHA` en checkt uit met `fetch-depth: 2`                                                                                                                                |
| `merge_group`, kandidaten van `omni-queue/**`, de volledige gate-lijst van de merge train                                     | `pr`                                                                                                                                                                                                                             |
| Release-PR (`release/v* → main`), pushes, geplande en handmatige runs                                                         | `release`                                                                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                                  | HARD-items draaien met `OMNIROUTE_GATE_MODE=pr` ("heeft de basis iets stukgemaakt?"); het DRIFT-item `derived-refresh` draait `npm run release:refresh-derived -- --check` (strikte weergave, opent nooit een basis-rode status) |
| Release (`/generate-release` fasen 0a en 1; de skill-bedrading is een afzonderlijke, door de eigenaar goedgekeurde wijziging) | `npm run release:refresh-derived` schrijft de afgeleide bestanden; de eigen checks van de release-PR draaien vervolgens in de modus `release`                                                                                    |
| `nightly-derived-refresh.yml` (dagelijks, hoogste `release/vX.Y.Z`, overgeslagen tijdens release-freeze)                      | `npm run release:refresh-derived -- --profile=nightly`; bij een diff houdt het ÉÉN PR open vanaf `chore/derived-refresh`; voegt nooit samen                                                                                      |

De onderliggende opdrachten:

- `npm run facts` drukt elk afgeleid getal af als JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` drukt één waarde af, `--snapshot` leest de vastgelegde snapshot in plaats van
  de live tree. Exit 2 wanneer de facts niet kunnen worden verzameld.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) berekent de afgeleide
  bestanden in één keer opnieuw, in deze volgorde (stap-id's voor `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (de snapshot), `docker-pulls`, `numbers`
  (het herschrijfplan van de counts-gate toegepast op de documentatie en vervolgens doorgevoerd naar de
  `docs/i18n/`-spiegels), `readme-diagrams`, `skills` (gegenereerde `SKILL.md`), `e2e-timings` (overgeslagen totdat de tree
  `syncE2eTimings` bevat), `ui-keys` (verwijdert sleutels die uit `en.json` zijn verwijderd en zet met
  `--rewritten-since=<ref>` — standaard `origin/main` — Engelse waarden die sinds de laatste release zijn
  herschreven opnieuw in de wachtrij; de waarden worden in dezelfde run vertaald door de backend die
  in de omgeving of in `.env` is geconfigureerd (`OMNIROUTE_TRANSLATION_*`, alleen die sleutels worden gelezen) of door de
  Google-engine. Zonder backend schrijft deze nooit `__MISSING__`-markeringen: het releaseprofiel
  mislukt, de nightly-run slaat de sleutels over en `--allow-untranslated` schrijft ze bewust), `llm-mirrors` en `verify-generated` (na een schrijfactie moeten
  `check:generated-artifacts` en `check:agent-skills-sync` in de release-modus slagen; overgeslagen in `--check` en wanneer
  `--only` deze stap uitsluit; een fout is exit 2). De
  stap `changelog` is opt-in (`--with-changelog`, alleen releaseprofiel). `--profile=nightly`
  wijzigt nooit een versieclaim. Met `-- --check` schrijft de opdracht niets en eindigt deze met 1 wanneer een bestand
  zou wijzigen of wanneer een beheerde waarde handmatig moet worden bewerkt (beide worden vermeld); exit 2 bij een
  infrastructuurfout. `--json` drukt het resultaat af als JSON. De stap `docker-pulls` telt de
  pull-aantallen van `diegosouzapw/omniroute` en `cheaperinference/omniroute` op Docker Hub op en schrijft de
  opgemaakte badge naar `docs/badges/docker-pulls.json`. De stap wordt overgeslagen in `--check` en
  de refresh gaat door met het bestaande badgebestand intact als een Docker Hub-aanvraag mislukt.
- `docs/reference/derived-facts.json` is de snapshot van de facts die bij de laatste refresh zijn gebruikt. Alleen
  de refresh schrijft dit bestand. De README SVG-generatoren lezen het in, en unit-tests tijdens PR's vergelijken de
  vastgelegde documentatie en gegenereerde bestanden ermee — nooit met de live code. De enige live vergelijking van
  de suite is "de release-refresh sluit de cyclus" in
  `tests/unit/check-docs-counts-sync.test.ts`: met de live facts laat het herschrijfplan van de refresh
  dat in het geheugen wordt toegepast geen STRICT-drift over die niet wordt gemeld, en verandert opnieuw plannen niets.

Lokaal reproduceren (een lokale run gebruikt standaard `release`):

```bash
npm run check:docs-counts                                       # release: strikt, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # waarop een feature-PR wordt beoordeeld
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # wat de release zou herschrijven
```

Zonder een oplosbare basis (geen `BASE_SHA`/`BASE_REF`, geen lokale `origin/release/v<version>`) geeft een lokale
`pr`-run een waarschuwing en wordt de diff overgeslagen in plaats van dat de run mislukt.

### Taak: `i18n-ui-coverage`

| Script                            | Valideert                                                                                                                                                                                                     | Blokkerend               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | Dekking van UI-i18n-sleutels is ≥ 65%                                                                                                                                                                         | Ja (beide modi)          |
| `check:ui-icu`                    | Elk bericht van elke UI-catalogus wordt gecompileerd met `IntlMessageFormat`                                                                                                                                  | Ja (beide modi)          |
| `check-ui-value-drift` (inline)   | Een herschreven Engelse **waarde** laat geen verouderde vertaling achter                                                                                                                                      | Ja (alleen releasemodus) |
| `check-new-key-coverage` (inline) | Een **nieuwe** Engelse sleutel is in elke locale vertaald — een `__MISSING__:`-markering wordt afgewezen                                                                                                      | Ja (alleen releasemodus) |
| `check-key-completeness` (inline) | Elke UI-catalogus (en, met `--catalog=cli`, elke CLI-catalogus) bevat exact de sleutelset van zijn `en.json`; in de modus `pr` vergelijkt elke catalogus die de PR heeft gewijzigd zichzelf met de merge-base | Ja (beide modi)          |
| `check-translation-ratio`         | De verhouding echte vertalingen per locale (identiek aan Engels / placeholder / ontbrekend buiten de allowlist) mag `config/quality/i18n-translation-baseline.json` + speling niet overschrijden              | Ja (alleen releasemodus) |

Vereist `fetch-depth: 0` — de value-drift-gate vergelijkt `en.json` met de merge-base.

**Twee modi (sinds 2026-11-13).** Een feature-PR voegt sleutels toe aan of herschrijft sleutels in `en.json` (en
`bin/cli/locales/en.json`) en wijzigt geen andere locale; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) laat een feature-PR die dat wel doet
falen. De andere locales worden eenmaal per release voltooid door `release:refresh-derived`, die
`syncUiKeys()` aanroept in `scripts/i18n/sync-ui-keys.mjs` (ontbrekende sleutels toevoegen, verwijderde sleutels
opschonen, vertalingen van herschreven Engelse tekst markeren met `rewrittenSinceRef`, vertalen), of door een
vertaalgolf. De gates lezen de modus uit `scripts/check/lib/gateMode.mjs`: in de modus `pr` (feature-PR's,
`merge_group`, `omni-queue/**`) geven de bovenstaande gates voor de releasemodus `SKIP reason=pr-mode` weer en
beëindigen ze met 0; in de modus `release` (de release-PR, pushes naar `main`, `workflow_dispatch`, lokale
runs) zijn ze zoals voorheen strikt, en op de release-PR krijgen de diff-bewuste gates `BASE_REF=origin/main`,
zodat ze elke sleutel beoordelen die de cyclus heeft toegevoegd of herschreven. Bekijk lokaal het oordeel van
de feature-PR met `--mode=pr`.

Een PR die in de modus `pr` nog steeds locale-catalogi wijzigt (een vertaalslag, de release-refresh, een
vertalingscorrectie) wordt niet overgeslagen: `check-key-completeness` beoordeelt elke catalogus die de PR heeft
gewijzigd ten opzichte van dezelfde catalogus op de merge-base (`scripts/i18n/lib/touched-catalogs.mjs`) en
faalt bij een sleutel die de catalogus heeft verloren, een sleutel die `en.json` niet bevat, een echte
vertaling die is veranderd in een `__MISSING__:`-markering of in de Engelse tekst, of een waarde die niet langer
de placeholders/tags interpoleert van een Engelse tekenreeks die de PR niet heeft gewijzigd. Een nieuwe catalogus
in de PR moet de volledige sleutelset van `en.json` bevatten. Daarmee wordt voor de catalogi die een PR wijzigt
afgedekt wat de ratio- en CLI-parity-gates zouden zien.

De unit-tests voor locale-pariteit (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) volgen dezelfde modi via `tests/_helpers/localeParityMode.ts`: in de modus
`pr` slaan ze assertions voor sleutelpariteit over en laten ze de placeholder-pariteit van sleutels waarvan het
Engels sinds de merge-base is gewijzigd over aan de release-refresh (elke sleutel wanneer de ondiepe checkout
van de unit-testjob deze niet kan lezen). Die helper is de **enige** toegestane modusafhankelijke overslaan:
`check:test-masking` telt `.skip(` en `{ skip: true }`, maar niet het berekende
`{ skip: "<reason>" }` dat het retourneert, dus `tests/unit/locale-parity-mode.test.ts` legt de lijst vast van
tests die deze helper mogen gebruiken — er een toevoegen is een beoordeelde wijziging aan die lijst.

#### `check-ui-value-drift` — gate voor verouderde vertalingen

Vangt de ene i18n-regressie op die de andere gates structureel niet kunnen zien: een Engelse waarde
wordt herschreven en de vertalingen die van het _vorige_ Engels zijn afgeleid blijven achter, waardoor
niet-Engelstalige gebruikers zelfverzekerd geformuleerde, maar inmiddels onjuiste tekst blijven lezen.

Dit is daadwerkelijk uitgebracht. `oauthModal.googleOAuthWarning` werd herschreven toen de Antigravity
login-helper werd toegevoegd (#5203); **39 van de 43 locales** behielden tekst die operators vertelde de
"volledige URL te kopiëren en hieronder te plakken" — een flow die voor die provider niet kan worden voltooid.
Dit bleef onopgemerkt tot #8463, omdat:

- `sync-ui-keys` alleen sleutels aanvult die **ontbreken**, nooit sleutels die **verouderd** zijn;
- `check-ui-keys-coverage` de aanwezigheid van sleutels telt, waardoor een verouderde vertaling als gedekt scoort;
- `check-translation-drift` de documentatiespiegelbestanden `docs/i18n/<locale>/**.md` bijhoudt —
  het leest nooit `src/i18n/messages/*.json`. Het draait in job `docs-sync-strict`: adviserend op PR's,
  strikt bij pushes en nightly; de vertaalslag vernieuwt de spiegels, niet de feature-PR.

**Diffbewust, niet gebaseerd op een baseline.** Het vergelijkt `en.json` op het mergepunt met de
werkboom; voor elke sleutel waarvan de Engelse waarde is gewijzigd, is elke locale die nog een
ongewijzigde vertaling bevat verouderd. Dit **bevriest bestaande achterstand** bewust — een diff kan
niet onthullen van welk oud Engels een vertaling op lange termijn afkomstig was, dus de gate beoordeelt
alleen wat door de huidige wijziging wordt geraakt. Het alternatief (een baseline met een hash per
sleutel) zou een gegenereerd bestand van ongeveer 600 KB kosten, 3× zo groot als de grootste
bestaande baseline, en bij elke i18n-PR wijzigen.

Er zijn twee manieren om hieraan te voldoen:

1. werk de getroffen vertalingen bij, of
2. stel ze in op `__MISSING__:<new english>` — de runtime levert vervolgens het gecorrigeerde Engels
   (`src/i18n/request.ts::deepMergeFallback`, #7258) en de sleutel wordt in de wachtrij voor vertaling geplaatst.

Als de **betekenis** van de tekenreeks is gewijzigd, geef dan de voorkeur aan het **hernoemen van de sleutel**:
een nieuwe sleutel kan geen verouderde vertaling overnemen. Dat is het patroon dat #8463 gebruikte.

```bash
npm run i18n:check-value-drift          # strikt (wat CI uitvoert)
npm run i18n:check-value-drift:warn     # alleen rapporteren
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

De opdracht eindigt met 0 en `SKIP reason=base-unresolved` wanneer de basiscatalogus niet kan worden gelezen
(ondiepe clone zonder de base-ref), naar analogie van `check-openapi-breaking`. Alleen in releasemodus:
een feature-PR herschrijft het Engels en stopt daar; de releasevernieuwing markeert de vertalingen die zijn
achtergelaten (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, met dezelfde
`findStaleTranslations`).

### Taak: `i18n`

Volledige i18n-validatiematrix (één taak per locale). De volledige taak is adviserend.

| Script                          | Valideert                               | Blokkerend                                                        |
| ------------------------------- | --------------------------------------- | ----------------------------------------------------------------- |
| `validate_translation.py quick` | Volledigheid van vertalingen per locale | **Adviserend** (`continue-on-error: true` voor de volledige taak) |

### Taak: `pr-test-policy`

Wordt alleen uitgevoerd voor pull requests.

| Script                 | Valideert                                                                                                                                               | Blokkerend |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PR's die productiecode wijzigen in `src/`, `open-sse/`, `electron/` of `bin/` moeten tests bevatten of bijwerken (Harde regel #8)                       | Ja         |
| `check:test-masking`   | Gewijzigde testbestanden verminderen het netto aantal assertions niet en voegen geen tautologieën zoals `assert.ok(true)` toe                           | Ja         |
| `check:pr-evidence`    | De PR-beschrijving verwijst naar test-/VPS-bewijs voor de wijziging (mechaniseert Harde regel #18 door PR-proza te doorzoeken — kwetsbaar, zie Backlog) | Ja         |

### Taak: `test-vitest`

Wordt uitgevoerd na `build`. Blokkeert de merge bij een fout.

| Suite            | Valideert                                                | Blokkerend                                                                                                                |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-server (110 tools), autoCombo, cache — vitest-runner | Ja                                                                                                                        |
| `test:vitest:ui` | UI-componenttests — vitest-runner                        | **Blokkerend** — bestaande fouten zijn expliciet uitgesloten in `vitest.config.ts`; nieuwe fouten laten de taak mislukken |

### Taak: `test-doc-pinned`

Wordt uitgevoerd bij een pull request zonder code die documenten of berichtencatalogi wijzigt
(`code != 'true'` en `docs == 'true'` of `i18n == 'true'`). Blokkeert de merge bij een fout
(toelatingsvoorwaarde `pr-without-code`, die overeenkomt met de `if` van de taak).

Zo'n PR slaat de unit-, Vitest- en integratietaken over, maar sommige tests lezen een document of een
catalogus als bestand (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Tot 2026-11-28 werden deze alleen uitgevoerd in de omni-queue-batch, waar een
docs-PR die er één brak de hele batch rood maakte.

| Script                                        | Doet                                                                                                                                                 |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Geeft de bijgehouden testbestanden weer die een gewijzigd document of een gewijzigde catalogus noemen, of een map die deze bevat                     |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Voert die lijst uit met de opdrachten van `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` en `test:vitest:ui`, gelezen uit `package.json` |

De gewijzigde bestanden worden gelezen uit de mergecommit van de pull request, waarbij de eerste ouder
wordt vergeleken met de merge (`git diff --name-only --no-renames HEAD^1 HEAD`): wat de PR boven op de
basistip wijzigt, met beide paden van een hernoeming. De taak benoemt geen event-SHA en haalt niets op,
en mislukt als de checkout geen merge met twee ouders is.

Een test noemt een bestand via een padliteral, via een import (relatief, of via de aliassen `@/` en
`@omniroute/open-sse/`), of via een template met interpolatie, waarbij de statische map meetelt
(`docs/i18n/${locale}/...` noemt `docs/i18n`). Eén niveau aan helpers wordt gevolgd: een niet-testmodule
onder `tests/` of `scripts/` die het gewijzigde bestand noemt, koppelt elke test die deze importeert of
het pad ervan noemt. Bij de selectie wordt er bewust voor gekozen eerder een test te veel uit te voeren.
Een bestand dat door geen enkele suite van deze taak wordt verzameld (een e2e-specificatie, een test van
een subpakket) wordt in het taakoverzicht vermeld en niet uitgevoerd.

Een lege selectie beëindigt de job vóór elke installatie. Als er code in de diff staat, slaat de job het volgende over: de
unit-, Vitest- en integratiejobs voeren elke test uit.

Wat de selectie nog steeds niet kan zien en daarom nog steeds alleen in de batch wordt uitgevoerd:

- een document dat via twee of meer helpmodules wordt bereikt (een helper van een helper);
- een document dat wordt gelezen door een script dat de test start zonder het pad naar het script als literal te vermelden,
  of door een module onder `src/` of `open-sse/` die door de test wordt geïmporteerd.

### Nachtelijke workflows (gepland, adviserend)

Deze worden uitgevoerd volgens een cron-schema (en met `workflow_dispatch`), nooit op PR's. Ze zijn allemaal adviserend.

| Workflow               | Valideert                                                                                                                                                                       | Blokkerend     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | fast-check-propertytests met een willekeurige seed + een hoog aantal uitvoeringen                                                                                               | **Adviserend** |
| `nightly-resilience`   | heap-groei-gate, chaos-fault-injectie, k6-load/soak                                                                                                                             | **Adviserend** |
| `nightly-llm-security` | promptfoo-injectiebewaking (blokkeermodus) + garak-probes (overgeslagen zonder provider-secret)                                                                                 | **Adviserend** |
| `nightly-schemathesis` | OpenAPI-contractfuzzing (schemathesis) tegen een live OmniRoute met `docs/openapi.yaml` — brengt specificatieovertredingen / niet-afgehandelde 500's aan het licht (Fase 8 B.4) | **Adviserend** |
| `nightly-mutation`     | Stryker-mutation-testscore over de snelle unit-lane — overlevende mutanten brengen zwakke assertions aan het licht                                                              | **Adviserend** |
| `nightly-compat`       | Node-engine-compatibiliteitsmatrix voor de ondersteunde bereiken van `engines.node`                                                                                             | **Adviserend** |

Prestatiebaselines (heap, TTFB, buildtijd) worden geregistreerd, maar niet als gate gebruikt: zie [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Snelheidsfase (2026-08-30 → v4.0 LTS): elke basislijn wordt met 20% losgemaakt

Beslissing van de eigenaar (30-08-2026): tot de modularisering van v4.0 is de verzendsnelheid belangrijker dan het vasthouden van de schuldengrens. Elk** numeriek** De ratelbasislijn werd in één controleerbare passage met 20% losgemaakt en de fase wordt verklaard in `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Wat is er veranderd                                                                                                                                                                                  | Waar                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lager-is-beter telt × 1,2, hoger-is-beter percentages ÷ 1,2 (dekkingsvloer 60 behouden, `eslintErrors` blijft 0, `eslintWarnings` 0 → 20% van het bevroren onderdrukkingsaantal) | `quality-baseline.json` (`_relax_velocity_2026_08_30` -notitie vermeldt elke vóór → erna)              |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                     | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, elke `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                  | `file-size-baseline.json`                                                                              |
| per bestand / per TS-code telt × 1.2                                                                                                                                                                 | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                  | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` wordt adviserend terwijl `_policy.requireTighten === false`                                                                                                                      | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nachtelijke `bank-ratchet-shrinks` -pauzes (het zou de gemeten krimp opvangen en de hoofdruimte ongedaan maken)                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

Toelatingslijsten (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) zijn dat wel** niet** begrotingen en werden niet aangeraakt. Pass/fail beleidspoorten (geheimen, SQL regels, docs/env contract, i18n-pariteit, eenheidstests) zijn ongewijzigd — een rode test is nog steeds een rode test.

**Gereedschap**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — de eenmalige ontspanning (`scripts/quality/relax-baselines.mjs`); weigert twee keer met hetzelfde briefje te rennen.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — meet elke numerieke poort op de manier waarop CI dat doet en drukt de resterende vrije ruimte per poort af (`scripts/quality/baseline-headroom.mjs`). De nachtelijke `baseline-headroom` taak publiceert de tabel in het overzicht van de workflowrun en uploadt het JSON/Markdown rapport als `baseline-headroom-<run_id>`, dat 90 dagen wordt bewaard. Waarschuwings- en kritieke rijen identificeren poorten binnen 10% van hun limiet of er al overheen. Bekijk deze rapporten als een vroege waarschuwing voor budgetten die worden verbruikt; inspecteer de `_rebaseline_*` aantekeningen van de overtredende poort. De taak creëert of actualiseert niet langer een permanent probleem; #12149 bewaart de eerdere rapportgeschiedenis.

**Nieuwe codemodus (Clean-as-You-Code) — sinds 30-08-2026, alleen PR fast-path**

Bij `pull_request` gebeurtenissen geeft `quality.yml` `--base-ref <PR base SHA>` door aan `check:file-size`, `check:complexity-ratchets` en `check:dead-code`. Voor `check:complexity-ratchets` en `check:dead-code` vergelijkt de poort HEAD met de samenvoegbasis** beperkt tot de bestanden die de PR aanraakte** (`scripts/check/newCodeMode.mjs`: de samenvoegbasis wordt gematerialiseerd in een wegwerp `git worktree`, ESLint/knip wordt daar uitgevoerd en op HEAD zijn de aantallen per bestand verschillend):

- **blokkeren** — de PR heeft cyclomatic/cognitive -overtredingen of dode exports toegevoegd in bestanden die het heeft gewijzigd (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` in het logboek);
- **adviserend** — het mondiale totaal versus de bevroren basislijn. Overgeërfde drift veroorzaakt nooit een onschuldige PR; de drift wordt opnieuw bevroren bij de afstemming van de release en in de gaten gehouden door de headroom-job.

`check:file-size` gebruikt de basisref op zijn eigen voorwaarden (`scripts/check/check-file-size.mjs`, #8522): het controleert elk bron- en testbestand in de boom, leest het aantal regels van ieder bestand op de PR basis met `git show` en faalt een bestand alleen als het groter wordt dan het basislijnplafond (`frozen` / `testFrozen` of `cap` / `testCap` voor een bestand buiten de basislijn) en de basisgrootte. Een bestand dat al op de basis ronddreef, roodt daarom nooit een onschuldige PR.

`check:boundary:ratchet` past dezelfde regel toe op zijn enkele getal (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): bij PR gebeurtenissen passeren zowel `quality.yml` fast-gates als de `ci.yml` lint-taak de PR basis SHA, de basiscommit wordt gemeten aan de hand van een `git archive` export, en de PR mislukt alleen wanneer het aantal `open-sse → src` randen groter is dan de grootste van `metrics.boundaryOpenSseToSrc` en de telling op de basis. Basisdrift boven het plafond wordt gerapporteerd (`base drift herdado`), maar veroorzaakt nooit een onschuldige PR; push → main houdt het absolute plafond in stand, en een onoplosbare basis SHA valt daarop terug met een waarschuwing. Bij een relatieve mislukking vermeldt de poort maximaal tien importranden die afwezig zijn in de basis als `[boundary] new edge: <from> → <to>` vóór het vonnis en rapporteert hoeveel er is weggelaten. In GitHub Actions produceert elke vermelde rand ook een foutannotatie, gekoppeld aan het importerende bestand wanneer het pad ervan binnen de weergavelimiet van 200 tekens past en geen oudere `##[` workflow-opdrachtmarkering bevat.

Een omni-queue-kandidaat (een push naar `omni-queue/**`, zie [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) krijgt dezelfde behandeling als een pull-verzoek: beide workflows geven de kandidatenbasis (`needs.changes.outputs.candidateBase`) door als `--base-ref`, en `check:ts7-diagnostics-ratchet` loopt er ook tegenaan. Voor de twee nieuwe-code-poorten is de vergelijkingsbasis die SHA zelf, niet de eerste ouder van de bovenste merge-commit, dus elk pull-verzoek van de batch wordt beoordeeld.

`workflow_dispatch` -runs, de release-green sweep en de nightly headroom job hebben geen PR basis en behouden de absolute (globale) vergelijking. Dekking, duplicatie en typedekking blijven voorlopig mondiaal (hun tools produceren niet goedkoop een verschil per bestand) — kandidaten voor dezelfde behandeling.

**De fase afsluiten bij v4.0 (LTS = strakker dan voorheen, niet "terug naar normaal")**

1. Op de pure `release/v4.0.0` tip: `npm run quality:headroom --json` voor de goede orde, dan `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — van elke typecheckpoort, elke basislijn daalt naar de gemeten waarde.
2. Verwijder `_policy` uit `quality-baseline.json` (herwapent `--require-tighten` en het nachtelijk bankieren), herstel `THRESHOLD = 36` (of hoger) in `check-openapi-coverage.mjs`.
3. Verscherp dan gemeten waar de modularisering zijn vruchten heeft afgeworpen: bestandsgrootte `cap` terug naar 1000 (of 800), dekkingsvloeren + 5, dode exports 0 voor de gemodulariseerde pakketten.

## Ratchet-baseline (`quality-baseline.json`)

De ratchet-engine (`scripts/quality/check-quality-ratchet.mjs`) leest `quality-baseline.json`
en vergelijkt deze met de zojuist verzamelde `quality-metrics.json`. Elke metriek die
verder verslechtert dan de epsilon, laat de build mislukken. In `ci.yml` wordt de engine
twee keer uitgevoerd op disjuncte delen van de baseline: `--only coverage.` in
`test-coverage` en `--except coverage.` in `quality-gate` (zie
[De coverage-ratchet wordt uitgevoerd in `test-coverage`](#de-coverage-ratchet-wordt-uitgevoerd-in-test-coverage)).

Momenteel bijgehouden metrieken:

| Metriek               | Richting | Betekenis                                          |
| --------------------- | -------- | -------------------------------------------------- |
| `eslintWarnings`      | `down`   | Het aantal ESLint-waarschuwingen mag niet toenemen |
| `coverage.statements` | `up`     | Statementdekking mag niet afnemen                  |
| `coverage.lines`      | `up`     | Regeldekking mag niet afnemen                      |
| `coverage.functions`  | `up`     | Functiedekking mag niet afnemen                    |
| `coverage.branches`   | `up`     | Branchdekking mag niet afnemen                     |

De baseline bijwerken na een echte verbetering:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

De vlag `--update` schrijft de huidige gemeten waarden naar `quality-baseline.json`.
Een verbetering vastleggen is werk voor releases/nachtelijke builds, niet voor een feature-PR:
`--require-tighten` (Fase 6A.5) laat een niet-vastgelegde verbetering alleen in release-modus
(push, schedule, de release-PR, lokale runs) mislukken. In een feature-PR (`pr`-gate-modus)
wordt de verbetering ter informatie weergegeven en slaagt de controle; een regressie laat de
controle in beide modi mislukken. Tijdens de velocityfase is dit overal adviserend
(`_policy.requireTighten: false`). Zie
[Gegenereerde bestanden en afgeleide baselines die bij een release worden geschreven](#gegenereerde-bestanden-en-afgeleide-baselines-die-bij-een-release-worden-geschreven).

### CodeQL-ratchet: vernieuwingsfrequentie en handmatige trigger

**Bereik.** In een pull request (`CODEQL_RATCHET_SCOPE: auto` in `ci.yml` → `quality-gate` en
`quality.yml` → `lint-guard`) beoordeelt de gate wat de PR introduceert: de openstaande CodeQL-alerts
van de eigen analyse van de PR (`refs/pull/N/head`, bij de head-commit) waarvan het alertnummer
niet openstaat op de baset branch. De controle mislukt alleen wanneer de PR ten minste één alert
introduceert en het aantal op de base plus de geïntroduceerde alerts groter is dan
`metrics.codeqlAlerts.value`. De controle wacht maximaal
`CODEQL_RATCHET_WAIT_SECONDS` (900 in beide workflows; `--wait` heeft voorrang), waarbij elke
60 seconden wordt gepolld op de analyse van de head. Een 5xx wordt één keer opnieuw geprobeerd.
Bij afwezigheid van een analyse of een andere API-fout valt de controle terug op het onderstaande
releasebereik en wordt dit in het log vermeld. Wanneer de base al boven de limiet zit, geeft het
PR-bereik een `::warning`-annotatie ("release over the CodeQL ceiling: N > M") op de PR-controle
zonder de PR te laten mislukken. Reproduceer lokaal een PR-resultaat met
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Waar het releasebereik blokkeert.** Het releasebereik telt de openstaande alerts van de
standaardbranch op tegen de limiet. Het blokkeert alleen bij pushes naar `main`: `ci.yml` en
`quality.yml` worden bij een push alleen uitgevoerd voor `main` en `omni-queue/**`, de stap is
`continue-on-error` op een omni-queue-kandidaat, en Release-Green registreert dit als een DRIFT-item,
dat nooit een base-red opent. Voor `main` blokkeert een release boven de limiet dus niets: twee PR's
die elk één alert toevoegen aan een base met 5 slagen beide, en de release bereikt 7 zonder rode
controle, alleen met de `::warning` op latere PR's. De optionele
`validate-release-green.mjs --codeql-hard` (standaard uitgeschakeld; naar keuze van de eigenaar)
maakt een gemeten aantal boven de limiet HARD, zodat het de base-red-issue opent die merges
tegenhoudt. Een overgeslagen meting blijft DRIFT. Als je dit inschakelt in
`nightly-release-green.yml`, zijn ook `security-events: read` en `GH_TOKEN` nodig op de
validatiestap. Zonder deze machtigingen slaat de ratchet de controle over en meldt het item
"not measured".

Het releasebereik leest de **repositorystatus, die volgens een schema wordt vernieuwd — niet per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` rapporteert
`state: configured`, `schedule: weekly`: de scan met GitHub's default-setup, geen analyse per push.
Gevolg: nadat een PR die alerts **OPLOST** is gemerged, blijft het releasebereik het oude, hogere
aantal lezen totdat de volgende geplande scan wordt uitgevoerd. Open PR's worden in het PR-bereik
beoordeeld, dus het verouderde releaseaantal maakt ze niet langer rood.

**Handmatig vernieuwen**: `gh workflow run codeql.yml --ref release/vX.Y.Z` voert de
analyse opnieuw uit en publiceert de alerts binnen enkele minuten opnieuw. Lees eerst
`.github/workflows/codeql.yml` — de header legt uit dat deze alleen
`workflow_dispatch` gebruikt **omdat dit conflicteert met GitHub's "default setup"**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Het herstellen van `push`/`pull_request`/
`schedule`-triggers vereist **eerst een actie van de eigenaar**: Settings → Code security →
CodeQL: Default → Advanced. Voeg geen `schedule:`-trigger toe zonder die omschakeling — deze
zal alleen mislukte runs opleveren.

**Verscherp de baseline nadat het aantal is gedaald** — `node scripts/check/check-codeql-ratchet.mjs
--update` schrijft het nieuwe gemeten aantal naar `quality-baseline.json` →
`metrics.codeqlAlerts.value`, zodat de ratchet niet stilzwijgend een regressie terug naar de oude
limiet toestaat. Werkend voorbeeld (2026-09-02/03): PR #12502 loste 7 echte alerts op
(13 → 6 gemeten openstaande alerts); PR #12530 verscherpte de bevroren baseline van 11 → 6 om
hiermee overeen te komen; de resterende 6 werden vervolgens met een onderbouwing per alert
afgewezen, waardoor er 0 open alerts overbleven.

**Afwijzingen zijn de beslissing van de operator (Hard Rule #14)** — wijs een CodeQL-alert nooit
af zonder de technische onderbouwing in de afwijzingsopmerking vast te leggen: `won't fix` voor
een vereiste vanuit het upstream-protocol, `used in tests` voor een testfixture, `false positive`
voor een sanitizer die CodeQL niet kan zien (precedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Testherhaalbeleid (WS5.4, v3.8.49)

Herhalen gebeurt per runner, nooit als algemene retry voor alles — een algemene retry verandert echte regressies
in onzichtbare flakiness:

| Runner           | Beleid                                                                                                                           | Waarom                                                                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` alleen in CI, met `trace: on-first-retry`                                                                           | Browser-/netwerktiming is daadwerkelijk niet-deterministisch; elke retry met een trace verandert flakiness in een diagnostisch artefact |
| Vitest           | GEEN algemene retry. Een aantoonbaar flaky test krijgt een expliciete retry per test (zichtbaar in de diff, beoordeeld in de PR) | Houdt de quarantainelijst in de repository, nooit ondoorzichtig                                                                         |
| node:test (unit) | NOOIT retry                                                                                                                      | Een flaky unittest is een bug in de test — los die op, voer de test niet opnieuw uit                                                    |

Beoogde SLO's zodra de telemetry voor flakiness beschikbaar is (WS5.2/5.3): <1% flakiness per test
(drempelwaarde voor "nu oplossen"), ≥95% geslaagde pipelines. Referentiewaarden uit de sector —
kalibreer opnieuw op basis van onze eigen metingen.

## Verloop van releasebrede ratchets (WS5.5, v3.8.49)

Wanneer een ratchet (bestandsgrootte, complexiteit, eslint-waarschuwingen) achteruitgaat op de ZUIVERE
release-tip — d.w.z. dat de COMBINATIE van merges de regressie heeft veroorzaakt en geen enkele PR de
regressie afzonderlijk op zijn eigen branch reproduceert — is de oplossing **eenmalig de verantwoordelijkheid van de release captain, op de
release-branch**: geef de voorkeur aan extractie/refactoring; stel de baseline alleen opnieuw vast met de gedocumenteerde
motivering. Schuif gecombineerd verloop nooit af op de PR van een bijdrager en stel de baseline nooit
per PR opnieuw vast (dat verbergt echte regressies). Maak eerst onderscheid: reproduceer de
rode status op de zuivere tip in een probe-worktree voordat je aanneemt dat jouw PR deze heeft veroorzaakt.

## Gegenereerde bestanden en afgeleide baselines (geschreven bij release)

Plan 2026-11-13 ("afgeleide getallen en teksten worden alleen bij release opgelost"): een feature-PR wijzigt de
**bron** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, de skillcatalogus, de
catalogus voor de gratis laag, een nieuwe e2e-specificatie. De PR genereert de uit die bron berekende bestanden niet opnieuw
en boekt geen gemeten verbetering op in een baseline. Die bestanden worden eenmaal herschreven door de
release-refresh (`release:refresh-derived`) of door een nachtelijke refresh-PR. Hiervoor bevatte elke sibling-PR zijn eigen
gegenereerde kopie, die conflicten veroorzaakte met de volgende merge (2026-11-13: 30 van 321 openstaande
PR's herschreven `PROVIDER_REFERENCE.md`, 26–28 herschreven de README-diagrammen).

**De guard.** `check:pr-derived-paths` (job `pr-test-policy`) laat een feature-PR mislukken die een
bestand aanraakt van een familie in `config/quality/derived-paths/`:

| Familie     | Bestanden                                                                                                                                                                                                                                                              | Herschreven door                                                                                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; de twaalf gegenereerde README SVG's; `skills/*/references/**`; de `SKILL.md`-bestanden die geen aangepast blok hebben | `release:refresh-derived` (feiten, docker-pulls), `node scripts/release/reach-facts.mjs` (nachtelijk), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                      | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                         |

Schrijvers (`release/v*`, `chore/derived-*` en `chore/bank-ratchet-*` voor baselines) zijn vrijgesteld; dat geldt ook voor
een PR die alleen één familie plus de bijbehorende onderdelen wijzigt (voor `generated`: de generatorscripts, hun
tests, de invoer voor agent-skills — `src/shared/constants/agentSkills.ts`, de handgeschreven `skills/**`
documentatie, `docs/openapi.yaml` — en `changelog.d/**`), bijvoorbeeld een wijziging in de hero-layout met de opnieuw
gegenereerde SVG, of een skills-fix waarvan de test de opnieuw gegenereerde `SKILL.md`-bestanden leest. Een
`SKILL.md` met een handgeschreven `<!-- skill:custom-start -->`-blok maakt geen deel uit van de familie: het aangepaste
blok blijft naast een feature bewerkbaar.

Opruimen van verweesde bestanden wordt evenmin door de families beoordeeld: een PR mag `docs/i18n/<locale>/<doc>` verwijderen
wanneer de mergebasis die spiegel had en `<doc>` niet langer in de head van de PR bestaat, en mag
`.i18n-state.json` alleen bewerken om dergelijke documenten uit `sources` te verwijderen. De guard vermeldt die
bestanden onder `orphan-cleanup`. Het verwijderen van de spiegel van een document dat nog steeds bestaat, blijft een overtreding:
geen enkele andere pipeline houdt die status bij, en de spiegels van `llm.txt` en `CHANGELOG.md` hebben hun eigen schrijvers.

**De controles, per gate-modus** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                             | `pr` (feature PR, queue batch)                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | elke skill moet gelijk zijn aan de uitvoer van de generator               | alleen de skills waarvan de gegenereerde tekst (buiten het aangepaste blok) of `references/` door de PR wordt gewijzigd; anders `SKIP reason=pr-mode`                                                                                                                       |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | elke SVG is gelijk aan de generator; elke spec heeft een timingvermelding | alleen de artefacts die door de PR worden gewijzigd; de rest `SKIP reason=pr-mode`; geen diff-basis → elk artefact wordt beoordeeld (fail-closed)                                                                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | elke SVG                                                                  | alleen een SVG die door de PR wordt gewijzigd, wanneer de basis kan worden opgelost; de ondiepe PR-checkout van `test-unit` heeft geen basis, dus daar wordt de test overgeslagen met `SKIP reason=base-unresolved` en verzorgt `check:generated-artifacts` de vergelijking |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | elke spec heeft een vermelding                                            | dezelfde regel als voor de SVG-tests (een nieuwe spec wordt uitgevoerd met het mediane gewicht)                                                                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                               | niet-geboekte verbetering mislukt (tenzij `_policy`)                      | verbetering wordt gemeld, maar veroorzaakt nooit een fout; een regressie mislukt nog steeds                                                                                                                                                                                 |

De release-modus behoudt de uitkomsten, exitcodes en berichten die deze checks vóór de splitsing
hadden; er wordt hoogstens één regel toegevoegd met de opgeloste modus (`[agent-skills-sync] mode=release (auto: local run)`).
De tests worden overgeslagen via de `{ skip: releaseOnlyUnlessTouched(...) }`-optie van node:test, die
`check:test-masking` in een blok met alleen rapportage vermeldt (het is noch `.skip(` noch `{ skip: true }`, en
telt dus niet als een harde skip). `check:generated-artifacts` wordt uitgevoerd waar de basis kan worden opgelost: in job
`lint` (`fetch-depth: 0`), direct na `check:agent-skills-sync`. Lokaal
toont `npm run check:generated-artifacts -- --mode=pr` wat die stap op een PR beoordeelt. De
kruiscontrole van het providertotaal van `check:docs-counts` ("Provider reference total (doc vs live modules)") maakt deel uit van de
counts-gate en volgt de eigen modi van die gate.

Niet onderdeel van een familie, met opzet: beleidsbestanden waarover mensen beslissen
(`gate-manifest.json`, de allowlists, `admission-policy.json`, `provider-assets-provenance.jsonl`,
`model-lifecycle.json`) en plafonds die een feature-PR mogelijk samen met code moet aanpassen
(`quality-baseline.json`-metriekvermeldingen, de typecheck-/bestandsgrootte-/complexiteitsbaselines,
`eslint-suppressions.json` — opgeschoond door de pre-commit ESLint-run wanneer een PR een bevroren schending
oplost). `src/i18n/routeNamespaces.generated.json` wordt ook gegenereerd, maar blijft in feature-PR's:
de app importeert het tijdens runtime, dus het kan niet wachten op een verversing.

## Verkleiningen van ratchets vastleggen — de neerwaartse richting (#8584)

De ratchet is maar half geautomatiseerd, en dan nog de verkeerde helft. Een limiet **verhogen** is een
handmatige JSON-bewerking die tien seconden duurt en de snelste manier is om een rode PR te deblokkeren.
Een limiet **verlagen** vereist dat iemand `--update` uitvoert en het resultaat commit — en totdat
de job `bank-ratchet-shrinks` werd toegevoegd, voerde geen enkele workflow dit uit. Het gemeten gevolg
(2026-07-25): 18 bevroren bestanden zaten al op of onder de limiet van 800 regels voor nieuwe bestanden, met als ergste
132× (`src/shared/validation/schemas.ts`, 19 regels met een limiet van 2.523); het
complexiteitsplafond liep op van `1794 → 2169` verspreid over ~37 opmerkingen over het opnieuw vaststellen van de baseline, met precies één
daling (−1); en "volgende cyclus aanscherpen via `--update`" werd 31 keer geschreven en één keer
nageleefd. Een limiet die langer blijft bestaan dan de code waaraan die te danken is, verandert elke voltooide
opsplitsing stilzwijgend in extra groeiruimte voor degene die het bestand vervolgens bewerkt.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** sluit die lus:

|                      |                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Wordt uitgevoerd bij | `schedule` (3×/dag) + `workflow_dispatch` — bewust **niet** bij `push`                                               |
| Meet                 | de hoogste `release/vX.Y.Z`, met dezelfde resolutie + injectiebeveiliging als `release-green`                        |
| Schrijft             | `check:file-size --update` en `check:complexity-ratchets --update` (beide zijn door hun opzet uitsluitend verlagend) |
| Verifieert           | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                             |
| Levert               | één altijd actuele PR voor de release-branch — geforceerd bijgewerkt, nooit gespamd                                  |

Vastlegging gebeurt gebundeld in plaats van per push, omdat er geen latentievereiste is (een verkleining die
binnen 8 uur wordt vastgelegd is prima), terwijl een uitvoering per merge tijdens mergecampagnes de PR-branch
herhaaldelijk opnieuw zou bouwen en telkens de kosten van een volledige ESLint-doorloop met zich mee zou brengen. Detectie blijft plaatsvinden bij
push (`release-green`); alleen het vastleggen gebeurt gebundeld.

### De veiligheidsverificatie

De job schrijft zonder toezicht naar de baselines, dus `verify-ratchet-bank.mjs` maakt
dat aanvaardbaar. Het vergelijkt de tree na `--update` met `HEAD` en **breekt de job af
voordat er een commit bestaat** — zonder een PR te openen — tenzij elke wijziging een van de volgende is:

- een numerieke `frozen`- of `testFrozen`-vermelding die is **verlaagd** of **verwijderd**
- `complexity-baseline.json` → `count` **verlaagd**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **verlaagd**

Al het andere mislukt: een getal verhogen, een vermelding toevoegen, `cap`/`testCap` wijzigen of
een `_rebaseline_*`-opmerking verwijderen/herschrijven (die opmerkingen vormen het auditspoor voor waarom elk
plafond bestaat en worden opgeslagen in hetzelfde `frozen`-object als de bestandsvermeldingen).
Een bot die een limiet zou kunnen verhogen, zou strikt slechter zijn dan de status quo. Regressiebeveiliging:
`tests/unit/verify-ratchet-bank.test.ts`.

De job pusht nooit naar `release/*` — een mens merget de PR, zodat een onjuiste meting
niet zonder beoordeling kan worden opgenomen.

## Toelatingslijstbeleid

Elke poort die niet kan falen bij reeds bestaande overtredingen gebruikt een bevroren toelatingslijst (bijv. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Het beleid is:

**Los de oorzaak op; gebruik de toelatingslijst alleen als de overtreding al bestaat en niet in dezelfde PR kan worden opgelost.**

Wanneer u een vermelding aan een toelatingslijst toevoegt:

1. Voeg een opmerking toe met de motivering.
2. Verwijs naar het trackingprobleem (bijvoorbeeld `// #3498 — Phase 2 feature, not yet implemented`).
3. Verwijder de vermelding in dezelfde PR die de overtreding verhelpt — Een verouderde vermelding die niet langer een actieve overtreding onderdrukt, is op zichzelf een defect (6A.3 verouderde handhaving zal de poort op een verweesde vermelding op de toelatingslijst mislukken zodra deze is geïmplementeerd).

Doen** niet** voeg vermeldingen op de toelatingslijst toe om tests sneller te laten slagen. Een groene poort met een groeiende toelatingslijst is een vals gevoel van kwaliteit.

### Wanneer een poort het begeeft op uw PR

1. **Lees de poortuitgang zorgvuldig** — vertelt u precies welk bestand of symbool de regel heeft overtreden.
2. **Herstel de overtreding** — De meeste poorten zijn deterministische bestandssysteemcontroles die slagen zodra de code correct is.
3. **Als de overtreding al bestond** (dat wil zeggen, je hebt het niet geïntroduceerd, maar de poort bedekt het nu): voeg een vermelding op de toelatingslijst toe met een motiveringsopmerking en een trackingprobleem.
4. **Als de poort een ratel is** (dekking, ESLint -waarschuwingen, duplicatie, complexiteit): uw wijziging heeft de statistiek verslechterd. Los het onderliggende probleem op, of voer (zelden) `npm run quality:ratchet -- --update` uit als de wijziging opzettelijk is en de metrische verslechtering acceptabel is — maar documenteer waarom in de PR -beschrijving.
5. **Adviserende poorten** (`continue-on-error: true`) zijn informatieve — Ze blokkeren de samenvoeging niet, maar verschijnen in de CI samenvatting. Repareer ze toch.

---

## Een nieuwe gate toevoegen

1. Maak `scripts/check/check-<name>.mjs` (of `.ts`) aan. Beleids-gates eindigen met exitcode 0/1.
   Gates in ratchet-stijl schrijven via `collect-metrics.mjs` een metriek naar `quality-metrics.json`.
2. Voeg `"check:<name>": "node scripts/check/check-<name>.mjs"` toe aan `package.json`.
3. Neem deze op in `.github/workflows/ci.yml` onder de juiste job
   (beleid → `lint` of `docs-sync-strict`; ratchet → `quality-gate`).
4. Als de gate een allowlist heeft, pas dan `reportStaleEntries()` uit
   `scripts/check/lib/allowlist.mjs` toe, zodat verouderde items automatisch worden gedetecteerd.
5. Schrijf een test in `tests/unit/build/` die de detectielogica van de gate afdekt.
6. Werk dit document bij (voeg een rij toe aan de relevante jobtabel).

---

## Agenttooling: LSP-in-the-loop (opt-in)

Naast de CI-gates levert OmniRoute een **optioneel** `agent-lsp`-geraamte
(een `.mcp.json` op projectniveau, Fase 7 Taak 15). Maak `.mcp.json` aan
om een TypeScript-taalserver beschikbaar te stellen aan programmeeragents, zodat zij symbolen /
diagnostiek oplossen **voordat** ze code schrijven — een compile-before-claim-aanvulling op
`typecheck:core` die fouten door 'verzonnen symbolen' bij de bron vermindert. Deze wordt bewust
niet automatisch geladen (je kiest en verifieert zelf de MCP↔LSP-bridge); een defect item registreert alleen een
verbindingsfout en onderbreekt nooit sessies.

---

## Rationalisatie-backlog (ROI-beoordeling — Fase 9 Onda 3)

Deze inventaris is op 2026-06-17 afgestemd op `ci.yml` (de vorige versie liet
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` weg). Een ROI-beoordeling van de
afgestemde set identificeerde de volgende rationalisatiekandidaten. **De merges
zijn mechanische CI-wijzigingen; de omschakelingen/verwijderingen zijn
beleidsbeslissingen die aan de operator zijn voorbehouden.** Niets hieronder is
nog toegepast.

**Ook hierboven niet gedocumenteerd** (adviserend, weinig signaal): de job
`docs-lint` (markdownlint + Vale, de volledige job heeft
`continue-on-error`) en de zelfstandige scanner-workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` staat in
`quality-baseline.json`, maar is niet gekoppeld aan een blokkerende ratchet in
`ci.yml` — de metriek is momenteel verweesd.

### Samenvoegen / dedupliceren (mechanisch, lager risico)

Elke kandidaat is op 2026-06-17 gevalideerd tegen de actuele gate-status
(vertrouwen maar verifiëren); verschillende "voor de hand liggende" merges
bleken verborgen achterstallig werk te bevatten en zijn **geen** probleemloze
invoegingen.

- **`check:docs-sync` wordt tweemaal uitgevoerd** — zelfstandig in de job
  `lint` en opnieuw binnen `check:docs-all` (`docs-sync-strict`) en de husky
  pre-commit-hook. ✅ **GEREED** — de zelfstandige aanroep vanuit `lint` is
  verwijderd.
- **CVE-scanning** — ❌ **GEEN probleemloze merge.** `audit:deps` blokkeert
  advisories met hoge en kritieke ernst (bij niet-PR-runs en bij pull requests
  die een dependency-manifest wijzigen) en onvolledige audits in alle vijf
  lockfiles. `check:vuln-ratchet` (osv) faalt bij een _regressie_ ten opzichte
  van de ingecheckte baseline en weigert ontbrekende metingen wanneer die
  vereist zijn. Behoud beide om de vaste npm-ernstgrens, onafhankelijke
  auditbewijzen per package en de OSV-baselinecontrole te behouden.

### Uitzonderingen voor dependency-advisories

`config/quality/dependency-audit-exceptions.json` bevat de advisories die
`audit:deps` en `check:vuln-ratchet` buiten beschouwing laten zolang een fix niet
kan worden doorgevoerd (`scripts/lib/dependency-audit-exceptions.mjs`).
Een entry benoemt één package onder één versie, de GHSA-id's waarop deze van
toepassing is, de ontwikkelafhankelijkheden die het mogen vereisen, een
`expiresAt`, een tracking-issue en de reden. Een entry is alleen van toepassing
zolang:

- elke kopie van het package onder de fix in dat lockfile `dev: true` is en
  uitsluitend vereist wordt door de vermelde ontwikkelafhankelijkheden (een
  productiepad laat de gate falen);
- de advisory vermeld is en niet kritiek is (een nieuwe of kritieke advisory
  blokkeert nog steeds);
- deze niet is verlopen en de nieuwste releases in `retireWhenLatest` nog niet
  afhankelijk zijn van de vaste majorversie.

Een entry toevoegen of verlengen is de beslissing van de eigenaar. Huidige
entry: `tar` onder 8.0.0 (#21921).

- **Cyclusdetectie** — ✅ **GEREED** (#15159 G-01/G-02). De oude tekst hier
  noemde `check:cycles` de "groene, gecureerde" gate en rechtvaardigde het
  blokkerend houden ervan omdat `check:circular-deps` (dpdm) 91 cycli meldde.
  Dat groen was een **vals groen**: `check:cycles` scande 5 subdirectories
  (450 bestanden), herkende alleen statische `import|export … from` en liet
  elke `@/`- en `@omniroute/open-sse/`-specifier vallen, waardoor de dynamische
  import- en aliascycli die de repository domineerden niet konden worden
  gezien. Opgelost: de gate doorloopt nu `src` + `open-sse` (5023 bestanden),
  verzamelt specifiers uit de TypeScript-AST (zodat `import("…")` meetelt en
  `typeof import("…")` op typeposities niet) en lost tsconfig-`paths` op. Er
  worden **14** cycli gevonden, geen 0. Omdat 14 bestaande cycli niet in een
  gate-PR kunnen worden opgelost, is `check:cycles` nu een **ratchet**
  (`--ratchet`, plafond `metrics.cycles.value = 14` in
  `quality-baseline.json`, `direction: down`) — deze blokkeert elke
  _regressie_ en het aantal kan alleen dalen. CI voert
  `npm run check:cycles:ratchet` uit. De afbouw loopt mee met **A-01**.
  `check:circular-deps` (dpdm) blijft adviserend als bredere second opinion.
- **Complexiteit** — ✅ **GEREED** (`check:complexity-ratchets` /
  `eslint.complexity-ratchets.config.mjs`): één ESLint-doorgang, telling per
  ruleId zodat cyclomatische complexiteit+max-lines- en cognitieve baselines
  onafhankelijk blijven; afzonderlijke `check:complexity` /
  `check:cognitive-complexity` blijven beschikbaar voor lokaal `--update`.
- **`/api` anti-hallucinatie** — ✅ **GEREED** (`check:api-docs-refs` +
  `scripts/check/lib/apiRoutes.mjs`): één FS-inventaris van `src/app/api`,
  openapi-routes + docs-symbols rapporteren nog steeds onafhankelijk; de
  afzonderlijke checks blijven beschikbaar voor lokaal gebruik.
- **`check:node-runtime` wordt in 11 jobs uitgevoerd** — ⚠️ **lage ROI.**
  Elke uitvoering gebruikt een afzonderlijke runner en de check duurt <1s;
  de totale besparing is ongeveer 10 s, tegenover het verlies van een
  goedkope guard per job. De wijziging is de moeite niet waard.
- **`typecheck:noimplicit:core` op CI-lint** — ✅ **verwijderd uit de lint-job**
  (was adviserend met `continue-on-error`); het blokkerende type-oppervlak is
  `typecheck:core` + `check:type-coverage`. Het lokale script blijft behouden.

### Omschakelen / beslissen (operatorbeleid)

- `check:openapi-security-tiers` (adviserend) — ❌ **Niet probleemloos
  omschakelbaar.** Het proces eindigt met code 0, maar waarschuwt dat
  verschillende `traffic-inspector`-routes onder `LOCAL_ONLY_API_PREFIXES` de
  annotatie `x-loopback-only: true` missen. Handhaving vereist eerst dat deze
  annotaties aan `openapi.yaml` worden toegevoegd.
- `typecheck:noimplicit:core` (adviserend) — grotendeels overgenomen door de
  blokkerende `check:type-coverage`-ratchet. Schakel om naar een ratchet of
  verwijder de redundante tweede `tsc`-doorgang.
- `test:vitest:ui` (nu **blokkerend**) — bestaande fouten zijn expliciet
  uitgesloten in `vitest.config.ts` met trackingopmerkingen `// #8618`; nieuwe
  fouten laten de job falen.
- `check:secrets` (gitleaks, blokkerende ratchet bevroren op 3 gedocumenteerde
  fout-positieven) — sta de 3 toe om 0 te bereiken, of verlaag de check naar
  adviserend. Er is overlap met GitHub native secret-scanning +
  `check:public-creds`.
- `check:pr-evidence` (blokkerend, scant tekst in de PR-body) — hoog risico op
  fout-positieven; het laten vallen ervan verzwakt de handhaving van Hard Rule
  #18, dus dit is een echte beleidskeuze.
- `semgrep` (zelfstandig adviserend) — overlapt met CodeQL voor de
  OWASP-families; koppel de baseline aan een ratchet of verwijder deze.

## Gerelateerde documentatie

- Toeleveringsketen (herkomst, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — pariteitspoort met sleutelset

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, baan `i18n-ui-coverage`). Vergelijkt de bladsleutelset van elke `src/i18n/messages/<locale>.json` met `en.json` en faalt bij elk afwezig of extra blad, ongeacht wanneer de sleutel is toegevoegd. `__MISSING__:` tijdelijke aanduidingen tellen als aanwezig (hun inhoud is de taak van de ratio gate). Het is de absolute aanvulling van de twee diff-based/percentage poorten: `check-ui-keys-coverage` dwingt een minimum van 80% af per landinstelling (43 afwezige sleutels van de 13.000 ~ nog steeds gelezen 99,7%) en `check-new-key-coverage` beoordeelt alleen de sleutels die een PR toevoegt aan `en.json`. Er wordt een locale-batch gegenereerd op basis van de `en.json` van de dag waarop de vertakking wordt geknipt en deze wordt dagenlang vertaald terwijl de basis sleutels blijft toevoegen; de batch PR voegt zelf geen sleutel toe, dus beide broers en zussen bleven stil toen batch 1 (#13044) 43 sleutels te kort kwam in negen landinstellingen en batch 2 (#13660) 10 sleutels te kort in acht (15-09-2026). Repareer een rood met `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; een `extra` -blad betekent dat de bron het heeft laten vallen. — `sync-ui-keys` laat het vallen (`--prune-extra`, de standaard). `--warn` rapporteert zonder falen. `--catalog=cli` voert dezelfde vergelijking uit over `bin/cli/locales` (`npm run i18n:check-keys:cli`); beide stappen leven in job `i18n-ui-coverage`. De absolute controle is alleen in de releasemodus: een feature PR ziet `SKIP reason=pr-mode` en de oplossing wordt uitgevoerd in de release-vernieuwing of een vertaalgolf, nooit in een feature PR; een PR die locale-catalogi verandert, laat elk van hen in plaats daarvan beoordelen aan de hand van de samenvoegbasis (zie "Twee modi" onder job `i18n-ui-coverage`).

#### `check-new-key-coverage` — nieuwe sleutel i18n poort

Broer of zus van `check-ui-value-drift`. Die vat een Engelse waarde op, dat was het** herschreven** terwijl de vertalingen ervan achterbleven; deze vangt een Engelse sleutel op die was** toegevoegd** terwijl sommige landen het nooit hebben ontvangen.

`check-ui-keys-coverage` kan deze klasse niet zien: het dwingt een minimumpercentage per land af, en elf afwezige sleutels van de 13.000 ~ laten de dekking op 99,9%. Een percentage per taal kan niet uitdrukken "deze functie is onvertaald verzonden". — Een hele functie kan zonder tekst in een nieuwe landinstelling terechtkomen en het nummer nooit verplaatsen.

Het incident dat het codeert: Fase 3 van het Orchestration Canvas vertaalde de elf sleutels naar de 42 locaties die destijds bestonden. Uren later bracht de EU-taalbatch (#13044) het repository naar 51 locaties, en de negen nieuwkomers (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) hebben ze nooit ontvangen. `deepMergeFallback` vervangt een afwezige sleutel door Engels, dus de foutmodus was onvertaalde UI in plaats van blanco UI — real, en stil door de constructie.

Net als zijn broer of zus is het** diff-bewust** , waarbij het Engels op de samenvoegbasis wordt vergeleken met de werkende boom, zodat reeds bestaande gaten bevroren blijven en de poort geen migratie nodig heeft om in te schakelen.

**Een `__MISSING__:<english>` marker voldoet er niet aan (sinds 17-09-2026).** Vroeger was het het gedocumenteerde uitstel — de runtime valt terug naar correct Engels — totdat acht functies PRs op 16-09-2026 61 sleutels hebben toegevoegd en de marker in alle 65 talen hebben gestempeld in plaats van te vertalen: deze poort accepteerde ze allemaal, niets blokkeerde de PRs, en de blokkerende real-translation ratio-poort faalde vervolgens op de releasetip voor iedereen (pt-BR 3,2% > 2,5% + 0,5). Een marker wordt nu beoordeeld als een afwezige vertaling. Release-modus pas sinds 13-11-2026: een feature PR ziet `SKIP reason=pr-mode`, en bij de release PR (`BASE_REF=origin/main`) beoordeelt de poort elke toets die de cyclus heeft toegevoegd. Repareer een rood in de release-vernieuwing of een vertaalgolf met `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, of alle landinstellingen parallel aan `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, vrijstaande-safe, weigert te starten zonder de `OMNIROUTE_TRANSLATION_*` env). Een sleutel die Engels moet blijven (een vastgezette product/engine/flag -naam) hoort thuis in `scripts/i18n/untranslatable-keys.json`, nooit achter een markering. `vi` verbiedt markeringen regelrecht (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — geparkeerde testpoort

Een bestand in `exclude` lijst van `vitest.config.ts` is een test die niet wordt uitgevoerd, en het lijkt op dekking voor iedereen die de boom leest. Tweeënzestig bestanden verzameld achter het commentaar `// #8618 — pre-existing failure; remove this exclusion when fixed`. Uitgave #8618 werd gesloten op 11-08-2026, terwijl de lijst die werd bijgehouden groeide van 45 naar 62 inzendingen, waarbij elke nieuwe een opmerking erft die naar een dood probleem verwijst. Toen de lijst uiteindelijk bestand voor bestand werd gemeten (#13204),** 51 van de 62 gingen tegen de huidige boom in zonder dat de bron werd gewijzigd** .

De poort vereist dat elke uitsluiting die wordt omgezet in een echt bestand (a) een trackingprobleem een naam geeft en (b) in `config/quality/vitest-exclusions.json` verschijnt met de gemeten status ervan, dus het toevoegen ervan is een controleerbare diff in een speciaal bestand in plaats van nog een regel in een array met 60 ingangen. De uitgesloten tests — die ~ 10 minuten kosten en thuishoren in een periodieke klus worden bewust niet opnieuw uitgevoerd; de inventarisregistratie wanneer elk voor het laatst is gemeten.
